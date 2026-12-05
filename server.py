import base64
import http.server
import io
import json
import os
import re
import socketserver
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
import zipfile

PORT = 8765
BASE_DIR = os.path.dirname(os.path.abspath(__file__))


def llm_chat_url(base_url):
    b = (base_url or "").strip().rstrip("/")
    if not b:
        raise ValueError("Missing provider base URL (e.g. https://api.openai.com/v1).")
    if not (b.startswith("http://") or b.startswith("https://")):
        raise ValueError("Base URL must start with http:// or https://")
    if b.endswith("/chat/completions"):
        return b
    if b.endswith("/v1"):
        return b + "/chat/completions"
    return b + "/v1/chat/completions"


def llm_models_url(base_url):
    b = (base_url or "").strip().rstrip("/")
    if not b:
        raise ValueError("Missing provider base URL (e.g. https://api.openai.com/v1).")
    if not (b.startswith("http://") or b.startswith("https://")):
        raise ValueError("Base URL must start with http:// or https://")
    if "text.pollinations.ai" in b:
        return "https://text.pollinations.ai/models"
    if b.endswith("/chat/completions"):
        b = b[: -len("/chat/completions")]
    if b.endswith("/v1") or b.endswith("/openai"):
        return b + "/models"
    return b + "/v1/models"


WRAPPER_HEADER = r'''
import os, sys, io, base64, json
os.environ["MPLBACKEND"] = "Agg"
_captured_images = []
try:
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    _orig_show = plt.show
    def _custom_show(*args, **kwargs):
        for num in plt.get_fignums():
            fig = plt.figure(num)
            buf = io.BytesIO()
            fig.savefig(buf, format="png", bbox_inches="tight", dpi=110)
            buf.seek(0)
            _captured_images.append(base64.b64encode(buf.read()).decode("ascii"))
        plt.close("all")
    plt.show = _custom_show
except Exception:
    pass
'''

WRAPPER_FOOTER = r'''
try:
    import matplotlib.pyplot as plt
    if plt.get_fignums():
        plt.show()
except Exception:
    pass
print("\n__AI_LAB_IMAGES_START__")
print(json.dumps(_captured_images))
print("__AI_LAB_IMAGES_END__")
'''


def check_packages():
    pkgs = ["numpy", "pandas", "matplotlib", "sklearn", "torch", "tensorflow", "lime", "shap", "scipy"]
    status = {}
    for p in pkgs:
        try:
            __import__(p)
            status[p] = True
        except Exception:
            status[p] = False
    return status


def extract_docx_text(raw_bytes):
    with zipfile.ZipFile(io.BytesIO(raw_bytes)) as z:
        xml_content = z.read("word/document.xml")
    tree = ET.fromstring(xml_content)
    ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
    paras = []
    for p in tree.findall(".//w:p", ns):
        texts = [t.text for t in p.findall(".//w:t", ns) if t.text]
        if texts:
            paras.append("".join(texts))
    return "\n".join(paras)


class LabTrainerHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def log_message(self, format, *args):
        pass

    def _send_json(self, obj, code=200):
        data = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json({
                "ok": True,
                "python": sys.version.split()[0],
                "packages": check_packages(),
            })
            return
        if parsed.path == "/":
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length) if length > 0 else b"{}"
        try:
            payload = json.loads(body.decode("utf-8"))
        except Exception:
            self._send_json({"error": "Invalid JSON body"}, 400)
            return

        if parsed.path == "/api/run":
            code = payload.get("code", "")
            if not isinstance(code, str) or not code.strip():
                self._send_json({"stdout": "", "stderr": "No code provided.", "images": [], "exitCode": 1})
                return

            full_script = WRAPPER_HEADER + "\n" + code + "\n" + WRAPPER_FOOTER
            tmp_path = None
            try:
                with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False, encoding="utf-8") as tf:
                    tf.write(full_script)
                    tmp_path = tf.name

                proc = subprocess.run(
                    [sys.executable, tmp_path],
                    capture_output=True,
                    text=True,
                    timeout=90,
                    cwd=tempfile.gettempdir(),
                    stdin=subprocess.DEVNULL,
                )
                stdout = proc.stdout or ""
                stderr = proc.stderr or ""
                images = []
                marker_start = "__AI_LAB_IMAGES_START__"
                marker_end = "__AI_LAB_IMAGES_END__"
                if marker_start in stdout and marker_end in stdout:
                    pre, rest = stdout.split(marker_start, 1)
                    img_json, post = rest.split(marker_end, 1)
                    stdout = (pre + post).strip()
                    try:
                        images = json.loads(img_json.strip())
                    except Exception:
                        images = []
                self._send_json({
                    "stdout": stdout.strip(),
                    "stderr": stderr.strip(),
                    "images": images,
                    "exitCode": proc.returncode,
                })
            except subprocess.TimeoutExpired:
                self._send_json({
                    "stdout": "",
                    "stderr": "Execution timed out after 90 seconds. (Tip: reduce epochs or dataset size when practicing.)",
                    "images": [],
                    "exitCode": 124,
                })
            except Exception as e:
                self._send_json({"stdout": "", "stderr": str(e), "images": [], "exitCode": 1})
            finally:
                if tmp_path and os.path.exists(tmp_path):
                    try:
                        os.remove(tmp_path)
                    except Exception:
                        pass
            return

        if parsed.path == "/api/extract-docx":
            b64 = payload.get("data", "")
            try:
                raw = base64.b64decode(b64)
                text = extract_docx_text(raw)
                self._send_json({"ok": True, "text": text})
            except Exception as e:
                self._send_json({"ok": False, "error": str(e)}, 400)
            return

        if parsed.path == "/api/llm":
            self._proxy_llm(payload)
            return

        if parsed.path == "/api/llm/models":
            self._proxy_models(payload)
            return

        self._send_json({"error": "Not found"}, 404)

    # ---------- LLM proxy (keeps the browser same-origin, works with any OpenAI-compatible API) ----------
    def _llm_headers(self, api_key):
        headers = {"Content-Type": "application/json"}
        if api_key:
            headers["Authorization"] = "Bearer " + api_key
        headers["HTTP-Referer"] = "http://127.0.0.1"
        headers["X-Title"] = "AI Lab Mastery Studio"
        return headers

    def _open_llm(self, url, headers, body_bytes, timeout=60):
        req = urllib.request.Request(url, data=body_bytes, headers=headers, method="POST")
        return urllib.request.urlopen(req, timeout=timeout)

    def _clean_err(self, raw):
        s = (raw or "").strip()
        if re.search(r"<!doctype|<html|<head|<title", s, re.I):
            m = re.search(r"<title[^>]*>(.*?)</title>", s, re.I | re.S)
            title = re.sub(r"\s+", " ", m.group(1)).strip() if m else "Upstream gateway error"
            return title + " (external provider gateway error)"
        return s[:1200]

    def _proxy_llm(self, payload):
        base_url = payload.get("baseUrl", "")
        api_key = payload.get("apiKey", "") or ""
        model = payload.get("model", "")
        messages = payload.get("messages")
        if not model or not isinstance(messages, list) or not messages:
            self._send_json({"error": "Missing model or messages."}, 400)
            return
        try:
            url = llm_chat_url(base_url)
        except ValueError as e:
            self._send_json({"error": str(e)}, 400)
            return

        stream = bool(payload.get("stream"))
        json_mode = bool(payload.get("jsonMode"))
        temperature = payload.get("temperature", 0.4)
        max_tokens = payload.get("maxTokens")

        def build(use_json):
            body = {
                "model": model,
                "messages": messages,
                "temperature": temperature,
                "stream": stream,
            }
            if max_tokens:
                try:
                    body["max_tokens"] = int(max_tokens)
                except (TypeError, ValueError):
                    pass
            if use_json:
                body["response_format"] = {"type": "json_object"}
            return json.dumps(body).encode("utf-8")

        headers = self._llm_headers(api_key)
        resp = None
        try:
            try:
                resp = self._open_llm(url, headers, build(json_mode), timeout=45)
            except urllib.error.HTTPError as e:
                detail = self._clean_err(e.read().decode("utf-8", errors="replace"))
                if json_mode and e.code == 400 and "response_format" in detail:
                    try:
                        resp = self._open_llm(url, headers, build(False), timeout=45)
                    except urllib.error.HTTPError as e2:
                        detail2 = self._clean_err(e2.read().decode("utf-8", errors="replace"))
                        self._send_json({"error": "Provider returned HTTP %s" % e2.code, "detail": detail2}, e2.code if 400 <= e2.code < 600 else 502)
                        return
                else:
                    self._send_json({"error": "Provider returned HTTP %s" % e.code, "detail": detail}, e.code if 400 <= e.code < 600 else 502)
                    return
        except urllib.error.URLError as e:
            self._send_json({"error": "Could not reach provider: %s" % e.reason, "detail": "Check the Base URL or network access."}, 502)
            return
        except Exception as e:
            self._send_json({"error": "Could not reach provider: %s" % e}, 502)
            return

        if not stream:
            try:
                raw = resp.read().decode("utf-8", errors="replace")
                try:
                    self._send_json(json.loads(raw))
                except Exception:
                    self._send_json({"error": "Provider returned non-JSON", "detail": raw[:2000]}, 502)
            finally:
                try:
                    resp.close()
                except Exception:
                    pass
            return

        # Streaming: forward Server-Sent Events line by line.
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.close_connection = True
        try:
            while True:
                line = resp.readline()
                if not line:
                    break
                try:
                    self.wfile.write(line)
                    self.wfile.flush()
                except (BrokenPipeError, ConnectionResetError):
                    break
        finally:
            try:
                resp.close()
            except Exception:
                pass

    def _proxy_models(self, payload):
        base_url = payload.get("baseUrl", "")
        api_key = payload.get("apiKey", "") or ""
        try:
            url = llm_models_url(base_url)
        except ValueError as e:
            self._send_json({"error": str(e)}, 400)
            return
        req = urllib.request.Request(url, headers=self._llm_headers(api_key), method="GET")
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = json.loads(resp.read().decode("utf-8", errors="replace"))
            models = []
            items = data if isinstance(data, list) else (data.get("data", []) or data.get("models", []))
            for item in items:
                mid = item.get("id") or item.get("name") if isinstance(item, dict) else item
                if mid:
                    models.append(mid)
            self._send_json({"models": models})
        except urllib.error.HTTPError as e:
            detail = self._clean_err(e.read().decode("utf-8", errors="replace"))
            self._send_json({"error": "Provider returned HTTP %s" % e.code, "detail": detail}, e.code if 400 <= e.code < 600 else 502)
        except Exception as e:
            self._send_json({"error": "Could not list models: %s" % e}, 502)



class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    port = PORT
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass
    with ReusableTCPServer(("0.0.0.0", port), LabTrainerHandler) as httpd:
        print(f"MythicMastery AI running at http://0.0.0.0:{port}/  (landing page)")
        print(f"Lab studio (app) at http://0.0.0.0:{port}/app.html")
        print("Press Ctrl+C to stop.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")

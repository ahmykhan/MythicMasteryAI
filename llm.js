/* Provider-agnostic LLM client that works both locally and on static hosting.
   - When the Python server is running, requests go through /api/llm (keeps keys off the URL bar and avoids CORS).
   - On a public static host (GitHub Pages, Netlify, Vercel, etc.) requests go straight from the browser
     to the chosen OpenAI-compatible provider.
   - The default "Free AI" preset needs no key, so the tutor works for every visitor out of the box. */
(function () {
  const SETTINGS_KEY = "ai_lab_llm_settings_v1";

  const PRESETS = {
    pollinations: {
      label: "Free AI · no key (shared, rate-limited)",
      baseUrl: "https://text.pollinations.ai/v1",
      model: "openai",
      keyHint: "not needed",
      free: true
    },
    openai: {
      label: "OpenAI",
      baseUrl: "https://api.openai.com/v1",
      model: "gpt-4o-mini",
      keyHint: "sk-..."
    },
    openrouter: {
      label: "OpenRouter (many free models)",
      baseUrl: "https://openrouter.ai/api/v1",
      model: "nvidia/nemotron-3-ultra-550b-a55b:free",
      keyHint: "sk-or-..."
    },
    groq: {
      label: "Groq (very fast, free tier)",
      baseUrl: "https://api.groq.com/openai/v1",
      model: "llama-3.3-70b-versatile",
      keyHint: "gsk_..."
    },
    deepseek: {
      label: "DeepSeek",
      baseUrl: "https://api.deepseek.com/v1",
      model: "deepseek-chat",
      keyHint: "sk-..."
    },
    together: {
      label: "Together AI",
      baseUrl: "https://api.together.xyz/v1",
      model: "meta-llama/Llama-3.3-70B-Instruct-Turbo",
      keyHint: "api key"
    },
    ollama: {
      label: "Ollama (local, no key)",
      baseUrl: "http://127.0.0.1:11434/v1",
      model: "llama3.2",
      keyHint: "not needed"
    },
    lmstudio: {
      label: "LM Studio (local, no key)",
      baseUrl: "http://127.0.0.1:1234/v1",
      model: "local-model",
      keyHint: "not needed"
    },
    custom: {
      label: "Custom OpenAI-compatible endpoint",
      baseUrl: "",
      model: "",
      keyHint: "optional"
    }
  };

  const DEFAULTS = {
    provider: "pollinations",
    baseUrl: PRESETS.pollinations.baseUrl,
    apiKey: "",
    model: PRESETS.pollinations.model,
    temperature: 0.4,
    autoRoute: true
  };

  // Task-based routing. OpenRouter's free catalog rotates, so the first models
  // are today's best free coding/explanation options and the app retries the
  // next candidate (then the user's Model field) if one is unavailable.
  // Groq still offers Llama 3.3 70B and DeepSeek R1 Distill on its free tier.
  const TASK_ROUTES = {
    openrouter: {
      code: [
        "particle-ai/particle-1:free",
        "baidu/ernie-5.5-flash-preview:free",
        "recursive/flint-v1.1:free"
      ],
      review: [
        "particle-ai/particle-1:free",
        "baidu/ernie-5.5-flash-preview:free",
        "recursive/flint-v1.1:free"
      ],
      course: [
        "particle-ai/particle-1:free",
        "baidu/ernie-5.5-flash-preview:free",
        "recursive/flint-v1.1:free"
      ],
      explain: [
        "nvidia/nemotron-3-ultra-550b-a55b:free",
        "google/gemma-4-31b-it:free",
        "baidu/ernie-5.5-flash-preview:free"
      ]
    },
    groq: {
      code: ["deepseek-r1-distill-llama-70b", "llama-3.3-70b-versatile"],
      review: ["deepseek-r1-distill-llama-70b", "llama-3.3-70b-versatile"],
      course: ["deepseek-r1-distill-llama-70b", "llama-3.3-70b-versatile"],
      explain: ["llama-3.3-70b-versatile"]
    },
    deepseek: {
      code: ["deepseek-chat"],
      review: ["deepseek-chat"],
      course: ["deepseek-chat"],
      explain: ["deepseek-chat"]
    },
    together: {
      code: ["deepseek-ai/DeepSeek-V3", "meta-llama/Llama-3.3-70B-Instruct-Turbo"],
      review: ["deepseek-ai/DeepSeek-V3", "meta-llama/Llama-3.3-70B-Instruct-Turbo"],
      course: ["deepseek-ai/DeepSeek-V3", "meta-llama/Llama-3.3-70B-Instruct-Turbo"],
      explain: ["meta-llama/Llama-3.3-70B-Instruct-Turbo"]
    },
    pollinations: {
      code: ["openai", "mistral", "llama"],
      review: ["openai", "mistral", "llama"],
      course: ["openai", "mistral", "llama"],
      explain: ["openai", "mistral", "llama"]
    }
  };

  function routeList(task) {
    const routes = TASK_ROUTES[settings.provider];
    if (!routes) return [];
    return routes[task] || routes.code || routes.explain || [];
  }

  function routeCandidates(task) {
    if (settings.autoRoute === false) return [settings.model];
    const list = routeList(task).slice();
    if (settings.model) list.push(settings.model);
    return Array.from(new Set(list.filter(Boolean)));
  }

  function resolveModel(task) {
    return routeCandidates(task)[0] || settings.model;
  }

  function load() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return Object.assign({}, DEFAULTS, JSON.parse(raw));
    } catch (e) {}
    return Object.assign({}, DEFAULTS);
  }

  let settings = load();

  function save(patch) {
    settings = Object.assign({}, settings, patch || {});
    // Never forward a saved third-party key to the anonymous free endpoint.
    if (settings.provider === "pollinations") settings.apiKey = "";
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {}
    return settings;
  }

  function get() {
    return Object.assign({}, settings);
  }

  function isLocal() {
    return /127\.0\.0\.1|localhost|0\.0\.0\.0|\[::1\]/.test(settings.baseUrl || "");
  }

  function isFreeTier() {
    const preset = PRESETS[settings.provider];
    return !!(preset && preset.free);
  }

  function isConfigured() {
    if (!settings.baseUrl || !settings.model) return false;
    // The built-in free preset is anonymous; local servers usually need no key either.
    if (isFreeTier() || isLocal()) return true;
    return !!settings.apiKey;
  }

  /* ---------- Environment detection ---------- */
  let proxyPromise = null;

  // Returns true only when the app is served by server.py (or another backend that implements /api/health).
  function isProxyAvailable() {
    if (proxyPromise) return proxyPromise;
    if (window.location.protocol === "file:") {
      proxyPromise = Promise.resolve(false);
      return proxyPromise;
    }
    proxyPromise = fetch("/api/health", { cache: "no-store" })
      .then((res) => {
        const type = res.headers.get("content-type") || "";
        return res.ok && type.indexOf("application/json") !== -1;
      })
      .catch(() => false);
    return proxyPromise;
  }

  /* ---------- URL helpers ---------- */
  function cleanBase(baseUrl) {
    const b = String(baseUrl || "").trim().replace(/\/+$/, "");
    if (!b) throw new Error("Missing provider base URL (e.g. https://api.openai.com/v1).");
    if (!/^https?:\/\//i.test(b)) throw new Error("Base URL must start with http:// or https://");
    return b;
  }

  function chatUrl(baseUrl) {
    const b = cleanBase(baseUrl);
    if (b.endsWith("/chat/completions")) return b;
    if (b.endsWith("/v1") || b.endsWith("/openai")) return b + "/chat/completions";
    return b + "/v1/chat/completions";
  }

  function modelsUrl(baseUrl) {
    const b = cleanBase(baseUrl);
    // Pollinations exposes its catalog at /models, not the OpenAI-style /v1/models.
    if (/^https?:\/\/text\.pollinations\.ai/i.test(b)) return "https://text.pollinations.ai/models";
    if (b.endsWith("/chat/completions")) return b.slice(0, -"/chat/completions".length) + "/models";
    if (b.endsWith("/v1") || b.endsWith("/openai")) return b + "/models";
    return b + "/v1/models";
  }

  /* ---------- Requests ---------- */
  function authHeaders() {
    const headers = { "Content-Type": "application/json" };
    if (settings.apiKey) headers["Authorization"] = "Bearer " + settings.apiKey;
    return headers;
  }

  async function postJson(path, body) {
    const signal = body.signal;
    if (await isProxyAvailable()) {
      const proxyBody = Object.assign({}, body);
      delete proxyBody.signal;
      try {
        const proxyRes = await fetch(path, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(proxyBody),
          signal
        });
        // If local server lacks outbound access (e.g. sandboxed preview 502/503/504),
        // retry directly from the visitor's browser unless using a loopback LLM.
        if (![502, 503, 504].includes(proxyRes.status) || isLocal()) {
          return proxyRes;
        }
      } catch (err) {
        if (err && err.name === "AbortError") throw err;
        if (isLocal()) throw connectionError(err);
      }
    }

    // Direct browser call: translate the proxy fields to the OpenAI wire format.
    const providerBody = {
      model: body.model,
      messages: body.messages,
      temperature: body.temperature,
      stream: body.stream
    };
    if (body.maxTokens) {
      const n = Number(body.maxTokens);
      if (n > 0) providerBody.max_tokens = Math.round(n);
    }
    return fetch(chatUrl(settings.baseUrl), {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(providerBody),
      signal
    }).catch((e) => {
      throw connectionError(e);
    });
  }

  function connectionError(e) {
    if (e && e.name === "AbortError") return e;
    const msg =
      "Could not reach the AI provider from this browser. " +
      "Some providers block browser (CORS) requests. Pick the free built-in AI in AI Settings, " +
      "choose a CORS-friendly provider, or run start-app.bat locally.";
    const err = new Error(msg);
    err.cause = e;
    return err;
  }

  function cleanErrorText(raw) {
    const s = String(raw || "").trim();
    if (!s) return "";
    if (/<!doctype|<html|<head|<title/i.test(s)) {
      const m = s.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      return m ? m[1].replace(/\s+/g, " ").trim() : "External provider gateway error (HTTP 502)";
    }
    return s;
  }

  async function responseError(res) {
    let detail = "";
    try {
      const raw = await res.text();
      try {
        const j = JSON.parse(raw);
        const e = j.error;
        detail = typeof e === "string" ? e : (e && (e.message || e.detail)) || j.detail || j.message || "";
      } catch (e) {
        detail = raw;
      }
    } catch (e) {}
    detail = cleanErrorText(detail);

    const retryAfter = res.headers.get("retry-after");
    if (res.status === 402 || res.status === 429) {
      const wait = retryAfter ? ` Try again in about ${retryAfter} seconds.` : " Wait about a minute.";
      if (isFreeTier()) {
        return new Error(
          "The free AI is cooling down (it allows one request at a time)." +
            wait +
            " For unlimited use, add your own API key in AI Settings."
        );
      }
      return new Error(
        "The provider is rate-limiting this model." +
          wait +
          " You can switch models, disable auto-routing in AI Settings, or add a different key."
      );
    }
    if (res.status === 413 || res.status === 422) {
      return new Error(
        (isFreeTier() ? "The request or answer was too large for the free AI. " : "The request or answer was too large for this model. ") +
          "Try a shorter question, or add your own API key in AI Settings."
      );
    }
    let msg = "Provider returned HTTP " + res.status;
    if (detail) msg += "\n\n" + String(detail).slice(0, 700);
    return new Error(msg);
  }

  function extractContent(data) {
    if (!data) return "";
    if (typeof data === "string") return data;
    const choice = data.choices && data.choices[0];
    if (!choice) return data.content || "";
    const msg = choice.message || choice.delta || {};
    if (typeof msg.content === "string") return msg.content;
    if (Array.isArray(msg.content)) {
      return msg.content.map((p) => (typeof p === "string" ? p : p.text || "")).join("");
    }
    return "";
  }

  async function chat(messages, opts) {
    opts = opts || {};
    if (!isConfigured()) {
      throw new Error("No AI provider configured yet. Open AI Settings and pick a provider + model.");
    }
    const stream = opts.stream !== false;
    const task = opts.task || "explain";
    const candidates = routeCandidates(task);
    const body = {
      baseUrl: settings.baseUrl,
      apiKey: settings.apiKey,
      model: candidates[0] || settings.model,
      messages,
      temperature: opts.temperature != null ? opts.temperature : settings.temperature,
      maxTokens: opts.maxTokens,
      jsonMode: !!opts.jsonMode,
      stream,
      signal: opts.signal
    };

    // Try the routed model first. If that exact model is gone or no longer free,
    // walk down the candidate list and finally use the user's configured model.
    // Only retry on model/availability errors; rate limits and network failures
    // are surfaced immediately so we do not burn extra free requests.
    let res = null;
    let lastErr = null;
    for (let i = 0; i < candidates.length; i++) {
      body.model = candidates[i];
      res = await postJson("/api/llm", body);
      if (res.ok) break;
      const err = await responseError(res);
      const retryable =
        i < candidates.length - 1 &&
        [400, 402, 403, 404, 500, 502, 503].includes(res.status);
      if (!retryable) throw err;
      lastErr = err;
    }
    if (!res || !res.ok) throw lastErr || new Error("The AI request failed.");

    if (!stream) {
      const data = await res.json();
      const choice = data && data.choices && data.choices[0];
      const text = extractContent(data);
      if (!text) throw new Error("The provider returned an empty response.");
      const cut = choice && choice.finish_reason === "length";
      return text.replace(/\s+$/, "") + (cut ? "\n\n_…cut off by the free AI limit. Add your own key for longer answers._" : "");
    }

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("text/event-stream")) {
      // Some providers ignore stream:true and return one JSON object.
      const data = await res.json();
      const choice = data && data.choices && data.choices[0];
      const text = extractContent(data);
      if (!text) throw new Error("The provider returned an empty response.");
      const cut = choice && choice.finish_reason === "length";
      return text.replace(/\s+$/, "") + (cut ? "\n\n_…cut off by the free AI limit. Add your own key for longer answers._" : "");
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let full = "";
    let truncated = false;
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      buffer += decoder.decode(chunk.value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const payload = trimmed.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        try {
          const json = JSON.parse(payload);
          const choice = json.choices && json.choices[0];
          if (choice && choice.finish_reason === "length") truncated = true;
          const delta = extractContent(json);
          if (delta) {
            full += delta;
            if (opts.onDelta) opts.onDelta(full);
          }
        } catch (e) {
          /* partial line; ignore */
        }
      }
    }
    if (!full) throw new Error("The provider streamed no text. Check the model name and try again.");
    if (truncated) full += "\n\n_…cut off by the free AI limit. Add your own key for longer answers._";
    return full;
  }

  function parseJsonLoose(text) {
    if (!text) throw new Error("Empty JSON response.");
    let t = String(text).trim();
    t = t.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
    const first = t.indexOf("{");
    const last = t.lastIndexOf("}");
    if (first === -1 || last === -1 || last <= first) throw new Error("No JSON object found in the response.");
    return JSON.parse(t.slice(first, last + 1));
  }

  async function json(prompt, opts) {
    opts = opts || {};
    const system =
      opts.system ||
      "You are a precise assistant. Return ONLY one valid JSON object. No markdown fences, no commentary before or after.";
    const messages = [
      { role: "system", content: system },
      { role: "user", content: prompt }
    ];
    let text = await chat(messages, {
      stream: false,
      jsonMode: true,
      temperature: opts.temperature != null ? opts.temperature : 0.2,
      maxTokens: opts.maxTokens,
      task: opts.task
    });
    try {
      return parseJsonLoose(text);
    } catch (e) {
      const repair = await chat(
        messages.concat([
          { role: "assistant", content: String(text).slice(0, 12000) },
          { role: "user", content: "That was not valid JSON. Reply with ONLY the corrected JSON object, no fences." }
        ]),
        { stream: false, jsonMode: true, temperature: 0, maxTokens: opts.maxTokens, task: opts.task }
      );
      return parseJsonLoose(repair);
    }
  }

  async function models() {
    let res = null;
    if (await isProxyAvailable()) {
      try {
        const proxyRes = await fetch("/api/llm/models", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ baseUrl: settings.baseUrl, apiKey: settings.apiKey })
        });
        if (![502, 503, 504].includes(proxyRes.status) || isLocal()) {
          res = proxyRes;
        }
      } catch (e) {
        if (isLocal()) throw connectionError(e);
      }
    }
    if (!res) {
      res = await fetch(modelsUrl(settings.baseUrl), {
        method: "GET",
        headers: settings.apiKey ? { Authorization: "Bearer " + settings.apiKey } : {}
      }).catch((e) => {
        throw connectionError(e);
      });
    }
    if (!res.ok) throw await responseError(res);

    const data = await res.json();
    const list = Array.isArray(data) ? data : data.models || data.data || [];
    return list
      .map((item) => (typeof item === "string" ? item : item.id || item.name || item.model))
      .filter(Boolean);
  }

  async function test() {
    // The free shared endpoint charges a rate-limit slot for every chat request,
    // so verify it by listing models instead of sending a throwaway prompt.
    if (isFreeTier()) {
      const list = await models();
      return "OK - free AI reachable" + (list.length ? " (" + list.length + " model)" : "");
    }
    const reply = await chat(
      [
        { role: "system", content: "Reply with exactly: OK" },
        { role: "user", content: "Connection test." }
      ],
      { stream: false, maxTokens: 12, temperature: 0 }
    );
    return reply.trim();
  }

  window.LLM = {
    PRESETS,
    TASK_ROUTES,
    get,
    save,
    isConfigured,
    isLocal,
    isFreeTier,
    isProxyAvailable,
    resolveModel,
    chat,
    json,
    models,
    test
  };
})();

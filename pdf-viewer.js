(function () {
  "use strict";

  var STYLE_ID = "mm-pdf-viewer-styles";
  var MODAL_ID = "mm-pdf-modal";
  var activePdfDoc = null;
  var activePage = 1;
  var activeScale = 1.2;
  var activeUrl = "";
  var activeRawHref = "";
  var activeTitle = "";
  var nativeMode = false;
  var renderTask = null;
  var activeBlobCache = {};

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = [
      ".mm-pdf-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(5,7,13,0.82);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;}",
      ".mm-pdf-dialog{width:min(1100px,100%);height:min(90vh,860px);background:#12151f;color:#eef2ff;border:1px solid rgba(255,255,255,0.14);border-radius:14px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,0.55);font-family:Inter,system-ui,-apple-system,sans-serif;}",
      ".mm-pdf-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;background:#0b0e17;border-bottom:1px solid rgba(255,255,255,0.1);}",
      ".mm-pdf-title{font-size:13.5px;font-weight:700;color:#f8fafc;max-width:280px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".mm-pdf-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}",
      ".mm-pdf-btn{appearance:none;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.06);color:#f1f5f9;font:inherit;font-size:12.5px;font-weight:600;padding:6px 10px;border-radius:8px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:5px;line-height:1.2;}",
      ".mm-pdf-btn:hover{background:rgba(255,255,255,0.14);border-color:rgba(255,255,255,0.28);}",
      ".mm-pdf-btn.primary{background:#6366f1;border-color:#6366f1;color:#fff;}",
      ".mm-pdf-btn.primary:hover{background:#4f46e5;}",
      ".mm-pdf-btn:disabled{opacity:0.45;cursor:not-allowed;}",
      ".mm-pdf-page-box{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;color:#cbd5e1;}",
      ".mm-pdf-page-input{width:52px;padding:4px 6px;border-radius:6px;border:1px solid rgba(255,255,255,0.2);background:#090b12;color:#fff;text-align:center;font:inherit;font-size:12.5px;}",
      ".mm-pdf-stage{flex:1;overflow:auto;background:#1a1e2c;display:flex;flex-direction:column;align-items:center;padding:18px;gap:12px;position:relative;}",
      ".mm-pdf-canvas{background:#fff;border-radius:6px;box-shadow:0 8px 32px rgba(0,0,0,0.45);max-width:100%;height:auto;}",
      ".mm-pdf-iframe{width:100%;height:100%;border:0;background:#fff;border-radius:6px;}",
      ".mm-pdf-status{font-size:13px;color:#cbd5e1;padding:14px 18px;background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.12);border-radius:10px;text-align:center;max-width:520px;}",
      ".mm-pdf-toast{position:fixed;right:18px;bottom:18px;z-index:10000;max-width:360px;background:#111827;color:#f8fafc;border:1px solid rgba(255,255,255,0.18);border-radius:12px;padding:11px 14px;font-family:Inter,system-ui,sans-serif;font-size:13px;line-height:1.45;box-shadow:0 16px 40px rgba(0,0,0,0.45);}",
      ".mm-pdf-toast a{color:#a5b4fc;font-weight:600;text-decoration:underline;}"
    ].join("");
    document.head.appendChild(s);
  }

  function parsePdfHref(href) {
    var clean = String(href || "").trim();
    var hashIdx = clean.indexOf("#");
    var base = hashIdx >= 0 ? clean.slice(0, hashIdx) : clean;
    var hash = hashIdx >= 0 ? clean.slice(hashIdx + 1) : "";
    var pageMatch = hash.match(/page=(\d+)/i);
    var page = pageMatch ? Math.max(1, parseInt(pageMatch[1], 10)) : 1;
    var fileName = base.split("?")[0].split("/").pop() || "AL2002_Manual.pdf";
    return { base: base, page: page, fileName: fileName, rawHref: clean };
  }

  function showPdfToast(htmlMsg, ms) {
    ensureStyles();
    var old = document.getElementById("mm-pdf-toast");
    if (old) old.remove();
    var t = document.createElement("div");
    t.id = "mm-pdf-toast";
    t.className = "mm-pdf-toast";
    t.innerHTML = htmlMsg;
    document.body.appendChild(t);
    setTimeout(function () {
      if (t && t.parentNode) t.remove();
    }, ms || 5200);
  }

  function triggerBlobDownload(blob, fileName) {
    var objUrl = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = objUrl;
    a.download = fileName;
    a.setAttribute("data-pdf-native", "1");
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      a.remove();
      URL.revokeObjectURL(objUrl);
    }, 2000);
  }

  async function fetchPdfArrayBuffer(url, onProgress) {
    var res = await fetch(url, { credentials: "same-origin" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    var totalHeader = parseInt(res.headers.get("Content-Length") || "0", 10) || 0;
    if (!res.body || typeof res.body.getReader !== "function") {
      return await res.arrayBuffer();
    }
    var reader = res.body.getReader();
    var chunks = [];
    var received = 0;
    while (true) {
      var step = await reader.read();
      if (step.done) break;
      chunks.push(step.value);
      received += step.value.byteLength;
      if (onProgress) onProgress(received, totalHeader);
    }
    var out = new Uint8Array(received);
    var offset = 0;
    for (var i = 0; i < chunks.length; i++) {
      out.set(chunks[i], offset);
      offset += chunks[i].byteLength;
    }
    return out.buffer;
  }

  window.downloadLabPdf = async function (href, explicitName, triggerEl) {
    var info = parsePdfHref(href);
    var fileName = explicitName || info.fileName;
    var origText = triggerEl ? triggerEl.textContent : "";
    if (triggerEl) {
      triggerEl.dataset.origText = origText;
      triggerEl.textContent = "Downloading...";
      triggerEl.setAttribute("aria-busy", "true");
    }
    try {
      var blob = activeBlobCache[info.base];
      if (!blob) {
        var buf = await fetchPdfArrayBuffer(info.base, function (got, total) {
          if (triggerEl && got > 0) {
            var mb = (got / (1024 * 1024)).toFixed(1);
            triggerEl.textContent = total > 0 ? ("Saving " + Math.round((got / total) * 100) + "%") : ("Saving " + mb + " MB");
          }
        });
        blob = new Blob([buf], { type: "application/pdf" });
        activeBlobCache[info.base] = blob;
      }
      triggerBlobDownload(blob, fileName);
      var dlUrl = info.base + (info.base.indexOf("?") >= 0 ? "&" : "?") + "download=1";
      showPdfToast(
        "<strong>Saving " + escapeHtml(fileName) + "</strong> (" + (blob.size / (1024 * 1024)).toFixed(1) + " MB). " +
        "If your preview frame blocks downloads, <a href=\"" + escapeAttr(dlUrl) + "\" target=\"_blank\" rel=\"noopener\" data-pdf-native=\"1\">open direct download</a> or click <strong>Open Original PDF</strong>.",
        6500
      );
    } catch (err) {
      var fallbackUrl = info.base + (info.base.indexOf("?") >= 0 ? "&" : "?") + "download=1";
      showPdfToast(
        "Could not stream directly (" + escapeHtml(err && err.message ? err.message : "network error") + "). " +
        "<a href=\"" + escapeAttr(fallbackUrl) + "\" target=\"_blank\" rel=\"noopener\" data-pdf-native=\"1\">Try direct download link</a>",
        7000
      );
      window.open(fallbackUrl, "_blank", "noopener");
    } finally {
      if (triggerEl) {
        triggerEl.textContent = triggerEl.dataset.origText || origText;
        triggerEl.removeAttribute("aria-busy");
      }
    }
  };

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(s) {
    return escapeHtml(s);
  }

  function closeModal() {
    var m = document.getElementById(MODAL_ID);
    if (m) m.remove();
    if (renderTask && typeof renderTask.cancel === "function") {
      try { renderTask.cancel(); } catch (e) {}
    }
    renderTask = null;
    activePdfDoc = null;
  }

  function updateToolbarState() {
    var prevBtn = document.getElementById("mmPdfPrev");
    var nextBtn = document.getElementById("mmPdfNext");
    var pageInput = document.getElementById("mmPdfPageInput");
    var totalEl = document.getElementById("mmPdfTotalPages");
    var zoomEl = document.getElementById("mmPdfZoomLabel");
    var modeBtn = document.getElementById("mmPdfModeBtn");
    if (!pageInput) return;
    pageInput.value = String(activePage);
    if (activePdfDoc) {
      totalEl.textContent = "/ " + activePdfDoc.numPages;
      prevBtn.disabled = activePage <= 1 || nativeMode;
      nextBtn.disabled = activePage >= activePdfDoc.numPages || nativeMode;
    } else {
      totalEl.textContent = "";
      prevBtn.disabled = true;
      nextBtn.disabled = true;
    }
    if (zoomEl) zoomEl.textContent = Math.round(activeScale * 100) + "%";
    if (modeBtn) modeBtn.textContent = nativeMode ? "Built-in Canvas View" : "Browser PDF Mode";
  }

  async function renderCurrentPage() {
    var stage = document.getElementById("mmPdfStage");
    if (!stage) return;
    if (nativeMode) {
      stage.innerHTML = "<iframe class=\"mm-pdf-iframe\" src=\"" + escapeAttr(activeUrl + "#page=" + activePage) + "\" title=\"" + escapeAttr(activeTitle) + "\"></iframe>";
      updateToolbarState();
      return;
    }
    if (!activePdfDoc) return;
    if (activePage < 1) activePage = 1;
    if (activePage > activePdfDoc.numPages) activePage = activePdfDoc.numPages;
    updateToolbarState();

    try {
      if (renderTask && typeof renderTask.cancel === "function") {
        try { renderTask.cancel(); } catch (e) {}
      }
      var page = await activePdfDoc.getPage(activePage);
      var viewport = page.getViewport({ scale: activeScale });
      var dpr = Math.min(window.devicePixelRatio || 1, 2);

      var canvas = document.createElement("canvas");
      canvas.className = "mm-pdf-canvas";
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = Math.floor(viewport.width) + "px";
      canvas.style.height = Math.floor(viewport.height) + "px";

      stage.innerHTML = "";
      stage.appendChild(canvas);
      stage.scrollTop = 0;

      var ctx = canvas.getContext("2d");
      renderTask = page.render({
        canvasContext: ctx,
        transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null,
        viewport: viewport
      });
      await renderTask.promise;
      renderTask = null;
    } catch (err) {
      if (err && err.name === "RenderingCancelledException") return;
      stage.innerHTML =
        "<div class=\"mm-pdf-status\">" +
        "<p style=\"margin:0 0 10px;\">Could not render page in canvas (" + escapeHtml(err && err.message ? err.message : "unknown error") + "). Switching to browser PDF frame:</p>" +
        "</div>" +
        "<iframe class=\"mm-pdf-iframe\" src=\"" + escapeAttr(activeUrl + "#page=" + activePage) + "\" title=\"" + escapeAttr(activeTitle) + "\"></iframe>";
    }
  }

  window.openLabPdf = async function (href, title) {
    ensureStyles();
    closeModal();

    var info = parsePdfHref(href);
    activeUrl = info.base;
    activeRawHref = info.rawHref;
    activePage = info.page;
    activeTitle = title || info.fileName;
    activeScale = window.innerWidth < 720 ? 0.9 : 1.25;
    nativeMode = false;

    var backdrop = document.createElement("div");
    backdrop.id = MODAL_ID;
    backdrop.className = "mm-pdf-backdrop";
    backdrop.innerHTML =
      "<div class=\"mm-pdf-dialog\" role=\"dialog\" aria-modal=\"true\" aria-label=\"PDF Viewer\">" +
      "  <div class=\"mm-pdf-bar\">" +
      "    <div class=\"mm-pdf-title\" title=\"" + escapeAttr(activeTitle) + "\">" + escapeHtml(activeTitle) + "</div>" +
      "    <div class=\"mm-pdf-controls\">" +
      "      <button type=\"button\" class=\"mm-pdf-btn\" id=\"mmPdfPrev\">&larr; Prev</button>" +
      "      <span class=\"mm-pdf-page-box\">Page <input type=\"number\" min=\"1\" class=\"mm-pdf-page-input\" id=\"mmPdfPageInput\" value=\"" + activePage + "\"> <span id=\"mmPdfTotalPages\"></span></span>" +
      "      <button type=\"button\" class=\"mm-pdf-btn\" id=\"mmPdfNext\">Next &rarr;</button>" +
      "      <button type=\"button\" class=\"mm-pdf-btn\" id=\"mmPdfZoomOut\" title=\"Zoom out\">&minus;</button>" +
      "      <span id=\"mmPdfZoomLabel\" style=\"font-size:12px;color:#cbd5e1;min-width:40px;text-align:center;\">125%</span>" +
      "      <button type=\"button\" class=\"mm-pdf-btn\" id=\"mmPdfZoomIn\" title=\"Zoom in\">+</button>" +
      "      <button type=\"button\" class=\"mm-pdf-btn\" id=\"mmPdfModeBtn\">Browser PDF Mode</button>" +
      "      <button type=\"button\" class=\"mm-pdf-btn primary\" id=\"mmPdfDownloadBtn\">Download PDF</button>" +
      "      <a class=\"mm-pdf-btn\" id=\"mmPdfNewTabBtn\" href=\"" + escapeAttr(activeRawHref) + "\" target=\"_blank\" rel=\"noopener\" data-pdf-native=\"1\">Open in New Tab</a>" +
      "      <button type=\"button\" class=\"mm-pdf-btn\" id=\"mmPdfCloseBtn\">Close</button>" +
      "    </div>" +
      "  </div>" +
      "  <div class=\"mm-pdf-stage\" id=\"mmPdfStage\">" +
      "    <div class=\"mm-pdf-status\">Loading PDF document (" + escapeHtml(info.fileName) + ", page " + activePage + ")...</div>" +
      "  </div>" +
      "</div>";

    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) closeModal();
    });
    document.getElementById("mmPdfCloseBtn").onclick = closeModal;
    document.getElementById("mmPdfDownloadBtn").onclick = function () {
      window.downloadLabPdf(activeUrl, info.fileName, this);
    };
    document.getElementById("mmPdfPrev").onclick = function () {
      if (activePage > 1) { activePage--; renderCurrentPage(); }
    };
    document.getElementById("mmPdfNext").onclick = function () {
      if (activePdfDoc && activePage < activePdfDoc.numPages) { activePage++; renderCurrentPage(); }
    };
    document.getElementById("mmPdfZoomOut").onclick = function () {
      activeScale = Math.max(0.55, +(activeScale - 0.15).toFixed(2));
      renderCurrentPage();
    };
    document.getElementById("mmPdfZoomIn").onclick = function () {
      activeScale = Math.min(2.6, +(activeScale + 0.15).toFixed(2));
      renderCurrentPage();
    };
    document.getElementById("mmPdfModeBtn").onclick = function () {
      nativeMode = !nativeMode;
      renderCurrentPage();
    };
    document.getElementById("mmPdfPageInput").onchange = function () {
      var val = parseInt(this.value, 10);
      if (!isNaN(val) && val >= 1) {
        activePage = activePdfDoc ? Math.min(val, activePdfDoc.numPages) : val;
        renderCurrentPage();
      }
    };

    var stage = document.getElementById("mmPdfStage");
    if (!window.pdfjsLib) {
      nativeMode = true;
      renderCurrentPage();
      return;
    }

    try {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdfjs/pdf.worker.min.js";
      var buf;
      if (activeBlobCache[activeUrl]) {
        buf = await activeBlobCache[activeUrl].arrayBuffer();
      } else {
        var statusEl = stage ? stage.querySelector(".mm-pdf-status") : null;
        buf = await fetchPdfArrayBuffer(activeUrl, function (got, total) {
          if (statusEl && got > 0) {
            var gotMb = (got / (1024 * 1024)).toFixed(1);
            var totText = total > 0 ? (" / " + (total / (1024 * 1024)).toFixed(1) + " MB (" + Math.round((got / total) * 100) + "%)") : " MB";
            statusEl.textContent = "Loading " + info.fileName + " (" + gotMb + totText + ")...";
          }
        });
        activeBlobCache[activeUrl] = new Blob([buf], { type: "application/pdf" });
      }
      var loadingTask = window.pdfjsLib.getDocument({ data: new Uint8Array(buf) });
      activePdfDoc = await loadingTask.promise;
      if (activePage > activePdfDoc.numPages) activePage = activePdfDoc.numPages;
      updateToolbarState();
      await renderCurrentPage();
    } catch (err) {
      if (stage) {
        nativeMode = true;
        stage.innerHTML =
          "<div class=\"mm-pdf-status\">Canvas viewer fallback (" + escapeHtml(err && err.message ? err.message : "load failed") + "). Showing browser frame below:</div>" +
          "<iframe class=\"mm-pdf-iframe\" src=\"" + escapeAttr(activeUrl + "#page=" + activePage) + "\" title=\"" + escapeAttr(activeTitle) + "\"></iframe>";
      }
    }
  };

  document.addEventListener("keydown", function (ev) {
    if (!document.getElementById(MODAL_ID)) return;
    if (ev.key === "Escape") {
      closeModal();
    } else if (ev.key === "ArrowLeft" && !nativeMode && activePage > 1 && document.activeElement.tagName !== "INPUT") {
      activePage--;
      renderCurrentPage();
    } else if (ev.key === "ArrowRight" && !nativeMode && activePdfDoc && activePage < activePdfDoc.numPages && document.activeElement.tagName !== "INPUT") {
      activePage++;
      renderCurrentPage();
    }
  });

  document.addEventListener("click", function (ev) {
    var link = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!link) return;
    if (link.hasAttribute("data-pdf-native")) return;
    var href = link.getAttribute("href") || "";
    if (!/\.pdf(\?|#|$)/i.test(href)) return;

    ev.preventDefault();
    if (link.hasAttribute("download") || link.hasAttribute("data-pdf-download")) {
      window.downloadLabPdf(href, link.getAttribute("download") || "", link);
    } else {
      window.openLabPdf(href, link.getAttribute("data-pdf-title") || link.textContent.trim());
    }
  });
})();

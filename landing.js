/* MythicMastery AI — landing page interactions (vanilla, no dependencies) */
(function () {
  "use strict";
  var reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- navbar ---------- */
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById("navBurger");
  var links = document.getElementById("navLinks");
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- count-up factual inventory counters ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (reduced || isNaN(target)) { el.textContent = isNaN(target) ? el.textContent : target.toFixed(decimals); return; }
    var start = null, dur = 1100;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* ---------- particle sphere (hero + CTA) ---------- */
  function initSphere(canvas) {
    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;
    var W, H, pts = [], raf = null, running = false, t = 0;
    var COLORS = ["#fb923c", "#f43f5e", "#a78bfa", "#fdba74", "#c4b5fd"];
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function build() {
      pts = [];
      var N = reduced ? 90 : 170;
      for (var i = 0; i < N; i++) {
        var u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2;
        var s = Math.sqrt(1 - u * u);
        pts.push({ x: s * Math.cos(th), y: u, z: s * Math.sin(th), c: COLORS[(Math.random() * COLORS.length) | 0], r: Math.random() * 1.6 + 0.7, tw: Math.random() * Math.PI * 2 });
      }
    }
    function draw() {
      t += 0.0035;
      ctx.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.34;
      var cosA = Math.cos(t), sinA = Math.sin(t);
      var cosB = Math.cos(t * 0.55), sinB = Math.sin(t * 0.55);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var x1 = p.x * cosA - p.z * sinA;
        var z1 = p.x * sinA + p.z * cosA;
        var y2 = p.y * cosB - z1 * sinB;
        var z2 = p.y * sinB + z1 * cosB;
        var persp = 2.6 / (2.6 - z2);
        var sx = cx + x1 * R * persp, sy = cy + y2 * R * persp;
        var depth = (z2 + 1) * 0.5;
        var tw = 0.7 + 0.3 * Math.sin(t * 4 + p.tw);
        ctx.globalAlpha = (0.14 + depth * 0.68) * tw;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(sx, sy, p.r * persp, 0, Math.PI * 2);
        ctx.fill();
      }
      if (running && !reduced) raf = requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener("resize", resize);
    if (reduced) { draw(); return; }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        running = entries[0].isIntersecting;
        if (running && !raf) draw();
        if (!running && raf) { cancelAnimationFrame(raf); raf = null; }
      }).observe(canvas);
    } else {
      running = true; draw();
    }
  }
  document.querySelectorAll("[data-sphere]").forEach(initSphere);

  /* ---------- hero console subtle tilt ---------- */
  var card = document.getElementById("consoleCard");
  if (card && !reduced && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "perspective(1100px) rotateY(" + (dx * 5) + "deg) rotateX(" + (-dy * 4) + "deg)";
    });
    card.addEventListener("mouseleave", function () { card.style.transform = ""; });
  }

  /* ---------- showcase environments ---------- */
  var ENV = {
    notebook: {
      url: "app.html?view=lab&id=mid-exam&tab=paper",
      html:
        '<div class="code-cells">' +
          '<div class="code-cell"><span class="cell-num">Q1</span><div><pre><span class="cm"># Mid Exam Q1 (25 marks) — QoS A* Routing</span>\nMinimize total energy from S to T subject to:\n  latency &lt;= max_latency AND min_bw &gt;= req_bw\nSkip B blocked nodes and K blocked edges.</pre></div><span class="cell-status ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span></div>' +
          '<div class="code-cell"><span class="cell-num">WHY</span><div><pre><span class="cm"># Step-by-step walkthrough attached</span>\n1. Node 3 is blocked -> skips 1-&gt;3-&gt;5 immediately.\n2. Valid path 1-&gt;2-&gt;4-&gt;5 has energy 7, lat 8, bw 10.</pre></div><span class="cell-status ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span></div>' +
          '<div class="checkpoint"><strong>Original Paper + Guide</strong><span>Read exact requirements, sample I/O, and page-linked PDF before coding.</span><span class="cp-meta">PDF p.164</span></div>' +
        "</div>" +
        '<div class="side-panel">' +
          '<div class="panel-box"><h5>INCLUDED PAPERS</h5><p class="prog-line">Labs 1&ndash;8.1, Mid Exam, Quizzes 1&ndash;3 &amp; Labs 10&ndash;14</p></div>' +
          '<div class="panel-box"><h5>MODULE FLOW</h5><div class="seg-bar"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div><p class="prog-line">Learn &rarr; Paper &rarr; Quiz &rarr; Drill &rarr; Code</p></div>' +
          '<div class="hint-box"><h5>OPEN PDF MANUAL</h5>Link directly to the exact page in the merged PDF.</div>' +
        "</div>"
    },
    studio: {
      url: "app.html?view=lab&id=lab-4&tab=code",
      html:
        '<div class="code-cells">' +
          '<div class="code-cell"><span class="cell-num">[1]</span><div><pre><span class="kw">import</span> heapq\n<span class="kw">def</span> <span class="fn">astar</span>(grid, start, goal):\n    h = <span class="kw">lambda</span> r, c: <span class="fn">abs</span>(r-goal[<span class="num">0</span>]) + <span class="fn">abs</span>(c-goal[<span class="num">1</span>])\n    pq = [(<span class="fn">h</span>(*start), <span class="num">0</span>, start)]</pre></div><span class="cell-status ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span></div>' +
          '<div class="code-cell"><span class="cell-num">[2]</span><div><pre><span class="cm"># Local /api/run stdout:</span>\nTotal Path Cost: <span class="num">8</span>\nA* expanded <span class="num">14</span> nodes; GBFS expanded <span class="num">9</span> nodes.</pre></div><span class="cell-status run"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg></span></div>' +
          '<div class="checkpoint"><strong>Exam Rubric Passed</strong><span>Manhattan heuristic, priority queue, parent tracking, and path verified.</span><span class="cp-meta">local python</span></div>' +
        "</div>" +
        '<div class="side-panel">' +
          '<div class="panel-box"><h5>OFFLINE DATA</h5><p class="prog-line">One-click synthetic CSVs &amp; X-ray PNGs for dataset labs</p></div>' +
          '<div class="panel-box"><h5>PLOTS</h5><p class="prog-line">Matplotlib charts render directly below your output</p></div>' +
          '<div class="hint-box"><h5>EXAM MODE</h5>Toggle off blueprint hints and race the 25-minute timer.</div>' +
        "</div>"
    },
    arena: {
      url: "app.html?view=tutor",
      html:
        '<div class="code-cells">' +
          '<div class="arena-grid">' +
            '<div class="arena-card winner"><h5>SOCRATIC AI TUTOR</h5>&ldquo;Why did your validation accuracy stay at 50%? Check whether you leaked X_test into StandardScaler or skipped sigmoid thresholding.&rdquo;<p class="score">Free preset or own API key</p></div>' +
            '<div class="arena-card"><h5>PASTE ANY LAB / .DOCX</h5>&ldquo;Upload or paste a manual &rarr; extracts tasks, suggests prerequisites, or generates a custom study module.&rdquo;<p class="score" style="color:var(--ink-400)">Runs in browser</p></div>' +
          "</div>" +
          '<div class="checkpoint"><strong>No hidden subscription</strong><span>Runs via local server proxy or directly from your browser in static mode.</span><span class="cp-meta">$0</span></div>' +
        "</div>" +
        '<div class="side-panel">' +
          '<div class="panel-box"><h5>PROVIDERS</h5><p class="prog-line">Free no-key preset, OpenRouter, Groq, Ollama, LM Studio</p></div>' +
          '<div class="panel-box"><h5>REVIEW CODE</h5><p class="prog-line">Sends traceback or draft to get structured feedback</p></div>' +
          '<div class="hint-box"><h5>PRIVACY</h5>Any API key you enter stays in your own browser localStorage.</div>' +
        "</div>"
    }
  };
  var envBody = document.getElementById("envBody");
  var envUrl = document.getElementById("envUrl");
  function setEnv(key) {
    if (!envBody || !envUrl || !ENV[key]) return;
    envBody.innerHTML = ENV[key].html;
    envUrl.textContent = ENV[key].url;
    document.querySelectorAll(".env-item").forEach(function (b) {
      var on = b.getAttribute("data-env") === key;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
  }
  document.querySelectorAll(".env-item").forEach(function (b) {
    b.addEventListener("click", function () { setEnv(b.getAttribute("data-env")); });
  });
  setEnv("notebook");

  /* ---------- landing curriculum tabs ---------- */
  var CURRICULUM = {
    early: [
      { id: "L01", name: "Python Basics, Slicing (Part 8.1) & Menu App", tag: "4 tasks", cls: "tag-green", href: "app.html?view=lab&id=lab-1" },
      { id: "L02", name: "NumPy, Pandas EDA & Matplotlib Charts", tag: "2 tasks", cls: "tag-green", href: "app.html?view=lab&id=lab-2" },
      { id: "L03", name: "Blind Search: BFS, DFS, UCS & IDS", tag: "3 tasks", cls: "tag-amber", href: "app.html?view=lab&id=lab-3" },
      { id: "L04", name: "Informed Search: GBFS & A* on Grids", tag: "2 tasks", cls: "tag-amber", href: "app.html?view=lab&id=lab-4" },
      { id: "L05", name: "Game Playing: Minimax & Alpha-Beta", tag: "2 tasks", cls: "tag-amber", href: "app.html?view=lab&id=lab-5" },
      { id: "L06", name: "Hill Climbing & Random-Restart Search", tag: "2 tasks", cls: "tag-amber", href: "app.html?view=lab&id=lab-6" },
      { id: "L07", name: "Genetic Algorithms (v1): Roulette Selection", tag: "3 tasks", cls: "tag-violet", href: "app.html?view=lab&id=lab-7" },
      { id: "L7b", name: "Genetic Algorithms (v2): Tournament & Rank", tag: "3 tasks", cls: "tag-violet", href: "app.html?view=lab&id=lab-7b" },
      { id: "L08", name: "Data Cleaning, IQR Outliers & Scaling", tag: "3 tasks", cls: "tag-violet", href: "app.html?view=lab&id=lab-8" },
      { id: "L8.1", name: "Leakage-Free Pipelines & Feature Prep", tag: "2 tasks", cls: "tag-violet", href: "app.html?view=lab&id=lab-8-1" }
    ],
    exams: [
      { id: "MID", name: "Mid Exam + AI Quiz 1 (QoS A* & Alpha-Beta)", tag: "3 tasks", cls: "tag-violet", href: "app.html?view=lab&id=mid-exam" },
      { id: "QZ1", name: "Quiz 1 (Fall 2026): Pandas EDA & Iris Plots", tag: "2 tasks", cls: "tag-amber", href: "app.html?view=lab&id=quiz-1" },
      { id: "QZ2", name: "Quiz 2 (Fall 2026): Loan Prep & Classifiers", tag: "3 tasks", cls: "tag-amber", href: "app.html?view=lab&id=quiz-2" },
      { id: "QZ3", name: "Quiz 3 (Fall 2026): Chest X-Ray Pneumonia CNN", tag: "3 tasks", cls: "tag-violet", href: "app.html?view=lab&id=quiz-3" }
    ],
    later: [
      { id: "L10", name: "Perceptron & ANN from scratch", tag: "3 tasks", cls: "tag-green", href: "app.html?view=lab&id=lab-10" },
      { id: "L11A", name: "Learning Curves, K-Fold & Regularization", tag: "3 tasks", cls: "tag-amber", href: "app.html?view=lab&id=lab-11a" },
      { id: "L11B", name: "Explainable AI: LIME & SHAP", tag: "3 tasks", cls: "tag-amber", href: "app.html?view=lab&id=lab-11b" },
      { id: "L12", name: "Ensembles: Voting, Blending & Stacking", tag: "3 tasks", cls: "tag-amber", href: "app.html?view=lab&id=lab-12" },
      { id: "L13", name: "CNNs & 5-Line PyTorch Training Loop", tag: "3 tasks", cls: "tag-violet", href: "app.html?view=lab&id=lab-13" },
      { id: "L14", name: "K-Means from scratch & Agglomerative", tag: "3 tasks", cls: "tag-violet", href: "app.html?view=lab&id=lab-14" }
    ],
    bridge: [
      { id: "B1", name: "Variables, f-Strings & Slicing", tag: "Bridge", cls: "tag-green", href: "app.html?view=bridge&id=bridge-1" },
      { id: "B2", name: "Functions, Tuples & List Comprehensions", tag: "Bridge", cls: "tag-green", href: "app.html?view=bridge&id=bridge-2" },
      { id: "B3", name: "Classes, self & Inheritance", tag: "Bridge", cls: "tag-green", href: "app.html?view=bridge&id=bridge-3" },
      { id: "B4", name: "NumPy Arrays, axis & Vectorization", tag: "Bridge", cls: "tag-amber", href: "app.html?view=bridge&id=bridge-4" },
      { id: "B5", name: "Pandas DataFrames & Cleaning", tag: "Bridge", cls: "tag-amber", href: "app.html?view=bridge&id=bridge-5" },
      { id: "B6", name: "Universal 6-Step ML Pipeline", tag: "Bridge", cls: "tag-amber", href: "app.html?view=bridge&id=bridge-6" },
      { id: "B7", name: "Loops, Dicts & Exam Idioms", tag: "Bridge", cls: "tag-green", href: "app.html?view=bridge&id=bridge-7" }
    ]
  };
  var currList = document.getElementById("currList");
  function setCurriculum(key) {
    if (!currList || !CURRICULUM[key]) return;
    currList.innerHTML = CURRICULUM[key].map(function (item) {
      return (
        '<a class="lab-row" href="' + item.href + '">' +
          '<span class="lab-id">' + item.id + '</span>' +
          '<div class="lab-mid"><span class="lab-name">' + item.name + '</span><span class="lab-bar"><i style="--w:100%"></i></span></div>' +
          '<span class="tag ' + item.cls + '">' + item.tag + '</span>' +
        '</a>'
      );
    }).join("");
    document.querySelectorAll("[data-curr]").forEach(function (b) {
      var on = b.getAttribute("data-curr") === key;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
  }
  document.querySelectorAll("[data-curr]").forEach(function (b) {
    b.addEventListener("click", function () { setCurriculum(b.getAttribute("data-curr")); });
  });
  setCurriculum("early");

  /* ---------- FAQ accordion (honest facts only) ---------- */
  var FAQS = [
    { q: "Do I need prior Python or AI experience?", a: "No. Stage 0 includes 7 quick Bridge lessons translating C++ intuition (variables, slicing, tuples, classes, NumPy, Pandas, and loops) straight into Python before you start Labs 1\u201314." },
    { q: "Are the original lab manuals, quizzes, and mid exam attached?", a: "Yes. Every lab, Fall 2026 quiz, and the mid exam includes a dedicated Question Paper & Guide tab with the verbatim tasks, sample input/output, step-by-step reasoning, and direct deep links to the exact page in the bundled PDF manual." },
    { q: "Does this use cloud GPUs or run locally?", a: "There are no cloud GPUs on the site. Pure-Python labs (Labs 1, 3\u20137, Mid Exam) execute directly via your local Python server (server.py), while ML/DL labs (Labs 2, 8, Quizzes, Labs 10\u201314) run locally once numpy, pandas, matplotlib, scikit-learn, and PyTorch/TensorFlow are installed. Rubric checks, quizzes, drills, and synthetic helper snippets work everywhere, even offline." },
    { q: "Is everything really free? Will anything move behind a paywall?", a: "Everything is 100% free and open source under github.com/ahmykhan/MythicMasteryAI. Our goal is to keep high-quality AI study tools accessible to every student without subscriptions, paywalls, or accounts." },
    { q: "How does the AI Tutor work without an account?", a: "A shared free no-key preset works out of the box from your browser (rate-limited). If you want faster or longer responses, open AI Settings and supply your own OpenRouter, Groq, Ollama, or LM Studio key \u2014 stored only in your browser." },
    { q: "Can I contribute fixes, extra explanations, or new labs?", a: "Yes! Visit https://github.com/ahmykhan/MythicMasteryAI to open a Pull Request or Issue. Contributions that clarify tricky questions, fix edge cases, or expand the study notes are always welcome." }
  ];
  var faqList = document.getElementById("faqList");
  var plusSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  if (faqList) {
    FAQS.forEach(function (f, i) {
      var item = document.createElement("div");
      item.className = "faq-item" + (i === 0 ? " open" : "");
      item.innerHTML =
        '<button class="faq-q" aria-expanded="' + (i === 0) + '">' + f.q + '<span class="faq-ico">' + plusSvg + "</span></button>" +
        '<div class="faq-a"><div class="faq-a-inner"><p>' + f.a + "</p></div></div>";
      item.querySelector(".faq-q").addEventListener("click", function () {
        var wasOpen = item.classList.contains("open");
        faqList.querySelectorAll(".faq-item").forEach(function (o) { o.classList.remove("open"); o.querySelector(".faq-q").setAttribute("aria-expanded", "false"); });
        if (!wasOpen) { item.classList.add("open"); item.querySelector(".faq-q").setAttribute("aria-expanded", "true"); }
      });
      faqList.appendChild(item);
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

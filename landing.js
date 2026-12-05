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
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });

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

  /* ---------- marquee (campuses) ---------- */
  var campuses = ["MIT", "IIT Bombay", "NUS", "ETH Zürich", "UC Berkeley", "University of Toronto", "TU Munich", "KAIST", "Oxford", "Stanford"];
  var capSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5ZM6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5"/></svg>';
  var track = document.getElementById("marqueeTrack");
  if (track) {
    var html = "";
    for (var r = 0; r < 2; r++) {
      campuses.forEach(function (c) { html += '<span class="marquee-item">' + capSvg + c + "</span>"; });
    }
    track.innerHTML = html;
  }

  /* ---------- count-up stats ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (reduced) { el.textContent = target.toFixed(decimals); return; }
    var start = null, dur = 1600;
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
      var proj = pts.map(function (p) {
        var x = p.x * cosA - p.z * sinA, z = p.x * sinA + p.z * cosA, y = p.y;
        return { x: cx + x * R, y: cy + y * R, z: z, c: p.c, r: p.r, tw: p.tw };
      });
      /* links between near neighbours */
      ctx.lineWidth = 0.6;
      for (var i = 0; i < proj.length; i++) {
        for (var j = i + 1; j < proj.length; j++) {
          var a = proj[i], b = proj[j];
          var dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 5200) {
            ctx.strokeStyle = "rgba(251,146,60," + (0.14 * (1 - d2 / 5200)).toFixed(3) + ")";
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      proj.sort(function (a, b) { return a.z - b.z; });
      proj.forEach(function (p) {
        var depth = (p.z + 1) / 2;
        var tw = reduced ? 1 : 0.65 + 0.35 * Math.sin(t * 6 + p.tw);
        ctx.globalAlpha = 0.25 + depth * 0.75;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.6 + depth * 0.7) * tw, 0, Math.PI * 2); ctx.fill();
        if (depth > 0.82) {
          ctx.globalAlpha = 0.25;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(draw);
    }
    function start() { if (!running && !reduced) { running = true; raf = requestAnimationFrame(draw); } }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }
    resize();
    if (reduced) { draw(); return; }
    window.addEventListener("resize", resize);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? start() : stop(); }); }, { threshold: 0.05 }).observe(canvas);
    } else { start(); }
  }
  document.querySelectorAll("[data-sphere]").forEach(initSphere);

  /* ---------- hero console tilt (desktop only) ---------- */
  var consoleCard = document.getElementById("consoleCard");
  if (consoleCard && !reduced && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    var hero = document.querySelector(".hero");
    hero.addEventListener("mousemove", function (e) {
      var r = consoleCard.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      consoleCard.style.transform = "perspective(1100px) rotateY(" + (dx * 5).toFixed(2) + "deg) rotateX(" + (-dy * 5).toFixed(2) + "deg)";
    });
    hero.addEventListener("mouseleave", function () { consoleCard.style.transform = ""; });
  }

  /* ---------- showcase environments ---------- */
  var ENV = {
    notebook: {
      url: "mythicmastery.ai/lab/notebook",
      html:
        '<div class="code-cells">' +
          '<div class="code-cell"><span class="cell-num">[1]</span><div><pre><span class="kw">from</span> mythic.datasets <span class="kw">import</span> cifar10\ntrain, test = cifar10(normalize=<span class="num">True</span>)\n<span class="fn">print</span>(train.shape) <span class="cm"># (50000, 3, 32, 32)</span></pre></div><span class="cell-status ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span></div>' +
          '<div class="code-cell"><span class="cell-num">[2]</span><div><pre><span class="kw">class</span> <span class="fn">SmallCNN</span>(nn.Module):\n    <span class="kw">def</span> <span class="fn">__init__</span>(self):\n        self.conv1 = nn.<span class="fn">Conv2d</span>(<span class="num">3</span>, <span class="num">32</span>, <span class="num">3</span>, padding=<span class="num">1</span>)\n        self.conv2 = nn.<span class="fn">Conv2d</span>(<span class="num">32</span>, <span class="num">64</span>, <span class="num">3</span>, padding=<span class="num">1</span>)\n        self.head  = nn.<span class="fn">Linear</span>(<span class="num">64</span> * <span class="num">8</span> * <span class="num">8</span>, <span class="num">10</span>)</pre></div><span class="cell-status ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span></div>' +
          '<div class="code-cell"><span class="cell-num">[3]</span><div><pre>trainer = <span class="fn">Trainer</span>(model, lr=<span class="num">3e-4</span>, epochs=<span class="num">30</span>)\ntrainer.<span class="fn">fit</span>(train, val=test, schedule=<span class="st">"cosine"</span>)</pre></div><span class="cell-status run"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg></span></div>' +
          '<div class="checkpoint"><strong>Checkpoint 3 of 5 passed</strong><span>Nice &mdash; you beat the baseline. Next up: why does cosine annealing help?</span><span class="cp-meta">val_acc 0.942 &ge; 0.90</span></div>' +
        "</div>" +
        '<div class="side-panel">' +
          '<div class="panel-box"><h5>SAMPLE BATCH</h5><div class="tiles">' +
            '<i style="background:linear-gradient(135deg,#38bdf8,#2563eb)"></i><i style="background:linear-gradient(135deg,#34d399,#059669)"></i><i style="background:linear-gradient(135deg,#fb923c,#ea580c)"></i><i style="background:linear-gradient(135deg,#fb7185,#e11d48)"></i>' +
            '<i style="background:linear-gradient(135deg,#94a3b8,#475569)"></i><i style="background:linear-gradient(135deg,#a3e635,#65a30d)"></i><i style="background:linear-gradient(135deg,#a78bfa,#7c3aed)"></i><i style="background:linear-gradient(135deg,#fbbf24,#d97706)"></i>' +
          '</div><p class="tiles-cap">plane &middot; ship &middot; cat &middot; frog &middot; ...</p></div>' +
          '<div class="panel-box"><h5>LAB PROGRESS</h5><div class="seg-bar"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div><p class="prog-line"><strong>72%</strong> &middot; ~8 min left</p></div>' +
          '<div class="hint-box"><h5><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z"/></svg>HINT AVAILABLE</h5>Ask the mentor about receptive fields.</div>' +
        "</div>"
    },
    studio: {
      url: "mythicmastery.ai/lab/studio",
      html:
        '<div class="code-cells">' +
          '<div class="studio-grid">' +
            '<div class="studio-card"><h5>Conv Block A</h5><p>3&rarr;32 channels, 3&times;3, ReLU</p><div class="mini-bar"><i style="--w:64%"></i></div></div>' +
            '<div class="studio-card"><h5>Conv Block B</h5><p>32&rarr;64 channels, max-pool</p><div class="mini-bar"><i style="--w:81%"></i></div></div>' +
            '<div class="studio-card"><h5>Head</h5><p>Flatten &rarr; Linear(4096, 10)</p><div class="mini-bar"><i style="--w:94%"></i></div></div>' +
          "</div>" +
          '<div class="checkpoint"><strong>Variant B wins</strong><span>+2.1% val_acc after swapping in cosine LR. Keep it?</span><span class="cp-meta">params 1.2M</span></div>' +
        "</div>" +
        '<div class="side-panel">' +
          '<div class="panel-box"><h5>COMPARE</h5><p class="prog-line">A: 92.1% &middot; <strong>B: 94.2%</strong> &middot; C: 91.7%</p></div>' +
          '<div class="panel-box"><h5>GPU</h5><p class="prog-line"><strong>A100</strong> &middot; 24 GB &middot; 0.4s/step</p></div>' +
          '<div class="hint-box"><h5><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z"/></svg>TRY THIS</h5>Replace max-pool with stride-2 conv.</div>' +
        "</div>"
    },
    arena: {
      url: "mythicmastery.ai/lab/arena",
      html:
        '<div class="code-cells">' +
          '<div class="arena-grid">' +
            '<div class="arena-card winner"><h5>PROMPT A &middot; SPECIFIC</h5>&ldquo;Explain backprop to a C++ student using arrays and pointers, then quiz me.&rdquo;<p class="score">&#10003; wins &middot; 87% of votes</p></div>' +
            '<div class="arena-card"><h5>PROMPT B &middot; VAGUE</h5>&ldquo;Explain backprop.&rdquo;<p class="score" style="color:var(--ink-400)">13% of votes</p></div>' +
          "</div>" +
          '<div class="checkpoint"><strong>Lesson logged</strong><span>Specificity + role + output format = 3&times; better answers.</span><span class="cp-meta">+40 XP</span></div>' +
        "</div>" +
        '<div class="side-panel">' +
          '<div class="panel-box"><h5>ARENA RANK</h5><p class="prog-line">You: <strong>#3</strong> this week &middot; 1,240 pts</p></div>' +
          '<div class="panel-box"><h5>STREAK</h5><p class="prog-line"><strong>6 days</strong> of daily prompts</p></div>' +
          '<div class="hint-box"><h5><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z"/></svg>MENTOR SAYS</h5>Ask for the exam trap, not just the definition.</div>' +
        "</div>"
    }
  };
  var envBody = document.getElementById("envBody");
  var envUrl = document.getElementById("envUrl");
  function setEnv(key) {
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
      { id: "L01", name: "Python Basics, Slicing (§8.1) & Menu App", tag: "4 tasks", cls: "tag-green", href: "app.html?view=lab&id=lab-1" },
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

  /* ---------- testimonials ---------- */
  var QUOTES = [
    { text: "\u201CI\u2019d watched twenty hours of ML videos and still couldn\u2019t train a model. Two weekends on MythicMastery and I had a working X-ray classifier deployed with a link in my r\u00e9sum\u00e9. The difference is doing.\u201D", name: "Priya Sharma", role: "CS sophomore \u00b7 IIT Delhi", av: "PS", cls: "av-1" },
    { text: "\u201CI came from C++ and thought Python was \u2018just scripting\u2019. The bridge lessons rewired how I think about arrays \u2014 by Lab 13 I was writing PyTorch loops I\u2019d only ever read about.\u201D", name: "Aarav Rao", role: "EE junior \u00b7 NUS", av: "AR", cls: "av-2" },
    { text: "\u201CThe exam simulator is brutal in the best way. 25 minutes, no blueprint, rubric grading. My actual final felt like a rerun of a lab I\u2019d already passed.\u201D", name: "Mei Kwan", role: "Data Science \u00b7 University of Toronto", av: "MK", cls: "av-3" }
  ];
  var qi = 0, qTimer = null;
  var qText = document.getElementById("quoteText"), qName = document.getElementById("quoteName"),
      qRole = document.getElementById("quoteRole"), qAv = document.getElementById("quoteAv"),
      qDots = document.getElementById("quoteDots");
  QUOTES.forEach(function (_, i) {
    var d = document.createElement("button");
    d.setAttribute("aria-label", "Show story " + (i + 1));
    d.addEventListener("click", function () { showQuote(i); restartQuotes(); });
    qDots.appendChild(d);
  });
  function showQuote(i) {
    qi = (i + QUOTES.length) % QUOTES.length;
    qText.classList.add("swap");
    setTimeout(function () {
      qText.textContent = QUOTES[qi].text;
      qName.textContent = QUOTES[qi].name;
      qRole.textContent = QUOTES[qi].role;
      qAv.textContent = QUOTES[qi].av;
      qAv.className = "av lg " + QUOTES[qi].cls;
      qDots.querySelectorAll("button").forEach(function (d, j) { d.classList.toggle("on", j === qi); });
      qText.classList.remove("swap");
    }, 320);
  }
  function restartQuotes() { if (qTimer) clearInterval(qTimer); if (!reduced) qTimer = setInterval(function () { showQuote(qi + 1); }, 7000); }
  document.getElementById("quotePrev").addEventListener("click", function () { showQuote(qi - 1); restartQuotes(); });
  document.getElementById("quoteNext").addEventListener("click", function () { showQuote(qi + 1); restartQuotes(); });
  qDots.querySelectorAll("button")[0].classList.add("on");
  restartQuotes();

  /* ---------- pricing toggle ---------- */
  var billM = document.getElementById("billMonthly"), billY = document.getElementById("billYearly");
  var proPrice = document.getElementById("proPrice"), proNote = document.getElementById("proNote"), campusPrice = document.getElementById("campusPrice");
  function setBilling(yearly) {
    billY.classList.toggle("on", yearly); billM.classList.toggle("on", !yearly);
    billY.setAttribute("aria-pressed", String(yearly)); billM.setAttribute("aria-pressed", String(!yearly));
    proPrice.textContent = yearly ? "$9" : "$12";
    proNote.textContent = yearly ? "Billed $108 yearly \u00b7 7-day free trial" : "Billed monthly \u00b7 cancel anytime";
    campusPrice.textContent = yearly ? "$4" : "$5";
  }
  billM.addEventListener("click", function () { setBilling(false); });
  billY.addEventListener("click", function () { setBilling(true); });

  /* ---------- FAQ accordion ---------- */
  var FAQS = [
    { q: "Do I need coding experience to start?", a: "No. The Foundations track starts with Python basics and teaches everything through short, graded labs. If you can write a for-loop you\u2019re ahead of schedule; if you can\u2019t, you will be by the end of week one." },
    { q: "Is there really a free GPU included?", a: "Yes \u2014 every plan includes free GPU hours each month, and your first labs run on our shared cloud GPUs with PyTorch preinstalled. On the free Explorer plan you get 2 GPU hours a month, which is plenty for the starter labs. Running locally with start-app.bat? Your own Python does the work instead." },
    { q: "How is this different from YouTube or a MOOC?", a: "Videos tell you what a CNN is; here you train one in your first month and get graded on the code. Every module is Learn \u2192 Quiz \u2192 Drill \u2192 Write Full Code, so you can\u2019t finish a lab without actually writing the thing. That\u2019s why our learners retain 3\u00d7 more at 30 days." },
    { q: "How much time does it take each week?", a: "About 3\u20135 hours a week keeps you on the ten-week path \u2014 roughly three 20-minute labs plus a challenge. Labs are built to fit between classes, and your streak and daily goal keep the pace honest without burning you out." },
    { q: "Will the AI mentor just give me the answers?", a: "No \u2014 it\u2019s built to teach, not tell. It explains the why, points at the broken line, and asks you a question before showing a fix. It works out of the box with the free no-key preset, and you can add your own API key in AI Settings for unlimited, longer answers." },
    { q: "Are the certificates recognised by employers?", a: "Every certificate links to the graded labs and deployed projects behind it \u2014 recruiters can open your portfolio page and run your models. It\u2019s proof of skill, not proof of attendance, which is exactly why hiring managers trust it." },
    { q: "Can my club or university use MythicMastery?", a: "Yes. Campus plans add instructor dashboards, private cohorts, custom labs and LMS integration (Canvas, Moodle). Pilot programs start free for AI clubs \u2014 talk to us and we\u2019ll set your cohort up in a day." }
  ];
  var faqList = document.getElementById("faqList");
  var plusSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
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

  /* ---------- CTA form + toast ---------- */
  var toast = document.getElementById("toast"), toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }
  document.getElementById("ctaForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("ctaEmail").value.trim();
    showToast("Welcome to the forge, " + email + " \u2014 opening your first lab\u2026");
    setTimeout(function () { window.location.href = "app.html"; }, 900);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();

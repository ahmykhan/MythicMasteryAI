(function () {
  const STORAGE_KEY = "ai_lab_mastery_v1";

  let state = loadState();
  function parseInitialRoute() {
    try {
      const qs = new URLSearchParams((typeof location !== "undefined" && location.search) || "");
      const view = qs.get("view");
      const id = qs.get("id");
      const tab = qs.get("tab") || "learn";
      if (view === "lab" || view === "bridge") {
        const list = view === "bridge" ? window.BRIDGE_LESSONS : window.LAB_MODULES;
        if (id && Array.isArray(list) && list.some((m) => m.id === id)) {
          return { type: view, id, tab, exIdx: 0 };
        }
      }
      if (view === "exam-sim" || view === "cheatsheet" || view === "tutor" || view === "paste-lab" || view === "home") {
        return { type: view, simIdx: 0 };
      }
    } catch (e) {}
    return null;
  }
  const initialRoute = parseInitialRoute();
  let currentView = initialRoute || state.lastView || { type: "home" };
  let runnerInfo = { online: false, packages: {} };
  let examTimer = { running: false, seconds: 25 * 60, intervalId: null };
  let lastRunError = "";
  let llmBusy = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          completed: parsed.completed || {},
          codeDrafts: parsed.codeDrafts || {},
          customLabs: parsed.customLabs || [],
          theme: parsed.theme || "dark",
          lastView: parsed.lastView || null,
          llmChat: parsed.llmChat || [],
          tutorModule: parsed.tutorModule || null,
          xp: parsed.xp || 0,
          streak: parsed.streak || 0,
          bestStreak: parsed.bestStreak || 0,
          lastStudyDate: parsed.lastStudyDate || null,
          dailyGoal: parsed.dailyGoal || 3,
          today: parsed.today || null,
          achievements: parsed.achievements || {},
          bonuses: parsed.bonuses || {},
          viewedLearn: parsed.viewedLearn || {},
          resume: parsed.resume || null,
          onboarded: !!parsed.onboarded,
          dailyBonusDate: parsed.dailyBonusDate || null
        };
      }
    } catch (e) {}
    return {
      completed: {},
      codeDrafts: {},
      customLabs: [],
      theme: "dark",
      lastView: null,
      llmChat: [],
      tutorModule: null,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      lastStudyDate: null,
      dailyGoal: 3,
      today: null,
      achievements: {},
      bonuses: {},
      viewedLearn: {},
      resume: null,
      onboarded: false,
      dailyBonusDate: null
    };
  }

  function saveState() {
    state.lastView = currentView;
    if (["bridge", "lab", "custom"].includes(currentView.type)) {
      state.resume = {
        type: currentView.type,
        id: currentView.id,
        tab: currentView.tab || "learn",
        exIdx: currentView.exIdx || 0
      };
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInline(str) {
    let s = esc(str);
    s = s.replace(/`([^`]+)`/g, '<code class="inline">$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return s;
  }

  function isModuleDone(moduleId) {
    const c = state.completed[moduleId];
    return !!(c && (c.quiz || c.drill || c.code));
  }

  function countModuleParts(moduleId) {
    const c = state.completed[moduleId] || {};
    return (c.quiz ? 1 : 0) + (c.drill ? 1 : 0) + (c.code ? 1 : 0);
  }

  /* ==================== GAMIFICATION (XP • LEVELS • STREAKS • ACHIEVEMENTS) ==================== */
  const XP_PER_PART = { quiz: 25, drill: 25, code: 50 };
  const PART_META = {
    quiz: { icon: "🧠", action: "Quiz" },
    drill: { icon: "🔁", action: "Drill" },
    code: { icon: "⌨️", action: "Full code" }
  };
  const LEVELS = [
    { min: 0, name: "Rookie" },
    { min: 100, name: "Apprentice" },
    { min: 250, name: "Builder" },
    { min: 450, name: "Model Trainer" },
    { min: 700, name: "Lab Veteran" },
    { min: 1000, name: "Exam Slayer" },
    { min: 1400, name: "AI Architect" }
  ];

  function dateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function todayStr() {
    return dateKey(new Date());
  }

  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return dateKey(d);
  }

  function allModules() {
    return [...(window.BRIDGE_LESSONS || []), ...(window.LAB_MODULES || [])];
  }

  function moduleTypeOf(mod) {
    return (window.BRIDGE_LESSONS || []).includes(mod) ? "bridge" : "lab";
  }

  function countAllParts(part) {
    return allModules().reduce((n, m) => n + ((state.completed[m.id] && state.completed[m.id][part]) ? 1 : 0), 0);
  }

  function totalCompletedParts() {
    return allModules().reduce((n, m) => n + countModuleParts(m.id), 0);
  }

  function readinessStats() {
    const mods = allModules();
    const total = mods.length * 3;
    const done = totalCompletedParts();
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function levelInfo(xp) {
    const value = Math.max(0, Number(xp) || 0);
    let index = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      if (value >= LEVELS[i].min) index = i;
    }
    const current = LEVELS[index];
    const next = LEVELS[index + 1];
    const pct = next ? Math.round(((value - current.min) / (next.min - current.min)) * 100) : 100;
    return { index, name: current.name, value, next: next ? next.min : null, pct };
  }

  function effectiveStreak() {
    if (!state.lastStudyDate) return 0;
    if (state.lastStudyDate === todayStr() || state.lastStudyDate === yesterdayStr()) return state.streak || 0;
    return 0;
  }

  function addXP(amount, opts) {
    opts = opts || {};
    const n = Math.max(0, Math.round(Number(amount) || 0));
    if (!n) return;
    const before = levelInfo(state.xp);
    state.xp = (state.xp || 0) + n;
    const after = levelInfo(state.xp);
    if (!opts.silent && after.index > before.index) {
      showToast({
        icon: "⬆️",
        title: `Level ${after.index + 1} · ${after.name}`,
        msg: "New rank unlocked. Keep the streak alive.",
        tone: "accent",
        duration: 4600
      });
      burstConfetti(44);
    }
  }

  function recordStudy() {
    const t = todayStr();
    if (!state.today || state.today.date !== t) state.today = { date: t, parts: 0, goalBonus: false };
    state.today.parts = (state.today.parts || 0) + 1;

    if (state.lastStudyDate !== t) {
      state.streak = state.lastStudyDate === yesterdayStr() ? (state.streak || 0) + 1 : 1;
      state.lastStudyDate = t;
      state.bestStreak = Math.max(state.bestStreak || 0, state.streak);
      if (state.streak >= 3) {
        showToast({
          icon: "🔥",
          title: `${state.streak}-day streak!`,
          msg: "Come back tomorrow to keep the flame alive.",
          tone: "accent"
        });
      }
    }

    const goal = state.dailyGoal || 3;
    if (!state.today.goalBonus && state.today.parts >= goal) {
      state.today.goalBonus = true;
      addXP(30);
      showToast({ icon: "🎯", title: "Daily goal smashed!", msg: `+30 XP · ${state.today.parts} steps today.`, tone: "green" });
      burstConfetti(34);
    }
  }

  function markDone(moduleId, part) {
    if (!state.completed[moduleId]) state.completed[moduleId] = {};
    const firstTime = !state.completed[moduleId][part];
    state.completed[moduleId][part] = true;

    if (firstTime) {
      const xp = XP_PER_PART[part] || 20;
      addXP(xp);
      recordStudy();
      const meta = PART_META[part] || { icon: "✅", action: "Step" };
      showToast({ icon: meta.icon, title: `${meta.action} complete`, msg: `+${xp} XP · ${moduleTitle(moduleId)}`, tone: "green" });
      burstConfetti(18);
      checkDailyCodeBonus(moduleId, part);
      checkAchievements(false);
    }

    saveState();
    renderNav();
    updateOverallProgress();
  }

  function checkDailyCodeBonus(moduleId, part) {
    if (part !== "code") return;
    const t = todayStr();
    if (state.dailyBonusDate === t) return;
    const daily = getDailyChallenge();
    if (!daily || daily.lab.id !== moduleId) return;
    state.dailyBonusDate = t;
    addXP(50);
    showToast({ icon: "🏅", title: "Daily Challenge cleared!", msg: "+50 XP bonus.", tone: "accent", duration: 4600 });
    burstConfetti(40);
  }

  function moduleTitle(moduleId) {
    const m = findModuleById("bridge", moduleId) || findModuleById("lab", moduleId) || (state.customLabs || []).find((c) => c.id === moduleId);
    return m ? m.title : moduleId;
  }

  function checkAchievements(silent) {
    let changed = false;
    ACHIEVEMENTS.forEach((a) => {
      if (state.achievements[a.id]) return;
      let ok = false;
      try {
        ok = !!a.check();
      } catch (e) {
        ok = false;
      }
      if (!ok) return;
      state.achievements[a.id] = { date: todayStr() };
      changed = true;
      addXP(20, { silent: true });
      if (!silent) {
        showToast({ icon: a.icon, title: "Achievement · " + a.title, msg: a.desc, tone: "accent", duration: 4800 });
        burstConfetti(30);
      }
    });
    return changed;
  }

  const ACHIEVEMENTS = [
    { id: "first", icon: "🚀", title: "First Step", desc: "Complete any quiz, drill or code exercise.", check: () => totalCompletedParts() >= 1 },
    { id: "quiz5", icon: "🧠", title: "Quiz Whiz", desc: "Finish 5 quizzes.", check: () => countAllParts("quiz") >= 5 },
    { id: "drill5", icon: "🔁", title: "Muscle Memory", desc: "Finish 5 fill-in-the-blank drills.", check: () => countAllParts("drill") >= 5 },
    { id: "code3", icon: "⌨️", title: "Code Warrior", desc: "Complete 3 full code exercises.", check: () => countAllParts("code") >= 3 },
    { id: "bridge", icon: "🌉", title: "Bridge Builder", desc: "Complete all 7 Stage-0 bridge lessons.", check: () => (window.BRIDGE_LESSONS || []).every((m) => countModuleParts(m.id) === 3) },
    { id: "cnn", icon: "🖼️", title: "CNN Slayer", desc: "Complete Lab 13's full code exercise.", check: () => !!(state.completed["lab-13"] && state.completed["lab-13"].code) },
    { id: "streak3", icon: "🔥", title: "On Fire", desc: "Reach a 3-day streak.", check: () => (state.bestStreak || 0) >= 3 },
    { id: "streak7", icon: "⚡", title: "Unstoppable", desc: "Reach a 7-day streak.", check: () => (state.bestStreak || 0) >= 7 },
    { id: "level4", icon: "🎖️", title: "Model Trainer", desc: "Reach level 4.", check: () => levelInfo(state.xp).index >= 3 },
    { id: "ready", icon: "🏆", title: "Exam Ready", desc: "Reach 100% exam readiness.", check: () => readinessStats().pct >= 100 },
    { id: "ai", icon: "🤖", title: "AI Curious", desc: "Ask the AI tutor a question.", check: () => (state.llmChat || []).some((m) => m.role === "user") },
    { id: "creator", icon: "🪄", title: "Course Creator", desc: "Generate a full course with AI.", check: () => (state.customLabs || []).some((c) => c.generated) }
  ];

  function getRecommendation() {
    for (const m of allModules()) {
      const c = state.completed[m.id] || {};
      if (c.quiz && c.drill && c.code) continue;
      if (!state.viewedLearn[m.id]) return { mod: m, type: moduleTypeOf(m), tab: "learn", label: "Learn the basics", part: null };
      if (!c.quiz) return { mod: m, type: moduleTypeOf(m), tab: "quiz", label: "Take the quiz", part: "quiz" };
      if (!c.drill) return { mod: m, type: moduleTypeOf(m), tab: "drill", label: "Do the drill", part: "drill" };
      if (!c.code) return { mod: m, type: moduleTypeOf(m), tab: "code", label: "Write the full code", part: "code" };
    }
    return { done: true };
  }

  function allExamItems() {
    const out = [];
    (window.LAB_MODULES || []).forEach((lab) => {
      (lab.exercises || []).forEach((ex) => out.push({ lab, ex }));
    });
    return out;
  }

  function getDailyChallenge() {
    const items = allExamItems();
    if (!items.length) return null;
    const key = todayStr().replace(/-/g, "");
    const seed = Number(key) % items.length;
    return items[seed];
  }

  function readinessRing(pct) {
    const p = Math.max(0, Math.min(100, pct));
    return `<div class="readiness-ring" style="--pct:${p}"><div class="readiness-ring-inner"><strong>${p}%</strong><span>ready</span></div></div>`;
  }

  function updateOverallProgress() {
    const stats = readinessStats();
    document.getElementById("overallPct").textContent = `${stats.pct}% (${stats.done}/${stats.total})`;
    document.getElementById("overallBar").style.width = `${stats.pct}%`;
    refreshHud();
  }

  function refreshHud() {
    const lvl = levelInfo(state.xp);
    const lvlEl = document.getElementById("hudLevel");
    if (lvlEl) lvlEl.textContent = `Lv ${lvl.index + 1} · ${lvl.name}`;
    const xpEl = document.getElementById("hudXp");
    if (xpEl) xpEl.textContent = lvl.next ? `${lvl.value} / ${lvl.next} XP` : `${lvl.value} XP · MAX`;
    const bar = document.getElementById("xpBar");
    if (bar) bar.style.width = `${lvl.pct}%`;
    const streakEl = document.getElementById("hudStreak");
    if (streakEl) streakEl.textContent = `🔥 ${effectiveStreak()}`;
    const todayEl = document.getElementById("hudToday");
    if (todayEl) {
      const t = state.today && state.today.date === todayStr() ? state.today.parts : 0;
      todayEl.textContent = `${t}/${state.dailyGoal || 3} today`;
    }
    const homeBadge = document.getElementById("navHomeBadge");
    if (homeBadge) {
      const rec = getRecommendation();
      homeBadge.textContent = rec.done ? "Done" : rec.part ? rec.part.toUpperCase() : "START";
    }
  }

  function showToast(opts) {
    opts = opts || {};
    let host = document.getElementById("toastHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "toastHost";
      host.className = "toast-host";
      document.body.appendChild(host);
    }
    const el = document.createElement("div");
    el.className = "toast " + (opts.tone || "accent");
    el.innerHTML = `
      <span class="toast-icon">${opts.icon || "✨"}</span>
      <div class="toast-copy">
        <strong>${esc(opts.title || "")}</strong>
        ${opts.msg ? `<div class="toast-msg">${esc(opts.msg)}</div>` : ""}
      </div>
    `;
    host.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    const life = opts.duration || 3400;
    setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.remove(), 260);
    }, life);
  }

  function burstConfetti(count) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let host = document.getElementById("confettiHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "confettiHost";
      host.className = "confetti-host";
      document.body.appendChild(host);
    }
    const colors = ["#f59e0b", "#2dd4bf", "#22c55e", "#60a5fa", "#ef4444", "#a78bfa"];
    const total = Math.max(8, Math.min(60, count || 24));
    for (let i = 0; i < total; i++) {
      const p = document.createElement("i");
      p.className = "confetti";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 180 + "ms";
      p.style.animationDuration = 900 + Math.random() * 700 + "ms";
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      host.appendChild(p);
      setTimeout(() => p.remove(), 2000);
    }
  }

  async function checkRunner() {
    const pill = document.getElementById("runnerStatus");
    if (!pill) return;
    if (window.location.protocol === "file:") {
      runnerInfo = { online: false, packages: {} };
      pill.className = "runner-pill offline";
      pill.textContent = "• STATIC";
      pill.title = "Opened as local file — run start-app.bat or server.py for live Python execution.";
      return;
    }
    try {
      const res = await fetch("/api/health");
      if (!res.ok) throw new Error("not ok");
      const data = await res.json();
      runnerInfo = { online: true, packages: data.packages || {}, python: data.python };
      const activePkgs = Object.entries(runnerInfo.packages)
        .filter(([, ok]) => ok)
        .map(([name]) => name)
        .join(", ");
      pill.className = "runner-pill online";
      pill.textContent = "• LOCAL";
      pill.title = `Python ${data.python} Ready (${activePkgs})`;
    } catch (e) {
      runnerInfo = { online: false, packages: {} };
      pill.className = "runner-pill offline";
      pill.textContent = "• STATIC";
      pill.title = "Static mode — run start-app.bat or server.py for live Python execution.";
    }
  }

  function updateBreadcrumb() {
    const bc = document.getElementById("studioBreadcrumb");
    if (!bc) return;
    let trail = ["AI Lab", "Studio"];
    if (currentView.type === "home") {
      trail = ["AI Lab", "Workspace", "Home & Daily Plan"];
    } else if (currentView.type === "bridge") {
      const m = findModuleById("bridge", currentView.id) || (window.BRIDGE_LESSONS || [])[0];
      const idx = Math.max(0, (window.BRIDGE_LESSONS || []).findIndex((x) => x.id === (m && m.id)));
      trail = ["AI Lab", "Python Bridge", `Lesson ${String(idx + 1).padStart(2, "0")}`];
    } else if (currentView.type === "lab") {
      const m = findModuleById("lab", currentView.id) || (window.LAB_MODULES || [])[0];
      const track = /^(mid-exam|quiz-)/.test(m.id)
        ? "Mid & Quizzes"
        : /^lab-1[0-4]/.test(m.id)
          ? "ML & Deep Learning"
          : "Core Labs";
      const shortTag = (m.badge || m.id).split("•")[0].trim();
      trail = ["AI Lab", track, shortTag];
    } else if (currentView.type === "custom") {
      const m = findModuleById("custom", currentView.id);
      trail = ["AI Lab", "My Pasted Labs", (m && m.title) || "Custom Lab"];
    } else if (currentView.type === "tutor") {
      trail = ["AI Lab", "Tools", "AI Mentor"];
    } else if (currentView.type === "paste-lab") {
      trail = ["AI Lab", "Tools", "Paste Any Lab"];
    } else if (currentView.type === "exam-sim") {
      trail = ["AI Lab", "Tools", "Exam Simulator"];
    } else if (currentView.type === "cheatsheet") {
      trail = ["AI Lab", "Tools", "Survival Cheat Sheet"];
    }
    bc.innerHTML = trail
      .map((seg, i) => (i === trail.length - 1 ? `<strong>${esc(seg)}</strong>` : `<span>${esc(seg)}</span>`))
      .join('<span class="bc-sep">&rsaquo;</span>');
  }

  function setAccordionState(accEl, open) {
    if (!accEl) return;
    accEl.classList.toggle("open", !!open);
    const btn = accEl.querySelector(".acc-trigger");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function renderNav() {
    const bridgeCountEl = document.getElementById("bridgeCount");
    if (bridgeCountEl) bridgeCountEl.textContent = String((window.BRIDGE_LESSONS || []).length).padStart(2, "0");
    const labsCountEl = document.getElementById("labsCount");
    if (labsCountEl) labsCountEl.textContent = String((window.LAB_MODULES || []).length).padStart(2, "0");

    const bridgeNav = document.getElementById("bridgeNav");
    bridgeNav.innerHTML = window.BRIDGE_LESSONS.map((m, idx) => {
      const active = currentView.type === "bridge" && currentView.id === m.id;
      const parts = countModuleParts(m.id);
      const num = String(idx + 1).padStart(2, "0");
      return `
        <button class="nav-item ${active ? "active" : ""}" data-nav="bridge:${m.id}">
          <span class="nav-item-text"><span class="nav-num">${num}</span>${esc(m.title)}</span>
          ${active ? '<span class="nav-active-dot" aria-hidden="true"></span>' : `<span class="nav-check ${parts === 3 ? "done" : ""}">${parts}/3</span>`}
        </button>
      `;
    }).join("");

    const labsNav = document.getElementById("labsNav");
    const labGroups = [
      { title: "Core Labs (1–8.1)", test: (id) => /^lab-[1-8]/.test(id) },
      { title: "Mid Exam & Quizzes 1–3", test: (id) => /^(mid-exam|quiz-)/.test(id) },
      { title: "ML, XAI, CNN & Clustering (10–14)", test: (id) => /^lab-1[0-4]/.test(id) }
    ];
    let labSerial = 0;
    labsNav.innerHTML = labGroups.map((grp) => {
      const items = window.LAB_MODULES.filter((m) => grp.test(m.id));
      if (!items.length) return "";
      return `
        <div class="nav-sub-label">${esc(grp.title)}</div>
        ${items.map((m) => {
          labSerial++;
          const active = currentView.type === "lab" && currentView.id === m.id;
          const parts = countModuleParts(m.id);
          const num = String(labSerial).padStart(2, "0");
          const shortBadge = m.badge.split("•")[0].trim();
          const cleanTitle = m.title.includes(shortBadge) ? m.title : `${shortBadge}: ${m.title}`;
          return `
            <button class="nav-item ${active ? "active" : ""}" data-nav="lab:${m.id}">
              <span class="nav-item-text"><span class="nav-num">${num}</span>${esc(cleanTitle)}</span>
              ${active ? '<span class="nav-active-dot" aria-hidden="true"></span>' : `<span class="nav-check ${parts === 3 ? "done" : ""}">${parts}/3</span>`}
            </button>
          `;
        }).join("")}
      `;
    }).join("");

    const accBridge = document.getElementById("accBridge");
    const accLabs = document.getElementById("accLabs");
    if (currentView.type === "bridge") {
      setAccordionState(accBridge, true);
    } else if (currentView.type === "lab") {
      setAccordionState(accLabs, true);
    }

    const customGroup = document.getElementById("customLabsGroup");
    const customNav = document.getElementById("customLabsNav");
    if (state.customLabs.length > 0) {
      customGroup.style.display = "block";
      customNav.innerHTML = state.customLabs.map((c) => {
        const active = currentView.type === "custom" && currentView.id === c.id ? "active" : "";
        return `
          <button class="nav-item ${active}" data-nav="custom:${c.id}">
            <span class="nav-item-text">${esc(c.title)}</span>
            <span class="nav-check">${c.generated ? "AI" : "Saved"}</span>
          </button>
        `;
      }).join("");
    } else {
      customGroup.style.display = "none";
    }

    document.getElementById("navTutor").classList.toggle("active", currentView.type === "tutor");
    document.getElementById("navPaste").classList.toggle("active", currentView.type === "paste-lab");
    document.getElementById("navExam").classList.toggle("active", currentView.type === "exam-sim");
    document.getElementById("navCheat").classList.toggle("active", currentView.type === "cheatsheet");
    const navHome = document.getElementById("navHome");
    if (navHome) navHome.classList.toggle("active", currentView.type === "home");

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.onclick = () => {
        const [type, id] = btn.getAttribute("data-nav").split(":");
        currentView = { type, id, tab: "learn", exIdx: 0 };
        saveState();
        closeMobileMenu();
        renderAll();
        window.scrollTo(0, 0);
      };
    });
  }

  function closeMobileMenu() {
    const sb = document.getElementById("sidebar");
    const scrim = document.getElementById("sidebarScrim");
    if (sb) sb.classList.remove("open");
    if (scrim) scrim.classList.remove("open");
  }

  function missingPackagesFor(code) {
    const wanted = [
      { pkg: "tensorflow", test: /import\s+tensorflow|tf\.keras|from\s+tensorflow/i, label: "TensorFlow" },
      { pkg: "torch", test: /import\s+torch|torch\.nn|torchvision/i, label: "PyTorch" },
      { pkg: "lime", test: /import\s+lime|LimeTabularExplainer/i, label: "LIME" },
      { pkg: "shap", test: /import\s+shap|TreeExplainer/i, label: "SHAP" }
    ];
    return wanted.filter((w) => w.test.test(code) && runnerInfo.online && !runnerInfo.packages[w.pkg]);
  }

  function packageHintHtml(missing) {
    if (!missing.length) return "";
    const pkgs = missing.map((m) => m.pkg).join(" ");
    return `
      <div class="output-box" style="border-color:var(--accent); color:var(--text);">
<strong>Heads up:</strong> this script uses ${missing.map((m) => m.label).join(" & ")} but the local runner could not import it.
Install it once from a terminal in this folder:
<code>python -m pip install ${pkgs}</code>
If TensorFlow fails on Python 3.13, use Python 3.11/3.12 (see the Setup card in the Exam Cheat Sheet).
      </div>
    `;
  }

  function highlightPython(code) {
    const tokenRe = /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:import|from|as|def|class|return|if|elif|else|for|while|in|not|and|or|True|False|None|with|try|except|break|continue|pass|lambda|yield|range|len|print)\b|\b\d+(?:\.\d+)?\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(code)) !== null) {
      if (m.index > last) out += esc(code.slice(last, m.index));
      const tok = m[0];
      if (tok[0] === "#") out += `<span class="py-cmt">${esc(tok)}</span>`;
      else if (tok[0] === '"' || tok[0] === "'") out += `<span class="py-str">${esc(tok)}</span>`;
      else if (/^\d/.test(tok)) out += `<span class="py-num">${esc(tok)}</span>`;
      else out += `<span class="py-kw">${esc(tok)}</span>`;
      last = tokenRe.lastIndex;
    }
    if (last < code.length) out += esc(code.slice(last));
    return out;
  }

  function renderCodeBlock(code, filename) {
    const id = "cb_" + Math.random().toString(36).slice(2, 9);
    const clean = String(code || "").replace(/\s+$/, "");
    const linesCount = clean ? clean.split("\n").length : 1;
    const gutter = Array.from({ length: linesCount }, (_, i) => i + 1).join("\n");
    const label = filename || "example.py";
    return `
      <div class="code-block-wrap">
        <div class="code-win-head">
          <span class="code-win-file">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m8 9-4 3 4 3M16 9l4 3-4 3M13 5l-2 14"/></svg>
            ${esc(label)}
          </span>
          <button class="copy-btn" data-copy-target="${id}">Copy</button>
        </div>
        <div class="code-win-body">
          <div class="code-lines-gutter" aria-hidden="true">${gutter}</div>
          <pre class="code-block" id="${id}">${highlightPython(clean)}</pre>
        </div>
      </div>
    `;
  }

  function attachCopyButtons(root) {
    root.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.onclick = () => {
        const target = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!target) return;
        navigator.clipboard?.writeText(target.textContent);
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 1200);
      };
    });
  }

  function enableTabInEditor(textarea) {
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.substring(0, start) + "    " + textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 4;
      }
    });
  }

  function enableRunShortcut(editor, btnId) {
    editor.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        const btn = document.getElementById(btnId);
        if (btn) btn.click();
      }
    });
  }

  /* ==================== AI (LLM) HELPERS ==================== */
  // Hidden system prompt: sent before every tutor message but never shown in the chat UI.
  const SYSTEM_PROMPT = `You are an elite Python and Machine Learning Tutor helping a student ace their finals.
Your goal is to TEACH, not just give answers.

RULES:
1. If asked to write code, explain the LOGIC first, then provide the code with heavy comments.
2. If the student pastes broken code, DO NOT just fix it. Tell them which line is wrong, WHY it is wrong, and give a hint.
3. Use real-world analogies to explain ML concepts (e.g., explain Overfitting like "memorizing the textbook but failing the exam").
4. Keep responses concise. Use bold text for key terms.
5. End every explanation with a quick "Pop Quiz" question to test their understanding.`;

  const TUTOR_SYSTEM = SYSTEM_PROMPT + `

STUDENT PROFILE (assume this unless told otherwise):
- Knows basic Python only: int, float, str, list, tuple, dict, basic loops and functions.
- Does NOT know classes, NumPy, Pandas, Matplotlib, TensorFlow, or PyTorch.
- Has done C++ DSA with raw arrays and simple pointers, but NO std::string, NO STL, NO vector.

AL-2002 CONTEXT:
- Course: FAST-NU AL-2002 Artificial Intelligence Lab (labs 1-14 and the final exam).
- When code is needed, include every import so the script runs as one file.
- Point out the exact exam traps and lines worth memorizing.
- If code depends on a dataset, include a small synthetic-data fallback so it still runs offline.
- Never invent FAST-NU rules; if unsure, say what is standard practice.
- Keep markdown headings, short bullets, and code fences. No filler.`;

  // Detect whether a tutor message is really a coding task, so it can be routed
  // to the best available coding model instead of the explainer.
  function detectTutorTask(text) {
    const s = String(text || "");
    const asksExplain = /(explain|what is|what are|difference|analogy|concept|intuition|meaning|overfitting|underfitting)/i.test(s);
    const codeIntent = /(write|implement|debug|fix|complete|fill in|generate|give me).{0,45}(code|script|program|function|class|solution)/i.test(s);
    const codeSnippet = /(^|\n)\s*(def |class |import |from |print\(|for |while |return )/.test(s) || /```/.test(s);
    const codeTrouble = /(traceback|exception|syntaxerror|typeerror|valueerror|indexerror|nameerror|line \d+|not working|doesn't work|does not work|wrong with (my|this) code|\bbug\b|\bbroken\b|\bfail(s|ing)?\b|\berror\b)/i.test(s);
    const mlLibrary = /(pandas|numpy|sklearn|scikit-learn|tensorflow|pytorch|torch|matplotlib)/i.test(s);

    if (codeIntent || codeSnippet || codeTrouble) return "code";
    if (mlLibrary && !asksExplain) return "code";
    return "explain";
  }

  function findModuleById(type, id) {
    if (type === "bridge") return window.BRIDGE_LESSONS.find((m) => m.id === id);
    if (type === "lab") return window.LAB_MODULES.find((m) => m.id === id);
    return state.customLabs.find((m) => m.id === id);
  }

  function currentContextModule() {
    if (state.tutorModule) {
      const m = findModuleById(state.tutorModule.type, state.tutorModule.id);
      if (m) return { type: state.tutorModule.type, mod: m };
    }
    if (["bridge", "lab", "custom"].includes(currentView.type)) {
      const m = findModuleById(currentView.type, currentView.id);
      if (m) return { type: currentView.type, mod: m };
    }
    return null;
  }

  function buildTutorContext() {
    const parts = [];
    const ctx = currentContextModule();
    if (ctx) {
      const m = ctx.mod;
      parts.push(`Current module: ${m.title} (${m.badge || ctx.type}).`);
      if (m.concepts) parts.push("Topics: " + m.concepts.map((c) => c.heading).join(" | "));
      const tab = currentView.tab || (state.tutorModule && state.tutorModule.tab);
      const exIdx = currentView.exIdx != null ? currentView.exIdx : state.tutorModule && state.tutorModule.exIdx;
      if (tab) parts.push("Student is on tab: " + tab);
      if (m.exercises && m.exercises.length) {
        const idx = Math.min(exIdx || 0, m.exercises.length - 1);
        const ex = m.exercises[idx];
        parts.push("Selected exercise: " + ex.title + "\n" + ex.prompt);
        const key = `${m.id}:${ex.id || "main"}`;
        const draft = state.codeDrafts[key];
        if (draft && draft.trim()) parts.push("Student's current code for this exercise:\n```python\n" + draft.slice(0, 4000) + "\n```");
      }
    }
    if (lastRunError) parts.push("Most recent Python error from the runner:\n" + lastRunError.slice(0, 1500));
    return parts.join("\n\n");
  }

  function mdToHtml(md) {
    let s = esc(md || "");
    const codeBlocks = [];
    const uid = "md" + Math.random().toString(36).slice(2, 8);
    s = s.replace(/```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g, function (m, lang, code) {
      const idx = codeBlocks.length;
      const token = "@@CODEBLOCK" + idx + "@@";
      codeBlocks.push(`<div class="code-block-wrap"><button class="copy-btn" data-copy-target="${uid}_${idx}">Copy</button><pre class="code-block" id="${uid}_${idx}">${code}</pre></div>`);
      return token;
    });
    s = s.replace(/^###\s+(.*)$/gm, "<h4>$1</h4>");
    s = s.replace(/^##\s+(.*)$/gm, "<h3>$1</h3>");
    s = s.replace(/^#\s+(.*)$/gm, "<h3>$1</h3>");
    s = s.replace(/^\s*[-*]\s+(.*)$/gm, "<li>$1</li>");
    s = s.replace(/(<li>[\s\S]*?<\/li>)(?!\s*<li>)/g, "<ul>$1</ul>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/`([^`\n]+)`/g, '<code class="inline">$1</code>');
    s = s.replace(/\n{2,}/g, "</p><p>");
    s = "<p>" + s + "</p>";
    s = s.replace(/<p>\s*(<h3>|<h4>|<ul>|<div class="code-block-wrap">)/g, "$1");
    s = s.replace(/(<\/h3>|<\/h4>|<\/ul>|<\/div>)\s*<\/p>/g, "$1");
    s = s.replace(/<p>\s*(@@CODEBLOCK\d+@@)/g, "$1");
    s = s.replace(/(@@CODEBLOCK\d+@@)\s*<\/p>/g, "$1");
    s = s.replace(/<p>\s*<\/p>/g, "");
    codeBlocks.forEach((html, i) => {
      s = s.replace("@@CODEBLOCK" + i + "@@", html);
    });
    return s;
  }

  /* ---------- Settings modal ---------- */
  function openLLMSettings() {
    const existing = document.getElementById("llmModal");
    if (existing) existing.remove();
    const cfg = window.LLM.get();
    const presetOptions = Object.entries(window.LLM.PRESETS)
      .map(([id, p]) => `<option value="${id}" ${cfg.provider === id ? "selected" : ""}>${esc(p.label)}</option>`)
      .join("");

    const modal = document.createElement("div");
    modal.id = "llmModal";
    modal.className = "modal-overlay";
    modal.innerHTML = `
      <div class="modal-card">
        <div class="modal-head">
          <div>
            <h3 style="margin:0;">AI Provider Settings</h3>
            <div style="font-size:12.5px; color:var(--text-muted);">Any OpenAI-compatible API. On a public/static site, calls go straight from this browser to the provider; when running locally, they go through the built-in proxy. The free preset needs no key.</div>
          </div>
          <button class="icon-btn" id="llmCloseBtn">Close</button>
        </div>
        <div class="modal-body">
          <label class="field-label">Provider preset
            <select id="llmProvider">${presetOptions}</select>
          </label>
          <label class="field-label">Base URL
            <input id="llmBaseUrl" type="text" value="${esc(cfg.baseUrl)}" placeholder="https://api.openai.com/v1" />
          </label>
          <label class="field-label">API key <span style="color:var(--text-muted);">(leave blank for Free AI / Ollama / LM Studio)</span>
            <input id="llmApiKey" type="password" value="${esc(cfg.apiKey)}" placeholder="sk-..." autocomplete="off" />
          </label>
          <label class="field-label">Model
            <input id="llmModel" type="text" value="${esc(cfg.model)}" placeholder="gpt-4o-mini" list="llmModelList" />
            <datalist id="llmModelList"></datalist>
          </label>
          <label class="field-label">Temperature (0 = strict, 1 = creative)
            <input id="llmTemp" type="number" min="0" max="1.5" step="0.1" value="${esc(cfg.temperature)}" />
          </label>
          <label class="field-label" style="display:flex; align-items:flex-start; gap:9px; cursor:pointer;">
            <input id="llmAutoRoute" type="checkbox" ${cfg.autoRoute !== false ? "checked" : ""} style="margin-top:3px;" />
            <span>Auto-route tasks: <strong>code / review / course → best free coding model</strong> (DeepSeek-class), <strong>explanations → best free explainer</strong> (Llama 3.3 70B-class) when the provider offers them. Falls back to the Model field automatically.</span>
          </label>
          <div id="llmRouteNote" class="llm-hint" style="margin-top:0;"></div>
          <div class="btn-row">
            <button class="btn" id="llmFetchModelsBtn">Fetch Models</button>
            <button class="btn teal" id="llmTestBtn">Test Connection</button>
            <button class="btn primary" id="llmSaveBtn">Save</button>
          </div>
          <div id="llmSettingsStatus" style="margin-top:12px; font-size:13px; color:var(--text-muted);"></div>
          <div id="llmModeNote" class="llm-hint" style="margin-top:10px;"></div>
          <div class="llm-hint">
            <strong>Instant option:</strong> keep the <em>Free AI · no key</em> preset and click Save. It is powered by Pollinations, shared and rate-limited (about one request per minute, shorter answers), which is fine for tutoring and compact course generation.
            Add your own <strong>OpenRouter / Groq / OpenAI</strong> key for unlimited, longer answers.
            Running locally? <code class="inline">start-app.bat</code> uses the built-in proxy instead of calling providers from the browser.
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const statusEl = document.getElementById("llmSettingsStatus");
    const setStatus = (msg, color) => {
      statusEl.textContent = msg;
      statusEl.style.color = color || "var(--text-muted)";
    };
    const modeNote = document.getElementById("llmModeNote");
    if (modeNote) {
      window.LLM.isProxyAvailable().then((available) => {
        modeNote.innerHTML = available
          ? "<strong>Mode:</strong> local server detected — AI calls go through <code class=\"inline\">/api/llm</code>, so browser CORS rules do not apply."
          : "<strong>Mode:</strong> public/static hosting — AI calls go directly from this browser to the provider. The free preset works without any server.";
      });
    }

    const routeNote = document.getElementById("llmRouteNote");
    const updateRouteNote = () => {
      if (!routeNote) return;
      const provider = document.getElementById("llmProvider").value;
      const auto = document.getElementById("llmAutoRoute").checked;
      if (!auto) {
        routeNote.textContent = "Auto-routing is off — every request uses the Model field above.";
      } else if (provider === "pollinations") {
        routeNote.textContent = "Free preset: one shared model handles both code and explanations. Add an OpenRouter key to unlock free coding + explanation routing.";
      } else if (provider === "openrouter") {
        routeNote.textContent = "Auto-route ON: code / review / course → best free coding model (currently Particle / ERNIE / Flint); explanations → best free explainer (currently Nemotron / Gemma). The free catalog rotates, so the app tries each candidate, then falls back to the Model field.";
      } else if (provider === "groq") {
        routeNote.textContent = "Auto-route ON: code → DeepSeek R1 Distill; explanations → Llama 3.3 70B. Falls back to the Model field if needed.";
      } else if (provider === "deepseek") {
        routeNote.textContent = "Auto-route ON: DeepSeek Chat handles code and explanations.";
      } else if (provider === "together") {
        routeNote.textContent = "Auto-route ON: DeepSeek V3 for code; Llama 3.3 70B for explanations. Falls back to the Model field if needed.";
      } else {
        routeNote.textContent = "Auto-routing is not configured for this provider; the Model field above is used for every request.";
      }
    };
    const autoRouteEl = document.getElementById("llmAutoRoute");
    if (autoRouteEl) autoRouteEl.onchange = updateRouteNote;
    updateRouteNote();
    const readForm = () => ({
      provider: document.getElementById("llmProvider").value,
      baseUrl: document.getElementById("llmBaseUrl").value.trim(),
      apiKey: document.getElementById("llmApiKey").value,
      model: document.getElementById("llmModel").value.trim(),
      temperature: Number(document.getElementById("llmTemp").value) || 0.4,
      autoRoute: document.getElementById("llmAutoRoute").checked
    });

    document.getElementById("llmProvider").onchange = (e) => {
      const p = window.LLM.PRESETS[e.target.value];
      if (p) {
        document.getElementById("llmBaseUrl").value = p.baseUrl;
        document.getElementById("llmModel").value = p.model;
        document.getElementById("llmApiKey").placeholder = p.keyHint || "";
        if (p.free) document.getElementById("llmApiKey").value = "";
        updateRouteNote();
      }
    };
    document.getElementById("llmCloseBtn").onclick = () => modal.remove();
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.remove();
    });

    document.getElementById("llmSaveBtn").onclick = () => {
      window.LLM.save(readForm());
      modal.remove();
      if (state.pendingTutorPrompt) currentView = { type: "tutor" };
      saveState();
      renderAll();
    };

    document.getElementById("llmTestBtn").onclick = async () => {
      window.LLM.save(readForm());
      setStatus("Testing...");
      try {
        const reply = await window.LLM.test();
        setStatus("Connected. Provider replied: " + reply.slice(0, 60), "var(--green)");
      } catch (e) {
        setStatus("Failed: " + e.message, "var(--red)");
      }
    };

    document.getElementById("llmFetchModelsBtn").onclick = async () => {
      window.LLM.save(readForm());
      setStatus("Fetching models...");
      try {
        const list = await window.LLM.models();
        const dl = document.getElementById("llmModelList");
        dl.innerHTML = list.map((m) => `<option value="${esc(m)}"></option>`).join("");
        setStatus(list.length ? `Found ${list.length} models. Start typing the Model field to pick one.` : "Provider returned no models; type the model name manually.", "var(--green)");
      } catch (e) {
        setStatus("Could not list models: " + e.message, "var(--red)");
      }
    };
  }

  /* ---------- Built-in offline Curriculum Tutor fallback ---------- */
  function findModuleByQuery(query) {
    const q = (query || "").toLowerCase();
    const all = [...(window.LAB_MODULES || []), ...(window.BRIDGE_LESSONS || [])];
    let best = null;
    let bestScore = 0;
    const words = q.split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
    all.forEach((m) => {
      const hay = [
        m.id,
        m.title,
        m.subtitle,
        (m.concepts || []).map((c) => c.heading + " " + (c.bullets || []).join(" ")).join(" "),
        (m.exercises || []).map((e) => e.title + " " + e.prompt).join(" ")
      ].join(" ").toLowerCase();
      let s = 0;
      words.forEach((w) => {
        if (hay.includes(w)) s += (m.title.toLowerCase().includes(w) ? 3 : 1);
      });
      if (s > bestScore) {
        bestScore = s;
        best = m;
      }
    });
    return bestScore >= 2 ? best : null;
  }

  function buildLocalTutorReply(userText, ctx, errMsg) {
    const q = (userText || "").toLowerCase();
    const matched = (!ctx || (!q.includes("current") && !q.includes("this") && findModuleByQuery(q)))
      ? (findModuleByQuery(q) || (ctx && ctx.mod))
      : (ctx && ctx.mod);
    const mod = matched || (window.LAB_MODULES && window.LAB_MODULES[0]);
    const paper = mod && window.LAB_PAPERS && window.LAB_PAPERS[mod.id];
    const pq = paper && paper.questions && paper.questions[0];
    const ex = (ctx && ctx.ex) || (mod && mod.exercises && mod.exercises[0]) || (mod && mod.examChallenge);
    const draftKey = mod && ex ? `${mod.id}:${ex.id || "main"}` : null;
    const userCode = draftKey ? (state.codeDrafts[draftKey] || "") : "";
    const statusNote = errMsg
      ? `> **Built-in AL-2002 Tutor active** *(Cloud Free AI endpoint returned: \`${errMsg.split("\n")[0].slice(0, 90)}\` — you can also add a free Groq/OpenRouter key in **AI Settings** for open-ended cloud chat).*`
      : `> **Built-in AL-2002 Tutor**`;

    if (/review|bug|fix|error|check my code/i.test(q) && ex) {
      const rev = buildLocalCodeReview(mod ? mod.id : "lab", ex, userCode || (ex.starter || ""), lastRunError);
      const lines = [statusNote, "", `### Code Review: ${ex.title}`, `**Score:** ${rev.score}/100 — ${rev.verdict}`, ""];
      if (rev.passed.length) lines.push("**What works:**", ...rev.passed.map((p) => `- ${p}`), "");
      if (rev.missing.length) lines.push("**Missing / needed for full marks:**", ...rev.missing.map((m) => `- ${m}`), "");
      if (rev.bugs.length) lines.push("**Exam traps spotted:**", ...rev.bugs.map((b) => `- ${b}`), "");
      if (ex.solution) lines.push("### Exam-Safe Reference Solution", "```python\n" + ex.solution + "\n```");
      return lines.join("\n");
    }

    if (/quiz me|test me|practice question/i.test(q) && mod && Array.isArray(mod.quiz) && mod.quiz.length) {
      const qs = mod.quiz.slice(0, 3);
      return [
        statusNote,
        "",
        `### Quick Exam Quiz — ${mod.title}`,
        "Reply with your answers (`1A, 2C, 3B`) or practice interactively in the **Exam Concept Quiz** tab:",
        "",
        ...qs.map((item, i) => `**Q${i + 1}.** ${item.q}\n` + item.options.map((o, oi) => `- **${String.fromCharCode(65 + oi)})** ${o}`).join("\n"))
      ].join("\n\n");
    }

    if (/trap|mistake|theory|pitfall/i.test(q)) {
      const trap = pq && pq.trapPair;
      const lines = [statusNote, "", `### Exam Traps — ${mod ? mod.title : "AL-2002 Finals"}`];
      if (trap) {
        lines.push("**Don't write this:**\n```python\n" + trap.bad + "\n```");
        lines.push("**Write this instead:**\n```python\n" + trap.good + "\n```");
      }
      if (window.CHEATSHEET_DATA && window.CHEATSHEET_DATA.commonMistakes) {
        lines.push("### Top Universal Final Traps");
        window.CHEATSHEET_DATA.commonMistakes.slice(0, 3).forEach((m) => {
          lines.push(`- **${m.title}**`);
        });
      }
      return lines.join("\n\n");
    }

    if (/full exam code|solution|write.*code/i.test(q) && ex && ex.solution) {
      return [
        statusNote,
        "",
        `### Complete Reference Code — ${ex.title}`,
        ex.blueprint && ex.blueprint.length ? "**Blueprint steps:**\n" + ex.blueprint.map((b, i) => `${i + 1}. ${b}`).join("\n") : "",
        "```python\n" + ex.solution + "\n```"
      ].filter(Boolean).join("\n\n");
    }

    if (/analogy|intuition|like/i.test(q)) {
      const lines = [statusNote, "", `### Intuition — ${mod ? mod.title : "AI Concept"}`];
      if (pq && pq.intuition) lines.push(pq.intuition);
      else if (mod && mod.analogy) lines.push(`**Think of it like:** ${mod.analogy.known} -> ${mod.analogy.newIdea}`);
      if (pq && Array.isArray(pq.dryRun) && pq.dryRun.length) {
        lines.push("### Worked Example / Trace", ...pq.dryRun.map((d) => `- ${d}`));
      }
      if (ex && ex.solution) {
        lines.push("### Starter Snippet", "```python\n" + ex.solution.split("\n").slice(0, 18).join("\n") + "\n```");
      }
      return lines.join("\n\n");
    }

    // Default clear basics walkthrough tailored to matched module
    const parts = [statusNote, "", `### ${mod ? mod.title : "AL-2002 Study Guide"}`];
    if (pq && pq.intuition) parts.push(`**Mental Model:** ${pq.intuition}`);
    if (pq && Array.isArray(pq.parts) && pq.parts.length) {
      parts.push("**Multi-Part Breakdown:**\n" + pq.parts.map((p, i) => `${i + 1}. ${p}`).join("\n"));
    } else if (mod && Array.isArray(mod.concepts) && mod.concepts[0] && mod.concepts[0].bullets) {
      parts.push("**Core Steps:**\n" + mod.concepts[0].bullets.slice(0, 5).map((b) => `- ${b.replace(/\*\*/g, "")}`).join("\n"));
    }
    if (pq && Array.isArray(pq.dryRun) && pq.dryRun.length) {
      parts.push("**Step-by-Step Trace:**\n" + pq.dryRun.map((d) => `- ${d}`).join("\n"));
    }
    if (ex && ex.blueprint && ex.blueprint.length) {
      parts.push("**Exam Coding Checklist:**\n" + ex.blueprint.map((b, i) => `${i + 1}. ${b}`).join("\n"));
    }
    return parts.join("\n\n");
  }

  function buildLocalCodeReview(moduleId, ex, code, errMsg) {
    const src = code || "";
    const passed = [];
    const missing = [];
    const bugs = [];
    const rules = Array.isArray(ex.rubric) ? ex.rubric : [];
    rules.forEach((r) => {
      let ok = false;
      try {
        ok = r.regex ? new RegExp(r.regex, "m").test(src) : true;
      } catch (e) {
        ok = false;
      }
      if (ok) passed.push(r.label);
      else missing.push(r.label);
    });
    // Common AL-2002 static traps
    if (/StandardScaler|MinMaxScaler/.test(src) && /train_test_split/.test(src)) {
      const idxScale = src.indexOf("fit_transform(");
      const idxSplit = src.indexOf("train_test_split(");
      if (idxScale >= 0 && idxSplit >= 0 && idxScale < idxSplit) {
        bugs.push("Data leakage: fit_transform() appears BEFORE train_test_split(). Split first, then fit scaler ONLY on X_train!");
      }
    }
    if (/CrossEntropyLoss/.test(src) && /softmax/i.test(src) && /def forward/.test(src)) {
      bugs.push("PyTorch CrossEntropyLoss already applies LogSoftmax internally — return raw logits from forward(), NOT softmax().");
    }
    if (/heapq\.heappush/.test(src) && /class\s+Node/.test(src) && !/__lt__/.test(src)) {
      bugs.push("Node class used with heapq is missing __lt__(self, other) — ties will raise TypeError.");
    }
    if (/SVC\(/.test(src) && /voting\s*=\s*['"]soft['"]|predict_proba/.test(src) && !/probability\s*=\s*True/.test(src)) {
      bugs.push("SVC requires probability=True for soft voting / predict_proba().");
    }
    if (errMsg) bugs.push("Last Python error: " + errMsg.split("\n").slice(-1)[0]);

    const total = rules.length || 1;
    let score = Math.round((passed.length / total) * 100) - bugs.length * 10;
    score = Math.max(0, Math.min(100, score));
    const verdict = score >= 85
      ? "Exam-ready! Strong coverage (local static & rubric check)."
      : score >= 50
        ? "Good start — fill in the missing rubric items below."
        : "Needs core exam steps — see Missing items & Reference Code.";
    return {
      score,
      verdict,
      passed,
      missing,
      bugs,
      feedback: "Evaluated locally using the AL-2002 rubric & common-trap analyzer (cloud AI endpoint was unavailable).",
      improved_code: ex.solution || ""
    };
  }

  /* ---------- Tutor view ---------- */
  function renderTutorView() {
    const ws = document.getElementById("workspace");
    const cfg = window.LLM.get();
    const configured = window.LLM.isConfigured();
    const presetLabel = (window.LLM.PRESETS[cfg.provider] && window.LLM.PRESETS[cfg.provider].label) || cfg.model;
    const ctx = currentContextModule();

    const messagesHtml = (state.llmChat || [])
      .map((m, idx) => renderChatMessage(m, idx))
      .join("");

    ws.innerHTML = `
      <div class="module-header">
        <div class="badge-row">
          <span class="badge">Open-Ended AI Tutor</span>
          <span class="badge teal" title="${esc(presetLabel)}">${configured ? esc(window.LLM.isFreeTier() ? "Free AI · no key" : cfg.model) : "Not configured"}</span>
          ${ctx ? `<span class="badge prereq" id="tutorCtxChip">Context: ${esc(ctx.mod.title.slice(0, 42))}</span>` : ""}
        </div>
        <h1 class="module-title">Ask Anything About Your AI Labs</h1>
        <p class="module-sub">Free-form tutoring: explain any concept from zero, generate new practice labs, review your full exam code, or debug a Python error. No fixed scripts.</p>
        <div class="btn-row">
          <button class="btn" id="tutorSettingsBtn">AI Settings</button>
          ${ctx ? `<button class="btn" id="tutorClearCtx">Clear Context</button>` : ""}
          <button class="btn" id="tutorClearChat">New Chat</button>
        </div>
      </div>

      ${configured ? "" : `
        <div class="card" style="border-color:var(--accent);">
          <h3>Use the free AI, or connect your own model</h3>
          <ol class="bullets">
            <li>The <strong>Free AI · no key</strong> preset is ready by default — click <strong>AI Settings</strong> and press <strong>Save</strong> if you want to re-select it.</li>
            <li>For unlimited answers, add a free key from <strong>OpenRouter</strong> or <strong>Groq</strong>, choose that preset, then <strong>Test Connection</strong> → <strong>Save</strong>.</li>
            <li>Ask: <em>"Explain Lab 13 CNNs from absolute basics, then give me exam code."</em></li>
          </ol>
        </div>
      `}

      <div class="card chat-card">
        <div class="chat-log" id="chatLog">${messagesHtml || `<div class="chat-empty">Start the conversation. Try one of the prompts below, or ask about any lab, concept, error, or exam question.</div>`}</div>
        <div class="chat-quick" id="chatQuick">
          <button class="chip" data-prompt="Explain the topic I'm currently studying from absolute basics, assuming I only know Python lists/dicts and C++ arrays.">Explain from basics</button>
          <button class="chip" data-prompt="Give me a real-world analogy and a tiny runnable example for the current topic.">Analogy + example</button>
          <button class="chip" data-prompt="Quiz me with 5 exam-style questions on the current topic. Ask one at a time and wait for my answer.">Quiz me</button>
          <button class="chip" data-prompt="Write the complete final-exam Python code for the current lab exercise, with comments explaining every block.">Full exam code</button>
          <button class="chip" data-prompt="What are the most likely exam traps and theory questions for the current lab? Give short answers.">Exam traps</button>
          <button class="chip" data-prompt="Review my current code for correctness, bugs, and exam-readiness. Then show the corrected version.">Review my code</button>
        </div>
        <div class="chat-input-row">
          <textarea id="chatInput" class="chat-input" placeholder="Ask anything... (Ctrl+Enter to send)"></textarea>
          <div class="chat-send-col">
            <button class="btn primary" id="chatSendBtn">Send</button>
            <button class="btn" id="chatStopBtn" style="display:none;">Stop</button>
          </div>
        </div>
      </div>
    `;

    attachCopyButtons(ws);
    const log = document.getElementById("chatLog");
    const input = document.getElementById("chatInput");

    const scrollDown = () => {
      log.scrollTop = log.scrollHeight;
    };
    scrollDown();

    document.getElementById("tutorSettingsBtn").onclick = openLLMSettings;
    document.getElementById("tutorClearChat").onclick = () => {
      state.llmChat = [];
      saveState();
      renderTutorView();
    };
    const clearCtxBtn = document.getElementById("tutorClearCtx");
    if (clearCtxBtn) {
      clearCtxBtn.onclick = () => {
        state.tutorModule = null;
        saveState();
        renderTutorView();
      };
    }

    const send = async (text) => {
      if (llmBusy) return;
      const content = (text || input.value || "").trim();
      if (!content) return;
      if (!window.LLM.isConfigured()) {
        openLLMSettings();
        return;
      }
      input.value = "";
      state.llmChat.push({ role: "user", content });
      const assistant = { role: "assistant", content: "" };
      state.llmChat.push(assistant);
      checkAchievements(false);
      saveState();
      renderTutorView();

      const logEl = document.getElementById("chatLog");
      const bubbles = logEl.querySelectorAll(".chat-msg.assistant");
      const bubble = bubbles[bubbles.length - 1];
      bubble.querySelector(".chat-body").innerHTML = `<span class="typing">thinking</span>`;
      logEl.scrollTop = logEl.scrollHeight;

      const sendBtn = document.getElementById("chatSendBtn");
      const stopBtn = document.getElementById("chatStopBtn");
      llmBusy = true;
      if (sendBtn) sendBtn.disabled = true;
      if (stopBtn) stopBtn.style.display = "inline-block";

      const ctxText = buildTutorContext();
      const system = TUTOR_SYSTEM + (ctxText ? "\n\nCURRENT CONTEXT:\n" + ctxText : "");
      const task = detectTutorTask(content);
      const history = state.llmChat
        .slice(0, -1)
        .slice(-16)
        .map((m) => ({ role: m.role, content: m.content || "..." }));

      try {
        const body = bubble.querySelector(".chat-body");
        const full = await window.LLM.chat([{ role: "system", content: system }].concat(history), {
          stream: true,
          task,
          onDelta: (partial) => {
            body.innerHTML = mdToHtml(partial) + '<span class="cursor">▍</span>';
            logEl.scrollTop = logEl.scrollHeight;
          }
        });
        assistant.content = full;
        body.innerHTML = mdToHtml(full);
        attachCopyButtons(bubble);
      } catch (e) {
        const fallback = buildLocalTutorReply(content, currentContextModule(), e && e.message);
        assistant.content = fallback;
        bubble.querySelector(".chat-body").innerHTML = mdToHtml(fallback);
        attachCopyButtons(bubble);
      } finally {
        llmBusy = false;
        saveState();
        const sb = document.getElementById("chatSendBtn");
        const st = document.getElementById("chatStopBtn");
        if (sb) sb.disabled = false;
        if (st) st.style.display = "none";
        logEl.scrollTop = logEl.scrollHeight;
      }
    };

    document.getElementById("chatSendBtn").onclick = () => send();
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        send();
      }
    });
    ws.querySelectorAll("[data-prompt]").forEach((chip) => {
      chip.onclick = () => send(chip.getAttribute("data-prompt"));
    });
    document.getElementById("chatStopBtn").onclick = () => {
      // Best-effort: reload aborts the in-flight fetch.
      if (llmBusy) location.reload();
    };

    if (state.pendingTutorPrompt) {
      const pending = state.pendingTutorPrompt;
      state.pendingTutorPrompt = null;
      if (window.LLM.isConfigured()) {
        send(pending);
      } else {
        state.pendingTutorPrompt = pending;
        saveState();
        openLLMSettings();
      }
    }
  }

  function renderChatMessage(m, idx) {
    const isUser = m.role === "user";
    return `
      <div class="chat-msg ${isUser ? "user" : "assistant"}" data-msg="${idx}">
        <div class="chat-role">${isUser ? "You" : "Lab Mentor"}</div>
        <div class="chat-body">${mdToHtml(m.content || "")}</div>
      </div>
    `;
  }

  function openTutorWithPrompt(prompt) {
    state.tutorModule = ["bridge", "lab", "custom"].includes(currentView.type)
      ? { type: currentView.type, id: currentView.id, tab: currentView.tab, exIdx: currentView.exIdx }
      : state.tutorModule;
    state.pendingTutorPrompt = prompt || null;
    currentView = { type: "tutor" };
    saveState();
    renderAll();
  }

  /* ---------- AI code review ---------- */
  async function aiReviewCode(moduleId, ex, code, mountEl) {
    mountEl.innerHTML = `<div class="output-box">Reviewing your code with the AI tutor...</div>`;
    const compact = window.LLM.isFreeTier();
    const prompt = [
      "You are grading a final-exam style AI lab answer.",
      "Exercise: " + ex.title,
      "Task: " + ex.prompt,
      ex.blueprint && ex.blueprint.length ? "Required steps:\n- " + ex.blueprint.join("\n- ") : "",
      "Student code:\n```python\n" + code.slice(0, compact ? 6000 : 12000) + "\n```",
      lastRunError ? "Last run error:\n" + lastRunError.slice(0, 1500) : "",
      "",
      "Return ONLY a JSON object with this exact schema:",
      compact
        ? '{"score": <0-100 integer>, "verdict": "<one line>", "passed": ["..."], "missing": ["..."], "bugs": ["..."], "feedback": "<short markdown, max 120 words>"}'
        : '{"score": <0-100 integer>, "verdict": "<one line>", "passed": ["..."], "missing": ["..."], "bugs": ["..."], "feedback": "<markdown>", "improved_code": "<complete corrected Python script>"}'
    ].join("\n");

    try {
      let data;
      try {
        data = await window.LLM.json(prompt, { temperature: 0.15, task: "review" });
      } catch (cloudErr) {
        data = buildLocalCodeReview(moduleId, ex, code, lastRunError);
        data.feedback = `Cloud AI review unavailable (${cloudErr.message.slice(0, 80)}). ` + data.feedback;
      }
      const score = Math.max(0, Math.min(100, Number(data.score) || 0));
      const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []);
      const passed = arr(data.passed);
      const missing = arr(data.missing);
      const bugs = arr(data.bugs);
      const improved = typeof data.improved_code === "string" ? data.improved_code : "";
      mountEl.innerHTML = `
        <div class="card" style="margin-top:12px; border-color:${score >= 80 ? "var(--green)" : score >= 50 ? "var(--accent)" : "var(--red)"};">
          <div class="score-row">
            <div class="score-num">${score}<span>/100</span></div>
            <div style="flex:1;">
              <strong>${esc(data.verdict || "AI review complete")}</strong>
              <div class="score-track"><div class="score-fill" style="width:${score}%;"></div></div>
            </div>
          </div>
          ${passed.length ? `<h4 class="ok-head">What works</h4><ul class="bullets">${passed.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${missing.length ? `<h4 class="bad-head">Missing / wrong</h4><ul class="bullets">${missing.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${bugs.length ? `<h4 class="bad-head">Bugs</h4><ul class="bullets">${bugs.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${data.feedback ? `<div style="margin-top:10px;">${mdToHtml(String(data.feedback))}</div>` : ""}
          ${improved ? `
            <div class="btn-row">
              <button class="btn teal" id="aiApplyImproved">Apply Improved Code to Editor</button>
              <button class="btn" id="aiToggleImproved">Show/Hide Improved Code</button>
            </div>
            <div id="aiImprovedWrap" style="display:none;">${renderCodeBlock(improved)}</div>
          ` : ""}
        </div>
      `;
      attachCopyButtons(mountEl);
      const applyBtn = document.getElementById("aiApplyImproved");
      if (applyBtn) {
        applyBtn.onclick = () => {
          const editor = document.getElementById("codeEditor");
          if (editor) {
            editor.value = improved;
            const key = `${moduleId}:${ex.id || "main"}`;
            state.codeDrafts[key] = improved;
            saveState();
            editor.focus();
          }
        };
      }
      const toggleBtn = document.getElementById("aiToggleImproved");
      if (toggleBtn) {
        toggleBtn.onclick = () => {
          const w = document.getElementById("aiImprovedWrap");
          w.style.display = w.style.display === "none" ? "block" : "none";
        };
      }
      if (score >= 80) markDone(moduleId, "code");
    } catch (e) {
      mountEl.innerHTML = `<div class="output-box" style="border-color:var(--red);">AI review failed: ${esc(e.message)}</div>`;
    }
  }


  /* ==================== STAGE 0 BRIDGE VIEW ==================== */
  function moduleStepButtons(type, id) {
    const arr = type === "bridge" ? window.BRIDGE_LESSONS : window.LAB_MODULES;
    const i = arr.findIndex((m) => m.id === id);
    if (i < 0) return "";
    return `
      <div class="subnav-step-group">
        <button class="subnav-pill" data-module-step="${type}:-1" ${i <= 0 ? "disabled" : ""}>&lsaquo; Previous</button>
        <button class="subnav-pill" data-module-step="${type}:1" ${i >= arr.length - 1 ? "disabled" : ""}>Next &rsaquo;</button>
      </div>
    `;
  }

  function studioSubnav(type, id) {
    return `
      <div class="studio-subnav">
        <button class="subnav-back" data-go-home="1" type="button">&larr; All lessons</button>
        ${moduleStepButtons(type, id)}
      </div>
    `;
  }

  function renderBridgeModule(mod) {
    const ws = document.getElementById("workspace");
    const tab = currentView.tab || "learn";
    if (tab === "learn" && !state.viewedLearn[mod.id]) {
      state.viewedLearn[mod.id] = true;
      saveState();
    }
    const partsDone = countModuleParts(mod.id);
    const shortBadge = (mod.badge || "Bridge").split("•")[0].trim();

    ws.innerHTML = `
      ${studioSubnav("bridge", mod.id)}
      <div class="module-hero-card">
        <div class="module-hero-art" aria-hidden="true"></div>
        <div class="module-hero-content">
          <div class="hero-eyebrow-row">
            <span class="hero-lab-chip">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2"/><path d="M16 3h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2"/></svg>
              ${esc(shortBadge)}
            </span>
            <span class="hero-track-tag">AL-2002 / PYTHON BRIDGE</span>
          </div>
          <h1 class="module-title">${esc(mod.title)}</h1>
          <p class="module-sub">${esc(mod.subtitle)}</p>
          <div class="module-hero-meta">
            <span class="hero-meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
              ${mod.estimatedMins} min
            </span>
            <span class="hero-meta-item">Beginner</span>
            <button class="mentor-pill-btn" data-ask-ai="1" type="button">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/></svg>
              Ask Mentor
            </button>
          </div>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${tab === "learn" ? "active" : ""}" data-tab="learn">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22V5.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5V5.5Z"/></svg>
          Learn from basics
        </button>
        <button class="tab-btn ${tab === "quiz" ? "active" : ""}" data-tab="quiz">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          Quick quiz
        </button>
        <button class="tab-btn ${tab === "drill" ? "active" : ""}" data-tab="drill">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h10M4 17h13"/></svg>
          Fill in the blank
        </button>
        <button class="tab-btn ${tab === "code" ? "active" : ""}" data-tab="code">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 9-4 3 4 3M16 9l4 3-4 3M13 5l-2 14"/></svg>
          Write code
        </button>
      </div>

      <div class="resource-strip">
        <div class="resource-pills">
          <button class="resource-pill" type="button" data-tab="code">
            <span class="resource-ico">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 9-4 3 4 3M16 9l4 3-4 3"/></svg>
            </span>
            <span class="resource-copy"><strong>Mini coding warmup</strong><span>Python editor</span></span>
          </button>
          <button class="resource-pill" type="button" data-ask-ai="1">
            <span class="resource-ico">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/></svg>
            </span>
            <span class="resource-copy"><strong>Bridge explanation</strong><span>C++ to Python AI</span></span>
          </button>
        </div>
        <div class="activity-count">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 5 5L20 7"/></svg>
          ${partsDone} of 3 checkpoints complete
        </div>
      </div>

      <div id="tabBody"></div>
    `;

    ws.querySelectorAll("[data-go-home]").forEach((b) => {
      b.onclick = () => goView({ type: "home" });
    });

    ws.querySelectorAll("[data-tab]").forEach((b) => {
      b.onclick = () => {
        currentView.tab = b.getAttribute("data-tab");
        saveState();
        renderWorkspace();
      };
    });

    const body = document.getElementById("tabBody");
    if (tab === "learn") {
      body.innerHTML = `
        <div class="analogy-grid">
          <div class="analogy-box known">
            <div class="analogy-label">What You Already Know (C++ / Basic Python)</div>
            <div>${formatInline(mod.analogy.known)}</div>
          </div>
          <div class="analogy-box new">
            <div class="analogy-label">What You Need for AI Labs</div>
            <div>${formatInline(mod.analogy.newIdea)}</div>
          </div>
        </div>
        ${mod.sections.map((s, idx) => `
          <div class="card">
            <div class="step-card-head">
              <span class="step-num-badge">${String(idx + 1).padStart(2, "0")}</span>
              <div>
                <div class="step-eyebrow">${idx === 0 ? "START HERE" : "CORE PATTERN"}</div>
                <h3>${esc(s.heading)}</h3>
              </div>
            </div>
            ${s.bullets ? `<ol class="concept-list">${s.bullets.map((b, bi) => `<li class="concept-item"><span class="concept-num">${bi + 1}</span><div>${formatInline(b)}</div></li>`).join("")}</ol>` : ""}
            ${s.code ? renderCodeBlock(s.code, `${mod.id.replace(/-/g, "_")}_part${idx + 1}.py`) : ""}
          </div>
        `).join("")}
        <div class="btn-row">
          <button class="btn primary" id="goQuizBtn">Next: Quick Quiz &rarr;</button>
        </div>
      `;
      attachCopyButtons(body);
      document.getElementById("goQuizBtn").onclick = () => {
        currentView.tab = "quiz";
        saveState();
        renderWorkspace();
      };
    } else if (tab === "quiz") {
      renderQuizTab(body, mod.id, mod.quiz);
    } else if (tab === "drill") {
      renderDrillTab(body, mod.id, mod.drill);
    } else if (tab === "code") {
      renderCodeLabTab(body, mod.id, [mod.examChallenge], false);
    }
  }

  /* ==================== LABS 1-14, QUIZZES & MID VIEW ==================== */
  function renderLabModule(mod) {
    const ws = document.getElementById("workspace");
    const tab = currentView.tab || "learn";
    if (tab === "learn" && !state.viewedLearn[mod.id]) {
      state.viewedLearn[mod.id] = true;
      saveState();
    }
    const prereqBadges = (mod.prerequisites || []).map((pid) => {
      const b = window.BRIDGE_LESSONS.find((x) => x.id === pid);
      if (!b) return "";
      return `<span class="badge prereq" data-jump-bridge="${pid}" title="Jump to prerequisite">${esc(b.badge.split("•")[1].trim())}: ${esc(b.title.split("(")[0].trim())}</span>`;
    }).join("");

    const paperInfo = window.LAB_PAPERS && window.LAB_PAPERS[mod.id];
    const pdfFile = (paperInfo && paperInfo.pdfFile) || "papers/AL2002_Manuals_Quizzes_Mid.pdf";
    const pdfHref = paperInfo && paperInfo.pdfPage ? `${pdfFile}#page=${paperInfo.pdfPage}` : pdfFile;
    const pdfFileName = pdfFile.split("/").pop();
    const partsDone = countModuleParts(mod.id);
    const shortBadge = (mod.badge || mod.id).split("•")[0].trim();
    const trackLabel = /^(mid-exam|quiz-)/.test(mod.id)
      ? "AL-2002 / FALL EXAMS & QUIZZES"
      : /^lab-1[0-4]/.test(mod.id)
        ? "AL-2002 / ML & DEEP LEARNING"
        : "AL-2002 / CORE LABS";
    const exCount = Array.isArray(mod.exercises) ? mod.exercises.length : 0;
    const estMins = Math.max(20, exCount * 15);
    const difficultyLabel = /^(mid-exam|quiz-)/.test(mod.id) ? "Exam Level" : /^lab-1[0-4]/.test(mod.id) ? "Intermediate" : "Core Track";

    ws.innerHTML = `
      ${studioSubnav("lab", mod.id)}
      <div class="module-hero-card">
        <div class="module-hero-art" aria-hidden="true"></div>
        <div class="module-hero-content">
          <div class="hero-eyebrow-row">
            <span class="hero-lab-chip">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6M10 3v5l-5.2 8.7A2 2 0 0 0 6.5 20h11a2 2 0 0 0 1.7-3.3L14 8V3"/></svg>
              ${esc(shortBadge)}
            </span>
            <span class="hero-track-tag">${trackLabel}</span>
            ${mod.sourceFile ? `<span class="badge teal">${esc(mod.sourceFile)}</span>` : ""}
          </div>
          <h1 class="module-title">${esc(mod.title)}</h1>
          <p class="module-sub">${esc(mod.subtitle)}</p>
          ${prereqBadges ? `<div class="badge-row" style="margin-top:12px; margin-bottom:0;">${prereqBadges}</div>` : ""}
          <div class="module-hero-meta">
            <span class="hero-meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
              ${estMins} min
            </span>
            <span class="hero-meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 20v-4M10 20v-8M15 20v-12M20 20V4"/></svg>
              ${difficultyLabel}
            </span>
            <button class="mentor-pill-btn" data-ask-ai="1" type="button">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/></svg>
              Ask Mentor
            </button>
          </div>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${tab === "learn" ? "active" : ""}" data-tab="learn">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22V5.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5V5.5Z"/></svg>
          Learn from basics
        </button>
        <button class="tab-btn ${tab === "paper" ? "active" : ""}" data-tab="paper">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>
          Question paper &amp; guide
        </button>
        <button class="tab-btn ${tab === "quiz" ? "active" : ""}" data-tab="quiz">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          Concept quiz
        </button>
        <button class="tab-btn ${tab === "drill" ? "active" : ""}" data-tab="drill">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h10M4 17h13"/></svg>
          Fill in the blank
        </button>
        <button class="tab-btn ${tab === "code" ? "active" : ""}" data-tab="code">
          <svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 9-4 3 4 3M16 9l4 3-4 3M13 5l-2 14"/></svg>
          Write code
        </button>
      </div>

      <div class="resource-strip">
        <div class="resource-pills">
          ${paperInfo ? `
            <a class="resource-pill" href="${pdfHref}" data-pdf-title="${esc(paperInfo.title)}" target="_blank" rel="noopener">
              <span class="resource-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg>
              </span>
              <span class="resource-copy"><strong>${esc(shortBadge)} handout</strong><span>PDF document &middot; p.${paperInfo.pdfPage}</span></span>
            </a>
            <a class="resource-pill" href="${pdfFile}" download="${esc(pdfFileName)}" data-pdf-download="1">
              <span class="resource-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/></svg>
              </span>
              <span class="resource-copy"><strong>Download manual</strong><span>${esc(pdfFileName)}</span></span>
            </a>
          ` : ""}
          <button class="resource-pill" type="button" data-tab="code">
            <span class="resource-ico">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
            </span>
            <span class="resource-copy"><strong>Practice code</strong><span>${exCount} exercise${exCount === 1 ? "" : "s"} &middot; Python runner</span></span>
          </button>
        </div>
        <div class="activity-count">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 5 5L20 7"/></svg>
          ${partsDone} of 3 checkpoints complete
        </div>
      </div>

      <div id="tabBody"></div>
    `;

    ws.querySelectorAll("[data-go-home]").forEach((b) => {
      b.onclick = () => goView({ type: "home" });
    });

    ws.querySelectorAll("[data-jump-bridge]").forEach((el) => {
      el.onclick = () => {
        currentView = { type: "bridge", id: el.getAttribute("data-jump-bridge"), tab: "learn", exIdx: 0 };
        saveState();
        renderAll();
      };
    });

    ws.querySelectorAll("[data-tab]").forEach((b) => {
      b.onclick = () => {
        currentView.tab = b.getAttribute("data-tab");
        saveState();
        renderWorkspace();
      };
    });

    const body = document.getElementById("tabBody");
    if (tab === "learn") {
      let html = "";
      const concepts = Array.isArray(mod.concepts) ? mod.concepts : [];
      const firstIntuition = paperInfo && paperInfo.questions && paperInfo.questions[0] && paperInfo.questions[0].intuition;
      if (firstIntuition) {
        html += `
          <div class="guide-block guide-analogy" style="margin-bottom:16px;">
            <span class="guide-pill">Intuition First · Think of it like...</span>
            <div style="font-size:14.2px; line-height:1.68; color:var(--text);">${esc(firstIntuition)}</div>
          </div>
        `;
      }
      if (mod.playground) {
        html += `<div id="playgroundMount"></div>`;
      }
      html += concepts.map((c, cIdx) => {
        const fileSlug = `${mod.id.replace(/[^a-z0-9]+/gi, "_")}_step${cIdx + 1}.py`;
        return `
          <div class="card">
            <div class="step-card-head">
              <span class="step-num-badge">${String(cIdx + 1).padStart(2, "0")}</span>
              <div>
                <div class="step-eyebrow">${cIdx === 0 ? "START HERE" : "KEY CONCEPT"}</div>
                <h3>${esc(c.heading)}</h3>
              </div>
            </div>
            ${c.bullets ? `<ol class="concept-list">${c.bullets.map((b, bi) => `<li class="concept-item"><span class="concept-num">${bi + 1}</span><div>${formatInline(b)}</div></li>`).join("")}</ol>` : ""}
            ${c.table ? `
              <table class="data-table">
                <thead><tr>${c.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>${c.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${formatInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            ` : ""}
            ${c.code ? renderCodeBlock(c.code, fileSlug) : ""}
          </div>
        `;
      }).join("");
      html += `<div class="btn-row"><button class="btn primary" id="nextTabQuiz">Test Yourself: Exam Concept Quiz &rarr;</button></div>`;
      body.innerHTML = html;
      attachCopyButtons(body);
      if (mod.playground) mountPlayground(mod.playground, document.getElementById("playgroundMount"));
      document.getElementById("nextTabQuiz").onclick = () => {
        currentView.tab = "quiz";
        saveState();
        renderWorkspace();
      };
    } else if (tab === "paper") {
      renderPaperTab(body, mod);
    } else if (tab === "quiz") {
      renderQuizTab(body, mod.id, mod.quiz);
    } else if (tab === "drill") {
      renderDrillTab(body, mod.id, mod.drill);
    } else if (tab === "code") {
      renderCodeLabTab(body, mod.id, mod.exercises, true);
    }
  }

  function renderPaperQuestionGuide(q, openSpec) {
    return `
      <div class="paper-guide-grid">
        ${q.intuition ? `
          <div class="guide-block guide-analogy">
            <span class="guide-pill">Intuition First · Think of it like...</span>
            <div style="font-size:14.2px; line-height:1.68; color:var(--text);">${esc(q.intuition)}</div>
          </div>
        ` : ""}
        ${Array.isArray(q.parts) && q.parts.length ? `
          <div class="guide-block">
            <span class="guide-pill">Full-Length Multi-Part Breakdown (${q.parts.length} parts)</span>
            <ol class="concept-list" style="margin-top:4px;">
              ${q.parts.map((pt, idx) => `<li class="concept-item"><span class="concept-num">${idx + 1}</span><div>${esc(pt)}</div></li>`).join("")}
            </ol>
          </div>
        ` : ""}
        ${Array.isArray(q.dryRun) && q.dryRun.length ? `
          <div class="guide-block guide-trace">
            <span class="guide-pill">Step-by-Step Visual Trace</span>
            <ol class="concept-list" style="margin-top:4px;">
              ${q.dryRun.map((step, idx) => `<li class="concept-item"><span class="concept-num">${idx + 1}</span><div>${esc(step)}</div></li>`).join("")}
            </ol>
          </div>
        ` : ""}
        ${q.trapPair ? `
          <div class="analogy-grid" style="margin-top:2px;">
            <div class="analogy-box trap-bad">
              <div class="analogy-label" style="color:var(--red);">Avoid This Exam Trap</div>
              <pre class="code-block">${esc(q.trapPair.bad)}</pre>
            </div>
            <div class="analogy-box trap-good">
              <div class="analogy-label" style="color:var(--green);">Write This Safe Pattern</div>
              <pre class="code-block">${esc(q.trapPair.good)}</pre>
            </div>
          </div>
        ` : ""}
        ${q.explanation ? `
          <div class="guide-block guide-walk">
            <span class="guide-pill">Exam Takeaway</span>
            <div class="paper-explain">${esc(q.explanation)}</div>
          </div>
        ` : ""}
      </div>
      <details class="paper-details" ${openSpec ? "open" : ""}>
        <summary>View Original Question Paper / Verbatim Task Spec</summary>
        <pre class="paper-pre">${esc(q.statement)}</pre>
      </details>
    `;
  }

  function renderPaperTab(container, mod) {
    const paper = (window.LAB_PAPERS && window.LAB_PAPERS[mod.id]) || null;
    if (!paper) {
      container.innerHTML = `
        <div class="card">
          <h3>Question Paper</h3>
          <p class="module-sub">Use the <strong>Write Full Code</strong> tab to view all exercise specifications for this module.</p>
          <div class="btn-row"><button class="btn primary" id="goCodeFromPaper">Go to Code Exercises &rarr;</button></div>
        </div>
      `;
      document.getElementById("goCodeFromPaper").onclick = () => {
        currentView.tab = "code";
        saveState();
        renderWorkspace();
      };
      return;
    }
    const pdfFile = paper.pdfFile || "papers/AL2002_Manuals_Quizzes_Mid.pdf";
    const pdfFileName = pdfFile.split("/").pop();
    const pdfHref = paper.pdfPage ? `${pdfFile}#page=${paper.pdfPage}` : pdfFile;
    const hasMultiPart = paper.questions.some((q) => Array.isArray(q.parts) && q.parts.length >= 3);
    container.innerHTML = `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div>
            <div class="badge-row" style="margin-bottom:6px;">
              <span class="badge">Original Specification</span>
              <span class="badge teal">${esc(paper.source)}</span>
              ${hasMultiPart ? `<span class="badge">Full-Length Multi-Part Breakdown</span>` : ""}
            </div>
            <h3 style="margin:0;">${esc(paper.title)}</h3>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a class="btn primary" href="${pdfHref}" data-pdf-title="${esc(paper.title)}" target="_blank" rel="noopener">${paper.pdfPage ? `Open Original PDF (Page ${paper.pdfPage})` : "Open Original PDF"}</a>
            <a class="btn" href="${pdfFile}" download="${esc(pdfFileName)}" data-pdf-download="1">Download Full PDF</a>
          </div>
        </div>
      </div>

      ${paper.questions.map((q) => `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <h3 style="margin:0;">${esc(q.label)}</h3>
            ${q.meta ? `<span class="badge">${esc(q.meta)}</span>` : ""}
          </div>
          ${renderPaperQuestionGuide(q, true)}
        </div>
      `).join("")}

      <div class="btn-row">
        <button class="btn primary" id="paperToCodeBtn">Open Code Editor &rarr;</button>
        <button class="btn" id="paperToQuizBtn">Practice Concept Quiz</button>
      </div>
    `;
    document.getElementById("paperToCodeBtn").onclick = () => {
      currentView.tab = "code";
      saveState();
      renderWorkspace();
    };
    document.getElementById("paperToQuizBtn").onclick = () => {
      currentView.tab = "quiz";
      saveState();
      renderWorkspace();
    };
  }

  /* ==================== SHARED QUIZ TAB ==================== */
  function renderQuizTab(container, moduleId, questions) {
    if (!Array.isArray(questions) || !questions.length) {
      container.innerHTML = `
        <div class="card">
          <h3>No fixed quiz for this module</h3>
          <p class="module-sub">This module was generated or saved without a quiz. The AI tutor can quiz you on demand instead.</p>
          <div class="btn-row"><button class="btn primary" data-ask-ai="1">Quiz me with AI</button></div>
        </div>
      `;
      return;
    }
    const picked = {};
    container.innerHTML = `
      ${questions.map((q, qi) => `
        <div class="quiz-item" data-qi="${qi}">
          <div class="quiz-q">Q${qi + 1}. ${formatInline(q.q)}</div>
          <div class="quiz-options">
            ${q.options.map((opt, oi) => `
              <button class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${formatInline(opt)}</button>
            `).join("")}
          </div>
          <div class="quiz-explain" id="qexp_${qi}" style="display:none;"></div>
        </div>
      `).join("")}
      <div class="card" id="quizSummary">Answer all ${questions.length} questions to earn the Quiz badge!</div>
    `;

    container.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.onclick = () => {
        const qi = Number(btn.getAttribute("data-qi"));
        const oi = Number(btn.getAttribute("data-oi"));
        const q = questions[qi];
        picked[qi] = oi;

        const parent = btn.closest(".quiz-item");
        parent.querySelectorAll(".quiz-opt").forEach((b, idx) => {
          b.classList.remove("correct", "wrong");
          if (idx === q.answer) b.classList.add("correct");
          else if (idx === oi) b.classList.add("wrong");
        });

        const exp = document.getElementById(`qexp_${qi}`);
        exp.style.display = "block";
        exp.innerHTML = (oi === q.answer ? "<strong>Correct!</strong> " : "<strong>Not quite.</strong> ") + formatInline(q.explain);

        const answered = Object.keys(picked).length;
        const score = Object.entries(picked).filter(([k, v]) => questions[k].answer === v).length;
        const sumEl = document.getElementById("quizSummary");
        sumEl.innerHTML = `Score: <strong>${score} / ${questions.length}</strong> (${answered}/${questions.length} answered)`;
        if (answered === questions.length && score === questions.length) {
          const perfectKey = moduleId + ":quiz-perfect";
          if (!state.bonuses[perfectKey]) {
            state.bonuses[perfectKey] = true;
            addXP(15);
            showToast({ icon: "💯", title: "Perfect quiz!", msg: "+15 bonus XP", tone: "accent" });
            burstConfetti(26);
          }
          markDone(moduleId, "quiz");
          sumEl.innerHTML += " &mdash; <strong style='color:var(--green)'>Quiz Mastered!</strong>";
        } else if (answered === questions.length) {
          markDone(moduleId, "quiz");
        }
      };
    });
  }

  /* ==================== SHARED FILL-IN-THE-BLANK DRILL ==================== */
  function renderDrillTab(container, moduleId, drill) {
    if (!drill || !drill.template || !Array.isArray(drill.blanks) || !drill.blanks.length) {
      container.innerHTML = `
        <div class="card">
          <h3>No fixed drill for this module</h3>
          <p class="module-sub">This module was generated or saved without a fill-in-the-blank drill. Ask the AI tutor for a personalized one.</p>
          <div class="btn-row"><button class="btn primary" data-ask-ai="1">Give me a fill-in-the-blank drill</button></div>
        </div>
      `;
      return;
    }
    const parts = drill.template.split("___");
    let tplHtml = "";
    parts.forEach((chunk, i) => {
      tplHtml += esc(chunk);
      if (i < drill.blanks.length) {
        tplHtml += `<input type="text" class="blank-input" data-blank="${i}" placeholder="blank ${i + 1}" autocomplete="off" spellcheck="false" />`;
      }
    });

    container.innerHTML = `
      <div class="card">
        <h3>${esc(drill.title)}</h3>
        <p class="module-sub" style="margin-bottom:12px;">${formatInline(drill.prompt)}</p>
        <div class="drill-template">${tplHtml}</div>
        <div class="btn-row">
          <button class="btn primary" id="checkDrillBtn">Check Answers</button>
          <button class="btn" id="hintDrillBtn">Show Hints</button>
          <button class="btn teal" id="fillDrillBtn">Reveal Answers</button>
        </div>
        <div id="drillFeedback" style="margin-top:12px;"></div>
      </div>
    `;

    document.getElementById("checkDrillBtn").onclick = () => {
      let okCount = 0;
      drill.blanks.forEach((b, idx) => {
        const inp = container.querySelector(`[data-blank="${idx}"]`);
        const val = inp.value.trim();
        const isOk = b.accept.some((a) => a === val || a.replace(/'/g, '"') === val.replace(/'/g, '"'));
        inp.classList.remove("ok", "bad");
        inp.classList.add(isOk ? "ok" : "bad");
        if (isOk) okCount++;
      });
      const fb = document.getElementById("drillFeedback");
      if (okCount === drill.blanks.length) {
        markDone(moduleId, "drill");
        fb.innerHTML = `<div class="rubric-item pass">All ${okCount}/${drill.blanks.length} blanks correct! Muscle memory locked in.</div>`;
      } else {
        fb.innerHTML = `<div class="rubric-item fail">${okCount}/${drill.blanks.length} correct. Check the red boxes or click Show Hints.</div>`;
      }
    };

    document.getElementById("hintDrillBtn").onclick = () => {
      document.getElementById("drillFeedback").innerHTML = drill.blanks
        .map((b, i) => `<div class="rubric-item">Blank ${i + 1}: ${esc(b.hint)}</div>`)
        .join("");
    };

    document.getElementById("fillDrillBtn").onclick = () => {
      drill.blanks.forEach((b, idx) => {
        const inp = container.querySelector(`[data-blank="${idx}"]`);
        inp.value = b.answer;
        inp.classList.remove("bad");
        inp.classList.add("ok");
      });
    };
  }

  /* ==================== FULL-LENGTH CODE EXAM TAB ==================== */
  function getSyntheticHelper(exId) {
    const studentPerfSynth = `# Synthetic Student Performance dataset (runnable offline without Kaggle!):
import numpy as np, pandas as pd
np.random.seed(42)
n = 120
pd.DataFrame({
    "student_id": range(1, n + 1),
    "name": [f"Student {i}" for i in range(1, n + 1)],
    "age": np.random.randint(18, 26, n),
    "gender": np.random.choice(["Male", "Female"], n),
    "quiz1_marks": np.random.randint(35, 101, n),
    "quiz2_marks": np.random.randint(35, 101, n),
    "quiz3_marks": np.random.randint(35, 101, n),
    "total_assignments": 10,
    "assignments_submitted": np.random.randint(3, 11, n),
    "midterm_marks": np.random.randint(30, 101, n),
    "final_marks": np.random.randint(30, 101, n),
    "previous_gpa": np.round(np.random.uniform(2.0, 4.0, n), 2),
    "total_lectures": 40,
    "lectures_attended": np.random.randint(20, 41, n),
    "total_lab_sessions": 14,
    "labs_attended": np.random.randint(6, 15, n),
}).to_csv("student_performance.csv", index=False)
`;
    const irisSynth = `# Synthetic/local Iris.csv generated from sklearn:
from sklearn.datasets import load_iris
d = load_iris(as_frame=True)
df = d.frame.copy()
df.columns = ["SepalLength", "SepalWidth", "PetalLength", "PetalWidth", "Species"]
df["Species"] = df["Species"].map(dict(enumerate(d.target_names)))
df.to_csv("Iris.csv", index=False)
`;
    const titanicSynth = `# Synthetic Titanic train.csv (runnable offline without Kaggle!):
import numpy as np, pandas as pd
np.random.seed(42)
n = 200
pd.DataFrame({
    "PassengerId": range(1, n + 1),
    "Survived": np.random.randint(0, 2, n),
    "Pclass": np.random.choice([1, 2, 3], n),
    "Name": [f"Passenger {i}" for i in range(1, n + 1)],
    "Sex": np.random.choice(["male", "female"], n),
    "Age": np.where(np.random.rand(n) < 0.12, np.nan, np.round(np.random.uniform(1, 75, n), 1)),
    "SibSp": np.random.randint(0, 4, n),
    "Parch": np.random.randint(0, 3, n),
    "Fare": np.round(np.random.exponential(35, n) + 5, 2),
    "Embarked": np.where(np.random.rand(n) < 0.04, None, np.random.choice(["S", "C", "Q"], n)),
    "Cabin": np.where(np.random.rand(n) < 0.78, None, np.random.choice(["C85", "E46", "B28"], n)),
}).to_csv("train.csv", index=False)
`;
    const loanSynth = `# Synthetic Loan Approval dataset (runnable offline without Kaggle!):
import numpy as np, pandas as pd
np.random.seed(42)
n = 300
pd.DataFrame({
    "Loan_ID": [f"LP{i:04d}" for i in range(1, n + 1)],
    "Gender": np.random.choice(["Male", "Female", None], n, p=[0.7, 0.25, 0.05]),
    "Married": np.random.choice(["Yes", "No", None], n, p=[0.6, 0.35, 0.05]),
    "Dependents": np.random.choice(["0", "1", "2", "3+"], n),
    "Education": np.random.choice(["Graduate", "Not Graduate"], n),
    "Self_Employed": np.random.choice(["Yes", "No", None], n, p=[0.15, 0.8, 0.05]),
    "ApplicantIncome": np.where(np.random.rand(n) < 0.05, np.nan, np.random.randint(1500, 25000, n)),
    "CoapplicantIncome": np.random.randint(0, 10000, n),
    "LoanAmount": np.where(np.random.rand(n) < 0.08, np.nan, np.round(np.random.uniform(20, 650, n), 1)),
    "Loan_Amount_Term": np.random.choice([180.0, 360.0, None], n, p=[0.15, 0.8, 0.05]),
    "Credit_History": np.random.choice([0.0, 1.0, None], n, p=[0.2, 0.75, 0.05]),
    "Property_Area": np.random.choice(["Urban", "Semiurban", "Rural"], n),
    "Loan_Status": np.random.choice(["Y", "N"], n, p=[0.68, 0.32]),
}).to_csv("loan_data.csv", index=False)
`;
    const xraySynth = `# Synthetic chest_xray/ folder with tiny RGB PNGs (runnable offline!):
import os, numpy as np, matplotlib.image as mpimg
np.random.seed(42)
for split, per_cls in [("train", 12), ("val", 4), ("test", 6)]:
    for cls, base_val in [("NORMAL", 0.35), ("PNEUMONIA", 0.72)]:
        d = os.path.join("chest_xray", split, cls)
        os.makedirs(d, exist_ok=True)
        for i in range(per_cls):
            arr = np.clip(np.random.normal(base_val, 0.15, (64, 64, 3)), 0, 1)
            mpimg.imsave(os.path.join(d, f"{cls.lower()}_{i}.png"), arr)
`;
    const map = {
      "lab2-q1": studentPerfSynth,
      "quiz1-q1": studentPerfSynth,
      "lab2-q2": irisSynth,
      "quiz1-q2": irisSynth,
      "lab8-q1": titanicSynth,
      "lab8-q2": titanicSynth,
      "lab8-q3": titanicSynth,
      "lab81-q1": titanicSynth,
      "lab81-q2": titanicSynth,
      "quiz2-q1": loanSynth,
      "quiz2-q2": loanSynth,
      "quiz2-q3": loanSynth,
      "quiz3-q1": xraySynth,
      "quiz3-q2": xraySynth,
      "quiz3-q3": xraySynth,
      "lab10-q1": `# Synthetic Diabetes dataset (runnable offline without Kaggle!):
import numpy as np, pandas as pd
np.random.seed(42)
pd.DataFrame({
    "Pregnancies": np.random.randint(0, 10, 200),
    "Glucose": np.random.normal(120, 30, 200),
    "BloodPressure": np.random.normal(72, 12, 200),
    "BMI": np.random.normal(31, 6, 200),
    "Age": np.random.randint(21, 70, 200),
    "Outcome": np.random.randint(0, 2, 200)
}).to_csv("diabetes.csv", index=False)
`,
      "lab10-q2": `import numpy as np, pandas as pd
from sklearn.datasets import load_breast_cancer
d = load_breast_cancer()
df = pd.DataFrame(d.data, columns=d.feature_names)
df["id"] = range(len(df))
df["diagnosis"] = np.where(d.target == 0, "M", "B")
df.to_csv("data.csv", index=False)
`,
      "lab10-q3": `import numpy as np, pandas as pd
np.random.seed(42)
n = 300
df = pd.DataFrame({
    "id": range(n),
    "gender": np.random.choice(["Male", "Female"], n),
    "age": np.random.randint(20, 82, n),
    "hypertension": np.random.randint(0, 2, n),
    "bmi": np.where(np.random.rand(n) < 0.1, np.nan, np.random.normal(28, 5, n)),
    "smoking_status": np.random.choice(["never smoked", "smokes", "formerly smoked"], n),
    "stroke": np.random.choice([0, 1], n, p=[0.9, 0.1])
})
df.to_csv("healthcare-dataset-stroke-data.csv", index=False)
`,
      "lab11a-q2": `import numpy as np, pandas as pd
from sklearn.datasets import load_breast_cancer
d = load_breast_cancer()
df = pd.DataFrame(d.data, columns=d.feature_names)
df["id"] = range(len(df))
df["diagnosis"] = np.where(d.target == 0, "M", "B")
df.to_csv("data.csv", index=False)
`,
      "lab12-q1": `import numpy as np, pandas as pd
np.random.seed(42)
n = 300
pd.DataFrame({
    "class": np.random.choice(["e", "p"], n),
    "odor": np.random.choice(["n", "f", "a"], n),
    "cap_color": np.random.choice(["n", "y", "w"], n),
    "gill_size": np.random.choice(["b", "n"], n)
}).to_csv("mushrooms.csv", index=False)
`,
      "lab14-q1": `import numpy as np, pandas as pd
np.random.seed(42)
n = 250
pd.DataFrame({
    "BALANCE": np.random.uniform(50, 5000, n),
    "PURCHASES": np.random.uniform(0, 4000, n),
    "CASH_ADVANCE": np.random.uniform(0, 3000, n),
    "CREDIT_LIMIT": np.random.uniform(1000, 10000, n),
    "PAYMENTS": np.random.uniform(100, 4500, n)
}).to_csv("CC GENERAL.csv", index=False)
`,
      "lab14-q2": `import numpy as np, pandas as pd
np.random.seed(42)
n = 120
pd.DataFrame({
    "country": [f"C{i}" for i in range(n)],
    "gdpp": np.random.uniform(500, 50000, n),
    "child_mort": np.random.uniform(3, 140, n),
    "income": np.random.uniform(800, 60000, n),
    "inflation": np.random.uniform(1, 25, n),
    "life_expec": np.random.uniform(50, 83, n)
}).to_csv("Country-data.csv", index=False)
`
    };
    return map[exId] || null;
  }

  function renderCodeLabTab(container, moduleId, exercises, isLab) {
    if (!Array.isArray(exercises) || !exercises.length) {
      container.innerHTML = `
        <div class="card">
          <h3>No coding exercise in this module</h3>
          <p class="module-sub">This module has no fixed exercise. Ask the AI tutor to build a final-exam style coding task for it.</p>
          <div class="btn-row"><button class="btn primary" data-ask-ai="1">Create an exam coding task for me</button></div>
        </div>
      `;
      return;
    }
    let exIdx = Math.min(currentView.exIdx || 0, exercises.length - 1);
    const ex = exercises[exIdx];
    const draftKey = `${moduleId}:${ex.id || "main"}`;
    const initialCode = state.codeDrafts[draftKey] ?? ex.starter;
    const synth = getSyntheticHelper(ex.id);
    const paper = isLab && window.LAB_PAPERS && window.LAB_PAPERS[moduleId];
    const paperPdfFile = paper && (paper.pdfFile || "papers/AL2002_Manuals_Quizzes_Mid.pdf");
    const isFullLength = isFullLengthExercise(ex);

    container.innerHTML = `
      ${exercises.length > 1 ? `
        <div class="ex-pills">
          ${exercises.map((e, i) => `
            <button class="ex-pill ${i === exIdx ? "active" : ""}" data-ex="${i}">${esc(e.title)}</button>
          `).join("")}
        </div>
      ` : ""}
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; align-items:center; flex-wrap:wrap; gap:8px;">
            <h3 style="margin:0;">${esc(ex.title)}</h3>
            ${isFullLength ? `<span class="badge teal">Full-Length Multi-Part Question</span>` : ""}
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            ${paper && paper.pdfPage ? `<a class="btn" href="${paperPdfFile}#page=${paper.pdfPage}" data-pdf-title="${esc(paper.title)}" target="_blank" rel="noopener">Open PDF (p.${paper.pdfPage})</a>` : ""}
            <label style="font-size:12.5px; color:var(--text-muted); cursor:pointer;">
              <input type="checkbox" id="examModeToggle" /> Exam Mode (Hide Blueprint Hints)
            </label>
          </div>
        </div>
        <p style="margin:10px 0 0;">${formatInline(ex.prompt)}</p>
        ${paper ? `
          <details class="paper-details">
            <summary>View Full Question Paper Guide, Visual Trace &amp; Trap Fixes</summary>
            ${paper.questions.map((pq) => `
              <div style="margin-top:12px;">
                <strong style="display:block; margin-bottom:6px;">${esc(pq.label)}</strong>
                ${renderPaperQuestionGuide(pq, false)}
              </div>
            `).join("")}
          </details>
        ` : ""}
      </div>

      <div class="split-grid">
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong>Write Full-Length Python Code</strong>
            <div style="display:flex; gap:6px;">
              ${synth ? `<button class="btn" id="injectSynthBtn" title="Generates a mini CSV locally so your script runs without Kaggle">+ Mini CSV Data</button>` : ""}
              <button class="btn" id="resetCodeBtn">Reset</button>
            </div>
          </div>
          <textarea class="code-editor" id="codeEditor" spellcheck="false">${esc(initialCode)}</textarea>
          <div class="btn-row">
            <button class="btn primary" id="gradeCodeBtn">Check Exam Rubric</button>
            <button class="btn" id="aiReviewBtn">AI Review My Code</button>
            <button class="btn teal" id="runPythonBtn">Run Python Locally</button>
            <button class="btn" id="toggleSolBtn">Reveal Exam Solution</button>
          </div>
          <div id="aiReviewWrap"></div>
          <div id="runOutputWrap"></div>
        </div>

        <div>
          ${ex.blueprint ? `
            <div class="card" id="blueprintCard">
              <h3>Step-by-Step Coding Blueprint</h3>
              <ol class="bullets" style="padding-left:20px;">
                ${ex.blueprint.map((b) => `<li>${formatInline(b)}</li>`).join("")}
              </ol>
            </div>
          ` : ""}
          <div class="card">
            <h3>Exam Checklist Grader</h3>
            <div id="rubricResults" style="color:var(--text-muted); font-size:13px;">
              Write your full script on the left and click <strong>Check Exam Rubric</strong> to verify every required step.
            </div>
          </div>
        </div>
      </div>

      <div class="card" id="solutionCard" style="display:none;">
        <h3>Exam-Ready Reference Solution</h3>
        ${renderCodeBlock(ex.solution)}
      </div>
    `;

    attachCopyButtons(container);
    const editor = document.getElementById("codeEditor");
    enableTabInEditor(editor);
    enableRunShortcut(editor, "runPythonBtn");

    editor.addEventListener("input", () => {
      state.codeDrafts[draftKey] = editor.value;
      saveState();
    });

    container.querySelectorAll("[data-ex]").forEach((btn) => {
      btn.onclick = () => {
        currentView.exIdx = Number(btn.getAttribute("data-ex"));
        saveState();
        renderWorkspace();
      };
    });

    const examToggle = document.getElementById("examModeToggle");
    const bpCard = document.getElementById("blueprintCard");
    if (examToggle && bpCard) {
      examToggle.onchange = () => {
        bpCard.style.display = examToggle.checked ? "none" : "block";
      };
    }

    if (synth) {
      document.getElementById("injectSynthBtn").onclick = () => {
        if (!editor.value.includes("to_csv(")) {
          editor.value = synth + "\n" + editor.value;
          state.codeDrafts[draftKey] = editor.value;
          saveState();
        }
      };
    }

    document.getElementById("resetCodeBtn").onclick = () => {
      editor.value = ex.starter;
      state.codeDrafts[draftKey] = ex.starter;
      saveState();
    };

    document.getElementById("toggleSolBtn").onclick = () => {
      const sol = document.getElementById("solutionCard");
      sol.style.display = sol.style.display === "none" ? "block" : "none";
    };

    document.getElementById("aiReviewBtn").onclick = () => {
      if (!window.LLM.isConfigured()) {
        openLLMSettings();
        return;
      }
      aiReviewCode(moduleId, ex, editor.value, document.getElementById("aiReviewWrap"));
    };

    document.getElementById("gradeCodeBtn").onclick = () => {
      const code = editor.value;
      const checks = Array.isArray(ex.checks) ? ex.checks : [];
      if (!checks.length) {
        document.getElementById("rubricResults").innerHTML = `<div class="rubric-item">This exercise has no fixed regex checklist. Use <strong>AI Review My Code</strong> for open-ended grading.</div>`;
        return;
      }
      let passed = 0;
      const html = checks.map((chk) => {
        const re = new RegExp(chk.pattern, "i");
        const ok = re.test(code);
        if (ok) passed++;
        return `<div class="rubric-item ${ok ? "pass" : "fail"}">${ok ? "PASS" : "MISSING"} &mdash; ${esc(chk.label)}</div>`;
      }).join("");

      const pct = Math.round((passed / checks.length) * 100);
      document.getElementById("rubricResults").innerHTML = `
        <div style="margin-bottom:10px; font-weight:700;">Score: ${passed} / ${checks.length} (${pct}%)</div>
        ${html}
      `;
      if (passed === checks.length) {
        markDone(moduleId, "code");
      }
    };

    document.getElementById("runPythonBtn").onclick = async () => {
      const outWrap = document.getElementById("runOutputWrap");
      if (!runnerInfo.online) {
        outWrap.innerHTML = `
          <div class="output-box" style="border-color:var(--accent);">
Local Python Runner is not connected because this page was opened statically.
To run real Python + Matplotlib plots directly inside this editor:
1) Double-click <strong>start-app.bat</strong> inside <code>ai-lab-trainer/</code>
2) Or run in terminal: <code>python ai-lab-trainer/server.py</code>
          </div>
        `;
        return;
      }
      outWrap.innerHTML = `<div class="output-box">Running Python locally...</div>`;
      try {
        const missing = missingPackagesFor(editor.value);
        const res = await fetch("/api/run", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: editor.value })
        });
        const data = await res.json();
        lastRunError = data.stderr || "";
        let outHtml = packageHintHtml(missing);
        if (data.stdout) outHtml += `<div class="output-box">${esc(data.stdout)}</div>`;
        if (data.stderr) outHtml += `<div class="output-box" style="border-color:var(--red); color:#fca5a5;">${esc(data.stderr)}</div>`;
        if (!data.stdout && !data.stderr) outHtml += `<div class="output-box">(Finished with exit code ${data.exitCode}, no printed output.)</div>`;
        if (data.images && data.images.length) {
          outHtml += `<div class="plot-gallery">${data.images.map((b64) => `<img src="data:image/png;base64,${b64}" alt="Matplotlib Output" />`).join("")}</div>`;
        }
        if (data.stderr) {
          outHtml += `<div class="btn-row"><button class="btn" id="explainErrBtn">Explain this error with AI</button></div>`;
        }
        outWrap.innerHTML = outHtml;
        const errBtn = document.getElementById("explainErrBtn");
        if (errBtn) {
          errBtn.onclick = () =>
            openTutorWithPrompt(
              "My Python code failed. Explain the error in simple terms, show the exact fix, and give me the corrected complete script.\n\nError:\n```\n" +
                lastRunError.slice(0, 1200) +
                "\n```\n\nMy code:\n```python\n" +
                editor.value.slice(0, 4000) +
                "\n```"
            );
        }
      } catch (err) {
        outWrap.innerHTML = `<div class="output-box" style="border-color:var(--red);">Runner error: ${esc(err.message)}</div>`;
      }
    };
  }

  /* ==================== INTERACTIVE PLAYGROUNDS ==================== */
  function mountPlayground(kind, mount) {
    if (kind === "perceptron") {
      mount.innerHTML = `
        <div class="playground-box">
          <h3 style="margin-top:0;">Interactive Playground: Single Perceptron Decision Boundary (z = w1*x1 + w2*x2 + b)</h3>
          <p class="module-sub" style="margin-bottom:10px;">Adjust weights &amp; bias to separate Green (1) vs Red (0). Try AND, OR, then see why XOR is impossible with 1 straight line!</p>
          <div class="pg-controls">
            <label>Gate:
              <select id="pgGate">
                <option value="AND">AND Gate</option>
                <option value="OR">OR Gate</option>
                <option value="XOR">XOR Gate (Not Linearly Separable!)</option>
              </select>
            </label>
            <label>w1: <input type="range" id="pgW1" min="-3" max="3" step="0.2" value="1" /><span id="pgW1v">1.0</span></label>
            <label>w2: <input type="range" id="pgW2" min="-3" max="3" step="0.2" value="1" /><span id="pgW2v">1.0</span></label>
            <label>b: <input type="range" id="pgB" min="-3" max="3" step="0.2" value="-1.4" /><span id="pgBv">-1.4</span></label>
          </div>
          <canvas id="pgCanvas" class="pg-canvas" width="520" height="270"></canvas>
          <div id="pgAccuracy" style="margin-top:8px; font-weight:700; font-size:13px;"></div>
        </div>
      `;
      const draw = () => {
        const gate = document.getElementById("pgGate").value;
        const w1 = parseFloat(document.getElementById("pgW1").value);
        const w2 = parseFloat(document.getElementById("pgW2").value);
        const b = parseFloat(document.getElementById("pgB").value);
        document.getElementById("pgW1v").textContent = w1.toFixed(1);
        document.getElementById("pgW2v").textContent = w2.toFixed(1);
        document.getElementById("pgBv").textContent = b.toFixed(1);

        const pts = gate === "AND"
          ? [[0,0,0],[0,1,0],[1,0,0],[1,1,1]]
          : gate === "OR"
          ? [[0,0,0],[0,1,1],[1,0,1],[1,1,1]]
          : [[0,0,0],[0,1,1],[1,0,1],[1,1,0]];

        const canvas = document.getElementById("pgCanvas");
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const mapX = (x) => 90 + x * 240;
        const mapY = (y) => 220 - y * 160;

        // Grid axes
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(60, 220); ctx.lineTo(420, 220);
        ctx.moveTo(90, 30); ctx.lineTo(90, 250);
        ctx.stroke();

        // Decision boundary w1*x + w2*y + b = 0
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        if (Math.abs(w2) > 0.05) {
          const yA = (-w1 * (-0.3) - b) / w2;
          const yB = (-w1 * 1.4 - b) / w2;
          ctx.moveTo(mapX(-0.3), mapY(yA));
          ctx.lineTo(mapX(1.4), mapY(yB));
        } else if (Math.abs(w1) > 0.05) {
          const xLine = -b / w1;
          ctx.moveTo(mapX(xLine), 20);
          ctx.lineTo(mapX(xLine), 250);
        }
        ctx.stroke();

        let correct = 0;
        pts.forEach(([x1, x2, y]) => {
          const pred = (w1 * x1 + w2 * x2 + b) > 0 ? 1 : 0;
          if (pred === y) correct++;
          ctx.fillStyle = y === 1 ? "#22c55e" : "#ef4444";
          ctx.beginPath();
          ctx.arc(mapX(x1), mapY(x2), 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = pred === y ? "#ffffff" : "#f59e0b";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "12px monospace";
          ctx.fillText(`(${x1},${x2})=${y}`, mapX(x1) + 15, mapY(x2) + 4);
        });

        document.getElementById("pgAccuracy").textContent =
          `${gate} Accuracy: ${correct}/4 (${(correct * 25)}%)` +
          (gate === "XOR" ? " — Notice NO single line can ever get 4/4 on XOR! You need a hidden layer." : "");
      };
      ["pgGate", "pgW1", "pgW2", "pgB"].forEach((id) => (document.getElementById(id).oninput = draw));
      draw();
    } else if (kind === "curves") {
      mount.innerHTML = `
        <div class="playground-box">
          <h3 style="margin-top:0;">Interactive Diagnosis: Learning Curves Simulator</h3>
          <div class="pg-controls">
            <button class="btn" data-curve="under">Underfitting</button>
            <button class="btn" data-curve="good">Good Fit</button>
            <button class="btn" data-curve="over">Overfitting</button>
            <button class="btn teal" data-curve="early">Overfitting + EarlyStopping (patience=3)</button>
          </div>
          <canvas id="curveCanvas" class="pg-canvas" width="580" height="230"></canvas>
          <div id="curveNote" style="margin-top:8px; font-size:13px;"></div>
        </div>
      `;
      const presets = {
        under: {
          tr: [0.92, 0.88, 0.85, 0.83, 0.82, 0.81, 0.80, 0.80],
          va: [0.95, 0.91, 0.89, 0.87, 0.86, 0.86, 0.85, 0.85],
          note: "<strong>Underfitting:</strong> Both training loss and validation loss stay HIGH. Model is too simple — add neurons/layers or train longer."
        },
        good: {
          tr: [0.85, 0.62, 0.44, 0.31, 0.24, 0.20, 0.18, 0.17],
          va: [0.88, 0.65, 0.48, 0.35, 0.28, 0.24, 0.23, 0.22],
          note: "<strong>Good Fit:</strong> Both training and validation loss decrease smoothly and stay close together."
        },
        over: {
          tr: [0.85, 0.55, 0.35, 0.20, 0.11, 0.06, 0.03, 0.01],
          va: [0.86, 0.58, 0.42, 0.38, 0.44, 0.53, 0.64, 0.76],
          note: "<strong>Overfitting:</strong> Training loss approaches 0 while validation loss bends UP after epoch 4! Fix with Dropout + EarlyStopping."
        },
        early: {
          tr: [0.85, 0.55, 0.35, 0.20, 0.11, 0.06, 0.03],
          va: [0.86, 0.58, 0.42, 0.38, 0.44, 0.53, 0.64],
          stopAt: 6, bestAt: 3,
          note: "<strong>EarlyStopping (patience=3):</strong> Best val_loss was at Epoch 4 (0.38). After 3 worse epochs, training STOPS at Epoch 7 and restores Epoch 4 weights!"
        }
      };
      const drawCurve = (key) => {
        const p = presets[key];
        const c = document.getElementById("curveCanvas");
        const ctx = c.getContext("2d");
        ctx.clearRect(0, 0, c.width, c.height);
        const mapX = (i) => 55 + i * 68;
        const mapY = (v) => 200 - v * 170;

        ctx.strokeStyle = "#334155";
        ctx.beginPath(); ctx.moveTo(50, 200); ctx.lineTo(560, 200); ctx.moveTo(50, 20); ctx.lineTo(50, 200); ctx.stroke();

        const plotLine = (arr, color) => {
          ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath();
          arr.forEach((v, i) => (i === 0 ? ctx.moveTo(mapX(i), mapY(v)) : ctx.lineTo(mapX(i), mapY(v))));
          ctx.stroke();
        };
        plotLine(p.tr, "#60a5fa");
        plotLine(p.va, "#f59e0b");

        if (p.bestAt !== undefined) {
          ctx.strokeStyle = "#22c55e"; ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.moveTo(mapX(p.bestAt), 20); ctx.lineTo(mapX(p.bestAt), 200); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = "#22c55e"; ctx.fillText("Best Weights", mapX(p.bestAt) - 30, 16);
        }

        ctx.fillStyle = "#60a5fa"; ctx.fillText("— Train Loss", 430, 25);
        ctx.fillStyle = "#f59e0b"; ctx.fillText("— Val Loss", 430, 42);
        document.getElementById("curveNote").innerHTML = p.note;
      };
      mount.querySelectorAll("[data-curve]").forEach((b) => (b.onclick = () => drawCurve(b.getAttribute("data-curve"))));
      drawCurve("over");
    } else if (kind === "cnn-calc") {
      mount.innerHTML = `
        <div class="playground-box">
          <h3 style="margin-top:0;">Interactive Exam Tool: PyTorch CNN Flatten Size Calculator</h3>
          <p class="module-sub" style="margin-bottom:10px;">Never fail <code class="inline">nn.Linear(C * H * W, ...)</code> on the final exam! Test 28x28 (MNIST), 128x128 (Plant/Brain), or 150x150 (Garbage).</p>
          <div class="pg-controls">
            <label>Image Size (H=W): <input type="number" id="cnnSize" value="128" min="16" max="512" style="width:80px;" /></label>
            <label>Input Channels: <select id="cnnCh"><option value="1">1 (Grayscale)</option><option value="3" selected>3 (RGB)</option></select></label>
            <label>Conv+Pool Blocks: <select id="cnnBlocks"><option value="2" selected>2 Blocks (32 -> 64)</option><option value="3">3 Blocks (16 -> 32 -> 64)</option></select></label>
            <label>Kernel: <input type="number" id="cnnK" value="3" min="1" max="7" style="width:65px;" /></label>
          </div>
          <div id="cnnTrace" class="output-box" style="margin-top:0;"></div>
        </div>
      `;
      const calc = () => {
        let s = parseInt(document.getElementById("cnnSize").value || "128", 10);
        let ch = parseInt(document.getElementById("cnnCh").value, 10);
        const blocks = parseInt(document.getElementById("cnnBlocks").value, 10);
        const k = parseInt(document.getElementById("cnnK").value || "3", 10);
        const filters = blocks === 2 ? [32, 64] : [16, 32, 64];
        let lines = [`Input Tensor: (batch, ${ch}, ${s}, ${s})`];
        filters.forEach((f, idx) => {
          const afterConv = (s - k) + 1;
          const afterPool = Math.floor(afterConv / 2);
          lines.push(`Block ${idx + 1}: Conv2d(${ch}, ${f}, kernel_size=${k}) -> (${f}, ${afterConv}, ${afterConv})  |  MaxPool2d(2, 2) -> (${f}, ${afterPool}, ${afterPool})`);
          ch = f;
          s = afterPool;
        });
        lines.push(`\nFlatten Output: ${ch} * ${s} * ${s} = ${ch * s * s}`);
        lines.push(`Exam Code Line: nn.Linear(${ch} * ${s} * ${s}, 128)`);
        document.getElementById("cnnTrace").textContent = lines.join("\n");
      };
      ["cnnSize", "cnnCh", "cnnBlocks", "cnnK"].forEach((id) => (document.getElementById(id).oninput = calc));
      calc();
    } else if (kind === "kmeans") {
      mount.innerHTML = `
        <div class="playground-box">
          <h3 style="margin-top:0;">Interactive Visualizer: K-Means From Scratch Step-by-Step</h3>
          <div class="pg-controls">
            <button class="btn" id="kmReset">1. Reset Random Centroids</button>
            <button class="btn primary" id="kmAssign">2. Assign Nearest Centroid</button>
            <button class="btn teal" id="kmUpdate">3. Move Centroids to Mean</button>
          </div>
          <canvas id="kmCanvas" class="pg-canvas" width="540" height="260"></canvas>
          <div id="kmStatus" style="margin-top:8px; font-size:13px;"></div>
        </div>
      `;
      const colors = ["#60a5fa", "#f59e0b", "#2dd4bf"];
      const pts = [
        [80, 60],[110, 75],[95, 100],[130, 80],[70, 90],
        [380, 70],[410, 95],[430, 60],[395, 110],[440, 85],
        [230, 190],[260, 215],[245, 230],[280, 200],[215, 210]
      ];
      let centroids = [[190, 60], [290, 120], [180, 170]];
      let labels = pts.map(() => -1);

      const drawKm = (msg) => {
        const c = document.getElementById("kmCanvas");
        const ctx = c.getContext("2d");
        ctx.clearRect(0, 0, c.width, c.height);
        pts.forEach((p, i) => {
          ctx.fillStyle = labels[i] === -1 ? "#94a3b8" : colors[labels[i]];
          ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, Math.PI * 2); ctx.fill();
        });
        centroids.forEach((cen, j) => {
          ctx.strokeStyle = colors[j]; ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cen[0] - 9, cen[1] - 9); ctx.lineTo(cen[0] + 9, cen[1] + 9);
          ctx.moveTo(cen[0] + 9, cen[1] - 9); ctx.lineTo(cen[0] - 9, cen[1] + 9);
          ctx.stroke();
        });
        document.getElementById("kmStatus").textContent = msg;
      };
      document.getElementById("kmReset").onclick = () => {
        centroids = [
          [100 + Math.random() * 320, 40 + Math.random() * 180],
          [100 + Math.random() * 320, 40 + Math.random() * 180],
          [100 + Math.random() * 320, 40 + Math.random() * 180]
        ];
        labels = pts.map(() => -1);
        drawKm("Initialized 3 random centroids (X). Now click Step 2: Assign Nearest Centroid.");
      };
      document.getElementById("kmAssign").onclick = () => {
        labels = pts.map((p) => {
          let best = 0, bestD = Infinity;
          centroids.forEach((cen, j) => {
            const d = Math.hypot(p[0] - cen[0], p[1] - cen[1]);
            if (d < bestD) { bestD = d; best = j; }
          });
          return best;
        });
        drawKm("Assigned every point to its nearest centroid using Euclidean distance. Now click Step 3: Move Centroids.");
      };
      document.getElementById("kmUpdate").onclick = () => {
        centroids = centroids.map((old, j) => {
          const members = pts.filter((_, i) => labels[i] === j);
          if (!members.length) return old;
          return [
            members.reduce((s, p) => s + p[0], 0) / members.length,
            members.reduce((s, p) => s + p[1], 0) / members.length
          ];
        });
        drawKm("Moved each centroid (X) to the mean of its assigned points! Repeat Steps 2 -> 3 until converged.");
      };
      drawKm("Click Step 2 (Assign) then Step 3 (Move Centroids) to watch K-Means From Scratch converge!");
    }
  }

  /* ==================== PASTE ANY LAB / EL10 PARSER ==================== */
  function analyzePastedLab(rawText, customTitle) {
    const lower = rawText.toLowerCase();
    const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

    let title = (customTitle || "").trim();
    if (!title) {
      const labLine = lines.find((l) => /lab\s*(manual)?\s*\d+|el\s*\d+/i.test(l));
      title = labLine ? labLine.slice(0, 60) : (lines[0] || "Pasted Lab").slice(0, 60);
    }

    const detected = window.LAB_PARSER_PATTERNS.filter((p) =>
      p.keywords.some((kw) => lower.includes(kw))
    );
    if (!detected.length) {
      detected.push(window.LAB_PARSER_PATTERNS[0]);
    }

    const bridgeIds = Array.from(new Set(detected.flatMap((d) => d.bridge)));
    const objectives = lines.filter((l) =>
      /understand|implement|apply|develop|build|evaluate|explain|perform|train/i.test(l) && l.length < 150
    ).slice(0, 6);

    const tasks = lines.filter((l) =>
      /^(q\d+|question\s*\d+|task\s*\d+|\d+\.)/i.test(l) ||
      /download|load|split|standardize|train|evaluate|plot|compare|handle missing/i.test(l)
    ).slice(0, 12);

    const codeLines = lines.filter((l) =>
      /^(import |from |def |class |model|X_|y_|plt\.|df|scaler|for |with )/.test(l)
    ).slice(0, 35);

    const combinedImports = Array.from(new Set(detected.map((d) => d.imports))).join("\n");
    const starter = `${combinedImports}\n\n# Step-by-Step Exam Skeleton for: ${title}\n# 1. Load & inspect data (df = pd.read_csv(...))\n# 2. Clean missing values & encode categoricals\n# 3. Split train/test & scale (fit_transform train, transform test)\n\n${detected.map((d) => "# --- " + d.name + " ---\n" + d.snippet).join("\n\n")}\n`;

    return {
      id: "custom-" + Date.now(),
      title,
      rawText,
      detectedNames: detected.map((d) => d.name),
      relatedLabs: detected.map((d) => d.relatedLab).filter(Boolean),
      bridgeIds,
      objectives,
      tasks: tasks.length ? tasks : ["1. Load dataset & inspect head/info/missing values", "2. Preprocess & split 80/20", "3. Train required model", "4. Evaluate & plot results"],
      codeSnippet: codeLines.join("\n"),
      starter
    };
  }

  /* ==================== AI COURSE GENERATOR ==================== */
  function safeStr(v, fallback) {
    if (typeof v === "string" && v.trim()) return v.trim();
    if (typeof v === "number" || typeof v === "boolean") return String(v);
    return fallback || "";
  }

  function normalizeGeneratedCourse(obj, fallbackTitle) {
    const data = obj && typeof obj === "object" ? obj : {};
    const title = safeStr(data.title, fallbackTitle || "AI-Generated Lab");
    const subtitle = safeStr(data.subtitle, "Generated from your lab text. Every section is editable, and the code runs locally.");

    const concepts = (Array.isArray(data.concepts) ? data.concepts : [])
      .slice(0, 12)
      .map((c, i) => ({
        heading: safeStr(c && c.heading, "Concept " + (i + 1)),
        bullets: Array.isArray(c && c.bullets) ? c.bullets.map((b) => String(b)).filter(Boolean) : [],
        code: c && typeof c.code === "string" && c.code.trim() ? c.code : ""
      }))
      .filter((c) => c.bullets.length || c.code);

    if (!concepts.length) {
      concepts.push({
        heading: "What this lab is really asking",
        bullets: [
          "Read the question once and underline the verbs: load, preprocess, train, evaluate, plot.",
          "Write the six-step skeleton first, then fill in the model-specific lines.",
          "Keep every import at the top so the script runs in one go."
        ],
        code: "# Write the six-step skeleton here before adding details\n"
      });
    }

    const quiz = (Array.isArray(data.quiz) ? data.quiz : [])
      .map((q, i) => {
        const options = (Array.isArray(q && q.options) ? q.options : []).map(String).filter(Boolean);
        let answer = Number(q && q.answer);
        if (!Number.isFinite(answer) || answer < 0 || answer >= options.length) answer = 0;
        return {
          q: safeStr(q && q.q, "Question " + (i + 1)),
          options: options.length >= 2 ? options : ["True", "False"],
          answer,
          explain: safeStr(q && q.explain, "")
        };
      })
      .filter((q) => q.options.length >= 2)
      .slice(0, 12);

    let drill = null;
    const d = data.drill;
    if (d && typeof d === "object") {
      const template = safeStr(d.template, "");
      let blanks = (Array.isArray(d.blanks) ? d.blanks : []).map((b) => ({
        accept: Array.isArray(b && b.accept)
          ? b.accept.map(String).filter(Boolean)
          : [strOrEmpty(b && (b.answer || b.value))].filter(Boolean),
        hint: safeStr(b && b.hint, "")
      }));
      const count = (template.match(/___/g) || []).length;
      if (count > 0) {
        while (blanks.length < count) blanks.push({ accept: [], hint: "" });
        blanks = blanks.slice(0, count);
        drill = {
          title: safeStr(d.title, "Fill-in-the-Blank Drill"),
          prompt: safeStr(d.prompt, "Fill each blank with the exact keyword."),
          template,
          blanks
        };
      }
    }

    const exercises = (Array.isArray(data.exercises) ? data.exercises : [])
      .map((ex, i) => {
        const checks = (Array.isArray(ex && ex.checks) ? ex.checks : [])
          .map((chk, ci) => {
            let pattern = safeStr(chk && chk.pattern, "");
            try {
              new RegExp(pattern, "i");
            } catch (e) {
              pattern = "";
            }
            return pattern ? { pattern, label: safeStr(chk && chk.label, "Requirement " + (ci + 1)) } : null;
          })
          .filter(Boolean);
        return {
          id: "gen-ex-" + (i + 1),
          title: safeStr(ex && ex.title, "AI Exercise " + (i + 1)),
          prompt: safeStr(ex && ex.prompt, "Write the complete Python script for this task."),
          blueprint: Array.isArray(ex && ex.blueprint) ? ex.blueprint.map(String).filter(Boolean) : [],
          starter: typeof (ex && ex.starter) === "string" && ex.starter.trim() ? ex.starter : "# Write your complete Python script here\n",
          solution: typeof (ex && ex.solution) === "string" ? ex.solution : "",
          checks
        };
      })
      .slice(0, 8);

    const validBridge = new Set((window.BRIDGE_LESSONS || []).map((b) => b.id));
    const prerequisites = (Array.isArray(data.prerequisites) ? data.prerequisites : []).filter((id) => validBridge.has(id));

    return {
      id: "gen-" + Date.now(),
      generated: true,
      badge: "AI-Generated Module",
      title,
      subtitle,
      sourceFile: null,
      prerequisites,
      concepts,
      quiz,
      drill,
      exercises
    };
  }

  function strOrEmpty(v) {
    return typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "";
  }

  async function generateCourse(sourceText, title) {
    const topic = (title || "").trim();
    const src = (sourceText || "").trim();
    const compact = window.LLM.isFreeTier();
    const prompt = [
      "Build a COMPLETE study module for a FAST-NU AL-2002 Artificial Intelligence Lab student.",
      "Student profile: knows only basic Python (int, float, str, list, tuple, dict, loops, functions). Does NOT know classes, NumPy, Pandas, Matplotlib, TensorFlow, or PyTorch. Has C++ DSA with raw arrays and simple pointers only (NO std::string, NO STL, NO vector).",
      "",
      topic ? "Lab / topic title: " + topic : "",
      "Source material to teach (may be messy pasted text, an old exam question, or empty):",
      "-----",
      src.slice(0, compact ? 5000 : 12000) || "(no source text; infer a sensible lab from the title)",
      "-----",
      "",
      "Return ONE JSON object with EXACTLY this shape:",
      "{",
      '  "title": "short module title",',
      '  "subtitle": "one sentence describing what the student will be able to do",',
      '  "prerequisites": ["bridge-1"],',
      '  "concepts": [{"heading": "...", "bullets": ["..."], "code": "optional runnable python"}],',
      '  "quiz": [{"q": "...", "options": ["...","...","...","..."], "answer": 0, "explain": "..."}],',
      '  "drill": {"title": "...", "prompt": "...", "template": "text with ___ placeholders", "blanks": [{"accept": ["exact answer"], "hint": "..."}]},',
      '  "exercises": [{"title": "...", "prompt": "...", "blueprint": ["step 1", "step 2"], "starter": "python skeleton", "solution": "complete runnable python", "checks": [{"pattern": "simple JS regex", "label": "what it checks"}]}]',
      "}",
      "",
      "RULES:",
      compact
        ? "- Keep the whole answer compact enough for a short reply: exactly 3 concepts, exactly 3 quiz questions, one short drill, and 1 exercise."
        : "- Write 5 to 7 concepts that start from absolute basics and build up to the exam-level idea.",
      compact
        ? "- Use at most 12 lines of Python per code block and keep bullet points to one short sentence."
        : "- Include runnable Python code where useful, with every import listed.",
      compact
        ? "- Quiz: 3 questions, 4 options each, answer is the 0-based index."
        : "- Write exactly 5 quiz questions with 4 options each. answer is the 0-based index of the correct option.",
      "- The drill template must contain ___ placeholders, and blanks must have exactly one entry per placeholder. accept lists exact acceptable answers.",
      compact
        ? "- Write 1 exercise with a complete but short runnable solution (max 20 lines)."
        : "- Write 2 exercises: one guided practice and one full final-exam style task. Each needs a complete runnable solution.",
      "- checks patterns are JavaScript regex strings. Keep them simple and robust (for example \"train_test_split\" or \"fit\\\\(\").",
      "- If the source is not AI/ML, still teach it as an exam coding task in Python.",
      "- Output VALID JSON only. No markdown fences, no commentary."
    ]
      .filter((line) => line !== "")
      .join("\n");

    let data;
    try {
      data = await window.LLM.json(prompt, { temperature: 0.3, maxTokens: compact ? undefined : 5000, task: "course" });
    } catch (e) {
      if (!compact) throw e;
      throw new Error(
        "The free AI could not finish a full course (short answer limit). Add your own API key in AI Settings for unlimited course generation. Details: " +
          e.message
      );
    }
    return normalizeGeneratedCourse(data, topic || "AI-Generated Lab");
  }

  function renderPasteLabView() {
    const ws = document.getElementById("workspace");
    ws.innerHTML = `
      <div class="module-header">
        <div class="badge-row"><span class="badge">Universal Lab &amp; Question Analyzer</span><span class="badge teal">Supports EL10, Labs 1–14, Past Papers &amp; .docx</span></div>
        <h1 class="module-title">Paste Any Lab Manual or Exam Question</h1>
        <p class="module-sub">Paste text from ANY lab (e.g. EL10, old labs, or an exam question) or upload a <code class="inline">.docx / .txt</code> file. It automatically maps prerequisites, breaks down every coding step, and generates a runnable full-code practice template.</p>
      </div>

      <div class="card">
        <h3>1. Input Your Lab Text or Upload File</h3>
        <div class="pg-controls">
          <label>Custom Title (optional): <input type="text" id="pasteTitle" placeholder="e.g., EL10 - Perceptron Lab" style="width:240px; background:var(--bg-elevated); color:var(--text); border:1px solid var(--border); border-radius:7px; padding:6px 10px;" /></label>
          <label>Upload .docx / .txt: <input type="file" id="docxUpload" accept=".txt,.md,.docx" /></label>
        </div>
        <textarea class="paste-textarea" id="pasteInput" placeholder="Paste your lab manual, EL10 instructions, or past exam question here..."></textarea>
        <div class="btn-row">
          <button class="btn primary" id="analyzeLabBtn">Analyze &amp; Build Study Guide</button>
          <button class="btn" id="loadSamplePasteBtn">Load Sample Exam Question</button>
        </div>
      </div>

      <div class="card ai-generate-box">
        <h3>2. Or Let AI Build the Entire Course</h3>
        <p class="module-sub" style="margin-bottom:10px;">Paste the lab above (or just type a topic), then generate concepts, a quiz, a drill, and two full exam-style coding exercises. The result is saved under <strong>Custom Labs</strong>.</p>
        <div class="pg-controls">
          <label>Topic / lab name: <input type="text" id="aiCourseTopic" placeholder="e.g., Lab 15 - Decision Trees" /></label>
        </div>
        <div class="btn-row">
          <button class="btn teal" id="aiGenCourseBtn">Generate Full Course with AI</button>
        </div>
        <div id="aiGenStatus" class="llm-hint">If no AI provider is configured yet, this button opens the settings dialog.</div>
      </div>
      <div id="parsedOutput"></div>
    `;

    document.getElementById("aiGenCourseBtn").onclick = async () => {
      if (!window.LLM.isConfigured()) {
        openLLMSettings();
        return;
      }
      const src = document.getElementById("pasteInput").value.trim();
      const topic = document.getElementById("aiCourseTopic").value.trim() || document.getElementById("pasteTitle").value.trim();
      if (!src && !topic) {
        alert("Paste some lab text or type a topic first.");
        return;
      }
      const btn = document.getElementById("aiGenCourseBtn");
      const status = document.getElementById("aiGenStatus");
      btn.disabled = true;
      const oldLabel = btn.textContent;
      btn.textContent = "Generating... (20-60s)";
      status.textContent = "The model is writing concepts, quiz, drill, and exam code. Keep this tab open.";
      try {
        const course = await generateCourse(src, topic);
        state.customLabs.unshift(course);
        checkAchievements(false);
        saveState();
        renderNav();
        currentView = { type: "custom", id: course.id, tab: "learn", exIdx: 0 };
        saveState();
        renderAll();
      } catch (e) {
        status.innerHTML = `<span style="color:var(--red);">Generation failed: ${esc(e.message)}</span>`;
        btn.disabled = false;
        btn.textContent = oldLabel;
      }
    };

    document.getElementById("loadSamplePasteBtn").onclick = () => {
      document.getElementById("pasteTitle").value = "Sample Past Final: Churn Ensemble + ANN";
      document.getElementById("pasteInput").value =
`Q1. Load customer_churn.csv using Pandas. Drop CustomerID, handle missing TotalCharges, encode categorical features, and split 80/20 with stratification. Standardize features using StandardScaler.
Build an ANN with 2 hidden layers (32 ReLU, 16 ReLU) and Dropout(0.3) with EarlyStopping(patience=5). Plot training vs validation loss and print confusion matrix and classification report.
Also compare with a Soft VotingClassifier combining LogisticRegression, RandomForestClassifier, and SVC(probability=True).`;
    };

    document.getElementById("docxUpload").onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      document.getElementById("pasteTitle").value = file.name.replace(/\.[^.]+$/, "");
      if (file.name.endsWith(".docx")) {
        if (!runnerInfo.online) {
          alert("To parse .docx files automatically, start the app via start-app.bat (server.py). Or open the .docx in Word and copy-paste the text here!");
          return;
        }
        const reader = new FileReader();
        reader.onload = async () => {
          const b64 = reader.result.split(",")[1];
          const res = await fetch("/api/extract-docx", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ data: b64 })
          });
          const data = await res.json();
          if (data.ok) document.getElementById("pasteInput").value = data.text;
          else alert("Could not parse .docx: " + data.error);
        };
        reader.readAsDataURL(file);
      } else {
        document.getElementById("pasteInput").value = await file.text();
      }
    };

    document.getElementById("analyzeLabBtn").onclick = () => {
      const text = document.getElementById("pasteInput").value.trim();
      if (!text) return alert("Please paste some lab text or question first.");
      const parsed = analyzePastedLab(text, document.getElementById("pasteTitle").value);
      state.customLabs.unshift(parsed);
      saveState();
      renderNav();
      currentView = { type: "custom", id: parsed.id, tab: "learn", exIdx: 0 };
      saveState();
      renderAll();
    };
  }

  function renderCustomLab(mod) {
    const ws = document.getElementById("workspace");
    const bridgeChips = mod.bridgeIds.map((id) => {
      const b = window.BRIDGE_LESSONS.find((x) => x.id === id);
      return b ? `<span class="badge prereq" data-jump-bridge="${id}">Review First: ${esc(b.title.split("(")[0])}</span>` : "";
    }).join("");

    const relatedBtns = mod.relatedLabs.map((lid) => {
      const l = window.LAB_MODULES.find((x) => x.id === lid);
      return l ? `<button class="btn" data-jump-lab="${lid}">Open Full Module: ${esc(l.badge.split("•")[0])}</button>` : "";
    }).join("");

    ws.innerHTML = `
      <div class="module-header">
        <div class="badge-row">
          <span class="badge">Saved Pasted Lab</span>
          ${mod.detectedNames.map((n) => `<span class="badge teal">${esc(n)}</span>`).join("")}
          ${bridgeChips}
        </div>
        <h1 class="module-title">${esc(mod.title)}</h1>
        <div class="btn-row" style="margin-top:10px;">
          ${relatedBtns}
          <button class="btn" id="deleteCustomBtn" style="color:var(--red);">Delete Saved Lab</button>
        </div>
      </div>

      <div class="split-grid">
        <div>
          <div class="card">
            <h3>Detected Tasks &amp; Coding Plan</h3>
            <ol class="bullets">${mod.tasks.map((t) => `<li>${formatInline(t)}</li>`).join("")}</ol>
          </div>
          ${mod.objectives.length ? `
            <div class="card">
              <h3>Key Objectives Extracted</h3>
              <ul class="bullets">${mod.objectives.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
            </div>
          ` : ""}
          ${mod.codeSnippet ? `<div class="card"><h3>Code Lines Found in Your Paste</h3>${renderCodeBlock(mod.codeSnippet)}</div>` : ""}
        </div>

        <div class="card">
          <h3>Practice Full Code Here</h3>
          <textarea class="code-editor" id="customEditor" spellcheck="false">${esc(state.codeDrafts[mod.id] ?? mod.starter)}</textarea>
          <div class="btn-row">
            <button class="btn teal" id="runCustomPyBtn">Run Python Locally</button>
            <button class="btn" id="resetCustomCodeBtn">Reset Starter</button>
          </div>
          <div id="customRunOut"></div>
        </div>
      </div>
    `;

    attachCopyButtons(ws);
    const ed = document.getElementById("customEditor");
    enableTabInEditor(ed);
    enableRunShortcut(ed, "runCustomPyBtn");
    ed.addEventListener("input", () => {
      state.codeDrafts[mod.id] = ed.value;
      saveState();
    });

    ws.querySelectorAll("[data-jump-bridge]").forEach((el) => {
      el.onclick = () => {
        currentView = { type: "bridge", id: el.getAttribute("data-jump-bridge"), tab: "learn", exIdx: 0 };
        saveState();
        renderAll();
      };
    });
    ws.querySelectorAll("[data-jump-lab]").forEach((el) => {
      el.onclick = () => {
        currentView = { type: "lab", id: el.getAttribute("data-jump-lab"), tab: "learn", exIdx: 0 };
        saveState();
        renderAll();
      };
    });
    document.getElementById("resetCustomCodeBtn").onclick = () => {
      ed.value = mod.starter;
      state.codeDrafts[mod.id] = mod.starter;
      saveState();
    };
    document.getElementById("deleteCustomBtn").onclick = () => {
      state.customLabs = state.customLabs.filter((c) => c.id !== mod.id);
      currentView = { type: "paste-lab" };
      saveState();
      renderAll();
    };
    document.getElementById("runCustomPyBtn").onclick = async () => {
      const outWrap = document.getElementById("customRunOut");
      if (!runnerInfo.online) {
        outWrap.innerHTML = `<div class="output-box">Launch via <strong>start-app.bat</strong> to execute Python code locally.</div>`;
        return;
      }
      outWrap.innerHTML = `<div class="output-box">Running Python...</div>`;
      const res = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: ed.value })
      });
      const data = await res.json();
      let html = packageHintHtml(missingPackagesFor(ed.value));
      if (data.stdout) html += `<div class="output-box">${esc(data.stdout)}</div>`;
      if (data.stderr) html += `<div class="output-box" style="border-color:var(--red); color:#fca5a5;">${esc(data.stderr)}</div>`;
      if (data.images?.length) html += `<div class="plot-gallery">${data.images.map((b) => `<img src="data:image/png;base64,${b}" />`).join("")}</div>`;
      outWrap.innerHTML = html || `<div class="output-box">(Finished, exit ${data.exitCode})</div>`;
    };
  }

  /* ==================== FINAL EXAM SIMULATOR ==================== */
  function isFullLengthExercise(ex) {
    if (!ex) return false;
    const text = (ex.title || "") + " " + (ex.prompt || "");
    return (Array.isArray(ex.blueprint) && ex.blueprint.length >= 5) ||
      /full-length|parts\s+[a-z]|q1[\s–-]|tasks\s+1|end-to-end|menu|25 marks|6-step/i.test(text);
  }

  function renderExamSimView() {
    const ws = document.getElementById("workspace");
    const allExercises = [];
    window.LAB_MODULES.forEach((lab) => {
      lab.exercises.forEach((ex) => {
        const group = /^lab-(10|11|12|13|14)/.test(lab.id)
          ? "later"
          : /^(mid-exam|quiz-)/.test(lab.id)
            ? "exams"
            : "early";
        allExercises.push({
          labId: lab.id,
          labBadge: lab.badge.split("•")[0].trim(),
          group,
          fullLength: isFullLengthExercise(ex),
          ex
        });
      });
    });

    const fullCount = allExercises.filter((it) => it.fullLength).length;
    const pickedIdx = Math.min(currentView.simIdx || 0, Math.max(0, allExercises.length - 1));
    const simFilter = currentView.simGroup || "all";
    const visibleItems = allExercises
      .map((it, idx) => ({ it, idx }))
      .filter(({ it }) => simFilter === "all" || (simFilter === "full" ? it.fullLength : it.group === simFilter));
    const activeVisible = visibleItems.some((v) => v.idx === pickedIdx) ? pickedIdx : (visibleItems[0] ? visibleItems[0].idx : pickedIdx);
    const item = allExercises[activeVisible];

    const fmtTime = (s) => {
      const m = String(Math.floor(s / 60)).padStart(2, "0");
      const sec = String(s % 60).padStart(2, "0");
      return `${m}:${sec}`;
    };

    ws.innerHTML = `
      <div class="module-header">
        <div class="badge-row">
          <span class="badge">Final Exam Full-Code Simulator</span>
          <span class="badge teal">${allExercises.length} Official Exam Questions · ${fullCount} Full-Length Multi-Part</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <h1 class="module-title">Timed Full-Length Coding Practice</h1>
            <p class="module-sub">Pick a full-length final or quiz problem, start the 45m or 25m timer, write the complete multi-part script from scratch, and grade every step!</p>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="timer-badge" id="examTimerText">${fmtTime(examTimer.seconds)}</span>
            <button class="btn primary" id="toggleTimerBtn">${examTimer.running ? "Pause" : "Start Timer"}</button>
            <button class="btn" id="resetTimerBtn">25m</button>
            <button class="btn" id="resetTimer45Btn">45m Final</button>
            <button class="btn teal" id="randomExBtn">Random Question</button>
          </div>
        </div>
      </div>

      <div class="goal-row" style="margin-bottom:12px;">
        <span>Filter</span>
        ${[
          ["all", `All (${allExercises.length})`],
          ["full", `Full-Length Finals (${fullCount})`],
          ["early", "Labs 1–8.1"],
          ["exams", "Mid & Quizzes 1–3"],
          ["later", "Labs 10–14"]
        ].map(([k, lbl]) => `<button class="chip ${simFilter === k ? "active" : ""}" data-sim-group="${k}">${lbl}</button>`).join("")}
      </div>

      <div class="ex-pills">
        ${visibleItems.map(({ it, idx }) => `
          <button class="ex-pill ${idx === activeVisible ? "active" : ""}" data-sim="${idx}">
            ${esc(it.labBadge)} • ${esc(it.ex.title.split(":")[0])}
          </button>
        `).join("")}
      </div>
      <div id="simMount"></div>
    `;

    ws.querySelectorAll("[data-sim-group]").forEach((b) => {
      b.onclick = () => {
        currentView.simGroup = b.getAttribute("data-sim-group");
        saveState();
        renderExamSimView();
      };
    });

    ws.querySelectorAll("[data-sim]").forEach((b) => {
      b.onclick = () => {
        currentView.simIdx = Number(b.getAttribute("data-sim"));
        saveState();
        renderExamSimView();
      };
    });

    document.getElementById("randomExBtn").onclick = () => {
      const pool = visibleItems.length ? visibleItems : allExercises.map((it, idx) => ({ it, idx }));
      currentView.simIdx = pool[Math.floor(Math.random() * pool.length)].idx;
      saveState();
      renderExamSimView();
    };

    document.getElementById("toggleTimerBtn").onclick = () => {
      if (examTimer.running) {
        clearInterval(examTimer.intervalId);
        examTimer.running = false;
      } else {
        examTimer.running = true;
        examTimer.intervalId = setInterval(() => {
          if (examTimer.seconds > 0) examTimer.seconds--;
          const el = document.getElementById("examTimerText");
          if (el) el.textContent = fmtTime(examTimer.seconds);
        }, 1000);
      }
      document.getElementById("toggleTimerBtn").textContent = examTimer.running ? "Pause" : "Start Timer";
    };

    document.getElementById("resetTimerBtn").onclick = () => {
      clearInterval(examTimer.intervalId);
      examTimer.running = false;
      examTimer.seconds = 25 * 60;
      document.getElementById("examTimerText").textContent = fmtTime(examTimer.seconds);
      document.getElementById("toggleTimerBtn").textContent = "Start Timer";
    };

    const reset45Btn = document.getElementById("resetTimer45Btn");
    if (reset45Btn) {
      reset45Btn.onclick = () => {
        clearInterval(examTimer.intervalId);
        examTimer.running = false;
        examTimer.seconds = 45 * 60;
        document.getElementById("examTimerText").textContent = fmtTime(examTimer.seconds);
        document.getElementById("toggleTimerBtn").textContent = "Start Timer";
      };
    }

    renderCodeLabTab(document.getElementById("simMount"), item.labId, [item.ex], true);
  }

  /* ==================== SURVIVAL CHEAT SHEET ==================== */
  function renderCheatsheetView() {
    const cs = window.CHEATSHEET_DATA;
    const ws = document.getElementById("workspace");
    ws.innerHTML = `
      <div class="module-header">
        <div class="badge-row"><span class="badge">Quick Reference</span><span class="badge teal">Complete AL-2002 Exam Sheet</span></div>
        <h1 class="module-title">Final Exam Survival Cheat Sheet</h1>
        <p class="module-sub">Review this 10 minutes before your exam: Labs 1–8.1 &amp; Mid Quick Reference, Universal 6-Step Skeleton, Output/Loss Matrix, and Top 5 Traps.</p>
      </div>

      ${Array.isArray(cs.classicalMatrix) ? `
      <div class="card">
        <h3>Labs 1–8.1, Search, Game Playing, GA &amp; Preprocessing Quick Reference</h3>
        <table class="data-table">
          <thead><tr><th>Topic / Lab</th><th>Core Pattern</th><th>Exam Gotcha</th></tr></thead>
          <tbody>
            ${cs.classicalMatrix.map((r) => `<tr><td><strong>${esc(r[0])}</strong></td><td><code class="inline">${esc(r[1])}</code></td><td>${esc(r[2])}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
      ` : ""}

      <div class="card">
        <h3>1. Universal 6-Step Exam Script Skeleton</h3>
        ${renderCodeBlock(cs.pipelineSkeleton)}
      </div>

      <div class="card">
        <h3>0. Setup: Install Once, Practice Forever</h3>
        <p class="module-sub" style="margin-bottom:10px;">Run these in a terminal (PowerShell) inside the project folder, then restart <code class="inline">start-app.bat</code>.</p>
        ${cs.setupSteps.map((s) => `
          <div style="margin-bottom:12px;">
            <strong>${esc(s.title)}</strong>
            <div class="code-block-wrap">
              <button class="copy-btn" data-copy-cmd="${esc(s.cmd)}">Copy</button>
              <pre class="code-block">${esc(s.cmd)}</pre>
            </div>
            ${s.note ? `<div style="font-size:12.5px; color:var(--text-muted); margin-top:4px;">${esc(s.note)}</div>` : ""}
          </div>
        `).join("")}
        <div class="btn-row">
          <button class="btn" id="recheckPkgsBtn">Re-check Installed Packages</button>
        </div>
        <div id="pkgStatus" style="margin-top:10px; font-size:13px; color:var(--text-muted);"></div>
      </div>

      <div class="card">
        <h3>2. Output Layer &amp; Loss Function Matrix (Never Mix These Up!)</h3>
        <table class="data-table">
          <thead><tr><th>Task</th><th>Output Layer</th><th>Loss Function</th><th>Convert Predictions</th></tr></thead>
          <tbody>
            ${cs.lossMatrix.map((r) => `<tr>${r.map((c) => `<td><code class="inline">${esc(c)}</code></td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3>3. Top 5 Exam Mistakes &amp; Exact Fixes</h3>
        ${cs.commonMistakes.map((m) => `
          <div style="margin-bottom:14px;">
            <strong>${esc(m.title)}</strong>
            <div class="analogy-grid" style="margin-top:6px; margin-bottom:0;">
              <div class="analogy-box trap-bad">
                <div class="analogy-label" style="color:var(--red);">Don't Write This</div>
                <pre class="code-block">${esc(m.bad)}</pre>
              </div>
              <div class="analogy-box trap-good">
                <div class="analogy-label" style="color:var(--green);">Write This Instead</div>
                <pre class="code-block">${esc(m.good)}</pre>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    attachCopyButtons(ws);

    ws.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
      btn.onclick = () => {
        navigator.clipboard?.writeText(btn.getAttribute("data-copy-cmd"));
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 1200);
      };
    });

    const statusEl = document.getElementById("pkgStatus");
    const showPkgs = () => {
      if (!runnerInfo.online) {
        statusEl.textContent = "Runner not connected (open the app via start-app.bat).";
        return;
      }
      statusEl.innerHTML = Object.entries(runnerInfo.packages)
        .map(([name, ok]) => `<span style="margin-right:10px; color:${ok ? "var(--green)" : "var(--red)"};">${ok ? "OK" : "MISSING"} · ${name}</span>`)
        .join("");
    };
    showPkgs();
    document.getElementById("recheckPkgsBtn").onclick = async () => {
      statusEl.textContent = "Checking...";
      await checkRunner();
      showPkgs();
    };
  }

  /* ==================== HOME / DAILY PLAN ==================== */
  function goView(next) {
    currentView = next;
    saveState();
    closeMobileMenu();
    renderAll();
    window.scrollTo(0, 0);
  }

  function renderHomeView() {
    const ws = document.getElementById("workspace");
    const rec = getRecommendation();
    const stats = readinessStats();
    const lvl = levelInfo(state.xp);
    const streak = effectiveStreak();
    const todayParts = state.today && state.today.date === todayStr() ? state.today.parts : 0;
    const goal = state.dailyGoal || 3;
    const daily = getDailyChallenge();
    const dailyDone = state.dailyBonusDate === todayStr();
    const unlocked = ACHIEVEMENTS.filter((a) => state.achievements[a.id]).length;
    const resume = state.resume;
    const resumeMod = resume ? findModuleById(resume.type, resume.id) : null;
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

    const continueTitle = rec.done ? "🎲 Take a random exam question" : "▶ " + rec.label + " · " + rec.mod.title.split("(")[0].trim();
    const continueSub = rec.done
      ? "You have completed every tracked step. Keep your timing sharp with a random full-code question."
      : rec.mod.subtitle || "One small step now saves a lot of panic later.";
    const nextLevel = lvl.next ? LEVELS[lvl.index + 1] : null;

    ws.innerHTML = `
      <div class="home-hero">
        <div class="home-hero-art" aria-hidden="true"></div>
        <div class="home-hero-copy">
          <div class="hero-kicker">${greeting} · AL-2002</div>
          <h1 class="home-title">Small steps. Big exam energy.</h1>
          <p class="home-sub">${esc(continueSub)}</p>
          <div class="btn-row">
            <button class="btn primary big" id="homeContinue">${continueTitle}</button>
            ${resumeMod && (!rec.mod || rec.mod.id !== resumeMod.id) ? `<button class="btn" id="homeResume">↩ Resume ${esc(resumeMod.title.split("(")[0].trim())}</button>` : ""}
          </div>
          <div class="hero-meta">
            ${nextLevel ? `${Math.max(0, lvl.next - lvl.value)} XP to <strong>${esc(nextLevel.name)}</strong>` : "Max level reached"}
            <span class="dot">·</span> 🔥 ${streak}-day streak
            <span class="dot">·</span> ${todayParts}/${goal} today
          </div>
        </div>
        <div class="home-hero-side">
          ${readinessRing(stats.pct)}
          <div class="ring-caption">${stats.done}/${stats.total} steps done</div>
        </div>
      </div>

      <div class="home-stats">
        <div class="home-stat"><span class="home-stat-ico">⭐</span><div><b>${lvl.value} XP</b><span>Lv ${lvl.index + 1} · ${esc(lvl.name)}</span></div></div>
        <div class="home-stat"><span class="home-stat-ico">🔥</span><div><b>${streak} day${streak === 1 ? "" : "s"}</b><span>best ${state.bestStreak || 0}</span></div></div>
        <div class="home-stat"><span class="home-stat-ico">🎯</span><div><b>${Math.min(todayParts, goal)}/${goal}</b><span>today's goal</span></div></div>
        <div class="home-stat"><span class="home-stat-ico">🏅</span><div><b>${unlocked}/${ACHIEVEMENTS.length}</b><span>achievements</span></div></div>
      </div>

      <div class="goal-row">
        <span>Daily goal</span>
        ${[3, 5, 7].map((n) => `<button class="chip ${goal === n ? "active" : ""}" data-goal="${n}">${n} steps</button>`).join("")}
      </div>

      ${daily ? `
        <div class="card daily-card">
          <div class="daily-head">
            <div style="min-width:0;">
              <div class="badge-row">
                <span class="badge">Daily Challenge</span>
                <span class="badge teal">${esc(daily.lab.badge.split("•")[0].trim())}</span>
              </div>
              <h3 style="margin:8px 0 4px;">${esc(daily.ex.title)}</h3>
              <p class="module-sub">${esc((daily.ex.prompt || "").slice(0, 190))}</p>
            </div>
            <div class="daily-side">
              <div class="daily-xp">+50 XP</div>
              ${dailyDone ? `<div class="daily-done">✅ Cleared today</div>` : `<button class="btn teal" id="dailyStart">Start challenge</button>`}
            </div>
          </div>
        </div>
      ` : ""}

      <div class="card" id="homeCatalogCard">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
          <h3 style="margin:0;">All Labs, Mid Exam &amp; Quizzes <span class="muted-count">${window.LAB_MODULES.length + window.BRIDGE_LESSONS.length} modules</span></h3>
        </div>
        <div class="tabs" id="homeCatalogTabs" style="margin-bottom:14px;">
          ${[
            ["all", `All (${window.LAB_MODULES.length + window.BRIDGE_LESSONS.length})`],
            ["early", `Labs 1–8.1 (${window.LAB_MODULES.filter((m) => /^lab-[1-8]/.test(m.id)).length})`],
            ["exams", `Mid & Quizzes (${window.LAB_MODULES.filter((m) => /^(mid-exam|quiz-)/.test(m.id)).length})`],
            ["later", `Labs 10–14 (${window.LAB_MODULES.filter((m) => /^lab-1[0-4]/.test(m.id)).length})`],
            ["bridge", `Bridge (${window.BRIDGE_LESSONS.length})`]
          ].map(([k, lbl]) => {
            const activeTab = currentView.homeTab || "all";
            return `<button class="tab-btn ${activeTab === k ? "active" : ""}" data-home-tab="${k}">${lbl}</button>`;
          }).join("")}
        </div>
        <div class="catalog-grid">
          ${(() => {
            const activeTab = currentView.homeTab || "all";
            const bridgeItems = window.BRIDGE_LESSONS.map((m) => ({ type: "bridge", group: "bridge", mod: m }));
            const labItems = window.LAB_MODULES.map((m) => ({
              type: "lab",
              group: /^(mid-exam|quiz-)/.test(m.id) ? "exams" : /^lab-1[0-4]/.test(m.id) ? "later" : "early",
              mod: m
            }));
            const combined = [...labItems, ...bridgeItems].filter((it) => activeTab === "all" || it.group === activeTab);
            return combined.map(({ type, mod }) => {
              const parts = countModuleParts(mod.id);
              const exCount = (mod.exercises || []).length;
              const badgeTxt = (mod.badge || (type === "bridge" ? "Bridge" : mod.id)).split("•")[0].trim();
              return `
                <div class="catalog-card">
                  <div class="catalog-top">
                    <span class="badge ${type === "lab" && /^(mid-exam|quiz-)/.test(mod.id) ? "teal" : ""}">${esc(badgeTxt)}</span>
                    <span class="nav-check ${parts === 3 ? "done" : ""}">${parts}/3</span>
                  </div>
                  <h4 class="catalog-title">${esc(mod.title)}</h4>
                  <p class="catalog-sub">${esc(mod.subtitle || "")}</p>
                  <div class="catalog-actions">
                    <button class="catalog-mini-btn" data-open-mod="${type}:${mod.id}:learn">Learn</button>
                    ${type === "lab" ? `<button class="catalog-mini-btn" data-open-mod="${type}:${mod.id}:paper">Paper</button>` : ""}
                    <button class="catalog-mini-btn" data-open-mod="${type}:${mod.id}:quiz">Quiz (${(mod.quiz || []).length})</button>
                    <button class="catalog-mini-btn" data-open-mod="${type}:${mod.id}:drill">Drill</button>
                    <button class="catalog-mini-btn" data-open-mod="${type}:${mod.id}:code">Code (${exCount})</button>
                  </div>
                </div>
              `;
            }).join("");
          })()}
        </div>
      </div>

      <div class="card">
        <h3>Achievements <span class="muted-count">${unlocked}/${ACHIEVEMENTS.length}</span></h3>
        <div class="ach-grid">
          ${ACHIEVEMENTS.map((a) => {
            const got = !!state.achievements[a.id];
            return `
              <div class="ach ${got ? "got" : ""}" title="${esc(a.desc)}">
                <span class="ach-icon">${got ? a.icon : "🔒"}</span>
                <div class="ach-copy">
                  <strong>${esc(a.title)}</strong>
                  <small>${esc(a.desc)}</small>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <h3>Jump back in</h3>
        <div class="quick-grid">
          <button class="quick-card" data-quick="basics"><span>🌱</span><strong>Start from zero</strong><small>Python bridge · 7 lessons</small></button>
          <button class="quick-card" data-quick="ai"><span>🤖</span><strong>Ask the AI tutor</strong><small>Any concept, any lab</small></button>
          <button class="quick-card" data-quick="exam"><span>⏱️</span><strong>Exam simulator</strong><small>25-minute full-code practice</small></button>
          <button class="quick-card" data-quick="cheat"><span>📋</span><strong>Cheat sheet</strong><small>10-minute revision</small></button>
        </div>
      </div>
    `;

    const startRecommendation = () => {
      if (rec.done) {
        const items = allExamItems();
        goView({ type: "exam-sim", simIdx: items.length ? Math.floor(Math.random() * items.length) : 0 });
      } else {
        goView({ type: rec.type, id: rec.mod.id, tab: rec.tab, exIdx: 0 });
      }
    };

    document.getElementById("homeContinue").onclick = startRecommendation;
    const resumeBtn = document.getElementById("homeResume");
    if (resumeBtn) {
      resumeBtn.onclick = () => {
        currentView = { type: resume.type, id: resume.id, tab: resume.tab || "learn", exIdx: resume.exIdx || 0 };
        saveState();
        renderAll();
        window.scrollTo(0, 0);
      };
    }
    const dailyBtn = document.getElementById("dailyStart");
    if (dailyBtn) {
      dailyBtn.onclick = () => {
        const items = allExamItems();
        const idx = items.findIndex((it) => it.lab.id === daily.lab.id && it.ex.id === daily.ex.id);
        goView({ type: "exam-sim", simIdx: idx >= 0 ? idx : 0 });
      };
    }
    ws.querySelectorAll("[data-goal]").forEach((b) => {
      b.onclick = () => {
        state.dailyGoal = Number(b.getAttribute("data-goal")) || 3;
        saveState();
        renderHomeView();
        refreshHud();
      };
    });
    ws.querySelectorAll("[data-home-tab]").forEach((b) => {
      b.onclick = () => {
        currentView.homeTab = b.getAttribute("data-home-tab");
        saveState();
        renderHomeView();
      };
    });
    ws.querySelectorAll("[data-open-mod]").forEach((b) => {
      b.onclick = () => {
        const [type, id, tab] = b.getAttribute("data-open-mod").split(":");
        goView({ type, id, tab: tab || "learn", exIdx: 0 });
      };
    });
    ws.querySelectorAll("[data-quick]").forEach((b) => {
      b.onclick = () => {
        const q = b.getAttribute("data-quick");
        if (q === "basics") goView({ type: "bridge", id: "bridge-1", tab: "learn", exIdx: 0 });
        else if (q === "ai") goView({ type: "tutor" });
        else if (q === "exam") goView({ type: "exam-sim", simIdx: 0 });
        else if (q === "cheat") goView({ type: "cheatsheet" });
      };
    });
  }

  /* ==================== QUICK JUMP (Ctrl/Cmd + K) ==================== */
  function buildPaletteItems() {
    const items = [];
    items.push({ icon: "🏠", label: "Home & Daily Plan", hint: "dashboard", run: () => goView({ type: "home" }) });
    if (state.resume) {
      const m = findModuleById(state.resume.type, state.resume.id);
      if (m) {
        items.push({
          icon: "↩",
          label: "Resume: " + m.title,
          hint: "continue",
          run: () => goView({ type: state.resume.type, id: state.resume.id, tab: state.resume.tab || "learn", exIdx: state.resume.exIdx || 0 })
        });
      }
    }
    (window.BRIDGE_LESSONS || []).forEach((m, i) => {
      items.push({ icon: "🌉", label: `${i + 1}. ${m.title}`, hint: "Stage 0 bridge", run: () => goView({ type: "bridge", id: m.id, tab: "learn", exIdx: 0 }) });
    });
    (window.LAB_MODULES || []).forEach((m) => {
      items.push({ icon: "🧪", label: `${m.badge.split("•")[0].trim()}: ${m.title}`, hint: "Full lab", run: () => goView({ type: "lab", id: m.id, tab: "learn", exIdx: 0 }) });
    });
    items.push({ icon: "🤖", label: "AI Tutor", hint: "ask anything", run: () => goView({ type: "tutor" }) });
    items.push({ icon: "🪄", label: "Generate a course from any lab", hint: "paste-lab tool", run: () => goView({ type: "paste-lab" }) });
    items.push({ icon: "⏱️", label: "Exam simulator", hint: "timed full-code practice", run: () => goView({ type: "exam-sim", simIdx: 0 }) });
    items.push({ icon: "📋", label: "Cheat sheet", hint: "quick revision", run: () => goView({ type: "cheatsheet" }) });
    items.push({
      icon: "🔥",
      label: "Daily challenge",
      hint: "+50 XP",
      run: () => {
        const d = getDailyChallenge();
        if (d) {
          const list = allExamItems();
          const idx = list.findIndex((it) => it.lab.id === d.lab.id && it.ex.id === d.ex.id);
          goView({ type: "exam-sim", simIdx: Math.max(0, idx) });
        }
      }
    });
    items.push({ icon: "⚙️", label: "AI settings", hint: "provider & model", run: () => openLLMSettings() });
    items.push({ icon: "🌗", label: "Toggle theme", hint: "light / dark", run: () => document.getElementById("themeBtn").click() });
    items.push({ icon: "❓", label: "Keyboard shortcuts & help", hint: "?", run: () => openHelpModal() });
    (state.customLabs || []).forEach((c) => {
      items.push({ icon: "🪄", label: c.title, hint: "custom lab", run: () => goView({ type: "custom", id: c.id, tab: "learn", exIdx: 0 }) });
    });
    return items;
  }

  function openPalette() {
    if (document.getElementById("paletteModal")) return;
    const all = buildPaletteItems();
    const modal = document.createElement("div");
    modal.id = "paletteModal";
    modal.className = "palette-overlay";
    modal.innerHTML = `
      <div class="palette-card" role="dialog" aria-modal="true" aria-label="Quick jump">
        <input id="paletteInput" class="palette-input" placeholder="Jump to a lesson, tool, or action…" autocomplete="off" />
        <div class="palette-list" id="paletteList"></div>
        <div class="palette-foot"><span>↑↓ move</span><span>Enter open</span><span>Esc close</span></div>
      </div>
    `;
    document.body.appendChild(modal);
    const input = document.getElementById("paletteInput");
    const list = document.getElementById("paletteList");
    let filtered = all.slice();
    let active = 0;

    const render = () => {
      list.innerHTML = filtered.length
        ? filtered
            .map(
              (it, i) => `
          <button class="palette-item ${i === active ? "active" : ""}" data-pi="${i}">
            <span class="palette-icon">${it.icon || "•"}</span>
            <span class="palette-label">${esc(it.label)}</span>
            <span class="palette-hint">${esc(it.hint || "")}</span>
          </button>`
            )
            .join("")
        : `<div class="palette-empty">No matches. Try “lab 13”, “quiz”, or “tutor”.</div>`;
      const activeEl = list.querySelector(".palette-item.active");
      if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
    };
    const close = () => modal.remove();
    const runItem = (it) => {
      if (!it) return;
      close();
      setTimeout(() => it.run(), 0);
    };

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      filtered = all.filter((it) => (it.label + " " + (it.hint || "")).toLowerCase().includes(q));
      active = 0;
      render();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        active = (active + 1) % Math.max(1, filtered.length);
        render();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        active = (active - 1 + filtered.length) % Math.max(1, filtered.length);
        render();
      } else if (e.key === "Enter") {
        e.preventDefault();
        runItem(filtered[active]);
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
    list.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pi]");
      if (b) runItem(filtered[Number(b.getAttribute("data-pi"))]);
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    render();
    input.focus();
  }

  /* ==================== HELP & ONBOARDING ==================== */
  function openHelpModal() {
    if (document.getElementById("helpModal")) return;
    const rows = [
      ["Ctrl / Cmd + K", "Search and jump to any lesson or tool"],
      ["1 – 5", "Switch Learn / Question Paper / Quiz / Drill / Code tabs"],
      ["Ctrl / Cmd + Enter", "Run code, or send a tutor message"],
      ["H", "Home dashboard"],
      ["T", "AI tutor"],
      ["E", "Exam simulator"],
      ["?", "This help dialog"],
      ["Esc", "Close any dialog"]
    ];
    const modal = document.createElement("div");
    modal.id = "helpModal";
    modal.className = "modal-overlay";
    modal.innerHTML = `
      <div class="modal-card" style="max-width:640px;">
        <div class="modal-head">
          <div>
            <h3 style="margin:0;">Make it effortless</h3>
            <div style="font-size:12.5px; color:var(--text-muted);">Keyboard shortcuts, the daily loop, and how XP works.</div>
          </div>
          <button class="icon-btn" id="helpCloseBtn">Close</button>
        </div>
        <div class="modal-body">
          ${rows.map(([k, v]) => `<div class="shortcut-row"><kbd>${esc(k)}</kbd><span>${esc(v)}</span></div>`).join("")}
          <div class="llm-hint" style="margin-top:4px;">
            <strong>How to earn XP:</strong> quiz +25 · drill +25 · full code +50 · daily goal +30 · daily challenge +50 · each achievement +20.
            A streak grows when you finish at least one step on consecutive days.
          </div>
          <div class="btn-row">
            <button class="btn" id="helpReplayOnboarding">Show welcome guide</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    document.getElementById("helpCloseBtn").onclick = close;
    document.getElementById("helpReplayOnboarding").onclick = () => {
      close();
      state.onboarded = false;
      saveState();
      openOnboarding();
    };
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
  }

  function openOnboarding() {
    if (document.getElementById("onboardModal")) return;
    const modal = document.createElement("div");
    modal.id = "onboardModal";
    modal.className = "modal-overlay";
    modal.innerHTML = `
      <div class="modal-card onboard-card">
        <div class="onboard-hero">
          <div class="onboard-emoji">🎓</div>
          <div>
            <h2 style="margin:0 0 4px;">How do you want to start?</h2>
            <p style="margin:0; color:var(--text-muted);">Pick a path. Everything is saved automatically, and you can switch anytime.</p>
          </div>
        </div>
        <div class="onboard-grid">
          <button class="onboard-choice" data-onboard="zero">
            <span class="onboard-choice-icon">🌱</span>
            <strong>Start from zero</strong>
            <small>7 tiny bridge lessons: f-strings, NumPy, Pandas, the exam pipeline.</small>
          </button>
          <button class="onboard-choice" data-onboard="python">
            <span class="onboard-choice-icon">🚀</span>
            <strong>I know Python</strong>
            <small>Jump straight into the labs (Labs 1–14, Mid Exam &amp; Fall 2026 Quizzes).</small>
          </button>
          <button class="onboard-choice" data-onboard="exam">
            <span class="onboard-choice-icon">⏱️</span>
            <strong>Exam is close</strong>
            <small>Go straight to timed full-code questions with the exam simulator.</small>
          </button>
        </div>
        <div class="onboard-foot">
          <button class="btn primary" id="onboardSkip">Explore the dashboard</button>
          <span>Tip: press <kbd>Ctrl K</kbd> anytime to jump anywhere.</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    const finish = (route) => {
      state.onboarded = true;
      saveState();
      modal.remove();
      if (route) goView(route);
      else {
        currentView = { type: "home" };
        saveState();
        renderAll();
      }
    };
    modal.querySelectorAll("[data-onboard]").forEach((b) => {
      b.onclick = () => {
        const k = b.getAttribute("data-onboard");
        if (k === "zero") finish({ type: "bridge", id: "bridge-1", tab: "learn", exIdx: 0 });
        else if (k === "python") finish({ type: "lab", id: "lab-10", tab: "learn", exIdx: 0 });
        else finish({ type: "exam-sim", simIdx: 0 });
      };
    });
    document.getElementById("onboardSkip").onclick = () => finish(null);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) finish(null);
    });
  }

  function maybeShowOnboarding() {
    if (initialRoute) return;
    if (state.onboarded) return;
    if (totalCompletedParts() > 0 || (state.llmChat || []).length) {
      state.onboarded = true;
      saveState();
      return;
    }
    setTimeout(openOnboarding, 500);
  }

  function renderWorkspace() {
    updateBreadcrumb();
    if (currentView.type === "home") {
      renderHomeView();
    } else if (currentView.type === "bridge") {
      const mod = window.BRIDGE_LESSONS.find((m) => m.id === currentView.id) || window.BRIDGE_LESSONS[0];
      renderBridgeModule(mod);
    } else if (currentView.type === "lab") {
      const mod = window.LAB_MODULES.find((m) => m.id === currentView.id) || window.LAB_MODULES[0];
      renderLabModule(mod);
    } else if (currentView.type === "custom") {
      const mod = state.customLabs.find((c) => c.id === currentView.id);
      if (mod && mod.generated) renderLabModule(mod);
      else if (mod) renderCustomLab(mod);
      else renderPasteLabView();
    } else if (currentView.type === "tutor") {
      renderTutorView();
    } else if (currentView.type === "paste-lab") {
      renderPasteLabView();
    } else if (currentView.type === "exam-sim") {
      renderExamSimView();
    } else if (currentView.type === "cheatsheet") {
      renderCheatsheetView();
    }
  }

  function renderAll() {
    renderNav();
    updateOverallProgress();
    renderWorkspace();
  }

  /* ==================== INIT & GLOBAL EVENTS ==================== */
  if (state.theme === "light") document.body.classList.add("light-mode");

  document.getElementById("themeBtn").onclick = () => {
    document.body.classList.toggle("light-mode");
    state.theme = document.body.classList.contains("light-mode") ? "light" : "dark";
    saveState();
  };

  document.getElementById("menuBtn").onclick = () => {
    const sb = document.getElementById("sidebar");
    const scrim = document.getElementById("sidebarScrim");
    const willOpen = !sb.classList.contains("open");
    sb.classList.toggle("open", willOpen);
    if (scrim) scrim.classList.toggle("open", willOpen);
  };

  const scrimEl = document.getElementById("sidebarScrim");
  if (scrimEl) scrimEl.onclick = closeMobileMenu;

  document.querySelectorAll(".acc-trigger").forEach((trig) => {
    trig.onclick = () => {
      const sec = trig.closest(".acc-section");
      if (!sec) return;
      setAccordionState(sec, !sec.classList.contains("open"));
    };
  });

  document.getElementById("llmSettingsBtn").onclick = openLLMSettings;
  document.getElementById("paletteBtn").onclick = openPalette;
  document.getElementById("helpBtn").onclick = openHelpModal;

  // "Ask AI about this" buttons are rendered in several places; one delegated handler covers them all.
  document.addEventListener("click", (e) => {
    const ask = e.target.closest("[data-ask-ai]");
    if (!ask) return;
    const ctx = currentContextModule();
    const label = ctx ? ctx.mod.title : "the topic I'm studying";
    openTutorWithPrompt(
      `Teach me "${label}" from absolute basics. I only know basic Python (int, float, str, list, tuple, dict, loops, functions) and C++ arrays/pointers. ` +
        "Explain the core ideas with analogies, then give one short runnable Python example with every import included. " +
        "After that, quiz me with 3 exam-style questions, one at a time."
    );
  });

  // Prev / Next module buttons in bridge and lab headers.
  document.addEventListener("click", (e) => {
    const stepBtn = e.target.closest("[data-module-step]");
    if (!stepBtn) return;
    const [type, rawStep] = stepBtn.getAttribute("data-module-step").split(":");
    const arr = type === "bridge" ? window.BRIDGE_LESSONS : window.LAB_MODULES;
    const i = arr.findIndex((m) => m.id === currentView.id);
    const next = i + Number(rawStep);
    if (i < 0 || next < 0 || next >= arr.length) return;
    goView({ type, id: arr[next].id, tab: "learn", exIdx: 0 });
  });

  // Global keyboard shortcuts. Typing in inputs/editors is never hijacked.
  document.addEventListener("keydown", (e) => {
    const target = e.target;
    const tag = (target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select" || target.isContentEditable;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openPalette();
      return;
    }
    if (e.key === "Escape") {
      ["paletteModal", "helpModal", "onboardModal", "llmModal"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
      return;
    }
    if (typing) return;

    if (e.key === "?") {
      e.preventDefault();
      openHelpModal();
    } else if (e.key.toLowerCase() === "h") {
      goView({ type: "home" });
    } else if (e.key.toLowerCase() === "t") {
      goView({ type: "tutor" });
    } else if (e.key.toLowerCase() === "e") {
      goView({ type: "exam-sim", simIdx: currentView.simIdx || 0 });
    } else if (["1", "2", "3", "4", "5"].includes(e.key) && ["bridge", "lab", "custom"].includes(currentView.type)) {
      const tabs = currentView.type === "lab" ? ["learn", "paper", "quiz", "drill", "code"] : ["learn", "quiz", "drill", "code"];
      const pickedTab = tabs[Number(e.key) - 1];
      if (!pickedTab) return;
      currentView.tab = pickedTab;
      saveState();
      renderWorkspace();
      window.scrollTo(0, 0);
    }
  });

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.onclick = () => {
      currentView = { type: btn.getAttribute("data-view") };
      saveState();
      closeMobileMenu();
      renderAll();
      window.scrollTo(0, 0);
    };
  });

  if (checkAchievements(true)) saveState();
  renderAll();
  checkRunner();
  maybeShowOnboarding();
})();

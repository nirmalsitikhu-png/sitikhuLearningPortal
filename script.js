/* =========================================================
   SITIKHU LEARNING PORTAL — APPLICATION ENGINE & CONTENT
   Edit the DATA objects below anytime to expand your portal!
   ========================================================= */

// Core Identities for the Collapsible Cheat Sheet
const TRIG_FORMULAS = [
  "\\sin^2\\theta + \\cos^2\\theta = 1",
  "1 + \\tan^2\\theta = \\sec^2\\theta",
  "1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta",
  "\\sec^2\\theta - \\tan^2\\theta = 1",
  "\\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1",
  "\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}, \\quad \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}"
];

// Class 9 Optional Math — Trigonometry (50 Proof Problems from Worksheet)
const TRIG_PROBLEMS = [
  // ================= LEVEL I (1 - 30) =================
  { id: 1,  level: 1, latex: "\\frac{1}{1+\\tan^2\\theta} = \\cos^2\\theta", hint: "Replace 1 + tan²θ with sec²θ, then use 1/sec²θ = cos²θ." },
  { id: 2,  level: 1, latex: "\\frac{1}{1+\\cot^2\\theta} = \\sin^2\\theta", hint: "Replace 1 + cot²θ with cosec²θ, then use 1/cosec²θ = sin²θ." },
  { id: 3,  level: 1, latex: "\\frac{\\tan^2\\theta}{1+\\tan^2\\theta} = \\sin^2\\theta", hint: "Substitute 1 + tan²θ = sec²θ and convert tan²θ and sec²θ into sin and cos." },
  { id: 4,  level: 1, latex: "\\frac{\\cot^2\\theta}{1+\\cot^2\\theta} = \\cos^2\\theta", hint: "Substitute 1 + cot²θ = cosec²θ and express in terms of sin and cos." },
  { id: 5,  level: 1, latex: "\\frac{1+\\tan^2\\theta}{\\tan^2\\theta} = \\operatorname{cosec}^2\\theta", hint: "Use 1 + tan²θ = sec²θ, then simplify (1/cos²θ) ÷ (sin²θ/cos²θ)." },
  { id: 6,  level: 1, latex: "\\frac{1+\\cot^2\\theta}{\\cot^2\\theta} = \\sec^2\\theta", hint: "Use 1 + cot²θ = cosec²θ, then simplify (1/sin²θ) ÷ (cos²θ/sin²θ)." },
  { id: 7,  level: 1, latex: "\\frac{\\sec^2\\theta - 1}{\\sec^2\\theta} = \\sin^2\\theta", hint: "Replace sec²θ - 1 with tan²θ, then convert to sin and cos." },
  { id: 8,  level: 1, latex: "\\frac{\\operatorname{cosec}^2\\theta - 1}{\\operatorname{cosec}^2\\theta} = \\cos^2\\theta", hint: "Replace cosec²θ - 1 with cot²θ, then convert to sin and cos." },
  { id: 9,  level: 1, latex: "\\frac{\\sec^2\\theta - 1}{\\tan^2\\theta} = 1", hint: "Use the identity sec²θ - 1 = tan²θ." },
  { id: 10, level: 1, latex: "\\frac{\\operatorname{cosec}^2\\theta - 1}{\\cot^2\\theta} = 1", hint: "Use the identity cosec²θ - 1 = cot²θ." },
  { id: 11, level: 1, latex: "\\frac{1-\\sin^2\\theta}{1+\\tan^2\\theta} = \\cos^4\\theta", hint: "Numerator = cos²θ, Denominator = sec²θ = 1/cos²θ." },
  { id: 12, level: 1, latex: "\\frac{1-\\cos^2\\theta}{1+\\cot^2\\theta} = \\sin^4\\theta", hint: "Numerator = sin²θ, Denominator = cosec²θ = 1/sin²θ." },
  { id: 13, level: 1, latex: "\\frac{\\sin^2\\theta}{1+\\tan^2\\theta} = \\sin^2\\theta \\cos^2\\theta", hint: "Denominator 1 + tan²θ = sec²θ, and 1/sec²θ = cos²θ." },
  { id: 14, level: 1, latex: "\\frac{\\cos^2\\theta}{1+\\cot^2\\theta} = \\sin^2\\theta \\cos^2\\theta", hint: "Denominator 1 + cot²θ = cosec²θ, and 1/cosec²θ = sin²θ." },
  { id: 15, level: 1, latex: "\\frac{\\tan^2\\theta}{\\sec^2\\theta} = \\sin^2\\theta", hint: "Write tan²θ = sin²θ/cos²θ and sec²θ = 1/cos²θ." },
  { id: 16, level: 1, latex: "\\frac{\\cot^2\\theta}{\\operatorname{cosec}^2\\theta} = \\cos^2\\theta", hint: "Write cot²θ = cos²θ/sin²θ and cosec²θ = 1/sin²θ." },
  { id: 17, level: 1, latex: "\\frac{\\sec^2\\theta - 1}{\\sec^2\\theta - \\tan^2\\theta} = \\tan^2\\theta", hint: "Numerator = tan²θ and Denominator = 1." },
  { id: 18, level: 1, latex: "\\frac{\\operatorname{cosec}^2\\theta - 1}{\\operatorname{cosec}^2\\theta - \\cot^2\\theta} = \\cot^2\\theta", hint: "Numerator = cot²θ and Denominator = 1." },
  { id: 19, level: 1, latex: "\\frac{\\sec^2\\theta}{1+\\tan^2\\theta} = 1", hint: "Denominator 1 + tan²θ equals sec²θ." },
  { id: 20, level: 1, latex: "\\frac{\\operatorname{cosec}^2\\theta}{1+\\cot^2\\theta} = 1", hint: "Denominator 1 + cot²θ equals cosec²θ." },
  { id: 21, level: 1, latex: "\\frac{\\sin^2\\theta + \\cos^2\\theta}{1+\\tan^2\\theta} = \\cos^2\\theta", hint: "Numerator = 1 and Denominator = sec²θ." },
  { id: 22, level: 1, latex: "\\frac{\\sin^2\\theta + \\cos^2\\theta}{1+\\cot^2\\theta} = \\sin^2\\theta", hint: "Numerator = 1 and Denominator = cosec²θ." },
  { id: 23, level: 1, latex: "\\frac{\\tan^2\\theta + 1}{\\sec^2\\theta} = 1", hint: "Numerator tan²θ + 1 = sec²θ." },
  { id: 24, level: 1, latex: "\\frac{\\cot^2\\theta + 1}{\\operatorname{cosec}^2\\theta} = 1", hint: "Numerator cot²θ + 1 = cosec²θ." },
  { id: 25, level: 1, latex: "\\frac{\\sec^2\\theta - \\tan^2\\theta}{1+\\cot^2\\theta} = \\sin^2\\theta", hint: "Numerator = 1 and Denominator = cosec²θ." },
  { id: 26, level: 1, latex: "\\frac{\\operatorname{cosec}^2\\theta - \\cot^2\\theta}{1+\\tan^2\\theta} = \\cos^2\\theta", hint: "Numerator = 1 and Denominator = sec²θ." },
  { id: 27, level: 1, latex: "\\frac{1-\\sin^2\\theta}{\\sin^2\\theta} = \\cot^2\\theta", hint: "Replace 1 - sin²θ with cos²θ." },
  { id: 28, level: 1, latex: "\\frac{1-\\cos^2\\theta}{\\cos^2\\theta} = \\tan^2\\theta", hint: "Replace 1 - cos²θ with sin²θ." },
  { id: 29, level: 1, latex: "\\frac{1}{\\sec^2\\theta - 1} = \\cot^2\\theta", hint: "Denominator sec²θ - 1 = tan²θ, and 1/tan²θ = cot²θ." },
  { id: 30, level: 1, latex: "\\frac{1}{\\operatorname{cosec}^2\\theta - 1} = \\tan^2\\theta", hint: "Denominator cosec²θ - 1 = cot²θ, and 1/cot²θ = tan²θ." },

  // ================= LEVEL II (31 - 50) =================
  { id: 31, level: 2, latex: "\\frac{\\sin^2\\theta}{1-\\cos^2\\theta} = 1", hint: "Denominator 1 - cos²θ = sin²θ." },
  { id: 32, level: 2, latex: "\\frac{\\cos^2\\theta}{1-\\sin^2\\theta} = 1", hint: "Denominator 1 - sin²θ = cos²θ." },
  { id: 33, level: 2, latex: "\\frac{1-\\sin^2\\theta}{\\cos^2\\theta} + \\frac{1-\\cos^2\\theta}{\\sin^2\\theta} = 2", hint: "Each fraction simplifies to 1, giving 1 + 1 = 2." },
  { id: 34, level: 2, latex: "\\frac{\\sec^2\\theta - 1}{\\operatorname{cosec}^2\\theta - 1} = \\tan^4\\theta", hint: "Numerator = tan²θ, Denominator = cot²θ = 1/tan²θ." },
  { id: 35, level: 2, latex: "\\frac{\\tan^2\\theta}{\\sec^2\\theta - 1} = 1", hint: "Replace sec²θ - 1 with tan²θ." },
  { id: 36, level: 2, latex: "\\frac{\\cot^2\\theta}{\\operatorname{cosec}^2\\theta - 1} = 1", hint: "Replace cosec²θ - 1 with cot²θ." },
  { id: 37, level: 2, latex: "\\frac{\\sec^2\\theta - 1}{\\operatorname{cosec}^2\\theta} = \\sin^2\\theta \\tan^2\\theta", hint: "Numerator = tan²θ, and 1/cosec²θ = sin²θ." },
  { id: 38, level: 2, latex: "\\frac{\\operatorname{cosec}^2\\theta - 1}{\\sec^2\\theta} = \\cos^2\\theta \\cot^2\\theta", hint: "Numerator = cot²θ, and 1/sec²θ = cos²θ." },
  { id: 39, level: 2, latex: "\\frac{1+\\tan^2\\theta}{1+\\cot^2\\theta} = \\tan^2\\theta", hint: "Rewrite as sec²θ / cosec²θ = (1/cos²θ) ÷ (1/sin²θ)." },
  { id: 40, level: 2, latex: "\\frac{\\sec^2\\theta + \\operatorname{cosec}^2\\theta}{\\sec^2\\theta \\operatorname{cosec}^2\\theta} = 1", hint: "Split the fraction into 1/cosec²θ + 1/sec²θ = sin²θ + cos²θ." },
  { id: 41, level: 2, latex: "\\frac{\\sin^2\\theta}{\\sec^2\\theta - 1} = \\cos^2\\theta", hint: "Denominator = tan²θ = sin²θ/cos²θ." },
  { id: 42, level: 2, latex: "\\frac{\\cos^2\\theta}{\\operatorname{cosec}^2\\theta - 1} = \\sin^2\\theta", hint: "Denominator = cot²θ = cos²θ/sin²θ." },
  { id: 43, level: 2, latex: "\\frac{1}{\\sin^2\\theta} - \\frac{1}{\\tan^2\\theta} = 1", hint: "Convert to cosec²θ - cot²θ = 1." },
  { id: 44, level: 2, latex: "\\frac{1}{\\cos^2\\theta} - \\frac{1}{\\cot^2\\theta} = 1", hint: "Convert to sec²θ - tan²θ = 1." },
  { id: 45, level: 2, latex: "\\frac{\\sec^2\\theta - 1}{\\sec^2\\theta + 1} = \\frac{\\sin^2\\theta}{1+\\cos^2\\theta}", hint: "Substitute sec²θ = 1/cos²θ in both numerator and denominator, then multiply top & bottom by cos²θ." },
  { id: 46, level: 2, latex: "\\frac{\\operatorname{cosec}^2\\theta - 1}{\\operatorname{cosec}^2\\theta + 1} = \\frac{\\cos^2\\theta}{1+\\sin^2\\theta}", hint: "Substitute cosec²θ = 1/sin²θ and multiply top & bottom by sin²θ." },
  { id: 47, level: 2, latex: "\\frac{1+\\sin^2\\theta}{1+\\cos^2\\theta} = \\frac{1+\\sin^2\\theta}{2-\\sin^2\\theta}", hint: "Replace cos²θ with 1 - sin²θ in the denominator (note: check worksheet numerator if proving strictly)." },
  { id: 48, level: 2, latex: "\\frac{\\sec^2\\theta}{\\operatorname{cosec}^2\\theta} = \\tan^2\\theta", hint: "Write sec²θ = 1/cos²θ and cosec²θ = 1/sin²θ." },
  { id: 49, level: 2, latex: "\\frac{\\sin^2\\theta}{\\cos^2\\theta + \\sin^2\\theta} = \\sin^2\\theta", hint: "Denominator cos²θ + sin²θ = 1." },
  { id: 50, level: 2, latex: "\\frac{\\cos^2\\theta}{\\sin^2\\theta + \\cos^2\\theta} = \\cos^2\\theta", hint: "Denominator sin²θ + cos²θ = 1." }
];

// Practice Classes Configuration (Easy to enable new classes later)
const PRACTICE_CLASSES = [
  { id: "see-math",     title: "SEE Math",              desc: "Compulsory Mathematics exam sets & solutions.", active: false },
  { id: "see-opt",      title: "SEE Optional Math",     desc: "Class 10 Optional Math practice modules.",      active: false },
  { id: "c9-opt",       title: "Class 9 Optional Math", desc: "Trigonometry (50 Identity Proofs) & more.",     active: true  },
  { id: "class-8",      title: "Class 8",               desc: "BLE foundation & problem solving.",             active: false },
  { id: "class-11",     title: "Class 11",              desc: "Higher secondary algebra, calculus & vectors.", active: false },
  { id: "class-12",     title: "Class 12",              desc: "NEB board practice sets & advanced proofs.",    active: false }
];

// =========================================================
// APPLICATION STATE
// =========================================================
const state = {
  route: "home",
  filter: "all",
  search: "",
  showFormulas: false,
  solved: new Set(JSON.parse(localStorage.getItem("sitikhu_trig_solved") || "[]"))
};

const appView = document.getElementById("appView");
const navBar = document.getElementById("navBar");
const breadcrumbsEl = document.getElementById("breadcrumbs");
const backBtn = document.getElementById("backBtn");

// =========================================================
// HELPER: RENDER LATEX WITH KATEX
// =========================================================
function renderMath(latex) {
  if (window.katex) {
    return window.katex.renderToString(latex, {
      displayMode: true,
      throwOnError: false
    });
  }
  return `<code>${latex}</code>`;
}

// =========================================================
// NAVIGATION & BREADCRUMBS
// =========================================================
const ROUTE_META = {
  home:        { parent: null,          crumbs: [{ label: "Home", route: "home" }] },
  psychology:  { parent: "home",        crumbs: [{ label: "Home", route: "home" }, { label: "Psychology", route: "psychology" }] },
  philosophy:  { parent: "home",        crumbs: [{ label: "Home", route: "home" }, { label: "Philosophy", route: "philosophy" }] },
  mathematics: { parent: "home",        crumbs: [{ label: "Home", route: "home" }, { label: "Mathematics", route: "mathematics" }] },
  concept:     { parent: "mathematics", crumbs: [{ label: "Home", route: "home" }, { label: "Mathematics", route: "mathematics" }, { label: "Concept", route: "concept" }] },
  practice:    { parent: "mathematics", crumbs: [{ label: "Home", route: "home" }, { label: "Mathematics", route: "mathematics" }, { label: "Practice", route: "practice" }] },
  "c9-opt":    { parent: "practice",    crumbs: [{ label: "Home", route: "home" }, { label: "Mathematics", route: "mathematics" }, { label: "Practice", route: "practice" }, { label: "Class 9 Optional Math", route: "c9-opt" }] },
  trigonometry:{ parent: "c9-opt",      crumbs: [{ label: "Home", route: "home" }, { label: "Mathematics", route: "mathematics" }, { label: "Practice", route: "practice" }, { label: "Class 9 Optional Math", route: "c9-opt" }, { label: "Trigonometry", route: "trigonometry" }] }
};

function navigate(route, customTitle = null) {
  state.route = route;
  window.scrollTo({ top: 0, behavior: "smooth" });
  render(customTitle);
}

function renderBreadcrumbs(customTitle) {
  if (state.route === "home") {
    navBar.classList.add("hidden");
    return;
  }
  navBar.classList.remove("hidden");

  const meta = ROUTE_META[state.route] || {
    parent: "practice",
    crumbs: [
      { label: "Home", route: "home" },
      { label: "Mathematics", route: "mathematics" },
      { label: "Practice", route: "practice" },
      { label: customTitle || "Section", route: state.route }
    ]
  };

  backBtn.onclick = () => navigate(meta.parent || "home");

  breadcrumbsEl.innerHTML = meta.crumbs
    .map((c, idx) => {
      const isLast = idx === meta.crumbs.length - 1;
      return `
        <span class="crumb ${isLast ? "current" : ""}" data-route="${c.route}">${c.label}</span>
        ${!isLast ? "<span>/</span>" : ""}
      `;
    })
    .join("");

  breadcrumbsEl.querySelectorAll(".crumb:not(.current)").forEach((el) => {
    el.addEventListener("click", () => navigate(el.dataset.route));
  });
}

// =========================================================
// VIEW RENDERERS
// =========================================================
function render(customTitle = null) {
  renderBreadcrumbs(customTitle);

  switch (state.route) {
    case "home":
      renderHome();
      break;
    case "psychology":
      renderComingSoon("Psychology", "🧠", "Update will coming soon!!!");
      break;
    case "philosophy":
      renderComingSoon("Philosophy", "🏛️", "Update will coming soon!!!");
      break;
    case "mathematics":
      renderMathematics();
      break;
    case "concept":
      renderComingSoon("Mathematics — Concept", "💡", "Update will coming soon!!");
      break;
    case "practice":
      renderPractice();
      break;
    case "c9-opt":
      renderClass9Chapters();
      break;
    case "trigonometry":
      renderTrigonometry();
      break;
    default:
      renderComingSoon(customTitle || "Module", "🚀", "Update will coming soon!!!");
  }
}

function renderHome() {
  appView.innerHTML = `
    <div class="hero-header">
      <div class="hero-badge">Interactive Academic Hub</div>
      <h2>Explore Knowledge Without Limits</h2>
      <p>Select a discipline below to dive into structured concepts, rigorous practice sets, and deep inquiry.</p>
    </div>

    <div class="giant-grid">
      <button class="giant-card" style="--card-glow: #6366f1;" onclick="navigate('mathematics')">
        <div>
          <div class="card-icon">📐</div>
          <div class="card-title">Mathematics</div>
          <p class="card-desc">Master core concepts, step-by-step proofs, and curriculum-aligned practice sets from Class 8 to Class 12.</p>
        </div>
        <span class="card-cta">Enter Mathematics &rarr;</span>
      </button>

      <button class="giant-card" style="--card-glow: #ec4899;" onclick="navigate('psychology')">
        <div>
          <div class="card-icon">🧠</div>
          <div class="card-title">Psychology</div>
          <p class="card-desc">Understand cognition, human behavior, learning science, and emotional intelligence.</p>
        </div>
        <span class="card-cta">Explore Psychology &rarr;</span>
      </button>

      <button class="giant-card" style="--card-glow: #06b6d4;" onclick="navigate('philosophy')">
        <div>
          <div class="card-icon">🏛️</div>
          <div class="card-title">Philosophy</div>
          <p class="card-desc">Question reality, ethics, logic, consciousness, and the foundations of human thought.</p>
        </div>
        <span class="card-cta">Explore Philosophy &rarr;</span>
      </button>
    </div>
  `;
}

function renderMathematics() {
  appView.innerHTML = `
    <div class="hero-header">
      <div class="hero-badge">Mathematics Division</div>
      <h2>Choose Your Learning Mode</h2>
      <p>Build deep intuition through Concepts or sharpen problem-solving mastery through Practice.</p>
    </div>

    <div class="giant-grid">
      <button class="giant-card" style="--card-glow: #06b6d4;" onclick="navigate('concept')">
        <div>
          <div class="card-icon">💡</div>
          <div class="card-title">Concept</div>
          <p class="card-desc">Visual explanations, interactive proofs, and foundational theory crafted for deep clarity.</p>
        </div>
        <span class="card-cta">Open Concept Lab &rarr;</span>
      </button>

      <button class="giant-card" style="--card-glow: #10b981;" onclick="navigate('practice')">
        <div>
          <div class="card-icon">✍️</div>
          <div class="card-title">Practice</div>
          <p class="card-desc">Structured exercises for Class 8, Class 9 Optional, SEE Math, SEE Optional, Class 11 &amp; Class 12.</p>
        </div>
        <span class="card-cta">Start Practicing &rarr;</span>
      </button>
    </div>
  `;
}

function renderPractice() {
  const cardsHtml = PRACTICE_CLASSES.map((cls) => `
    <button class="class-card" onclick="${cls.active ? `navigate('${cls.id}')` : `navigate('${cls.id}', '${cls.title}')`}">
      <span class="status-pill ${cls.active ? "pill-active" : "pill-soon"}">
        ${cls.active ? "Available Now" : "Coming Soon"}
      </span>
      <h3>${cls.title}</h3>
      <p>${cls.desc}</p>
    </button>
  `).join("");

  appView.innerHTML = `
    <div class="hero-header">
      <div class="hero-badge">Mathematics &bull; Practice</div>
      <h2>Select Your Class &amp; Track</h2>
      <p>Pick your level to access graded worksheets, interactive hints, and progress tracking.</p>
    </div>
    <div class="class-grid">${cardsHtml}</div>
  `;
}

function renderClass9Chapters() {
  appView.innerHTML = `
    <div class="hero-header">
      <div class="hero-badge">Class 9 Optional Math</div>
      <h2>Select a Chapter</h2>
      <p>Begin with Trigonometry identity proofs. Additional chapters can be added easily in <code>script.js</code>.</p>
    </div>

    <div class="class-grid">
      <button class="class-card" onclick="navigate('trigonometry')">
        <span class="status-pill pill-active">50 Problems Ready</span>
        <h3>Trigonometry</h3>
        <p>Prove trigonometric identities across Level I (1–30) and Level II (31–50) with built-in hints &amp; progress tracker.</p>
      </button>

      <button class="class-card" onclick="navigate('c9-more', 'More Class 9 Chapters')">
        <span class="status-pill pill-soon">Coming Soon</span>
        <h3>Algebra, Matrices &amp; Vectors</h3>
        <p>Upcoming Class 9 Optional Mathematics modules.</p>
      </button>
    </div>
  `;
}

function renderComingSoon(title, icon, message) {
  appView.innerHTML = `
    <div class="coming-soon-panel">
      <div class="cs-icon">${icon}</div>
      <h2>${title}</h2>
      <p class="cs-msg">${message}</p>
      <p style="color: var(--text-muted); margin-bottom: 1.8rem;">
        New lessons and interactive resources are currently being prepared for this section.
      </p>
      <button class="glass-btn" onclick="backBtn.click()">&larr; Go Back</button>
    </div>
  `;
}

// =========================================================
// TRIGONOMETRY WORKSHEET ENGINE
// =========================================================
function renderTrigonometry() {
  const solvedCount = state.solved.size;
  const total = TRIG_PROBLEMS.length;
  const pct = Math.round((solvedCount / total) * 100);

  const filtered = TRIG_PROBLEMS.filter((p) => {
    if (state.filter === "l1" && p.level !== 1) return false;
    if (state.filter === "l2" && p.level !== 2) return false;
    if (state.filter === "solved" && !state.solved.has(p.id)) return false;
    if (state.filter === "unsolved" && state.solved.has(p.id)) return false;
    if (state.search.trim()) {
      const q = state.search.toLowerCase().trim();
      const matchId = String(p.id) === q || `#${p.id}`.includes(q);
      const matchLatex = p.latex.toLowerCase().includes(q);
      if (!matchId && !matchLatex) return false;
    }
    return true;
  });

  const level1List = filtered.filter((p) => p.level === 1);
  const level2List = filtered.filter((p) => p.level === 2);

  const buildCards = (items) => items.map((p) => {
    const isDone = state.solved.has(p.id);
    return `
      <article class="problem-card ${isDone ? "solved" : ""}" id="prob-${p.id}">
        <div class="problem-head">
          <span class="problem-num">Problem #${p.id}</span>
          <span class="level-badge ${p.level === 1 ? "l1" : "l2"}">LEVEL ${p.level === 1 ? "I" : "II"}</span>
        </div>

        <div class="math-display">${renderMath(p.latex)}</div>

        <div class="hint-box hidden" id="hint-${p.id}">
          <strong>Hint:</strong> ${p.hint}
        </div>

        <div class="problem-footer">
          <button class="mini-btn" onclick="toggleHint(${p.id})">💡 Hint</button>
          <button class="mini-btn done-btn ${isDone ? "is-done" : ""}" onclick="toggleSolved(${p.id})">
            ${isDone ? "✓ Solved" : "Mark Solved"}
          </button>
        </div>
      </article>
    `;
  }).join("");

  const formulaHtml = state.showFormulas ? `
    <div class="formula-sheet">
      <h3>Key Trigonometric Identities Reference</h3>
      <div class="formula-grid">
        ${TRIG_FORMULAS.map((f) => `<div class="formula-pill">${renderMath(f)}</div>`).join("")}
      </div>
    </div>
  ` : "";

  appView.innerHTML = `
    <div class="hero-header" style="margin-bottom: 1.6rem;">
      <div class="hero-badge">Class 9 Optional Math</div>
      <h2>TRIGONOMETRY</h2>
      <p><strong>Prove the following identities:</strong> Track your mastery across Level I &amp; Level II.</p>
    </div>

    <div class="worksheet-toolbar">
      <div class="toolbar-top">
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>Worksheet Mastery</span>
            <span>${solvedCount} / ${total} Solved (${pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>

        <div class="toolbar-actions">
          <button class="glass-btn" onclick="toggleFormulaSheet()">
            ${state.showFormulas ? "Hide Identities" : "📘 Formula Sheet"}
          </button>
          <button class="glass-btn" onclick="window.print()">🖨️ Print</button>
          <button class="glass-btn" onclick="resetProgress()">↺ Reset</button>
        </div>
      </div>

      <div class="toolbar-bottom">
        <div class="filter-tabs">
          <button class="filter-tab ${state.filter === "all" ? "active" : ""}" onclick="setFilter('all')">All (50)</button>
          <button class="filter-tab ${state.filter === "l1" ? "active" : ""}" onclick="setFilter('l1')">Level I (1–30)</button>
          <button class="filter-tab ${state.filter === "l2" ? "active" : ""}" onclick="setFilter('l2')">Level II (31–50)</button>
          <button class="filter-tab ${state.filter === "unsolved" ? "active" : ""}" onclick="setFilter('unsolved')">Unsolved</button>
          <button class="filter-tab ${state.filter === "solved" ? "active" : ""}" onclick="setFilter('solved')">Solved</button>
        </div>

        <input
          type="search"
          class="search-input"
          placeholder="Search # or tan, sec, cosec..."
          value="${state.search}"
          oninput="setSearch(this.value)"
        />
      </div>
    </div>

    ${formulaHtml}

    ${level1List.length ? `
      <div class="level-divider">
        <h3>LEVEL I (1 – 30)</h3>
        <div class="line"></div>
      </div>
      <div class="problems-grid">${buildCards(level1List)}</div>
    ` : ""}

    ${level2List.length ? `
      <div class="level-divider">
        <h3>LEVEL II (31 – 50)</h3>
        <div class="line"></div>
      </div>
      <div class="problems-grid">${buildCards(level2List)}</div>
    ` : ""}

    ${!level1List.length && !level2List.length ? `
      <div class="coming-soon-panel">
        <h3>No matching problems found</h3>
        <p style="color: var(--text-muted); margin-top: 0.5rem;">Try clearing your search or switching the filter tab.</p>
      </div>
    ` : ""}
  `;
}

// =========================================================
// INTERACTIVE HANDLERS
// =========================================================
window.navigate = navigate;

window.toggleHint = function (id) {
  const el = document.getElementById(`hint-${id}`);
  if (el) el.classList.toggle("hidden");
};

window.toggleSolved = function (id) {
  if (state.solved.has(id)) state.solved.delete(id);
  else state.solved.add(id);
  localStorage.setItem("sitikhu_trig_solved", JSON.stringify([...state.solved]));
  renderTrigonometry();
};

window.setFilter = function (filter) {
  state.filter = filter;
  renderTrigonometry();
};

window.setSearch = function (value) {
  state.search = value;
  renderTrigonometry();
  const input = document.querySelector(".search-input");
  if (input) {
    input.focus();
    input.setSelectionRange(value.length, value.length);
  }
};

window.toggleFormulaSheet = function () {
  state.showFormulas = !state.showFormulas;
  renderTrigonometry();
};

window.resetProgress = function () {
  if (confirm("Reset all solved progress for Trigonometry?")) {
    state.solved.clear();
    localStorage.removeItem("sitikhu_trig_solved");
    renderTrigonometry();
  }
};

// =========================================================
// THEME SWITCHER & INITIALIZATION
// =========================================================
function initThemes() {
  const savedTheme = localStorage.getItem("sitikhu_theme") || "nebula";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const dots = document.querySelectorAll(".theme-dot");
  dots.forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.setTheme === savedTheme);
    dot.addEventListener("click", () => {
      const theme = dot.dataset.setTheme;
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("sitikhu_theme", theme);
      dots.forEach((d) => d.classList.toggle("active", d === dot));
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("brandHome").addEventListener("click", () => navigate("home"));
  initThemes();
  render();
});
/* =========================================================
   SITIKHU LEARNING PORTAL — PORTAL NAVIGATION & MATH CLASSES
   Authored by Nirmal Sitikhu
   ========================================================= */

// ---------------------------------------------------------
// MATHEMATICS CLASSES CONFIGURATION (All 7 HTML files attached)
// ---------------------------------------------------------
const MATH_CLASSES = [
  {
    id: "class-8-math",
    title: "Class 8 Math",
    badge: "Basic Level (BLE) • CDC Nepal",
    icon: "📘",
    glow: "#6366f1",
    desc: "Compulsory Mathematics lessons, visual concepts, and practice for Class 8.",
    unitCount: 14,
    href: "class-8-math.html"
  },
  {
    id: "class-9-math",
    title: "Class 9 Math",
    badge: "Secondary • Compulsory • CDC Nepal",
    icon: "📗",
    glow: "#10b981",
    desc: "Compulsory Mathematics modules and problem sets for Class 9.",
    unitCount: 16,
    href: "class-9-math.html"
  },
  {
    id: "class-9-optional-math",
    title: "Class 9 Optional Math",
    badge: "Secondary • Optional • CDC Nepal",
    icon: "📐",
    glow: "#06b6d4",
    desc: "Optional Mathematics including Algebra, Limits, Matrices, Coordinate Geometry, Trigonometry & Vectors.",
    unitCount: 9,
    href: "class-9-optional-math.html"
  },
  {
    id: "class-10-math",
    title: "Class 10 Math",
    badge: "SEE • Compulsory • CDC Nepal",
    icon: "📙",
    glow: "#f97316",
    desc: "SEE Compulsory Mathematics preparation, formulas, and interactive practice.",
    unitCount: 16,
    href: "class-10-math.html"
  },
  {
    id: "class-10-optional-math",
    title: "Class 10 Optional Math",
    badge: "SEE • Optional • CDC Nepal",
    icon: "📊",
    glow: "#ec4899",
    desc: "SEE Optional Mathematics covering Functions, Continuity, Matrices, Trigonometry, Vectors & Statistics.",
    unitCount: 9,
    href: "class-10-optional-math.html"
  },
  {
    id: "class-11-math",
    title: "Class 11 Math",
    badge: "NEB • Grade 11 • CDC Nepal",
    icon: "∫",
    glow: "#8b5cf6",
    desc: "Grade 11 Mathematics: Logic, Sets, Calculus, Analytic Geometry, Vectors & Mechanics.",
    unitCount: 13,
    href: "class-11-math.html"
  },
  {
    id: "class-12-math",
    title: "Class 12 Math",
    badge: "NEB • Grade 12 • CDC Nepal",
    icon: "∑",
    glow: "#eab308",
    desc: "Grade 12 Mathematics: Higher Algebra, Conics, Calculus, Differential Equations & Mechanics.",
    unitCount: 14,
    href: "class-12-math.html"
  }
];

// =========================================================
// APPLICATION STATE & DOM REFERENCES
// =========================================================
const state = {
  route: "home"
};

const appView = document.getElementById("appView");
const navBar = document.getElementById("navBar");
const breadcrumbsEl = document.getElementById("breadcrumbs");
const backBtn = document.getElementById("backBtn");

// =========================================================
// NAVIGATION & BREADCRUMBS
// =========================================================
function navigate(route) {
  state.route = route;
  if (route === "home") {
    history.replaceState(null, "", window.location.pathname);
  } else {
    history.replaceState(null, "", `#${route}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function renderBreadcrumbs() {
  if (state.route === "home") {
    navBar.classList.add("hidden");
    return;
  }

  navBar.classList.remove("hidden");

  const crumbs = [
    { label: "Home", route: "home" },
    { label: "Mathematics", route: "mathematics" }
  ];

  backBtn.onclick = () => navigate("home");

  breadcrumbsEl.innerHTML = crumbs
    .map((c, idx, arr) => {
      const isLast = idx === arr.length - 1;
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
function render() {
  renderBreadcrumbs();
  if (state.route === "mathematics") return renderMathematics();
  renderHome();
}

function renderHome() {
  appView.innerHTML = `
    <div class="hero-header">
      <div class="hero-badge">Interactive Academic Hub</div>
      <h2>Explore Knowledge Without Limits</h2>
      <p>Uniting mathematical precision, psychological insight, and philosophical depth into one interactive learning experience.</p>
    </div>

    <div class="giant-grid">
      <button class="giant-card" style="--card-glow: #6366f1;" onclick="navigate('mathematics')">
        <div>
          <div class="card-icon">📐</div>
          <div class="card-title">Mathematics</div>
          <p class="card-desc">Structured courses from Class 8 to Class 12, including Compulsory and Optional Mathematics.</p>
        </div>
        <span class="card-cta">Enter Mathematics &rarr;</span>
      </button>

      <a class="giant-card" style="--card-glow: #ec4899;" href="psychology.html">
        <div>
          <div class="card-icon">🧠</div>
          <div class="card-title">Psychology</div>
          <p class="card-desc">Interactive bilingual platform exploring cognition, neuroscience, biases, mental well-being, and the Psychology Lab.</p>
        </div>
        <span class="card-cta">Explore Psychology &rarr;</span>
      </a>

      <a class="giant-card" style="--card-glow: #06b6d4;" href="philosophy.html">
        <div>
          <div class="card-icon">🏛️</div>
          <div class="card-title">Philosophy</div>
          <p class="card-desc">Explore 15 fields of philosophy, Socratic inquiry, thought experiments, and Eastern &amp; Western wisdom in English and Nepali.</p>
        </div>
        <span class="card-cta">Explore Philosophy &rarr;</span>
      </a>
    </div>
  `;
}

function renderMathematics() {
  const cardsHtml = MATH_CLASSES.map((cls) => `
    <a class="class-card" style="--card-glow: ${cls.glow};" href="${cls.href}">
      <div>
        <div class="class-card-top">
          <span class="class-icon">${cls.icon}</span>
          <span class="status-pill pill-active">${cls.unitCount} Units</span>
        </div>
        <h3 style="margin-top:0.85rem;">${cls.title}</h3>
        <p style="margin-top:0.45rem;">${cls.desc}</p>
      </div>
      <span class="card-cta" style="margin-top:0.6rem;">Open Units &rarr;</span>
    </a>
  `).join("");

  appView.innerHTML = `
    <div class="hero-header">
      <div class="hero-badge">Mathematics Division</div>
      <h2>Select Your Class</h2>
      <p>Choose a class below to view its syllabus units and learning modules.</p>
    </div>

    <div class="class-grid">${cardsHtml}</div>
  `;
}

// =========================================================
// THEME SWITCHER & INITIALIZATION
// =========================================================
window.navigate = navigate;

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

function getInitialRoute() {
  const hash = window.location.hash.replace("#", "").trim();
  return hash === "mathematics" ? "mathematics" : "home";
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  const brandHome = document.getElementById("brandHome");
  brandHome.addEventListener("click", () => navigate("home"));
  brandHome.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate("home");
    }
  });
  initThemes();
  state.route = getInitialRoute();
  render();
});

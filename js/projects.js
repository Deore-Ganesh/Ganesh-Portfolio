/**
 * ============================================================================
 * GANESH DEORE PORTFOLIO — SELECTED WORK & LIVE ANIMATED MINI-DEMOS
 * Editorial showcase rows with live interactive mini-UI previews that animate
 * right inside the viewport, plus full case study modals and category filter.
 * ============================================================================
 */

window.PORTFOLIO_PROJECTS = [
  {
    id: "ai-contract-intelligence",
    index: "01",
    category: "ai",
    categoryLabel: "AI & NLP",
    accentColor: "violet",
    title: "Intelligent Contract Analysis System",
    subtitle: "Offline AI Contract & Document Intelligence Platform (NLP, LLM, RAG)",
    shortDesc:
      "Offline, privacy-first contract analysis platform ingesting digital and scanned PDFs with Legal-BERT classification, deterministic risk scoring, and local Llama 3.1 RAG.",
    overview:
      "Built an offline, privacy-first contract analysis platform that ingests digital and scanned PDFs, segments clauses, classifies them across 100 categories, scores risk deterministically, and answers questions with zero cloud dependency.",
    problem:
      "Legal and compliance reviews involve sensitive documents with mixed digital and scanned pages where cloud LLM uploads pose privacy risks and generative scoring lacks reproducibility.",
    solution:
      "Engineered a smart-triage ingestion pipeline (PyMuPDF + PaddleOCR fallback), fine-tuned Legal-BERT on LEDGAR, built a deterministic RED/AMBER/GREEN two-tier risk engine, and paired BGE embeddings in ChromaDB with Llama 3.1 8B via Ollama in a Streamlit dashboard.",
    implementation:
      "PyMuPDF extracts text from digital PDFs and falls back to PaddleOCR solely for scanned pages while preserving financial values; Legal-BERT fine-tuned in PyTorch/Hugging Face classifies clauses; deterministic keyword escalation + category weights score risk without LLM guesswork; BGE + ChromaDB metadata-filtered retrieval feeds Llama 3.1 8B via Ollama.",
    contribution:
      "Designed and implemented the smart-triage OCR ingestion engine, LEDGAR Legal-BERT fine-tuning and scikit-learn evaluation, deterministic two-tier risk engine, metadata-filtered local RAG pipeline, and Streamlit dashboard.",
    technologies: ["Python", "PyTorch", "Hugging Face", "Legal-BERT", "ChromaDB", "Ollama (Llama 3.1 8B)", "PaddleOCR", "PyMuPDF", "Streamlit", "scikit-learn"],
    features: [
      "Offline, privacy-first digital & scanned PDF analysis",
      "Smart-triage ingestion: PyMuPDF with PaddleOCR fallback",
      "Legal-BERT fine-tuned across 100 LEDGAR clause categories",
      "Deterministic RED/AMBER/GREEN two-tier risk engine",
      "Local RAG with BGE embeddings, ChromaDB & Llama 3.1 8B",
      "Streamlit dashboard validated on 10 synthetic contracts"
    ],
    architecture: ["Digital/Scanned PDF", "PyMuPDF / PaddleOCR", "Legal-BERT (100 classes)", "Risk Engine (R/A/G)", "ChromaDB + Llama 3.1", "Streamlit UI"],
    metrics: [
      { value: "80.95%", label: "LEDGAR Accuracy (2,000 clauses)" },
      { value: "0.78", label: "Weighted F1 Score" },
      { value: "96%", label: "Page-Citation Grounding (50 Qs)" }
    ],
    caveat: "Evaluated on 2,000 held-out LEDGAR clauses (per-class precision, recall & confusion matrix via scikit-learn) and 50 RAG test questions across 10 synthetic contracts.",
    screenshotPath: "",
    githubUrl: "https://github.com/Deore-Ganesh/AI-Contract-Intelligence",
    liveUrl: "",
    demoType: "contract-ai"
  },
  {
    id: "drishtix-faceattend",
    index: "02",
    category: "cv",
    categoryLabel: "Computer Vision",
    accentColor: "emerald",
    title: "DrishtiX: Smart Attendance System",
    subtitle: "Face Recognition-Based Attendance · Flask · OpenCV · MySQL",
    shortDesc:
      "Browser-based real-time attendance system integrating live webcam capture, OpenCV face recognition, Flask REST APIs, MySQL persistence, and optional Nextcloud backup.",
    overview:
      "A browser-based real-time attendance platform integrating live webcam input, OpenCV and dlib face recognition, Flask REST endpoints, and MySQL storage with duplicate same-day prevention and an HTML/CSS attendance dashboard.",
    problem:
      "Manual roll calls are slow and error-prone, while naive recognition scripts struggle with unknown individuals, multiple faces in frame, or duplicate same-day records.",
    solution:
      "Developed Flask REST APIs to receive webcam frames and return recognition matches against enrolled photos, handling unknown and multi-face edge cases with MySQL persistence and optional Nextcloud backup synchronization.",
    implementation:
      "Browser webcam sends frames to Flask REST endpoints (client-server communication); OpenCV and face_recognition (dlib) match enrolled photos with edge-case debugging; MySQL stores and retrieves records with same-day duplicate prevention; HTML/CSS dashboard displays scanning and attendance history.",
    contribution:
      "Built the client-server Flask REST API layer, OpenCV/dlib matching pipeline with unknown & multi-face handling, MySQL schema and duplicate prevention, and the web attendance dashboard.",
    technologies: ["Python", "Flask", "REST APIs", "MySQL", "OpenCV", "face_recognition", "dlib", "HTML", "CSS"],
    features: [
      "Browser-based real-time webcam attendance capture",
      "Flask REST endpoints for frame processing & results",
      "Unknown face & multiple-face edge-case handling",
      "MySQL storage preventing duplicate same-day entries",
      "HTML/CSS dashboard for scanning & attendance history",
      "Optional Nextcloud backup synchronization"
    ],
    architecture: ["Webcam", "Flask REST API", "OpenCV / dlib", "Face Matching", "MySQL", "Dashboard & Backup"],
    metrics: [
      { value: "Real-Time", label: "Browser → Flask REST API" },
      { value: "Multi-Face", label: "& Unknown Face Handling" },
      { value: "1x / Day", label: "MySQL Duplicate Prevention" }
    ],
    caveat: "",
    screenshotPath: "",
    githubUrl: "https://github.com/Deore-Ganesh/ATTENDANCE-SYSTEM-USING-FACE-DETECTION-",
    liveUrl: "",
    demoType: "faceattend"
  },
  {
    id: "banking-analytics",
    index: "03",
    category: "data",
    categoryLabel: "Data Analytics",
    accentColor: "sky",
    title: "Banking Customer Analytics",
    subtitle: "Power BI · DAX · MySQL · Python",
    shortDesc:
      "Turns 3,000+ raw banking customer records into interactive dashboards covering loans, deposits, fees, and executive portfolio summaries.",
    overview:
      "Designed to turn raw transactional and customer banking tables into clear, decision-ready business intelligence. Data cleaning, preparation, and structured SQL storage feed a multi-page Power BI reporting experience built with custom DAX measures.",
    problem:
      "Raw banking customer records spread across loan, deposit, and fee attributes make it difficult for stakeholders to quickly evaluate portfolio trends, customer segments, or revenue contributors without manual spreadsheet queries.",
    solution:
      "Processed 3,000+ customer records using Python (Pandas, NumPy), organized relational data in MySQL, and built a structured four-page Power BI dashboard — Home, Loan Analysis, Deposit Analysis, and Summary — powered by DAX calculations.",
    implementation:
      "Data preprocessing and exploratory checks in Python (Pandas & NumPy); structured querying and aggregation in MySQL; data modeling, DAX KPI definitions, and interactive visual storytelling across four coordinated Power BI report pages.",
    contribution:
      "Handled data preparation, MySQL schema/query structuring, DAX measure creation, dashboard layout design, and business-oriented insight synthesis across all four report areas.",
    technologies: ["Python", "Pandas", "NumPy", "MySQL", "Power BI", "DAX"],
    features: [
      "Analyzed 3,000+ structured banking customer records",
      "Home page providing high-level portfolio orientation",
      "Loan Analysis view covering borrowing patterns & segments",
      "Deposit Analysis view examining balance distribution",
      "Fee analysis and revenue-related metric breakdowns",
      "Summary page consolidating executive business insights"
    ],
    architecture: ["Raw Banking Data", "Python (Pandas / NumPy)", "MySQL Database", "DAX Modeling", "Power BI Dashboards"],
    metrics: [
      { value: "3,000+", label: "Customer Records Analyzed" },
      { value: "4 Pages", label: "Home • Loan • Deposit • Summary" },
      { value: "DAX", label: "Interactive Business KPIs" }
    ],
    caveat: "",
    screenshotPath: "",
    githubUrl: "",
    liveUrl: "",
    demoType: "banking"
  },
  {
    id: "library-management",
    index: "04",
    category: "java",
    categoryLabel: "Java & SQL",
    accentColor: "amber",
    title: "Library Management System",
    subtitle: "Console-Based Java Application · JDBC · MySQL · OOP",
    shortDesc:
      "Modular Java/JDBC console application with UI, Service, Model, and Database layers, SQL-injection-safe PreparedStatements, and transactional commit/rollback.",
    overview:
      "Designed and built a console-based application in Java to handle book search, issuance, returns, and availability tracking using MySQL via JDBC for persistent storage.",
    problem:
      "Library record handling requires consistent issuance and return states, protection against malformed or malicious queries, and clean separation between user interaction and SQL persistence.",
    solution:
      "Structured the codebase into UI, Service, Model, and Database layers applying OOP principles, parameterized JDBC PreparedStatements for SQL-injection safety, and transactional commit/rollback for consistency.",
    implementation:
      "Interactive menu-driven console UI communicating through Service and Model classes down to a JDBC Database layer executing parameterized CRUD queries against MySQL with explicit commit and rollback handling.",
    contribution:
      "Designed the layered OOP architecture, implemented PreparedStatement queries and transactional integrity, and built the menu-driven real-time CRUD console workflow.",
    technologies: ["Java", "JDBC", "MySQL", "OOP", "Layered Architecture"],
    features: [
      "Book search, issuance, returns & availability tracking",
      "Clean UI, Service, Model & Database layered architecture",
      "Parameterized JDBC queries (PreparedStatement) against SQL injection",
      "Transactional commit & rollback for data consistency",
      "Interactive menu-driven console interface for CRUD operations"
    ],
    architecture: ["Console UI Layer", "Service Layer", "Model Layer", "JDBC Database Layer", "MySQL"],
    metrics: [
      { value: "4 Layers", label: "UI • Service • Model • DB" },
      { value: "Safe SQL", label: "PreparedStatement Protection" },
      { value: "ACID", label: "Commit & Rollback Transactions" }
    ],
    caveat: "",
    screenshotPath: "",
    githubUrl: "https://github.com/Deore-Ganesh/Library_management_system",
    liveUrl: "",
    demoType: "careerconnect"
  }
];

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getProjectIcon(type) {
  if (type === "banking") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`;
  }
  if (type === "faceattend") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="11" r="3"/><path d="M8.5 17a4.5 4.5 0 0 1 7 0"/></svg>`;
  }
  if (type === "contract-ai") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M8 11h6"/><path d="M11 8v6"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="14" x="3" y="5" rx="2"/><path d="M3 10h18"/><path d="M9 10v9"/></svg>`;
}

/* ---------- Live Animated Miniature UI Demos ---------- */
function getLiveMiniDemo(type) {
  if (type === "banking") {
    return `
      <div class="mini-demo demo-banking" aria-hidden="true">
        <div class="md-topbar">
          <div class="md-dots"><span></span><span></span><span></span></div>
          <span class="md-kpi-badge">3,000+ records</span>
        </div>
        <div class="md-tabs">
          <span class="md-tab md-tab-1">Home</span>
          <span class="md-tab md-tab-2">Loan</span>
          <span class="md-tab md-tab-3">Deposit</span>
          <span class="md-tab md-tab-4">Summary</span>
        </div>
        <div class="md-body">
          <div class="md-bars">
            <span class="md-bar md-bar-1"></span>
            <span class="md-bar md-bar-2"></span>
            <span class="md-bar md-bar-3"></span>
            <span class="md-bar md-bar-4"></span>
            <span class="md-bar md-bar-5"></span>
            <span class="md-bar md-bar-6"></span>
          </div>
          <svg class="md-spark" viewBox="0 0 110 48" fill="none">
            <path class="md-spark-line" d="M4 40 L24 28 L44 33 L64 18 L86 22 L106 8" stroke="#f5a623" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    `;
  }

  if (type === "faceattend") {
    return `
      <div class="mini-demo demo-face" aria-hidden="true">
        <div class="fa-frame">
          <span class="fa-corner tl"></span><span class="fa-corner tr"></span>
          <span class="fa-corner bl"></span><span class="fa-corner br"></span>
          <span class="fa-scan-line"></span>
          <div class="fa-head">
            <span class="fa-dot" style="top:36%;left:32%;"></span>
            <span class="fa-dot" style="top:36%;right:32%;"></span>
            <span class="fa-dot" style="bottom:28%;left:47%;"></span>
          </div>
        </div>
        <div class="fa-side">
          <div class="fa-mini-label">OpenCV · dlib</div>
          <div class="fa-status-chip">✓ Logged · 1x/day</div>
          <div class="fa-log-row"><span></span><em>MySQL synced</em></div>
          <div class="fa-log-row"><span></span><em>Multi-face OK</em></div>
        </div>
      </div>
    `;
  }

  if (type === "contract-ai") {
    return `
      <div class="mini-demo demo-contract" aria-hidden="true">
        <div class="ci-paper">
          <div class="ci-line short"></div>
          <div class="ci-line"></div>
          <div class="ci-line ci-clause-hl"><span>Indemnity clause</span></div>
          <div class="ci-line med"></div>
          <div class="ci-line"></div>
          <div class="ci-lens">
            <span class="ci-lens-ring"></span>
            <span class="ci-lens-handle"></span>
          </div>
        </div>
        <div class="ci-found-pill">✓ Source found · RAG</div>
      </div>
    `;
  }

  return `
    <div class="mini-demo demo-career" aria-hidden="true">
      <div class="cc-grid">
        <div class="cc-mod cc-mod-1"><strong>Student</strong><span>Profiles</span></div>
        <div class="cc-mod cc-mod-2"><strong>Alumni</strong><span>Network</span></div>
        <div class="cc-mod cc-mod-3"><strong>Admin</strong><span>Control</span></div>
      </div>
      <div class="cc-bus">
        <span class="cc-packet"></span>
      </div>
      <div class="cc-db">Java Application &nbsp;•&nbsp; MySQL</div>
    </div>
  `;
}

/* ---------- Render Editorial Selected Work Rows ---------- */
function renderProjects() {
  const list = document.getElementById("projectsGrid");
  if (!list || !Array.isArray(window.PORTFOLIO_PROJECTS)) return;

  list.innerHTML = window.PORTFOLIO_PROJECTS.map((p, idx) => {
    const thumb = p.screenshotPath
      ? `<div class="work-thumb work-thumb-img"><img src="${escapeHtml(p.screenshotPath)}" alt="${escapeHtml(p.title)} screenshot" loading="lazy" /></div>`
      : `<div class="work-thumb">${getLiveMiniDemo(p.demoType)}</div>`;

    const metaTags = p.technologies
      .slice(0, 5)
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join("");

    const extraCount = p.technologies.length > 5 ? `<span class="tag">+${p.technologies.length - 5}</span>` : "";

    return `
      <article class="work-row reveal reveal-delay-${(idx % 2) + 1}" data-category="${escapeHtml(p.category)}" data-accent="${escapeHtml(p.accentColor)}" role="button" tabindex="0" data-open-project="${escapeHtml(p.id)}" aria-label="Open case study for ${escapeHtml(p.title)}">
        <div class="work-row-left">
          <div class="work-icon">${getProjectIcon(p.demoType)}</div>
          <div class="work-copy">
            <div class="work-meta-top">
              <span class="work-num">${escapeHtml(p.index)}</span>
              <span class="work-cat">${escapeHtml(p.categoryLabel)}</span>
            </div>
            <h3 class="work-title">
              <span>${escapeHtml(p.title)}</span>
              <span class="work-arrow" aria-hidden="true">↗</span>
            </h3>
            <p class="work-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="tag-row" style="margin-top: 12px;">${metaTags}${extraCount}</div>
          </div>
        </div>
        ${thumb}
      </article>
    `;
  }).join("");

  list.querySelectorAll("[data-open-project]").forEach((row) => {
    row.addEventListener("click", () => {
      openProjectModal(row.getAttribute("data-open-project"));
    });
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(row.getAttribute("data-open-project"));
      }
    });
  });
}

/* ---------- Project Category Filter ---------- */
function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      buttons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });

      document.querySelectorAll(".work-row").forEach((row) => {
        const show = filter === "all" || row.getAttribute("data-category") === filter;
        row.classList.toggle("is-hidden", !show);
        if (show) row.classList.add("is-visible");
      });
    });
  });
}

/* ---------- Project Detail Modal ---------- */
let lastFocusedElement = null;

function openProjectModal(projectId) {
  const project = window.PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
  const overlay = document.getElementById("projectModal");
  const content = document.getElementById("projectModalContent");
  if (!project || !overlay || !content) return;

  lastFocusedElement = document.activeElement;

  const visual = project.screenshotPath
    ? `<img src="${escapeHtml(project.screenshotPath)}" alt="${escapeHtml(project.title)} preview" />`
    : `<div class="modal-demo-stage">${getLiveMiniDemo(project.demoType)}</div>`;

  const flowMarkup = project.architecture
    .map((step, i) =>
      i < project.architecture.length - 1
        ? `<span class="arch-node">${escapeHtml(step)}</span><span class="arch-arrow" aria-hidden="true">→</span>`
        : `<span class="arch-node">${escapeHtml(step)}</span>`
    )
    .join("");

  const metricsMarkup = project.metrics
    .map(
      (m) => `
        <div class="modal-metric-box">
          <div class="modal-metric-val">${escapeHtml(m.value)}</div>
          <div class="modal-metric-lbl">${escapeHtml(m.label)}</div>
        </div>`
    )
    .join("");

  const featuresMarkup = project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("");
  const techMarkup = project.technologies.map((t) => `<span class="tag tag-accent">${escapeHtml(t)}</span>`).join("");

  content.innerHTML = `
    <div class="modal-header">
      <div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
          <span class="badge badge-blue">${escapeHtml(project.categoryLabel)}</span>
          <span class="badge badge-neutral">Case Study ${escapeHtml(project.index)}</span>
        </div>
        <h3 class="modal-title" id="projectModalTitle">${escapeHtml(project.title)}</h3>
        <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);margin-top:3px;">${escapeHtml(project.subtitle)}</p>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="Close project details">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>

    <div class="modal-body">
      <div class="modal-preview-frame">${visual}</div>

      <div class="modal-section">
        <h4>Overview</h4>
        <p>${escapeHtml(project.overview)}</p>
      </div>

      <div class="modal-two-col">
        <div class="modal-box modal-section">
          <h4>Problem Statement</h4>
          <p>${escapeHtml(project.problem)}</p>
        </div>
        <div class="modal-box modal-section">
          <h4>Solution</h4>
          <p>${escapeHtml(project.solution)}</p>
        </div>
      </div>

      <div class="modal-section">
        <h4>System Architecture &amp; Workflow</h4>
        <div class="arch-flow">${flowMarkup}</div>
      </div>

      <div class="modal-two-col">
        <div class="modal-box modal-section">
          <h4>Technical Implementation</h4>
          <p>${escapeHtml(project.implementation)}</p>
        </div>
        <div class="modal-box modal-section">
          <h4>My Contribution</h4>
          <p>${escapeHtml(project.contribution)}</p>
        </div>
      </div>

      <div class="modal-section">
        <h4>Key Features</h4>
        <ul class="modal-list">${featuresMarkup}</ul>
      </div>

      <div class="modal-section">
        <h4>Metrics &amp; Verification Context</h4>
        <div class="modal-metrics-grid">${metricsMarkup}</div>
        ${project.caveat ? `<div class="modal-caveat">${escapeHtml(project.caveat)}</div>` : ""}
      </div>

      <div class="modal-section">
        <h4>Technology Stack</h4>
        <div class="tag-row">${techMarkup}</div>
      </div>
    </div>

    <div class="modal-footer">
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        ${
          project.githubUrl
            ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-shine">View GitHub Repository ↗</a>`
            : ""
        }
        ${
          project.liveUrl
            ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Open Live Demo ↗</a>`
            : ""
        }
      </div>
      <button type="button" class="btn btn-ghost" data-close-modal>Close</button>
    </div>
  `;

  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  content.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });

  const closeBtn = content.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeAllModals() {
  document.querySelectorAll(".modal-overlay.is-open").forEach((overlay) => {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
  });
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

window.openProjectModal = openProjectModal;
window.closeAllModals = closeAllModals;

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initProjectFilters();
});

/**
 * ============================================================================
 * GANESH DEORE PORTFOLIO — MAIN APPLICATION LOGIC
 * Handles pull-cord Dark/Light theme toggle, portrait speech bubble, proof bar
 * stat dialogs, config hydration, resume downloads, certs & contact validation.
 * ============================================================================
 */

(function () {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Toast Notifications ---------- */
  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.setAttribute("role", "status");
    const color =
      type === "success" ? "#34d399" : type === "warn" ? "#f5a623" : "#38bdf8";

    toast.innerHTML = `
      <span style="width:8px;height:8px;border-radius:50%;background:${color};margin-top:6px;flex-shrink:0;"></span>
      <span>${esc(message)}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(12px)";
      toast.style.transition = "opacity 220ms ease, transform 220ms ease";
      setTimeout(() => toast.remove(), 250);
    }, 3600);
  }

  window.showPortfolioToast = showToast;

  /* ---------- Pull-Cord Dark / Light Theme Switch ---------- */
  function initThemePullCord() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("themeToggle");
    const cordBtn = document.getElementById("pullCordBtn");
    const cordWrap = document.getElementById("pullCordWrap");

    const saved = localStorage.getItem("gd-theme");
    const initial = saved === "light" ? "light" : "dark";
    root.setAttribute("data-theme", initial);

    function applyTheme(next) {
      root.setAttribute("data-theme", next);
      localStorage.setItem("gd-theme", next);
      if (toggleBtn) toggleBtn.setAttribute("aria-pressed", String(next === "light"));
      if (typeof window.refreshAtmospherePalette === "function") {
        window.refreshAtmospherePalette();
      }
    }

    function flipTheme(animateCord = false) {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      if (animateCord && cordWrap) {
        cordWrap.classList.remove("is-pulling");
        void cordWrap.offsetWidth;
        cordWrap.classList.add("is-pulling");
        setTimeout(() => cordWrap.classList.remove("is-pulling"), 600);
      }
      applyTheme(next);
    }

    applyTheme(initial);

    if (toggleBtn) toggleBtn.addEventListener("click", () => flipTheme(true));
    if (cordBtn) cordBtn.addEventListener("click", () => flipTheme(true));
  }

  /* ---------- Kinetic Split Name Characters ---------- */
  function initKineticName() {
    const el = document.getElementById("heroKineticName");
    if (!el) return;
    const text = el.getAttribute("data-name") || "Ganesh Deore";
    let idx = 0;

    el.innerHTML = text
      .split("")
      .map((ch) => {
        if (ch === " ") return `<span class="hv-space" aria-hidden="true"> </span>`;
        const span = `<span class="hv-ch" style="--i:${idx};">${esc(ch)}</span>`;
        idx++;
        return span;
      })
      .join("") + `<span class="hero-wave" aria-hidden="true">👋</span>`;
    el.setAttribute("aria-label", text);
  }

  /* ---------- Interactive Portrait Speech Bubble (Hover + Click) ---------- */
  function initPortraitBubble() {
    const stage = document.getElementById("profileStage");
    const bubble = document.getElementById("portraitBubble");
    const card = stage ? stage.querySelector(".profile-card") : null;
    if (!stage || !bubble) return;

    let timer = null;

    function showBubble(msg, autoHideMs = 0) {
      bubble.textContent = msg;
      bubble.classList.add("is-visible");
      clearTimeout(timer);
      if (autoHideMs > 0) {
        timer = setTimeout(() => bubble.classList.remove("is-visible"), autoHideMs);
      }
    }

    function hideBubble() {
      clearTimeout(timer);
      bubble.classList.remove("is-visible");
    }

    function leanToward(el) {
      if (!card || !el || window.matchMedia("(pointer: coarse)").matches) return;
      const pr = stage.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, ((er.left + er.width / 2) - (pr.left + pr.width / 2)) / 650));
      const dy = Math.max(-1, Math.min(1, ((er.top + er.height / 2) - (pr.top + pr.height / 2)) / 500));
      card.style.transform = `perspective(900px) rotateY(${(dx * 8).toFixed(2)}deg) rotateX(${(-dy * 6).toFixed(2)}deg) translate3d(${(dx * 6).toFixed(1)}px, ${(dy * 4).toFixed(1)}px, 0)`;
    }

    function resetLean() {
      if (card) card.style.transform = "";
    }

    // Hover & click on the portrait itself
    const portraitLines = [
      "Hi, I'm Ganesh — Computer Engineering student building software & analytics.",
      "Hover over Projects, Resume, or the menu above!",
      "Try pulling the light cord in the top-right corner."
    ];
    let pIdx = 0;

    stage.addEventListener("mouseenter", () => {
      showBubble(portraitLines[0]);
    });
    stage.addEventListener("mouseleave", () => {
      hideBubble();
      resetLean();
    });
    stage.addEventListener("click", () => {
      pIdx = (pIdx + 1) % portraitLines.length;
      showBubble(portraitLines[pIdx], 3800);
    });

    // Wire hover gaze-left toward the left hero intro section (exact screenshot region)
    const introZone = document.getElementById("heroIntroZone");
    const lookLeftImg = document.getElementById("profileLookLeft");
    if (introZone && lookLeftImg) {
      introZone.addEventListener("mouseenter", () => {
        lookLeftImg.classList.add("is-looking-left");
        leanToward(introZone);
      });
      introZone.addEventListener("mouseleave", () => {
        lookLeftImg.classList.remove("is-looking-left");
        resetLean();
      });
      // Also look left smoothly when keyboard-focusing any hero CTA inside the intro zone
      introZone.addEventListener("focusin", () => lookLeftImg.classList.add("is-looking-left"));
      introZone.addEventListener("focusout", (e) => {
        if (!introZone.contains(e.relatedTarget)) {
          lookLeftImg.classList.remove("is-looking-left");
          resetLean();
        }
      });
    }

    // Clean concise video-style speech popups when hovering buttons & nav pills
    const triggers = [
      { sel: "a[href='#projects'], .nav-link[href='#projects']", msg: "Here's what I've built." },
      { sel: "[data-resume-btn]", msg: "Grab my latest resume PDF." },
      { sel: ".nav-link[href='#skills']", msg: "My AI, Python & data stack." },
      { sel: ".nav-link[href='#certifications']", msg: "HackerRank, IIT Bombay & IIT Indore." },
      { sel: ".nav-link[href='#achievements']", msg: "Leadership, speaking & ICITCBT'26." },
      { sel: ".nav-link[href='#education']", msg: "B.Tech CE at NMIMS '27." },
      { sel: ".nav-link[href='#contact'], a.btn[href='#contact']", msg: "Let's build together!" },
      { sel: ".nav-link[href='#experience']", msg: "Open to roles & internships." },
      { sel: "#themeToggle, #pullCordBtn", msg: "Pull to switch lights!" }
    ];

    triggers.forEach(({ sel, msg }) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.addEventListener("mouseenter", () => {
          showBubble(msg);
          leanToward(el);
        });
        el.addEventListener("mouseleave", () => {
          hideBubble();
          resetLean();
        });
        el.addEventListener("focus", () => showBubble(msg));
        el.addEventListener("blur", hideBubble);
      });
    });
  }

  /* ---------- Proof Bar Interactive Stat Dialogs ---------- */
  function initProofBarDialogs() {
    const details = {
      banking: {
        badge: "Local RAG Metric",
        title: "96% Page-Citation Grounding",
        summary: "Achieved 96% page-citation grounding across 50 test questions using BGE embeddings in ChromaDB (metadata-filtered search) paired with Llama 3.1 8B via Ollama.",
        steps: ["BGE Embeddings", "ChromaDB", "Llama 3.1 8B"],
        actionLabel: "View Contract AI Case Study",
        actionProject: "ai-contract-intelligence"
      },
      projects: {
        badge: "LEDGAR Evaluation",
        title: "80.95% Accuracy · 0.78 Weighted F1",
        summary: "Fine-tuned Legal-BERT (PyTorch, Hugging Face) across 100 LEDGAR clause categories evaluated on 2,000 held-out clauses with scikit-learn precision, recall & confusion matrix analysis.",
        steps: ["PyTorch", "Legal-BERT", "2,000 Clauses"],
        actionLabel: "View Case Study",
        actionProject: "ai-contract-intelligence"
      },
      research: {
        badge: "Conference Acceptance",
        title: "ICITCBT'26 · Paper ID 307",
        summary: "Research work connected to AI Contract Intelligence accepted at ICITCBT'26. Explicitly presented as conference acceptance (separate from final publication).",
        steps: ["Legal-BERT", "RAG Pipeline", "Accepted"],
        actionLabel: "Go to Achievements",
        actionHref: "#achievements"
      },
      sqlcert: {
        badge: "Verified Certification",
        title: "HackerRank — SQL (Advanced)",
        summary: "Passed the HackerRank SQL (Advanced) skill certification test on 02 Aug, 2026 (Credential ID: 5EF403A5540E).",
        steps: ["HackerRank", "SQL (Advanced)", "Verified"],
        actionLabel: "Verify Certificate ↗",
        actionExternal: "https://www.hackerrank.com/certificates/5ef403a5540e"
      }
    };

    document.querySelectorAll("[data-stat-popup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-stat-popup");
        const data = details[key];
        const overlay = document.getElementById("statModal");
        const content = document.getElementById("statModalContent");
        if (!data || !overlay || !content) return;

        const pipe = data.steps
          .map((s, i) =>
            i < data.steps.length - 1
              ? `<span class="arch-node">${esc(s)}</span><span class="arch-arrow">→</span>`
              : `<span class="arch-node">${esc(s)}</span>`
          )
          .join("");

        const actionHtml = data.actionProject
          ? `<button type="button" class="btn btn-primary btn-sm btn-shine" id="statActionBtn">${esc(data.actionLabel)}</button>`
          : data.actionExternal
            ? `<a href="${esc(data.actionExternal)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-shine">${esc(data.actionLabel)}</a>`
            : `<a href="${esc(data.actionHref)}" class="btn btn-primary btn-sm btn-shine" id="statActionBtn">${esc(data.actionLabel)}</a>`;

        content.innerHTML = `
          <div class="modal-header">
            <div>
              <span class="badge badge-blue" style="margin-bottom:6px;">${esc(data.badge)}</span>
              <h3 class="modal-title">${esc(data.title)}</h3>
            </div>
            <button type="button" class="modal-close" data-close-modal aria-label="Close highlight">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div class="modal-body">
            <p style="font-size:0.95rem;color:var(--text-secondary);line-height:1.7;">${esc(data.summary)}</p>
            <div class="arch-flow">${pipe}</div>
          </div>
          <div class="modal-footer">
            ${actionHtml}
            <button type="button" class="btn btn-ghost" data-close-modal>Close</button>
          </div>
        `;

        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");

        content.querySelectorAll("[data-close-modal]").forEach((el) => {
          el.addEventListener("click", window.closeAllModals);
        });

        const actionBtn = document.getElementById("statActionBtn");
        if (actionBtn) {
          actionBtn.addEventListener("click", () => {
            window.closeAllModals();
            if (data.actionProject && typeof window.openProjectModal === "function") {
              setTimeout(() => window.openProjectModal(data.actionProject), 120);
            }
          });
        }
      });
    });
  }

  /* ---------- Inline SVG Icons ---------- */
  function getIconSvg(name) {
    const icons = {
      mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,
      "file-text": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
      users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
      shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`
    };
    return icons[name] || icons.award;
  }

  /* ---------- Profile Photo & Natural Eye Blinking ---------- */
  function initProfilePhoto() {
    const img = document.getElementById("profilePhoto");
    const lookLeftImg = document.getElementById("profileLookLeft");
    const blinkImg = document.getElementById("profileBlink");
    const placeholder = document.getElementById("profilePlaceholder");
    if (!img || !placeholder) return;

    if (cfg.profile.photoAvailable && cfg.profile.photoPath) {
      img.onload = () => {
        img.classList.add("is-loaded");
        placeholder.style.display = "none";
      };
      img.onerror = () => {
        img.classList.remove("is-loaded");
        if (lookLeftImg) lookLeftImg.style.display = "none";
        if (blinkImg) blinkImg.style.display = "none";
        placeholder.style.display = "flex";
      };
      img.src = cfg.profile.photoPath;
      if (lookLeftImg && cfg.profile.lookLeftPath) {
        lookLeftImg.src = cfg.profile.lookLeftPath;
      }
      if (blinkImg && cfg.profile.blinkPath) {
        blinkImg.src = cfg.profile.blinkPath;
      }
    }

    // Natural randomized eye blink loop (respects reduced motion)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (blinkImg && !reduceMotion) {
      let blinkTimer = null;

      function doBlink(durationMs = 120) {
        if (document.hidden) return;
        blinkImg.classList.add("is-blinking");
        setTimeout(() => blinkImg.classList.remove("is-blinking"), durationMs);
      }

      function scheduleNextBlink() {
        const delay = 2800 + Math.random() * 2600;
        blinkTimer = setTimeout(() => {
          doBlink(115 + Math.random() * 35);
          // Occasional natural double-blink
          if (Math.random() < 0.24) {
            setTimeout(() => doBlink(105), 240);
          }
          scheduleNextBlink();
        }, delay);
      }

      // First gentle blink soon after landing so visitors immediately notice the alive portrait
      setTimeout(() => doBlink(135), 1600);
      scheduleNextBlink();

      // Blink gracefully when hovering the portrait card for an extra lifelike response
      const stage = document.getElementById("profileStage");
      if (stage) {
        stage.addEventListener("mouseenter", () => {
          setTimeout(() => doBlink(120), 220);
        });
      }

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) clearTimeout(blinkTimer);
        else scheduleNextBlink();
      });
    }
  }

  /* ---------- Render Experience ---------- */
  function renderExperience() {
    const container = document.getElementById("experienceTimeline");
    if (!container) return;

    if (!cfg.experience || !cfg.experience.length) {
      container.innerHTML = `
        <article class="card exp-card reveal" style="border-style:dashed;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
            <div>
              <span class="badge badge-emerald" style="margin-bottom:10px;">Open to Opportunities</span>
              <h3 class="exp-role">Seeking Software Engineering &amp; Data Analytics Roles</h3>
              <p style="font-size:0.93rem;color:var(--text-muted);margin-top:6px;max-width:60ch;">
                Currently focusing on project-driven engineering, research, and undergraduate coursework at SVKM's NMIMS. Verified internship and work experience entries will appear here as completed.
              </p>
            </div>
            <a href="#contact" class="btn btn-secondary btn-sm">Get in touch</a>
          </div>
        </article>`;
      return;
    }

    container.innerHTML = cfg.experience
      .map(
        (exp, idx) => `
        <article class="timeline-item reveal reveal-delay-${(idx % 2) + 1}">
          <span class="timeline-marker" aria-hidden="true"></span>
          <div class="card exp-card">
            <div class="exp-header">
              <div>
                <h3 class="exp-role">${esc(exp.role)}</h3>
                <div class="exp-org">${esc(exp.organization)}</div>
              </div>
              <div class="exp-meta">
                <span>${esc(exp.duration)}</span>
                <span>${esc(exp.location)}</span>
                ${
                  exp.verified
                    ? `<span class="badge badge-emerald">Verified</span>`
                    : `<span class="badge badge-amber">Placeholder — Update in js/config.js</span>`
                }
              </div>
            </div>
            <div class="exp-body">
              <p>${esc(exp.summary)}</p>
              <ul class="exp-list">
                ${exp.responsibilities.map((r) => `<li>${esc(r)}</li>`).join("")}
              </ul>
              ${exp.outcomes ? `<p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px;"><strong style="color:var(--text-secondary);">Outcomes:</strong> ${esc(exp.outcomes)}</p>` : ""}
            </div>
            <div class="exp-footer">
              <div class="tag-row">
                ${exp.skills.map((s) => `<span class="tag tag-accent">${esc(s)}</span>`).join("")}
              </div>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------- Render Research ---------- */
  function renderResearch() {
    const container = document.getElementById("researchContainer");
    if (!container) return;
    const r = cfg.research;

    const pdfBtn = r.pdfAvailable && r.pdfPath
      ? `<a href="${esc(r.pdfPath)}" target="_blank" rel="noopener noreferrer" download class="btn btn-primary btn-sm btn-shine">Download Paper PDF</a>`
      : `<button type="button" class="btn btn-secondary btn-sm" id="researchPdfPending">Paper PDF Pending</button>`;

    const doiBtn = r.doiUrl
      ? `<a href="${esc(r.doiUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Official Publication / DOI</a>`
      : `<span class="placeholder-note">DOI / proceedings link pending publication</span>`;

    container.innerHTML = `
      <article class="card research-card reveal">
        <div>
          <div class="research-status-row">
            <span class="badge badge-violet">${esc(r.status)}</span>
            <span class="badge badge-blue">${esc(r.conference)}</span>
            <span class="badge badge-neutral">Paper ID: ${esc(r.paperId)}</span>
          </div>
          <h3 class="research-title">${esc(r.title)}</h3>
          <p class="research-authors"><strong>Authors:</strong> ${esc(r.authors)}</p>
          <div class="research-abstract">
            <div class="research-abstract-label">Abstract</div>
            <p>${esc(r.abstract)}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
            ${pdfBtn}
            ${doiBtn}
          </div>
          <p style="margin-top:14px;font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);">${esc(r.statusNote)}</p>
        </div>

        <aside class="research-sidebar" aria-label="Publication metadata">
          <div class="research-meta-item">
            <span class="rm-label">Conference</span>
            <span class="rm-value">${esc(r.conference)}</span>
          </div>
          <div class="research-meta-item">
            <span class="rm-label">Paper ID</span>
            <span class="rm-value">${esc(r.paperId)}</span>
          </div>
          <div class="research-meta-item">
            <span class="rm-label">Research Area</span>
            <span class="rm-value">${esc(r.topicArea)}</span>
          </div>
          <div class="research-meta-item">
            <span class="rm-label">Status</span>
            <span class="rm-value" style="color:var(--accent-violet);">Accepted (Not Yet Final Published)</span>
          </div>
          <div class="research-meta-item">
            <span class="rm-label">Date</span>
            <span class="rm-value">${esc(r.publicationDate)}</span>
          </div>
        </aside>
      </article>
    `;

    const pendingBtn = document.getElementById("researchPdfPending");
    if (pendingBtn) {
      pendingBtn.addEventListener("click", () => {
        showToast("Add your paper PDF to assets/documents/ and set research.pdfAvailable = true in js/config.js.", "warn");
      });
    }
  }

  /* ---------- Render Certifications ---------- */
  function renderCertifications() {
    const grid = document.getElementById("certsGrid");
    if (!grid) return;

    grid.innerHTML = cfg.certifications
      .map(
        (cert, idx) => `
        <article class="card cert-card ${cert.verified ? "" : "is-template"} reveal reveal-delay-${(idx % 3) + 1}">
          <div class="cert-head">
            <div class="cert-icon">${getIconSvg("shield")}</div>
            ${
              cert.verified
                ? `<span class="badge badge-emerald">Verified</span>`
                : `<span class="badge badge-amber">Placeholder Slot</span>`
            }
          </div>
          <div>
            <h3 class="cert-title">${esc(cert.title)}</h3>
            <p class="cert-issuer">${esc(cert.issuer)}</p>
          </div>
          <div class="cert-meta">
            <span>Date: ${esc(cert.date)}</span>
            ${cert.credentialId ? `<span>ID: ${esc(cert.credentialId)}</span>` : ""}
          </div>
          <div class="cert-actions">
            ${
              cert.verified && cert.filePath
                ? `<button type="button" class="btn btn-secondary btn-sm" data-view-cert="${idx}">View Certificate</button>`
                : ""
            }
            ${
              cert.verified && cert.verifyUrl
                ? `<a href="${esc(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-shine">Verify on HackerRank ↗</a>`
                : !cert.verified
                  ? `<span class="placeholder-note">Add PDF/image in assets/certificates/</span>`
                  : ""
            }
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll("[data-view-cert]").forEach((btn) => {
      btn.addEventListener("click", () => openCertModal(Number(btn.getAttribute("data-view-cert"))));
    });
  }

  function openCertModal(index) {
    const cert = cfg.certifications[index];
    const overlay = document.getElementById("certModal");
    const content = document.getElementById("certModalContent");
    if (!cert || !overlay || !content) return;

    const viewer =
      cert.fileType === "image"
        ? `<img src="${esc(cert.filePath)}" alt="${esc(cert.title)} certificate" style="width:100%;border-radius:8px;border:1px solid var(--border-subtle);" />`
        : `<iframe class="cert-viewer-frame" src="${esc(cert.filePath)}" title="${esc(cert.title)} PDF preview"></iframe>`;

    content.innerHTML = `
      <div class="modal-header">
        <div>
          <h3 class="modal-title">${esc(cert.title)}</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-top:3px;">${esc(cert.issuer)} · ${esc(cert.date)}</p>
        </div>
        <button type="button" class="modal-close" data-close-modal aria-label="Close certificate preview">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="modal-body">${viewer}</div>
      <div class="modal-footer">
        <a href="${esc(cert.filePath)}" download class="btn btn-primary btn-sm">Download Certificate</a>
        <button type="button" class="btn btn-ghost" data-close-modal>Close</button>
      </div>
    `;

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    content.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", window.closeAllModals);
    });
  }

  /* ---------- Render Achievements ---------- */
  function renderAchievements() {
    const grid = document.getElementById("achievementsGrid");
    if (!grid) return;

    grid.innerHTML = cfg.achievements
      .map(
        (ach, idx) => `
        <article class="card achievement-card reveal reveal-delay-${(idx % 2) + 1}">
          <div class="ach-icon">${getIconSvg(ach.icon)}</div>
          <div class="ach-content">
            <div class="ach-category">${esc(ach.category)} · ${esc(ach.period)}</div>
            <h4>${esc(ach.title)}</h4>
            <p>${esc(ach.description)}</p>
            ${
              ach.note
                ? `<span class="placeholder-note">${esc(ach.note)}</span>`
                : `<span class="badge badge-emerald">Verified</span>`
            }
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------- Render Education ---------- */
  function renderEducation() {
    const container = document.getElementById("educationContainer");
    if (!container) return;
    const e = cfg.education;

    const priorHtml = Array.isArray(e.priorEducation) && e.priorEducation.length
      ? `
        <div class="edu-coursework">
          <div class="edu-coursework-label">Prior Education</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;">
            ${e.priorEducation.map((p) => `
              <div style="padding:12px 14px;border-radius:10px;background:rgba(148,163,184,0.06);border:1px solid var(--border-subtle);">
                <div style="font-weight:600;font-size:0.88rem;color:var(--text-primary);">${esc(p.level)}</div>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">${esc(p.school)}</div>
                <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-sky);margin-top:4px;">${esc(p.period)} · ${esc(p.score)}</div>
              </div>
            `).join("")}
          </div>
        </div>`
      : "";

    container.innerHTML = `
      <article class="card education-card reveal">
        <div>
          <span class="badge badge-blue" style="margin-bottom:14px;">Undergraduate Degree</span>
          <h3 class="edu-degree">${esc(e.degree)}</h3>
          <div class="edu-institution">${esc(e.institution)}</div>
          <div class="edu-school">${esc(e.school)}</div>
          <div class="edu-meta-row">
            <span>Duration: <strong style="color:var(--text-primary);">${esc(e.graduationYear)}</strong></span>
            <span>Location: <strong style="color:var(--text-primary);">${esc(e.location)}</strong></span>
          </div>
          <div class="edu-coursework">
            <div class="edu-coursework-label">Relevant Core Coursework</div>
            <div class="tag-row">
              ${e.coursework.map((c) => `<span class="tag">${esc(c)}</span>`).join("")}
            </div>
          </div>
          ${priorHtml}
        </div>

        <aside class="edu-side-panel">
          <div>
            <div class="edu-stat-big">2027</div>
            <div class="edu-stat-label">Expected Graduation</div>
          </div>
          <div style="height:1px;background:var(--border-subtle);"></div>
          <div>
            <div class="edu-stat-label">Campus Location</div>
            <p style="font-size:0.9rem;color:var(--text-primary);font-weight:500;margin-top:4px;">${esc(e.location)}</p>
          </div>
        </aside>
      </article>
    `;
  }

  /* ---------- Hydrate Contact & Socials ---------- */
  function initContactAndSocials() {
    const c = cfg.contact;
    const emailDisplay = document.getElementById("contactEmailDisplay");
    const emailCopyBtn = document.getElementById("copyEmailBtn");
    const phoneDisplay = document.getElementById("contactPhoneDisplay");
    const linkedinDisplay = document.getElementById("contactLinkedinDisplay");
    const linkedinAction = document.getElementById("contactLinkedinAction");
    const githubDisplay = document.getElementById("contactGithubDisplay");
    const githubAction = document.getElementById("contactGithubAction");
    const locationDisplay = document.getElementById("contactLocationDisplay");

    if (locationDisplay) locationDisplay.textContent = c.location;

    if (emailDisplay) {
      emailDisplay.innerHTML = c.email
        ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`
        : `<span class="placeholder-note">${esc(c.emailPlaceholder)}</span>`;
    }

    if (emailCopyBtn) {
      emailCopyBtn.addEventListener("click", () => {
        if (!c.email) {
          showToast("Add your real email in js/config.js (contact.email) to enable copying.", "warn");
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(c.email)
            .then(() => showToast("Email address copied to clipboard.", "success"))
            .catch(() => showToast(`Email: ${c.email}`, "info"));
        } else {
          showToast(`Email: ${c.email}`, "info");
        }
      });
    }

    if (phoneDisplay) {
      phoneDisplay.innerHTML = c.phone
        ? `<a href="tel:${esc(c.phone.replace(/\s+/g, ""))}">${esc(c.phone)}</a>`
        : `<span class="placeholder-note">${esc(c.phonePlaceholder)}</span>`;
    }

    if (linkedinDisplay) {
      if (c.linkedin) {
        linkedinDisplay.innerHTML = `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener noreferrer">${esc(c.linkedin.replace(/^https?:\/\/(www\.)?/, ""))}</a>`;
        if (linkedinAction) {
          linkedinAction.href = c.linkedin;
          linkedinAction.target = "_blank";
          linkedinAction.rel = "noopener noreferrer";
          linkedinAction.style.display = "inline-flex";
        }
      } else {
        linkedinDisplay.innerHTML = `<span class="placeholder-note">${esc(c.linkedinLabel)}</span>`;
        if (linkedinAction) linkedinAction.style.display = "none";
      }
    }

    if (githubDisplay && c.github) {
      githubDisplay.innerHTML = `<a href="${esc(c.github)}" target="_blank" rel="noopener noreferrer">${esc(c.github.replace(/^https?:\/\//, ""))}</a>`;
      if (githubAction) githubAction.href = c.github;
    }

    document.querySelectorAll("[data-social='email']").forEach((el) => {
      if (c.email) el.href = `mailto:${c.email}`;
      else {
        el.addEventListener("click", (ev) => {
          ev.preventDefault();
          showToast("Add your email address inside js/config.js to activate this link.", "warn");
        });
      }
    });

    document.querySelectorAll("[data-social='linkedin']").forEach((el) => {
      if (c.linkedin) {
        el.href = c.linkedin;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else {
        el.addEventListener("click", (ev) => {
          ev.preventDefault();
          showToast("Add your LinkedIn URL inside js/config.js to activate this link.", "warn");
        });
      }
    });

    document.querySelectorAll("[data-social='github']").forEach((el) => {
      if (c.github) {
        el.href = c.github;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    });
  }

  /* ---------- Resume Buttons ---------- */
  function initResumeButtons() {
    document.querySelectorAll("[data-resume-btn]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (cfg.resume.available && cfg.resume.path) {
          btn.setAttribute("href", cfg.resume.path);
          btn.setAttribute("download", cfg.resume.filename || "Ganesh_Deore_Resume.pdf");
          return;
        }
        e.preventDefault();
        showToast(
          "Resume PDF not added yet. Place Ganesh_Deore_Resume.pdf in assets/documents/ and set resume.available = true in js/config.js.",
          "warn"
        );
      });
    });
  }

  /* ---------- Mobile Menu ---------- */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileNav");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    }

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        if (typeof window.closeAllModals === "function") window.closeAllModals();
      }
    });
  }

  function initModalBackdrop() {
    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay && typeof window.closeAllModals === "function") {
          window.closeAllModals();
        }
      });
    });
  }

  /* ---------- Contact Form Validation & Formspree ---------- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const feedback = document.getElementById("formFeedback");
    const submitBtn = document.getElementById("contactSubmitBtn");
    const fields = {
      name: document.getElementById("contactName"),
      email: document.getElementById("contactEmail"),
      subject: document.getElementById("contactSubject"),
      message: document.getElementById("contactMessage"),
      honeypot: document.getElementById("contactWebsite")
    };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(key, msg) {
      const input = fields[key];
      const err = document.getElementById(`err-${key}`);
      if (input) input.classList.toggle("is-invalid", Boolean(msg));
      if (err) err.textContent = msg || "";
    }

    function showFeedback(text, kind) {
      if (!feedback) return;
      feedback.className = `form-feedback is-visible ${kind}`;
      feedback.textContent = text;
    }

    function validate() {
      let valid = true;
      if (fields.name.value.trim().length < 2) { setFieldError("name", "Please enter your full name."); valid = false; } else setFieldError("name", "");
      if (!emailRegex.test(fields.email.value.trim())) { setFieldError("email", "Please enter a valid email address."); valid = false; } else setFieldError("email", "");
      if (fields.subject.value.trim().length < 3) { setFieldError("subject", "Please enter a short subject."); valid = false; } else setFieldError("subject", "");
      if (fields.message.value.trim().length < 10) { setFieldError("message", "Please include a message (at least 10 characters)."); valid = false; } else setFieldError("message", "");
      return valid;
    }

    Object.keys(fields).forEach((k) => {
      if (k === "honeypot" || !fields[k]) return;
      fields[k].addEventListener("input", () => setFieldError(k, ""));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (fields.honeypot && fields.honeypot.value.trim() !== "") return;
      if (!validate()) {
        showFeedback("Please review the highlighted fields and try again.", "error");
        return;
      }

      const endpoint = (cfg.contact.formspreeEndpoint || "").trim();
      const recipientEmail = (cfg.contact.email || "ganeshdeore301@gmail.com").trim();
      const nameVal = fields.name.value.trim();
      const emailVal = fields.email.value.trim();
      const subjectVal = fields.subject.value.trim();
      const messageVal = fields.message.value.trim();
      const mailtoFallback = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(`From: ${nameVal} (${emailVal})\n\n${messageVal}`)}`;

      if (!endpoint) {
        window.location.href = mailtoFallback;
        showFeedback("Opening your email app with this message ready to send.", "info");
        return;
      }

      const isFormSubmit = endpoint.includes("formsubmit.co");
      const payload = isFormSubmit
        ? {
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            message: messageVal,
            _subject: `Portfolio Inquiry: ${subjectVal}`,
            _template: "table",
            _captcha: "false"
          }
        : { name: nameVal, email: emailVal, subject: subjectVal, message: messageVal };

      const orig = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        const fsNeedsActivation =
          isFormSubmit &&
          typeof data.message === "string" &&
          data.message.toLowerCase().includes("activation");

        if (fsNeedsActivation) {
          showFeedback(
            `One-time activation email sent to ${recipientEmail}. Click "Activate Form" in that email once, then all future messages arrive straight in your inbox!`,
            "info"
          );
          showToast("Check your Gmail to activate form delivery (one-time).", "warn");
        } else if (res.ok && (!isFormSubmit || data.success === true || data.success === "true")) {
          form.reset();
          showFeedback("Thank you! Your message has been sent successfully.", "success");
          showToast("Message sent successfully.", "success");
        } else {
          feedback.className = "form-feedback is-visible error";
          feedback.textContent = "Could not send automatically right now. ";
          const link = document.createElement("a");
          link.href = mailtoFallback;
          link.textContent = "Send directly via your email app →";
          link.style.cssText = "color:var(--accent-sky);text-decoration:underline;";
          feedback.appendChild(link);
        }
      } catch (_err) {
        feedback.className = "form-feedback is-visible error";
        feedback.textContent = "Network error while sending. ";
        const link = document.createElement("a");
        link.href = mailtoFallback;
        link.textContent = "Send directly via your email app →";
        link.style.cssText = "color:var(--accent-sky);text-decoration:underline;";
        feedback.appendChild(link);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = orig;
      }
    });
  }

  function initFooterAndTop() {
    const yearEl = document.getElementById("copyrightYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    const btt = document.getElementById("backToTop");
    if (btt) btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemePullCord();
    initKineticName();
    initProfilePhoto();
    initPortraitBubble();
    initProofBarDialogs();
    renderExperience();
    renderResearch();
    renderCertifications();
    renderAchievements();
    renderEducation();
    initContactAndSocials();
    initResumeButtons();
    initMobileMenu();
    initModalBackdrop();
    initContactForm();
    initFooterAndTop();
  });
})();

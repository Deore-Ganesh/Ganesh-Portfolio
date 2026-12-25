/**
 * ============================================================================
 * GANESH DEORE PORTFOLIO — CINEMATIC MOTION & INTERACTION ENGINE
 * Soft bokeh dust canvas, cursor spotlight, magnetic CTAs, sticky-deck
 * depth scaling, scroll-spy nav, and footer heart particle burst.
 * ============================================================================
 */

(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Atmospheric Light Dust Canvas ---------- */
  function initAtmosphereCanvas() {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let motes = [];
    let rafId = null;
    let running = false;

    const pointer = { x: -999, y: -999, active: false };

    function isLight() {
      return document.documentElement.getAttribute("data-theme") === "light";
    }

    function createMote() {
      const palette = isLight()
        ? ["37, 99, 235", "245, 158, 11", "100, 116, 139"]
        : ["186, 230, 253", "245, 180, 130", "196, 181, 253"];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -Math.random() * 0.26 - 0.06,
        r: Math.random() * 2.1 + 0.65,
        alpha: Math.random() * 0.34 + 0.14,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.018 + 0.006,
        rgb: palette[Math.floor(Math.random() * palette.length)]
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 28 : Math.min(64, Math.max(36, Math.floor((width * height) / 22000)));
      motes = Array.from({ length: count }, createMote);
      render();
    }

    function render() {
      ctx.clearRect(0, 0, width, height);
      const lightMode = isLight();

      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;
          m.twinklePhase += m.twinkleSpeed;

          if (pointer.active) {
            const dx = m.x - pointer.x;
            const dy = m.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 130 && dist > 1) {
              const push = (1 - dist / 130) * 0.35;
              m.x += (dx / dist) * push;
              m.y += (dy / dist) * push;
            }
          }

          if (m.y < -12) {
            m.y = height + 12;
            m.x = Math.random() * width;
          }
          if (m.x < -12) m.x = width + 12;
          else if (m.x > width + 12) m.x = -12;
        }

        const pulse = 0.72 + Math.sin(m.twinklePhase) * 0.28;
        const alpha = m.alpha * pulse * (lightMode ? 0.65 : 1);

        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.8);
        grad.addColorStop(0, `rgba(${m.rgb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${m.rgb}, 0)`);

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    }

    function loop() {
      if (!running) return;
      render();
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (prefersReducedMotion || running) return;
      running = true;
      loop();
    }

    function stop() {
      running = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    window.addEventListener("resize", () => {
      clearTimeout(window.__bgResizeTimer);
      window.__bgResizeTimer = setTimeout(resize, 160);
    }, { passive: true });

    if (!prefersReducedMotion) {
      window.addEventListener("mousemove", (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });

      document.addEventListener("mouseleave", () => { pointer.active = false; });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) stop();
        else start();
      });
    }

    // Repaint palette immediately on theme toggle
    window.refreshAtmospherePalette = () => {
      motes = motes.map(createMote);
      render();
    };

    resize();
    start();
  }

  /* ---------- Cursor Spotlight (Hero + Interactive Glow Surfaces) ---------- */
  function initCursorSpotlight() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    const hero = document.getElementById("home");
    const spot = document.getElementById("heroSpot");
    if (hero && spot) {
      hero.addEventListener("mousemove", (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spot.style.setProperty("--mx", `${x}px`);
        spot.style.setProperty("--my", `${y}px`);
        spot.classList.add("is-active");
      }, { passive: true });

      hero.addEventListener("mouseleave", () => {
        spot.classList.remove("is-active");
      });
    }

    // Continuous video-style cursor tracking across the ENTIRE viewport (always alive, smooth lerp)
    const stage = document.getElementById("profileStage");
    if (stage) {
      const card = stage.querySelector(".profile-card");
      const light = stage.querySelector(".portrait-sheen");
      const lookLeftImg = document.getElementById("profileLookLeft");
      if (card) {
        let tx = 0, ty = 0, cx = 0, cy = 0;

        window.addEventListener("mousemove", (e) => {
          const r = stage.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.42);
          const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.45);
          tx = Math.max(-1, Math.min(1, dx));
          ty = Math.max(-1, Math.min(1, dy));

          // Always look smoothly toward the cursor when pointer is on the left side of the portrait
          if (lookLeftImg) {
            const shouldLookLeft = e.clientX < r.left + r.width * 0.25 && e.clientY < r.bottom + 80;
            lookLeftImg.classList.toggle("is-looking-left", shouldLookLeft);
          }

          if (light) {
            const lx = ((e.clientX - r.left) / r.width) * 100;
            const ly = ((e.clientY - r.top) / r.height) * 100;
            light.style.setProperty("--lx", `${lx.toFixed(1)}%`);
            light.style.setProperty("--ly", `${ly.toFixed(1)}%`);
          }
        }, { passive: true });

        document.addEventListener("mouseleave", () => {
          tx = 0; ty = 0;
          if (lookLeftImg) lookLeftImg.classList.remove("is-looking-left");
        });

        let breathingT = 0;
        function animatePortrait() {
          breathingT += 0.018;
          cx += (tx - cx) * 0.085;
          cy += (ty - cy) * 0.085;
          const idleY = Math.sin(breathingT) * 3.2;
          const rx = -cy * 5.5;
          const ry = cx * 7.5;
          card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(${(cx * 8).toFixed(1)}px, ${(cy * 5 + idleY).toFixed(1)}px, 0)`;
          window.requestAnimationFrame(animatePortrait);
        }
        window.requestAnimationFrame(animatePortrait);
      }
    }
  }

  /* ---------- Magnetic Buttons ---------- */
  function initMagneticButtons() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }, { passive: true });

      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- Sticky Stacking Deck Subtle Depth ---------- */
  function initStickyDeck() {
    if (prefersReducedMotion) return;
    const cards = Array.from(document.querySelectorAll(".deck-card"));
    if (!cards.length) return;

    function updateDeck() {
      if (window.innerWidth < 900) {
        cards.forEach((c) => {
          c.style.transform = "";
          c.style.filter = "";
        });
        return;
      }

      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) {
          card.style.transform = "";
          card.style.filter = "";
          return;
        }
        const rect = card.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, (rect.bottom - nextRect.top) / 260));
        const scale = 1 - overlap * 0.045;
        const dim = 1 - overlap * 0.16;
        card.style.transform = overlap > 0.01 ? `scale(${scale.toFixed(3)}) translateY(${(-overlap * 8).toFixed(1)}px)` : "";
        card.style.filter = overlap > 0.01 ? `brightness(${dim.toFixed(3)})` : "";
      });
    }

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateDeck();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
    updateDeck();
  }

  /* ---------- Scroll Reveal Observer ---------- */
  function initScrollReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- Scroll Progress, Header State & Scroll-Spy ---------- */
  function initScrollTracking() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");
    const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
    const sections = Array.from(document.querySelectorAll("section[id]"));

    function update() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (header) header.classList.toggle("scrolled", scrollY > 18);
      if (progressBar && docHeight > 0) {
        progressBar.style.width = `${Math.min(100, Math.max(0, (scrollY / docHeight) * 100)).toFixed(2)}%`;
      }
      if (backToTop) backToTop.classList.toggle("is-visible", scrollY > 480);

      const probe = scrollY + 150;
      let currentId = sections[0] ? sections[0].id : "home";
      for (const sec of sections) {
        if (sec.offsetTop <= probe) currentId = sec.id;
      }

      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          update();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  /* ---------- Footer Heart Particle Burst ---------- */
  function initHeartBurst() {
    const btn = document.getElementById("footerHeartBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const symbols = ["♥", "✦", "♥", "♡"];

      for (let i = 0; i < 8; i++) {
        const el = document.createElement("span");
        el.className = "floating-heart";
        el.textContent = symbols[i % symbols.length];
        el.style.left = `${cx}px`;
        el.style.top = `${cy}px`;
        el.style.color = i % 2 === 0 ? "#fb7185" : "#f5a623";
        el.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
        el.style.setProperty("--rot", `${(Math.random() - 0.5) * 50}deg`);
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1200);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAtmosphereCanvas();
    initCursorSpotlight();
    initMagneticButtons();
    initStickyDeck();
    initScrollTracking();
    initHeartBurst();
    window.requestAnimationFrame(initScrollReveals);
  });
})();

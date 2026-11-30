/* =========================================================
   Effects: scroll reveal, seasonal decor. Runs after every page render.
   All effects switch off when the visitor prefers reduced motion.
   ========================================================= */
window.LP = window.LP || {};

LP.effects = {
  init() {
    this.season();
    this.reveal();
  },

  /* ---------- Scroll reveal: photos unfold, text rises ---------- */
  reveal() {
    if (this._observer) this._observer.disconnect();
    const root = document.documentElement;
    if (!("IntersectionObserver" in window) || LP.reducedMotion()) { root.classList.remove("has-reveal"); return; }

    const groups = {
      wipe: ".brand-about__media",
      fade: ".section-head, .info-card, .page-hero__inner > *"
    };
    const items = [];
    Object.keys(groups).forEach(kind => {
      document.querySelectorAll(groups[kind]).forEach(el => items.push({ el, kind }));
    });

    // All layout reads first (one layout), then the writes, so the page isn't laid out again per element
    const duration = parseFloat(getComputedStyle(root).getPropertyValue("--reveal-duration")) || 0;
    const onScreen = items.map(({ el }) => el.getBoundingClientRect().top < window.innerHeight);
    root.classList.add("has-reveal");
    items.forEach(({ el, kind }) => { el.dataset.reveal = kind; });

    // Stagger siblings so rows appear one after another
    const delays = items.map(({ el }) => {
      const siblings = [...el.parentElement.children].filter(c => c.dataset.reveal);
      return Math.min(siblings.indexOf(el), 5) * LP.config.effects.revealStagger;
    });
    items.forEach(({ el }, i) => el.style.setProperty("--reveal-delay", delays[i] + "ms"));

    // Once an element has finished appearing, the reveal lets go of it,
    // so its own hover and open animations run with their own timing
    const show = (el, delay) => {
      el.classList.add("is-revealed");
      setTimeout(() => {
        delete el.dataset.reveal;
        el.classList.remove("is-revealed");
        el.style.removeProperty("--reveal-delay");
      }, duration + delay);
    };

    this._observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          show(entry.target, parseFloat(entry.target.style.getPropertyValue("--reveal-delay")) || 0);
          this._observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    // Anything already on screen shows right away
    items.forEach(({ el }, i) => { if (onScreen[i]) show(el, delays[i]); else this._observer.observe(el); });
  },

  /* ---------- Seasonal decor (Ramadan / Eid) ---------- */
  currentSeason() {
    const cfg = LP.config;
    const key = cfg.storage.seasonPreview;
    const param = new URLSearchParams(location.search).get("season");
    if (param) { try { sessionStorage.setItem(key, param); } catch (e) { /* ignore */ } }
    let preview = param;
    if (!preview) { try { preview = sessionStorage.getItem(key); } catch (e) { preview = null; } }
    const pick = preview || cfg.season;
    if (pick === "ramadan" || pick === "eid") return pick;
    if (pick === "none") return "";
    const today = new Date().toISOString().slice(0, 10);
    const hit = cfg.seasons.find(s => today >= s.from && today <= s.to);
    return hit ? hit.name : "";
  },

  season() {
    const season = this.currentSeason();
    const root = document.documentElement;
    if (!season) { delete root.dataset.season; return; }
    root.dataset.season = season;
    const greeting = LP.t(season === "ramadan" ? "seasonRamadan" : "seasonEid");

    const hero = document.querySelector(".hero");
    if (hero && !hero.querySelector(".lanterns")) {
      const lantern = '<svg class="lantern" viewBox="0 0 34 120" aria-hidden="true">' +
        '<path class="lantern__string" d="M17 0v38"/>' +
        '<path class="lantern__cap" d="M11 44h12l-2-6h-8z"/>' +
        '<path class="lantern__body" d="M9 46h16l3 8v22l-3 8H9l-3-8V54z"/>' +
        '<path class="lantern__lines" d="M17 46v38M6 60h22M6 70h22"/>' +
        '<path class="lantern__cap" d="M12 84h10l-2 6h-6z"/>' +
        '<path class="lantern__string" d="M17 90v6"/></svg>';
      const wrap = document.createElement("div");
      wrap.className = "lanterns";
      wrap.setAttribute("aria-hidden", "true");
      wrap.innerHTML = lantern + lantern.replace('class="lantern"', 'class="lantern lantern--short"') + '<span class="lanterns__spacer"></span>' + lantern.replace('class="lantern"', 'class="lantern lantern--short"') + lantern;
      hero.appendChild(wrap);
      const eyebrow = hero.querySelector(".eyebrow");
      if (eyebrow) eyebrow.textContent = greeting;
    }
  }
};

/* ==========================================================================
   script.js — interactivity for the Hossein Hardani portfolio
   ========================================================================== */
(function () {
  "use strict";

  // Update this with a real inbox, or wire the form up to a backend / form
  // service (e.g. formsubmit.co, a FastAPI endpoint of your own, etc).
  const CONTACT_EMAIL = "your.email@example.com";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* ------------------------------------------------------------------ *
   * Language / RTL toggle
   * ------------------------------------------------------------------ */
  const langButtons = document.querySelectorAll(".lang-btn");

  function applyTranslations(lang) {
    const dict = I18N[lang] || I18N.en;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
  }

  function setLanguage(lang, { persist = true } = {}) {
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");

    applyTranslations(lang);

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try { localStorage.setItem("portfolio-lang", lang); } catch (e) { /* ignore */ }
    }

    // Re-run the terminal intro in the new language
    runTerminalIntro(lang);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  let initialLang = "en";
  try {
    const saved = localStorage.getItem("portfolio-lang");
    initialLang = saved ? saved : ((navigator.language || "").startsWith("fa") ? "fa" : "en");
  } catch (e) {
    initialLang = "en";
  }

  setLanguage(initialLang, { persist: false });

  /* ------------------------------------------------------------------ *
   * Mobile nav
   * ------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Terminal typing effect (hero)
   * ------------------------------------------------------------------ */
  const terminalBody = document.getElementById("terminalBody");
  let terminalRunId = 0;

  function terminalLines(lang) {
    if (lang === "fa") {
      return [
        { type: "prompt", text: "whoami" },
        { type: "out", text: "حسین هردانی" },
        { type: "prompt", text: "cat role.txt" },
        { type: "out", text: "توسعه‌دهنده بک‌اند | توسعه‌دهنده FastAPI" },
        { type: "prompt", text: "status --check" },
        { type: "out", text: "همه سرویس‌ها فعال — آماده همکاری" }
      ];
    }
    return [
      { type: "prompt", text: "whoami" },
      { type: "out", text: "Hossein Hardani" },
      { type: "prompt", text: "cat role.txt" },
      { type: "out", text: "Backend Developer | FastAPI Developer" },
      { type: "prompt", text: "status --check" },
      { type: "out", text: "All services healthy — ready to work" }
    ];
  }

  function renderStatic(lines) {
    terminalBody.innerHTML = "";
    lines.forEach((line) => {
      const div = document.createElement("div");
      div.className = "term-line " + (line.type === "prompt" ? "term-line--prompt" : "term-line--out");
      div.textContent = line.text;
      terminalBody.appendChild(div);
    });
    const cursor = document.createElement("span");
    cursor.className = "term-cursor";
    terminalBody.appendChild(cursor);
  }

  async function typeLine(container, text, speed) {
    const span = document.createElement("span");
    container.appendChild(span);
    for (let i = 0; i < text.length; i++) {
      span.textContent += text[i];
      await new Promise((r) => setTimeout(r, speed));
    }
  }

  async function runTerminalIntro(lang) {
    if (!terminalBody) return;
    const lines = terminalLines(lang);
    const myRun = ++terminalRunId;

    if (prefersReducedMotion) {
      renderStatic(lines);
      return;
    }

    terminalBody.innerHTML = "";
    for (const line of lines) {
      if (myRun !== terminalRunId) return; // language switched mid-animation
      const div = document.createElement("div");
      div.className = "term-line " + (line.type === "prompt" ? "term-line--prompt" : "term-line--out");
      terminalBody.appendChild(div);
      await typeLine(div, line.text, line.type === "prompt" ? 55 : 18);
      await new Promise((r) => setTimeout(r, 160));
    }
    if (myRun !== terminalRunId) return;
    const cursor = document.createElement("span");
    cursor.className = "term-cursor";
    terminalBody.appendChild(cursor);
  }

  /* ------------------------------------------------------------------ *
   * Scroll reveals
   * ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------ *
   * Animated skill meters
   * ------------------------------------------------------------------ */
  const meterTracks = document.querySelectorAll(".meter__track");
  if ("IntersectionObserver" in window) {
    const meterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const track = entry.target;
            const fill = track.querySelector(".meter__fill");
            const level = track.getAttribute("data-level") || "0";
            requestAnimationFrame(() => {
              fill.style.width = level + "%";
            });
            meterObserver.unobserve(track);
          }
        });
      },
      { threshold: 0.3 }
    );
    meterTracks.forEach((track) => meterObserver.observe(track));
  } else {
    meterTracks.forEach((track) => {
      const fill = track.querySelector(".meter__fill");
      fill.style.width = (track.getAttribute("data-level") || "0") + "%";
    });
  }

  /* ------------------------------------------------------------------ *
   * Live GitHub stats
   * ------------------------------------------------------------------ */
  const GH_USERNAME = "HosseinHardani";
  const ghAvatar = document.getElementById("ghAvatar");
  const ghAvatarFallback = document.getElementById("ghAvatarFallback");
  const ghBio = document.getElementById("ghBio");
  const ghRepos = document.getElementById("ghRepos");
  const ghFollowers = document.getElementById("ghFollowers");
  const ghFollowing = document.getElementById("ghFollowing");
  const ghStatusBadge = document.getElementById("ghStatusBadge");

  fetch(`https://api.github.com/users/${GH_USERNAME}`)
    .then((res) => {
      if (!res.ok) throw new Error("GitHub API error " + res.status);
      return res.json();
    })
    .then((data) => {
      if (data.avatar_url && ghAvatar) {
        ghAvatar.src = data.avatar_url;
        ghAvatar.alt = "Hossein Hardani on GitHub";
        ghAvatar.hidden = false;
        if (ghAvatarFallback) ghAvatarFallback.hidden = true;
      }
      if (data.bio && ghBio) {
        ghBio.textContent = data.bio;
        ghBio.removeAttribute("data-i18n");
      }
      if (ghRepos) ghRepos.textContent = data.public_repos ?? "—";
      if (ghFollowers) ghFollowers.textContent = data.followers ?? "—";
      if (ghFollowing) ghFollowing.textContent = data.following ?? "—";
    })
    .catch(() => {
      if (ghStatusBadge) ghStatusBadge.textContent = "offline";
      if (ghRepos) ghRepos.textContent = "—";
      if (ghFollowers) ghFollowers.textContent = "—";
      if (ghFollowing) ghFollowing.textContent = "—";
    });

  /* ------------------------------------------------------------------ *
   * Contact form (front-end only — see CONTACT_EMAIL above)
   * ------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const lang = root.getAttribute("lang") === "fa" ? "fa" : "en";
      const dict = I18N[lang];

      const name = contactForm.querySelector("#cf-name").value.trim();
      const email = contactForm.querySelector("#cf-email").value.trim();
      const message = contactForm.querySelector("#cf-message").value.trim();

      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

      if (contactStatus) contactStatus.textContent = dict.contact_sent;
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------ *
   * Sticky nav shadow + footer year
   * ------------------------------------------------------------------ */
  const statusbar = document.getElementById("statusbar");
  window.addEventListener(
    "scroll",
    () => {
      if (!statusbar) return;
      statusbar.style.boxShadow = window.scrollY > 12 ? "0 8px 24px -18px rgba(0,0,0,0.7)" : "none";
    },
    { passive: true }
  );

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

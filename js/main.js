/* =========================================================
   Portfolio — interactions
   ========================================================= */

(function () {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LANG = root.lang === "en" ? "en" : "fr";

  const TEXT = {
    fr: {
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      copied: "Email copié : ",
      copyManual: "Copiez manuellement : ",
      formMissing: "Merci de remplir le nom, l'email et le message.",
      formInvalid: "L'adresse email semble invalide.",
      formOpening: "Votre messagerie s'ouvre avec le message prérempli…"
    },
    en: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      copied: "Email copied: ",
      copyManual: "Copy manually: ",
      formMissing: "Please fill in your name, email and message.",
      formInvalid: "This email address looks invalid.",
      formOpening: "Your email app is opening with the message pre-filled…"
    }
  }[LANG];

  /* ---------- Theme ---------- */
  const themeToggle = doc.getElementById("themeToggle");

  function readTheme() {
    try { return localStorage.getItem("portfolio-theme"); } catch (e) { return null; }
  }
  function saveTheme(value) {
    try { localStorage.setItem("portfolio-theme", value); } catch (e) { /* file:// or private mode */ }
  }

  const storedTheme = readTheme();

  if (storedTheme === "light" || storedTheme === "dark") {
    root.setAttribute("data-theme", storedTheme);
  }

  function syncThemeColor() {
    const dark = root.getAttribute("data-theme") !== "light";
    doc.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#0b0d12" : "#f7f8fc");
  }
  syncThemeColor();

  themeToggle?.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    saveTheme(next);
    syncThemeColor();
  });

  /* ---------- Mobile navigation ---------- */
  const burger = doc.getElementById("burger");
  const navLinks = doc.getElementById("navLinks");
  const navAnchors = Array.from(doc.querySelectorAll(".nav-link"));

  function closeNav() {
    navLinks?.classList.remove("open");
    burger?.setAttribute("aria-expanded", "false");
    burger?.setAttribute("aria-label", TEXT.openMenu);
    doc.body.classList.remove("nav-open");
  }

  burger?.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? TEXT.closeMenu : TEXT.openMenu);
    doc.body.classList.toggle("nav-open", open);
  });

  navAnchors.forEach(function (a) {
    a.addEventListener("click", closeNav);
  });

  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ---------- Header + scroll progress ---------- */
  const header = doc.getElementById("header");
  const progressBar = doc.getElementById("progressBar");
  const backTop = doc.querySelector(".back-top");

  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 12);

    const max = doc.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ---------- Active nav link ---------- */
  const sections = Array.from(doc.querySelectorAll("main section[id]"));
  const linkMap = new Map();
  navAnchors.forEach(function (a) {
    const id = a.getAttribute("href").replace("#", "");
    if (id) linkMap.set(id, a);
  });

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(function (a) { a.classList.remove("active"); });
        const link = linkMap.get(entry.target.id);
        link?.classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = doc.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  } else {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Animated counters ---------- */
  const counters = doc.querySelectorAll(".stat-number");
  function animateCounter(el) {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || "";
    if (prefersReduced) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1400;
    const start = performance.now();

    function frame(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if ("IntersectionObserver" in window) {
    counters.forEach(function (c) {
      if (!prefersReduced) c.textContent = "0" + (c.dataset.suffix || "");
    });
    const counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { counterObserver.observe(c); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- Language bars ---------- */
  const languages = doc.querySelector(".languages");
  if (languages) {
    if ("IntersectionObserver" in window && !prefersReduced) {
      const langObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.35 });
      langObserver.observe(languages);
    } else {
      languages.classList.add("in-view");
    }
  }

  /* ---------- Typing role ---------- */
  const roleEl = doc.getElementById("roleText");
  const roles = (roleEl?.dataset.roles || "")
    .split("|")
    .map(function (r) { return r.trim(); })
    .filter(Boolean);

  if (roleEl && !roles.length) {
    roles.push(
      LANG === "en"
        ? "Full-Stack Developer"
        : "Développeuse Full-Stack"
    );
  }

  if (roleEl) {
    if (prefersReduced) {
      roleEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = roles[0].length;
      let deleting = false;

      function typeLoop() {
        const current = roles[roleIndex];

        if (!deleting) {
          charIndex++;
          roleEl.textContent = current.slice(0, charIndex);
          if (charIndex >= current.length) {
            deleting = true;
            setTimeout(typeLoop, 2200);
            return;
          }
          setTimeout(typeLoop, 70);
        } else {
          charIndex--;
          roleEl.textContent = current.slice(0, charIndex);
          if (charIndex <= 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeLoop, 420);
            return;
          }
          setTimeout(typeLoop, 32);
        }
      }

      setTimeout(typeLoop, 2600);
    }
  }

  /* ---------- Copy email + toast ---------- */
  const toast = doc.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 3200);
  }

  const copyBtn = doc.getElementById("copyEmail");
  copyBtn?.addEventListener("click", async function () {
    const value = copyBtn.dataset.email || "fatimzahra.hibat.allah@gmail.com";
    try {
      await navigator.clipboard.writeText(value);
      showToast(TEXT.copied + value);
    } catch (err) {
      const area = doc.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      doc.body.appendChild(area);
      area.select();
      try {
        doc.execCommand("copy");
        showToast(TEXT.copied + value);
      } catch (e2) {
        showToast(TEXT.copyManual + value);
      }
      area.remove();
    }
  });

  /* ---------- Contact form (mailto, sans backend) ---------- */
  const contactForm = doc.getElementById("contactForm");
  const formStatus = doc.getElementById("formStatus");

  contactForm?.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = doc.getElementById("cName").value.trim();
    const email = doc.getElementById("cEmail").value.trim();
    const subject = doc.getElementById("cSubject").value;
    const message = doc.getElementById("cMessage").value.trim();

    if (!name || !email || !message) {
      if (formStatus) formStatus.textContent = TEXT.formMissing;
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (formStatus) formStatus.textContent = TEXT.formInvalid;
      return;
    }

    const body = [
      LANG === "en" ? "Hello Hibat Allah," : "Bonjour Hibat Allah,",
      "",
      message,
      "",
      "—",
      (LANG === "en" ? "Name: " : "Nom : ") + name,
      "Email : " + email
    ].join("\n");

    const mailto =
      "mailto:fatimzahra.hibat.allah@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    if (formStatus) formStatus.textContent = TEXT.formOpening;
    window.location.href = mailto;
  });

  /* ---------- Year ---------- */
  const yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Subtle parallax on hero visual ---------- */
  const visual = doc.querySelector(".hero-visual");
  if (visual && !prefersReduced && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", function (e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      visual.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    }, { passive: true });
  }
})();

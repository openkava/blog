/* ==========================================================================
   OpenKava Blog — Interactive JavaScript
   ========================================================================== */

(function () {
  "use strict";

  /* --- Theme toggle (dark / light mode) --------------------------------- */
  const THEME_KEY = "openkava-theme";
  const themeToggle = document.querySelector(".theme-toggle");
  const htmlEl = document.documentElement;

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      htmlEl.setAttribute("data-theme", "dark");
    } else {
      htmlEl.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // ignore quota errors
    }
  }

  function initTheme() {
    const saved = getSavedTheme();
    applyTheme(saved || getSystemTheme());
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const isDark = htmlEl.hasAttribute("data-theme");
      applyTheme(isDark ? "light" : "dark");
    });
  }

  /* Listen for system theme changes only if no manual choice saved */
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", function (e) {
      if (!getSavedTheme()) {
        applyTheme(e.matches ? "dark" : "light");
      }
    });

  /* --- Mobile navigation ------------------------------------------------- */
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const nav = document.querySelector(".nav");

  if (mobileMenuBtn && nav) {
    mobileMenuBtn.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", isOpen);
    });

    /* Close menu when clicking a nav link */
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --- Reading time ------------------------------------------------------ */
  function insertReadingTime() {
    const article = document.querySelector("article.post");
    if (!article) return;

    const text = article.textContent || "";
    const wordsPerMinute = 200; // Chinese/English mixed average
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute) || 1;
    const meta = article.querySelector(".post-meta");
    if (meta) {
      const dot = document.createElement("span");
      dot.className = "dot";
      dot.textContent = "·";
      const rt = document.createElement("span");
      rt.textContent = "约 " + minutes + " 分钟阅读";
      meta.appendChild(dot);
      meta.appendChild(rt);
    }
  }

  /* --- Smooth reveal on scroll (optional, lightweight) ------------------ */
  function revealOnScroll() {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".post-card").forEach(function (card) {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      observer.observe(card);
    });
  }

  /* --- Init -------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    insertReadingTime();
    revealOnScroll();
  });
})();

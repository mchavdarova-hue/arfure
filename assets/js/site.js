(function () {
  "use strict";

  // ---- Theme toggle ----
  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  var stored = null;
  try {
    stored = localStorage.getItem("arfure-theme");
  } catch (e) {
    /* localStorage unavailable (private mode, etc.) — fall back to system preference */
  }

  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var initial = stored || (prefersDark ? "dark" : "light");
  if (initial === "dark") {
    root.setAttribute("data-theme", "dark");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var isDark = root.getAttribute("data-theme") === "dark";
      var next = isDark ? "light" : "dark";
      if (next === "dark") {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("arfure-theme", next);
      } catch (e) {
        /* ignore */
      }
      toggle.setAttribute("aria-pressed", String(next === "dark"));
    });
  }

  // ---- Work filter chips ----
  var chips = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("[data-tags]");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", "false");
      });
      chip.setAttribute("aria-pressed", "true");

      var filter = chip.getAttribute("data-filter");
      cards.forEach(function (card) {
        var tags = card.getAttribute("data-tags").split(",");
        var show = filter === "all" || tags.indexOf(filter) !== -1;
        card.style.display = show ? "" : "none";
      });
    });
  });

  // ---- Footer year ----
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

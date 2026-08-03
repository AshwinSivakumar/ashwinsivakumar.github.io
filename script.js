(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  var navLinks = document.querySelectorAll("[data-nav]");
  var sections = Array.prototype.slice
    .call(navLinks)
    .map(function (link) {
      var id = link.getAttribute("href").replace("#", "");
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActiveNav() {
    var scrollPos = window.scrollY + 120;
    var current = null;
    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) current = section;
    });
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").replace("#", "");
      link.classList.toggle("is-active", current && current.id === id);
    });
  }
  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();

  /* ---------- Footnotes ---------- */
  var footnoteRefs = document.querySelectorAll(".fn-ref");
  footnoteRefs.forEach(function (ref) {
    function activate() {
      var targetId = "fn-" + ref.getAttribute("data-fn");
      var target = document.getElementById(targetId);
      if (!target) return;

      document.querySelectorAll(".fn-panel li").forEach(function (li) {
        li.classList.remove("is-highlighted");
      });
      target.classList.add("is-highlighted");
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center"
      });

      window.setTimeout(function () {
        target.classList.remove("is-highlighted");
      }, 2200);
    }

    ref.addEventListener("click", activate);
    ref.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  /* ---------- Publication filters ---------- */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var pubEntries = document.querySelectorAll(".pub-entry");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");

      var filter = btn.getAttribute("data-filter");
      pubEntries.forEach(function (entry) {
        var matches = filter === "all" || entry.getAttribute("data-type") === filter;
        entry.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  }
})();

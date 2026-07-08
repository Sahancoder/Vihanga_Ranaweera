/* =========================================================
   Vihanga Ranaweera — interactions
   - scroll reveal (IntersectionObserver, transform+opacity only)
   - staggered groups (grades, description lines)
   - smooth-scroll nav with header offset + active highlight
   Respects prefers-reduced-motion.
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

    // Stagger elements that share a parent + same reveal type (grades, lines)
    var groups = {};
    items.forEach(function (el) {
      var type = el.getAttribute("data-reveal");
      if (type === "grade" || type === "line") {
        var key = type + "::" + (el.parentNode ? nodeIndex(el.parentNode) : "0");
        groups[key] = groups[key] || 0;
        el.style.transitionDelay = (groups[key] * 0.11) + "s";
        groups[key] += 1;
      }
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

    items.forEach(function (el) { io.observe(el); });
  }

  function nodeIndex(node) {
    var i = 0, n = node;
    while ((n = n.previousElementSibling) != null) i++;
    return i;
  }

  /* ---------- Hero load-in ---------- */
  function initHeroLoad() {
    // Reveal above-the-fold hero pieces right after paint
    var hero = document.querySelectorAll('.hero [data-reveal], .header');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.querySelectorAll('.hero [data-reveal]').forEach(function (el, i) {
          if (!reduceMotion) el.style.transitionDelay = (0.12 + i * 0.12) + "s";
          el.classList.add("in");
        });
      });
    });
  }

  /* ---------- Smooth scroll + active nav ---------- */
  function initNav() {
    var header = document.querySelector(".header");
    var links = Array.prototype.slice.call(document.querySelectorAll('a[href^="#"]'));

    links.forEach(function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href");
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var offset = (header ? header.offsetHeight : 0) - 6;
        var y = target.getBoundingClientRect().top + window.pageYOffset - Math.max(offset, 0);
        window.scrollTo({ top: Math.max(y, 0), behavior: reduceMotion ? "auto" : "smooth" });
      });
    });

    // Active section highlight for the top nav
    var sections = ["home", "classes", "about", "contact"]
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);
    var navLinks = document.querySelectorAll(".nav .nav-link");
    if (!sections.length || !navLinks.length) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (l) {
          l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach(function (s) { spy.observe(s); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initHeroLoad();
    initNav();
  });
})();

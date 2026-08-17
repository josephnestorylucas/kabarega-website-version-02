/* ==========================================================================
   Kabarega Farm — behaviour ported from the React app's hooks/handlers:
     useScrolled(60)  ·  useInView(0.08 / 0.2)  ·  useCountUp(2000ms)
     mobile menu toggle  ·  smooth scrollTo  ·  contact form submit
     <ImageWithFallback> error placeholder
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- nav bg */
  // useScrolled(threshold = 60)
  var nav = document.getElementById('siteNav');
  var SCROLL_THRESHOLD = 60;

  function syncNav() {
    nav.classList.toggle('is-scrolled', window.scrollY > SCROLL_THRESHOLD);
  }
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  /* ----------------------------------------------------------- mobile menu */
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('mobileMenu');
  var iconMenu = toggle.querySelector('.icon-menu');
  var iconClose = toggle.querySelector('.icon-close');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    iconMenu.classList.toggle('d-none', open);
    iconClose.classList.toggle('d-none', !open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', function () {
    setMenu(!menu.classList.contains('is-open'));
  });

  /* ------------------------------------------------------------- scroll to */
  // scrollTo(id): smooth scroll + close the mobile menu
  document.querySelectorAll('[data-scroll]').forEach(function (el) {
    el.addEventListener('click', function () {
      var target = document.getElementById(el.getAttribute('data-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      setMenu(false);
    });
  });

  /* ----------------------------------------------------------- fade-in obs */
  // <FadeIn> — useInView(0.08)
  var fades = document.querySelectorAll('.kb-fade');

  if ('IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    fades.forEach(function (el) { fadeObserver.observe(el); });
  } else {
    fades.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* -------------------------------------------------------------- count up */
  // useCountUp(target, 2000) started by useInView(0.2) on the stats band
  var statsSection = document.getElementById('statsSection');
  var counters = document.querySelectorAll('[data-count]');
  var DURATION = 2000;

  function runCounters() {
    counters.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var startTime = null;

      function step(ts) {
        if (!startTime) startTime = ts;
        var p = Math.min((ts - startTime) / DURATION, 1);
        el.textContent = String(Math.floor(p * target));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  if ('IntersectionObserver' in window && statsSection) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCounters();
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.2 });

    statsObserver.observe(statsSection);
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }

  /* ------------------------------------------------------------------ form */
  var form = document.getElementById('contactForm');
  var success = document.getElementById('formSuccess');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    form.classList.add('d-none');
    success.classList.remove('d-none');
  });

  /* -------------------------------------------------- image error fallback */
  // Mirrors <ImageWithFallback>: swap in the grey placeholder glyph on error.
  var ERROR_IMG_SRC =
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function handleError() {
      img.removeEventListener('error', handleError);
      img.setAttribute('data-original-url', img.src);
      img.classList.add('kb-img-error');
      img.style.objectFit = 'none';
      img.src = ERROR_IMG_SRC;
    });
  });

  /* ------------------------------------------------------------------ year */
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();

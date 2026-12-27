/* ==================================================================
   Portfolio interactions — vanilla JS, no dependencies.
   ================================================================== */
(function () {
  'use strict';

  /* 1. Reveal on scroll ---------------------------------------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showAll() {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  if (!('IntersectionObserver' in window) || reduceMotion) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* 2. Project filters ----------------------------------------------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filters button'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.project'));
  var filterStatus = document.getElementById('filter-status');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.dataset.filter;
      var shown = 0;

      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      cards.forEach(function (card) {
        var tags = (card.dataset.tags || '').split(/\s+/);
        var visible = filter === 'all' || tags.indexOf(filter) !== -1;
        card.hidden = !visible;
        if (visible) shown += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = shown + (shown === 1 ? ' project shown' : ' projects shown');
      }
    });
  });

  /* 3. Highlight the section currently in view ----------------------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav nav a'));

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (link) {
          var on = link.getAttribute('href') === id;
          link.classList.toggle('current', on);
          if (on) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { spy.observe(section); });
  }

  /* 4. Footer year --------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();

/* =========================================================
   animations.js — Scroll reveal (AOS-lite) + parallax
   ========================================================= */
(function () {
  'use strict';

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* Parallax on [data-parallax] elements */
  const pxEls = document.querySelectorAll('[data-parallax]');
  if (pxEls.length) {
    window.addEventListener('scroll', function () {
      const y = window.scrollY;
      pxEls.forEach(function (el) {
        const speed = parseFloat(el.dataset.parallax) || 0.2;
        el.style.transform = 'translateY(' + (y * speed) + 'px)';
      });
    }, { passive: true });
  }

  /* Floating chip cursor sway on hero */
  const hero = document.querySelector('.hero');
  if (hero && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('mousemove', function (e) {
      const cx = (e.clientX / window.innerWidth - 0.5);
      const cy = (e.clientY / window.innerHeight - 0.5);
      hero.querySelectorAll('.float-chip').forEach(function (c, i) {
        const f = (i + 1) * 14;
        c.style.transform = 'translate(' + (cx * f) + 'px,' + (cy * f) + 'px)';
      });
      const panel = hero.querySelector('.hero-panel');
      if (panel) panel.style.transform = 'rotateY(' + (-14 + cx * 8) + 'deg) rotateX(' + (6 - cy * 6) + 'deg)';
    });
  }
})();

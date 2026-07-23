/* =========================================================
   animations.js — AOS + parallax + hero motion
   ========================================================= */
(function () {
  'use strict';

  const AOS_CSS_ID = 'aos-styles';
  const AOS_JS_ID = 'aos-script';
  const AOS_CSS_HREF = 'https://unpkg.com/aos@2.3.4/dist/aos.css';
  const AOS_JS_SRC = 'https://unpkg.com/aos@2.3.4/dist/aos.js';
  let aosRefreshTimer = null;

  function mapRevealToAos(el) {
    if (el.dataset.aosReady === '1') return;
    const preset = (el.getAttribute('data-reveal') || '').toLowerCase();
    const effect =
      preset === 'left' ? 'fade-right' :
      preset === 'right' ? 'fade-left' :
      preset === 'zoom' ? 'zoom-in' :
      preset === 'flip' ? 'flip-up' :
      'fade-up';

    el.setAttribute('data-aos', effect);
    el.setAttribute('data-aos-offset', el.getAttribute('data-aos-offset') || '80');
    el.setAttribute('data-aos-duration', el.getAttribute('data-aos-duration') || '800');
    el.setAttribute('data-aos-easing', el.getAttribute('data-aos-easing') || 'ease-out-cubic');
    el.setAttribute('data-aos-once', el.getAttribute('data-aos-once') || 'true');

    const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
    if (delay > 0 && !el.hasAttribute('data-aos-delay')) {
      el.setAttribute('data-aos-delay', String(delay * 100));
    }
    el.dataset.aosReady = '1';
  }

  function mapAllRevealNodes() {
    document.querySelectorAll('[data-reveal]').forEach(mapRevealToAos);
  }

  function scheduleAOSRefresh() {
    if (!window.AOS) return;
    if (aosRefreshTimer) window.clearTimeout(aosRefreshTimer);
    aosRefreshTimer = window.setTimeout(function () {
      window.AOS.refreshHard ? window.AOS.refreshHard() : window.AOS.refresh();
    }, 60);
  }

  function initAOS() {
    if (!window.AOS) return;
    window.AOS.init({
      once: true,
      mirror: false,
      offset: 80,
      duration: 800,
      easing: 'ease-out-cubic',
      disable: false
    });
    scheduleAOSRefresh();
  }

  function ensureAOS() {
    mapAllRevealNodes();

    if (!document.getElementById(AOS_CSS_ID)) {
      const link = document.createElement('link');
      link.id = AOS_CSS_ID;
      link.rel = 'stylesheet';
      link.href = AOS_CSS_HREF;
      document.head.appendChild(link);
    }

    if (window.AOS) {
      initAOS();
      return;
    }

    const existing = document.getElementById(AOS_JS_ID);
    if (existing) {
      existing.addEventListener('load', initAOS, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.id = AOS_JS_ID;
    script.src = AOS_JS_SRC;
    script.async = true;
    script.onload = initAOS;
    document.head.appendChild(script);
  }

  const domObserver = new MutationObserver(function (mutations) {
    let needsRefresh = false;
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(function (node) {
        if (!(node instanceof Element)) return;
        if (node.matches('[data-reveal]')) {
          mapRevealToAos(node);
          needsRefresh = true;
        }
        const nested = node.querySelectorAll ? node.querySelectorAll('[data-reveal]') : [];
        nested.forEach(function (el) {
          mapRevealToAos(el);
          needsRefresh = true;
        });
      });
    });
    if (needsRefresh) scheduleAOSRefresh();
  });

  if (document.body) {
    domObserver.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      domObserver.observe(document.body, { childList: true, subtree: true });
    }, { once: true });
  }

  /* Fallback scroll reveal if AOS cannot load */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  ensureAOS();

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

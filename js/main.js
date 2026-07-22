/* =========================================================
   main.js — Core interactions loaded on every page
   Loader, scroll progress, back-to-top, ripple, theme,
   toasts, counters, tilt, typing, newsletter helpers
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Page loader ---------- */
  let loader = document.querySelector('.loader');
  if (!loader) {
    loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = '<div class="ring"></div><img src="assets/stackly-whitish_blue-logo.webp" alt="Stackly" class="loader-logo">';
    document.body.insertBefore(loader, document.body.firstChild);
  }
  function showLoader() {
    if (!loader) return;
    loader.classList.remove('hide');
    loader.style.opacity = '1';
    loader.style.visibility = 'visible';
  }
  window.addEventListener('load', function () {
    if (loader) setTimeout(() => loader.classList.add('hide'), 500);
  });
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href') || '';
    if (!href || href === '#' || href.indexOf('#') === 0 || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0 || href.indexOf('javascript:') === 0) return;
    let url;
    try { url = new URL(a.href, window.location.href); } catch (_) { return; }
    if (url.origin !== window.location.origin) return;
    e.preventDefault();
    showLoader();
    setTimeout(function () {
      window.location.href = url.href;
    }, 120);
  }, true);

  /* ---------- Scroll progress bar ---------- */
  const bar = document.querySelector('.scroll-bar');
  const toTop = document.querySelector('.to-top');
  function onScroll() {
    const st = document.documentElement.scrollTop || document.body.scrollTop;
    const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (bar) bar.style.width = (h ? (st / h) * 100 : 0) + '%';
    if (toTop) toTop.classList.toggle('show', st > 500);
    const nav = document.querySelector('.navbar');
    if (nav) nav.classList.toggle('scrolled', st > 30);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Button ripple ---------- */
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const r = document.createElement('span');
    r.className = 'ripple';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    r.style.width = r.style.height = size + 'px';
    r.style.left = (e.clientX - rect.left - size / 2) + 'px';
    r.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.appendChild(r);
    setTimeout(() => r.remove(), 600);
  });

  /* ---------- Toast system (global) ---------- */
  let wrap = document.querySelector('.toast-wrap');
  window.toast = function (msg, type) {
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    const t = document.createElement('div');
    t.className = 'toast ' + (type || 'success');
    const icon = type === 'error' ? 'fa-circle-xmark' : type === 'info' ? 'fa-circle-info' : 'fa-circle-check';
    t.innerHTML = '<i class="ti fa-solid ' + icon + '"></i><span>' + msg + '</span>';
    wrap.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(60px)'; setTimeout(() => t.remove(), 400); }, 3600);
  };

  /* ---------- Animated counters ---------- */
  function runCounter(el) {
    const target = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split('.')[1] || '').length;
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const dur = 1600; const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (target * eased).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const co = new IntersectionObserver(function (entries) {
      entries.forEach(en => { if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => co.observe(c));
  }

  /* ---------- Progress bar fill on view ---------- */
  const bars = document.querySelectorAll('.progress > span[data-fill]');
  if (bars.length) {
    const bo = new IntersectionObserver(function (entries) {
      entries.forEach(en => { if (en.isIntersecting) { en.target.style.width = en.target.dataset.fill; bo.unobserve(en.target); } });
    }, { threshold: 0.4 });
    bars.forEach(b => bo.observe(b));
  }

  /* ---------- 3D tilt cards ---------- */
  document.querySelectorAll('.tilt').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(900px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 12) + 'deg) translateY(-6px)';
    });
    card.addEventListener('mouseleave', function () { card.style.transform = ''; });
  });

  /* ---------- Typing effect ---------- */
  document.querySelectorAll('[data-type]').forEach(function (el) {
    const words = JSON.parse(el.dataset.type);
    const longest = words.reduce(function (max, word) {
      return Math.max(max, word.length);
    }, 0);
    el.style.display = 'inline-block';
    el.style.minWidth = (longest + 1) + 'ch';
    el.style.whiteSpace = 'nowrap';
    let wi = 0, ci = 0, deleting = false;
    const cursor = document.createElement('span'); cursor.className = 'type-cursor';
    el.after(cursor);
    function loop() {
      const word = words[wi];
      el.textContent = word.substring(0, ci);
      if (!deleting && ci < word.length) { ci++; setTimeout(loop, 90); }
      else if (deleting && ci > 0) { ci--; setTimeout(loop, 45); }
      else {
        if (!deleting) { deleting = true; setTimeout(loop, 1500); }
        else { deleting = false; wi = (wi + 1) % words.length; setTimeout(loop, 300); }
      }
    }
    loop();
  });

  /* ---------- Particles ---------- */
  document.querySelectorAll('.particles[data-particles]').forEach(function (host) {
    const n = parseInt(host.dataset.particles) || 30;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span'); p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (6 + Math.random() * 10) + 's';
      p.style.animationDelay = (Math.random() * 8) + 's';
      const s = 3 + Math.random() * 5; p.style.width = p.style.height = s + 'px';
      p.style.opacity = 0.2 + Math.random() * 0.5;
      host.appendChild(p);
    }
  });

  /* ---------- Newsletter / generic mini forms ---------- */
  document.querySelectorAll('[data-newsletter]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value)) {
        window.toast('Subscribed! Check your inbox for a welcome email.', 'success');
        input.value = '';
      } else {
        window.toast('Please enter a valid email address.', 'error');
      }
    });
  });

  /* ---------- Mouse-tracking glow (hero) ---------- */
  const glowHost = document.querySelector('[data-mouse-glow]');
  if (glowHost) {
    glowHost.addEventListener('mousemove', function (e) {
      const r = glowHost.getBoundingClientRect();
      glowHost.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      glowHost.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  /* ---------- Set active nav link by URL ---------- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Optional single-open behaviour within the same list
      const list = item.closest('.faq-list');
      if (list && !isOpen) list.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      item.classList.toggle('open', !isOpen);
    });
  });

  /* ---------- Page-transition loader on internal navigation ---------- */
  (function () {
    const pl = document.querySelector('.page-loader');
    if (!pl) return;
    document.addEventListener('click', function (e) {
      const a = e.target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;                       // same-page anchors
      if (a.target === '_blank' || a.hasAttribute('download')) return;   // new tab / download
      if (/^(mailto:|tel:|javascript:)/i.test(href)) return;             // special schemes
      if (a.host && a.host !== location.host) return;                    // external site
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      pl.classList.add('show'); // reveal loader while the next page loads
    });
  })();

  /* ---------- Update footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();

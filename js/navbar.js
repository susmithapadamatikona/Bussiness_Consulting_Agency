/* =========================================================
   navbar.js — Mobile menu, dropdown accordions, search
   ========================================================= */
(function () {
  'use strict';
  const burger = document.querySelector('.hamburger');
  const closeBtn = document.querySelector('.nav-close');
  const links = document.querySelector('.nav-links');

  function closeMenu() {
    if (!burger || !links) return;
    burger.classList.remove('open');
    links.classList.remove('open');
    if (closeBtn) closeBtn.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (burger && links) {
    burger.addEventListener('click', function () {
      burger.classList.toggle('open');
      links.classList.toggle('open');
      if (closeBtn) closeBtn.classList.toggle('open', links.classList.contains('open'));
      document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
    });
    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }
    // Close on link click (mobile)
    links.querySelectorAll('a:not(.drop-toggle)').forEach(function (a) {
      a.addEventListener('click', function () {
        closeMenu();
      });
    });
  }

  /* Mobile dropdown accordions */
  document.querySelectorAll('.has-drop > .drop-toggle').forEach(function (t) {
    t.addEventListener('click', function (e) {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        t.parentElement.classList.toggle('open');
      }
    });
  });

  /* Search overlay */
  const searchBtn = document.querySelector('[data-search]');
  if (searchBtn) {
    searchBtn.addEventListener('click', function () {
      let ov = document.querySelector('.search-overlay');
      if (!ov) {
        ov = document.createElement('div');
        ov.className = 'search-overlay';
        ov.innerHTML = '<div class="search-box glass"><i class="fa-solid fa-magnifying-glass"></i>' +
          '<input type="text" placeholder="Search services, insights, case studies..." autofocus>' +
          '<button class="close-search" aria-label="Close"><i class="fa-solid fa-xmark"></i></button></div>';
        document.body.appendChild(ov);
        ov.querySelector('.close-search').addEventListener('click', () => ov.classList.remove('show'));
        ov.addEventListener('click', e => { if (e.target === ov) ov.classList.remove('show'); });
        ov.querySelector('input').addEventListener('keydown', e => {
          if (e.key === 'Enter') { window.toast && window.toast('Searching for "' + e.target.value + '"...', 'info'); ov.classList.remove('show'); }
        });
      }
      requestAnimationFrame(() => { ov.classList.add('show'); ov.querySelector('input').focus(); });
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const ov = document.querySelector('.search-overlay.show');
      if (ov) ov.classList.remove('show');
      if (links && links.classList.contains('open')) { closeMenu(); }
    }
  });
})();

/* Search overlay styles injected once */
(function () {
  const css = `
  .search-overlay{position:fixed;inset:0;z-index:4000;background:rgba(5,3,16,.8);backdrop-filter:blur(8px);display:grid;place-items:start center;padding-top:18vh;opacity:0;visibility:hidden;transition:.3s}
  .search-overlay.show{opacity:1;visibility:visible}
  .search-box{display:flex;align-items:center;gap:14px;width:min(90%,640px);padding:20px 24px;font-size:1.1rem;transform:translateY(-20px);transition:.4s cubic-bezier(.22,1,.36,1)}
  .search-overlay.show .search-box{transform:translateY(0)}
  .search-box i{color:var(--primary)}
  .search-box input{flex:1;background:none;border:none;color:var(--white);font-size:1.1rem}
  .search-box input:focus{outline:none}
  .close-search{background:none;border:none;color:var(--muted-text);cursor:pointer;font-size:1.2rem}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();

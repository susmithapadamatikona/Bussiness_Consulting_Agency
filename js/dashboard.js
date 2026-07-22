/* =========================================================
   dashboard.js — Sidebar toggle, tasks, tabs, nav state
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Logged-in user (from login) ---------- */
  var user = { name: 'Guest User', email: '' };
  try {
    var stored = JSON.parse(localStorage.getItem('stackly-user') || 'null');
    if (stored && stored.name) user = stored;
  } catch (_) {}
  function initials(name) {
    var p = name.trim().split(/\s+/);
    return ((p[0] || '')[0] || 'U').toUpperCase() + (p.length > 1 ? (p[p.length - 1][0] || '').toUpperCase() : '');
  }
  var firstName = user.name.split(/\s+/)[0];
  var headerLabel = user.email || user.name;
  var set = function (id, val) { var el = document.getElementById(id); if (el) el.textContent = val; };
  set('userName', headerLabel);
  set('userAvatar', initials(user.name));
  set('userRole', user.role || 'Consultant');
  var wh = document.getElementById('welcomeHead');
  if (wh) wh.textContent = 'Welcome back, ' + firstName + ' 👋';
  // Settings form prefill
  var sn = document.getElementById('settingsName'); if (sn) sn.value = user.name;
  var se = document.getElementById('settingsEmail'); if (se) se.value = user.email;
  var sr = document.getElementById('settingsRole'); if (sr && user.role) sr.value = user.role;
  var saveBtn = document.getElementById('saveSettings');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    var n = (sn && sn.value.trim()) || user.name;
    var em = (se && se.value.trim()) || user.email;
    localStorage.setItem('stackly-user', JSON.stringify({ name: n, email: em }));
    set('userName', em || n); set('userAvatar', initials(n));
    window.toast && window.toast('Profile updated successfully.', 'success');
  });

  /* Sidebar (mobile) */
  const sidebar = document.getElementById('sidebar');
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('overlay');
  function toggle(open) {
    sidebar.classList.toggle('open', open);
    overlay.classList.toggle('show', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', () => toggle(!sidebar.classList.contains('open')));
  if (overlay) overlay.addEventListener('click', () => toggle(false));

  /* ---------- Sidebar view switching ---------- */
  const drawn = new WeakSet();
  function drawViewCharts(view) {
    view.querySelectorAll('canvas[data-chart]').forEach(function (cv) {
      if (drawn.has(cv)) return;
      const data = (cv.dataset.values || '').split(',').map(Number);
      const labels = cv.dataset.labels ? cv.dataset.labels.split(',') : null;
      if (cv.dataset.chart === 'area' && window.drawAreaChart) window.drawAreaChart(cv, data);
      else if (cv.dataset.chart === 'bar' && window.drawBarChart) window.drawBarChart(cv, data, labels);
      else if (cv.dataset.chart === 'donut' && window.drawDonut) {
        const cs = getComputedStyle(document.documentElement);
        const palette = [cs.getPropertyValue('--primary').trim(), cs.getPropertyValue('--accent').trim(), cs.getPropertyValue('--secondary').trim(), cs.getPropertyValue('--muted-text').trim()];
        window.drawDonut(cv, data.map((v, i) => ({ value: v, color: palette[i % palette.length] })));
      }
      drawn.add(cv);
    });
  }
  function showView(name) {
    document.querySelectorAll('.dash-view').forEach(function (v) {
      const on = v.dataset.view === name;
      v.classList.toggle('active', on);
      if (on) { drawViewCharts(v); document.querySelector('.dash-content').scrollTo({ top: 0 }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });
  }
  const dashLoader = document.getElementById('dashLoader');
  document.querySelectorAll('.dash-nav a[data-view]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (a.classList.contains('active')) return; // already here
      document.querySelectorAll('.dash-nav a').forEach(x => x.classList.remove('active'));
      a.classList.add('active');
      if (window.innerWidth <= 760) toggle(false);
      // Show the Stackly preloader, then reveal the target view
      if (dashLoader) dashLoader.classList.add('show');
      setTimeout(function () {
        showView(a.dataset.view);
        if (dashLoader) dashLoader.classList.remove('show');
      }, 700);
    });
  });

  /* Settings toggle switches */
  document.addEventListener('click', function (e) {
    const sw = e.target.closest('.dash-switch');
    if (sw) sw.classList.toggle('on');
  });

  /* Task toggles */
  document.querySelectorAll('.task .tcheck').forEach(function (chk) {
    function flip() {
      chk.classList.toggle('done');
      chk.closest('.task').classList.toggle('completed', chk.classList.contains('done'));
      chk.closest('.task').querySelector('.tp').classList.toggle('completed', chk.classList.contains('done'));
    }
    chk.addEventListener('click', flip);
    chk.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  });

  /* Chart tab switching (redraw with variants) */
  document.querySelectorAll('.panel-head .tabs').forEach(function (tabs) {
    const variants = {
      Year: [120, 180, 150, 220, 190, 260, 240, 310, 280, 360, 340, 420],
      Quarter: [240, 310, 280, 360, 340, 420],
      Month: [340, 360, 390, 420]
    };
    tabs.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cv = document.getElementById('revChart');
        if (cv && window.drawAreaChart && variants[btn.textContent]) window.drawAreaChart(cv, variants[btn.textContent]);
      });
    });
  });

  /* Redraw charts on resize (debounced) */
  let rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      const rev = document.getElementById('revChart');
      const bar = document.getElementById('barChart');
      const donut = document.getElementById('donutChart');
      if (rev && window.drawAreaChart) window.drawAreaChart(rev, [120,180,150,220,190,260,240,310,280,360,340,420]);
      if (bar && window.drawBarChart) window.drawBarChart(bar, [45,62,55,78,70,92,84], ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
      if (donut && window.drawDonut) {
        const cs = getComputedStyle(document.documentElement);
        window.drawDonut(donut, [
          { value: 42, color: cs.getPropertyValue('--primary').trim() },
          { value: 28, color: cs.getPropertyValue('--secondary').trim() },
          { value: 18, color: cs.getPropertyValue('--purple').trim() },
          { value: 12, color: cs.getPropertyValue('--muted-text').trim() }
        ]);
      }
    }, 250);
  });
})();

/* =========================================================
   charts.js — Lightweight canvas charts (no libraries)
   Line/area revenue chart, bar chart, donut chart
   ========================================================= */
(function () {
  'use strict';
  const CSS = getComputedStyle(document.documentElement);
  const primary = (CSS.getPropertyValue('--primary') || '#0D4B5A').trim();
  const secondary = (CSS.getPropertyValue('--secondary') || '#1C6172').trim();
  const muted = (CSS.getPropertyValue('--muted-text') || '#6B7280').trim();
  const accent = (CSS.getPropertyValue('--accent') || '#FFD319').trim();

  function hprep(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    return { ctx, w: rect.width, h: rect.height };
  }

  /* ----- Area / line chart ----- */
  window.drawAreaChart = function (canvas, data, opts) {
    opts = opts || {};
    const { ctx, w, h } = hprep(canvas);
    const pad = 26; const max = Math.max.apply(null, data) * 1.15;
    const step = (w - pad * 2) / (data.length - 1);
    const pts = data.map((v, i) => ({ x: pad + i * step, y: h - pad - (v / max) * (h - pad * 2) }));

    // grid
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) { const y = pad + (i / 4) * (h - pad * 2); ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke(); }

    let prog = 0;
    (function anim() {
      prog = Math.min(prog + 0.03, 1);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      for (let i = 0; i <= 4; i++) { const y = pad + (i / 4) * (h - pad * 2); ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke(); }
      const shown = pts.map(p => ({ x: p.x, y: h - pad - (h - pad - p.y) * prog }));
      // area fill
      const grad = ctx.createLinearGradient(0, pad, 0, h);
      grad.addColorStop(0, 'rgba(13,75,90,0.5)'); grad.addColorStop(1, 'rgba(13,75,90,0)');
      ctx.beginPath(); ctx.moveTo(shown[0].x, h - pad);
      shown.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(shown[shown.length - 1].x, h - pad); ctx.closePath(); ctx.fillStyle = grad; ctx.fill();
      // line
      ctx.beginPath(); ctx.moveTo(shown[0].x, shown[0].y);
      shown.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineWidth = 3; ctx.strokeStyle = primary; ctx.lineJoin = 'round'; ctx.stroke();
      // dots
      shown.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = primary; ctx.stroke(); });
      if (prog < 1) requestAnimationFrame(anim);
    })();
  };

  /* ----- Bar chart ----- */
  window.drawBarChart = function (canvas, data, labels) {
    const { ctx, w, h } = hprep(canvas);
    const pad = 24; const max = Math.max.apply(null, data) * 1.2;
    const bw = (w - pad * 2) / data.length * 0.55;
    const gap = (w - pad * 2) / data.length;
    let prog = 0;
    (function anim() {
      prog = Math.min(prog + 0.04, 1);
      ctx.clearRect(0, 0, w, h);
      data.forEach((v, i) => {
        const bh = (v / max) * (h - pad * 2) * prog;
        const x = pad + i * gap + (gap - bw) / 2; const y = h - pad - bh;
        const g = ctx.createLinearGradient(0, y, 0, h - pad);
        g.addColorStop(0, primary); g.addColorStop(1, secondary);
        ctx.fillStyle = g; roundRect(ctx, x, y, bw, bh, 6); ctx.fill();
        if (labels) { ctx.fillStyle = muted; ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(labels[i], x + bw / 2, h - 8); }
      });
      if (prog < 1) requestAnimationFrame(anim);
    })();
  };

  /* ----- Donut chart ----- */
  window.drawDonut = function (canvas, segments) {
    const { ctx, w, h } = hprep(canvas);
    const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 12, thick = 20;
    const total = segments.reduce((a, s) => a + s.value, 0);
    let prog = 0;
    (function anim() {
      prog = Math.min(prog + 0.03, 1);
      ctx.clearRect(0, 0, w, h);
      let start = -Math.PI / 2;
      segments.forEach(s => {
        const ang = (s.value / total) * Math.PI * 2 * prog;
        ctx.beginPath(); ctx.arc(cx, cy, r, start, start + ang);
        ctx.strokeStyle = s.color; ctx.lineWidth = thick; ctx.lineCap = 'round'; ctx.stroke();
        start += ang;
      });
      if (prog < 1) requestAnimationFrame(anim);
    })();
  };

  function roundRect(ctx, x, y, w, h, r) {
    if (h < r) r = h; ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, 0);
    ctx.arcTo(x, y + h, x, y, 0); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  /* Auto-init charts flagged in DOM once visible */
  function initChart(cv) {
    const type = cv.dataset.chart;
    const data = cv.dataset.values ? cv.dataset.values.split(',').map(Number) : [];
    const labels = cv.dataset.labels ? cv.dataset.labels.split(',') : null;
    if (type === 'area') window.drawAreaChart(cv, data);
    else if (type === 'bar') window.drawBarChart(cv, data, labels);
    else if (type === 'donut') {
      const colors = [primary, accent, '#1C6172', '#6B7280'];
      window.drawDonut(cv, data.map((v, i) => ({ value: v, color: colors[i % colors.length] })));
    }
  }
  const charts = document.querySelectorAll('canvas[data-chart]');
  if (charts.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(en => { if (en.isIntersecting) { initChart(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.3 });
    charts.forEach(c => io.observe(c));
  }
})();

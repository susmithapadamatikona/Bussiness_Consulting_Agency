/* =========================================================
   services.js — Renders the 18 service cards
   ========================================================= */
(function () {
  'use strict';
  const services = [
    { icon: 'fa-chess-knight', name: 'Business Strategy', desc: 'Data-driven roadmaps for sustained competitive advantage.' },
    { icon: 'fa-coins', name: 'Financial Consulting', desc: 'Optimize capital, manage risk and drive profitability.' },
    { icon: 'fa-magnifying-glass-chart', name: 'Market Research', desc: 'Actionable insights into markets, customers and competitors.' },
    { icon: 'fa-chart-pie', name: 'Business Analytics', desc: 'Turn raw data into intelligence with advanced analytics.' },
    { icon: 'fa-arrows-spin', name: 'Digital Transformation', desc: 'Modernize operations and reinvent your business model.' },
    { icon: 'fa-robot', name: 'AI Consulting', desc: 'Deploy intelligent automation and machine learning at scale.' },
    { icon: 'fa-microchip', name: 'Technology Consulting', desc: 'Architect resilient, future-proof technology stacks.' },
    { icon: 'fa-shield-halved', name: 'Cyber Security', desc: 'Zero-trust architecture and 24/7 threat intelligence.' },
    { icon: 'fa-cloud', name: 'Cloud Solutions', desc: 'Migrate, modernize and scale with secure cloud infra.' },
    { icon: 'fa-users-gear', name: 'Human Resources', desc: 'Build high-performing, engaged and future-ready teams.' },
    { icon: 'fa-truck-fast', name: 'Supply Chain', desc: 'Optimize logistics, sourcing and end-to-end resilience.' },
    { icon: 'fa-gears', name: 'Operations Management', desc: 'Streamline processes for efficiency and quality.' },
    { icon: 'fa-triangle-exclamation', name: 'Risk Management', desc: 'Identify, assess and mitigate enterprise-wide risk.' },
    { icon: 'fa-hand-holding-dollar', name: 'Investment Advisory', desc: 'Strategic capital allocation and portfolio guidance.' },
    { icon: 'fa-rocket', name: 'Startup Consulting', desc: 'From idea to scale with product and go-to-market strategy.' },
    { icon: 'fa-chalkboard-user', name: 'Corporate Training', desc: 'Upskill your workforce with tailored programs.' },
    { icon: 'fa-user-tie', name: 'Leadership Development', desc: 'Cultivate the leaders who will drive your future.' },
    { icon: 'fa-wand-magic-sparkles', name: 'Business Automation', desc: 'Automate workflows to save time and reduce errors.' }
  ];

  const grid = document.getElementById('services-grid');
  if (!grid) return;
  grid.innerHTML = services.map((s, i) => `
    <article class="card svc-card tilt" data-reveal data-delay="${(i % 3) + 1}">
      <div class="tilt-inner">
        <div class="icon-badge"><i class="fa-solid ${s.icon}"></i></div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <a href="contact.html" class="arrow">Learn More <i class="fa-solid fa-arrow-right"></i></a>
      </div>
    </article>`).join('');

  // re-run reveal + tilt for injected nodes
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1 });
  grid.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
  grid.querySelectorAll('.tilt').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(900px) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg) translateY(-6px)';
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });
})();

/* =========================================================
   components.js — Injects shared navbar + footer
   Load FIRST (before navbar.js / main.js) on inner pages.
   Add <div id="nav-mount"></div> and <div id="footer-mount"></div>
   ========================================================= */
(function () {
  'use strict';

  const NAV = `
  <header class="navbar">
    <nav class="nav-inner" aria-label="Primary">
      <a href="index.html" class="logo"><img src="assets/stackly-whitish_blue-logo.webp" alt="Stackly" class="logo-img"></a>
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="services.html">Services</a></li>
        <li class="has-drop">
          <a href="#" class="drop-toggle">Company <i class="fa-solid fa-chevron-down" style="font-size:.7rem"></i></a>
          <div class="dropdown">
            <a href="industries.html">Industries</a>
            <a href="solutions.html">Solutions</a>
            <a href="case-studies.html">Case Studies</a>
            <a href="team.html">Our Team</a>
            <a href="careers.html">Careers</a>
          </div>
        </li>
        <li><a href="pricing.html">Pricing</a></li>
        <li class="has-drop">
          <a href="blog.html" class="drop-toggle">Resources <i class="fa-solid fa-chevron-down" style="font-size:.7rem"></i></a>
          <div class="dropdown">
            <a href="blog.html">Blog</a>
            <a href="faq.html">FAQ</a>
            <a href="contact.html">Contact</a>
          </div>
        </li>
      </ul>
      <div class="nav-actions">
        <button class="icon-btn hide-mobile" data-theme-toggle aria-label="Toggle theme"><i class="fa-solid fa-sun"></i></button>
        <a href="login.html" class="btn btn-ghost btn-sm hide-mobile">Login</a>
        <a href="register.html" class="btn btn-sm hide-mobile">Get Started</a>
        <button class="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </nav>
  </header>`;

  const FOOTER = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <a href="index.html" class="logo" style="margin-bottom:18px"><img src="assets/stackly-whitish_blue-logo.webp" alt="Stackly" class="logo-img"></a>
          <p>Future-ready consulting for businesses that scale, innovate and lead. We turn ambition into measurable outcomes.</p>
          <div class="social-row"><a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a><a href="#" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a><a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a></div>
        </div>
        <div class="footer-col"><h4>Company</h4><ul class="footer-links"><li><a href="about.html">About Us</a></li><li><a href="team.html">Our Team</a></li><li><a href="careers.html">Careers</a></li><li><a href="case-studies.html">Case Studies</a></li><li><a href="contact.html">Contact</a></li></ul></div>
        <div class="footer-col"><h4>Services</h4><ul class="footer-links"><li><a href="services.html">Strategy</a></li><li><a href="services.html">AI Consulting</a></li><li><a href="services.html">Finance</a></li><li><a href="services.html">Cyber Security</a></li><li><a href="industries.html">Industries</a></li></ul></div>
        <div class="footer-col"><h4>Get in Touch</h4><ul class="footer-links"><li><a href="#"><i class="fa-solid fa-location-dot"></i> 500 Market St, San Francisco</a></li><li><a href="tel:+18005550100"><i class="fa-solid fa-phone"></i> +1 (800) 555-0100</a></li><li><a href="mailto:hello@novexa.com"><i class="fa-solid fa-envelope"></i> hello@novexa.com</a></li><li><a href="#"><i class="fa-solid fa-clock"></i> Mon–Fri, 9AM–6PM</a></li></ul><div class="footer-news"><form data-newsletter style="display:flex;gap:8px;width:100%"><input type="email" placeholder="Your email" aria-label="Email"><button class="btn btn-sm" type="submit"><i class="fa-solid fa-paper-plane"></i></button></form></div></div>
      </div>
      <div class="footer-bottom">
        <p>© <span data-year>2026</span> Novexa Consulting. All rights reserved.</p>
        <div class="flex gap"><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="faq.html">FAQ</a></div>
      </div>
    </div>
  </footer>`;

  const navMount = document.getElementById('nav-mount');
  const footMount = document.getElementById('footer-mount');
  if (navMount) navMount.outerHTML = NAV;
  if (footMount) footMount.outerHTML = FOOTER;
})();

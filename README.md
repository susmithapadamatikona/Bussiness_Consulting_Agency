# Novexa Consulting — Futuristic Business Consulting Website

A premium, enterprise-grade, fully responsive **Business Consulting Agency** website built with **only HTML5, CSS3 and Vanilla JavaScript** — no React, no Bootstrap, no Tailwind, no backend frameworks.

It features advanced 3D CSS transforms, glassmorphism UI, live interactive charts (pure canvas, no libraries), scroll-reveal animations, animated counters, particle backgrounds, a full glassmorphism auth flow and a corporate admin dashboard — all in a consistent dark-purple brand palette.

---

## ✨ Highlights

- **18 fully linked pages** — marketing site, auth flow, dashboard and 404
- **Glassmorphism** cards, navbar, dropdowns and mega menu
- **3D effects** — tilt cards, rotating cubes, floating panels, mouse parallax
- **Custom canvas charts** — animated area, bar and donut charts (zero dependencies)
- **AOS-lite** scroll reveal engine + live animated counters & progress bars
- **Dark / Light mode** toggle (persisted in `localStorage`)
- **Full form validation** — login, register, contact, careers, password strength meter, searchable country dropdown with flags, OTP verification
- **Reusable components** — navbar & footer injected via `components.js`
- **100% responsive**, mobile-first, accessible (semantic HTML, ARIA labels, reduced-motion support)

---

## 🎨 Color Palette

Deep-navy corporate scheme with electric-blue + teal brand accents (enterprise "trust + premium").

| Token | Value | Role |
|-------|-------|------|
| `--primary-bg` | `#060B18` | Page background (deep navy) |
| `--secondary-bg` | `#0B1526` | Alternating sections |
| `--card-bg` | `#101F38` | Cards / panels |
| `--section-bg` | `#0D1B31` | Bands |
| `--primary` | `#2E7DFF` | Electric corporate blue |
| `--secondary` | `#14B8A6` | Teal |
| `--purple` | `#1B3A66` | Steel blue (accents) |
| `--magenta` | `#0A2A4A` | Deep ocean (accents) |
| `--white` | `#FFFFFF` | Headings |
| `--light-text` | `#E6ECF5` | Body text |
| `--muted-text` | `#8399B8` | Secondary text |

---

## 📁 Folder Structure

```
business-consulting/
├── index.html            # Home
├── about.html            # About Us
├── services.html         # 18 services
├── industries.html       # 12 industries
├── solutions.html        # Solutions
├── case-studies.html     # Case Studies
├── pricing.html          # Pricing (monthly/yearly toggle)
├── team.html             # Team
├── careers.html          # Careers + application form
├── blog.html             # Blog grid + sidebar
├── blog-details.html     # Single article
├── faq.html              # Searchable accordion
├── contact.html          # Contact form + map
├── login.html            # Login
├── register.html         # Register (country dropdown, strength meter)
├── forgot-password.html  # 4-step reset flow (email → OTP → reset → success)
├── dashboard.html        # Admin dashboard with live charts
├── 404.html              # Error page
│
├── css/
│   ├── style.css         # Design system: tokens, navbar, footer, buttons, cards, forms
│   ├── animations.css    # Keyframes, 3D, scroll reveal, particles
│   ├── home.css          # Home + shared content sections
│   ├── auth.css          # Login / register / forgot password
│   ├── dashboard.css     # Dashboard layout
│   └── responsive.css    # Mobile-first breakpoints
│
├── js/
│   ├── components.js     # Injects shared navbar + footer
│   ├── main.js           # Loader, scroll, theme, toasts, counters, tilt, typing
│   ├── navbar.js         # Mobile menu, dropdowns, search overlay
│   ├── animations.js     # Scroll reveal + parallax
│   ├── charts.js         # Canvas area / bar / donut charts
│   ├── services.js       # Renders 18 service cards
│   ├── auth.js           # Auth validation, strength, country picker, OTP
│   ├── contact.js        # Contact form validation
│   └── dashboard.js      # Sidebar, tasks, chart tabs
│
└── README.md
```

> Note: `assets/`, `vendor/` and `fonts/` folders are placeholders — this build uses CSS-generated
> visuals, Google Fonts and Font Awesome (via CDN) so no binary assets are required to run it.

---

## 🚀 Getting Started

No build step required. Just open `index.html` in any modern browser.

For the best experience (so relative links and `fetch`-free component injection behave), serve it locally:

```bash
# Python
python -m http.server 8000

# Node (if you have it)
npx serve .
```

Then visit **http://localhost:8000**.

---

## 🔗 Demo Flow

1. **Home → Register** → creates account → redirects to **Login**
2. **Login** (any valid email + 6+ char password) → redirects to **Dashboard**
3. **Forgot Password** → email → OTP → new password → success
4. **Dashboard** → live animated charts, toggleable tasks, responsive sidebar

_All auth is front-end simulation only — there is no backend._

---

## 🧩 Tech

HTML5 · CSS3 (custom properties, 3D transforms, keyframes, backdrop-filter) · Vanilla JS (ES5-safe, no modules required) · IntersectionObserver · Canvas 2D · Google Fonts (Space Grotesk, Plus Jakarta Sans) · Font Awesome 6.

## 📄 License

Provided as-is for commercial and educational use. Brand name "Novexa" is fictional.

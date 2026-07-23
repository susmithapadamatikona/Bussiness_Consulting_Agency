/* =========================================================
   auth.js — Login, Register, Forgot Password logic
   Validation, password strength, country dropdown, OTP,
   multi-step flow, redirects
   ========================================================= */
(function () {
  'use strict';
  const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  function mark(input, ok) {
    const f = input.closest('.field');
    if (!f) return ok;
    f.classList.toggle('invalid', !ok);
    f.classList.toggle('valid', ok && input.value.trim() !== '');
    return ok;
  }

  /* ---------- Password show/hide ---------- */
  document.querySelectorAll('.pass-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const input = btn.parentElement.querySelector('input');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.querySelector('i').className = show ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    });
  });

  /* ---------- Password strength ---------- */
  function strength(pw) {
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
    if (/\d/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s; // 0..4
  }
  function bindStrength(inputId, barId, labelId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const bar = document.getElementById(barId), label = document.getElementById(labelId);
    const colors = ['#ff5c8a', '#ff5c8a', '#ffb703', '#1C6172', '#29c98a'];
    const words = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
    input.addEventListener('input', function () {
      const s = input.value ? strength(input.value) : 0;
      bar.style.width = (s / 4 * 100) + '%';
      bar.style.background = colors[s];
      label.textContent = input.value ? words[s] : 'Password strength';
      label.style.color = input.value ? colors[s] : 'var(--muted-text)';
    });
  }
  bindStrength('regPass', 'strengthBar', 'strengthLabel');
  bindStrength('newPass', 'strengthBar2', 'strengthLabel2');

  /* ---------- Social buttons ---------- */
  document.querySelectorAll('[data-social]').forEach(function (b) {
    b.addEventListener('click', function () {
      window.location.href = '404.html';
    });
  });

  /* ---------- Role dropdown ---------- */
  document.querySelectorAll('[data-role-select]').forEach(function (wrap) {
    const btn = wrap.querySelector('.role-btn');
    const menu = wrap.querySelector('.role-menu');
    const label = wrap.querySelector('.role-value');
    const hidden = wrap.querySelector('input[name="role"]');
    const options = wrap.querySelectorAll('[data-role-option]');

    if (!btn || !menu || !label || !hidden) return;

    function setRole(value) {
      hidden.value = value;
      label.textContent = value;
      options.forEach(function (opt) {
        opt.classList.toggle('active', opt.dataset.roleOption === value);
      });
    }

    function openMenu() {
      wrap.classList.add('open');
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      wrap.classList.remove('open');
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    }

    setRole(hidden.value || label.textContent.trim() || 'Administrator');
    btn.addEventListener('click', function () {
      if (menu.hidden) openMenu(); else closeMenu();
    });
    options.forEach(function (opt) {
      opt.addEventListener('click', function () {
        setRole(opt.dataset.roleOption);
        closeMenu();
      });
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  });

  /* ---------- LOGIN ---------- */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = loginForm.email, pass = loginForm.password;
      const okE = mark(email, emailRe.test(email.value));
      const okP = mark(pass, pass.value.length >= 6);
      if (okE && okP) {
        const emailVal = email.value.trim();
        // Build a display name from the email (or a matching registered account)
        let name = emailVal.split('@')[0].replace(/[._\-]+/g, ' ').trim()
          .replace(/\b\w/g, c => c.toUpperCase());
        try {
          const reg = JSON.parse(localStorage.getItem('stackly-registered') || 'null');
          if (reg && reg.email && reg.email.toLowerCase() === emailVal.toLowerCase() && reg.name) name = reg.name;
        } catch (_) {}
        const role = (loginForm.role && loginForm.role.value) || 'Administrator';
        localStorage.setItem('stackly-user', JSON.stringify({ name: name, email: emailVal, role: role }));
        const btn = loginForm.querySelector('button[type=submit]');
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Signing in...'; btn.disabled = true;
        window.toast('Welcome back! Redirecting to your dashboard...', 'success');
        setTimeout(() => location.href = 'dashboard.html', 1200);
      } else window.toast('Please check your email and password.', 'error');
    });
  }

  /* ---------- REGISTER ---------- */
  const regForm = document.getElementById('registerForm');
  if (regForm) {
    // Country dropdown
    const countries = [
      { n: 'United States', d: '+1', f: '🇺🇸' }, { n: 'United Kingdom', d: '+44', f: '🇬🇧' },
      { n: 'Canada', d: '+1', f: '🇨🇦' }, { n: 'Australia', d: '+61', f: '🇦🇺' },
      { n: 'Germany', d: '+49', f: '🇩🇪' }, { n: 'France', d: '+33', f: '🇫🇷' },
      { n: 'India', d: '+91', f: '🇮🇳' }, { n: 'Singapore', d: '+65', f: '🇸🇬' },
      { n: 'United Arab Emirates', d: '+971', f: '🇦🇪' }, { n: 'Japan', d: '+81', f: '🇯🇵' },
      { n: 'Brazil', d: '+55', f: '🇧🇷' }, { n: 'South Africa', d: '+27', f: '🇿🇦' },
      { n: 'Netherlands', d: '+31', f: '🇳🇱' }, { n: 'Spain', d: '+34', f: '🇪🇸' },
      { n: 'Italy', d: '+39', f: '🇮🇹' }, { n: 'Mexico', d: '+52', f: '🇲🇽' },
      { n: 'China', d: '+86', f: '🇨🇳' }, { n: 'Sweden', d: '+46', f: '🇸🇪' }
    ];
    const btn = document.getElementById('countryBtn');
    const menu = document.getElementById('countryMenu');
    const list = document.getElementById('countryList');
    const search = document.getElementById('countrySearch');
    const flag = document.getElementById('flagEmoji');
    const dial = document.getElementById('dialCode');
    function renderCountries(filter) {
      list.innerHTML = countries.filter(c => c.n.toLowerCase().includes((filter || '').toLowerCase()))
        .map(c => `<li data-d="${c.d}" data-f="${c.f}"><span>${c.f}</span> ${c.n} <span style="margin-left:auto;color:var(--muted-text)">${c.d}</span></li>`).join('');
      list.querySelectorAll('li').forEach(li => li.addEventListener('click', function () {
        flag.textContent = li.dataset.f; dial.textContent = li.dataset.d; menu.classList.remove('open');
      }));
    }
    renderCountries('');
    btn.addEventListener('click', () => { menu.classList.toggle('open'); if (menu.classList.contains('open')) search.focus(); });
    search.addEventListener('input', e => renderCountries(e.target.value));
    document.addEventListener('click', e => { if (!e.target.closest('.country-select')) menu.classList.remove('open'); });

    regForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let ok = true;
      ok &= mark(regForm.company, regForm.company.value.trim().length >= 2);
      ok &= mark(regForm.name, regForm.name.value.trim().length >= 2);
      ok &= mark(regForm.email, emailRe.test(regForm.email.value));
      ok &= mark(regForm.phone, /^[\d\s()-]{6,}$/.test(regForm.phone.value));
      ok &= mark(regForm.password, regForm.password.value.length >= 8);
      ok &= mark(regForm.confirm, regForm.confirm.value === regForm.password.value && regForm.confirm.value !== '');
      if (!regForm.terms.checked) { ok = false; window.toast('Please accept the terms to continue.', 'error'); }
      if (ok) {
        localStorage.setItem('stackly-registered', JSON.stringify({
          name: regForm.name.value.trim(),
          email: regForm.email.value.trim(),
          company: regForm.company.value.trim(),
          role: (regForm.role && regForm.role.value) || 'Administrator'
        }));
        const b = regForm.querySelector('button[type=submit]');
        b.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Creating...'; b.disabled = true;
        window.toast('Account created! Redirecting to login...', 'success');
        setTimeout(() => location.href = 'login.html', 1400);
      } else if (regForm.terms.checked) window.toast('Please fix the highlighted fields.', 'error');
    });
  }

  /* ---------- FORGOT PASSWORD (multi-step) ---------- */
  const emailForm = document.getElementById('emailForm');
  if (emailForm) {
    function goStep(n) {
      document.querySelectorAll('.auth-step').forEach(s => s.classList.remove('active'));
      document.getElementById('step' + n).classList.add('active');
    }
    emailForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (mark(emailForm.email, emailRe.test(emailForm.email.value))) {
        window.toast('Verification code sent to your email.', 'success');
        goStep(2);
        const first = document.querySelector('#step2 .otp-row input'); if (first) first.focus();
      } else window.toast('Enter a valid email.', 'error');
    });

    // OTP auto-advance
    const otpInputs = document.querySelectorAll('#step2 .otp-row input');
    otpInputs.forEach(function (inp, i) {
      inp.addEventListener('input', function () {
        inp.value = inp.value.replace(/\D/g, '');
        if (inp.value && i < otpInputs.length - 1) otpInputs[i + 1].focus();
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !inp.value && i > 0) otpInputs[i - 1].focus();
      });
    });
    const otpForm = document.getElementById('otpForm');
    otpForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const code = Array.from(otpInputs).map(i => i.value).join('');
      if (code.length === 6) { window.toast('Code verified!', 'success'); goStep(3); }
      else window.toast('Please enter all 6 digits.', 'error');
    });
    document.getElementById('resend').addEventListener('click', function (e) { e.preventDefault(); window.toast('A new code has been sent.', 'info'); });

    const resetForm = document.getElementById('resetForm');
    resetForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const okP = mark(resetForm.password, resetForm.password.value.length >= 8);
      const okC = mark(resetForm.confirm, resetForm.confirm.value === resetForm.password.value && resetForm.confirm.value !== '');
      if (okP && okC) goStep(4);
      else window.toast('Please check your passwords.', 'error');
    });
  }
})();

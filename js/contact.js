/* =========================================================
   contact.js — Contact form validation + toast feedback
   ========================================================= */
(function () {
  'use strict';
  const form = document.getElementById('contactForm');
  if (!form) return;

  const rules = {
    name: v => v.trim().length >= 2,
    email: v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),
    phone: v => v === '' || /^[+\d][\d\s()-]{6,}$/.test(v),
    message: v => v.trim().length >= 5
  };

  function validateField(input) {
    const field = input.closest('.field');
    const rule = rules[input.name];
    if (!rule) return true;
    const ok = rule(input.value);
    field.classList.toggle('invalid', !ok);
    field.classList.toggle('valid', ok && input.value.trim() !== '');
    return ok;
  }

  form.querySelectorAll('input, textarea').forEach(function (input) {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', function () { if (input.closest('.field').classList.contains('invalid')) validateField(input); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach(function (input) { if (!validateField(input)) ok = false; });
    const phone = form.querySelector('[name="phone"]');
    if (phone && !validateField(phone)) ok = false;

    if (ok) {
      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      setTimeout(function () {
        window.toast('Message sent! We\'ll get back to you within 24 hours.', 'success');
        form.reset();
        form.querySelectorAll('.valid').forEach(f => f.classList.remove('valid'));
        btn.innerHTML = orig; btn.disabled = false;
      }, 1200);
    } else {
      window.toast('Please correct the highlighted fields.', 'error');
    }
  });
})();

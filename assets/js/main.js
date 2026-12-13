/* Joe's Handyman — main.js (vanilla, deferred)
   Website built & donated by LSC Software — https://liftme.co.za */
const CONFIG = { whatsapp: '27820000000', phoneIntl: '+27820000000', formEndpoint: '' };

(function () {
  'use strict';

  var doc = document;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DEFAULT_WA = 'Hi Joe, I found you on joeshandyman.co.za. I need help with: ';

  function waUrl(text) {
    return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text);
  }

  /* 1. data-wa-text -> wa.me link with prefilled text ------------------- */
  $$('[data-wa-text]').forEach(function (el) {
    el.setAttribute('href', waUrl(el.getAttribute('data-wa-text')));
    if (!el.hasAttribute('target')) { el.setAttribute('target', '_blank'); }
    el.setAttribute('rel', 'noopener');
  });

  /* 2. Mobile nav toggle ------------------------------------------------- */
  var toggle = $('.nav-toggle');
  var nav = $('#site-nav');
  function setNav(open) {
    if (!toggle || !nav) { return; }
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        toggle.focus();
      }
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setNav(false); }
    });
    doc.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') === 'true' && !e.target.closest('.site-header')) { setNav(false); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1040) { setNav(false); } });
  }

  /* 3. Header compact on scroll ----------------------------------------- */
  var header = $('.site-header');
  if (header) {
    var ticking = false;
    var onScroll = function () {
      header.classList.toggle('is-compact', window.scrollY > 24);
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  }

  /* 4. Fade-up reveal ---------------------------------------------------- */
  var reveals = $$('.reveal');
  if (reveals.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* 5. Footer year ------------------------------------------------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* 6. Click tracking (dataLayer) --------------------------------------- */
  window.dataLayer = window.dataLayer || [];
  function trackLocation(a) {
    if (a.closest('.action-bar')) { return 'action-bar'; }
    if (a.closest('.site-header')) { return 'header'; }
    if (a.closest('.site-footer')) { return 'footer'; }
    var holder = a.closest('[data-track-loc]') || a.closest('section[id], [id]');
    if (holder) { return holder.getAttribute('data-track-loc') || holder.id; }
    return (location.pathname || '/');
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) { return; }
    var href = a.getAttribute('href') || '';
    var method = null;
    if (href.indexOf('tel:') === 0) { method = 'call'; }
    else if (href.indexOf('wa.me/') > -1) { method = 'whatsapp'; }
    else if (href.indexOf('mailto:') === 0) { method = 'email'; }
    if (method) {
      window.dataLayer.push({ event: 'lead_click', method: method, location: trackLocation(a) });
    }
  });

  /* 7. "Free quote" links: smooth-scroll to the form if this page has one */
  doc.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href="/#quote"]') : null;
    var target = $('#quote');
    if (a && target && location.pathname !== '/' && location.pathname !== '/index.html') {
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      var first = $('input, select, textarea', target);
      if (first && first.type !== 'checkbox' && first.type !== 'radio') { try { first.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    }
  });

  /* 8. Quote form -------------------------------------------------------- */
  var form = $('.quote-form');
  if (form) {
    var successBox = $('.form-success', form.parentNode);
    var errorBox = $('.form-error', form);
    var phoneField = $('[name="phone"]', form);
    var nameField = $('[name="name"]', form);
    var detailsField = $('[name="details"]', form);

    var cleanPhone = function (v) { return (v || '').replace(/[\s\-().]/g, ''); };
    var validPhone = function (v) {
      var p = cleanPhone(v);
      return /^0\d{9}$/.test(p) || /^\+27\d{9}$/.test(p) || /^27\d{9}$/.test(p);
    };
    var setError = function (field, msg) {
      var holder = field.closest('.field') || field.closest('fieldset');
      var err = holder && $('.field-error', holder);
      if (err) { err.textContent = msg || ''; }
      if (field.setAttribute) {
        if (msg) { field.setAttribute('aria-invalid', 'true'); } else { field.removeAttribute('aria-invalid'); }
      }
    };
    var selectedJobs = function () {
      return $$('input[name="jobs"]:checked', form).map(function (i) { return i.value; });
    };
    var val = function (name) { var f = $('[name="' + name + '"]', form); return f ? f.value.trim() : ''; };
    var timingVal = function () { var r = $('input[name="timing"]:checked', form); return r ? r.value : ''; };

    var validate = function () {
      var firstBad = null;
      var bad = function (field, msg) { setError(field, msg); if (!firstBad) { firstBad = field; } };
      setError(nameField, ''); setError(phoneField, '');
      var jobsFs = $('.js-jobs', form); if (jobsFs) { var je = $('.field-error', jobsFs); if (je) { je.textContent = ''; } }
      if (nameField.value.trim().length < 2) { bad(nameField, 'Please tell me your name.'); }
      if (!phoneField.value.trim()) { bad(phoneField, 'Please add a phone number so I can reach you.'); }
      else if (!validPhone(phoneField.value)) { bad(phoneField, 'That number looks off. Try 082 000 0000 or +27 82 000 0000.'); }
      if (!selectedJobs().length && detailsField.value.trim().length < 3) {
        var firstChip = $('input[name="jobs"]', form);
        if (jobsFs) { var e2 = $('.field-error', jobsFs); if (e2) { e2.textContent = 'Pick at least one job type, or describe the job below.'; } }
        if (!firstBad && firstChip) { firstBad = firstChip; }
      }
      if (firstBad) { firstBad.focus(); return false; }
      return true;
    };

    var buildMessage = function () {
      var lines = ['Hi Joe, I found you on joeshandyman.co.za. I’d like a free quote.'];
      var jobs = selectedJobs();
      if (jobs.length) { lines.push('Job: ' + jobs.join(', ')); }
      if (val('details')) { lines.push('Details: ' + val('details')); }
      if (val('suburb')) { lines.push('Suburb: ' + val('suburb')); }
      if (timingVal()) { lines.push('When: ' + timingVal()); }
      lines.push('Name: ' + val('name'));
      lines.push('Phone: ' + val('phone'));
      lines.push('I can send photos here too.');
      return lines.join('\n');
    };

    var showSuccess = function (mode) {
      var msg = $('.js-success-msg', successBox);
      var nm = $('.js-name', successBox);
      var waBtn = $('.js-success-wa', successBox);
      if (nm) { nm.textContent = val('name') ? ', ' + val('name').split(' ')[0] : ''; }
      if (msg) {
        msg.textContent = mode === 'sent'
          ? 'Your request is with me. I’ll get back to you as soon as I can. If you have photos of the job, WhatsApp them to me. They make the quote much clearer.'
          : 'Your message is ready in WhatsApp. Just tap send there. If it didn’t open, use the button below. Photos of the job help me quote clearly.';
      }
      if (waBtn) {
        waBtn.setAttribute('href', waUrl('Hi Joe, I’ve just sent a quote request on joeshandyman.co.za' + (val('name') ? ' (' + val('name') + ')' : '') + '. Here are some photos of the job:'));
      }
      form.hidden = true;
      successBox.hidden = false;
      successBox.focus();
      if (successBox.scrollIntoView) { successBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (errorBox) { errorBox.hidden = true; }
      var hp = $('[name="website"]', form);
      if (hp && hp.value) { showSuccess('sent'); return; } /* honeypot: bots get a fake thank-you */
      if (!validate()) { return; }

      window.dataLayer.push({ event: 'lead_form_submit', location: form.getAttribute('data-track-loc') || (location.pathname || '/') });

      if (CONFIG.formEndpoint) {
        var payload = {
          name: val('name'), phone: val('phone'), suburb: val('suburb'), timing: timingVal(),
          jobs: selectedJobs(), details: val('details'), page: location.href
        };
        var btn = $('button[type="submit"]', form);
        if (btn) { btn.disabled = true; btn.setAttribute('data-label', btn.textContent); btn.textContent = 'Sending…'; }
        fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        }).then(function (r) {
          if (!r.ok) { throw new Error('bad status'); }
          showSuccess('sent');
        }).catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = btn.getAttribute('data-label') || 'Get my free quote'; }
          if (errorBox) {
            errorBox.hidden = false;
            errorBox.textContent = 'Sorry, that didn’t go through. Please try again, or WhatsApp me directly.';
            errorBox.focus && errorBox.focus();
          }
        });
      } else {
        var url = waUrl(buildMessage());
        window.open(url, '_blank', 'noopener');
        showSuccess('whatsapp');
      }
    });

    /* clear errors as people fix them */
    [nameField, phoneField].forEach(function (f) { f.addEventListener('input', function () { setError(f, ''); }); });

    var resetBtn = $('.js-reset', successBox);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        successBox.hidden = true;
        form.hidden = false;
        nameField.focus();
      });
    }
  }
})();

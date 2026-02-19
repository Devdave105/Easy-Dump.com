/* ============================================================
   EASY DUMP – MAIN.JS  (Updated with Slider)
   ============================================================ */

'use strict';

/* ============================================================
   1. PAGE LOADER — 4 seconds then fade out
============================================================ */
const loader = document.getElementById('page-loader');
if (loader) {
  setTimeout(() => loader.classList.add('fade-out'), 4000);
}

/* ============================================================
   2. HERO SLIDER — dots + swipe only, no arrows
============================================================ */
(function() {
  const slides  = document.querySelectorAll('.hero-slide');
  const dots    = document.querySelectorAll('.slider-dot');
  if (!slides.length) return;

  let current = 0;
  let timer   = null;
  const DELAY = 5500;

  function goTo(index) {
    // Remove active from current
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');

    // Reflow to restart dot animation
    void dots[current].offsetWidth;

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), DELAY);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(+dot.dataset.dot);
      startAuto(); // restart timer
    });
  });

  // Touch swipe support
  let touchStartX = 0;
  const sliderEl = document.getElementById('hero-slider');
  if (sliderEl) {
    sliderEl.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    sliderEl.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goTo(diff > 0 ? current + 1 : current - 1);
        startAuto();
      }
    }, { passive: true });
  }

  // Keyboard arrow support
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { goTo(current - 1); startAuto(); }
    if (e.key === 'ArrowRight') { goTo(current + 1); startAuto(); }
  });

  startAuto();
})();

/* ============================================================
   3. MOBILE NAVIGATION  (Fixed — moved outside header)
============================================================ */
const hamburger      = document.getElementById('hamburger');
const mobileNav      = document.getElementById('mobile-nav');
const mobileOverlay  = document.getElementById('mobile-overlay');
const mobileClose    = document.getElementById('mobile-nav-close');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');

function openNav() {
  mobileNav.classList.add('active');
  mobileOverlay.classList.add('active');
  hamburger.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeNav() {
  mobileNav.classList.remove('active');
  mobileOverlay.classList.remove('active');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mobileNav.classList.contains('active') ? closeNav() : openNav();
});

if (mobileClose) mobileClose.addEventListener('click', closeNav);
mobileOverlay.addEventListener('click', closeNav);

mobileNavLinks.forEach(link => link.addEventListener('click', closeNav));

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
    closeNav();
    hamburger.focus();
  }
});

/* ============================================================
   3. STICKY HEADER SHADOW
============================================================ */
const header = document.getElementById('site-header');

window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 20
    ? '0 4px 28px rgba(0,0,0,0.28)'
    : '0 2px 20px rgba(0,0,0,0.2)';
}, { passive: true });

/* ============================================================
   4. ACTIVE NAV LINK — Scroll Spy
============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) + 20 || 90;
  let current = '';
  sections.forEach(s => {
    if (s.getBoundingClientRect().top <= offset) current = s.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* ============================================================
   5. BACK TO TOP BUTTON  (Fixed)
============================================================ */
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 380) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   6. SMOOTH SCROLL FOR ALL ANCHORS
============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const id = this.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 70;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================================================
   7. SCROLL REVEAL — IntersectionObserver
============================================================ */
const revealTargets = document.querySelectorAll(
  '.service-card, .feature-item, .partner-card, .contact-card, .aig-item, .section-header, .about-content, .about-visual, .why-us-text, .why-us-features, .founder-card, .partner-cta-strip'
);

revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

revealTargets.forEach(el => revealObserver.observe(el));

// Stagger service cards
document.querySelectorAll('.service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});
document.querySelectorAll('.partner-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.05}s`;
});
document.querySelectorAll('.feature-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.1}s`;
});

/* ============================================================
   8. CONTACT FORM VALIDATION & SUBMISSION
============================================================ */
const form       = document.getElementById('contact-form');
const submitBtn  = document.getElementById('form-submit');
const successMsg = document.getElementById('form-success');

const fields = {
  name:    { el: document.getElementById('full-name'), err: document.getElementById('err-name'),    required: true },
  phone:   { el: document.getElementById('phone'),      err: document.getElementById('err-phone'),   required: true },
  email:   { el: document.getElementById('email'),      err: document.getElementById('err-email'),   required: false },
  service: { el: document.getElementById('service'),    err: document.getElementById('err-service'), required: true },
};

const showErr  = (f, msg) => { f.el.classList.add('error'); f.err.textContent = msg; };
const clearErr = (f) => { f.el.classList.remove('error'); f.err.textContent = ''; };
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validPhone = v => /^[\d\s\-\+\(\)]{7,20}$/.test(v.trim());

function validateAll() {
  let ok = true;

  const nv = fields.name.el.value.trim();
  if (!nv) { showErr(fields.name, 'Please enter your full name.'); ok = false; }
  else if (nv.length < 2) { showErr(fields.name, 'Name must be at least 2 characters.'); ok = false; }
  else clearErr(fields.name);

  const pv = fields.phone.el.value.trim();
  if (!pv) { showErr(fields.phone, 'Please enter your phone number.'); ok = false; }
  else if (!validPhone(pv)) { showErr(fields.phone, 'Please enter a valid phone number.'); ok = false; }
  else clearErr(fields.phone);

  const ev = fields.email.el.value.trim();
  if (ev && !validEmail(ev)) { showErr(fields.email, 'Please enter a valid email address.'); ok = false; }
  else clearErr(fields.email);

  if (!fields.service.el.value) { showErr(fields.service, 'Please select a service.'); ok = false; }
  else clearErr(fields.service);

  return ok;
}

Object.values(fields).forEach(f => {
  f.el.addEventListener('input', () => { if (f.el.classList.contains('error')) clearErr(f); });
  f.el.addEventListener('blur', () => {
    if (f === fields.email && f.el.value.trim() && !validEmail(f.el.value.trim())) showErr(f, 'Please enter a valid email address.');
    if (f === fields.phone && f.el.value.trim() && !validPhone(f.el.value.trim())) showErr(f, 'Please enter a valid phone number.');
  });
});

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateAll()) {
      const firstErr = form.querySelector('.error');
      if (firstErr) firstErr.focus();
      return;
    }

    const btnText = submitBtn.querySelector('.btn-text');
    submitBtn.disabled = true;
    btnText.textContent = 'Sending…';

    setTimeout(() => {
      // Hide all form groups
      form.querySelectorAll('.form-group, .form-row').forEach(el => { el.style.display = 'none'; });
      submitBtn.style.display = 'none';
      successMsg.classList.add('visible');

      // Reset after 9 seconds
      setTimeout(() => {
        form.reset();
        form.querySelectorAll('.form-group, .form-row').forEach(el => { el.style.display = ''; });
        submitBtn.style.display = '';
        submitBtn.disabled = false;
        btnText.textContent = 'Send Message';
        successMsg.classList.remove('visible');
      }, 9000);
    }, 1800);
  });
}

/* ============================================================
   9. FOOTER YEAR
============================================================ */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   10. PARTNER CARD HOVER RIPPLE (subtle touch)
============================================================ */
document.querySelectorAll('.partner-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.borderLeftColor = 'rgba(46,125,50,0.4)';
  });
  card.addEventListener('mouseleave', function() {
    this.style.borderLeftColor = '';
  });
});
/* ============================================================
   PORTFOLIO — CYRIL MARK MANTE
   script.js — Navigation, scroll effects, reveal, form, theme toggle
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Theme Toggle ──────────────────────────────────────────
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  // Get saved theme or default to system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

  // Apply initial theme
  setTheme(currentTheme);

  // Toggle button click handler
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  function setTheme(theme) {
    const isLight = theme === 'light';
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    }
    if (themeIcon) {
      themeIcon.classList.toggle('fa-moon', !isLight);
      themeIcon.classList.toggle('fa-sun', isLight);
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isLight ? '#fdf6f0' : '#0a0a0a');
    }
  }

  // ── 2. Footer year ──────────────────────────────────────────
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── 3. Navbar scroll state ──────────────────────────────────
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar(); // run on load

  // ── 4. Active nav link on scroll ────────────────────────────
  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('.nav-link');
  const navHeight  = navbar ? navbar.offsetHeight : 72;

  function highlightNav() {
    let currentId = '';
    sections.forEach(section => {
      const top = section.offsetTop - navHeight - 20;
      if (window.scrollY >= top) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

  // ── 5. Close mobile nav on link click ───────────────────────
  const navCollapse = document.getElementById('navMenu');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });

  // ── 6. Enhanced Scroll Reveal Animations ────────────────────

  // Staggered reveal for project cards
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, index) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${0.15 * (index % 2)}s`;
  });

  // Staggered reveal for skill cards
  const skillCards = document.querySelectorAll('.skill-card');
  skillCards.forEach((card, index) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${0.1 * (index % 4)}s`;
  });

  // Staggered reveal for strength cards
  const strengthCards = document.querySelectorAll('.strength-card');
  strengthCards.forEach((card, index) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${0.08 * (index % 5)}s`;
  });

  // Staggered reveal for contact items
  const contactItems = document.querySelectorAll('.contact-item');
  contactItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.transitionDelay = `${0.12 * (index % 3)}s`;
  });

  // Staggered reveal for social buttons
  const socialBtns = document.querySelectorAll('.social-btn');
  socialBtns.forEach((btn, index) => {
    btn.classList.add('reveal');
    btn.style.transitionDelay = `${0.1 * (index % 3)}s`;
  });

  // Base reveal elements (keep above-the-fold hero copy immediately visible)
  const revealEls = document.querySelectorAll(
    '.section-header, .about-intro, .about-body, .sub-heading, ' +
    '.goal-list, .edu-card, .contact-intro, .contact-form-wrapper'
  );

  revealEls.forEach(el => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
  });

  // Stagger containers for hero facts
  const heroFacts = document.querySelector('.hero-facts');
  if (heroFacts) {
    heroFacts.classList.add('stagger');
  }

  const heroCardTags = document.querySelector('.hero-card-tags');
  if (heroCardTags) {
    heroCardTags.classList.add('stagger');
  }

  // IntersectionObserver for smooth reveals
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  document.querySelectorAll('.reveal, .stagger').forEach(el => observer.observe(el));

  // ── 7. Contact form ───────────────────────────────────────────
  const form     = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Clear previous feedback
      feedback.className  = 'form-feedback';
      feedback.textContent = '';

      // Basic validation
      const name    = form.querySelector('#contactName').value.trim();
      const email   = form.querySelector('#contactEmail').value.trim();
      const subject = form.querySelector('#contactSubject').value.trim();
      const message = form.querySelector('#contactMessage').value.trim();

      if (!name || !email || !subject || !message) {
        feedback.classList.add('error');
        feedback.textContent = 'Please fill in all fields before sending.';
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedback.classList.add('error');
        feedback.textContent = 'Please enter a valid email address.';
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailto = `mailto:cyrilmarkmante222@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.location.href = mailto;
      feedback.classList.add('success');
      feedback.textContent = 'Your email app should open with this message. If it does not, email cyrilmarkmante222@gmail.com directly.';
    });
  }

  // ── 8. Smooth scroll for all anchor links ───────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight : 72;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ── 9. Project Screenshot Lightbox ──────────────────────────
  const lightboxEl = document.getElementById('projectLightboxModal');
  if (lightboxEl && typeof bootstrap !== 'undefined') {
    const lightboxModal = bootstrap.Modal.getOrCreateInstance(lightboxEl);
    const lightboxImg = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('projectLightboxLabel');
    const lightboxCaption = document.getElementById('lightboxCaption');

    document.querySelectorAll('.project-preview-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-lightbox-src');
        const alt = trigger.getAttribute('data-lightbox-alt') || '';
        const title = trigger.getAttribute('data-lightbox-title') || 'Project Preview';
        const caption = trigger.getAttribute('data-lightbox-caption') || '';

        if (lightboxImg && src) {
          lightboxImg.src = src;
          lightboxImg.alt = alt;
        }
        if (lightboxTitle) lightboxTitle.textContent = title;
        if (lightboxCaption) lightboxCaption.textContent = caption;

        lightboxModal.show();
      });
    });
  }

}); // end DOMContentLoaded
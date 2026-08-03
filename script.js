/* ============================================================
   DecodeLabs — Vanilla JavaScript
   Mobile Nav Toggle | Scroll Reveal | Active Nav | Smooth Scroll
   Hero Particles | Stat Counter Animation | Newsletter
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 0. AUTH STATE — Render nav avatar or "Get Started" link
  // ============================================================
  if (typeof Auth !== 'undefined') {
    Auth.renderNavAuthState('.primary-nav__list');
  }


  // ============================================================
  // 0b. COURSE ENROLLMENT (Curriculum section)
  // ============================================================
  if (typeof Auth !== 'undefined') {
    const enrollBtns = document.querySelectorAll('.btn--enroll');

    // Mark already-enrolled courses on page load
    function refreshEnrollButtons() {
      enrollBtns.forEach(btn => {
        const courseId = btn.dataset.courseId;
        if (Auth.isLoggedIn() && Auth.isEnrolled(courseId)) {
          setEnrolledState(btn);
        }
      });
    }

    function setEnrolledState(btn) {
      const courseId = btn.dataset.courseId;
      btn.classList.add('is-enrolled');
      btn.disabled = false;
      btn.innerHTML = `
        <svg class="btn__icon-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        Go to Course
        <svg class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px;margin-left:2px;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      `;
      // Replace click handler to navigate
      btn.onclick = (e) => {
        e.stopPropagation();
        window.location.href = `course?id=${courseId}`;
      };
    }

    refreshEnrollButtons();

    // Handle enroll clicks
    enrollBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (!Auth.isLoggedIn()) {
          window.location.href = 'login?tab=signup';
          return;
        }

        const courseId = btn.dataset.courseId;
        if (Auth.enrollCourse(courseId)) {
          // Animate the button
          btn.style.transform = 'scale(0.95)';
          setTimeout(() => {
            setEnrolledState(btn);
            btn.style.transform = '';
          }, 150);
        }
      });
    });
  }


  // ============================================================
  // 1. MOBILE NAVIGATION TOGGLE
  // ============================================================
  const navToggle   = document.getElementById('nav-toggle');
  const primaryNav  = document.getElementById('primary-nav');
  const navOverlay  = document.getElementById('nav-overlay');
  const body        = document.body;

  /**
   * Opens or closes the mobile navigation drawer.
   * Updates ARIA attributes for screen readers.
   */
  function toggleNav() {
    const isOpen = navToggle.classList.toggle('is-active');

    primaryNav.classList.toggle('is-open', isOpen);
    navOverlay.classList.toggle('is-visible', isOpen);
    body.classList.toggle('nav-is-open', isOpen);

    // Update ARIA state
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  }

  /**
   * Closes the mobile navigation if it's open.
   */
  function closeNav() {
    if (navToggle.classList.contains('is-active')) {
      toggleNav();
    }
  }

  // Toggle on hamburger click
  navToggle.addEventListener('click', toggleNav);

  // Close on overlay click
  navOverlay.addEventListener('click', closeNav);

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  // Close nav when a link is clicked (mobile)
  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });


  // ============================================================
  // 2. HEADER SCROLL EFFECT
  // ============================================================
  const siteHeader = document.querySelector('.site-header');
  let lastScrollY = 0;
  let ticking = false;

  function onScroll() {
    lastScrollY = window.scrollY;

    if (!ticking) {
      window.requestAnimationFrame(() => {
        // Add shadow after scrolling past 50px
        siteHeader.classList.toggle('is-scrolled', lastScrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });


  // ============================================================
  // 3. SCROLL REVEAL (IntersectionObserver)
  // ============================================================
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Stop observing after reveal (one-time animation)
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: show everything immediately
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }


  // ============================================================
  // 4. ACTIVE NAV HIGHLIGHTING
  // ============================================================
  const navLinks = document.querySelectorAll('.primary-nav__link');
  const sections = document.querySelectorAll('section[id]');

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id');

            navLinks.forEach((link) => {
              const href = link.getAttribute('href');
              if (href === `#${sectionId}`) {
                link.classList.add('is-active');
              } else {
                link.classList.remove('is-active');
              }
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 64}px 0px -40% 0px`,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }


  // ============================================================
  // 5. SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      e.preventDefault();

      const headerHeight = siteHeader.offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });

      // Update URL without scroll jump
      history.pushState(null, '', targetId);
    });
  });


  // ============================================================
  // 6. HERO PARTICLE ANIMATION
  // ============================================================
  const canvas = document.getElementById('hero-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    let canvasWidth, canvasHeight;

    function resizeCanvas() {
      const hero = canvas.parentElement;
      canvasWidth = hero.offsetWidth;
      canvasHeight = hero.offsetHeight;
      canvas.width = canvasWidth * window.devicePixelRatio;
      canvas.height = canvasHeight * window.devicePixelRatio;
      canvas.style.width = canvasWidth + 'px';
      canvas.style.height = canvasHeight + 'px';
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.opacityDirection = Math.random() > 0.5 ? 1 : -1;

        // Use the site's color palette
        const colors = [
          'rgba(168, 133, 111,',  // mocha
          'rgba(160, 212, 224,',  // ethereal
          'rgba(196, 166, 142,',  // mocha-light
          'rgba(123, 191, 207,',  // ethereal-dark
        ];
        this.colorBase = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Subtle opacity pulsing
        this.opacity += this.opacityDirection * 0.003;
        if (this.opacity >= 0.5) this.opacityDirection = -1;
        if (this.opacity <= 0.05) this.opacityDirection = 1;

        // Wrap around edges
        if (this.x > canvasWidth + 10) this.x = -10;
        if (this.x < -10) this.x = canvasWidth + 10;
        if (this.y > canvasHeight + 10) this.y = -10;
        if (this.y < -10) this.y = canvasHeight + 10;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `${this.colorBase} ${this.opacity})`;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      // Scale particle count based on screen size
      const count = Math.min(Math.floor((canvasWidth * canvasHeight) / 15000), 60);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function drawConnections() {
      const maxDistance = 120;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.12;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(168, 133, 111, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      drawConnections();
      animationId = requestAnimationFrame(animate);
    }

    // Use Intersection Observer to pause animation when not visible
    const heroSection = document.getElementById('hero');
    let isHeroVisible = true;

    if ('IntersectionObserver' in window) {
      const particleObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isHeroVisible) {
              isHeroVisible = true;
              animate();
            } else if (!entry.isIntersecting && isHeroVisible) {
              isHeroVisible = false;
              cancelAnimationFrame(animationId);
            }
          });
        },
        { threshold: 0.1 }
      );
      particleObserver.observe(heroSection);
    }

    // Initialize
    resizeCanvas();
    initParticles();
    animate();

    // Debounced resize handler
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeCanvas();
        initParticles();
      }, 250);
    });
  }


  // ============================================================
  // 7. ANIMATED STAT COUNTERS
  // ============================================================
  const statNumbers = document.querySelectorAll('.stat-item__number[data-target]');

  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    let countersAnimated = false;

    function animateCounter(el) {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const duration = 2000; // ms
      const startTime = performance.now();

      function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
      }

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuart(progress);
        const currentValue = Math.round(easedProgress * target);

        el.textContent = currentValue;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    }

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            statNumbers.forEach((el) => animateCounter(el));
            counterObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    // Observe the stats section
    const statsSection = document.getElementById('stats');
    if (statsSection) {
      counterObserver.observe(statsSection);
    }
  }


  // ============================================================
  // 8. NEWSLETTER FORM (Registration with localStorage)
  // ============================================================
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    const emailInput = document.getElementById('newsletter-email');
    const btn = newsletterForm.querySelector('.newsletter__btn');

    // Check if user already registered (on page load)
    const registeredEmail = localStorage.getItem('decodelabs_registered_email');
    if (registeredEmail) {
      showBookedState(newsletterForm, registeredEmail);
    }

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = emailInput.value.trim();
      if (!email) return;

      // Check for duplicate registration
      const existingRegistrations = JSON.parse(localStorage.getItem('decodelabs_registrations') || '[]');
      if (existingRegistrations.includes(email)) {
        showBookedState(newsletterForm, email);
        return;
      }

      // Disable button and show loading state
      const originalHTML = btn.innerHTML;
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
          <path d="M21 12a9 9 0 11-6.219-8.56"/>
        </svg>
        Reserving your seat...
      `;
      btn.disabled = true;
      emailInput.disabled = true;

      // Simulate server delay, then save registration
      setTimeout(() => {
        // Save to localStorage
        existingRegistrations.push(email);
        localStorage.setItem('decodelabs_registrations', JSON.stringify(existingRegistrations));
        localStorage.setItem('decodelabs_registered_email', email);

        // Show persistent success state
        showBookedState(newsletterForm, email);
      }, 1500);
    });
  }

  /**
   * Replaces the newsletter form with a persistent "Seat Booked" confirmation.
   */
  function showBookedState(form, email) {
    const formContainer = form.closest('.newsletter__card');
    if (!formContainer) return;

    // Replace entire card content with success state
    formContainer.innerHTML = `
      <div class="newsletter__success">
        <div class="newsletter__success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <h2 class="newsletter__title">Your Seat is Booked! 🎉</h2>
        <p class="newsletter__description">
          A confirmation has been saved for <strong>${email}</strong>.<br>
          Welcome to Batch 2026 — we'll reach out with next steps soon.
        </p>
        <div class="newsletter__booked-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Registered
        </div>
      </div>
    `;

    // Add animation class after a tiny delay for the entrance effect
    requestAnimationFrame(() => {
      const successEl = formContainer.querySelector('.newsletter__success');
      if (successEl) successEl.classList.add('is-visible');
    });
  }

});

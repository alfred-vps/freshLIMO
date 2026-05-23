/* ============================================
   freshLIMO — Fresh Citrus Depok
   Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

  /* --- Mobile Navigation Toggle --- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');

  if (navToggle && navMenu) {
    function openNav() {
      navMenu.classList.add('open');
      navToggle.classList.add('active');
      if (navOverlay) navOverlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }

    function closeNav() {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      if (navOverlay) navOverlay.classList.remove('show');
      document.body.style.overflow = '';
    }

    navToggle.addEventListener('click', function() {
      if (navMenu.classList.contains('open')) {
        closeNav();
      } else {
        openNav();
      }
    });

    if (navOverlay) {
      navOverlay.addEventListener('click', closeNav);
    }

    // Close nav on link click
    navMenu.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', closeNav);
    });

    // Close nav on resize if going to desktop
    window.addEventListener('resize', function() {
      if (window.innerWidth >= 768) {
        closeNav();
      }
    });
  }

  /* --- Active Nav Link Highlighting --- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-menu a');

  navLinks.forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });

  /* --- Newsletter / Email Signup Form --- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterSuccess = document.getElementById('newsletterSuccess');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('newsletterName').value.trim();
      const email = document.getElementById('newsletterEmail').value.trim();
      const consent = document.getElementById('newsletterConsent');

      if (!name) {
        alert('Silakan masukkan nama Anda.');
        return;
      }

      if (!email || !isValidEmail(email)) {
        alert('Silakan masukkan alamat email yang valid.');
        return;
      }

      if (consent && !consent.checked) {
        alert('Silakan setuju untuk menerima info promo dari freshLIMO.');
        return;
      }

      // Simulate form submission success
      // In production, this would POST to a form handler / email service
      newsletterForm.style.display = 'none';
      if (newsletterSuccess) {
        newsletterSuccess.style.display = 'block';
      }

      // Track signup (analytics placeholder)
      console.log('Newsletter signup:', { name: name, email: email });
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* --- Contact Form (Kontak page) --- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !message) {
        alert('Mohon lengkapi semua field yang wajib diisi.');
        return;
      }

      if (!isValidEmail(email)) {
        alert('Silakan masukkan alamat email yang valid.');
        return;
      }

      // Simulate success
      alert('Terima kasih! Pesan Anda sudah kami terima. Kami akan menghubungi Anda segera.');
      contactForm.reset();
    });
  }

  /* --- Smooth Scroll for Anchor Links --- */
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* --- WhatsApp Click Tracking (Analytics placeholder) --- */
  document.querySelectorAll('a[href*="wa.me"]').forEach(function(link) {
    link.addEventListener('click', function() {
      console.log('WhatsApp click:', this.getAttribute('href'));
    });
  });

  /* --- Scroll Animation (simple) --- */
  const animateOnScroll = function() {
    const elements = document.querySelectorAll('.fade-in-scroll');
    elements.forEach(function(el) {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight - 50) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  };

  // Set initial state for scroll-animated elements
  document.querySelectorAll('.fade-in-scroll').forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  window.addEventListener('scroll', animateOnScroll);
  window.addEventListener('load', animateOnScroll);
});

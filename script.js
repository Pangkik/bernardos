// Bernardo's Bakery - Red/Cream Interaction Script
// ponytail: using native CSS features (scroll-snap) over JS carousels where possible.

document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader Logic
  const preloader = document.getElementById('preloader');
  const preloaderVideo = document.getElementById('preloader-video');

  if (preloader && preloaderVideo) {
    document.body.classList.add('no-scroll');

    const hidePreloader = () => {
      preloader.classList.add('hidden');
      document.body.classList.remove('no-scroll');
      // Remove from DOM after fade transition
      setTimeout(() => preloader.remove(), 800);
    };

    preloaderVideo.addEventListener('ended', hidePreloader);
    // Fallback: Max 9 seconds
    setTimeout(hidePreloader, 9000); 
  }

  // 2. Mobile Menu Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isActive = navLinks.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', isActive);
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Navbar Scroll State
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // 4. Intersection Observer for Animations (The Jesko Jets style reveals)
  const animatedElements = document.querySelectorAll(
    '.animate-fade-in, .animate-slide-up, .animate-slide-left, .animate-slide-right'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));
    
    // Auto-reveal elements in navbar and hero to prevent them getting stuck if at top
    setTimeout(() => {
      document.querySelectorAll('#navbar, #hero .animate-slide-right, #hero .animate-slide-left').forEach(el => {
        el.classList.add('is-visible');
      });
    }, 100);
  } else {
    // Fallback for older browsers
    animatedElements.forEach(el => el.classList.add('is-visible'));
  }
});

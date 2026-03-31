document.addEventListener('DOMContentLoaded', () => {
  
  /* --- Custom Cursor Glow --- */
  const cursorGlow = document.getElementById('cursorGlow');
  
  // Only activate on non-touch devices
  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });

    // Make glow bigger on links/buttons
    const hoverElements = document.querySelectorAll('a, button, .project-card, .about-card');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, rgba(0, 0, 0, 0) 70%)';
      });
      el.addEventListener('mouseleave', () => {
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(0, 0, 0, 0) 70%)';
      });
    });
  }

  /* --- Navbar Scroll Effect & Active Link --- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Navbar visual change
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - sectionHeight / 3)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').substring(1) === current) {
        link.classList.add('active');
      }
    });
  });

  /* --- Mobile Menu Toggle --- */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-links a');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  });

  /* --- Scroll Reveal Animation --- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('active');
        // Stop observing once revealed
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealOnScroll.observe(el);
  });

  /* --- Number Counter Animation (About Stats) --- */
  const stats = document.querySelectorAll('.stat-number');
  let hasCounted = false;

  const countOptions = {
    threshold: 0.5
  };

  const countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasCounted) {
        hasCounted = true;
        stats.forEach(stat => {
          const target = +stat.getAttribute('data-target');
          const duration = 2000; // ms
          const increment = target / (duration / 16); // 60fps
          
          let current = 0;
          const updateCount = () => {
            current += increment;
            if (current < target) {
              stat.innerText = Math.ceil(current);
              requestAnimationFrame(updateCount);
            } else {
              stat.innerText = target;
            }
          };
          updateCount();
        });
        observer.disconnect();
      }
    });
  }, countOptions);

  const aboutSection = document.querySelector('.about-stats');
  if (aboutSection) {
    countObserver.observe(aboutSection);
  }

  /* --- Project Card Mouse Track Glow --- */
  const cards = document.querySelectorAll('.project-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const glow = card.querySelector('.project-glow');
      if(glow) {
        glow.style.left = `${x - 150}px`; // 150 is half the width of the glow
        glow.style.top = `${y - 150}px`;
      }
    });
  });

});

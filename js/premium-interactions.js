/* ===================================
   PREMIUM MICRO-INTERACTIONS
   Grafit-inspired smooth animations and interactions
   =================================== */

// Intersection Observer for scroll animations
const observeElements = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Optional: Stop observing once revealed
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observe all elements with reveal class
  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
  });
};

// Smooth parallax effect for hero background
const initParallax = () => {
  const heroBackground = document.getElementById('hero-background');
  if (!heroBackground) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    
    if (scrolled < window.innerHeight) {
      heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
  });
};

// Premium hover effects for cards
const initCardEffects = () => {
  document.querySelectorAll('.card-premium, .service-card, .feature-card').forEach(card => {
    card.addEventListener('mouseenter', function(e) {
      // Add subtle rotation based on mouse position
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
};

// Animated counter for stats
const animateCounters = () => {
  const counters = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const finalNumber = parseInt(target.textContent.replace(/\D/g, ''));
        const suffix = target.textContent.replace(/\d+/g, '');
        let current = 0;
        const increment = finalNumber / 30; // Animation duration control
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= finalNumber) {
            current = finalNumber;
            clearInterval(timer);
          }
          target.textContent = Math.floor(current) + suffix;
        }, 50);
        
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
};

// Premium button ripple effect
const initButtonRipple = () => {
  document.querySelectorAll('.btn-premium, .btn-cta').forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
      `;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
  
  // Add ripple animation keyframes to document
  if (!document.getElementById('ripple-styles')) {
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
      @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
};

// Smooth magnetic effect for CTA buttons
const initMagneticEffect = () => {
  document.querySelectorAll('.btn-cta').forEach(button => {
    button.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
};

// Enhanced form interactions
const initFormEffects = () => {
  document.querySelectorAll('.form-premium input, .form-premium textarea, .form-premium select').forEach(input => {
    // Floating label effect
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
      if (!this.value) {
        this.parentElement.classList.remove('focused');
      }
    });
    
    // Check if field has value on load
    if (input.value) {
      input.parentElement.classList.add('focused');
    }
  });
};

// Staggered animation for grid items
const initStaggeredAnimations = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.children;
        Array.from(children).forEach((child, index) => {
          setTimeout(() => {
            child.classList.add('animate-on-scroll');
          }, index * 100);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.services-grid, .features-grid, .stats-grid').forEach(grid => {
    observer.observe(grid);
  });
};

// Premium scroll indicator
const initScrollIndicator = () => {
  const indicator = document.createElement('div');
  indicator.className = 'scroll-indicator';
  indicator.innerHTML = `
    <div class="scroll-progress"></div>
  `;
  
  const style = document.createElement('style');
  style.textContent = `
    .scroll-indicator {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: rgba(52, 130, 193, 0.1);
      z-index: 10000;
    }
    
    .scroll-progress {
      height: 100%;
      background: linear-gradient(90deg, #3482C1, #5BA4C7);
      width: 0%;
      transition: width 0.1s ease;
    }
  `;
  
  document.head.appendChild(style);
  document.body.appendChild(indicator);
  
  window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    indicator.querySelector('.scroll-progress').style.width = scrollPercent + '%';
  });
};

// Initialize all premium interactions
const initPremiumInteractions = () => {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initAllEffects();
    });
  } else {
    initAllEffects();
  }
};

const initAllEffects = () => {
  observeElements();
  initParallax();
  initCardEffects();
  animateCounters();
  initButtonRipple();
  initMagneticEffect();
  initFormEffects();
  initStaggeredAnimations();
  initScrollIndicator();
  
  console.log('Premium interactions initialized');
};

// Auto-initialize
initPremiumInteractions();
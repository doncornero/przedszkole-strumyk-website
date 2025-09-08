/* ===================================
   PRZEDSZKOLE STRUMYK - JAVASCRIPT
   Interactive Functionality
   =================================== */

// Test script loading
console.log('main.js script loaded successfully');
console.log('Current time:', new Date().toISOString());

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing JavaScript...');
    
    // Initialize all functionality with individual error handling
    
    try {
        console.log('Initializing navigation...');
        initNavigation();
        console.log('Navigation initialized successfully');
    } catch (error) {
        console.error('Error initializing navigation:', error);
    }
    
    try {
        console.log('Initializing smooth scrolling...');
        initSmoothScrolling();
        console.log('Smooth scrolling initialized successfully');
    } catch (error) {
        console.error('Error initializing smooth scrolling:', error);
    }
    
    try {
        console.log('Initializing form handling...');
        initFormHandling();
        console.log('Form handling initialized successfully');
    } catch (error) {
        console.error('Error initializing form handling:', error);
    }
    
    try {
        console.log('Initializing animations...');
        initAnimations();
        console.log('Animations initialized successfully');
    } catch (error) {
        console.error('Error initializing animations:', error);
    }
    
    try {
        console.log('Initializing mobile optimizations...');
        initMobileOptimizations();
        console.log('Mobile optimizations initialized successfully');
    } catch (error) {
        console.error('Error initializing mobile optimizations:', error);
    }
    
    try {
        console.log('Initializing hero slideshow...');
        initHeroSlideshow();
        console.log('Hero slideshow initialized successfully');
    } catch (error) {
        console.error('Error initializing hero slideshow:', error);
    }
    
    try {
        console.log('Initializing accordion...');
        // initAccordion(); // Disabled - using simple-accordion.js instead
        console.log('Accordion initialized successfully');
    } catch (error) {
        console.error('Error initializing accordion:', error);
        console.error('Accordion error stack:', error.stack);
    }
    
    console.log('=== ALL INITIALIZATION COMPLETE ===');
});

/* ===================================
   HERO SLIDESHOW FUNCTIONALITY
   =================================== */

function initHeroSlideshow() {
    const slideshow = document.querySelector('.hero-slideshow');
    if (!slideshow) {
        console.log('Hero slideshow not found');
        return;
    }

    const slides = slideshow.querySelectorAll('.slide');
    if (slides.length === 0) {
        console.log('No slides found');
        return;
    }

    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds per slide

    // Initialize first slide
    slides[0].classList.add('active');
    
    // Start slideshow
    setInterval(() => {
        // Remove active class from current slide
        slides[currentSlide].classList.remove('active');
        
        // Move to next slide
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Add active class to new slide
        slides[currentSlide].classList.add('active');
        
        console.log(`Slideshow: Switched to slide ${currentSlide + 1}`);
    }, slideInterval);

    // Handle reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        console.log('User prefers reduced motion, disabling slideshow transitions');
        slides.forEach(slide => {
            slide.style.transition = 'none';
            slide.style.animation = 'none';
        });
        
        // Show only the first slide
        slides[0].style.opacity = '0.6';
        for (let i = 1; i < slides.length; i++) {
            slides[i].style.display = 'none';
        }
    }

    // Handle page visibility changes (pause animations when tab is not active)
    document.addEventListener('visibilitychange', function() {
        const floatingElements = document.querySelector('.floating-elements');
        if (floatingElements) {
            if (document.hidden) {
                floatingElements.style.animationPlayState = 'paused';
                console.log('Page hidden, animations paused');
            } else {
                floatingElements.style.animationPlayState = 'running';
                console.log('Page visible, animations resumed');
            }
        }
    });

    // Preload images for better performance
    slides.forEach((slide, index) => {
        const imageUrl = slide.style.backgroundImage.match(/url\(["']?([^"'\)]+)["']?\)/);
        if (imageUrl && imageUrl[1]) {
            const img = new Image();
            img.onload = () => {
                console.log(`Slideshow: Image ${index + 1} preloaded`);
            };
            img.onerror = () => {
                console.warn(`Slideshow: Failed to load image ${index + 1}`);
                // Use fallback gradient background
                slide.style.background = 'linear-gradient(135deg, var(--bg-primary) 0%, #E8E6D8 100%)';
            };
            img.src = imageUrl[1];
        }
    });

    console.log(`Hero slideshow initialized with ${slides.length} slides`);
}

/* ===================================
   NAVIGATION FUNCTIONALITY
   =================================== */

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Animate hamburger lines
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            
            // Reset hamburger animation
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Active link highlighting
    updateActiveLink();
    window.addEventListener('scroll', updateActiveLink);

    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink && scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    }
}

/* ===================================
   SMOOTH SCROLLING
   =================================== */

function initSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 100; // Account for fixed navbar
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ===================================
   FORM HANDLING
   =================================== */

function initFormHandling() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        // Form validation
        const requiredFields = contactForm.querySelectorAll('[required]');
        const submitButton = contactForm.querySelector('.form-submit');
        
        // Real-time validation
        requiredFields.forEach(field => {
            field.addEventListener('blur', validateField);
            field.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField.call(this);
                }
            });
        });

        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate all fields
            let isValid = true;
            requiredFields.forEach(field => {
                if (!validateField.call(field)) {
                    isValid = false;
                }
            });

            if (isValid) {
                handleFormSubmission(this);
            }
        });

        function validateField() {
            const value = this.value.trim();
            const fieldName = this.name;
            let isValid = true;
            let errorMessage = '';

            // Remove existing error state
            this.classList.remove('error');
            const existingError = this.parentNode.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }

            // Check if required field is empty
            if (this.hasAttribute('required') && !value) {
                isValid = false;
                errorMessage = 'To pole jest wymagane';
            }

            // Specific field validations
            switch (fieldName) {
                case 'phone':
                    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,15}$/;
                    if (value && !phoneRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Podaj prawidłowy numer telefonu';
                    }
                    break;
                    
                case 'email':
                    if (value) { // Email is not required, but if provided, must be valid
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(value)) {
                            isValid = false;
                            errorMessage = 'Podaj prawidłowy adres e-mail';
                        }
                    }
                    break;
                    
                case 'parent-name':
                case 'child-name':
                    if (value && value.length < 2) {
                        isValid = false;
                        errorMessage = 'Imię musi mieć co najmniej 2 znaki';
                    }
                    break;
            }

            // Show error if validation failed
            if (!isValid) {
                this.classList.add('error');
                const errorDiv = document.createElement('div');
                errorDiv.className = 'field-error';
                errorDiv.textContent = errorMessage;
                this.parentNode.appendChild(errorDiv);
            }

            return isValid;
        }

        function handleFormSubmission(form) {
            // Show loading state
            submitButton.textContent = 'Wysyłanie...';
            submitButton.disabled = true;

            // Collect form data
            const formData = new FormData(form);
            const data = {};
            
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Success state
                showFormSuccess();
                form.reset();
                
                // Reset button
                submitButton.textContent = 'Wyślij Wiadomość';
                submitButton.disabled = false;
                
                // Track conversion (Google Analytics, Facebook Pixel, etc.)
                trackFormSubmission(data);
                
            }, 2000);
        }

        function showFormSuccess() {
            const successMessage = document.createElement('div');
            successMessage.className = 'form-success';
            successMessage.innerHTML = `
                <div style="background: #27AE60; color: white; padding: 1rem; border-radius: 8px; text-align: center; margin-bottom: 1rem;">
                    <h4 style="margin: 0 0 0.5rem 0;">✅ Wiadomość wysłana!</h4>
                    <p style="margin: 0; opacity: 0.9;">Oddzwonimy do Ciebie w ciągu 24 godzin.</p>
                </div>
            `;
            
            contactForm.insertBefore(successMessage, contactForm.firstChild);
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        }

        function trackFormSubmission(data) {
            // Google Analytics 4 event
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    event_category: 'Contact',
                    event_label: 'Contact Form',
                    value: 1
                });
            }

            // Facebook Pixel event
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                    content_name: 'Contact Form',
                    content_category: 'Lead Generation'
                });
            }
        }
    }
}

/* ===================================
   ANIMATIONS AND SCROLL EFFECTS
   =================================== */

function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(`
        .section-header,
        .service-card,
        .feature-card,
        .testimonial-card,
        .about-story,
        .about-values
    `);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Parallax effect for hero background (subtle)
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    function animateCounter(element) {
        const text = element.textContent;
        const number = parseInt(text.replace(/\D/g, ''));
        const suffix = text.replace(/\d/g, '');
        const duration = 2000;
        const step = number / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= number) {
                current = number;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 16);
    }
}

/* ===================================
   MOBILE OPTIMIZATIONS
   =================================== */

function initMobileOptimizations() {
    // Touch device detection
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }

    // Optimize images for mobile
    if (window.innerWidth <= 768) {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            // Add loading="lazy" for better performance
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
            }
        });
    }

    // Prevent zoom on double tap for form inputs
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('touchstart', function(e) {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        });
    });

    // Handle viewport changes (mobile keyboard)
    let initialViewportHeight = window.innerHeight;
    window.addEventListener('resize', function() {
        // Only adjust on mobile devices
        if (window.innerWidth <= 768) {
            const currentHeight = window.innerHeight;
            const diff = initialViewportHeight - currentHeight;
            
            // If viewport shrunk significantly (keyboard appeared)
            if (diff > 150) {
                document.body.classList.add('keyboard-open');
            } else {
                document.body.classList.remove('keyboard-open');
            }
        }
    });
}

/* ===================================
   UTILITY FUNCTIONS
   =================================== */

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add optimized scroll listeners
const optimizedScrollHandler = throttle(function() {
    // Scroll-based animations and effects
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

/* ===================================
   ERROR HANDLING & FALLBACKS
   =================================== */

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Script error:', e.error);
    // You could send this to analytics or error tracking service
});

// Feature detection and polyfills
if (!window.IntersectionObserver) {
    // Fallback for browsers without IntersectionObserver
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
}

/* ===================================
   ACCORDION FUNCTIONALITY
   =================================== */

function initAccordion() {
    console.log('=== ACCORDION DEBUG START ===');
    console.log('Initializing accordion...');
    
    // Debug: check if accordion container exists
    const accordionContainer = document.querySelector('.accordion-container');
    console.log('Accordion container found:', !!accordionContainer);
    
    const accordionItems = document.querySelectorAll('.accordion-item');
    console.log('Found accordion items:', accordionItems.length);
    
    // Debug: log each accordion item
    accordionItems.forEach((item, index) => {
        console.log(`Accordion item ${index}:`, item);
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        console.log(`- Header found:`, !!header);
        console.log(`- Content found:`, !!content);
    });
    
    if (accordionItems.length === 0) {
        console.log('ERROR: No accordion items found!');
        console.log('Available elements with accordion classes:', document.querySelectorAll('[class*="accordion"]'));
        return;
    }
    
    accordionItems.forEach((item, index) => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const arrow = item.querySelector('.accordion-arrow');
        
        // Open first accordion item by default
        if (index === 0) {
            item.classList.add('active');
        }
        
        header.addEventListener('click', (e) => {
            console.log('=== ACCORDION CLICK EVENT ===');
            console.log('Accordion header clicked:', index);
            console.log('Event target:', e.target);
            console.log('Header element:', header);
            
            const isActive = item.classList.contains('active');
            console.log('Is currently active:', isActive);
            console.log('Current classes:', item.className);
            
            // Close all accordion items
            console.log('Closing all accordion items...');
            accordionItems.forEach((otherItem, otherIndex) => {
                const wasActive = otherItem.classList.contains('active');
                otherItem.classList.remove('active');
                if (wasActive) {
                    console.log(`Closed accordion item ${otherIndex}`);
                }
            });
            
            // If this item wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                console.log('Activated accordion item:', index);
                console.log('New classes:', item.className);
            }
            
            console.log('=== ACCORDION CLICK EVENT END ===');
        });
        
        // Add keyboard navigation
        header.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                header.click();
            }
        });
        
        // Make header focusable
        header.setAttribute('tabindex', '0');
        header.setAttribute('role', 'button');
        header.setAttribute('aria-expanded', index === 0 ? 'true' : 'false');
        
        // Update aria-expanded when clicked
        const originalClickHandler = header.onclick;
        header.addEventListener('click', () => {
            setTimeout(() => {
                const isNowActive = item.classList.contains('active');
                header.setAttribute('aria-expanded', isNowActive.toString());
            }, 10);
        });
    });
    
    // Add intersection observer for accordion animation
    const accordionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${entry.target.dataset.accordion * 0.1}s`;
                entry.target.classList.add('animate-in');
                accordionObserver.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });

    accordionItems.forEach(item => {
        accordionObserver.observe(item);
    });
    
    console.log('=== ACCORDION INITIALIZATION COMPLETE ===');
    console.log('Accordion items setup:', accordionItems.length);
    console.log('Event listeners attached successfully');
}

/* ===================================
   PERFORMANCE OPTIMIZATIONS
   =================================== */

// Preload critical resources
function preloadCriticalResources() {
    // Preload hero image
    const heroImg = new Image();
    heroImg.src = 'images/hero-image.jpg';
    
    // Preload fonts (already handled in CSS, but can add additional here)
}

// Call performance optimizations
preloadCriticalResources();

/* ===================================
   CSS CUSTOM PROPERTIES FOR DARK MODE
   (Future enhancement)
   =================================== */

// Detect user's color scheme preference
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // User prefers dark mode - could implement dark theme here
    document.body.classList.add('dark-mode');
}

// Listen for changes in color scheme preference
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (e.matches) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
});
// FINAL ACCORDION - BULLETPROOF VERSION
console.log('🚀 Final accordion script loading...');

// Wait for DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM ready - Starting accordion initialization');
    
    // Get all accordion headers
    const headers = document.querySelectorAll('.accordion-header');
    console.log(`📋 Found ${headers.length} accordion headers`);
    
    if (headers.length === 0) {
        console.error('❌ No accordion headers found!');
        return;
    }
    
    // Open first accordion by default
    const firstItem = headers[0].closest('.accordion-item');
    if (firstItem) {
        firstItem.classList.add('active');
        console.log('🎯 First accordion opened by default');
    }
    
    // Add click listeners to each header
    headers.forEach((header, index) => {
        console.log(`🔗 Adding listener to accordion ${index}`);
        
        header.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log(`🖱️ Accordion ${index} clicked`);
            
            const item = this.closest('.accordion-item');
            const isActive = item.classList.contains('active');
            
            console.log(`📊 Accordion ${index} is currently: ${isActive ? 'OPEN' : 'CLOSED'}`);
            
            if (isActive) {
                // Close this accordion
                item.classList.remove('active');
                console.log(`❌ Closed accordion ${index}`);
            } else {
                // Close all first
                document.querySelectorAll('.accordion-item').forEach(acc => {
                    acc.classList.remove('active');
                });
                
                // Open this one
                item.classList.add('active');
                console.log(`✅ Opened accordion ${index}`);
            }
        });
    });
    
    console.log('🎉 Final accordion setup complete!');
    
    // Initialize testimonials carousel
    initTestimonialsCarousel();
});

// Testimonials Carousel Functionality
function initTestimonialsCarousel() {
    console.log('🎠 Initializing testimonials carousel...');
    
    const container = document.querySelector('.testimonials-container');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (!container || !slides.length || !dots.length) {
        console.log('❌ Testimonials carousel elements not found');
        return;
    }
    
    console.log(`✅ Found ${slides.length} testimonial slides and ${dots.length} dots`);
    
    let currentSlide = 0;
    let autoScrollInterval;
    let isPaused = false;
    
    // Update slide position
    function updateSlide(slideIndex, animate = true) {
        if (!animate) {
            container.style.transition = 'none';
        } else {
            container.style.transition = 'transform 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)';
        }
        
        container.style.transform = `translateX(-${slideIndex * 100}%)`;
        currentSlide = slideIndex;
        
        // Update active dot
        dots.forEach((dot, index) => {
            if (index === slideIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
        
        // Add pulse animation to current card
        const currentCard = slides[slideIndex].querySelector('.testimonial-card');
        if (currentCard) {
            currentCard.classList.add('auto-scrolling');
            setTimeout(() => {
                currentCard.classList.remove('auto-scrolling');
            }, 500);
        }
        
        console.log(`📍 Moved to slide ${slideIndex}`);
    }
    
    // Next slide
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        updateSlide(nextIndex);
    }
    
    // Previous slide  
    function prevSlide() {
        const prevIndex = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
        updateSlide(prevIndex);
    }
    
    // Go to specific slide
    function goToSlide(slideIndex) {
        if (slideIndex >= 0 && slideIndex < slides.length) {
            updateSlide(slideIndex);
        }
    }
    
    // Start auto-scroll
    function startAutoScroll() {
        if (autoScrollInterval) return;
        
        autoScrollInterval = setInterval(() => {
            if (!isPaused) {
                nextSlide();
            }
        }, 4000); // 4 seconds per slide
        
        console.log('▶️ Auto-scroll started (4s intervals)');
    }
    
    // Stop auto-scroll
    function stopAutoScroll() {
        if (autoScrollInterval) {
            clearInterval(autoScrollInterval);
            autoScrollInterval = null;
            console.log('⏸️ Auto-scroll stopped');
        }
    }
    
    // Pause auto-scroll (temporary)
    function pauseAutoScroll() {
        isPaused = true;
        console.log('⏸️ Auto-scroll paused');
    }
    
    // Resume auto-scroll
    function resumeAutoScroll() {
        isPaused = false;
        console.log('▶️ Auto-scroll resumed');
    }
    
    // Add click listeners to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            pauseAutoScroll();
            goToSlide(index);
            
            // Resume after 2 seconds
            setTimeout(resumeAutoScroll, 2000);
        });
    });
    
    // Pause on hover
    const carousel = document.querySelector('.testimonials-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', pauseAutoScroll);
        carousel.addEventListener('mouseleave', resumeAutoScroll);
    }
    
    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        pauseAutoScroll();
    });
    
    carousel?.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - next slide
                nextSlide();
            } else {
                // Swiped right - previous slide
                prevSlide();
            }
        }
        
        // Resume after 2 seconds
        setTimeout(resumeAutoScroll, 2000);
    });
    
    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (carousel && isElementInViewport(carousel)) {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    pauseAutoScroll();
                    prevSlide();
                    setTimeout(resumeAutoScroll, 2000);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    pauseAutoScroll();
                    nextSlide();
                    setTimeout(resumeAutoScroll, 2000);
                    break;
            }
        }
    });
    
    // Utility function to check if element is in viewport
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Initialize first slide and start auto-scroll
    updateSlide(0, false);
    
    // Start auto-scroll after a short delay
    setTimeout(() => {
        startAutoScroll();
    }, 2000);
    
    console.log('🎉 Testimonials carousel setup complete!');
    
    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        stopAutoScroll();
    });
}
// Mobile Video Autoplay Handler
document.addEventListener('DOMContentLoaded', function() {
    const video = document.querySelector('.hero-background video');
    if (!video) return;
    
    // Function to play video
    function playVideo() {
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log('Video playing successfully');
                // Hide any loading indicators
                const loading = document.querySelector('.video-loading');
                if (loading) loading.style.display = 'none';
            }).catch(error => {
                console.log('Autoplay prevented:', error);
                // Try again on user interaction
                setupUserInteractionPlay();
            });
        }
    }
    
    // Setup play on user interaction for iOS
    function setupUserInteractionPlay() {
        const interactionEvents = ['touchstart', 'touchend', 'click', 'scroll'];
        
        function tryPlay() {
            playVideo();
            // Remove event listeners after first successful play
            interactionEvents.forEach(event => {
                document.removeEventListener(event, tryPlay);
            });
        }
        
        interactionEvents.forEach(event => {
            document.addEventListener(event, tryPlay, { passive: true, once: true });
        });
    }
    
    // iOS Safari specific handling
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
        console.log('iOS detected, setting up video playback');
        
        // Set additional attributes for iOS
        video.setAttribute('webkit-playsinline', '');
        video.setAttribute('playsinline', '');
        video.muted = true;
        video.loop = true;
        
        // Try to play immediately
        setTimeout(() => {
            playVideo();
        }, 1000);
        
        // Also setup interaction fallback
        setupUserInteractionPlay();
        
        // Force play on page visibility change (iOS trick)
        document.addEventListener('visibilitychange', function() {
            if (!document.hidden && video.paused) {
                playVideo();
            }
        });
    }
    
    // Handle video events
    video.addEventListener('loadeddata', function() {
        console.log('Video loaded');
        if (video.paused) {
            playVideo();
        }
    });
    
    video.addEventListener('canplay', function() {
        console.log('Video can play');
        if (video.paused) {
            playVideo();
        }
    });
    
    // Ensure video keeps playing
    video.addEventListener('pause', function() {
        console.log('Video paused, trying to resume');
        setTimeout(() => {
            if (video.paused) {
                playVideo();
            }
        }, 100);
    });
    
    // Initial play attempt
    setTimeout(() => {
        playVideo();
    }, 500);
});
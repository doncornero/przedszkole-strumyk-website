// Vimeo Background Video Controller
document.addEventListener('DOMContentLoaded', function() {
    // Check if Vimeo Player API is loaded
    if (typeof Vimeo !== 'undefined') {
        const iframe = document.getElementById('vimeo-player');
        const player = new Vimeo.Player(iframe);
        
        // Wait for player to be ready
        player.ready().then(function() {
            console.log('Vimeo player ready');
            
            // Set volume to 0 (muted)
            player.setVolume(0).then(function() {
                console.log('Volume set to 0');
            });
            
            // Enable looping
            player.setLoop(true).then(function() {
                console.log('Loop enabled');
            });
            
            // Try to play
            player.play().then(function() {
                console.log('Video is playing');
            }).catch(function(error) {
                console.log('Error playing video:', error);
                // If autoplay fails, try to play after user interaction
                document.addEventListener('click', function() {
                    player.play();
                }, { once: true });
            });
            
        }).catch(function(error) {
            console.log('Error loading Vimeo player:', error);
        });
        
    } else {
        console.log('Vimeo Player API not loaded');
    }
});

// Fallback: Try to interact with iframe directly if API doesn't work
document.addEventListener('DOMContentLoaded', function() {
    const iframe = document.getElementById('vimeo-player');
    
    // Add interaction event to try playing video
    document.addEventListener('click', function() {
        if (iframe) {
            iframe.contentWindow.postMessage('{"method":"play"}', 'https://player.vimeo.com');
        }
    }, { once: true });
});
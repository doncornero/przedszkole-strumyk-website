// SIMPLE ACCORDION - NO BULLSHIT VERSION
console.log('Simple accordion script loading...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing simple accordion');
    
    // Get all accordion items
    const accordions = document.querySelectorAll('.accordion-item');
    console.log('Found accordions:', accordions.length);
    
    if (accordions.length === 0) {
        console.log('NO ACCORDIONS FOUND!');
        return;
    }
    
    // Open first accordion by default
    if (accordions[0]) {
        accordions[0].classList.add('active');
        console.log('First accordion activated');
    }
    
    // Add click listeners
    accordions.forEach((accordion, index) => {
        const header = accordion.querySelector('.accordion-header');
        
        if (!header) {
            console.log('No header found for accordion', index);
            return;
        }
        
        console.log('Adding click listener to accordion', index);
        
        header.addEventListener('click', function() {
            console.log('ACCORDION CLICKED:', index);
            
            const isCurrentlyActive = accordion.classList.contains('active');
            console.log('Is currently active:', isCurrentlyActive);
            
            if (isCurrentlyActive) {
                // If clicking on active accordion, just close it
                accordion.classList.remove('active');
                console.log('Accordion', index, 'is now closed (toggled off)');
            } else {
                // Close all other accordions and open this one
                accordions.forEach(acc => acc.classList.remove('active'));
                accordion.classList.add('active');
                console.log('Accordion', index, 'is now active');
            }
        });
    });
    
    console.log('Simple accordion setup complete!');
});
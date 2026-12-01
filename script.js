document.addEventListener('DOMContentLoaded', () => {
    // --- Executive Carousel Logic ---
    const track = document.getElementById('execTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;
        const cards = track.querySelectorAll('.exec-card');
        const totalCards = cards.length;
        
        // Determine how many cards are visible based on screen width
        const getVisibleCards = () => {
            if (window.innerWidth <= 768) return 2;
            if (window.innerWidth <= 1024) return 3;
            return 4;
        };

        let visibleCards = getVisibleCards();
        let maxIndex = totalCards - visibleCards;

        // Update position
        const updateCarousel = () => {
            const cardWidth = cards[0].offsetWidth + 20; // 20 is the gap
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            
            // Disable/Enable buttons
            prevBtn.style.opacity = currentIndex === 0 ? "0.5" : "1";
            prevBtn.style.cursor = currentIndex === 0 ? "default" : "pointer";
            nextBtn.style.opacity = currentIndex >= maxIndex ? "0.5" : "1";
            nextBtn.style.cursor = currentIndex >= maxIndex ? "default" : "pointer";
        };

        // Button clicks
        nextBtn.addEventListener('click', () => {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        // Auto-play functionality
        let autoPlayInterval = setInterval(() => {
            if (currentIndex >= maxIndex) {
                currentIndex = 0; // Reset to start
            } else {
                currentIndex++;
            }
            updateCarousel();
        }, 3000); // Changes every 3 seconds

        // Pause auto-play on hover
        track.parentElement.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
        track.parentElement.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(() => {
                if (currentIndex >= maxIndex) {
                    currentIndex = 0;
                } else {
                    currentIndex++;
                }
                updateCarousel();
            }, 3000);
        });

        // Recalculate on window resize
        window.addEventListener('resize', () => {
            visibleCards = getVisibleCards();
            maxIndex = totalCards - visibleCards;
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            updateCarousel();
        });
        
        updateCarousel(); // Initial call
    }
});

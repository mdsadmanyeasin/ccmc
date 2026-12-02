document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Hamburger Menu Logic ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Executive Carousel Logic (Homepage) ---
    const track = document.getElementById('execTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;
        const cards = track.querySelectorAll('.exec-card');
        const totalCards = cards.length;
        
        const getVisibleCards = () => {
            if (window.innerWidth <= 480) return 2;
            if (window.innerWidth <= 768) return 3;
            if (window.innerWidth <= 1024) return 4;
            return 7; 
        };

        let visibleCards = getVisibleCards();
        let maxIndex = totalCards - visibleCards;

        const updateCarousel = () => {
            const cardWidth = cards[0].offsetWidth + 20; // 20 is the gap
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            
            prevBtn.style.opacity = currentIndex === 0 ? "0.5" : "1";
            prevBtn.style.cursor = currentIndex === 0 ? "default" : "pointer";
            nextBtn.style.opacity = currentIndex >= maxIndex ? "0.5" : "1";
            nextBtn.style.cursor = currentIndex >= maxIndex ? "default" : "pointer";
        };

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

        // Auto-play (Faster speed: 1500ms)
        let autoPlayInterval = setInterval(() => {
            if (currentIndex >= maxIndex) {
                currentIndex = 0; 
            } else {
                currentIndex++;
            }
            updateCarousel();
        }, 1500); 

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
            }, 1500);
        });

        window.addEventListener('resize', () => {
            visibleCards = getVisibleCards();
            maxIndex = totalCards - visibleCards;
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            updateCarousel();
        });
        
        updateCarousel(); 
    }

    // --- Team Page Tabs Logic (team.html) ---
    const tabBtns = document.querySelectorAll('.team-tab-btn');
    const tabContents = document.querySelectorAll('.team-tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons and contents
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // Add active class to clicked button
                btn.classList.add('active');

                // Show corresponding content
                const targetId = btn.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });
    }
});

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
            // Use getBoundingClientRect for precise width
            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = 20; // from CSS
            const amountToMove = cardWidth + gap;
            
            track.style.transform = `translateX(-${currentIndex * amountToMove}px)`;
            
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

        // Auto-play
        let autoPlayInterval = setInterval(() => {
            if (currentIndex >= maxIndex) {
                currentIndex = 0; 
            } else {
                currentIndex++;
            }
            updateCarousel();
        }, 1500); 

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

    // --- Team Page Tabs Logic ---
    const tabBtns = document.querySelectorAll('.team-tab-btn');
    const tabContents = document.querySelectorAll('.team-tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                btn.classList.add('active');
                const targetId = btn.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });
    }
});

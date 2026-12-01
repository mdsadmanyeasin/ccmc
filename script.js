// Basic script to handle gallery next button functionality
document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.querySelector('.gallery-grid');
    const nextBtn = document.querySelector('.gallery-nav button');

    if (nextBtn && galleryGrid) {
        nextBtn.addEventListener('click', () => {
            // Scrolls the gallery to the right smoothly
            galleryGrid.scrollBy({
                top: 0,
                left: 300, // adjust based on image width
                behavior: 'smooth'
            });
        });
    }
});

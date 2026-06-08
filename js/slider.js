// Video URLs (YouTube embeds)
const videoUrls = [
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/jNQXAC9IVRw',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/jNQXAC9IVRw',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/jNQXAC9IVRw',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/jNQXAC9IVRw',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/jNQXAC9IVRw',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/jNQXAC9IVRw'
];

// Video Reviews Slider
let videoReviewsPage = 0;
let cardsPerView = 3;
const totalVideoCards = 12;

function updateCardsPerView() {
    if (window.innerWidth <= 640) {
        cardsPerView = 1;
    } else if (window.innerWidth <= 1024) {
        cardsPerView = 2;
    } else {
        cardsPerView = 3;
    }
}

function getTotalPages() {
    return Math.ceil(totalVideoCards / cardsPerView);
}

function updateVideoReviewsDisplay() {
    const videoReviewsContainer = document.querySelector('.video-reviews-track');
    if (!videoReviewsContainer) return;
    
    const videoReviewsSlider = document.querySelector('.video-reviews-slider');
    if (!videoReviewsSlider) return;
    
    // Get the first card to calculate its width
    const firstCard = document.querySelector('.video-review-card');
    if (!firstCard) return;
    
    const cardWidth = firstCard.offsetWidth;
    const gap = 24;
    
    // Total width to move per page (cardsPerView cards + gaps)
    const moveWidth = (cardWidth * cardsPerView) + (gap * (cardsPerView - 1));
    
    // Calculate offset in pixels
    const offsetPixels = videoReviewsPage * moveWidth;
    
    videoReviewsContainer.style.transform = `translateX(-${offsetPixels}px)`;
    
    const pageIndicator = document.getElementById('videoReviewsIndex');
    if (pageIndicator) {
        pageIndicator.textContent = String(videoReviewsPage + 1);
    }
}

function nextVideoReviews() {
    const totalPages = getTotalPages();
    if (videoReviewsPage < totalPages - 1) {
        videoReviewsPage++;
        updateVideoReviewsDisplay();
    }
}

function prevVideoReviews() {
    if (videoReviewsPage > 0) {
        videoReviewsPage--;
        updateVideoReviewsDisplay();
    }
}

// Wait for DOM to be fully ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        const prevBtn = document.getElementById('prevVideoReviews');
        const nextBtn = document.getElementById('nextVideoReviews');
        
        if (prevBtn) prevBtn.addEventListener('click', prevVideoReviews);
        if (nextBtn) nextBtn.addEventListener('click', nextVideoReviews);
        
        updateCardsPerView();
        const totalPageEl = document.getElementById('videoReviewsTotal');
        if (totalPageEl) totalPageEl.textContent = getTotalPages();
        updateVideoReviewsDisplay();
        
        // Initialize video play buttons
        initVideoPlayButtons();
    });
} else {
    const prevBtn = document.getElementById('prevVideoReviews');
    const nextBtn = document.getElementById('nextVideoReviews');
    
    if (prevBtn) prevBtn.addEventListener('click', prevVideoReviews);
    if (nextBtn) nextBtn.addEventListener('click', nextVideoReviews);
    
    updateCardsPerView();
    const totalPageEl = document.getElementById('videoReviewsTotal');
    if (totalPageEl) totalPageEl.textContent = getTotalPages();
    updateVideoReviewsDisplay();
    
    // Initialize video play buttons
    initVideoPlayButtons();
}

window.addEventListener('resize', () => {
    updateCardsPerView();
    const totalPageEl = document.getElementById('videoReviewsTotal');
    if (totalPageEl) totalPageEl.textContent = getTotalPages();
    updateVideoReviewsDisplay();
});

// Testimonials Carousel
let currentTestimonial = 0;
const totalTestimonials = 4;

function updateTestimonialDisplay() {
    document.getElementById('testimonialIndex').textContent = String(currentTestimonial + 1).padStart(2, '0');
}

document.getElementById('prevTestimonial')?.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateTestimonialDisplay();
});

document.getElementById('nextTestimonial')?.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonialDisplay();
});

updateTestimonialDisplay();

// Video Modal
function createVideoModal() {
    // Check if modal already exists
    if (document.getElementById('videoModal')) {
        return;
    }

    const modalHTML = `
        <div id="videoModal" class="video-modal">
            <div class="video-modal-content">
                <button class="video-modal-close" onclick="closeVideoModal()">&times;</button>
                <iframe id="videoFrame" width="100%" height="600" src="" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .video-modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 2000;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }

        .video-modal.active {
            display: flex;
        }

        .video-modal-content {
            position: relative;
            width: 100%;
            max-width: 900px;
            aspect-ratio: 16/9;
        }

        .video-modal-close {
            position: absolute;
            top: -40px;
            right: 0;
            width: 40px;
            height: 40px;
            background: #fff;
            border: none;
            border-radius: 50%;
            font-size: 28px;
            color: #1a1a1a;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2001;
        }

        .video-modal-close:hover {
            background: #f0f0f0;
        }

        @media (max-width: 768px) {
            .video-modal-content {
                max-width: 100%;
            }

            .video-modal-close {
                top: 10px;
                right: 10px;
            }
        }
    `;
    document.head.appendChild(style);
}

function openVideoModal(videoIndex) {
    createVideoModal();
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoFrame');
    
    if (videoUrls[videoIndex]) {
        iframe.src = videoUrls[videoIndex];
        modal.classList.add('active');
    }
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoFrame');
    
    if (modal) {
        modal.classList.remove('active');
        iframe.src = '';
    }
}

// Add click handlers to video play buttons
function initVideoPlayButtons() {
    const playButtons = document.querySelectorAll('.video-play-button');
    playButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            openVideoModal(index);
        });
        button.style.cursor = 'pointer';
    });
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('videoModal');
    if (modal && e.target === modal) {
        closeVideoModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeVideoModal();
    }
});

// Infinite Carousel
function initInfiniteCarousel() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;

    const cards = Array.from(track.querySelectorAll('.carousel-card'));
    const cardCount = cards.length;

    // Clone cards for infinite loop
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    // Mouse drag support
    let isDown = false;
    let startX;
    let scrollLeft;
    let velocity = 0;
    let lastX;
    let lastTime;

    track.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - track.offsetLeft;
        lastX = startX;
        lastTime = Date.now();
        scrollLeft = track.parentElement.scrollLeft || 0;
        track.style.animationPlayState = 'paused';
    });

    track.addEventListener('mouseleave', () => {
        isDown = false;
        track.style.animationPlayState = 'running';
    });

    track.addEventListener('mouseup', () => {
        isDown = false;
        track.style.animationPlayState = 'running';
    });

    track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();

        const x = e.pageX - track.offsetLeft;
        const walk = x - startX;
        const now = Date.now();
        const timeDelta = now - lastTime;

        // Calculate velocity
        if (timeDelta > 0) {
            velocity = (x - lastX) / timeDelta;
        }

        lastX = x;
        lastTime = now;
    });

    // Touch support
    let touchStartX = 0;
    let touchStartTime = 0;
    let touchVelocity = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartTime = Date.now();
        track.style.animationPlayState = 'paused';
    });

    track.addEventListener('touchmove', (e) => {
        const currentX = e.touches[0].clientX;
        const timeDelta = Date.now() - touchStartTime;

        if (timeDelta > 0) {
            touchVelocity = (currentX - touchStartX) / timeDelta;
        }
    });

    track.addEventListener('touchend', () => {
        track.style.animationPlayState = 'running';
    });

    // Reset animation at halfway point for seamless loop
    track.addEventListener('animationiteration', () => {
        // This handles the animation loop
    });
}

// Initialize carousel on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInfiniteCarousel);
} else {
    initInfiniteCarousel();
}

// Features Carousel
function initFeaturesCarousel() {
    const track = document.getElementById('featuresTrack');
    if (!track) return;

    const cards = Array.from(track.querySelectorAll('.feature-card'));
    const cardCount = cards.length;

    // Clone cards for infinite loop
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    // Pause animation on hover
    track.addEventListener('mouseenter', () => {
        track.style.animationPlayState = 'paused';
    });

    track.addEventListener('mouseleave', () => {
        track.style.animationPlayState = 'running';
    });

    // Touch support
    track.addEventListener('touchstart', () => {
        track.style.animationPlayState = 'paused';
    });

    track.addEventListener('touchend', () => {
        track.style.animationPlayState = 'running';
    });
}

// Initialize features carousel on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFeaturesCarousel);
} else {
    initFeaturesCarousel();
}

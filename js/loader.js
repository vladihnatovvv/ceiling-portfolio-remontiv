// Page Loader Animation
function startLoader() {
    const loader = document.getElementById('pageLoader');
    const counter = document.getElementById('loaderNumber');
    const progressBar = document.querySelector('.progress-bar');
    
    if (!loader || !counter || !progressBar) {
        console.error('Loader elements not found');
        return;
    }
    
    let progress = 0;
    const targetProgress = 100;
    const duration = 2500; // 2.5 seconds
    const startTime = Date.now();
    
    function updateLoader() {
        const elapsed = Date.now() - startTime;
        progress = Math.min((elapsed / duration) * targetProgress, targetProgress);
        
        counter.textContent = Math.floor(progress);
        progressBar.style.width = progress + '%';
        
        if (progress < targetProgress) {
            requestAnimationFrame(updateLoader);
        } else {
            // Hide loader after animation completes
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 500);
        }
    }
    
    updateLoader();
}

// Start loader when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startLoader);
} else {
    startLoader();
}

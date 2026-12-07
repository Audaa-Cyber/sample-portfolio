// Preloader fallback: hide the Webflow preloader if its interaction hasn't after 3 seconds.
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        const preloader = document.querySelector('.preloader');
        if (preloader && preloader.style.display !== 'none') {
            preloader.style.opacity = '0';
            preloader.style.transition = 'opacity 0.5s ease';
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 500);
        }
    }, 3000);
});

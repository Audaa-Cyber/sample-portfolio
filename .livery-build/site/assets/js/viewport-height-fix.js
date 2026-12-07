/**
 * Viewport Height Fix for Mobile Devices
 * 
 * This script addresses the issue where 100vh doesn't account for
 * mobile browser UI elements (address bar, navigation, etc.)
 */

(function() {
  'use strict';

  // Function to set the custom viewport height property
  function setViewportHeight() {
    // Get the actual viewport height
    const vh = window.innerHeight * 0.01;
    
    // Set the custom property on the root element
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  // Set the initial height
  setViewportHeight();

  // Update on resize and orientation change
  let resizeTimer;
  window.addEventListener('resize', () => {
    // Debounce resize events
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setViewportHeight, 100);
  });

  // Handle orientation change
  window.addEventListener('orientationchange', () => {
    setTimeout(setViewportHeight, 100);
  });

  // Handle virtual keyboard on mobile
  if ('visualViewport' in window) {
    window.visualViewport.addEventListener('resize', setViewportHeight);
  }

  // body.modal-open (scroll lock) is set by the swap modal itself (src/swap/SwapModal.tsx).
})();
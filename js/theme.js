// Theme and RTL Toggle Functionality
(function() {
  'use strict';

  // Initialize theme from localStorage or default to light
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  }

  // Toggle theme
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  }

  // Update theme icon
  function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  // Initialize RTL from localStorage
  function initRTL() {
    const savedDir = localStorage.getItem('direction') || 'ltr';
    document.documentElement.setAttribute('dir', savedDir);
    updateRTLIcon(savedDir);
  }

  // Toggle RTL
  function toggleRTL() {
    const currentDir = document.documentElement.getAttribute('dir');
    const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
    
    document.documentElement.setAttribute('dir', newDir);
    localStorage.setItem('direction', newDir);
    updateRTLIcon(newDir);
  }

  // Update RTL icon
  function updateRTLIcon(dir) {
    const rtlIcon = document.getElementById('rtl-icon');
    if (rtlIcon) {
      rtlIcon.className = dir === 'rtl' ? 'fa-solid fa-align-right' : 'fa-solid fa-align-left';
    }
  }

  // Create and inject animated background
  function createAnimatedBackground() {
    if (document.querySelector('.animated-bg')) return; // Already exists
    
    const animatedBg = document.createElement('div');
    animatedBg.className = 'animated-bg';
    
    // Create 5 floating bubbles
    for (let i = 0; i < 10; i++) {
      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      animatedBg.appendChild(bubble);
    }
    
    document.body.insertBefore(animatedBg, document.body.firstChild);
  }

  // Initialize on DOM load
  document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initRTL();
    createAnimatedBackground();

    // Attach event listeners
    const themeToggle = document.getElementById('theme-toggle');
    const rtlToggle = document.getElementById('rtl-toggle');

    if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
    }

    if (rtlToggle) {
      rtlToggle.addEventListener('click', toggleRTL);
    }
  });

  // Expose functions globally for inline onclick handlers if needed
  window.toggleTheme = toggleTheme;
  window.toggleRTL = toggleRTL;
})();

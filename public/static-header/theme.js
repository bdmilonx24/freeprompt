/**
 * theme.js - Fast, FOUC-proof Theme Toggle Engine
 * 
 * This script runs immediately in the document head before the HTML is rendered.
 * This guarantees there is no "flash of unstyled content" (FOUC) when switching
 * between light and dark modes on page navigation.
 */
(function () {
  try {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Choose theme: saved preference -> system preference -> default to light
    const currentTheme = savedTheme === 'dark' || (!savedTheme && systemPrefersDark) ? 'dark' : 'light';
    
    // Set root attribute for CSS styling
    document.documentElement.setAttribute('data-theme', currentTheme);
  } catch (e) {
    console.error('Failed to initialize theme preference:', e);
  }
})();

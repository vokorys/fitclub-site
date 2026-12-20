'use strict';
(() => {
  const root = document.documentElement;
  let choice;
  try { choice = localStorage.getItem('fc-site-theme'); } catch { /* приватное окно */ }
  root.dataset.theme = ['light','dark'].includes(choice) ? choice :
    matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})();


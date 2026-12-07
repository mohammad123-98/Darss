(() => {
  try {
    const saved = localStorage.getItem('dk-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.dataset.theme = saved;
    }
  } catch {
    /* ignore */
  }
})();

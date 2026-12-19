
    const root = document.documentElement;
    const button = document.getElementById('themeToggle');
    const label = document.getElementById('themeLabel');
    const icon = document.getElementById('themeIcon');
    const savedTheme = localStorage.getItem('ritu-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    function setTheme(theme) {
      const dark = theme === 'dark';
      root.dataset.theme = dark ? 'dark' : 'light';
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
      label.textContent = dark ? 'Dark mode' : 'Light mode';
      icon.innerHTML = dark
        ? '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>'
        : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
      document.querySelector('meta[name="theme-color"]').content = dark ? '#1c1917' : '#f5f5f4';
    }
    setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
    button.addEventListener('click', () => {
      const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(nextTheme);
      localStorage.setItem('ritu-theme', nextTheme);
    });
  

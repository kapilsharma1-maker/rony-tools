document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const appLinks = document.querySelectorAll('.app-link');

  // Theme initialization
  const savedTheme = localStorage.getItem('hub-theme');
  if (savedTheme === 'light') {
    html.classList.remove('dark');
    html.classList.add('light');
  }

  themeToggle.addEventListener('click', () => {
    const isDark = html.classList.contains('dark');
    html.classList.toggle('dark', !isDark);
    html.classList.toggle('light', isDark);
    localStorage.setItem('hub-theme', isDark ? 'light' : 'dark');
  });

  // Quick launch with keys 1-6
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[1-9]$/.test(e.key)) {
      const target = appLinks[Number(e.key) - 1];
      if (target) {
        window.open(target.href, '_blank', 'noopener,noreferrer');
      }
    }
  });
});

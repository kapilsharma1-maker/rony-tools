document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const searchInput = document.getElementById('searchInput');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.app-card');
  const emptyState = document.getElementById('emptyState');
  const resetSearchBtn = document.getElementById('resetSearchBtn');
  const copyBtns = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');

  let activeCategory = 'all';
  let toastTimeout;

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

  // Subtle spotlight hover tracking on cards
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // Filtering logic
  function filterApps() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const category = card.dataset.category;
      const keywords = card.dataset.keywords || '';
      const title = card.querySelector('.app-title').textContent.toLowerCase();
      const desc = card.querySelector('.app-desc').textContent.toLowerCase();

      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const matchesSearch = !query || title.includes(query) || desc.includes(query) || keywords.includes(query);

      if (matchesCategory && matchesSearch) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    emptyState.classList.toggle('hidden', visibleCount > 0);
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeCategory = btn.dataset.filter;
      filterApps();
    });
  });

  searchInput.addEventListener('input', filterApps);

  resetSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    activeCategory = 'all';
    tabBtns.forEach((b) => {
      const isAll = b.dataset.filter === 'all';
      b.classList.toggle('active', isAll);
      b.setAttribute('aria-selected', String(isAll));
    });
    filterApps();
  });

  // Copy link button
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const url = btn.dataset.url;
      try {
        await navigator.clipboard.writeText(url);
        showToast('Copied: ' + url.replace(/^https?:\/\//, ''));
      } catch {
        showToast('Unable to copy link');
      }
    });
  });

  // Keyboard shortcuts (1-4 to launch apps, / to focus search, Esc to clear)
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') {
        searchInput.blur();
      }
      return;
    }

    if (e.key === '/') {
      e.preventDefault();
      searchInput.focus();
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      const index = Number(e.key) - 1;
      const targetLink = cards[index]?.querySelector('.card-link-overlay');
      if (targetLink) {
        window.open(targetLink.href, '_blank', 'noopener,noreferrer');
      }
    }
  });
});

(() => {
  // Theme initialization & toggle (persisted in localStorage)
  const STORAGE_KEY = 'portfolio-theme';
  const root = document.documentElement;

  const getPreferredTheme = () => {
    try {
      const param = new URLSearchParams(window.location.search).get('theme');
      if (param === 'dark' || param === 'light') return param;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors on restricted file:// contexts
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
      const label = btn.querySelector('[data-theme-label]');
      if (label) label.textContent = isDark ? '라이트' : '다크';
    });
  };

  applyTheme(getPreferredTheme());

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
    });
  });

  // Archive tree expand/collapse controls
  const treeGroups = document.querySelectorAll('[data-tree-group]');
  const treeToggleBtns = document.querySelectorAll('[data-tree-toggle]');

  if (treeGroups.length && treeToggleBtns.length) {
    treeToggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expand = btn.dataset.treeToggle === 'expand';
        treeGroups.forEach((group) => {
          group.open = expand;
        });
      });
    });
  }

  // Copy email helper
  const copyBtn = document.querySelector('[data-copy-email]');
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copyEmail;
      try {
        await navigator.clipboard.writeText(email);
        const original = copyBtn.textContent;
        copyBtn.textContent = '이메일 주소 복사됨 ✓';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();

/** Small behaviours shared by every page: theme switch and copy button. */
const root = document.documentElement;
const prefersDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : prefersDark.matches);

const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
if (themeButton) {
  const sync = () => {
    themeButton.setAttribute('aria-label', (isDark() ? themeButton.dataset.toLight : themeButton.dataset.toDark) ?? '');
  };
  themeButton.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private browsing can block storage. The theme still changes for this page.
    }
    sync();
  });
  prefersDark.addEventListener('change', sync);
  sync();
}

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  const status = document.getElementById(button.dataset.status ?? '');
  button.addEventListener('click', async () => {
    let message = button.dataset.done ?? '';
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '');
    } catch {
      message = button.dataset.failed ?? '';
    }
    if (status) {
      status.textContent = message;
      setTimeout(() => (status.textContent = ''), 5000);
    }
  });
}

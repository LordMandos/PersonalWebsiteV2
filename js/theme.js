(() => {
  const root = document.documentElement;
  try { root.classList.toggle('dark', localStorage.getItem('ed-theme') === 'dark'); } catch {}
  addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('mode');
    function label() {
      const dark = root.classList.contains('dark');
      toggle.textContent = dark ? '☼' : '☾';
      toggle.setAttribute('aria-label', dark ? 'Use light mode' : 'Use dark mode');
    }
    label();
    toggle.onclick = () => {
      const dark = root.classList.toggle('dark');
      label();
      try { localStorage.setItem('ed-theme', dark ? 'dark' : 'light'); } catch {}
    };
    // Supply the full T4P URL when the site is ready.
    const communityURL = '';
    const placeholder = document.querySelector('#community');
    if (communityURL && placeholder) {
      const link = document.createElement('a');
      link.href = communityURL;
      link.textContent = placeholder.textContent;
      placeholder.replaceWith(link);
    }
  });
})();

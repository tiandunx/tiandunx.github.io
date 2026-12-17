/* Choose black on a first visit; leave an explicit light/dark choice intact.
   The official AcademicPages script owns subsequent theme toggling. */
(() => {
  let theme = 'dark';
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
    else localStorage.setItem('theme', theme);
  } catch (_) {}
  if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
})();

/* Menu partagé : conserve les liens, le panier et le changement de langue. */
(() => {
  const header = document.querySelector('.site-header');
  const menu = header?.querySelector('.menu-toggle');
  const nav = header?.querySelector('nav');
  if (!menu || !nav) return;
  const mobile = matchMedia('(max-width: 1000px)');
  function setOpen(open, restoreFocus = false) {
    header.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    if (restoreFocus) menu.focus();
  }
  menu.addEventListener('click', () => setOpen(!header.classList.contains('menu-open')));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a, #cartOpen')) setOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setOpen(false, true);
    }
  });
  mobile.addEventListener('change', () => setOpen(false));
  new MutationObserver(() => {
    if (header.classList.contains('header-cache') && header.classList.contains('menu-open')) setOpen(false);
  }).observe(header, { attributes: true, attributeFilter: ['class'] });
})();

const homeMenu = document.getElementById('navigation');
const homeToggle = document.querySelector('[data-menu-toggle]');
const serviceMenus = document.querySelectorAll('.nav-services');
document.querySelectorAll('.quick-access a').forEach(link => link.addEventListener('click', () => {
  homeMenu?.classList.remove('is-open');
  if (homeToggle) {
    homeToggle.setAttribute('aria-expanded', 'false');
    homeToggle.textContent = 'Menú';
  }
  serviceMenus.forEach(menu => { menu.open = false; });
}));
serviceMenus.forEach(menu => {
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
});
document.addEventListener('click', event => {
  serviceMenus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  serviceMenus.forEach(menu => { menu.open = false; });
  if (homeMenu?.classList.contains('is-open')) {
    homeMenu.classList.remove('is-open');
    homeToggle.setAttribute('aria-expanded', 'false');
    homeToggle.textContent = 'Menú';
    homeToggle.focus();
  }
});

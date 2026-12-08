const homeMenu = document.getElementById('navigation');
const homeToggle = document.querySelector('[data-menu-toggle]');
const serviceMenus = document.querySelectorAll('.nav-services');
document.querySelectorAll('.whatsapp-sticky').forEach(link => link.addEventListener('click', () => {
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

(() => {
  const frame = document.querySelector('.hero-video');
  const main = frame?.querySelector('.video-main');
  const preview = frame?.querySelector('.video-preview');
  const play = frame?.querySelector('.video-play-button');
  const status = frame?.querySelector('.video-playback-status');
  if (!main || !preview || !play) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  preview.muted = true;
  const idlePreview = () => {
    frame.classList.remove('is-playing');
    if (motion.matches || document.hidden) { preview.pause(); return; }
    preview.play().catch(() => {}); // Poster remains usable when autoplay is unavailable.
  };
  play.addEventListener('click', () => {
    status.textContent = '';
    if (main.ended) main.currentTime = 0;
    main.muted = false;
    main.volume = 1;
    preview.pause();
    frame.classList.add('is-playing');
    main.play().catch(() => {
      idlePreview();
      status.textContent = 'No se pudo iniciar el vídeo. Pulsa de nuevo para intentarlo.';
    });
  });
  main.addEventListener('play', () => { frame.classList.add('is-playing'); preview.pause(); });
  main.addEventListener('pause', idlePreview);
  main.addEventListener('ended', idlePreview);
  motion.addEventListener('change', () => { if (main.paused) idlePreview(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) preview.pause();
    else if (main.paused) idlePreview();
  });
  idlePreview();
})();

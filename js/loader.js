// Simulates a short "vision system" boot sequence, then reveals the page.
(function () {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  document.body.classList.add('no-scroll');

  let progress = 0;
  const target = 100;
  const tick = () => {
    progress += Math.random() * 18 + 6;
    if (progress >= target) progress = target;
    fill.style.width = progress + '%';
    if (progress < target) {
      setTimeout(tick, 140);
    } else {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('no-scroll');
      }, 250);
    }
  };
  // Kick off once fonts/DOM are ready-ish
  window.addEventListener('load', () => setTimeout(tick, 200));
  // Fallback in case 'load' is slow to fire
  setTimeout(() => { if (progress === 0) tick(); }, 1200);
})();
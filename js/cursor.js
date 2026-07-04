// Mouse-following glow + a small "scanner" box that snaps larger over interactive elements.
(function () {
  const glow = document.getElementById('cursorGlow');
  const scan = document.getElementById('scanCursor');
  if (!glow || !scan || window.matchMedia('(hover: none)').matches) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let gx = mx, gy = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    scan.style.left = mx + 'px';
    scan.style.top = my + 'px';
    scan.style.opacity = '0.6';
  });

  document.querySelectorAll('a, button, .skill-card, .project-card, input, textarea').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      scan.style.width = '46px';
      scan.style.height = '46px';
      scan.style.borderColor = 'var(--violet)';
    });
    el.addEventListener('mouseleave', () => {
      scan.style.width = '18px';
      scan.style.height = '18px';
      scan.style.borderColor = 'var(--cyan)';
    });
  });

  function raf() {
    gx += (mx - gx) * 0.12;
    gy += (my - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
    requestAnimationFrame(raf);
  }
  raf();
})();
/* PITZ — gedeeld script voor alle pagina's: inschuiven bij scrollen en cijfers optellen. */
window.PITZ = window.PITZ || {};
PITZ.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
PITZ.canObserve = 'IntersectionObserver' in window;

(() => {
  const { reduce, canObserve } = PITZ;

  // tekst en beeld schuiven zacht in
  const els = document.querySelectorAll('.rise, .zoom');
  if (reduce || !canObserve) {
    els.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
  }

  // cijfers tellen op wanneer ze in beeld komen
  if (reduce || !canObserve) return;
  const run = (el) => {
    const end = parseInt(el.dataset.count, 10);
    const start = parseInt(el.dataset.from || '0', 10);
    const t0 = performance.now(), dur = 1300;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = String(Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const co = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { run(e.target); co.unobserve(e.target); } });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach((el) => co.observe(el));
})();

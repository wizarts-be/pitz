/* PITZ - gedeeld: inschuiven, cijfers, menu, actieve navlink, mobiele belbalk. */
window.PITZ = window.PITZ || {};
PITZ.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
PITZ.canObserve = 'IntersectionObserver' in window;

(() => {
  const { reduce, canObserve } = PITZ;

  /* ---- tekst en beeld schuiven zacht in ---- */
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

  /* ---- cijfers tellen op ---- */
  if (!reduce && canObserve) {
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
  }

  /* ---- mobiel menu (rood vlak) ---- */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    let timer;
    const set = (open) => {
      clearTimeout(timer);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
      document.body.classList.toggle('menu-open', open);
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('open')));
      } else {
        menu.classList.remove('open');
        timer = setTimeout(() => { menu.hidden = true; }, reduce ? 0 : 550);
      }
    };
    toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { set(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', (m) => { if (m.matches) set(false); });
  }

  if (!canObserve) return;

  /* ---- actieve sectie in de nav ---- */
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const a = byId.get(e.target.id);
      if (!a) return;
      if (e.isIntersecting) {
        links.forEach((l) => l.removeAttribute('aria-current'));
        a.setAttribute('aria-current', 'true');
      } else if (a.hasAttribute('aria-current')) {
        a.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---- mobiele belbalk: verschijnt zodra de hero uit beeld is ---- */
  const mbar = document.getElementById('mbar');
  const hero = document.querySelector('.hero');
  if (mbar && hero) {
    new IntersectionObserver(([e]) => mbar.classList.toggle('show', !e.isIntersecting), { threshold: 0 }).observe(hero);
  }
})();

/* PITZ - gedeeld: inschuiven, cijfers, menu, actieve navlink, mobiele belbalk. */
window.PITZ = window.PITZ || {};
PITZ.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
PITZ.canObserve = 'IntersectionObserver' in window;
// seizoen ijskarren: maart (2) t/m september (8), 0 = januari
PITZ.seizoen = ((m) => m >= 2 && m <= 8)(new Date().getMonth());

(() => {
  const { reduce, canObserve } = PITZ;

  /* ---- seizoen: de ijskarren rijden van 1 maart tot 30 september ---- */
  // Daarbuiten enkel winkel en automaat: winkel bovenaan en open, ijskar krijgt "vanaf 1 maart".
  if (!PITZ.seizoen) {
    const lijst = document.querySelector('.kan-lijst');
    const winkel = lijst && lijst.querySelector('[data-winkel]');
    if (winkel) {
      lijst.prepend(winkel);
      lijst.querySelectorAll('details').forEach((d) => { d.open = d === winkel; });
    }
    document.querySelectorAll('.kan-tag').forEach((t) => { t.hidden = false; });
  }

  /* ---- tekst en beeld schuiven zacht in ---- */
  // .reveal heeft clip-path: inset(100%), waardoor de observer het element zelf als
  // onzichtbaar ziet. Daarom kijken we naar de ouder en zetten we .in op de foto.
  const reveals = [...document.querySelectorAll('.reveal:not(.in)')];
  const els = [...document.querySelectorAll('.rise'), ...reveals.map((r) => r.parentElement)];
  if (reduce || !canObserve) {
    els.forEach((el) => el.classList.add('in'));
    reveals.forEach((r) => r.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        reveals.forEach((r) => { if (r.parentElement === e.target) r.classList.add('in'); });
        io.unobserve(e.target);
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
        if (PITZ.onActive) PITZ.onActive();
      } else if (a.hasAttribute('aria-current')) {
        a.removeAttribute('aria-current');
        if (PITZ.onActive) PITZ.onActive();
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---- nav: crème balk zodra de hero voorbij is ---- */
  const nav = document.getElementById('nav');
  const heroEl = document.querySelector('.hero');
  if (nav && heroEl) {
    new IntersectionObserver(([e]) => nav.classList.toggle('solid', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(heroEl);
  }

  /* ---- nav: bolletje schuift naar de link waar je over gaat, anders naar de actieve ---- */
  const dot = document.querySelector('.nav-dot');
  const navLinks = document.querySelector('.nav-links');
  if (dot && navLinks) {
    const moveTo = (a) => {
      if (!a) { dot.classList.remove('on'); return; }
      dot.style.setProperty('--x', (a.offsetLeft + a.offsetWidth / 2 - 4) + 'px');
      dot.classList.add('on');
    };
    const current = () => navLinks.querySelector('a[aria-current]');
    navLinks.addEventListener('pointerover', (e) => { const a = e.target.closest('a'); if (a) moveTo(a); });
    navLinks.addEventListener('pointerleave', () => moveTo(current()));
    navLinks.addEventListener('focusin', (e) => moveTo(e.target.closest('a')));
    navLinks.addEventListener('focusout', () => moveTo(current()));
    PITZ.onActive = () => { if (!navLinks.matches(':hover')) moveTo(current()); };
  }

  /* ---- mobiele belbalk: verschijnt zodra de hero uit beeld is ---- */
  const mbar = document.getElementById('mbar');
  const hero = document.querySelector('.hero');
  if (mbar && hero) {
    new IntersectionObserver(([e]) => mbar.classList.toggle('show', !e.isIntersecting), { threshold: 0 }).observe(hero);
  }
})();

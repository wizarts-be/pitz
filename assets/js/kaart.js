/* PITZ - ijskarkaart.
   1. Meteen zichtbaar: een Google Maps-kaart van Stekene en omgeving (in de HTML).
   2. Daarachter laadt het bestaande live kaartscript van pitz-ijs.be (map-pitz-ijs.vercel.app),
      dat zichzelf opstart op <div id="map">. Zodra die kaart echt getekend is, vervangt ze de
      Google-kaart. Werking en data van de live kaart blijven identiek.
   De live API laat enkel https://pitz-ijs.be toe (CORS). Elders (lokaal, staging) blijft
   de Google-kaart staan met een labeltje.
   Lokaal testen via http://127.0.0.1, niet localhost (dan kiest het script zijn dev-API). */
(() => {
  const wrap = document.getElementById('kaart-live');
  const map = document.getElementById('map');
  const chip = document.getElementById('kaart-chip');
  if (!wrap || !map) return;

  // Buiten het seizoen (oktober t/m februari, zie PITZ.seizoen in site.js) een kaartje met alternatieven.
  const seizoen = document.getElementById('kaart-seizoen');
  if (seizoen && window.PITZ && !PITZ.seizoen) seizoen.hidden = false;
  // Op touch: kaart pas bewegen na een tik, anders blijft je duim erin hangen tijdens het scrollen.
  if (matchMedia('(pointer: coarse)').matches) {
    const lock = document.createElement('button');
    lock.type = 'button';
    lock.className = 'kaart-lock';
    lock.innerHTML = '<span>Tik om de kaart te bewegen</span>';
    const zet = () => { if (!lock.isConnected) wrap.insertBefore(lock, wrap.querySelector('.kaart-seizoen')); };
    lock.addEventListener('click', () => lock.remove());
    zet();
    // weer vergrendelen zodra de kaart uit beeld is
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { if (!e.isIntersecting) zet(); }).observe(wrap);
    }
  }
  const BASE = 'https://map-pitz-ijs.vercel.app/';
  let loaded = false;

  const fallback = () => {
    if (wrap.classList.contains('live')) return;
    map.remove();             // Google-kaart blijft staan
    if (chip) chip.hidden = false;
  };

  const load = () => {
    if (loaded) return;
    loaded = true;
    // Hun CSS vooraan in <head>, zodat onze eigen stijl voorrang houdt.
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = BASE + 'style.css';
    document.head.insertBefore(css, document.head.firstChild);

    const js = document.createElement('script');
    js.type = 'module';
    js.src = BASE + 'index.js';
    js.onerror = fallback;
    document.body.appendChild(js);

    // wachten tot de live kaart een canvas tekent, anders na 10 s terugvallen
    const t0 = performance.now();
    const check = () => {
      if (map.querySelector('canvas')) { wrap.classList.add('live'); return; }
      if (performance.now() - t0 > 10000) return fallback();
      setTimeout(check, 400);
    };
    check();
  };

  if (!PITZ.canObserve) return load();
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { load(); io.disconnect(); }
  }, { rootMargin: '1000px 0px' });
  io.observe(wrap);
  if (location.hash === '#ijskar') load();
})();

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

  // Van oktober tot februari tonen we een kaartje met alternatieven. pitz-ijs.be noemt geen
  // vast seizoen ("bij mooi weer elke dag"); 1 maart - 30 september geldt enkel voor feesten.
  const SEIZOEN = { van: 2, tot: 8 }; // maanden, 0 = januari
  const maand = new Date().getMonth();
  const seizoen = document.getElementById('kaart-seizoen');
  if (seizoen && (maand < SEIZOEN.van || maand > SEIZOEN.tot)) seizoen.hidden = false;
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

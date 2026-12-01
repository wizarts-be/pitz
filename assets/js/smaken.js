/* PITZ - smaken-marquee.
   Loopt vanzelf via transform (vloeiend, ook op retina). Zelf bewegen kan ook:
   slepen of swipen (met naloop), horizontaal scrollen op trackpad, pijltjestoetsen.
   Verticaal scrollen van de pagina blijft gewoon werken (touch-action: pan-y).
   Bij "minder beweging" loopt hij niet vanzelf. */
(() => {
  // pad naar de bolletjes, relatief aan dit script (werkt ook vanuit /v2/)
  const IMG = new URL('../img/smaken/', document.currentScript.src).href;
  const box = document.getElementById('marquee');
  const track = document.getElementById('smaaklijst');
  if (!box || !track) return;

  // [bestand, naam, soort] - gelijk aan de webshop (20 roomijs + 3 sorbet)
  const SMAKEN = [
    ['vanille', 'Vanille', 'roomijs'],
    ['vanille-natuur', 'Vanille natuur', 'roomijs'],
    ['vanille-vegan', 'Vanille vegan', 'roomijs'],
    ['vanille-suikervrij', 'Vanille suikervrij', 'roomijs'],
    ['mokka', 'Mokka', 'roomijs'],
    ['chocolade', 'Chocolade', 'roomijs'],
    ['gianduja', 'Gianduja', 'roomijs'],
    ['stracciatella', 'Stracciatella', 'roomijs'],
    ['aardbei', 'Aardbei', 'roomijs'],
    ['bosvruchten', 'Bosvruchten', 'roomijs'],
    ['framboos', 'Framboos', 'roomijs'],
    ['banaan', 'Banaan', 'roomijs'],
    ['mango', 'Mango', 'roomijs'],
    ['groene-appel', 'Groene appel', 'roomijs'],
    ['citroen', 'Citroen', 'roomijs'],
    ['smurf', 'Smurf', 'roomijs'],
    ['pistache', 'Pistache', 'roomijs'],
    ['kokos', 'Kokos', 'roomijs'],
    ['speculoos', 'Speculoos', 'roomijs'],
    ['tiramisu', 'Tiramisu', 'roomijs'],
    ['citroen-sorbet', 'Citroen', 'sorbet'],
    ['framboos-sorbet', 'Framboos', 'sorbet'],
    ['passievrucht-sorbet', 'Passievrucht', 'sorbet']
  ];

  const item = ([f, n, k], clone) =>
    `<li class="scoop"${clone ? ' aria-hidden="true"' : ''}>
      <div class="ball"><span class="shade"></span><img src="${IMG}${f}.webp" alt="" width="440" height="440" loading="${clone ? 'lazy' : 'eager'}" decoding="async" draggable="false"></div>
      <div><div class="name">${n}</div><div class="kind">${k}</div></div>
    </li>`;

  // drie sets: genoeg om naadloos rond te lopen in beide richtingen
  track.innerHTML = [0, 1, 2].map((i) => SMAKEN.map((s) => item(s, i > 0)).join('')).join('');

  const SPEED = PITZ.reduce ? 0 : 34;  // px per seconde
  const RESUME = 2200;                  // ms na laatste interactie
  let x = 0, v = 0, loopW = 0, last = 0, holdUntil = 0, hover = false, visible = true;

  const measure = () => {
    const a = track.children[0], b = track.children[SMAKEN.length];
    loopW = b.offsetLeft - a.offsetLeft;
  };
  const render = () => {
    if (loopW) { x = ((x % loopW) + loopW) % loopW; }      // altijd binnen één set
    track.style.transform = `translate3d(${-(x + loopW)}px,0,0)`; // start bij de middelste set
  };
  const hold = () => { holdUntil = performance.now() + RESUME; };

  const tick = (now) => {
    const dt = last ? Math.min(now - last, 64) / 1000 : 0;
    last = now;
    if (visible && !document.hidden) {
      if (Math.abs(v) > 5) { x += v * dt; v *= Math.pow(0.04, dt); }   // naloop na slepen
      else if (!dragging && !hover && now > holdUntil) x += SPEED * dt;
      render();
    }
    requestAnimationFrame(tick);
  };

  // hover pauzeert (muis), aanraken/slepen pauzeert even
  box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
  box.addEventListener('pointerleave', () => { hover = false; });

  // slepen / swipen
  let dragging = false, startX = 0, startPos = 0, lastX = 0, lastT = 0;
  box.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true; v = 0;
    startX = lastX = e.clientX; startPos = x; lastT = performance.now();
    box.setPointerCapture(e.pointerId);
  });
  box.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    if (Math.abs(e.clientX - startX) > 4) box.classList.add('dragging');
    const now = performance.now();
    x = startPos - (e.clientX - startX);
    const dtm = Math.max(now - lastT, 1);
    v = -(e.clientX - lastX) / dtm * 1000 * 0.8;
    lastX = e.clientX; lastT = now;
    render();
  });
  const end = () => {
    if (!dragging) return;
    dragging = false; box.classList.remove('dragging'); hold();
    if (performance.now() - lastT > 80) v = 0;
  };
  box.addEventListener('pointerup', end);
  box.addEventListener('pointercancel', end);

  // trackpad: enkel horizontale beweging pakken we, verticaal scrolt de pagina
  box.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); v = 0; x += e.deltaX; hold(); render();
  }, { passive: false });

  // toetsenbord
  box.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 240, ArrowLeft: -240 }[e.key];
    if (!step) return;
    e.preventDefault(); hold(); v = step * 4;
  });

  if (PITZ.canObserve) new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; }).observe(box);

  const start = () => { measure(); render(); requestAnimationFrame(tick); };
  window.addEventListener('resize', () => { measure(); render(); });
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();

/* PITZ — ijskar-routes: kaart, gemeentelijsten en zoeken.
   Let op: de bewegende ijskarren zijn een VOORBEELD, geen live posities. */
(() => {
  const be = document.getElementById('be'), nl = document.getElementById('nl');
  const svg = document.getElementById('kaart');
  if (!be || !nl || !svg) return;

  const ROOD = '#C8221F', CREME = '#F6F1EA', WEG = '#EADFD0';

  // [naam, land, lat, lon, labelpositie l/r/b]
  const T = [
    ['Belsele','be',51.149,4.095,'r'],['De Klinge','be',51.268,4.104,'b'],['Eksaarde','be',51.153,3.965,'r'],
    ['Kemzeke','be',51.207,4.069,'r'],['Kieldrecht','be',51.290,4.180,'l'],['Klein-Sinaai','be',51.196,3.948,'r'],
    ['Meerdonk','be',51.265,4.140,'r'],['Moerbeke-Waas','be',51.172,3.931,'r'],['Puivelde','be',51.165,4.060,'r'],
    ['Sinaai','be',51.158,4.044,'l'],['Sint-Gillis-Waas','be',51.220,4.124,'r'],['Sint-Pauwels','be',51.193,4.098,'r'],
    ['Stekene','be',51.209,4.036,'l'],['Verrebroek','be',51.250,4.185,'l'],
    ['Clinge','nl',51.272,4.087,'l'],['Heikant','nl',51.262,3.985,'l'],['Hengstdijk','nl',51.343,3.990,'r'],
    ['Hulst','nl',51.280,4.053,'l'],['Kapellebrug','nl',51.262,4.062,'b'],['Kloosterzande','nl',51.371,4.016,'r'],
    ['Koewacht','nl',51.229,3.973,'r'],['Nieuw-Namen','nl',51.329,4.124,'r'],['Sint-Jan-Steen','nl',51.270,4.035,'l'],
    ['Ter Hole','nl',51.305,4.007,'r'],['Vogelwaarde','nl',51.315,3.932,'r']
  ];
  const LOOPS = [
    ['Stekene','Kemzeke','Sint-Gillis-Waas','Meerdonk','Kieldrecht','Verrebroek','Sint-Gillis-Waas','Stekene'],
    ['Stekene','Sint-Pauwels','Belsele','Puivelde','Sinaai','Stekene'],
    ['Stekene','Klein-Sinaai','Moerbeke-Waas','Eksaarde','Sinaai','Stekene'],
    ['Stekene','De Klinge','Clinge','Hulst','Sint-Jan-Steen','Stekene'],
    ['Stekene','Koewacht','Heikant','Vogelwaarde','Ter Hole','Hengstdijk','Kloosterzande','Hulst','Stekene'],
    ['Stekene','Kapellebrug','Nieuw-Namen','Meerdonk','De Klinge','Stekene']
  ];

  // lat/lon naar kaartcoördinaten (viewBox 680×900)
  const X = (lon) => (lon - 3.905) * 2128 + 30, Y = (lat) => (51.385 - lat) * 3400 + 30;
  const P = {};
  T.forEach((t) => { P[t[0]] = [X(t[3]), Y(t[2])]; });

  const ijsje = (x, y) =>
    `<g transform="translate(${x - 14},${y - 34}) scale(.28)"><path d="M25 54 L50 132 L75 54" fill="none" stroke="${ROOD}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="50" cy="38" r="30" fill="${ROOD}"/></g>`;

  const roads = LOOPS.map((l) =>
    `<polyline points="${l.map((n) => P[n].join(',')).join(' ')}" fill="none" stroke="${WEG}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`
  ).join('');

  const towns = T.map(([naam, land, , , pos]) => {
    const [x, y] = P[naam], base = naam === 'Stekene';
    const lx = pos === 'l' ? x - 13 : pos === 'b' ? x : x + 13;
    const ly = pos === 'b' ? y + 26 : y + 5;
    const anchor = pos === 'l' ? 'end' : pos === 'b' ? 'middle' : 'start';
    const dot = base
      ? ijsje(x, y)
      : land === 'be'
        ? `<circle cx="${x}" cy="${y}" r="7" fill="${ROOD}"/>`
        : `<circle cx="${x}" cy="${y}" r="6" fill="${CREME}" stroke="${ROOD}" stroke-width="3"/>`;
    return `<g class="t" data-n="${naam}">${dot}<text x="${lx}" y="${ly}" text-anchor="${anchor}"${base ? ' style="font-weight:800;font-size:18px"' : ''}>${naam}</text></g>`;
  }).join('');

  const vans = LOOPS.map((_, i) =>
    `<g class="v" id="van${i}"><circle r="15" fill="${ROOD}" opacity=".18"/><circle r="8" fill="${ROOD}"/><circle r="3" fill="${CREME}"/></g>`
  ).join('');

  svg.innerHTML = roads + towns + vans;

  // ijskarren rijden hun lus (voorbeeld)
  const paths = LOOPS.map((l) => {
    const pts = l.map((n) => P[n]); let len = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      seg.push([pts[i - 1], pts[i], len, d]); len += d;
    }
    return { seg, len };
  });
  const vanEls = LOOPS.map((_, i) => document.getElementById('van' + i));
  const place = (t) => {
    paths.forEach((p, i) => {
      const s = (t * 26 + i * 173) % p.len;
      const g = p.seg.find((q) => s >= q[2] && s <= q[2] + q[3]) || p.seg[0];
      const f = g[3] ? (s - g[2]) / g[3] : 0;
      const x = g[0][0] + (g[1][0] - g[0][0]) * f, y = g[0][1] + (g[1][1] - g[0][1]) * f;
      vanEls[i].setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    });
  };
  if (PITZ.reduce) place(40);
  else {
    const t0 = performance.now();
    const tick = (now) => { place((now - t0) / 1000 + 40); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  // gemeentelijsten
  const li = (n) => { const el = document.createElement('li'); el.textContent = n; el.dataset.n = n; return el; };
  T.filter((t) => t[1] === 'be').forEach((t) => be.appendChild(li(t[0])));
  T.filter((t) => t[1] === 'nl').forEach((t) => nl.appendChild(li(t[0])));

  // zoeken
  const input = document.getElementById('zoek'), out = document.getElementById('zoek-uit');
  const box = svg.parentElement;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
  const run = () => {
    const q = norm(input.value);
    const all = [...be.children, ...nl.children, ...svg.querySelectorAll('.t')];
    [be, nl, box].forEach((el) => el.classList.toggle('filtering', q.length > 0));
    if (!q) { all.forEach((el) => el.classList.remove('hit')); out.textContent = ''; return; }
    let hits = 0;
    all.forEach((el) => {
      const h = norm(el.dataset.n).includes(q);
      el.classList.toggle('hit', h);
      if (h && el.tagName === 'LI') hits++;
    });
    out.textContent = hits ? 'Ja, daar rijden we.' : 'Niet op onze vaste route. Bel ons, misschien kan het toch.';
  };
  input.addEventListener('input', run);
  const pick = (n) => { input.value = n; run(); };
  svg.addEventListener('click', (e) => { const g = e.target.closest('.t'); if (g) pick(g.dataset.n); });
  [be, nl].forEach((ul) => ul.addEventListener('click', (e) => { const l = e.target.closest('li'); if (l) pick(l.dataset.n); }));
})();

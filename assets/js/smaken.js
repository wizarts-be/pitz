/* PITZ — smakenraster: bolletjes vallen één voor één op hun plaats. */
(() => {
  const grid = document.getElementById('smaakgrid');
  if (!grid) return;

  // [bestand, naam, soort]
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
  const BESTEL = 'https://pitz-ijs.be/categorie/dozen-schepijs/';

  grid.innerHTML = SMAKEN.map(([f, n, k]) =>
    `<a class="scoop" href="${BESTEL}">
      <div class="ball"><span class="shade"></span><img src="assets/img/smaken/${f}.png" alt="" loading="lazy"></div>
      <div><div class="name">${n}</div><div class="kind">${k}</div></div>
      <span class="go">Bestel een pot</span>
    </a>`
  ).join('');

  const items = Array.from(grid.querySelectorAll('.scoop'));
  if (PITZ.reduce || !PITZ.canObserve) { items.forEach((el) => el.classList.add('in')); return; }

  const queue = [];
  let timer = null;
  const flush = () => {
    const el = queue.shift();
    if (el) el.classList.add('in');
    timer = queue.length ? setTimeout(flush, 140) : null;
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { queue.push(e.target); io.unobserve(e.target); } });
    if (!timer) flush();
  }, { threshold: 0.35 });
  items.forEach((el) => io.observe(el));
})();

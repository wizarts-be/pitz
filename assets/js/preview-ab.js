/* PITZ - PREVIEW: schakelaar tussen versie A (nieuw logo), B (oud logo), C (zwart) en D (chic).
   Enkel voor de keuze van de klant. Bij livegang: dit script + preview-ab.css
   uit index.html halen (en de mappen v2/ en v3/ verwijderen of de gekozen versie behouden). */
(() => {
  const m = location.pathname.match(/\/(v[234])\/?(index\.html)?$/);
  const nu = m ? m[1] : '';
  const root = new URL(nu ? '../' : './', location.href).href;
  const KEY = 'pitz-ab-scroll';

  // zelfde plek op de pagina houden bij het wisselen
  const saved = sessionStorage.getItem(KEY);
  if (saved) {
    sessionStorage.removeItem(KEY);
    addEventListener('load', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      scrollTo({ top: parseFloat(saved) * max, behavior: 'instant' });
    });
  }

  const VERSIES = [['', 'A', 'nieuw logo'], ['v2', 'B', 'oud logo'], ['v3', 'C', 'zwart'], ['v4', 'D', 'chic']]
    .map(([map, letter, naam]) => `<a href="${root}${map && map + '/'}" title="Versie ${letter}: ${naam}" ${map === nu ? 'aria-current="page"' : ''}>${letter}<small>${naam}</small></a>`)
    .join('');

  const el = document.createElement('nav');
  el.className = 'ab';
  el.setAttribute('aria-label', 'Kies een versie');
  el.innerHTML = `
    <span class="ab-t">Versie</span>${VERSIES}`;
  el.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || a.hasAttribute('aria-current')) { if (a) e.preventDefault(); return; }
    const max = document.documentElement.scrollHeight - innerHeight;
    sessionStorage.setItem(KEY, max > 0 ? scrollY / max : 0);
  });
  document.body.append(el);
})();

/* PITZ - PREVIEW: schakelaar tussen versie A (nieuw logo) en B (oud logo).
   Enkel voor de keuze van de klant. Bij livegang: dit script + preview-ab.css
   uit index.html halen (en de map v2/ verwijderen of de gekozen versie behouden). */
(() => {
  const isB = /\/v2\/?(index\.html)?$/.test(location.pathname);
  const root = new URL(isB ? '../' : './', location.href).href;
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

  const el = document.createElement('nav');
  el.className = 'ab';
  el.setAttribute('aria-label', 'Kies een versie');
  el.innerHTML = `
    <span class="ab-t">Versie</span>
    <a href="${root}" title="Versie A: nieuw logo" ${isB ? '' : 'aria-current="page"'}>A<small>nieuw logo</small></a>
    <a href="${root}v2/" title="Versie B: oud logo" ${isB ? 'aria-current="page"' : ''}>B<small>oud logo</small></a>`;
  el.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || a.hasAttribute('aria-current')) { if (a) e.preventDefault(); return; }
    const max = document.documentElement.scrollHeight - innerHeight;
    sessionStorage.setItem(KEY, max > 0 ? scrollY / max : 0);
  });
  document.body.append(el);
})();

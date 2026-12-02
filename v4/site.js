window.PITZ = { reduce: matchMedia('(prefers-reduced-motion: reduce)').matches, canObserve: 'IntersectionObserver' in window };
{
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canIO = 'IntersectionObserver' in window;

  // zachte verschijning bij scrollen
  const reveal = (els) => {
    if (reduce || !canIO) { els.forEach((el) => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  };
  reveal(document.querySelectorAll('.rise'));

  // navigatie: vaste balk en menu
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  const mb = document.querySelector('.menu-b'), menu = document.getElementById('menu');
  const setMenu = (open) => { menu.hidden = !open; mb.setAttribute('aria-expanded', String(open)); mb.textContent = open ? 'Sluit' : 'Menu'; document.body.style.overflow = open ? 'hidden' : ''; };
  mb.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  // opening: waaier van foto's
  const flow = document.getElementById('flow');
  if (flow) {
    const cards = [...flow.querySelectorAll('.card')];
    const n = cards.length;
    let active = 3, timer = null, paused = false;
    const layout = () => {
      const w = cards[0].offsetWidth, narrow = window.innerWidth < 720;
      cards.forEach((c, i) => {
        let k = i - active; if (k > n / 2) k -= n; if (k < -n / 2) k += n;
        const a = Math.abs(k), s = Math.sign(k);
        const x = a === 0 ? 0 : s * (w * (narrow ? .62 : .74) + (a - 1) * w * (narrow ? .42 : .6));
        const sc = a === 0 ? 1 : a === 1 ? .84 : .7;
        const ry = a === 0 ? 0 : s * (a === 1 ? 22 : 32);
        c.style.transform = 'translate(-50%,-50%) translateX(' + x.toFixed(1) + 'px) rotateY(' + ry + 'deg) scale(' + sc + ')';
        c.style.zIndex = 10 - a;
        c.style.opacity = a > 2 ? 0 : 1;
        c.style.pointerEvents = a > 2 ? 'none' : 'auto';
        c.classList.toggle('side', a > 0);
        c.setAttribute('aria-hidden', a === 0 ? 'false' : 'true');
      });
    };
    const go = (to) => { active = (to + n) % n; layout(); };
    cards.forEach((c, i) => c.addEventListener('click', () => { go(i); restart(); }));
    flow.querySelectorAll('.arrow').forEach((b) => b.addEventListener('click', () => { go(active + Number(b.dataset.dir)); restart(); }));
    flow.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { go(active - 1); restart(); } if (e.key === 'ArrowRight') { go(active + 1); restart(); } });
    const restart = () => { clearInterval(timer); if (!reduce && !paused) timer = setInterval(() => go(active + 1), 4200); };
    flow.addEventListener('mouseenter', () => { paused = true; clearInterval(timer); });
    flow.addEventListener('mouseleave', () => { paused = false; restart(); });
    flow.addEventListener('focusin', () => { paused = true; clearInterval(timer); });
    flow.addEventListener('focusout', () => { paused = false; restart(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearInterval(timer); else restart(); });
    layout(); restart();
    window.addEventListener('resize', layout);

    // zwevende bolletjes rond de waaier
    const drijf = [...document.querySelectorAll('#drijf img')];
    let mx = .5, my = .5, tmx = .5, tmy = .5;
    window.addEventListener('mousemove', (e) => { tmx = e.clientX / innerWidth; tmy = e.clientY / innerHeight; });
    const float = (t) => {
      mx += (tmx - mx) * .05; my += (tmy - my) * .05;
      const sy = Math.min(window.scrollY, innerHeight);
      drijf.forEach((el, i) => {
        const d = Number(el.dataset.d);
        const bob = Math.sin(t * .0008 + i * 2.1) * 10 * d;
        const dx = (mx - .5) * -50 * d;
        const dy = (my - .5) * -30 * d + bob - sy * .18 * d;
        const r = Math.sin(t * .0005 + i) * 6;
        el.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + r.toFixed(2) + 'deg)';
      });
      requestAnimationFrame(float);
    };
    if (!reduce) requestAnimationFrame(float);
  }

  // smaken: lijst met een zwevend bolletje
  const lijst = document.getElementById('lijst');
  if (lijst) {
    const S = [
      ['pistache', 'Pistache'], ['vanille', 'Vanille'], ['vanille-natuur', 'Vanille natuur'], ['vanille-vegan', 'Vanille vegan'],
      ['vanille-suikervrij', 'Vanille suikervrij'], ['mokka', 'Mokka'], ['chocolade', 'Chocolade'], ['gianduja', 'Gianduja'],
      ['stracciatella', 'Stracciatella'], ['aardbei', 'Aardbei'], ['bosvruchten', 'Bosvruchten'], ['framboos', 'Framboos'],
      ['banaan', 'Banaan'], ['mango', 'Mango'], ['groene-appel', 'Groene appel'], ['citroen', 'Citroen'],
      ['smurf', 'Smurf'], ['kokos', 'Kokos'], ['speculoos', 'Speculoos'], ['tiramisu', 'Tiramisu'],
      ['citroen-sorbet', 'Citroen'], ['framboos-sorbet', 'Framboos'], ['passievrucht-sorbet', 'Passievrucht']
    ];
    lijst.innerHTML = S.map(([f, nm]) => {
      const k = f.endsWith('sorbet') ? 'sorbet' : 'roomijs';
      return '<li data-k="' + k + '"><button type="button" data-f="' + f + '" data-n="' + nm + (k === 'sorbet' ? ' sorbet' : '') + '">' + nm + (k === 'sorbet' ? ' <small>sorbet</small>' : '') + '</button></li>';
    }).join('');
    // vooraf laden zodat wisselen meteen gaat
    S.forEach(([f]) => { const i = new Image(); i.src = '../assets/img/smaken/' + f + '.webp'; });
    const bol = document.getElementById('bol'), img = bol.querySelector('img'), naam = document.getElementById('bol-naam');
    const btns = [...lijst.querySelectorAll('button')];
    let cur = 'pistache';
    const show = (b, drop = true) => {
      btns.forEach((x) => x.setAttribute('aria-current', String(x === b)));
      if (b.dataset.f === cur && drop) return;
      cur = b.dataset.f;
      img.src = '../assets/img/smaken/' + cur + '.webp';
      naam.textContent = b.dataset.n.charAt(0).toUpperCase() + b.dataset.n.slice(1);
      if (!reduce && drop) { bol.classList.remove('drop'); void bol.offsetWidth; bol.classList.add('drop'); }
    };
    show(btns[0], false);
    const fine = window.matchMedia('(hover: hover)').matches;
    btns.forEach((b) => {
      b.addEventListener('click', () => show(b));
      b.addEventListener('focus', () => show(b));
      if (fine) b.addEventListener('mouseenter', () => show(b));
    });
    // eerste keer in beeld: het bolletje valt op zijn plaats
    if (canIO && !reduce) {
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { bol.classList.add('drop'); io.disconnect(); } }, { threshold: .4 });
      io.observe(bol);
    }
    const fb = document.querySelectorAll('.filters button');
    fb.forEach((b) => b.addEventListener('click', () => {
      fb.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.f;
      lijst.querySelectorAll('li').forEach((li) => { li.hidden = !(f === 'alle' || li.dataset.k === f); });
      const first = btns.find((x) => !x.parentElement.hidden);
      if (first) show(first);
    }));
  }

  // beeld in de band schuift trager mee, fotostrook glijdt opzij
  const band = document.querySelector('.band-img'), strip = document.getElementById('strip');
  if (!reduce) {
    const par = () => {
      if (band) {
        const r = band.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) band.style.transform = 'translateY(' + ((r.top / innerHeight) * -60).toFixed(1) + 'px)';
      }
      if (strip) {
        const r = strip.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
          const p = 1 - (r.bottom / (innerHeight + r.height));
          const max = Math.max(0, strip.scrollWidth - innerWidth);
          strip.style.transform = 'translateX(' + (-p * max).toFixed(1) + 'px)';
        }
      }
    };
    window.addEventListener('scroll', par, { passive: true }); par();
  } else if (strip) {
    strip.parentElement.style.overflowX = 'auto';
  }

  // vaste bestelknop zodra de opening uit beeld is
  const sticky = document.getElementById('sticky'), hero = document.getElementById('top');
  if (sticky && hero && canIO) {
    new IntersectionObserver(([e]) => sticky.classList.toggle('show', !e.isIntersecting), { threshold: 0.02 }).observe(hero);
  }
}

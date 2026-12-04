// Fábinho Amaral · interações leves: só transform/opacity, um laço por quadro, nada roda fora da tela.
document.documentElement.classList.remove('no-js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cabeçalho: fundo ao rolar, some ao descer, volta ao subir
const topEl = $('.top');
let lastY = scrollY, ticking = false;
addEventListener('scroll', () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const y = scrollY;
    topEl.classList.toggle('solid', y > 40);
    if (y > innerHeight * .6 && y > lastY + 4) topEl.classList.add('hide');
    else if (y < lastY - 4 || y < innerHeight * .6) topEl.classList.remove('hide');
    lastY = y; ticking = false;
  });
}, { passive: true });

// Menu
const nav = $('#nav'), mb = $('.menu-btn');
const setNav = open => { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
mb?.addEventListener('click', () => setNav(true));
$('#nav .close')?.addEventListener('click', () => setNav(false));
$$('#nav a').forEach(a => a.addEventListener('click', () => setNav(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });

// Aparecer ao entrar na tela
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.rv').forEach(el => io.observe(el));

// Vídeos: carregam e tocam só quando aparecem, pausam fora da tela
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) {
    if (!v.src && v.dataset.src) v.src = v.dataset.src;
    if (!reduce) v.play().catch(() => {});
  } else v.pause();
}), { rootMargin: '200px 0px' });
$$('video[data-src]').forEach(v => vio.observe(v));

// Barra de contato some quando o contato final está na tela
const dock = $('.dock'), hideBy = $$('.hero, #contato'), seen = new Set();
if (dock && hideBy.length) {
  const dio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); dock.classList.toggle('off', seen.size > 0); }, { threshold: .25 });
  hideBy.forEach(el => dio.observe(el));
}

// Carrossel de artes: destaca o card do centro
const arts = $('.arts');
if (arts) {
  const aio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('act', e.intersectionRatio > .6)), { root: arts, threshold: [0, .6, 1] });
  $$('figure', arts).forEach(f => aio.observe(f));
}

// Motion original da SUMMIT: carrega só ao tocar em "assistir"
const mv = $('#mv');
if (mv) {
  const box = $('.box', mv);
  let fr = null, st = { l: 72, t: 161, w: 1456, h: 819 };
  const fit = () => {
    if (!fr) return;
    try { const s = fr.contentDocument?.querySelector('.stage'); if (s) { const r = s.getBoundingClientRect(); if (r.width > 100) st = { l: r.left, t: r.top, w: r.width, h: r.height }; } } catch (_) {}
    const w = box.clientWidth, h = box.clientHeight, k = Math.min(w / st.w, h / st.h);
    fr.style.transform = `translate(${-st.l * k + (w - st.w * k) / 2}px,${-st.t * k + (h - st.h * k) / 2}px) scale(${k})`;
  };
  const open = () => {
    mv.classList.add('open'); document.body.style.overflow = 'hidden';
    if (!fr) { fr = document.createElement('iframe'); fr.title = 'Motion da marca SUMMIT Conference 2027'; fr.src = mv.dataset.src; box.appendChild(fr); fr.addEventListener('load', () => { let n = 0; const iv = setInterval(() => { fit(); if (++n > 16) clearInterval(iv); }, 250); }); }
    fit(); $('.x', mv).focus();
  };
  const close = () => { mv.classList.remove('open'); document.body.style.overflow = ''; };
  $$('[data-motion]').forEach(b => b.addEventListener('click', open));
  $('.x', mv).addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('resize', fit);
}

// Ampliar imagens da galeria
const lb = $('#lb');
if (lb) {
  const li = $('img', lb);
  $$('.gal figure').forEach(f => f.addEventListener('click', () => { const i = $('img', f); li.src = i.currentSrc || i.src; li.alt = i.alt; lb.showModal(); }));
  lb.addEventListener('click', () => lb.close());
}

// Scroll reveals, 3D cards that flatten as you scroll, progress bar.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); }
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    els.forEach(e => io.observe(e));
  }
  const bar = document.querySelector('.progress');
  const deck = document.querySelector('.deck');
  const tilts = [...document.querySelectorAll('.tilt')];
  let on = false;
  const tick = () => {
    on = false;
    const h = document.documentElement;
    if (bar) bar.style.setProperty('--p', (h.scrollTop / Math.max(1, h.scrollHeight - innerHeight)).toFixed(4));
    if (reduce) return;
    if (deck) { const r = deck.getBoundingClientRect(); const t = Math.min(1, Math.max(0, r.top / (innerHeight * 0.7))); deck.querySelectorAll('.card3d').forEach(c => c.style.setProperty('--t', t.toFixed(3))); }
    tilts.forEach(el => { const r = el.getBoundingClientRect(); el.querySelector('img').style.setProperty('--t', Math.min(1, Math.max(0, (r.top - innerHeight * .2) / (innerHeight * .8))).toFixed(3)); });
  };
  addEventListener('scroll', () => { if (!on) { on = true; requestAnimationFrame(tick); } }, { passive: true });
  addEventListener('resize', tick); tick();
})();
// Section indicator ("01 / 06")
(() => {
  const ov = document.querySelector('.overview'); if (!ov) return;
  const secs = [...document.querySelectorAll('[data-ov]')];
  ov.lastChild.textContent = ' / ' + String(secs.length).padStart(2, '0');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = secs.indexOf(e.target); ov.querySelector('.ov-n').textContent = String(i + 1).padStart(2, '0'); ov.querySelector('.ov-name').textContent = e.target.dataset.ov; } }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => io.observe(s));
})();
// Shelf arrows
document.querySelectorAll('.shelf').forEach(sh => {
  const t = sh.querySelector('.track'), b = sh.querySelectorAll('.sh-nav button');
  if (!t || b.length < 2) return;
  const step = () => Math.max(300, t.clientWidth * 0.8);
  b[0].addEventListener('click', () => t.scrollBy({ left: -step(), behavior: 'smooth' }));
  b[1].addEventListener('click', () => t.scrollBy({ left: step(), behavior: 'smooth' }));
});
// Theme toggle: auto (follow system) → light → dark
(() => {
  const b = document.querySelector('.theme-btn'); if (!b) return;
  const order = ['auto', 'light', 'dark'];
  const cur = () => document.documentElement.dataset.theme || 'auto';
  const show = () => { b.title = 'Theme: ' + cur(); b.setAttribute('aria-label', 'Colour theme: ' + cur() + '. Click to change'); };
  b.addEventListener('click', () => {
    const next = order[(order.indexOf(cur()) + 1) % 3];
    if (next === 'auto') { delete document.documentElement.dataset.theme; try { localStorage.removeItem('theme'); } catch (e) {} }
    else { document.documentElement.dataset.theme = next; try { localStorage.setItem('theme', next); } catch (e) {} }
    show();
  });
  show();
})();

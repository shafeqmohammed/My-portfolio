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

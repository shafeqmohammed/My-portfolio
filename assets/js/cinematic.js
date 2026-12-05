// Cinematic layer: scroll reveals, 3D frame flattening, scroll progress bar.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.createElement('div'); bar.className = 'sbar'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  const targets = document.querySelectorAll('main section, body>div>section, .proj, .row, .dg, .kpis, .shots figure, .theme');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    targets.forEach((t, i) => { if (t.getBoundingClientRect().top > innerHeight * 0.9) { t.classList.add('rv'); io.observe(t); } });
  }
  const frames = [...document.querySelectorAll('.stage .frame, .cshot .frame')];
  let ticking = false;
  const update = () => {
    ticking = false;
    const h = document.documentElement; bar.style.setProperty('--p', (h.scrollTop / Math.max(1, h.scrollHeight - innerHeight)).toFixed(4));
    if (reduce) return;
    for (const f of frames) { const r = f.getBoundingClientRect(); const t = Math.min(1, Math.max(0, (r.top - innerHeight * 0.25) / (innerHeight * 0.75))); f.style.setProperty('--t', t.toFixed(3)); }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
})();

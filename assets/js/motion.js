// Motion for the light home page: headline intro, scroll-driven 3D hero screens,
// staggered reveals, and cursor-following 3D tilt on cards. Respects reduced motion.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  if (reduce) return;
  root.classList.add('motion');

  // 1. Headline: split into words and fade them up one by one
  const h = document.querySelector('.h-title');
  if (h) {
    let i = 0;
    h.innerHTML = h.innerHTML.split(/(<br>)/).map(part => part === '<br>' ? part :
      part.split(' ').filter(Boolean).map(w => `<span class="w" style="--i:${i++}"><span>${w}</span></span>`).join(' ')).join('');
    requestAnimationFrame(() => h.classList.add('on'));
  }

  // 2. Staggered reveal for cards, tiles and headings
  const groups = ['.h-eyebrow,.h-sub,.h-links', '.cats a', '.sh-head', '.track > *', '.tiles > *', '.app-grid > *', '.s-cta'];
  const items = [];
  groups.forEach(sel => document.querySelectorAll(sel).forEach((el, n) => { el.classList.add('rv'); el.style.setProperty('--d', (n % 6) * 70 + 'ms'); items.push(el); }));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach(el => io.observe(el));

  // 3. Hero screens: tilted back in 3D, flatten and spread as you scroll
  const vis = document.querySelector('.h-visual');
  const onScroll = () => {
    if (vis) { const r = vis.getBoundingClientRect(); const t = Math.min(1, Math.max(0, (r.top - innerHeight * 0.15) / (innerHeight * 0.65))); vis.style.setProperty('--t', t.toFixed(3)); }
  };
  addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true }); onScroll();

  // 4. Cursor-following 3D tilt with a soft light sheen
  if (matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.pcard,.hcard,.wcard,.tile2,.ncard').forEach(el => {
      el.classList.add('tilt3d');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
        el.style.setProperty('--mx', ((x + .5) * 100).toFixed(1) + '%'); el.style.setProperty('--my', ((y + .5) * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }
})();

// Inner pages: theme toggle (auto → light → dark) and gentle scroll reveals.
(() => {
  const b = document.querySelector('.theme-btn');
  if (b) {
    const order = ['auto', 'light', 'dark'], cur = () => document.documentElement.dataset.theme || 'auto';
    const show = () => { b.title = 'Theme: ' + cur(); b.setAttribute('aria-label', 'Colour theme: ' + cur() + '. Click to change'); };
    b.addEventListener('click', () => { const n = order[(order.indexOf(cur()) + 1) % 3];
      if (n === 'auto') { delete document.documentElement.dataset.theme; try { localStorage.removeItem('theme'); } catch (e) {} }
      else { document.documentElement.dataset.theme = n; try { localStorage.setItem('theme', n); } catch (e) {} } show(); });
    show();
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const els = [...document.querySelectorAll('section, figure, article')].filter(e => e.getBoundingClientRect().top > innerHeight * .9);
  els.forEach((e, i) => { e.classList.add('rv'); e.style.setProperty('--d', (i % 3) * 60 + 'ms'); });
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -6% 0px' });
  els.forEach(e => io.observe(e));
})();

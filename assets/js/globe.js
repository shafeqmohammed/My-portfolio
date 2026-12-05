// Dotted globe on canvas, centred on Dubai, with arcs out to other time zones. Decorative.
(() => {
  const cv = document.querySelector('canvas.globe');
  const clocks = document.querySelectorAll('.clock');
  const tick = () => { const t = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit' }); clocks.forEach(c => c.textContent = t); };
  tick(); setInterval(tick, 15000);
  if (!cv) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = cv.getContext('2d');
  const D = Math.PI / 180;
  // Fibonacci sphere points
  const N = 1400, pts = [];
  for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963; pts.push([Math.cos(th) * r, y, Math.sin(th) * r]); }
  const ll = (lat, lon) => [Math.cos(lat * D) * Math.cos(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.sin(lon * D)];
  const home = [25.2, 55.3];
  const dest = [[40.4, 49.9], [51.5, -0.1], [12.97, 77.6], [1.35, 103.8], [37.8, -122.4], [-33.9, 151.2], [48.9, 2.35], [35.7, 139.7]];
  const slerp = (a, b, t) => { const d = Math.acos(Math.max(-1, Math.min(1, a[0]*b[0]+a[1]*b[1]+a[2]*b[2]))); if (d < 1e-6) return a; const s1 = Math.sin((1-t)*d)/Math.sin(d), s2 = Math.sin(t*d)/Math.sin(d); return [a[0]*s1+b[0]*s2, a[1]*s1+b[1]*s2, a[2]*s1+b[2]*s2]; };
  const H = ll(...home);
  const arcs = dest.map(p => { const B = ll(...p); return Array.from({ length: 48 }, (_, i) => { const t = i / 47, v = slerp(H, B, t), k = 1 + Math.sin(Math.PI * t) * 0.14; return [v[0]*k, v[1]*k, v[2]*k]; }); });
  const base = Math.PI / 2 - home[1] * D - 0.25; let rot = base, W, R, dpr;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); const w = cv.clientWidth; cv.width = cv.height = w * dpr; W = w * dpr; R = W * 0.4; };
  const tilt = 16 * D, ct = Math.cos(tilt), st = Math.sin(tilt);
  const proj = (p) => { const c = Math.cos(rot), s = Math.sin(rot); let x = p[0]*c - p[2]*s, z = p[0]*s + p[2]*c, y = p[1]; const y2 = y*ct - z*st, z2 = y*st + z*ct; return [W/2 + x*R, W/2 - y2*R, z2]; };
  let t0 = null;
  const draw = (now) => {
    if (t0 === null) t0 = now;
    ctx.clearRect(0, 0, W, W);
    const g = ctx.createRadialGradient(W/2, W/2, R*0.8, W/2, W/2, W*0.5); g.addColorStop(0, 'rgba(90,140,255,.20)'); g.addColorStop(1, 'rgba(90,140,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, W);
    ctx.beginPath(); ctx.arc(W/2, W/2, R, 0, 7); ctx.fillStyle = 'rgba(6,12,24,.9)'; ctx.fill();
    ctx.strokeStyle = 'rgba(140,175,255,.25)'; ctx.lineWidth = dpr; ctx.stroke();
    ctx.lineWidth = dpr * 0.8;
    for (let lat = -60; lat <= 60; lat += 30) { ctx.beginPath(); let on = false; for (let lo = 0; lo <= 360; lo += 4) { const [x, y, z] = proj(ll(lat, lo)); if (z < 0) { on = false; continue; } on ? ctx.lineTo(x, y) : ctx.moveTo(x, y); on = true; } ctx.strokeStyle = 'rgba(140,175,255,.10)'; ctx.stroke(); }
    for (let lo = 0; lo < 360; lo += 30) { ctx.beginPath(); let on = false; for (let lat = -90; lat <= 90; lat += 4) { const [x, y, z] = proj(ll(lat, lo)); if (z < 0) { on = false; continue; } on ? ctx.lineTo(x, y) : ctx.moveTo(x, y); on = true; } ctx.strokeStyle = 'rgba(140,175,255,.10)'; ctx.stroke(); }
    for (const p of pts) { const [x, y, z] = proj(p); if (z < 0) continue; ctx.fillStyle = `rgba(180,205,255,${0.18 + z * 0.75})`; ctx.fillRect(x, y, 1.9 * dpr, 1.9 * dpr); }
    const ph = ((now - t0) / 2600) % 1;
    arcs.forEach((a, i) => {
      ctx.beginPath(); let started = false;
      a.forEach(p => { const [x, y, z] = proj(p); if (z < -0.15) { started = false; return; } started ? ctx.lineTo(x, y) : ctx.moveTo(x, y); started = true; });
      ctx.strokeStyle = 'rgba(217,195,160,.45)'; ctx.lineWidth = 1.2 * dpr; ctx.stroke();
      const k = Math.floor(((ph + i / arcs.length) % 1) * 47), [x, y, z] = proj(a[k]);
      if (z > -0.15) { ctx.beginPath(); ctx.arc(x, y, 2.6 * dpr, 0, 7); ctx.fillStyle = '#f1dcb8'; ctx.fill(); }
      const [ex, ey, ez] = proj(a[47]); if (ez > 0) { ctx.beginPath(); ctx.arc(ex, ey, 2 * dpr, 0, 7); ctx.fillStyle = 'rgba(217,195,160,.8)'; ctx.fill(); }
    });
    const [hx, hy, hz] = proj(H);
    if (hz > 0) { const pr = (now / 1000) % 1.6 / 1.6; ctx.beginPath(); ctx.arc(hx, hy, (4 + pr * 18) * dpr, 0, 7); ctx.strokeStyle = `rgba(126,226,168,${1 - pr})`; ctx.lineWidth = 1.5 * dpr; ctx.stroke(); ctx.beginPath(); ctx.arc(hx, hy, 4 * dpr, 0, 7); ctx.fillStyle = '#7ee2a8'; ctx.fill(); }
    if (!reduce) { rot = base + Math.sin((now - t0) / 9000) * 0.55; requestAnimationFrame(draw); }
  };
  size(); addEventListener('resize', size); requestAnimationFrame(draw);
})();

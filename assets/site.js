const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Reduced motion and data saver both get still pictures.
const narrowly = matchMedia('(max-width: 599px)');
const still = navigator.connection?.saveData ? { matches: true } : matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- opening reel and its timeline ---------- */
(() => {
  const v = $('#reel'); if (!v) return;
  const row = $('.cuts'), head = $('.head'), hold = $('.hold'), phone = matchMedia('(max-width: 860px) and (max-aspect-ratio: 1/1), (max-aspect-ratio: 9/10)');
  let t = 0; const cuts = $$('button', row).map(b => { const a = t; t += b.dataset.n / 30; return { b, a, z: t }; }), end = t;
  let box = [], x0 = 0, on = -1, held = still.matches, seen = true, drag = false;
  const measure = () => { const base = row.getBoundingClientRect(); x0 = base.left; const own = head.offsetParent.getBoundingClientRect().left; box = cuts.map(c => { const r = c.b.getBoundingClientRect(); return [r.left - own, r.width, r.left]; }); draw(); };
  const draw = () => {
    const s = Math.min(v.currentTime, end - .01), i = Math.max(0, cuts.findIndex(c => s < c.z)), c = cuts[i], [l, w] = box[i];
    head.style.transform = `translateX(${(l + w * (s - c.a) / (c.z - c.a)).toFixed(1)}px)`;
    if (i !== on) { cuts[on]?.b.removeAttribute('aria-current'); c.b.setAttribute('aria-current', 'true'); on = i; }
  };
  const loop = () => { draw(); if (!v.paused && seen) requestAnimationFrame(loop); };
  const picture = () => { v.poster = phone.matches ? v.dataset.stillPhone : v.dataset.stillWide; };
  const play = () => { if (held || !seen || document.hidden) return; v.play().then(loop).catch(() => { picture(); hold.setAttribute('aria-pressed', 'true'); }); };
  const load = () => { const at = v.currentTime; v.src = phone.matches ? v.dataset.phone : v.dataset.wide; if (at) v.currentTime = at; if (held) v.currentTime = 6.1; play(); setTimeout(() => { if (v.readyState < 2) picture(); }, 2500); };
  const seek = px => { const i = box.findIndex(([, w, l]) => px < l + w + 3); const c = cuts[i < 0 ? cuts.length - 1 : i], b = box[i < 0 ? box.length - 1 : i]; v.currentTime = c.a + (c.z - c.a) * Math.min(.995, Math.max(0, (px - b[2]) / b[1])); draw(); };
  row.addEventListener('pointerdown', e => { if (e.button) return; drag = false; const from = e.clientX; const move = m => { if (!drag && Math.abs(m.clientX - from) < 5) return; if (!drag) { drag = true; v.pause(); row.setPointerCapture?.(e.pointerId); } seek(m.clientX); };
    const up = () => { row.removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (drag) { play(); setTimeout(() => drag = false); } };
    row.addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
  cuts.forEach(c => c.b.addEventListener('click', e => { if (drag) return; if (e.detail) seek(e.clientX); else v.currentTime = c.a + .45; draw(); play(); }));
  hold.addEventListener('click', () => { held = !v.paused; hold.setAttribute('aria-pressed', held); hold.setAttribute('aria-label', held ? 'Play the reel' : 'Pause the reel'); held ? v.pause() : play(); });
  v.addEventListener('seeked', draw); phone.addEventListener('change', () => { load(); measure(); }); addEventListener('resize', measure); document.fonts?.ready.then(measure);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? play() : v.pause(); }, { threshold: .05 }).observe(v);
  document.addEventListener('visibilitychange', () => document.hidden ? v.pause() : play());
  hold.setAttribute('aria-pressed', held); measure(); load();
})();

/* ---------- top bar: steps aside on the way down, takes the colour of what is under it ---------- */
(() => {
  const bar = $('.bar'); if (!bar) return; const bands = $$('[data-tone]'); let last = scrollY, wait = false;
  const run = () => { wait = false; const y = scrollY; bar.toggleAttribute('data-away', y > innerHeight * .6 && y > last + 2); if (Math.abs(y - last) > 2) last = y;
    let tone = 'light', under = ''; for (const b of bands) { const r = b.getBoundingClientRect(); if (r.top <= 36 && r.bottom > 36) { tone = b.dataset.tone; under = getComputedStyle(b).getPropertyValue('--bg'); } } under = under || '#0b0b0b'; bar.style.setProperty('--tone', tone === 'light' ? '#F4F1EA' : '#111'); bar.toggleAttribute('data-amber', tone === 'amber'); bar.toggleAttribute('data-moved', y > 24); bar.style.setProperty('--under', under); };
  addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(run); } }, { passive: true }); run();
})();

/* ---------- the logo plays: its triangle leaves on the right and runs back in from the left ---------- */
(() => {
  const go = p => { if (still.matches || !p.animate || p.getAnimations().some(a => a.playState === 'running')) return;
    p.animate([{ transform: 'none', easing: 'cubic-bezier(.6,0,.9,.4)' }, { transform: 'translateX(62px)', offset: .3, easing: 'step-end' }, { transform: 'translateX(-130px)', offset: .31, easing: 'cubic-bezier(.16,1,.3,1)' }, { transform: 'none' }], 900); };
  $$('.mark, .mail').forEach(box => { const p = $('.ng .p', box); if (!p) return; const on = box.matches('.mark') ? box : p.ownerSVGElement; on.addEventListener('pointerenter', () => go(p)); on.addEventListener('focus', () => go(p)); });
  const end = $('.mail .ng'); if (!end || still.matches) return; end.classList.add('wait');
  new IntersectionObserver(([e], io) => { if (!e.isIntersecting) return; io.disconnect(); end.classList.remove('wait'); }, { threshold: .6 }).observe(end);
})();

/* ---------- graphics inside the page: load when near, play when seen, rest when covered ---------- */
(() => {
  const loops = $$('video.loop'); if (!loops.length) return;
  const narrow = matchMedia('(max-width: 599px)'), tall = matchMedia('(max-aspect-ratio: 75/100)');
  const src = v => { const d = v.dataset; return d.phone && (d.by === 'shape' ? tall : narrow).matches ? d.phone : d.src; };
  const own = new Map(loops.map(v => [v, v.getAttribute('poster')]));
  const load = v => { const u = src(v); if (v.dataset.on === u) return; v.dataset.on = u; if (u !== v.dataset.src) v.poster = u.replace('.mp4', '.webp'); else if (!v.closest('.hold-still')) v.poster = own.get(v); if (!still.matches) v.src = u; };
  const seen = new Set();

  /* a speaker's sentence lights up word by word the first time its drawing plays */
  if (!still.matches) $$('[data-say]').forEach(h => {
    const box = h.closest('.world'), v = $('video.loop', box), when = h.dataset.say.split(',').map(Number), words = $$('span', h); let done = false, last = 0;
    box.classList.add('hold-still'); h.classList.add('hush'); v.removeAttribute('poster');
    const all = () => { done = true; words.forEach(w => w.classList.add('on')); box.classList.remove('hold-still'); };
    const step = () => { if (done) return; const t = v.currentTime; if (t < last - .2 || t >= when.at(-1)) return all(); last = t; words.forEach((w, i) => { if (t >= when[i]) w.classList.add('on'); }); v.requestVideoFrameCallback ? v.requestVideoFrameCallback(step) : requestAnimationFrame(step); };
    v.addEventListener('play', step);
    new IntersectionObserver(([e], io) => { if (e.intersectionRatio < .5) return; io.disconnect(); setTimeout(() => { if (!done && !(v.currentTime > 0)) { v.poster = own.get(v); all(); } }, 2500); }, { threshold: .5 }).observe(box);
  });
  const state = () => { for (const v of loops) { const w = v.closest('.world'), next = w?.nextElementSibling; const hidden = next && next.getBoundingClientRect().top < innerHeight * .2; const go = seen.has(v) && !hidden && !document.hidden && !still.matches; if (go && v.paused) v.play().catch(() => {}); else if (!go && !v.paused) v.pause(); } };
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) load(e.target); }), { rootMargin: '90% 0px' });
  const view = new IntersectionObserver(es => { es.forEach(e => e.intersectionRatio >= (e.target.closest('.world') ? .5 : .1) || (seen.has(e.target) && e.isIntersecting) ? seen.add(e.target) : seen.delete(e.target)); state(); }, { threshold: [0, .1, .5] });
  loops.forEach(v => { near.observe(v); view.observe(v); });
  let wait = false; addEventListener('scroll', () => { if (!wait) { wait = true; setTimeout(() => { wait = false; state(); }, 120); } }, { passive: true });
  document.addEventListener('visibilitychange', state);
  for (const m of [narrow, tall]) m.addEventListener('change', () => { loops.forEach(v => { if (v.dataset.on) load(v); }); state(); });

  /* words that keep time with the picture */
  $$('[data-marks]').forEach(box => {
    const v = $('video.loop', box), marks = box.dataset.marks.split(',').map(Number), li = $$('li', box), ground = box.dataset.ground?.split(','), sec = box.closest('.sec'), head = $('.head', box), end = +box.dataset.end; let on = -1;
    const set = i => { if (i === on) return; li[on]?.removeAttribute('aria-current'); li[i].setAttribute('aria-current', 'true'); if (ground) sec.style.setProperty('--bg', ground[i]); on = i; };
    const tick = () => { let i = marks.length - 1; while (i > 0 && v.currentTime < marks[i]) i--; if (ground && v.duration && v.currentTime > v.duration - .36) i = 0; set(i); if (head) head.style.transform = `translateX(${(head.parentElement.clientWidth * Math.min(1, v.currentTime / end)).toFixed(1)}px)`; if (!v.paused) v.requestVideoFrameCallback ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(tick); };
    set(0); v.addEventListener('play', tick);
  });
})();

/* ---------- stills play when pointed at ---------- */
if (matchMedia('(hover: hover)').matches && !still.matches) $$('.film .pic:not(:has(.loop))').forEach(a => {
  let v; const img = $('img', a);
  a.addEventListener('pointerenter', () => { v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, src: `${a.getAttribute('href')}#t=${img.dataset.at}` }); v.style.opacity = 0; v.addEventListener('playing', () => { if (v) v.style.opacity = 1; }); a.append(v); v.play().catch(() => {}); });
  a.addEventListener('pointerleave', () => { v?.pause(); v?.removeAttribute('src'); v?.load(); v?.remove(); v = null; });
});

/* ---------- player ---------- */
(() => {
  if (!window.HTMLDialogElement) return;
  const box = document.createElement('dialog'); box.className = 'player'; box.innerHTML = '<div class="screen"></div><div class="bot"><p><b></b><span></span></p><button class="shut" type="button">Close</button></div>'; box.setAttribute('aria-label', 'Video player'); document.body.append(box);
  const screen = $('.screen', box), [t, by] = [$('b', box), $('.bot span', box)];
  const open = a => {
    const d = a.dataset; t.textContent = d.title; by.textContent = d.by; screen.replaceChildren();
    const parts = (d.parts || a.getAttribute('href')).split(','); let i = 0; const v = Object.assign(document.createElement('video'), { controls: true, playsInline: true, autoplay: true, src: parts[0] }); if (d.at) v.currentTime = +d.at;
    v.addEventListener('ended', () => { if (++i < parts.length) { v.src = parts[i]; v.play(); } else i = 0; }); screen.append(v); v.play().catch(() => {});
    box.showModal(); document.documentElement.style.overflow = 'hidden';
  };
  const shut = () => { screen.replaceChildren(); document.documentElement.style.overflow = ''; };
  addEventListener('click', e => { const a = e.target.closest('[data-film]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(a); });
  $('.shut', box).addEventListener('click', () => box.close()); screen.addEventListener('click', e => { if (e.target === screen) box.close(); }); box.addEventListener('close', shut);
})();

/* ---------- archive: a Kalman filter (position and speed) cleaning up made-up GPS readings ---------- */
(() => {
  const c = $('[data-filter]'); if (!c) return;
  const g = c.getContext('2d'), N = 300, Q = 2e-5; let W, H, raw, line, i, x, v, P, seed, on = false, then = 0, rest = 0;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, bell = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
  const road = t => [t * W, H * (.5 + .3 * Math.sin(t * 6.1 + .2) + .05 * Math.sin(t * 11 + 1))];
  const start = () => { seed = 7; raw = []; line = []; i = 0; rest = 0; x = road(0); v = [W / N, road(1 / N)[1] - x[1]]; P = [0, 1].map(() => [.3, 0, 4e-4]); };
  const step = () => {
    const t = road(i++ / N), m = t.map(k => k + bell() * H * .04);
    for (const d of [0, 1]) { // guess from the last speed, then correct by how far off the reading is
      const [a, b, s] = P[d], pa = a + 2 * b + s, pb = b + s, ps = s + Q, k1 = pa / (pa + 1), k2 = pb / (pa + 1), off = m[d] - (x[d] += v[d]);
      x[d] += k1 * off; v[d] += k2 * off; P[d] = [(1 - k1) * pa, (1 - k1) * pb, ps - k2 * pb];
    }
    raw.push(m); line.push([...x]);
  };
  const paint = () => {
    const tone = getComputedStyle(c).color, wide = Math.max(4, H * .02); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = g.fillStyle = tone;
    g.globalAlpha = .3; g.lineWidth = 1; g.beginPath(); raw.forEach(q => g.lineTo(...q)); g.stroke(); g.globalAlpha = .7; raw.forEach(q => { g.beginPath(); g.arc(...q, 1.8, 0, 7); g.fill(); }); g.globalAlpha = 1;
    const l = line.filter((_, k) => k % 6 === 0 || k === line.length - 1); if (!l.length) return; g.strokeStyle = g.fillStyle = '#FFB547'; g.lineWidth = wide; g.beginPath(); g.moveTo(...l[0]); for (let k = 1; k < l.length - 1; k++) g.quadraticCurveTo(...l[k], (l[k][0] + l[k + 1][0]) / 2, (l[k][1] + l[k + 1][1]) / 2); g.lineTo(...l.at(-1)); g.stroke(); g.beginPath(); g.arc(...l.at(-1), wide * 1.6, 0, 7); g.fill();
  };
  const all = () => { while (i < N) step(); paint(); };
  const loop = now => { if (!on) return; let n = Math.min(6, Math.round((now - then) * .06)); if (n > 0) { then = now; if (i >= N) { if ((rest += n) > 120) start(); } else while (n-- && i < N) step(); paint(); } requestAnimationFrame(loop); };
  const size = () => { if (c.clientWidth === W) return; const d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); start(); if (still.matches) all(); };
  size(); addEventListener('resize', size);
  if (!still.matches) new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(t => { then = t; loop(t); }); }).observe(c);
})();

/* ---------- Mimi: her eyes follow the pointer, or the middle of the screen on a phone ---------- */
(() => {
  const m = $('.mimi'); if (!m || still.matches) return;
  const look = $('.look', m); let x = 0, y = 0, on = false, wait = false, mouse = false, met = false;
  const aim = () => { wait = false; if (!on) return; if (!mouse) { x = innerWidth / 2; y = innerHeight / 2; } const r = m.getBoundingClientRect(), dx = x - r.left - r.width * .488, dy = y - r.top - r.height * .375, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / (r.width * .55)); look.style.setProperty('--x', (dx / d * 25 * k + 6).toFixed(1)); look.style.setProperty('--y', (dy / d * 19 * k).toFixed(1)); };
  const soon = () => { if (!wait) { wait = true; requestAnimationFrame(aim); } };
  const mew = () => { m.removeAttribute('data-mew'); void m.offsetWidth; m.setAttribute('data-mew', ''); };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; mouse = true; x = e.clientX; y = e.clientY; soon(); }, { passive: true });
  addEventListener('scroll', soon, { passive: true });
  new IntersectionObserver(([e]) => { on = e.isIntersecting; m.toggleAttribute('data-off', !on); soon(); if (!met && e.intersectionRatio > .6) { met = true; setTimeout(mew, 600); } }, { threshold: [0, .65] }).observe(m);
  m.closest('a')?.addEventListener('pointerenter', mew);
})();

/* ---------- how a clip gets made: one episode on its way through the five steps ---------- */
(() => {
  const steps = $$('.made li'); if (!steps.length) return;
  const INK = '#16130D', AMBER = '#FFB547', END = 8, picks = [[.08, .25], [.4, .63], [.77, .91]], order = [1, 0, 2], words = ['Start', 'with', 'the', 'hook.'];
  const cut = t => Math.min(1, Math.max(0, t)), ease = t => (t = cut(t)) * t * (3 - 2 * t), pop = t => { t = cut(t) - 1; return 1 + t * t * (2.3 * t + 1.3); };
  const loud = q => { const n = Math.sin(Math.round(q * 400) * 12.9898) * 43758.5453, j = picks.findIndex(([a, b]) => q > a && q < b); return (.3 + .7 * (n - Math.floor(n))) * (j === 1 ? .92 : j < 0 ? .16 + .2 * Math.abs(Math.sin(q * 21)) : .66); };
  const art = steps.map(li => { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); li.prepend(c); return { c, g: c.getContext('2d') }; });
  let W, H, t = 0, was = 0, on = false;
  /* the sound of the episode between a and b, drawn from x */
  const wave = (g, a, b, x, w, mid, tall, shade) => { g.fillStyle = INK; const n = Math.max(2, Math.round(w / 5)); for (let k = 0; k < n; k++) { const q = a + (b - a) * (k + .5) / n, h = Math.max(2, loud(q) * tall), px = x + w * (k + .5) / n; g.globalAlpha = shade(px); g.fillRect(px - 1, mid - h / 2, 2, h); } g.globalAlpha = 1; };
  const slab = (g, x, w, mid, h) => { g.fillStyle = AMBER; g.beginPath(); g.roundRect(x, mid - h / 2, w, h, 5); g.fill(); };
  const wide = picks.map(([a, b]) => b - a), spot = []; order.reduce((x, j) => (spot[j] = x, x + wide[j] + .012), 0);
  const draw = [
    g => { const x = W * cut(t / (END - .7)); wave(g, 0, 1, 0, W, H / 2, H * .92, px => px < x ? 1 : .24); g.fillStyle = AMBER; g.fillRect(x - 1, 0, 2.5, H); g.fillRect(x - 5, 0, 10.5, 6); },
    g => { wave(g, 0, 1, 0, W, H / 2, H * .92, () => .24); picks.forEach(([a, b], j) => { const s = pop((t - .5 - order.indexOf(j) * .3) / .45); if (s < .02) return; slab(g, a * W, wide[j] * W, H / 2, H * (j === 1 ? 1 : .78) * s); wave(g, a, b, a * W + 4, wide[j] * W - 8, H / 2, H * .92, () => 1); }); },
    g => { picks.forEach(([a, b], j) => { const m = ease((t - 1.7 - order.indexOf(j) * .14) / .9), x = (a + (spot[j] - a) * m) * W; slab(g, x, wide[j] * W, H / 2, H * (j === 1 ? 1 : .78)); wave(g, a, b, x + 4, wide[j] * W - 8, H / 2, H * .92, () => 1); }); },
    g => { const h = H * .44, mid = H - h / 2; order.forEach(j => { slab(g, spot[j] * W, wide[j] * W, mid, h); wave(g, ...picks[j], spot[j] * W + 4, wide[j] * W - 8, mid, h * .84, () => 1); });
      const face = f => g.font = `660 ${f}px "Mona Sans", sans-serif`; face(100); const f = Math.min(H * .27, W / (words.reduce((a, w) => a + g.measureText(w).width / 100, 0) + 1.4)); face(f); g.textBaseline = 'middle'; let x = 0; const now = Math.floor((t - 2.6) / .42); words.forEach((w, i) => { const s = pop((t - 2.6 - i * .42) / .3), l = g.measureText(w).width; if (s > 0) { g.save(); g.translate(x + l / 2 + f * .22, H * .24); g.scale(s, s); if (i === Math.min(now, 3)) { g.fillStyle = INK; g.beginPath(); g.roundRect(-l / 2 - f * .22, -f * .68, l + f * .44, f * 1.36, 5); g.fill(); g.fillStyle = AMBER; } else g.fillStyle = INK; g.fillText(w, -l / 2, f * .04); g.restore(); } x += l + f * .3; }); },
    g => { const shape = [[9 / 16, .84, '9:16'], [1, .6, '1:1'], [16 / 9, .45, '16:9']], sum = shape.reduce((a, [r, h]) => a + r * h * H, 0) + 20, k = Math.min(1, W / sum); let x = 0; shape.forEach(([r, h, name], i) => { const s = pop((t - 3.4 - i * .22) / .45), w = r * h * H * k, hh = h * H * k; g.globalAlpha = .22; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.roundRect(x + .5, H - hh + .5, w - 1, hh - 1, 5); g.stroke(); g.globalAlpha = 1; if (s > 0) { g.save(); g.translate(x + w / 2, H - hh / 2); g.scale(s, s); slab(g, -w / 2, w, 0, hh); g.beginPath(); g.rect(-w / 2, -hh / 2, w, hh); g.clip(); wave(g, .41, .62, -w / 2 + 5, w - 10, 0, hh * .5, () => 1); g.restore(); g.globalAlpha = cut(s); g.fillStyle = INK; g.font = `600 ${Math.max(11, H * .11)}px "Mona Sans", sans-serif`; g.textBaseline = 'alphabetic'; g.fillText(name, x, H - hh - 7); g.globalAlpha = 1; } x += w + 10 * k; }); },
  ];
  const paint = () => art.forEach(({ g, c }, i) => { g.clearRect(0, 0, W, H); g.globalAlpha = 1; draw[i](g); c.style.opacity = i === 0 || t < END - .45 ? 1 : 1 - ease((t - END + .45) / .4); });
  const loop = now => { if (!on) return; t += Math.min(.05, (now - was) / 1000); was = now; if (t > END) t = 0; paint(); requestAnimationFrame(loop); };
  const size = () => { const c = art[0].c, d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; art.forEach(({ c, g }) => { c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); }); if (still.matches) t = END - .7; paint(); };
  size(); addEventListener('resize', size); document.fonts?.ready.then(paint);
  if (!still.matches) new IntersectionObserver(([e]) => { const old = on; on = e.isIntersecting; if (on && !old) requestAnimationFrame(n => { was = n; loop(n); }); }, { rootMargin: '-8% 0px' }).observe($('.made ol'));
})();

$$('[data-copy]').forEach(b => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { b.textContent = 'Press and hold the address to copy'; } setTimeout(() => b.textContent = 'Copy email', 2200); }));

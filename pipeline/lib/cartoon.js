// cartoon.js: TOON, a cartoon character rig for page-2 stories (loaded into every animation page).
// Motion uses GSAP timelines that are built paused and SEEKED to t every frame (never played), so a render is
// frame-exact and repeatable. Drawing is plain canvas with an optional hand-drawn ("sketch") outline.
//
//   const m = TOON.motion({x: 300, y: 1400, s: 1}, [ {at: 0.2, dur: 0.6, to: {x: 540}, ease: 'back.out(1.7)'}, ... ]);
//   window.renderFrame = t => { const st = m(t); TOON.char(g, st.x, st.y, st.s, {...TOON.SATHYAN, talk: true, mood: 'shock'}, t); };
//
//   TOON.char(g, x, y, s, look, t)   x,y = feet centre; s = scale (1 = about 620 px tall)
//     look = {shirt, shirt2 (check lines), pants, skin, hair, specs, bun (hair bun for girls), mood, talk, wave,
//             walk, point, look (-1..1 eyes), blink: true}
//     mood: 'calm' | 'happy' | 'shock' | 'think' | 'sad' | 'smug'
//   TOON.SATHYAN, TOON.MINNU      the page's two recurring characters (our own designs)
//   TOON.bubble(g, x, y, text, k, {w, tail:'left'|'right'})   speech bubble that pops in with k 0..1
//   TOON.mark(g, x, y, kind, t, k)   cartoon marks: '!' '?' 'sweat' 'spark' 'heart' 'zzz'
//   TOON.sketch(g, pathFn, {stroke, width, jitter, seed})   draw a path twice with a little wobble (hand-drawn look)
//   TOON.pop(k)                  0..1 -> scale with overshoot, for things appearing
//   TOON.shadow(g, x, y, w)      soft ground shadow
const TOON = (() => {
  const INK = '#17110f';
  const SATHYAN = {shirt: '#3d6fb6', shirt2: '#9cc3f0', pants: '#f1ece0', skin: '#b9774f', hair: '#1b1412', specs: true, mood: 'calm'};
  const MINNU = {shirt: '#e2565b', shirt2: '#f7b8b3', pants: '#2f3e6b', skin: '#c88760', hair: '#1b1412', bun: true, s: 0.72, mood: 'happy'};

  function motion(start, steps) {        // GSAP timeline over a plain state object, sampled at t
    const st = Object.assign({}, start);
    if (typeof gsap === 'undefined') return t => st;
    const tl = gsap.timeline({paused: true});
    for (const s of steps) tl.to(st, Object.assign({duration: s.dur || 0.5, ease: s.ease || 'power2.inOut'}, s.to), s.at || 0);
    return t => { tl.seek(Math.max(0, t), false); return Object.assign({}, st); };
  }
  const pop = k => { k = Math.min(1, Math.max(0, k)); return k <= 0 ? 0 : 1 + Math.sin(k * Math.PI) * 0.18 * (1 - k) + (k < 1 ? -(1 - k) * (1 - k) * 0.9 : 0); };

  function srand(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function sketch(g, path, o = {}) {      // the outline drawn twice, slightly offset: a hand-drawn edge
    const r = srand(o.seed || 3), j = o.jitter ?? 2.2;
    g.save(); g.strokeStyle = o.stroke || INK; g.lineJoin = 'round'; g.lineCap = 'round';
    g.lineWidth = o.width || 7; g.beginPath(); path(g); g.stroke();
    g.globalAlpha = 0.55; g.lineWidth = (o.width || 7) * 0.45; g.translate((r() - .5) * j * 2, (r() - .5) * j * 2); g.beginPath(); path(g); g.stroke();
    g.restore();
  }
  function shadow(g, x, y, w) { const gr = g.createRadialGradient(x, y, 2, x, y, w); gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.scale(1, 0.25); g.fillStyle = gr; g.beginPath(); g.arc(x, y * 4, w, 0, 6.283); g.fill(); g.restore(); }
  function blob(g, fill, path, w = 7) { g.fillStyle = fill; g.beginPath(); path(g); g.fill(); sketch(g, path, {width: w}); }

  function char(g, x, y, s = 1, L = {}, t = 0) {
    L = Object.assign({}, SATHYAN, L); s *= (L.s || 1);
    const walk = L.walk ? Math.sin(t * 9) : 0, bob = L.walk ? Math.abs(Math.sin(t * 9)) * 10 : Math.sin(t * 2.2) * 4;
    const squash = 1 + Math.sin(t * 2.2) * 0.012, mood = L.mood || 'calm';
    g.save(); g.translate(x, y); shadow(g, 0, 0, 150 * s); g.scale(s, s * squash); g.translate(0, -bob);
    g.lineJoin = 'round'; g.lineCap = 'round';
    // legs
    for (const side of [-1, 1]) { const sw = walk * side * 0.35;
      g.save(); g.translate(side * 34, -230); g.rotate(sw);
      blob(g, L.pants, q => { q.moveTo(-26, 0); q.lineTo(-24, 215); q.lineTo(26, 215); q.lineTo(28, 0); q.closePath(); });
      blob(g, INK, q => { q.ellipse(side * 10, 222, 40, 16, 0, 0, 6.283); }, 4); g.restore(); }
    // body (shirt with check lines)
    const body = q => { q.moveTo(-92, -250); q.quadraticCurveTo(-104, -420, -70, -470); q.lineTo(70, -470); q.quadraticCurveTo(104, -420, 92, -250); q.closePath(); };
    g.fillStyle = L.shirt; g.beginPath(); body(g); g.fill();
    g.save(); g.beginPath(); body(g); g.clip(); g.strokeStyle = L.shirt2; g.globalAlpha = 0.45; g.lineWidth = 5;
    for (let i = -120; i <= 120; i += 34) { g.beginPath(); g.moveTo(i, -480); g.lineTo(i, -240); g.stroke(); g.beginPath(); g.moveTo(-120, -470 + (i + 120)); g.lineTo(120, -470 + (i + 120)); g.stroke(); }
    g.restore(); sketch(g, body, {seed: 5});
    // arms: wave / point / swing
    for (const side of [-1, 1]) {
      let a = -side * 0.16 + walk * -side * 0.3;
      if (L.wave && side === 1) a = -2.3 + Math.sin(t * 10) * 0.35;
      if (L.point && side === 1) a = -1.45;
      if (mood === 'think' && side === -1) a = -2.6;
      if (mood === 'shock') a = side * (-2.6 + Math.sin(t * 14) * 0.08);
      g.save(); g.translate(side * 86, -455); g.rotate(a);
      blob(g, L.shirt, q => { q.moveTo(-20, 0); q.lineTo(-17, 120); q.lineTo(19, 120); q.lineTo(22, 0); q.closePath(); });
      blob(g, L.skin, q => { q.arc(0, 140, 24, 0, 6.283); }, 5); g.restore(); }
    // head
    g.save(); g.translate(0, -560 + (mood === 'shock' ? -10 : 0)); g.rotate((L.look || 0) * 0.05 + (mood === 'think' ? -0.08 : 0));
    blob(g, L.skin, q => { q.ellipse(0, 0, 92, 104, 0, 0, 6.283); });
    // hair
    blob(g, L.hair, q => { q.moveTo(-94, -6); q.quadraticCurveTo(-100, -112, 0, -114); q.quadraticCurveTo(100, -112, 94, -6); q.quadraticCurveTo(60, -62, -10, -58); q.quadraticCurveTo(-60, -56, -94, -6); }, 5);
    if (L.bun) blob(g, L.hair, q => { q.arc(0, -118, 34, 0, 6.283); }, 5);
    blob(g, L.skin, q => { q.ellipse(-92, 6, 14, 22, 0, 0, 6.283); }, 4); blob(g, L.skin, q => { q.ellipse(92, 6, 14, 22, 0, 0, 6.283); }, 4);
    // eyes (blink every ~3.4 s), brows, specs
    const blink = L.blink === false ? 1 : (((t + 0.7) % 3.4) < 0.12 ? 0.1 : 1), lx = (L.look || 0) * 10, big = mood === 'shock' ? 1.45 : 1;
    for (const side of [-1, 1]) { const ex = side * 36;
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(ex, 4, 17 * big, 20 * big * blink, 0, 0, 6.283); g.fill();
      g.fillStyle = INK; g.beginPath(); g.ellipse(ex + lx, 6, 8 * big, 10 * big * blink, 0, 0, 6.283); g.fill();
      const by = mood === 'shock' ? -46 : mood === 'sad' ? -30 : -36, tiltB = mood === 'sad' ? side * 0.25 : mood === 'smug' ? side * -0.2 : mood === 'think' ? (side > 0 ? -0.3 : 0.1) : 0;
      g.save(); g.translate(ex, by); g.rotate(tiltB); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-18, 0); g.lineTo(18, 0); g.stroke(); g.restore(); }
    if (L.specs) { g.strokeStyle = INK; g.lineWidth = 6; for (const side of [-1, 1]) { g.beginPath(); g.roundRect ? g.roundRect(side * 36 - 30, -20, 60, 48, 12) : g.rect(side * 36 - 30, -20, 60, 48); g.stroke(); }
      g.beginPath(); g.moveTo(-6, 0); g.lineTo(6, 0); g.stroke(); }
    // nose + mouth (talking opens and closes with t)
    g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 18); g.quadraticCurveTo(-8, 40, 4, 44); g.stroke();
    const open = L.talk ? (0.25 + 0.75 * Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3))) : 0;
    g.fillStyle = '#5a1f1f';
    if (mood === 'shock') { g.beginPath(); g.ellipse(0, 70, 20, 26, 0, 0, 6.283); g.fill(); g.stroke(); }
    else if (open > 0.05) { g.beginPath(); g.ellipse(0, 66, 26, 6 + 16 * open, 0, 0, 6.283); g.fill(); g.stroke(); }
    else { g.beginPath(); const smile = mood === 'happy' ? 18 : mood === 'smug' ? 10 : mood === 'sad' ? -14 : 6;
      g.moveTo(-26, 62); g.quadraticCurveTo(mood === 'smug' ? 10 : 0, 62 + smile, 26, mood === 'smug' ? 56 : 62); g.stroke(); }
    g.restore(); g.restore();
  }

  function bubble(g, x, y, text, k = 1, o = {}) {
    if (k <= 0) return; const sc = pop(k), w = o.w || 560;
    g.save(); g.translate(x, y); g.scale(sc, sc);
    g.font = o.font || '700 50px Baloo, Noto'; const words = String(text).split(' '), lines = []; let ln = '';
    for (const wd of words) { const tr = ln ? ln + ' ' + wd : wd; if (g.measureText(tr).width > w - 80 && ln) { lines.push(ln); ln = wd; } else ln = tr; } lines.push(ln);
    const h = lines.length * 64 + 54, tail = o.tail === 'left' ? -1 : 1;
    const path = q => { q.moveTo(-w / 2 + 30, -h); q.lineTo(w / 2 - 30, -h); q.quadraticCurveTo(w / 2, -h, w / 2, -h + 30); q.lineTo(w / 2, -30); q.quadraticCurveTo(w / 2, 0, w / 2 - 30, 0);
      q.lineTo(tail * 60 + 30 * tail, 0); q.lineTo(tail * 40, 50); q.lineTo(tail * 20, 0); q.lineTo(-w / 2 + 30, 0); q.quadraticCurveTo(-w / 2, 0, -w / 2, -30); q.lineTo(-w / 2, -h + 30); q.quadraticCurveTo(-w / 2, -h, -w / 2 + 30, -h); };
    blob(g, '#fffaf0', path, 6);
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
    lines.forEach((l, i) => g.fillText(l, 0, -h + 50 + i * 64)); g.restore();
  }
  function mark(g, x, y, kind, t, k = 1) {
    if (k <= 0) return; g.save(); g.translate(x, y + Math.sin(t * 6) * 6); const sc = pop(k); g.scale(sc, sc);
    g.fillStyle = ACCENT_OR('#FFB23E'); g.strokeStyle = INK; g.lineWidth = 6; g.font = '900 120px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (kind === '!' || kind === '?') { g.strokeText(kind, 0, 0); g.fillText(kind, 0, 0); }
    else if (kind === 'sweat') { g.fillStyle = '#8fd3ff'; g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(30, 10, 0, 30); g.quadraticCurveTo(-30, 10, 0, -40); g.fill(); g.stroke(); }
    else if (kind === 'heart') { g.fillStyle = '#ff5a6e'; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -30, -60, 0, -28); g.bezierCurveTo(30, -60, 60, -10, 0, 30); g.fill(); g.stroke(); }
    else if (kind === 'zzz') { g.font = '900 60px Inter'; ['Z', 'z', 'z'].forEach((z, i) => { g.strokeText(z, i * 34, -i * 40 - (t * 20) % 20); g.fillText(z, i * 34, -i * 40 - (t * 20) % 20); }); }
    else { for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * Math.PI / 2 + t); g.beginPath(); g.moveTo(0, -50); g.lineTo(10, -10); g.lineTo(0, 0); g.lineTo(-10, -10); g.closePath(); g.fill(); g.stroke(); g.restore(); } }
    g.restore();
  }
  function ACCENT_OR(d) { return typeof ACCENT !== 'undefined' ? ACCENT : d; }
  return {motion, pop, sketch, shadow, char, bubble, mark, SATHYAN, MINNU, INK};
})();

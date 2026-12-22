/* ST: full-colour cartoon studio kit (Opus 5.6, Dec 2026). Full-bleed painted sets, expressive people, camera with depth.
   Use with script fields: theme "studio", cine false. Every value is a pure function of t. Title band y 250-620, subtitles y 1380-1500:
   keep faces, numbers and labels inside y 640-1340 and x 70-1010; backgrounds always fill the whole frame. */
(function () {
  const W = 1080, H = 1920, TAU = Math.PI * 2;
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, out = k => 1 - Math.pow(1 - k, 3);
  const back = k => { k = cl(k); return k === 0 ? 0 : 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2); };
  const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let q = Math.imul(seed ^ seed >>> 15, 1 | seed); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; };
  const INK = '#2a1838';
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const ST = window.ST = { W, H, INK, cl, lerp, seg, io, out, back, rnd, mk };

  // ---------- basics ----------
  const shape = ST.shape = (g, fn, fill, lw = 7, ink = INK) => { g.beginPath(); fn(g); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = ink; g.lineJoin = g.lineCap = 'round'; g.stroke(); } };
  const poly = ST.poly = (g, p, fill, lw = 7, ink = INK, close = true) => shape(g, () => { p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (close) g.closePath(); }, fill, lw, ink);
  const rect = ST.rect = (g, x, y, w, h, r, fill, lw = 7, ink = INK) => shape(g, () => g.roundRect(x, y, w, h, r), fill, lw, ink);
  const ell = ST.ell = (g, x, y, rx, ry, fill, lw = 7, ink = INK, rot = 0) => shape(g, () => g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU), fill, lw, ink);
  const line = ST.line = (g, p, col = INK, lw = 7, dash) => { g.save(); if (dash) g.setLineDash(dash); g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = g.lineCap = 'round'; g.stroke(); g.restore(); };
  const curve = ST.curve = (g, p, col = INK, lw = 7) => { g.beginPath(); g.moveTo(p[0], p[1]); if (p.length === 6) g.quadraticCurveTo(p[2], p[3], p[4], p[5]); else g.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.stroke(); };
  const at = ST.at = (g, x, y, s, r, fn) => { g.save(); g.translate(x, y); if (r) g.rotate(r); if (Array.isArray(s)) g.scale(s[0], s[1]); else if (s !== 1) g.scale(s, s); fn(g); g.restore(); };
  const al = ST.alpha = (g, a, fn) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); fn(g); g.restore(); };
  ST.grad = (g, y0, y1, stops) => { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach((s, i) => q.addColorStop(i / (stops.length - 1), s)); return q; };
  ST.sky = (g, stops, y0 = -200, y1 = H + 200) => { g.fillStyle = ST.grad(g, y0, y1, stops); g.fillRect(-600, -600, W + 1200, H + 1200); };
  const glow = ST.glow = (g, x, y, r, col, a = 1, mode = 'screen') => { if (a <= 0) return; g.save(); g.globalCompositeOperation = mode; g.globalAlpha *= a; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); if (mode !== 'screen') { q.addColorStop(1, 'rgba(255,255,255,0)'); } g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
  ST.mixCol = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
  // text: fat outline under the fill so it reads on any colour
  const text = ST.text = (g, s, x, y, o = {}) => { const z = o.size || 60; g.save(); g.font = `${o.weight || 800} ${z}px ${o.font || 'Baloo, Noto, Inter'}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    if (o.max) { const w = g.measureText(s).width; if (w > o.max) g.font = `${o.weight || 800} ${z * o.max / w}px ${o.font || 'Baloo, Noto, Inter'}`; }
    if (o.stroke !== 0) { g.lineWidth = o.stroke || z * .2; g.strokeStyle = o.ink || INK; g.strokeText(s, x, y); } g.fillStyle = o.col || '#fff'; g.fillText(s, x, y); g.restore(); };
  const tw = ST.textW = (g, s, z) => { g.save(); g.font = `800 ${z}px Baloo, Noto, Inter`; const w = g.measureText(s).width; g.restore(); return w; };
  // label on a coloured card. k = pop 0..1
  ST.tag = (g, s, x, y, k, o = {}) => { if (k <= 0) return; const z = o.size || 52, w = tw(g, s, z) + z * 1.1, h = z * 1.55; x = cl(x, 70 + w / 2, 1010 - w / 2); at(g, x, y, back(k), o.rot || 0, () => { rect(g, -w / 2 + 6, -h / 2 + 9, w, h, 20, 'rgba(30,12,40,.35)', 0); rect(g, -w / 2, -h / 2, w, h, 20, o.bg || '#ffd23f', 7); text(g, s, 0, z * .08, { size: z, col: o.col || INK, stroke: 0 }); }); };
  // speech bubble: tail points to (tx,ty) relative to centre
  ST.bubble = (g, s, x, y, k, o = {}) => { if (k <= 0) return; const z = o.size || 56, w = o.w || tw(g, s, z) + z * 1.3, h = o.h || z * 1.9, tx = o.tx ?? -w * .3, ty = o.ty ?? h * .95; at(g, x, y, back(k), o.rot || 0, () => {
    const body = () => g.roundRect(-w / 2, -h / 2, w, h, Math.min(h / 2, 44)), a = Math.atan2(ty, tx), bx = cl(tx * .55, -w / 2 + 50, w / 2 - 50), by = Math.sign(ty || 1) * h / 2;
    shape(g, body, null, 16); if (!o.noTail) poly(g, [[bx - 26, by - 8 * Math.sign(ty)], [tx, ty], [bx + 26, by - 8 * Math.sign(ty)]], o.bg || '#fff', 8); shape(g, body, o.bg || '#fff', 0);
    if (o.draw) o.draw(g, w, h); else text(g, s, 0, z * .08, { size: z, col: o.col || INK, stroke: 0 }); }); };

  // ---------- camera ----------
  // cam {x,y,z,r}: x,y = world point at screen centre. depth <1 = far, 1 = subject, >1 = near.
  ST.layer = (g, cam, depth, fn) => { g.save(); const z = 1 + ((cam.z || 1) - 1) * depth; g.translate(540, 960); if (cam.r) g.rotate(cam.r); g.scale(z, z); g.translate(-540 - ((cam.x ?? 540) - 540) * depth, -960 - ((cam.y ?? 960) - 960) * depth); fn(g); g.restore(); };
  ST.shake = (t, t0, amp = 16, dur = .45) => { const k = 1 - seg(t, t0, t0 + dur); return t < t0 || k <= 0 ? [0, 0] : [Math.sin(t * 71) * amp * k * k, Math.cos(t * 83) * amp * k * k]; };

  // ---------- people ----------
  const EXP = ST.EXP = {   // brow: [height, inner tilt]; lid 0 open..1 shut; mouth: curve -1..1, open 0..1, width
    calm: { bh: 0, bt: 0, lid: .12, mc: .25, mo: 0, mw: 44, wide: 0 }, happy: { bh: 10, bt: 0, lid: .1, mc: .9, mo: .45, mw: 62, wide: 0 }, laugh: { bh: 16, bt: 0, lid: .86, mc: 1, mo: .95, mw: 74, wide: 0 },
    sad: { bh: 4, bt: .8, lid: .3, mc: -.75, mo: 0, mw: 46, wide: 0 }, worry: { bh: 10, bt: .95, lid: 0, mc: -.45, mo: .12, mw: 44, wide: .12, wob: 1 }, shock: { bh: 26, bt: .25, lid: 0, mc: -.1, mo: .8, mw: 34, wide: .3 },
    think: { bh: 8, bt: -.35, lid: .22, mc: -.15, mo: 0, mw: 34, wide: 0, side: 10 }, angry: { bh: -8, bt: -1, lid: .2, mc: -.8, mo: 0, mw: 48, wide: 0 }, tired: { bh: -2, bt: .55, lid: .5, mc: -.35, mo: 0, mw: 40, wide: 0, bags: 1 }, wideawake: { bh: 14, bt: .5, lid: 0, mc: -.3, mo: 0, mw: 36, wide: .26, bags: 1 }, smug: { bh: 8, bt: -.4, lid: .35, mc: .7, mo: 0, mw: 50, wide: 0, side: 6 }
  };
  ST.mix = (a, b, k) => { const A = typeof a === 'string' ? EXP[a] : a, B = typeof b === 'string' ? EXP[b] : b, o = {}; for (const q of ['bh', 'bt', 'lid', 'mc', 'mo', 'mw', 'wide', 'wob', 'bags', 'side']) o[q] = lerp(A[q] || 0, B[q] || 0, cl(k)); return o; };
  const WHO = ST.WHO = {
    anu: { skin: '#e0a273', dark: '#c07c55', hair: '#33202e', hs: 'long', top: '#ff6f59', top2: '#d94f45', fem: 1, legs: '#4a56b8' },
    maya: { skin: '#b87849', dark: '#955a35', hair: '#22151d', hs: 'pony', top: '#ffc233', top2: '#e09a1a', fem: 1, legs: '#2f8f83' },
    boy: { skin: '#cf8f60', dark: '#ab6c44', hair: '#241820', hs: 'short', top: '#2fa7a0', top2: '#1f827d', legs: '#39406b' },
    man: { skin: '#c08150', dark: '#9b613a', hair: '#261a20', hs: 'short', beard: 1, top: '#4d7be0', top2: '#345cb5', legs: '#3b3550' },
    kid: { skin: '#d79a6a', dark: '#b3774c', hair: '#2a1a1c', hs: 'kid', top: '#ff8f2e', top2: '#d86d14', legs: '#3558a0', kid: 1 },
    ammamma: { skin: '#c98d61', dark: '#a56c46', hair: '#e8e2ea', hs: 'bun', top: '#fff4dd', top2: '#e3cfa8', fem: 1, old: 1, legs: '#fff4dd', glasses: 1 },
    appuppan: { skin: '#b97d52', dark: '#95603b', hair: '#eee9ee', hs: 'bald', top: '#fdf6e6', top2: '#dccfb2', old: 1, legs: '#fdf6e6', mous: 1, glasses: 1 },
    uncle: { skin: '#b67646', dark: '#925832', hair: '#2a1d20', hs: 'bald', mous: 1, top: '#5fae5b', top2: '#458a45', legs: '#fbf3e2' }
  };
  const blinkAt = (t, seed) => { const c = 3.1 + (seed % 5) * .37, p = (t + seed * 1.7) % c; return p < .16 ? 1 - Math.abs(p - .08) / .08 : 0; };

  const backHair = (g, p, t, sd) => { const sway = Math.sin(t * 1.7 + sd) * 5; shape(g, () => { g.moveTo(-104, -30); g.bezierCurveTo(-128, -150, 128, -150, 104, -30); g.bezierCurveTo(124, 60, 126 + sway, 130, 136 + sway, 214); g.bezierCurveTo(70, 244, -70, 244, -136 + sway, 214); g.bezierCurveTo(-126 + sway, 130, -124, 60, -104, -30); }, p.hair); g.save(); g.globalAlpha = .35; for (const x of [-108, -86, 88, 110]) curve(g, [x * .9, 40, x * 1.02 + sway * .5, 130, x * 1.06 + sway, 204], '#000', 4); g.restore(); };
  const head = ST.head = (g, who, e, o = {}) => {   // origin = head centre, ~200 wide
    const p = typeof who === 'string' ? WHO[who] : who, t = o.t || 0, sd = o.seed || 1, lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], hx = lx * 13, hy = ly * 9;
    e = typeof e === 'string' ? EXP[e] : e;
    const sway = Math.sin(t * 1.7 + sd) * 5;
    // back hair
    if (p.hs === 'long' && !o.hairDone) backHair(g, p, t, sd);
    if (p.hs === 'pony') { shape(g, () => { g.moveTo(60, -92); g.bezierCurveTo(170, -130, 190 + sway, 0, 150 + sway * 2, 120); g.bezierCurveTo(120, 60, 116, -10, 70, -40); }, p.hair); ell(g, 84, -78, 17, 17, '#ff5d73', 6); }
    if (p.hs === 'bun') ell(g, 0, -122, 44, 38, p.hair);
    // ears
    for (const s of [-1, 1]) { ell(g, s * 98 - hx * .4, 12, 20, 26, p.skin); if (p.fem) ell(g, s * 102 - hx * .4, 42, 7, 9, '#ffd23f', 4); }
    // face
    const face = () => { g.moveTo(-97, -28); g.bezierCurveTo(-100, -122, 100, -122, 97, -28); g.bezierCurveTo(99, 48, 62, 112, 0, 114); g.bezierCurveTo(-62, 112, -99, 48, -97, -28); };
    shape(g, face, p.skin);
    g.save(); g.beginPath(); face(); g.clip();
    g.globalAlpha = .55; g.fillStyle = p.dark; g.beginPath(); g.ellipse(-34 + hx, -14 + hy, 118, 128, 0, 0, TAU); g.rect(260, -260, -520, 520); g.fill('evenodd'); g.globalAlpha = 1;   // cel shadow, light from the left
    if (o.under) { const q = g.createRadialGradient(0, 170, 10, 0, 170, 240); q.addColorStop(0, o.under); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'screen'; g.fillStyle = q; g.fillRect(-140, -140, 280, 280); g.globalCompositeOperation = 'source-over'; }
    if (p.beard) { g.globalAlpha = .85; g.fillStyle = p.hair; g.beginPath(); g.moveTo(-100, 8); g.bezierCurveTo(-78, 40, -60, 34, -44, 44); g.bezierCurveTo(-20, 30, 20, 30, 44, 44); g.bezierCurveTo(60, 34, 78, 40, 100, 8); g.lineTo(110, 130); g.lineTo(-110, 130); g.fill(); g.globalAlpha = 1; }
    g.globalAlpha = .38; g.fillStyle = '#ff6b5e'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 58 + hx, 44 + hy, 22, 14, 0, 0, TAU); g.fill(); } g.globalAlpha = 1;
    g.restore();
    g.save(); g.translate(hx, hy);
    // eyes
    const bl = Math.max(blinkAt(t, sd), 0), lid = Math.max(e.lid, bl), wd = 1 + (e.wide || 0);
    for (const s of [-1, 1]) { const ex = s * 40, ey = 2, rx = 23 * (1 + (wd - 1) * .7), ry = 29 * wd;
      if (e.bags > .3) { g.globalAlpha = .5 * e.bags; curve(g, [ex - 20, ey + ry + 6, ex, ey + ry + 18, ex + 20, ey + ry + 6], '#7a3f5a', 6); g.globalAlpha = 1; }
      if (lid > .82) { const up = e.mc > .5 ? -1 : 1; curve(g, [ex - 24, ey + 4, ex, ey + 4 + 20 * up, ex + 24, ey + 4], INK, 8); }
      else { g.save(); g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.clip(); const ix = ex + lx * 10, iy = ey + ly * 11;
        g.fillStyle = '#5a2f22'; g.beginPath(); g.arc(ix, iy, 16.5, 0, TAU); g.fill(); g.fillStyle = '#1c0e14'; g.beginPath(); g.arc(ix, iy, 9.5, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ix - 6, iy - 7, 5.5, 0, TAU); g.arc(ix + 6, iy + 6, 2.6, 0, TAU); g.fill();
        const cut = ey - ry + lid * ry * 1.9; g.fillStyle = p.skin; g.fillRect(ex - 40, ey - ry - 10, 80, cut - (ey - ry - 10)); g.restore();
        g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, TAU); g.lineWidth = 3; g.strokeStyle = 'rgba(42,24,56,.55)'; g.stroke();
        const w2 = rx * Math.sqrt(Math.max(.05, 1 - Math.pow((cut - ey) / ry, 2))); curve(g, [ex - w2 - 2, cut + 3, ex, cut - 9 * (1 - lid), ex + w2 + 2, cut + 3], INK, 9);
        if (p.fem) line(g, [[ex + s * (w2 + 1), cut + 2], [ex + s * (w2 + 13), cut - 8]], INK, 6); }
      // brows
      const by = -46 - e.bh - (e.side && s > 0 ? e.side : 0), tilt = e.bt * 15; curve(g, [ex - s * 24, by - tilt, ex, by - 12 + tilt * .1, ex + s * 26, by + tilt * .8], p.old ? '#cfc6d2' : p.hair, p.fem ? 9 : 12);
    }
    if (p.glasses) { for (const s of [-1, 1]) ell(g, s * 40, 4, 33, 33, 'rgba(255,255,255,.14)', 6, '#5b4a66'); line(g, [[-8, 2], [8, 2]], '#5b4a66', 6); }
    curve(g, [-3, 22, 12, 40, -7, 42], p.dark, 7);
    if (p.mous) shape(g, () => { g.moveTo(-40, 62); g.quadraticCurveTo(-18, 40, 0, 52); g.quadraticCurveTo(18, 40, 40, 62); g.quadraticCurveTo(0, 60, -40, 62); }, p.old ? '#efe9ef' : p.hair, 5);
    // mouth
    const my = 72, mw = e.mw, c = e.mc * 17, wob = (e.wob || 0) * Math.sin(t * 16) * 3;
    if (e.mo > .06) { const op = e.mo * 34; g.save(); const m = () => { g.moveTo(-mw / 2, my - c * .5); g.quadraticCurveTo(0, my - c * .5 + (c > 0 ? 2 : -10), mw / 2, my - c * .5); g.bezierCurveTo(mw / 2, my + op * 1.15, -mw / 2, my + op * 1.15, -mw / 2, my - c * .5); }; g.beginPath(); m(); g.fillStyle = '#6b1f36'; g.fill(); g.clip(); g.fillStyle = '#ff7a86'; g.beginPath(); g.ellipse(0, my + op * .95, mw * .32, op * .42, 0, 0, TAU); g.fill(); if (e.mc > .3) { g.fillStyle = '#fff'; g.fillRect(-mw / 2, my - c * .5 - 4, mw, 11); } g.restore(); shape(g, m, null, 7); }
    else curve(g, [-mw / 2, my - c * .55 + wob, 0, my + c, mw / 2, my - c * .55 - wob], INK, 8);
    g.restore();
    // front hair
    const HL = () => { g.save(); g.globalAlpha = .22; curve(g, [-58, -86, -20, -112, 30, -106], '#fff', 9); g.restore(); };
    if (p.hs === 'long' || p.hs === 'pony' || p.hs === 'bun') { shape(g, () => { g.moveTo(-102, -4); g.bezierCurveTo(-122, -152, 122, -152, 102, -4); g.bezierCurveTo(94, -52, 62, -82, 8 + hx, -84); g.bezierCurveTo(-46, -78, -92, -50, -102, -4); }, p.hair); HL(); }
    if (p.hs === 'short') { shape(g, () => { g.moveTo(-101, -14); g.bezierCurveTo(-128, -160, 128, -168, 101, -14); g.bezierCurveTo(92, -40, 88, -56, 70, -66); g.bezierCurveTo(40, -50, 6, -62, -14, -74); g.bezierCurveTo(-36, -52, -74, -56, -84, -48); g.quadraticCurveTo(-98, -34, -101, -14); }, p.hair); HL(); }
    if (p.hs === 'kid') { shape(g, () => { g.moveTo(-100, -16); g.bezierCurveTo(-126, -140, -60, -152, -34, -134); g.lineTo(-22, -160); g.lineTo(4, -136); g.lineTo(28, -158); g.lineTo(40, -132); g.bezierCurveTo(112, -140, 118, -70, 100, -16); g.bezierCurveTo(90, -56, 60, -72, 34, -62); g.lineTo(14, -80); g.lineTo(-12, -60); g.lineTo(-34, -78); g.bezierCurveTo(-70, -66, -92, -48, -100, -16); }, p.hair); HL(); }
    if (p.hs === 'bald') for (const s of [-1, 1]) shape(g, () => { g.moveTo(s * 100, 14); g.bezierCurveTo(s * 126, -40, s * 104, -84, s * 72, -88); g.bezierCurveTo(s * 88, -60, s * 86, -30, s * 100, 14); }, p.hair, 6);
    if (o.sweat) { const q = (t * .8) % 1; al(g, 1 - q, () => shape(g, () => { const X = 82, Y = -46 + q * 60; g.moveTo(X, Y - 20); g.bezierCurveTo(X + 18, Y + 6, X + 10, Y + 20, X, Y + 20); g.bezierCurveTo(X - 10, Y + 20, X - 18, Y + 6, X, Y - 20); }, '#8fe0ff', 5)); }
  };
  const limb = (g, a, b, c, w, up, lo) => { line(g, [a, b, c], INK, w + 13); line(g, [b, c], lo, w); line(g, [a, b], up, w + 1); };
  const ik = (s, h, l1, l2, dir) => { const dx = h[0] - s[0], dy = h[1] - s[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 2) || 1, a = Math.atan2(dy, dx), k = Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), q = a + dir * k; return [[s[0] + Math.cos(q) * l1, s[1] + Math.sin(q) * l1], [s[0] + Math.cos(a) * d, s[1] + Math.sin(a) * d]]; };
  const hand = ST.hand = (g, x, y, r, skin, flip = 1) => at(g, x, y, [flip, 1], r, () => { ell(g, 0, 0, 27, 25, skin, 7); for (let i = 0; i < 3; i++) line(g, [[10 + i * 2, -12 + i * 11], [23, -12 + i * 11]], INK, 4); ell(g, -10, -22, 10, 15, skin, 6, INK, -.5); g.fillStyle = skin; g.beginPath(); g.arc(-7, -9, 13, 0, TAU); g.fill(); });
  /* person: origin = base of the neck. scale 1 => head 200 px wide. o: {exp, look, tilt, L:[x,y], R:[x,y] hand targets (person space), legs:'stand'|'none'|'run'|'sit', ph, t, seed, under, noBody, prop(g): drawn before the front hand, frontArms} */
  ST.person = (g, x, y, s, who, o = {}) => at(g, x, y, s, o.lean || 0, () => {
    const p = typeof who === 'string' ? Object.assign({}, WHO[who], o.wear || {}) : who, t = o.t || 0, br = Math.sin(t * 2.1 + (o.seed || 1)) * 3, SL = [-92, 44 + br], SR = [92, 44 + br], long = !!o.sleeve;
    const legs = o.legs || 'none', hip = 318;
    const leg = (hx, kx, ky, fx, fy) => { limb(g, [hx, hip], [kx, ky], [fx, fy], 50, p.legs, p.legs); shape(g, () => { g.moveTo(fx - 28, fy + 6); g.lineTo(fx + 30, fy + 6); g.quadraticCurveTo(fx + 58, fy + 36, fx + 40, fy + 40); g.lineTo(fx - 28, fy + 40); g.closePath(); }, '#4b2c3f', 7); };
    if (legs === 'stand') { leg(-38, -40, 450, -42, 580); leg(38, 42, 450, 40, 580); }
    if (legs === 'run') { const ph = o.ph || 0; for (const d of [Math.PI, 0]) { const a = Math.sin(ph + d), b = Math.max(0, Math.cos(ph + d)); leg(d ? -20 : 20, 20 + a * 74, 430 - b * 26, a * 110 - b * 66, 560 - b * 80); } }
    if (legs === 'sit') { leg(-40, -92, 372, -88, 540); leg(40, 92, 372, 90, 540); }
    const arm = (S, T, side) => { const [E, HN] = ik(S, T, 142, 134, o['bend' + side] ?? ((side === 'L' ? 1 : -1) * (T[1] < 30 && Math.abs(T[0]) > 110 ? -1 : 1))); const low = long ? p.top : p.skin; limb(g, S, E, HN, 42, p.top, low); if (!long) { const k = .62, m = [lerp(S[0], E[0], k), lerp(S[1], E[1], k)]; line(g, [[m[0] - 1, m[1]], E], INK, 55); line(g, [m, E, HN], p.skin, 42); line(g, [S, m], INK, 56); line(g, [S, m], p.top, 44); } hand(g, HN[0], HN[1], o['rot' + side] || 0, p.skin, side === 'L' ? -1 : 1); };
    const LT = o.L || [-128, 296 + br], RT = o.R || [128, 296 + br], fr = q => o.frontArms || q[1] < 60;
    if (p.hs === 'long') at(g, 0, -132 + br * .6, 1, o.tilt || 0, () => backHair(g, p, t, o.seed || 1));
    // neck + torso
    if (!fr(LT) && o.behindL) arm(SL, LT, 'L'); if (!fr(RT) && o.behindR) arm(SR, RT, 'R');
    shape(g, () => { g.moveTo(-34, -52); g.lineTo(34, -52); g.lineTo(38, 30); g.lineTo(-38, 30); g.closePath(); }, p.dark);
    const tor = () => { g.moveTo(-46, 6 + br); g.bezierCurveTo(-96, 14 + br, -126, 34 + br, -122, 84); g.lineTo(p.fem ? -84 : -100, 210); g.lineTo(p.fem ? -112 : -98, 340); g.quadraticCurveTo(0, 358, p.fem ? 112 : 98, 340); g.lineTo(p.fem ? 84 : 100, 210); g.lineTo(122, 84); g.bezierCurveTo(126, 34 + br, 96, 14 + br, 46, 6 + br); g.quadraticCurveTo(0, 62 + br, -46, 6 + br); };
    shape(g, tor, p.top); g.save(); g.beginPath(); tor(); g.clip(); g.globalAlpha = .5; g.fillStyle = p.top2; g.beginPath(); g.moveTo(40, 0); g.quadraticCurveTo(66, 180, 20, 360); g.lineTo(200, 360); g.lineTo(200, 0); g.fill(); g.globalAlpha = 1; if (p.fem) { g.globalAlpha = .8; curve(g, [-50, 20, 0, 92, 50, 20], '#fff3', 0); } g.restore();
    curve(g, [-46, 6 + br, 0, 62 + br, 46, 6 + br], p.top2, 9);
    if (!fr(LT) && !o.behindL) arm(SL, LT, 'L'); if (!fr(RT) && !o.behindR) arm(SR, RT, 'R');
    at(g, 0, -132 + br * .6, p.kid ? 1.12 : 1, o.tilt || 0, () => head(g, p, o.exp || 'calm', Object.assign({ hairDone: 1 }, o))); if (o.hat) at(g, 0, -132 + br * .6, 1, o.tilt || 0, () => ST.hat(g, o.hat, (o.look || [0])[0] * 6));
    if (fr(LT)) arm(SL, LT, 'L'); if (o.prop) o.prop(g); if (fr(RT)) arm(SR, RT, 'R');
  });

  // ---------- objects ----------
  ST.phone = (g, x, y, s, r, screen, o = {}) => at(g, x, y, s, r, () => { rect(g, -150 + 10, -290 + 14, 300, 580, 46, 'rgba(30,12,40,.35)', 0); rect(g, -150, -290, 300, 580, 46, o.body || '#2b2140', 8); g.save(); g.beginPath(); g.roundRect(-134, -272, 268, 544, 34); g.clip(); g.fillStyle = o.bg || '#e9f6ee'; g.fillRect(-134, -272, 268, 544); if (screen) screen(g); g.restore(); rect(g, -40, -266, 80, 16, 8, '#1c1330', 0); });
  ST.phoneBack = (g, x, y, s, r, col = '#2b2140') => at(g, x, y, s, r, () => { rect(g, -34, -62, 68, 124, 14, col, 7); ell(g, -14, -42, 8, 8, '#6f6390', 0); });
  ST.msg = (g, x, y, w, h, col, tail) => { g.beginPath(); g.roundRect(x, y, w, h, [22, 22, tail > 0 ? 4 : 22, tail < 0 ? 4 : 22]); g.fillStyle = col; g.fill(); };
  ST.moon = (g, x, y, r) => { glow(g, x, y, r * 3.4, 'rgba(255,240,190,.55)'); ell(g, x, y, r, r, '#fff2c9', 0); g.globalAlpha = .35; ell(g, x - r * .3, y - r * .2, r * .2, r * .2, '#e5cf98', 0); ell(g, x + r * .3, y + r * .3, r * .28, r * .28, '#e5cf98', 0); ell(g, x + r * .25, y - r * .42, r * .12, r * .12, '#e5cf98', 0); g.globalAlpha = 1; };
  ST.stars = (g, t, n, seed, x0, y0, w, h) => { const R = rnd(seed); for (let i = 0; i < n; i++) { const x = x0 + R() * w, y = y0 + R() * h, q = R(), a = .35 + .6 * Math.abs(Math.sin(t * (1 + q) + q * 9)); g.globalAlpha = a; g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(x, y, 2 + q * 3, 0, TAU); g.fill(); } g.globalAlpha = 1; };
  ST.clock = (g, x, y, r, hrs) => { ell(g, x, y, r, r, '#fff5df', 9); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(g, [[x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78], [x + Math.sin(a) * r * .88, y - Math.cos(a) * r * .88]], INK, i % 3 ? 4 : 8); } const m = hrs * TAU, h = hrs / 12 * TAU; line(g, [[x, y], [x + Math.sin(h) * r * .46, y - Math.cos(h) * r * .46]], INK, 11); line(g, [[x, y], [x + Math.sin(m) * r * .7, y - Math.cos(m) * r * .7]], '#ff5a4f', 7); ell(g, x, y, 9, 9, INK, 0); };
  ST.cloud = (g, x, y, s, col, lw = 8, t = 0) => at(g, x, y, s, 0, () => { const b = [[-150, 20, 70], [-80, -44, 84], [20, -70, 100], [116, -20, 80], [160, 36, 58], [40, 40, 90], [-60, 44, 84]].map((q, i) => [q[0], q[1], q[2] + Math.sin(t * 2 + i) * 4]); if (lw) for (const q of b) ell(g, q[0], q[1], q[2] + lw * .6, q[2] + lw * .6, INK, 0); for (const q of b) ell(g, q[0], q[1], q[2], q[2], col, 0); });
  ST.tree = (g, x, y, s, col = '#3f9b57', t = 0) => at(g, x, y, s, 0, () => { poly(g, [[-20, 0], [-12, -170], [12, -170], [22, 0]], '#7a4a34'); const q = Math.sin(t * 1.3 + x) * 5; for (const [a, b, r] of [[-62, -190, 74], [62, -196, 72], [0, -262, 88], [0, -186, 74]]) ell(g, a + q, b, r + 5, r + 5, INK, 0); for (const [a, b, r] of [[-62, -190, 74], [62, -196, 72], [0, -262, 88], [0, -186, 74]]) ell(g, a + q, b, r, r, col, 0); g.globalAlpha = .25; ell(g, -34 + q, -286, 42, 30, '#fff', 0); g.globalAlpha = 1; });
  ST.palm = (g, x, y, h, lean, t = 0, col = '#2f8f57') => { const tx = x + lean, ty = y - h, sw = Math.sin(t * 1.2 + x) * 12; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * .2, y - h * .55, tx, ty); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 34; g.stroke(); g.strokeStyle = '#9a6a45'; g.lineWidth = 22; g.stroke(); for (let i = 0; i < 9; i++) { const a = -Math.PI + i / 8 * Math.PI + (i % 2) * .1, L = 190 + (i % 3) * 22, ex = tx + Math.cos(a) * L + sw, ey = ty + Math.sin(a) * L * .55 + 66; shape(g, () => { g.moveTo(tx, ty); g.quadraticCurveTo(lerp(tx, ex, .5), Math.min(ty, ey) - 66, ex, ey); g.quadraticCurveTo(lerp(tx, ex, .5), Math.min(ty, ey) - 18, tx, ty + 14); }, i % 2 ? col : ST.mixCol(col, '#123f3a', .25), 6); } for (const d of [-16, 14]) ell(g, tx + d, ty + 18, 15, 17, '#c98a3c', 5); };
  // Kerala-style bus, side view, origin bottom centre, ~900 wide at s=1. win(i,g): draw inside window i
  ST.bus = (g, x, y, s, t, win, col = '#d8362f') => at(g, x, y + Math.sin(t * 17) * 3, s, 0, () => { rect(g, -470, -430, 940, 370, 46, col, 9); rect(g, -470, -190, 940, 46, 0, '#ffd86b', 0); line(g, [[-466, -190], [466, -190]], INK, 6); line(g, [[-466, -144], [466, -144]], INK, 6);
    for (let i = 0; i < 5; i++) { const wx = -430 + i * 164; g.save(); g.beginPath(); g.roundRect(wx, -392, 146, 180, 16); g.fillStyle = '#bfeaf5'; g.fill(); g.clip(); if (win) win(i, g, wx + 73, -212); g.restore(); rect(g, wx, -392, 146, 180, 16, null, 8); } rect(g, 398, -392, 60, 220, 14, '#bfeaf5', 8);
    ell(g, 452, -108, 13, 18, '#fff3b0', 6); for (const wx of [-280, 270]) { ell(g, wx, -56, 66, 66, '#33263f', 9); ell(g, wx, -56, 30, 30, '#cfc6d8', 6); for (let k = 0; k < 4; k++) { const a = t * 9 + k * Math.PI / 2; line(g, [[wx, -56], [wx + Math.cos(a) * 26, -56 + Math.sin(a) * 26]], INK, 5); } } });
  ST.brain = (g, x, y, s, t, col = '#ff9db0') => at(g, x, y, s * (1 + Math.sin(t * 3) * .02), 0, () => { const o = () => { g.moveTo(0, -92); g.bezierCurveTo(46, -128, 104, -100, 108, -58); g.bezierCurveTo(152, -32, 142, 30, 108, 42); g.bezierCurveTo(98, 88, 40, 98, 0, 74); g.bezierCurveTo(-40, 98, -98, 88, -108, 42); g.bezierCurveTo(-142, 30, -152, -32, -108, -58); g.bezierCurveTo(-104, -100, -46, -128, 0, -92); }; shape(g, o, col, 9); const d = '#d9607e'; curve(g, [0, -90, 10, -10, 0, 72], INK, 6); for (const q of [-1, 1]) { curve(g, [q * 28, -84, q * 74, -66, q * 48, -34], d, 8); curve(g, [q * 98, -40, q * 60, -22, q * 88, 6], d, 8); curve(g, [q * 24, -14, q * 58, 10, q * 30, 36], d, 8); curve(g, [q * 92, 34, q * 66, 34, q * 58, 62], d, 8); } g.globalAlpha = .4; ell(g, -52, -78, 22, 12, '#fff', 0, INK, -.4); g.globalAlpha = 1; });
  ST.burst = (g, x, y, t, t0, col = '#ffd23f', n = 12, r = 150) => { const k = seg(t, t0, t0 + .5); if (k <= 0 || k >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * TAU + .2, a0 = lerp(r * .45, r, out(k)), a1 = lerp(r * .6, r * 1.35, out(k)); line(g, [[x + Math.cos(a) * a0, y + Math.sin(a) * a0], [x + Math.cos(a) * a1, y + Math.sin(a) * a1]], col, 12 * (1 - k) + 2); } };

  ST.hat = (g, k, dx = 0) => { g.save(); g.translate(dx, 0);
    if (k === 'sun') { ell(g, 0, -66, 158, 34, '#f0cf8a', 8); shape(g, () => { g.moveTo(-88, -72); g.bezierCurveTo(-92, -170, 92, -170, 88, -72); g.quadraticCurveTo(0, -52, -88, -72); }, '#f7dda0', 8); shape(g, () => { g.moveTo(-90, -84); g.quadraticCurveTo(0, -62, 90, -84); g.lineTo(88, -106); g.quadraticCurveTo(0, -84, -88, -106); g.closePath(); }, '#d8573f', 6); }
    if (k === 'captain') { shape(g, () => { g.moveTo(-122, -70); g.bezierCurveTo(-140, -150, 60, -190, 130, -112); g.quadraticCurveTo(150, -70, 112, -64); g.quadraticCurveTo(0, -92, -122, -70); }, '#8a2340', 8); shape(g, () => { g.moveTo(70, -140); g.bezierCurveTo(120, -230, 190, -200, 176, -130); g.quadraticCurveTo(130, -160, 70, -140); }, '#fff3d6', 6); }
    if (k === 'santa') { shape(g, () => { g.moveTo(-98, -72); g.bezierCurveTo(-70, -190, 60, -210, 150, -120); g.quadraticCurveTo(100, -130, 96, -72); g.closePath(); }, '#e5383b', 8); ell(g, 152, -112, 24, 24, '#fff', 7); rect(g, -112, -92, 224, 38, 19, '#fff', 7); }
    if (k === 'helmet') { shape(g, () => { g.moveTo(-108, -56); g.bezierCurveTo(-116, -176, 116, -176, 108, -56); g.closePath(); }, '#ffc233', 8); rect(g, -124, -68, 248, 24, 12, '#e09a1a', 7); }
    if (k === 'turban') { for (const [x, y, w2, h2, a] of [[0, -92, 118, 50, 0], [-14, -118, 100, 40, -.12], [12, -142, 74, 30, .1]]) ell(g, x, y, w2, h2, '#f4ead2', 7, INK, a); }
    g.restore(); };
  // ancient sign (generic strokes, i 0..11), centred, ~70 px tall
  ST.sign = (g, i, x, y, s = 1, col = '#5a3018', lw = 9) => at(g, x, y, s, 0, () => { const L = (...p) => line(g, p, col, lw), O = (a, b, r) => ell(g, a, b, r, r, null, lw, col); switch (i % 12) {
    case 0: L([-22, 32], [-22, -6]); L([22, 32], [22, -6]); g.beginPath(); g.arc(0, -6, 22, Math.PI, 0); g.strokeStyle = col; g.lineWidth = lw; g.stroke(); L([0, -28], [0, -40]); break;
    case 1: g.beginPath(); g.moveTo(0, -36); g.quadraticCurveTo(30, 0, 0, 24); g.quadraticCurveTo(-30, 0, 0, -36); g.strokeStyle = col; g.lineWidth = lw; g.stroke(); L([-16, 38], [0, 24], [16, 38]); break;
    case 2: for (const q of [-20, 0, 20]) L([q, -30], [q, 32]); break;
    case 3: O(0, 0, 32); L([-32, 0], [32, 0]); L([0, -32], [0, 32]); break;
    case 4: L([0, -34], [0, 36]); L([-28, -18], [0, 4], [28, -18]); L([-28, 10], [0, 32], [28, 10]); break;
    case 5: L([-28, -30], [28, 32]); L([28, -30], [-28, 32]); break;
    case 6: O(0, -20, 13); L([0, -6], [0, 18]); L([-22, 36], [0, 18], [22, 36]); L([-26, 2], [26, 2]); break;
    case 7: L([-28, -30], [-28, 32], [28, 32], [28, -30]); L([-10, -6], [10, -6]); break;
    case 8: L([-30, 0], [0, -32], [30, 0], [0, 34], [-30, 0]); O(0, 0, 7); break;
    case 9: L([-30, -20], [-10, 0], [-30, 20]); L([0, -20], [20, 0], [0, 20]); break;
    case 10: L([-26, 32], [-26, -28], [26, -28], [26, 32]); L([-26, 2], [26, 2]); break;
    default: O(-14, 0, 17); O(16, 0, 17); } });
  // carved stone seal, ~420 square. lit 0..1 per sign via o.lit(i)
  ST.seal = (g, x, y, s, r = 0, o = {}) => at(g, x, y, s, r, () => { rect(g, -204, -196, 420, 420, 46, 'rgba(30,12,40,.35)', 0); rect(g, -210, -210, 420, 420, 44, '#d9b27a', 10); rect(g, -186, -186, 372, 372, 30, '#e9c993', 0); g.globalAlpha = .5; rect(g, -186, 120, 372, 66, 30, '#c99c62', 0); g.globalAlpha = 1;
    for (let i = 0; i < 5; i++) { const k = o.lit ? cl(o.lit(i)) : 0; if (k) glow(g, -132 + i * 66, -112, 74, 'rgba(255,190,60,.95)', k); ST.sign(g, (o.seed || 0) + i * 5, -132 + i * 66, -112, .84, ST.mixCol('#7a4a26', '#d8380f', k), 10); }
    if (!o.noBull) { const c = '#b57b45'; shape(g, () => { g.moveTo(-140, 30); g.bezierCurveTo(-120, -20, -40, 4, 40, -10); g.bezierCurveTo(70, -50, 100, -46, 116, -20); g.lineTo(146, 18); g.quadraticCurveTo(136, 40, 104, 32); g.bezierCurveTo(96, 70, 80, 76, 74, 90); g.lineTo(74, 150); g.lineTo(48, 150); g.lineTo(42, 100); g.lineTo(-70, 100); g.lineTo(-76, 150); g.lineTo(-102, 150); g.lineTo(-110, 88); g.quadraticCurveTo(-146, 70, -140, 30); }, c, 8, '#6b3f1f'); curve(g, [96, -44, 126, -70, 118, -98], '#6b3f1f', 10); ell(g, 112, 0, 5, 5, '#6b3f1f', 0); curve(g, [-138, 34, -164, 70, -152, 118], '#6b3f1f', 8); for (let i = 0; i < 3; i++) curve(g, [40 + i * 14, 0, 54 + i * 14, 34, 44 + i * 12, 66], '#6b3f1f', 5); } });
  // magnifying glass: fn draws the lens content (clipped)
  ST.magnify = (g, x, y, r, rot, fn, col = '#d8573f') => { g.save(); g.translate(x, y); g.rotate(rot); line(g, [[0, r + 10], [0, r * 2.05]], INK, r * .34); line(g, [[0, r + 14], [0, r * 2.02]], col, r * .22); g.restore(); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = '#e8f7fb'; g.fill(); g.clip(); fn(g); g.globalAlpha = .28; ell(g, x - r * .38, y - r * .45, r * .3, r * .16, '#fff', 0, INK, -.6); g.restore(); ell(g, x, y, r, r, null, r * .2); ell(g, x, y, r, r, null, r * .1, '#ffd86b'); };
  ST.sea = (g, y, t, cols = ['#2f9fc0', '#2483ab', '#1b6a94'], amp = 16) => cols.forEach((c, i) => { const yy = y + i * 90; shape(g, () => { g.moveTo(-500, 2600); g.lineTo(-500, yy); for (let x = -500; x <= 1600; x += 50) g.lineTo(x, yy + Math.sin(x * .012 + t * (1.4 + i * .3) + i * 2) * amp + Math.sin(x * .03 + t * 2) * amp * .3); g.lineTo(1600, 2600); }, c, 7); g.globalAlpha = .35; for (let k = 0; k < 7; k++) { const x = ((k * 310 + i * 130 + t * 40 * (i + 1)) % 2100) - 450; curve(g, [x, yy + 46, x + 40, yy + 34, x + 84, yy + 46], '#fff', 7); } g.globalAlpha = 1; });
  ST.ship = (g, x, y, s, t, o = {}) => at(g, x, y + Math.sin(t * 1.5) * 12, s, Math.sin(t * 1.2) * .035, () => { const f = Math.sin(t * 2) * 10; for (const [mx, h, w2] of [[-150, 400, 150], [40, 520, 200], [210, 380, 130]]) { rect(g, mx - 9, -h, 18, h, 4, '#7a4a2c', 7); for (const [yy, k] of [[-h + 40, .8], [-h + 40 + h * .38, 1]]) shape(g, () => { const a = w2 * .5 * k, hh = h * .33; g.moveTo(mx - a, yy); g.lineTo(mx + a, yy); g.quadraticCurveTo(mx + a + 46 + f, yy + hh * .5, mx + a, yy + hh); g.quadraticCurveTo(mx, yy + hh - 26, mx - a, yy + hh); g.quadraticCurveTo(mx - a + 46 + f, yy + hh * .5, mx - a, yy); }, '#fff3d9', 7); poly(g, [[mx, -h], [mx + 60 + f, -h - 20], [mx, -h - 40]], o.flag || '#e5533d', 6); }
    shape(g, () => { g.moveTo(-320, -70); g.lineTo(-220, -10); g.lineTo(230, -10); g.lineTo(330, -110); g.quadraticCurveTo(320, 90, 220, 130); g.lineTo(-210, 130); g.quadraticCurveTo(-300, 80, -320, -70); }, '#9a5a37', 9); line(g, [[-296, 20], [306, 20]], '#ffd86b', 12); for (let i = 0; i < 6; i++) ell(g, -190 + i * 74, 66, 15, 15, '#3d2338', 5); });
  ST.coin = (g, x, y, r, a = 0, col = '#ffc93c') => at(g, x, y, [Math.max(.15, Math.abs(Math.cos(a))), 1], 0, () => { ell(g, 0, 0, r, r, col, r * .16); ell(g, 0, 0, r * .66, r * .66, null, r * .1, '#c98a12'); });
  ST.gift = (g, x, y, s, col = '#e5383b', rib = '#ffd23f') => at(g, x, y, s, 0, () => { rect(g, -90, -130, 180, 130, 12, col, 8); rect(g, -16, -130, 32, 130, 0, rib, 6); rect(g, -104, -168, 208, 48, 12, col, 8); rect(g, -16, -168, 32, 48, 0, rib, 6); for (const d of [-1, 1]) ell(g, d * 32, -192, 32, 20, rib, 7, INK, d * -.5); ell(g, 0, -182, 13, 13, rib, 6); });
  ST.star5 = (g, x, y, r, col = '#ffd23f', lw = 7, rot = 0) => { const p = []; for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .46 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } poly(g, p, col, lw); };
  ST.lights = (g, x0, y0, x1, y1, sag, n, t) => { curve(g, [x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1], '#2a1838', 6); for (let i = 0; i <= n; i++) { const k = i / n, x = (1 - k) * (1 - k) * x0 + 2 * k * (1 - k) * (x0 + x1) / 2 + k * k * x1, y = (1 - k) * (1 - k) * y0 + 2 * k * (1 - k) * ((y0 + y1) / 2 + sag * 2) + k * k * y1, c = ['#ff5d73', '#ffd23f', '#5fd38d', '#6fc3ff'][i % 4], on = .5 + .5 * Math.sin(t * 5 + i * 2); glow(g, x, y + 20, 70, c, .35 + on * .6); ell(g, x, y + 20, 12, 17, c, 5); } };
  // Kerala tiled house, origin bottom centre, ~700 wide
  ST.house = (g, x, y, s, o = {}) => at(g, x, y, s, 0, () => { rect(g, -300, -260, 600, 260, 6, o.wall || '#fff1d2', 9); rect(g, -330, -26, 660, 40, 8, '#b9584a', 8); rect(g, -56, -200, 112, 176, 8, o.door || '#8a4a2e', 8); for (const d of [-1, 1]) { rect(g, d * 176 - 52, -190, 104, 100, 8, o.lit ? '#ffe08a' : '#8fd0e0', 8); line(g, [[d * 176, -190], [d * 176, -90]], INK, 6); if (o.lit) glow(g, d * 176, -140, 170, 'rgba(255,210,110,.7)'); } for (const px of [-270, -110, 110, 270]) rect(g, px - 11, -260, 22, 246, 4, '#fff8e8', 6); poly(g, [[-380, -240], [-230, -440], [230, -440], [380, -240]], o.roof || '#d8573f', 9); g.save(); g.globalAlpha = .4; for (let i = -5; i <= 5; i++) line(g, [[i * 44, -436], [i * 70, -246]], '#8c2f2a', 6); g.restore(); rect(g, -244, -462, 488, 32, 12, '#b9433a', 7); });
  ST.rays = (g, x, y, n, t, col = 'rgba(255,255,255,.08)') => { for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .06, b = a + TAU / n * .5; poly(g, [[x, y], [x + Math.cos(a) * 2200, y + Math.sin(a) * 2200], [x + Math.cos(b) * 2200, y + Math.sin(b) * 2200]], col, 0); } };
  ST.stamp = (g, s, x, y, t, t0, o = {}) => { const k = seg(t, t0, t0 + .16); if (k <= 0) return; const z = o.size || 70, w = tw(g, s, z) + z, h = z * 1.7; al(g, k, () => at(g, x, y, lerp(2.2, 1, out(k)), o.rot ?? -.09, () => { rect(g, -w / 2, -h / 2, w, h, 16, o.bg || '#fff', 16, o.col || '#e5383b'); text(g, s, 0, z * .08, { size: z, col: o.col || '#e5383b', stroke: 0 }); })); };

  // ---------- finish: soft top scrim for the title, vignette, paper grain, series badge ----------
  let grain = null, vig = null;
  ST.finish = (g, t, o = {}) => { if (!grain) { grain = mk(256, 256); const x = grain.getContext('2d'), im = x.createImageData(256, 256), R = rnd(9); for (let i = 0; i < im.data.length; i += 4) { const v = 96 + R() * 64; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } x.putImageData(im, 0, 0);
      vig = mk(W, H); const v = vig.getContext('2d'), q = v.createRadialGradient(540, 900, 620, 540, 900, 1250); q.addColorStop(0, 'rgba(24,8,40,0)'); q.addColorStop(1, `rgba(24,8,40,${o.vig ?? .34})`); v.fillStyle = q; v.fillRect(0, 0, W, H); const u = v.createLinearGradient(0, 0, 0, 760); u.addColorStop(0, `rgba(24,8,40,${o.scrim ?? .42})`); u.addColorStop(.6, `rgba(24,8,40,${(o.scrim ?? .42) * .6})`); u.addColorStop(1, 'rgba(24,8,40,0)'); v.fillStyle = u; v.fillRect(0, 0, W, 760); }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(vig, 0, 0); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .3; g.fillStyle = g.createPattern(grain, 'repeat'); g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    if (o.badge) { const z = 34, w = tw(g, o.badge, z) + 44; rect(g, 1010 - w, 150, w, 60, 30, '#ffd23f', 6); text(g, o.badge, 1010 - w / 2, 183, { size: z, col: INK, stroke: 0 }); }
    if (o.fade) { g.globalAlpha = cl(o.fade); g.fillStyle = o.fadeCol || '#fff'; g.fillRect(0, 0, W, H); } g.restore(); };
})();

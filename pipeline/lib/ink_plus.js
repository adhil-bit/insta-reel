// ink_plus.js: NBX, the "ink notebook plus" kit. Built ON TOP of NB (scenes.js); nothing in NB/SK changes.
// Design plan and recipes: docs/design-plan-fable.md. Demo jobs: jobs/demo-nbx-mystery, jobs/demo-nbx-psych.
//
//   NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION;
//   const S = NBX.scene({ seed: 3, wipeIn: true, wipeOut: true, tone: ['#26303a', 0.5] });
//   S.cam([[0, 540, 1000, 1], [D, 600, 960, 1.14]]);                  // paper camera: [time, lookAtX, lookAtY, zoom]
//   const far = S.layer(0.35), mid = S.layer(1), near = S.layer(1.7); // parallax depth (0 = pinned, 1 = hero, >1 = foreground)
//   far.ridge(1050, 120, 'rgba(27,27,27,0.25)', { t0: 0, dur: 1 });
//   mid.ink(0.1, 1.6, b => NBX.house(b, 540, 1300, 1.1));             // drawn live by the brush from 0.1 s to 1.6 s
//   near.ink(0.8, 1.8, b => NBX.palm(b, 140, 1480, 1.2), { pivot: [140, 1480], sway: 0.014 });  // idle sway afterwards
//   mid.live((g, t) => NBX.flame(g, 540, 1180, 1, t));                // per-frame extras, in the layer's space
//   window.renderFrame = t => S.render(g, t, (g, t) => { NB.stamp(g, 'രഹസ്യം', 540, 700, NB.cl((t - 2) / .3)); });
//
// Rules: every value comes from t (no state between frames, frames may be rendered in any order). Finished ink is cached
// on small offscreen canvases, so a frame after the brush stops costs a handful of drawImage calls.
// Keep key drawing inside NBX.SAFE (y 600..1450); washes and ridges may bleed outside.
const NBX = (() => {
  const PI = Math.PI, TAU = PI * 2;
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, u) => a + (b - a) * u;
  const eio = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, eout = u => 1 - Math.pow(1 - u, 3);
  const back = u => { const c = 1.70158; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
  const rng = seed => { let s = (Math.floor(seed) % 2147483646) + 1; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const SAFE = { x0: 70, x1: 1010, y0: 600, y1: 1450 };
  const st = () => NB.style;
  const colOf = c => c == null ? st().ink : c === 'accent' ? st().accent : c === 'paper' ? st().bg : c === 'gray' ? 'rgba(40,36,32,0.42)' : c === 'pale' ? 'rgba(40,36,32,0.2)' : c;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w)); c.height = Math.max(2, Math.ceil(h)); return c; };

  // ------------------------------------------------------------------ geometry helpers
  function dens(pts, step = 14) { const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return out; }
  function chaikin(pts, it = 3, closed = false) { for (let k = 0; k < it; k++) { const o = closed ? [] : [pts[0]], n = pts.length, m = closed ? n : n - 1;
    for (let i = 0; i < m; i++) { const a = pts[i], b = pts[(i + 1) % n]; o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); }
    if (!closed) o.push(pts[n - 1]); pts = o; } return pts; }
  const ell = (cx, cy, rx, ry, a0 = 0, a1 = TAU, n = 26) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; };

  // ------------------------------------------------------------------ builder: records strokes / fills / text
  function builder(seed = 7) {
    const R = rng(seed), items = []; let M = [1, 0, 0, 1, 0, 0]; const stack = [];
    const tp = (x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
    const k = () => Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2]));
    function stroke(pts, o = {}) { let P = dens(pts.map(p => tp(p[0], p[1])), 14); const amp = o.amp ?? 1.5, p1 = R() * TAU, p2 = R() * TAU;
      P = P.map(([x, y], i) => [x + Math.sin(i * .33 + p1) * amp + (R() - .5) * amp * .5, y + Math.cos(i * .29 + p2) * amp + (R() - .5) * amp * .5]);
      let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      items.push({ k: 's', pts: P, L: Math.max(L, 1), w: Math.max(2, (o.w ?? 5) * (o.abs ? 1 : Math.max(.6, k()))), col: o.col ?? null, prof: o.prof ?? 'brush', dash: o.dash, ph: p1 }); return b; }
    const b = {
      items, R,
      push(x = 0, y = 0, s = 1, rot = 0, flip = 1) { stack.push(M); const c = Math.cos(rot), sn = Math.sin(rot), a = c * s * flip, bb = sn * s * flip, cc = -sn * s, d = c * s;
        M = [M[0] * a + M[2] * bb, M[1] * a + M[3] * bb, M[0] * cc + M[2] * d, M[1] * cc + M[3] * d, M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]; return b; },
      pop() { M = stack.pop() || [1, 0, 0, 1, 0, 0]; return b; },
      pt(x, y) { return tp(x, y); }, scale: k,
      line(x1, y1, x2, y2, o) { return stroke([[x1, y1], [x2, y2]], o); },
      poly(pts, o) { return stroke(pts, o); },
      curve(pts, o) { return stroke(chaikin(pts, 3), o); },
      loop(pts, o) { const c = chaikin(pts, 3, true); c.push(c[0]); return stroke(c, o); },
      rect(x, y, w, h, o) { return stroke([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y - 1]], o); },
      arc(cx, cy, rx, a0, a1, o, ry) { return stroke(ell(cx, cy, rx, ry ?? rx, a0, a1), o); },
      circle(cx, cy, r, o, ry) { return stroke(ell(cx, cy, r, ry ?? r, -1.7, 4.75), o); },
      fill(pts, o = {}) { let P = (o.smooth ? chaikin(pts, 3, true) : pts).map(p => tp(p[0], p[1])); let cx = 0, cy = 0; P.forEach(p => { cx += p[0]; cy += p[1]; }); cx /= P.length; cy /= P.length;
        let rad = 1; P.forEach(p => { rad = Math.max(rad, Math.hypot(p[0] - cx, p[1] - cy)); });
        items.push({ k: 'f', pts: P, col: o.col ?? null, a: o.a ?? 1, cx, cy, rad, L: o.L ?? Math.min(360, 60 + rad * .9) }); return b; },
      disc(cx, cy, r, o = {}, ry) { return b.fill(ell(cx, cy, r, ry ?? r, 0, TAU, 22).slice(0, -1), o); },
      box(x, y, w, h, o) { return b.fill([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o); },
      text(t, x, y, o = {}) { const p = tp(x, y); items.push({ k: 't', txt: t, x: p[0], y: p[1], size: (o.size ?? 52) * k(), col: o.col ?? null, font: o.font ?? 'Chilanka, Hand', weight: o.weight ?? '', align: o.align ?? 'center', rot: o.rot ?? 0, L: o.L ?? 120 }); return b; },
      hatch(x, y, w, h, n = 12, o = {}) { const dx = o.dx ?? 22, dy = o.dy ?? 12; for (let i = 0; i < n; i++) { const px = x + R() * w, py = y + R() * h; stroke([[px, py], [px + dx, py + dy]], { w: 3, amp: .8, prof: 'flat', ...o }); } return b; },
      scribble(x, y, w, o = {}) { const p = [], n = Math.max(4, Math.round(w / 16)); for (let i = 0; i <= n; i++) p.push([x + w * i / n, y + (i % 2 ? -1 : 1) * (o.h ?? 5) * (.5 + R())]); return stroke(p, { w: 3, amp: .6, prof: 'flat', ...o }); },
      wait(L = 200) { items.push({ k: 'w', L }); return b; },      // a pause in the brush (timing only)
    };
    return b;
  }

  // ------------------------------------------------------------------ painting
  const PROF = { brush: u => .38 + .9 * Math.pow(Math.sin(PI * cl(u * 1.03)), .8), flat: () => 1, root: u => 1.25 - .7 * u, tip: u => 1.05 - .85 * u, swell: u => .45 + .8 * u };
  function paint(g, it, len, v = 0) {
    if (len <= 0 || it.k === 'w') return null;
    if (it.k === 't') { const a = cl(len / it.L); g.save(); g.globalAlpha *= a; g.fillStyle = colOf(it.col); g.font = `${it.weight} ${it.size}px ${it.font}`; g.textAlign = it.align; if (it.rot) { g.translate(it.x, it.y); g.rotate(it.rot); g.fillText(it.txt, 0, 0); } else g.fillText(it.txt, it.x, it.y); g.restore(); return a < 1 ? [it.x, it.y] : null; }
    if (it.k === 'f') { const p = cl(len / it.L), jx = v ? 1.1 : 0; g.save(); if (p < 1) { g.beginPath(); const r = it.rad * 1.12 * eout(p) + 3; for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU, rr = r * (1 + .1 * Math.sin(a * 5 + it.cx)); i ? g.lineTo(it.cx + Math.cos(a) * rr, it.cy + Math.sin(a) * rr) : g.moveTo(it.cx + rr, it.cy); } g.clip(); }
      g.globalAlpha *= it.a * (.35 + .65 * p); g.fillStyle = colOf(it.col); g.beginPath(); it.pts.forEach((q, i) => i ? g.lineTo(q[0] + jx, q[1] - jx * .6) : g.moveTo(q[0] + jx, q[1] - jx * .6)); g.closePath(); g.fill(); g.restore(); return p < 1 ? [it.cx, it.cy] : null; }
    const P = it.pts, n = P.length, f = PROF[it.prof] || PROF.brush, ph = it.ph; g.strokeStyle = colOf(it.col); g.lineCap = 'round'; g.lineJoin = 'round';
    const X = i => P[i][0] + (v ? Math.sin(i * .21 + ph * 3) * 1.25 : 0), Y = i => P[i][1] + (v ? Math.cos(i * .17 + ph * 5) * 1.25 : 0);
    let d = 0, tip = [X(0), Y(0)];
    if (it.prof === 'flat' || it.dash) { g.lineWidth = it.w; g.setLineDash(it.dash ? (it.dash === true ? [5, 16] : it.dash) : []); g.beginPath(); g.moveTo(tip[0], tip[1]);
      for (let i = 1; i < n; i++) { const ax = X(i - 1), ay = Y(i - 1), bx = X(i), by = Y(i), l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
        if (d + l > len) { const q = (len - d) / l; tip = [ax + (bx - ax) * q, ay + (by - ay) * q]; g.lineTo(tip[0], tip[1]); break; } g.lineTo(bx, by); d += l; tip = [bx, by]; }
      g.stroke(); g.setLineDash([]); return tip; }
    for (let i = 1; i < n; i++) { const ax = X(i - 1), ay = Y(i - 1); let bx = X(i), by = Y(i); const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), over = d + l > len;
      if (over) { const q = (len - d) / l; bx = ax + (bx - ax) * q; by = ay + (by - ay) * q; }
      g.lineWidth = Math.max(1.2, it.w * f(i / n) * (1 + .1 * Math.sin(i * .9 + ph))); g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); tip = [bx, by]; if (over) break; d += l; }
    return tip;
  }
  function paintAll(g, items, v = 0) { for (const it of items) paint(g, it, it.L, v); }
  function bbox(items, pad = 26) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const add = (x, y, r) => { x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r); };
    for (const it of items) { if (it.k === 's') it.pts.forEach(p => add(p[0], p[1], it.w)); else if (it.k === 'f') it.pts.forEach(p => add(p[0], p[1], 2)); else if (it.k === 't') add(it.x, it.y, it.size * Math.max(2, it.txt.length * .55)); }
    if (x0 > x1) return [0, 0, 2, 2]; x0 = Math.max(-700, Math.floor(x0 - pad)); y0 = Math.max(-500, Math.floor(y0 - pad)); return [x0, y0, Math.min(1780, Math.ceil(x1 + pad)) - x0, Math.min(2420, Math.ceil(y1 + pad)) - y0]; }
  // draw a builder callback straight away (for things that move every frame: walkers, hands, props)
  function now(g, fn, seed = 5) { const b = builder(seed); fn(b); paintAll(g, b.items, 0); }

  // ------------------------------------------------------------------ scene: layers, camera, caches, wipes
  function scene(o = {}) {
    const seed = o.seed ?? 1, layers = [], Rw = rng(seed * 31 + 7); let camKeys = null, shakes = [], gid = 0, toneC = null;
    const S = {
      opt: { ghost: o.ghost ?? 0.1, boil: o.boil ?? true, boilFps: o.boilFps ?? 5, wipeIn: o.wipeIn ?? false, wipeOut: o.wipeOut ?? false, wipeDur: o.wipeDur ?? 0.2, tone: o.tone ?? null, pen: o.pen ?? true },
      cam(keys) { camKeys = keys; return S; },                    // [[t, lookAtX, lookAtY, zoom], ...]
      shake(t0, amp = 14, dur = .45) { shakes.push([t0, amp, dur]); return S; },
      camAt(t) { let x = 540, y = 1000, z = 1; if (camKeys && camKeys.length) { const K = camKeys; if (t <= K[0][0]) [, x, y, z] = K[0]; else if (t >= K[K.length - 1][0]) [, x, y, z] = K[K.length - 1];
          else for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const u = (K[i][4] === 'out' ? eout : eio)((t - K[i - 1][0]) / Math.max(.001, K[i][0] - K[i - 1][0])); x = mix(K[i - 1][1], K[i][1], u); y = mix(K[i - 1][2], K[i][2], u); z = mix(K[i - 1][3], K[i][3], u); break; } }
        for (const [t0, amp, dur] of shakes) { const u = (t - t0) / dur; if (u > 0 && u < 1) { const e = amp * Math.pow(1 - u, 2); x += Math.sin(u * 38) * e; y += Math.cos(u * 31) * e * .7; } }
        return { x, y, z }; },
      layer(depth = 1) { const nodes = [];
        const Lr = { depth, nodes,
          ink(t0, t1, fn, motion) { const b = builder(seed * 101 + (++gid) * 13); fn(b); const n = { type: 'ink', id: gid, items: b.items, t0, t1, m: motion || null, cache: [], pen: !(motion && motion.pen === false), tot: b.items.reduce((s, it) => s + it.L, 0) }; n.bb = bbox(b.items); nodes.push(n); return n; },
          wash(shape, col, a = .5, w = {}) { nodes.push({ type: 'wash', shape, col, a, t0: w.t0 ?? 0, dur: w.dur ?? .8, blur: w.blur ?? 16, seed: Rw() * 1e6, m: w.m || null, flat: !!w.flat }); return Lr; },
          ridge(y0, amp, col, w = {}) { nodes.push({ type: 'ridge', y0, amp, col, t0: w.t0 ?? 0, dur: w.dur ?? .8, seed: w.seed ?? Math.floor(Rw() * 90) + 2, depth: w.depth ?? 170, freq: w.freq ?? 170 }); return Lr; },
          live(fn, m) { nodes.push({ type: 'live', fn, m: m || null }); return Lr; } };   // m: share a motion spec ({ pivot, sway, bob, t1 }) with an ink group
        layers.push(Lr); return Lr; },
      render(g, t, overlay) {
        NB.paper(g);
        if (S.opt.tone) { if (!toneC) { toneC = mk(W, H); const x = toneC.getContext('2d'), [col, a] = S.opt.tone; x.globalAlpha = a * .3; x.fillStyle = col; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
            const rg = x.createRadialGradient(W / 2, H * .52, H * .18, W / 2, H * .52, H * .72); rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, col); x.globalAlpha = a; x.fillStyle = rg; x.fillRect(0, 0, W, H); }
          g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(toneC, -60, -100, W + 120, H + 200); g.restore(); }
        const cam = S.camAt(t);
        for (const Lr of layers) { const d = Lr.depth, z = Math.max(.2, 1 + (cam.z - 1) * d); g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-(540 + (cam.x - 540) * d), -(1000 + (cam.y - 1000) * d));
          for (const n of Lr.nodes) { if (n.type === 'ink') drawInk(g, n, t, S.opt); else if (n.type === 'wash') drawWash(g, n, t); else if (n.type === 'ridge') drawRidge(g, n, t); else { g.save(); if (n.m) { const mo = motionAt(n.m, t, n.m.t1 ?? 0), pv = n.m.pivot || [540, 1000]; g.globalAlpha *= Math.max(0, mo.a); g.translate(pv[0] + mo.dx, pv[1] + mo.dy); g.rotate(mo.rot); g.scale(mo.s, mo.s); g.translate(-pv[0], -pv[1]); } n.fn(g, t); g.restore(); } }
          g.restore(); }
        if (overlay) { g.save(); overlay(g, t); g.restore(); }
        const wd = S.opt.wipeDur; if (S.opt.wipeIn && t < wd) wipe(g, t / wd, 'in', seed); if (S.opt.wipeOut && t > DURATION - wd) wipe(g, (t - (DURATION - wd)) / wd, 'out', seed + 1);
      },
    };
    return S;
  }
  // backdrop: full-colour sky and ground bands behind a scene (flat washes, soft edges). Call first on the farthest layer.
  function backdrop(Lr, sky, ground, horizon = 1250, o = {}) { if (sky) Lr.wash({ r: [-400, o.top ?? 590, 1900, horizon - (o.top ?? 590)] }, sky, o.skyA ?? .62, { t0: o.t0 ?? -1, dur: .5, blur: 34, flat: true }); if (ground) Lr.wash({ r: [-400, horizon, 1900, (o.bottom ?? 1480) - horizon] }, ground, o.groundA ?? .72, { t0: o.t0 ?? -1, dur: .5, blur: 20, flat: true }); return Lr; }
  function motionAt(m, t, t1) { const k = cl((t - t1) / .7), ph = m.phase ?? 0, hz = m.hz ?? .45; let rot = 0, dx = 0, dy = 0, s = 1, a = 1;
    if (m.sway) rot += m.sway * k * (Math.sin(t * TAU * hz + ph) + .35 * Math.sin(t * TAU * hz * 2.3 + ph * 2));
    if (m.bob) dy += m.bob * k * Math.sin(t * TAU * hz + ph); if (m.drift) dx += m.drift * k * Math.sin(t * TAU * hz * .6 + ph + 1);
    if (m.breathe) s += m.breathe * k * Math.sin(t * TAU * hz + ph);
    if (m.fn) { const r = m.fn(t, k) || {}; rot += r.rot || 0; dx += r.dx || 0; dy += r.dy || 0; s *= r.s ?? 1; a *= r.a ?? 1; }
    return { rot, dx, dy, s, a }; }
  function cacheOf(n, v) { if (!n.cache[v]) { const [x, y, w, h] = n.bb, c = mk(w, h), cx = c.getContext('2d'); cx.translate(-x, -y); paintAll(cx, n.items, v); n.cache[v] = c; } return n.cache[v]; }
  function drawInk(g, n, t, opt) {
    const p = cl((t - n.t0) / Math.max(.01, n.t1 - n.t0)); g.save();
    if (n.m) { const mo = motionAt(n.m, t, n.m.t1 ?? n.t1), pv = n.m.pivot || [n.bb[0] + n.bb[2] / 2, n.bb[1] + n.bb[3]]; if (mo.a <= 0) { g.restore(); return; } g.globalAlpha *= mo.a; g.translate(pv[0] + mo.dx, pv[1] + mo.dy); g.rotate(mo.rot); g.scale(mo.s, mo.s); g.translate(-pv[0], -pv[1]); }
    if (p >= 1) { const v = opt.boil && !(n.m && n.m.boil === false) ? Math.floor(t * opt.boilFps + n.id * .37) % 2 : 0; g.drawImage(cacheOf(n, v), n.bb[0], n.bb[1]); }
    else { const gh = n.m && n.m.ghost != null ? n.m.ghost : opt.ghost; if (gh > 0) { const a = g.globalAlpha; g.globalAlpha = a * gh; g.drawImage(cacheOf(n, 0), n.bb[0], n.bb[1]); g.globalAlpha = a; }
      if (p > 0) { const drawn = n.tot * (p < .5 ? p * (.6 + .8 * p) : 1 - (1 - p) * (.6 + .8 * (1 - p))); let acc = 0, tip = null;
        for (const it of n.items) { const l = drawn - acc; if (l <= 0) break; const tp = paint(g, it, Math.min(it.L, l)); if (l < it.L && it.k !== 'w') tip = tp; acc += it.L; }
        if (tip && opt.pen && n.pen) NB.tool(g, tip[0], tip[1]); } }
    g.restore();
  }
  function shapePath(x, sh) { x.beginPath(); if (sh.e) x.ellipse(sh.e[0], sh.e[1], sh.e[2], sh.e[3], sh.e[4] || 0, 0, TAU); else if (sh.r) x.rect(sh.r[0], sh.r[1], sh.r[2], sh.r[3]); else { sh.p.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); } }
  function shapeBox(sh) { if (sh.e) { const r = Math.max(sh.e[2], sh.e[3]); return [sh.e[0] - r, sh.e[1] - r, 2 * r, 2 * r]; } if (sh.r) return sh.r; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; sh.p.forEach(q => { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); }); return [x0, y0, x1 - x0, y1 - y0]; }
  function drawWash(g, n, t) {             // wet bleed: a soft-edged, blotchy pool of colour that spreads from its centre
    const p = eout(cl((t - n.t0) / Math.max(.01, n.dur))); if (p <= 0) return;
    if (!n.c) { const pad = n.blur * 3 + 10, bx = shapeBox(n.shape); n.bx = [bx[0] - pad, bx[1] - pad, bx[2] + 2 * pad, bx[3] + 2 * pad]; const sc = .5, c = mk(n.bx[2] * sc, n.bx[3] * sc), x = c.getContext('2d'), R = rng(n.seed);
      x.scale(sc, sc); x.translate(-n.bx[0], -n.bx[1]); x.filter = `blur(${n.blur * sc}px)`; x.fillStyle = n.col; shapePath(x, n.shape); x.fill(); x.filter = `blur(${n.blur * .5 * sc}px)`; x.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < (n.flat ? 0 : 7); i++) { x.globalAlpha = .1 + R() * .16; x.fillStyle = i % 3 ? n.col : '#3a2e22'; x.beginPath(); x.ellipse(bx[0] + R() * bx[2], bx[1] + R() * bx[3], bx[2] * (.12 + R() * .2), bx[3] * (.12 + R() * .2), R() * 3, 0, TAU); x.fill(); }
      n.c = c; }
    const [x, y, w, h] = n.bx, s = .72 + .28 * p, mo = n.m ? motionAt(n.m, t, n.t0 + n.dur) : null; g.save(); g.globalAlpha *= n.a * p * (mo ? mo.a : 1); g.translate(x + w / 2 + (mo ? mo.dx : 0), y + h / 2 + (mo ? mo.dy : 0)); g.scale(s * (mo ? mo.s : 1), s * (mo ? mo.s : 1)); g.drawImage(n.c, -w / 2, -h / 2, w, h); g.restore();
  }
  function drawRidge(g, n, t) {            // ink-wash hill / tree-line that fades into the paper below; wider than the frame for pans
    const p = eout(cl((t - n.t0) / Math.max(.01, n.dur))); if (p <= 0) return;
    if (!n.c) { const R = rng(n.seed), w = W + 700, h = n.amp + n.depth + 40, c = mk(w / 2, h / 2), x = c.getContext('2d'); x.scale(.5, .5); const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, n.col); gr.addColorStop(.5, n.col); gr.addColorStop(1, 'rgba(236,229,214,0)'); x.fillStyle = gr;
      x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 26) x.lineTo(xx, 20 + n.amp - n.amp * (.5 + .5 * Math.sin(xx / n.freq + n.seed)) * (.75 + .25 * Math.sin(xx / (n.freq * .37) + n.seed * 2)) - R() * n.amp * .12); x.lineTo(w, h); x.closePath(); x.fill(); n.c = c; n.h = h; n.w = w; }
    g.save(); g.globalAlpha *= p; g.drawImage(n.c, -350, n.y0 - n.amp - 20 + (1 - p) * 26, n.w, n.h); g.restore();
  }
  // ink wipe: a loaded brush sweeps left -> right. 'out' covers the frame (k 0 -> 1), 'in' uncovers it (k 0 -> 1).
  function wipe(g, k, mode = 'in', seed = 1) { const R = rng(seed * 17 + 3), e = eio(cl(k)), edge = y => -420 + e * (W + 840) + (y - H / 2) * .16 + 70 * Math.sin(y * .011 + seed) + 26 * Math.sin(y * .043 + seed * 2);
    g.save(); g.fillStyle = st().ink; g.beginPath();
    if (mode === 'out') { g.moveTo(-400, -300); for (let y = -300; y <= H + 300; y += 36) g.lineTo(edge(y), y); g.lineTo(-400, H + 300); }
    else { g.moveTo(W + 400, -300); for (let y = -300; y <= H + 300; y += 36) g.lineTo(edge(y), y); g.lineTo(W + 400, H + 300); }
    g.closePath(); g.fill();
    for (let i = 0; i < 26; i++) { const y = R() * (H + 200) - 100, len = 60 + R() * 260, h = 4 + R() * 16, x = edge(y); g.globalAlpha = .5 + R() * .5; g.fillRect(mode === 'out' ? x - 8 : x - len + 8, y, len, h); }
    g.restore(); }

  // ------------------------------------------------------------------ vocabulary: Kerala places and objects (builder objects)
  // All take (b, x, y, s, o): (x, y) = base centre, s = scale. They return anchor points in scene coordinates.
  function ground(b, x0, x1, y, o = {}) { const n = Math.max(3, Math.round((x1 - x0) / 120)), p = []; for (let i = 0; i <= n; i++) p.push([x0 + (x1 - x0) * i / n, y + (b.R() - .5) * (o.bump ?? 10)]);
    b.curve(p, { w: o.w ?? 6 }); const tufts = o.tufts ?? Math.round((x1 - x0) / 170); for (let i = 0; i < tufts; i++) { const x = x0 + b.R() * (x1 - x0), h = 16 + b.R() * 22; for (const d of [-9, 0, 9]) b.curve([[x + d * .4, y + 2], [x + d * .7, y - h * .6], [x + d * 1.5, y - h]], { w: 3, prof: 'tip', amp: .5 }); }
    for (let i = 0; i < (o.stones ?? 3); i++) { const x = x0 + b.R() * (x1 - x0); b.arc(x, y + 16 + b.R() * 20, 10 + b.R() * 12, PI, TAU, { w: 3, prof: 'flat' }, 6); } return b; }

  function house(b, x, y, s = 1, o = {}) {   // Kerala tiled-roof house (two-tier sloped roof, pillared veranda)
    b.push(x, y, s, 0, o.flip ? -1 : 1); if (o.wall) b.box(-196, -124, 392, 102, { col: o.wall, L: 40 }); const rf = { col: o.roof ?? null };
    b.fill([[-262, -138], [-222, -152], [-128, -258], [128, -258], [222, -152], [262, -138], [250, -124], [-250, -124]], rf);                 // lower roof with flared eaves
    b.fill([[-150, -252], [-84, -326], [84, -326], [150, -252]], rf); b.line(-84, -326, -100, -346, { w: 6, prof: 'tip' }); b.line(84, -326, 100, -346, { w: 6, prof: 'tip' });
    b.fill([[-30, -262], [0, -300], [30, -262]], { col: 'paper', L: 30 }); b.line(0, -296, 0, -266, { w: 3, prof: 'flat' });                    // gable vent (mukhappu)
    for (const [yy, hw] of [[-158, 214], [-188, 188], [-220, 160], [-284, 118]]) b.line(-hw, yy, hw, yy, { w: 2.2, col: 'paper', prof: 'flat', amp: 1 });  // tile rows
    b.line(-196, -124, -196, -22, { w: 6 }); b.line(196, -124, 196, -22, { w: 6 });
    for (const px of [-132, -46, 46, 132]) { b.line(px, -124, px, -22, { w: 8, prof: 'flat' }); b.line(px - 12, -116, px + 12, -116, { w: 4, prof: 'flat' }); }
    b.box(-26, -108, 52, 86, { L: 50 }); b.rect(-104, -100, 40, 44, { w: 4 }); b.line(-84, -100, -84, -56, { w: 2.5, prof: 'flat' }); b.rect(64, -100, 40, 44, { w: 4 }); b.line(84, -100, 84, -56, { w: 2.5, prof: 'flat' });
    b.poly([[-226, -22], [226, -22], [226, 0], [-226, 0], [-226, -22]], { w: 5 }); b.line(-40, -11, 40, -11, { w: 3, prof: 'flat' });
    const A = { door: b.pt(0, -64), win: b.pt(-84, -78), win2: b.pt(84, -78), roof: b.pt(0, -326) }; b.pop(); return A; }

  function palm(b, x, y, s = 1, o = {}) {    // coconut palm; sway it with { pivot: [x, y], sway: 0.014 }
    const lean = o.lean ?? 60, h = o.h ?? 520; b.push(x, y, s, 0, o.flip ? -1 : 1);
    const lf = o.leaf ?? null; b.curve([[0, 0], [lean * .1, -h * .3], [lean * .45, -h * .66], [lean, -h]], { w: 17, prof: 'root', amp: 1.2, col: o.trunk ?? null });
    for (let i = 1; i < 9; i++) { const u = i / 9, px = lean * u * u * .9 + lean * .1 * u, py = -h * u; b.line(px - 8 * (1 - u * .5), py + 3, px + 8 * (1 - u * .5), py - 3, { w: 2, col: 'paper', prof: 'flat', amp: .4 }); }
    const N = o.fronds ?? 8; for (let i = 0; i < N; i++) { const a = -PI * 1.08 + (i / (N - 1)) * PI * 1.16, L = h * (.4 + .09 * ((i * 7) % 3)), ex = lean + Math.cos(a) * L, ey = -h + Math.sin(a) * L * .55 + L * .42, mx = lean + Math.cos(a) * L * .55, my = -h + Math.sin(a) * L * .62 - L * .1;
      b.curve([[lean, -h], [mx, my], [ex, ey]], { w: lf ? 9 : 7, prof: 'tip', amp: 1, col: lf });
      for (let k2 = 2; k2 <= 7; k2++) { const u = k2 / 8, qx = (1 - u) * (1 - u) * lean + 2 * u * (1 - u) * mx + u * u * ex, qy = (1 - u) * (1 - u) * -h + 2 * u * (1 - u) * my + u * u * ey, ll = L * .2 * (1.15 - u * .6); b.line(qx, qy, qx + Math.cos(a) * ll * .25, qy + ll, { w: lf ? 5 : 3.2, prof: 'tip', amp: .5, col: lf }); } }
    b.disc(lean - 10, -h + 16, 12, { L: 12 }); b.disc(lean + 12, -h + 20, 12, { L: 12 }); b.disc(lean + 1, -h + 32, 11, { L: 12 });
    const A = { top: b.pt(lean, -h) }; b.pop(); return A; }

  function boat(b, x, y, s = 1, o = {}) {    // country boat (vallam); o.canopy = kettuvallam cover, o.man = boatman with a pole
    b.push(x, y, s, 0, o.flip ? -1 : 1);
    b.fill([[-236, -58], [-210, -40], [-150, -16], [150, -16], [206, -38], [232, -62], [214, -20], [160, 12], [0, 24], [-160, 12], [-216, -18]], { smooth: true });
    b.curve([[-170, -2], [0, 8], [170, -2]], { w: 2.4, col: 'paper', prof: 'flat', amp: .6 });
    if (o.canopy) { b.fill(ell(0, -18, 118, 86, PI, TAU, 18), { col: 'paper', L: 40 }); b.arc(0, -18, 118, PI, TAU, { w: 6 }, 86); for (const r of [.78, .52, .26]) b.arc(0, -18, 118 * r, PI, TAU, { w: 2.5, prof: 'flat' }, 86); for (const xx of [-80, -40, 0, 40, 80]) b.line(xx, -18, xx, -18 - 86 * Math.sqrt(1 - xx * xx / (118 * 118)), { w: 2, prof: 'flat', amp: .6 }); }
    let hand = null; if (o.man) { const m = person(b, o.canopy ? 176 : 120, -16, 150, { pose: 'hold', flip: true }); const hp = [o.canopy ? 150 : 96, -106]; b.line(hp[0] + 34, -196, hp[0] - 44, 70, { w: 4, prof: 'flat' }); hand = m.hand; }
    const A = { bow: b.pt(-236, -58), stern: b.pt(232, -62), deck: b.pt(0, -18), hand }; b.pop(); return A; }

  function fort(b, x, y, s = 1, o = {}) {    // laterite fort wall with a round bastion and an arched gate
    b.push(x, y, s, 0, o.flip ? -1 : 1); const top = -230, w = o.w ?? 380;
    const cren = (x0, x1, yy) => { const p = [[x0, yy]]; for (let xx = x0; xx < x1 - 1; xx += 64) { p.push([xx, yy - 30], [Math.min(x1, xx + 36), yy - 30], [Math.min(x1, xx + 36), yy], [Math.min(x1, xx + 64), yy]); } return p; };
    b.poly(cren(-w + 150, w, top), { w: 7 }); b.line(w, top, w, 0, { w: 7 });
    b.poly([[-w - 16, 0], [-w - 4, -290], ...cren(-w - 4, -w + 150, -290).slice(1), [-w + 162, 0]], { w: 8 }); b.line(-w - 2, -250, -w + 150, -250, { w: 3, prof: 'flat' });
    b.box(-w + 60, -210, 14, 50, { L: 14 }); b.box(-w + 60, -120, 14, 50, { L: 14 });
    b.fill([[-62, 0], [-62, -110], ...ell(0, -110, 62, 62, PI, TAU, 14), [62, 0]], { L: 120 }); b.arc(0, -110, 84, PI, TAU, { w: 5 }); b.line(-84, -110, -84, 0, { w: 5 }); b.line(84, -110, 84, 0, { w: 5 });
    for (let i = 0; i < 7; i++) { const a = PI + (i + .5) * PI / 7; b.line(Math.cos(a) * 64, -110 + Math.sin(a) * 64, Math.cos(a) * 84, -110 + Math.sin(a) * 84, { w: 2.5, prof: 'flat', amp: .4 }); }
    for (let i = 0; i < (o.blocks ?? 26); i++) { const bx = -w + 170 + b.R() * (2 * w - 250), by = -200 + b.R() * 180; if (Math.abs(bx) < 110 && by > -200) continue; b.line(bx, by, bx + 34 + b.R() * 26, by, { w: 2.4, prof: 'flat', amp: .7, col: 'gray' }); if (i % 3 === 0) b.line(bx, by, bx, by + 18, { w: 2.4, prof: 'flat', amp: .5, col: 'gray' }); }
    b.line(-w - 60, 0, w + 40, 0, { w: 6 });
    const A = { gate: b.pt(0, -70), tower: b.pt(-w + 70, -290), wallTop: b.pt(120, top) }; b.pop(); return A; }

  function bungalow(b, x, y, s = 1, o = {}) {   // old hill bungalow, two floors, steep roofs, chimney, a hanging shutter
    b.push(x, y, s, 0, o.flip ? -1 : 1);
    b.fill([[-196, -306], [-118, -420], [118, -420], [196, -306]]); b.box(60, -468, 38, 60, { L: 30 }); b.line(52, -468, 106, -468, { w: 6, prof: 'flat' });
    b.fill([[-282, -168], [-244, -206], [244, -206], [282, -168]]);
    b.line(-160, -306, -160, -206, { w: 6 }); b.line(160, -306, 160, -206, { w: 6 });
    b.rect(-112, -284, 56, 64, { w: 5 }); b.line(-84, -284, -84, -220, { w: 2.5, prof: 'flat' }); b.line(-112, -252, -56, -252, { w: 2.5, prof: 'flat' });
    b.rect(56, -284, 56, 64, { w: 5 }); b.poly([[112, -284], [140, -270], [136, -214], [112, -224]], { w: 4 });                                     // lit window + hanging shutter
    b.line(-240, -168, -240, 0, { w: 7 }); b.line(240, -168, 240, 0, { w: 7 });
    for (const px of [-150, -60, 60, 150]) b.line(px, -168, px, -8, { w: 7, prof: 'flat' }); b.line(-240, -120, 240, -120, { w: 3, prof: 'flat' });
    b.fill([[-30, -8], [-30, -100], ...ell(0, -100, 30, 22, PI, TAU, 8), [30, -8]], { L: 50 });
    b.rect(-128, -100, 40, 54, { w: 4 }); b.rect(92, -100, 40, 54, { w: 4 }); b.line(92, -100, 132, -46, { w: 2.5, prof: 'flat' });
    b.poly([[-268, -8], [268, -8], [268, 0], [-268, 0]], { w: 5 }); b.poly([[-70, 0], [-84, 22], [84, 22], [70, 0]], { w: 4 });
    b.curve([[-200, -150], [-190, -110], [-206, -80], [-196, -40]], { w: 2.4, prof: 'flat', col: 'gray' }); b.curve([[196, -300], [206, -270], [192, -250]], { w: 2.4, prof: 'flat', col: 'gray' });
    const A = { win: b.pt(84, -252), winBox: [b.pt(58, -282), b.pt(110, -222)], door: b.pt(0, -54), chimney: b.pt(79, -474), roof: b.pt(0, -420) }; b.pop(); return A; }

  function teaShop(b, x, y, s = 1, o = {}) {   // roadside tea shop (chayakkada): thatch lean-to, counter, jars, kettle, bench
    b.push(x, y, s, 0, o.flip ? -1 : 1);
    b.fill([[-268, -262], [236, -306], [272, -250], [-292, -198]]);
    for (let i = 0; i < 20; i++) { const u = i / 19, fx = mix(-290, 270, u), fy = mix(-198, -250, u); b.line(fx, fy, fx - 5 + b.R() * 10, fy + 20 + b.R() * 20, { w: 3.2, prof: 'tip', amp: .5 }); }
    for (const yy of [-222, -246]) b.line(-250, yy + 12, 240, yy - 30, { w: 2, col: 'paper', prof: 'flat', amp: 1 });
    b.line(-232, -204, -232, 0, { w: 9, prof: 'flat' }); b.line(226, -246, 226, 0, { w: 9, prof: 'flat' });
    b.rect(-168, -116, 320, 116, { w: 6 }); for (const yy of [-78, -40]) b.line(-166, yy, 150, yy, { w: 2.4, prof: 'flat', col: 'gray' });
    for (const jx of [-130, -78, -26]) { b.fill([[jx - 18, -118], [jx - 22, -160], [jx - 14, -174], [jx + 14, -174], [jx + 22, -160], [jx + 18, -118]], { col: 'paper', L: 16 }); b.poly([[jx - 18, -118], [jx - 22, -160], [jx - 14, -174], [jx + 14, -174], [jx + 22, -160], [jx + 18, -118]], { w: 3.4 }); b.line(jx - 16, -180, jx + 16, -180, { w: 6, prof: 'flat' }); b.hatch(jx - 14, -150, 20, 22, 4, { dx: 6, dy: 2, w: 2.4 }); }
    b.fill(ell(92, -150, 36, 32, 0, TAU, 16).slice(0, -1), { L: 40 }); b.curve([[124, -150], [150, -160], [162, -186]], { w: 8, prof: 'tip' }); b.arc(92, -180, 22, PI * 1.05, PI * 1.95, { w: 4 }, 22); b.disc(92, -186, 8, { L: 6 });
    for (let i = 0; i < 5; i++) b.curve([[-196 + i * 7, -200], [-206 + i * 9, -168], [-190 + i * 9, -140]], { w: 6, prof: 'tip', amp: .6 }); b.line(-180, -214, -180, -196, { w: 3, prof: 'flat' });
    b.line(250, -64, 400, -64, { w: 8, prof: 'flat' }); b.line(268, -64, 262, 0, { w: 6 }); b.line(384, -64, 390, 0, { w: 6 });
    const A = { spout: b.pt(164, -192), counter: b.pt(0, -116), bench: b.pt(326, -64), post: b.pt(-232, -100) }; b.pop(); return A; }

  function teaGlass(b, x, y, s = 1, o = {}) {  // glass of tea; add NBX.steam above anchor .top
    b.push(x, y, s); b.fill([[-31, -104], [-25, -4], [25, -4], [31, -104]], { col: o.tea ?? '#b5703a', a: .8, L: 40 });
    b.poly([[-36, -150], [-26, 0], [26, 0], [36, -150]], { w: 5 }); b.arc(0, -150, 36, 0, TAU, { w: 3.4, prof: 'flat' }, 8); b.arc(0, -104, 32, 0, PI, { w: 2.4, prof: 'flat' }, 6); b.line(-20, -130, -16, -30, { w: 2.2, prof: 'flat', col: 'paper' });
    const A = { top: b.pt(0, -156) }; b.pop(); return A; }

  function lantern(b, x, y, s = 1, o = {}) {   // hurricane lantern (neutral light). Flame anchor: .flame
    b.push(x, y, s); b.fill(ell(0, -8, 40, 10, 0, TAU, 14).slice(0, -1), { L: 16 }); b.box(-36, -34, 72, 26, { L: 20 });
    b.curve([[-28, -36], [-44, -84], [-26, -128]], { w: 4.5 }); b.curve([[28, -36], [44, -84], [26, -128]], { w: 4.5 });
    b.box(-30, -142, 60, 14, { L: 14 }); b.fill([[-18, -142], [0, -160], [18, -142]], { L: 10 }); b.arc(0, -150, 46, PI * 1.08, PI * 1.92, { w: 4 }, 58);
    b.line(-40, -36, -30, -134, { w: 2.5, prof: 'flat' }); b.line(40, -36, 30, -134, { w: 2.5, prof: 'flat' });
    const A = { flame: b.pt(0, -62), top: b.pt(0, -208) }; b.pop(); return A; }
  function oilLamp(b, x, y, s = 1) {           // plain clay oil lamp (use only when the story calls for one)
    b.push(x, y, s); b.fill([[-52, -26], ...ell(0, -26, 52, 30, 0, PI, 12).reverse(), [52, -26]], { L: 30 }); b.curve([[40, -26], [62, -32], [74, -40]], { w: 7, prof: 'tip' }); b.arc(0, -26, 52, 0, TAU, { w: 3, prof: 'flat', col: 'paper' }, 7); b.line(-30, 6, 30, 6, { w: 5 });
    const A = { flame: b.pt(72, -44) }; b.pop(); return A; }

  function tunnel(b, x, y, s = 1, o = {}) {    // arched tunnel / cellar mouth with stone blocks and steps going down
    b.push(x, y, s); const r = o.r ?? 120, hh = o.h ?? 110;
    b.fill([[-r, 0], [-r, -hh], ...ell(0, -hh, r, r, PI, TAU, 16), [r, 0]], { L: 160 });
    b.poly([[-r - 34, 0], [-r - 34, -hh], ...ell(0, -hh, r + 34, r + 34, PI, TAU, 18), [r + 34, 0]], { w: 6 });
    for (let i = 0; i < 9; i++) { const a = PI + (i + .5) * PI / 9; b.line(Math.cos(a) * (r + 2), -hh + Math.sin(a) * (r + 2), Math.cos(a) * (r + 34), -hh + Math.sin(a) * (r + 34), { w: 2.6, prof: 'flat', amp: .4 }); }
    for (const yy of [-hh * .35, -hh * .75]) { b.line(-r - 34, yy, -r, yy, { w: 2.6, prof: 'flat' }); b.line(r, yy, r + 34, yy, { w: 2.6, prof: 'flat' }); }
    for (let i = 0; i < 4; i++) { const w = r * (.82 - i * .16), yy = -8 - i * 26; b.line(-w, yy, w, yy, { w: 3, col: 'paper', prof: 'flat', amp: .8 }); }
    const A = { mouth: b.pt(0, -hh * .6), top: b.pt(0, -hh - r - 34) }; b.pop(); return A; }

  function doorFrame(b, x, y, s = 1, o = {}) { // heavy wooden door frame; animate the leaf with NBX.doorLeaf
    b.push(x, y, s); const w = o.w ?? 220, h = o.h ?? 400; b.box(-w / 2, -h, w, h, { L: 200 });
    b.poly([[-w / 2 - 26, 0], [-w / 2 - 26, -h - 30], [w / 2 + 26, -h - 30], [w / 2 + 26, 0]], { w: 9 }); b.line(-w / 2 - 44, -h - 30, w / 2 + 44, -h - 30, { w: 11, prof: 'flat' });
    b.line(-w / 2 - 60, 0, w / 2 + 60, 0, { w: 7 }); for (const xx of [-w / 2 - 13, w / 2 + 13]) for (const yy of [-h * .25, -h * .5, -h * .75]) b.disc(xx, yy, 5, { L: 4 });
    const A = { centre: b.pt(0, -h / 2), w: w * s, h: h * s, base: b.pt(0, 0) }; b.pop(); return A; }

  function scroll(b, x, y, s = 1, o = {}) {    // old record: unrolled scroll with handwriting and a seal. (x, y) = centre
    b.push(x, y, s, o.rot ?? 0); const w = o.w ?? 260, h = o.h ?? 150;
    b.fill([[-w, -h], [w, -h + 8], [w, h], [-w, h - 8]], { col: '#e9d7ad', a: .9, L: 80 });
    b.curve([[-w, -h], [-w * .3, -h - 8], [w * .4, -h + 12], [w, -h + 8]], { w: 5 }); b.curve([[-w, h - 8], [-w * .2, h + 6], [w * .5, h - 8], [w, h]], { w: 5 });
    for (const sx of [-1, 1]) { b.fill(ell(sx * w, 0, 24, h + 12, 0, TAU, 18).slice(0, -1), { col: 'paper', L: 30 }); b.arc(sx * w, 0, 24, 0, TAU, { w: 5 }, h + 12); b.arc(sx * w, 0, 11, 0, TAU, { w: 2.6, prof: 'flat' }, h - 6); }
    const n = o.lines ?? 5; for (let i = 0; i < n; i++) { const yy = -h + 46 + i * ((2 * h - 80) / Math.max(1, n - 1)); b.scribble(-w + 52, yy, (2 * w - 104) * (i === n - 1 ? .55 : .86 + b.R() * .14), { h: 6, w: 3 }); }
    if (o.seal !== false) { b.disc(w - 70, h - 46, 26, { col: 'accent', a: .85, L: 30 }); b.circle(w - 70, h - 46, 15, { w: 2.5, col: 'paper', prof: 'flat' }); }
    const lines = []; for (let i = 0; i < n; i++) lines.push(b.pt(-w + 52, -h + 46 + i * ((2 * h - 80) / Math.max(1, n - 1)))); const A = { centre: b.pt(0, 0), lines, line: i => lines[i], lineW: (2 * w - 104) * s }; b.pop(); return A; }
  function ola(b, x, y, s = 1, o = {}) {       // palm-leaf manuscript (thaliyola): stacked leaves on a cord
    b.push(x, y, s, o.rot ?? 0); const w = o.w ?? 270; for (let i = 0; i < (o.n ?? 3); i++) { const yy = i * 74 - 74, dx = i * 16 - 16;
      b.fill([[-w + dx, yy - 28], [w + dx, yy - 24], [w + dx + 6, yy + 26], [-w + dx - 4, yy + 30]], { col: '#dcc48e', a: .95, L: 50 }); b.poly([[-w + dx, yy - 28], [w + dx, yy - 24], [w + dx + 6, yy + 26], [-w + dx - 4, yy + 30], [-w + dx, yy - 28]], { w: 4.5 });
      b.scribble(-w + dx + 40, yy - 6, w - 70, { h: 5, w: 2.6 }); b.scribble(dx + 40, yy - 4, w - 80, { h: 5, w: 2.6 }); b.scribble(-w + dx + 40, yy + 14, w * 1.5, { h: 5, w: 2.6 }); b.circle(dx, yy + 2, 9, { w: 3, prof: 'flat' }); }
    b.curve([[-16, -120], [-4, -40], [14, 40], [26, 130]], { w: 3, col: 'accent', prof: 'flat' }); const A = { centre: b.pt(0, 0) }; b.pop(); return A; }

  // ------------------------------------------------------------------ vocabulary: people
  // Ink figure in a mundu (or kind: 'woman'), feet at (x, y), h = height. Poses: stand, walk, point, hold, carry, up, think, slump, sit.
  function person(b, x, y, h = 300, o = {}) {
    const pose = o.pose ?? 'stand', woman = o.kind === 'woman', sit = pose === 'sit', yo = sit ? 62 : 0, lean = pose === 'slump' ? 16 : pose === 'walk' ? 7 : 0, col = o.col ?? null;
    b.push(x, y, h / 300, 0, o.flip ? -1 : 1); const F = (pts, oo = {}) => b.fill(pts, { col, ...oo }), Sx = (pts, oo = {}) => b.curve(pts, { col, ...oo });
    F(ell(lean * 1.3 + (pose === 'slump' ? 8 : 0), -272 + yo + (pose === 'slump' ? 12 : 0), 25, 27, 0, TAU, 18).slice(0, -1), { L: 30 });
    if (woman) F(ell(lean * 1.3 - 24, -262 + yo, 14, 14, 0, TAU, 12).slice(0, -1), { L: 8 });
    if (o.hat) { F(ell(lean * 1.3, -290 + yo, 46, 9, 0, TAU, 14).slice(0, -1), { L: 8 }); F([[lean * 1.3 - 24, -292 + yo], [lean * 1.3 - 20, -322 + yo], [lean * 1.3 + 20, -322 + yo], [lean * 1.3 + 24, -292 + yo]], { L: 8 }); }
    F([[-30 + lean, -243 + yo], [30 + lean, -243 + yo], [35 + lean * .5, -198 + yo], [27, -150 + yo], [-27, -150 + yo], [-35 + lean * .5, -198 + yo]], { smooth: false, L: 50 });
    if (sit) { const m = [[-28, -90], [28, -92], [86, -86], [90, -14], [56, -14], [50, -58], [-28, -56]]; b.fill(m, { col: 'paper', L: 20 }); b.poly([...m, m[0]], { w: 4.5, col }); b.line(62, -14, 82, -4, { w: 8, col, prof: 'tip' }); }
    else if (woman || o.kind === 'toga') { F([[-28, -152], [28, -152], [50, -8], [-50, -8]], { L: 60 }); b.line(-22, -236, 26, -160, { w: 3, col: 'paper', prof: 'flat' }); if (o.kind === 'toga') { const rb = [[-30, -243], [30, -243], [35, -198], [50, -8], [-50, -8], [-35, -198]]; b.fill(rb, { col: '#f4ecd8', L: 30 }); b.poly([...rb, rb[0]], { w: 4.5, col }); b.curve([[28, -236], [-6, -170], [-30, -120], [-40, -20]], { w: 3, col, prof: 'flat' }); b.curve([[30, -200], [14, -110], [20, -14]], { w: 2.4, col, prof: 'flat' }); b.curve([[-24, -236], [8, -200], [30, -196]], { w: 3, col, prof: 'flat' }); } b.line(-20, -8, -20, 0, { w: 7, col, prof: 'flat' }); b.line(20, -8, 20, 0, { w: 7, col, prof: 'flat' }); }
    else if (o.kind === 'pants' || o.kind === 'coat') { const sp = (o.stride ?? (pose === 'walk' ? 1 : 0)) * 14; F([[-27, -154], [27, -154], [25 + sp, -6], [5 + sp * .6, -6], [0, -104], [-5 - sp * .5, -6], [-25 - sp, -6]], { L: 40 });
      b.line(-22 - sp, -3, -2 - sp * .6, -3, { w: 8, col, prof: 'flat' }); b.line(8 + sp * .6, -3, 32 + sp, -3, { w: 8, col, prof: 'flat' }); if (o.kind === 'coat') F([[-31, -162], [31, -162], [42, -66], [-42, -66]], { L: 30 }); }
    else { const sp = (o.stride ?? (pose === 'walk' ? 1 : 0)) * 14, m = [[-28, -152], [28, -152], [33 + sp, -30], [-33 - sp * .6, -30]]; b.fill(m, { col: 'paper', L: 30 }); b.poly([...m, m[0]], { w: 4.5, col }); b.line(6, -148, 12 + sp * .5, -34, { w: 2.6, col, prof: 'flat' });
      b.line(-15 - sp * .5, -30, -17 - sp, 0, { w: 9, col, prof: 'flat' }); b.line(15 + sp * .6, -30, 19 + sp * 1.2, 0, { w: 9, col, prof: 'flat' }); b.line(-17 - sp, 0, -3 - sp, 0, { w: 6, col, prof: 'tip' }); b.line(19 + sp * 1.2, 0, 35 + sp * 1.2, 0, { w: 6, col, prof: 'tip' }); }
    const sh = [28 + lean, -232 + yo], shb = [-28 + lean, -232 + yo], aw = { w: 13, prof: 'root', amp: .8 }; let hand = [34, -125];
    const armF = pts => { Sx([sh, ...pts], aw); hand = pts[pts.length - 1]; }, armB = pts => Sx([shb, ...pts], aw);
    if (pose === 'point') { armB([[-38, -172], [-32, -126]]); armF([[78, -238], [130, -252]]); }
    else if (pose === 'hold') { armB([[-38, -172], [-30, -128]]); armF([[50, -186 + yo], [92, -180 + yo]]); }
    else if (pose === 'carry') { armB([[-38, -172], [-30, -128]]); armF([[46, -182], [68, -140]]); }
    else if (pose === 'up') { armB([[-58, -292], [-72, -346]]); armF([[58, -292], [72, -346]]); }
    else if (pose === 'think') { armB([[-38, -172], [-26, -130]]); armF([[54, -190], [24, -248]]); }
    else if (pose === 'slump') { armB([[-14, -170], [4, -124]]); armF([[46, -174], [52, -122]]); }
    else if (sit) { armB([[-36, -116], [-20, -84]]); armF([[48, -124], [70, -96]]); }
    else if (pose === 'walk') { armB([[-46, -180], [-58, -134]]); armF([[46, -178], [62, -136]]); }
    else { armB([[-38, -172], [-33, -126]]); armF([[38, -172], [34, -126]]); }
    const A = { hand: b.pt(hand[0], hand[1]), head: b.pt(lean * 1.3, -272 + yo), top: b.pt(lean * 1.3, -304 + yo) }; b.pop(); return A; }

  function crowd(b, x0, x1, y, n = 7, h = 170, o = {}) {   // a row of heads and shoulders; call twice (back row 'gray') for depth
    for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n + (b.R() - .5) * 18, k = h * (.86 + b.R() * .28), yy = y + (b.R() - .5) * 14, col = o.col ?? null;
      b.disc(x, yy - k * .78, k * .19, { col, L: 14 }, k * .21); b.fill([[x - k * .34, yy], [x - k * .32, yy - k * .36], [x - k * .16, yy - k * .56], [x + k * .16, yy - k * .56], [x + k * .32, yy - k * .36], [x + k * .34, yy]], { col, smooth: true, L: 22 });
      if (o.arms && i % 3 === 1) b.curve([[x + k * .26, yy - k * .44], [x + k * .42, yy - k * .8], [x + k * .4, yy - k * 1.08]], { w: k * .09, col, prof: 'root' }); } return b; }

  // ------------------------------------------------------------------ vocabulary: mind, money, media
  function brain(b, x, y, s = 1, o = {}) {     // side view, facing left. (x, y) = centre. Anchors: reward (deep centre), front, back
    b.push(x, y, s, 0, o.flip ? -1 : 1);
    b.loop([[-196, 14], [-204, -58], [-164, -128], [-84, -170], [18, -178], [112, -152], [178, -92], [198, -18], [172, 50], [112, 88], [44, 96], [0, 80], [-62, 96], [-132, 80], [-178, 50]], { w: 8 });
    b.curve([[-150, -40], [-110, -84], [-60, -70], [-30, -112], [26, -100]], { w: 5 }); b.curve([[-170, 20], [-120, -8], [-78, 22], [-36, -12], [10, 16]], { w: 5 });
    b.curve([[40, -150], [56, -100], [100, -96], [112, -52], [156, -44]], { w: 5 }); b.curve([[-96, -140], [-74, -116], [-40, -150]], { w: 4 }); b.curve([[36, -40], [70, -10], [112, -22], [140, 16]], { w: 5 });
    b.curve([[-60, 60], [-20, 40], [24, 58]], { w: 4 }); b.curve([[150, -110], [130, -84], [160, -70]], { w: 4 });
    b.loop([[84, 96], [120, 78], [170, 92], [184, 128], [150, 152], [100, 142]], { w: 6 }); for (const yy of [104, 120, 136]) b.curve([[104, yy], [136, yy - 8], [170, yy + 2]], { w: 2.4, prof: 'flat' });
    b.curve([[40, 96], [56, 140], [50, 186]], { w: 6 }); b.curve([[82, 130], [86, 160], [80, 186]], { w: 6 });
    const A = { reward: b.pt(-6, -18), front: b.pt(-150, -20), back: b.pt(140, -40), top: b.pt(0, -178), centre: b.pt(0, -30) }; b.pop(); return A; }

  function ticket(b, x, y, s = 1, o = {}) {    // generic lottery ticket (no real branding). (x, y) = centre. Anchor .num = number slot centre
    b.push(x, y, s, o.rot ?? 0); const w = 270, h = 128, cut = -150;
    b.fill([[-w, -h], [w, -h], [w, h], [-w, h]], { col: o.paper ?? '#f6efdc', L: 60 });
    const edge = []; for (let i = 0; i <= 8; i++) edge.push([w + (i % 2 ? -10 : 0), -h + (2 * h) * i / 8]); b.poly([[-w, -h], [w, -h]], { w: 6 }); b.poly(edge, { w: 5 }); b.poly([[w, h], [-w, h], [-w, -h]], { w: 6 });
    b.line(cut, -h + 8, cut, h - 8, { w: 3, dash: [8, 12] }); b.arc(cut, -h, 12, 0, PI, { w: 4 }); b.arc(cut, h, 12, PI, TAU, { w: 4 });
    b.box(cut + 22, -h + 20, w - cut - 46, 50, { L: 40 }); b.text(o.head ?? 'ഭാഗ്യക്കുറി', (cut + w) / 2 - 2, -h + 58, { size: 40, col: 'paper', font: 'Baloo, Noto', weight: '800', L: 40 });
    b.rect(cut + 22, -24, w - cut - 46, 96, { w: 4 });
    b.text('₹', (cut - w) / 2, -20, { size: 96, font: 'Inter', weight: '800', L: 30 }); b.scribble(-w + 26, 30, 80, { h: 4 }); b.scribble(-w + 26, 56, 60, { h: 4 });
    for (let i = 0; i < 16; i++) b.line(cut + 26 + i * 9, h - 36, cut + 26 + i * 9, h - 14, { w: 1.5 + (i * 7 % 3), prof: 'flat', amp: .3 });
    b.circle(w - 60, h - 26, 16, { w: 3.5, col: 'accent', prof: 'flat' });
    const A = { num: b.pt((cut + w) / 2 - 2, 46), numW: (w - cut - 46) * s, centre: b.pt(0, 0), size: 78 * s }; b.pop(); return A; }

  function phone(b, x, y, s = 1, o = {}) {     // smartphone. (x, y) = centre. Anchor .screen = [x, y, w, h] for NBX.bubbles
    b.push(x, y, s, o.rot ?? 0); const w = 170, h = 330, rr = 40, body = [];
    for (const [cx, cy, a0] of [[w - rr, -h + rr, -PI / 2], [w - rr, h - rr, 0], [-w + rr, h - rr, PI / 2], [-w + rr, -h + rr, PI]]) for (let i = 0; i <= 6; i++) { const a = a0 + i / 6 * PI / 2; body.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    b.fill(body, { L: 160, col: o.body ?? null }); if (o.body) b.poly([...body, body[0]], { w: 7 }); b.fill([[-w + 18, -h + 56], [w - 18, -h + 56], [w - 18, h - 50], [-w + 18, h - 50]], { col: o.screen ?? '#f6f0e0', L: 100 });
    b.line(-30, -h + 30, 30, -h + 30, { w: 6, col: 'paper', prof: 'flat' }); b.circle(0, h - 25, 11, { w: 3, col: 'paper', prof: 'flat' });
    const p0 = b.pt(-w + 18, -h + 56), p1 = b.pt(w - 18, h - 50), A = { screen: [p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]], centre: b.pt(0, 0), top: b.pt(0, -h) }; b.pop(); return A; }

  function coins(b, x, y, s = 1, o = {}) {     // stack of coins, (x, y) = base centre
    b.push(x, y, s); const n = o.n ?? 5; for (let i = 0; i < n; i++) { const yy = -i * 18, dx = (b.R() - .5) * 8; b.fill(ell(dx, yy - 9, 56, 18, 0, TAU, 16).slice(0, -1), { col: o.col ?? '#d9a23a', a: .9, L: 14 }); b.arc(dx, yy - 9, 56, 0, TAU, { w: 4 }, 18); b.arc(dx, yy, 56, .05, PI - .05, { w: 4 }, 18); b.line(dx - 56, yy - 9, dx - 56, yy, { w: 4 }); b.line(dx + 56, yy - 9, dx + 56, yy, { w: 4 }); }
    b.text(o.sym ?? '₹', 0, -(n - 1) * 18 - 1, { size: 26, font: 'Inter', weight: '800', L: 8 }); const A = { top: b.pt(0, -n * 18) }; b.pop(); return A; }
  function notes(b, x, y, s = 1, o = {}) {     // bundle of currency notes, (x, y) = centre
    b.push(x, y, s, o.rot ?? -.08); for (let i = 2; i >= 0; i--) { const d = i * 9; b.fill([[-120 + d, -56 - d], [120 + d, -56 - d], [120 + d, 56 - d], [-120 + d, 56 - d]], { col: i ? '#cfe0c2' : '#dcebd0', L: 24 }); b.rect(-120 + d, -56 - d, 240, 112, { w: 4 }); }
    b.circle(0, 0, 30, { w: 3.5 }); b.text(o.sym ?? '₹', 0, 16, { size: 44, font: 'Inter', weight: '800', L: 10 }); b.box(-22, -58, 44, 116, { col: 'accent', a: .8, L: 20 }); b.text(o.sym ?? '₹', 0, 16, { size: 44, font: 'Inter', weight: '800', col: 'paper', L: 10 });
    const A = { centre: b.pt(0, 0) }; b.pop(); return A; }
  function thought(b, x, y, s = 1, o = {}) {   // thought cloud, (x, y) = centre; tail goes down-left (flip for right)
    b.push(x, y, s, 0, o.flip ? -1 : 1); const p = []; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; p.push([Math.cos(a) * 170 * (1 + .12 * Math.sin(i * 2.6)), Math.sin(a) * 104 * (1 + .14 * Math.cos(i * 3.1))]); }
    b.fill(p, { col: 'paper', smooth: true, L: 60 }); b.loop(p, { w: 5.5 }); b.circle(-150, 130, 22, { w: 4.5 }); b.circle(-186, 178, 12, { w: 4 }); const A = { centre: b.pt(0, 0) }; b.pop(); return A; }
  function qmark(b, x, y, s = 1, o = {}) {     // big brush question mark, (x, y) = centre
    b.push(x, y, s, o.rot ?? 0); b.curve([[-70, -90], [-56, -168], [16, -190], [76, -140], [58, -70], [4, -30], [0, 40]], { w: 26, col: o.col ?? 'accent', prof: 'swell' }); b.disc(2, 110, 20, { col: o.col ?? 'accent', L: 20 }); b.pop(); return b; }
  function moon(b, x, y, r = 90, o = {}) { b.circle(x, y, r, { w: 5, col: o.col ?? 'gray' }); b.arc(x - r * .25, y - r * .2, r * .2, 0, TAU, { w: 2.4, prof: 'flat', col: 'pale' }); b.arc(x + r * .3, y + r * .3, r * .13, 0, TAU, { w: 2.4, prof: 'flat', col: 'pale' }); return b; }

  // ------------------------------------------------------------------ vocabulary 2: history and science (ships, churches, seals, roads, craters)
  function ship(b, x, y, s = 1, o = {}) {      // old sailing ship (plain sails, no emblem). (x, y) = waterline centre
    b.push(x, y, s, 0, o.flip ? -1 : 1);
    b.line(-40, -60, -40, -436, { w: 7, prof: 'flat' }); b.line(96, -60, 96, -352, { w: 6, prof: 'flat' }); b.line(-150, -70, -262, -150, { w: 5, prof: 'tip' });
    b.line(-40, -430, -236, -132, { w: 2, prof: 'flat', col: 'gray' }); b.line(-40, -430, 180, -120, { w: 2, prof: 'flat', col: 'gray' });
    const sail = [[-140, -404], [-40, -410], [60, -404], [70, -380], [86, -300], [72, -220], [66, -196], [-40, -190], [-146, -196], [-152, -220], [-166, -300], [-150, -380]]; b.fill(sail, { col: '#f4ecd8', L: 60, smooth: true }); b.loop(sail, { w: 5 }); b.curve([[-150, -300], [-40, -288], [74, -300]], { w: 2.2, prof: 'flat', col: 'gray' });
    const lat = [[96, -350], [206, -150], [62, -176]]; b.fill(lat, { col: '#f4ecd8', L: 30 }); b.poly([...lat, lat[0]], { w: 4.5 });
    b.curve([[-40, -434], [-80, -446], [-118, -430]], { w: 6, col: 'accent', prof: 'tip' }); b.box(-56, -196, 32, 14, { L: 8 });
    b.fill([[-232, -70], [-198, -98], [-150, -62], [118, -62], [166, -124], [240, -130], [216, -40], [170, 8], [-150, 10], [-208, -24]]);
    b.line(-190, -34, 204, -34, { w: 2.4, col: 'paper', prof: 'flat' }); for (const wx of [176, 200]) b.box(wx, -100, 10, 12, { col: 'paper', L: 4 });
    const A = { deck: b.pt(0, -62), top: b.pt(-40, -436), stern: b.pt(240, -130) }; b.pop(); return A; }

  function church(b, x, y, s = 1, o = {}) {    // old gabled church front with a side nave; one small cross on the gable. (x, y) = base centre of the front
    b.push(x, y, s, 0, o.flip ? -1 : 1);
    if (o.nave !== false) { b.fill([[168, -262], [198, -320], [452, -320], [452, -250], [168, -250]]); b.line(452, -250, 452, 0, { w: 6 }); b.line(170, 0, 470, 0, { w: 6 }); for (const wx of [250, 340]) { b.poly([[wx - 18, -110], [wx - 18, -170], ...ell(wx, -170, 18, 18, PI, TAU, 8), [wx + 18, -110], [wx - 18, -110]], { w: 4 }); } }
    b.fill([[-170, 0], [-170, -290], [-150, -340], [-100, -350], [-80, -410], [-30, -440], [0, -470], [30, -440], [80, -410], [100, -350], [150, -340], [170, -290], [170, 0]], { col: o.wall ?? '#efe6d2', L: 80 });
    b.curve([[-170, -290], [-150, -340], [-100, -350], [-80, -410], [-30, -440], [0, -470], [30, -440], [80, -410], [100, -350], [150, -340], [170, -290]], { w: 7 });
    b.line(-170, 0, -170, -290, { w: 7 }); b.line(170, 0, 170, -290, { w: 7 }); b.line(-178, -290, 178, -290, { w: 5, prof: 'flat' });
    for (const px of [-170, 170]) { b.box(px - 12, -330, 24, 40, { L: 8 }); b.fill([[px - 14, -330], [px, -356], [px + 14, -330]], { L: 6 }); }
    b.line(0, -470, 0, -506, { w: 4, prof: 'flat', amp: .5 }); b.line(-11, -493, 11, -493, { w: 4, prof: 'flat', amp: .5 });
    b.fill([[-44, 0], [-44, -120], ...ell(0, -120, 44, 44, PI, TAU, 10), [44, 0]], { L: 60 }); b.circle(0, -350, 24, { w: 5 });
    for (const wx of [-104, 104]) { b.poly([[wx - 22, -150], [wx - 22, -226], ...ell(wx, -226, 22, 22, PI, TAU, 8), [wx + 22, -150], [wx - 22, -150]], { w: 4.5 }); b.line(wx, -246, wx, -150, { w: 2.4, prof: 'flat' }); }
    b.poly([[-200, 0], [-200, 14], [200, 14], [200, 0]], { w: 4 }); b.line(-230, 14, 500, 14, { w: 6 });
    const A = { door: b.pt(0, -70), top: b.pt(0, -506), base: b.pt(0, 14) }; b.pop(); return A; }

  function tomb(b, x, y, s = 1, o = {}) {      // floor gravestone with a low rail around it. (x, y) = centre of the slab
    b.push(x, y, s); const slab = [[-200, 46], [150, 46], [200, -46], [-150, -46]];
    b.fill(slab, { col: o.stone ?? '#cfc5b0', L: 60 }); b.poly([...slab, slab[0]], { w: 6 }); b.poly([[-168, 30], [136, 30], [170, -30], [-136, -30], [-168, 30]], { w: 2.4, prof: 'flat' });
    for (const [yy, k] of [[-12, .8], [4, .9], [18, .6]]) b.scribble(-110 - yy * .5, yy, 220 * k, { h: 4, w: 2.6 });
    if (o.rail !== false) { const P = [[-236, 70], [176, 70], [236, -70], [-176, -70]]; for (const [px, py] of [...P, [-30, 70], [30, -70]]) { b.line(px, py, px, py - 74, { w: 6, prof: 'flat', col: '#8a6a2a' }); b.disc(px, py - 80, 8, { col: '#8a6a2a', L: 4 }); }
      b.poly([[-236, -8], [176, -8], [236, -148], [-176, -148], [-236, -8]], { w: 4.5, prof: 'flat', col: '#8a6a2a' }); }
    const A = { centre: b.pt(0, 0), front: b.pt(-25, 46) }; b.pop(); return A; }

  // ancient-script signs (generic, drawn fresh: fish, jar, strokes, diamond, wheel, man, arrow, comb, rake, twin strokes)
  function sign(b, id, x, y, s = 1, o = {}) { b.push(x, y, s); const w = o.w ?? 5, c = o.col ?? null, L = (p, oo = {}) => b.poly(p, { w, col: c, amp: .7, ...oo }), C = (p, oo = {}) => b.curve(p, { w, col: c, amp: .7, ...oo });
    switch (id % 10) {
      case 0: C([[-14, 24], [10, 6], [14, -12], [0, -26], [-14, -12], [-10, 6], [14, 24]]); L([[-16, -4], [-4, -8]]); L([[16, -4], [4, -8]]); break;
      case 1: C([[-14, -22], [-16, 6], [0, 24], [16, 6], [14, -22]]); L([[-20, -22], [20, -22]]); L([[-18, -8], [-26, -14]]); L([[18, -8], [26, -14]]); break;
      case 2: L([[-12, -22], [-12, 22]]); L([[0, -22], [0, 22]]); L([[12, -22], [12, 22]]); break;
      case 3: L([[0, -26], [18, 0], [0, 26], [-18, 0], [0, -26]]); L([[0, -10], [0, 10]]); break;
      case 4: b.circle(0, 0, 20, { w, col: c }); for (let i = 0; i < 3; i++) { const a = i * PI / 3; L([[Math.cos(a) * 20, Math.sin(a) * 20], [-Math.cos(a) * 20, -Math.sin(a) * 20]], { w: w * .6 }); } break;
      case 5: L([[0, -6], [0, 12]]); L([[0, 12], [-12, 26]]); L([[0, 12], [12, 26]]); L([[-14, -2], [14, -2]]); b.circle(0, -16, 8, { w, col: c }); break;
      case 6: L([[0, 26], [0, -24]]); L([[-12, -10], [0, -26], [12, -10]]); L([[-10, 14], [10, 14]]); break;
      case 7: L([[-18, -18], [18, -18]]); for (const xx of [-16, -5, 6, 17]) L([[xx, -18], [xx, 20]]); break;
      case 8: L([[0, -26], [0, 26]]); L([[-16, -26], [0, -8], [16, -26]]); L([[-16, -6], [0, 12], [16, -6]]); break;
      default: L([[-8, -22], [-8, -4]]); L([[8, -22], [8, -4]]); C([[-18, 4], [0, 26], [18, 4]]); }
    b.pop(); return b; }
  function seal(b, x, y, s = 1, o = {}) {      // square stone seal: a row of signs above an animal. (x, y) = centre. Anchor .signs = sign centres
    b.push(x, y, s, o.rot ?? 0); const r = 150, body = [];
    for (const [cx, cy, a0] of [[r - 26, -r + 26, -PI / 2], [r - 26, r - 26, 0], [-r + 26, r - 26, PI / 2], [-r + 26, -r + 26, PI]]) for (let i = 0; i <= 5; i++) { const a = a0 + i / 5 * PI / 2; body.push([cx + Math.cos(a) * 26, cy + Math.sin(a) * 26]); }
    b.fill(body, { col: o.stone ?? '#e2d5ba', L: 80 }); b.poly([...body, body[0]], { w: 10 }); b.rect(-r + 20, -r + 20, 2 * r - 40, 2 * r - 40, { w: 2.6, prof: 'flat' });
    const ids = o.signs ?? [0, 2, 1, 7, 3], n = ids.length, pos = []; ids.forEach((id, i) => { const sx = (i - (n - 1) / 2) * (230 / Math.max(4, n)); if (!o.blank) sign(b, id, sx, -84, o.signScale ?? .9, { w: 5.5 }); pos.push(b.pt(sx, -84)); });
    if (o.animal !== false) { b.fill([[-92, 96], [-96, 30], [-70, 8], [-30, -6], [30, 2], [60, -18], [84, -14], [100, 8], [92, 26], [70, 26], [66, 50], [70, 100], [52, 100], [46, 56], [-40, 56], [-46, 100], [-64, 100], [-66, 60], [-78, 96]], { L: 70 });
      b.curve([[78, -14], [96, -44], [70, -58]], { w: 6, prof: 'tip' }); b.curve([[-94, 36], [-112, 60], [-106, 84]], { w: 5, prof: 'tip' }); b.disc(84, 4, 3.5, { col: 'paper', L: 2 }); }
    const A = { signs: pos, centre: b.pt(0, 0), r: r * s }; b.pop(); return A; }

  function mudCity(b, x, y, s = 1, o = {}) {   // ancient brick city: flat-roofed blocks, a raised mound with steps, a covered street drain
    b.push(x, y, s); const R = b.R;
    for (const [bx, w, h] of [[-360, 150, 230], [-200, 110, 150], [-80, 130, 190], [60, 100, 130], [170, 140, 170], [318, 90, 120]]) {
      b.fill([[bx, 0], [bx, -h], [bx + w, -h], [bx + w, 0]], { col: o.wall ?? '#e6d9c0', L: 30 }); b.poly([[bx, 0], [bx, -h], [bx + w, -h], [bx + w, 0]], { w: 6 }); b.line(bx - 8, -h, bx + w + 8, -h, { w: 7, prof: 'flat' });
      b.box(bx + w * .4, -54, 26, 54, { L: 14 }); for (let k = 0; k < Math.round(h / 60); k++) b.box(bx + 18 + (k % 2) * (w - 50), -h + 30 + k * 50, 12, 20, { L: 4 });
      for (let k = 0; k < 6; k++) { const px = bx + 8 + R() * (w - 50), py = -h + 14 + R() * (h - 30); b.line(px, py, px + 26, py, { w: 2.2, prof: 'flat', col: 'gray', amp: .5 }); } }
    for (let i = 0; i < 6; i++) b.line(-356 + i * 9, -230 - i * 0, -356 + i * 9, -230, { w: 1 });
    b.poly([[-430, 0], [-400, -40], [-380, -40], [-380, 0]], { w: 4 }); for (let i = 1; i < 4; i++) b.line(-430 + i * 12, -i * 10, -380, -i * 10, { w: 2.2, prof: 'flat' });
    b.line(-470, 0, 450, 0, { w: 6 }); b.line(-440, 26, 430, 26, { w: 4 }); for (let i = 0; i < 18; i++) b.line(-430 + i * 48, 2, -430 + i * 48, 24, { w: 2.4, prof: 'flat', col: 'gray', amp: .4 });
    const A = { drain: [b.pt(-440, 14), b.pt(430, 14)], top: b.pt(-285, -230) }; b.pop(); return A; }

  function key(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot ?? 0); const st2 = { w: o.w ?? 9, col: o.col ?? null, dash: o.dash };
    b.circle(-90, 0, 40, st2); if (!o.dash) b.circle(-90, 0, 20, { w: 4, col: o.col ?? null }); b.line(-50, 0, 120, 0, st2); b.poly([[76, 0], [76, 40], [96, 40], [96, 0]], st2); b.poly([[120, 0], [120, 30]], st2); b.pop(); return b; }
  function padlock(b, x, y, s = 1, o = {}) { b.push(x, y, s); b.arc(0, -70, 44, PI, TAU, { w: 13, prof: 'flat' }, 56); b.line(-44, -70, -44, -40, { w: 13, prof: 'flat' }); b.line(44, -70, 44, -40, { w: 13, prof: 'flat' });
    b.fill([[-72, -44], [72, -44], [76, 60], [-76, 60]]); b.disc(0, -4, 15, { col: 'paper', L: 6 }); b.fill([[-6, 0], [6, 0], [10, 34], [-10, 34]], { col: 'paper', L: 6 }); const A = { centre: b.pt(0, 0) }; b.pop(); return A; }
  function slab(b, x, y, s = 1, o = {}) {      // inscribed stone with two different scripts (a "two-language stone"); dash: true = never found
    b.push(x, y, s, o.rot ?? 0); const d = o.dash, out = [[-130, 150], [-150, 20], [-136, -110], [-70, -160], [40, -168], [126, -120], [150, 0], [136, 150]], c = o.col ?? null;
    if (!d) b.fill(out, { col: '#c9c0ad', L: 60 }); b.poly([...out, out[0]], { w: 6, dash: d ? [10, 14] : null, col: c }); b.line(-140, 0, 144, 0, { w: 3, prof: 'flat', dash: d ? [6, 10] : null, col: c });
    for (const yy of [-110, -74, -38]) b.scribble(-104 + (yy === -110 ? 30 : 0), yy, 208 - (yy === -110 ? 50 : 0), { h: 7, w: 3, col: c ?? (d ? 'gray' : null) });
    for (const yy of [42, 80, 118]) { const p2 = []; for (let i = 0; i <= 16; i++) p2.push([-108 + i * 13.5, yy + (i % 4 < 2 ? -8 : 6)]); b.curve(p2, { w: 3, prof: 'flat', amp: .5, col: c ?? (d ? 'gray' : null) }); }
    const A = { centre: b.pt(0, 0) }; b.pop(); return A; }

  function car(b, x, y, s = 1, o = {}) {       // small car, side view, facing right. (x, y) = ground point between the wheels
    b.push(x, y, s, o.rot ?? 0, o.flip ? -1 : 1); const col = o.col ?? null;
    b.fill([[-152, -34], [-152, -72], [-122, -84], [-80, -130], [52, -130], [98, -84], [148, -74], [154, -34]], { col, L: 60 });
    b.fill([[-68, -120], [-14, -120], [-14, -86], [-100, -86]], { col: 'paper', L: 10 }); b.fill([[-2, -120], [44, -120], [78, -86], [-2, -86]], { col: 'paper', L: 10 });
    for (const wx of [-92, 94]) { b.disc(wx, -30, 31, { L: 14 }); b.disc(wx, -30, 12, { col: 'paper', L: 4 }); } b.box(136, -70, 14, 12, { col: 'accent', L: 4 });
    const A = { top: b.pt(-10, -130), front: b.pt(154, -50) }; b.pop(); return A; }
  function magnet(b, x, y, s = 1, o = {}) {    // horseshoe magnet, poles pointing up (rotate with o.rot). (x, y) = centre of the bend
    b.push(x, y, s, o.rot ?? 0); const col = o.col ?? null, d = o.dash;
    if (d) { b.poly([[-92, -120], [-92, 0], ...ell(0, 0, 92, 92, PI, 0, 14), [92, -120], [44, -120], [44, 0], ...ell(0, 0, 44, 44, 0, PI, 10), [-44, -120], [-92, -120]], { w: 5, dash: [10, 12], col }); }
    else { b.fill([[-92, -80], [-92, 0], ...ell(0, 0, 92, 92, PI, 0, 14), [92, -80], [44, -80], [44, 0], ...ell(0, 0, 44, 44, 0, PI, 10), [-44, -80]], { col, L: 80 }); b.box(-92, -124, 48, 44, { col: 'accent', L: 14 }); b.box(44, -124, 48, 44, { col: '#8d8d8d', L: 14 }); b.rect(-92, -124, 48, 44, { w: 3 }); b.rect(44, -124, 48, 44, { w: 3 }); }
    const A = { n: b.pt(-68, -124), s: b.pt(68, -124), centre: b.pt(0, -30) }; b.pop(); return A; }
  function peaks(b, x0, x1, y, o = {}) {       // bare high mountains: jagged ink outline with snow lines
    const n = o.n ?? 4, h = o.h ?? 260, R = b.R, w = (x1 - x0) / n, pts = [[x0, y]], tops = [];
    for (let i = 0; i < n; i++) { const px = x0 + w * (i + .35 + R() * .3), ph = h * (.6 + R() * .4); pts.push([x0 + w * i + w * .12, y - ph * .3], [px - w * .12, y - ph * .78], [px, y - ph], [px + w * .14, y - ph * .7], [x0 + w * (i + 1) - w * .08, y - ph * .22 - R() * 20]); tops.push([px, y - ph, ph]); }
    pts.push([x1, y]); if (o.fill) b.fill(pts, { col: o.fill, a: o.fillA ?? .8, L: 80 }); b.poly(pts, { w: o.w ?? 6, col: o.col ?? null });
    for (const [px, py, ph] of tops) { b.poly([[px - w * .1, py + ph * .2], [px - w * .03, py + ph * .14], [px + w * .02, py + ph * .24], [px + w * .08, py + ph * .16], [px + w * .12, py + ph * .27]], { w: 3, prof: 'flat', col: o.col ?? 'gray' }); for (let k = 0; k < 3; k++) b.line(px + w * (.05 + k * .05), py + ph * (.42 + k * .12), px + w * (.12 + k * .06), py + ph * (.62 + k * .1), { w: 2.4, prof: 'flat', col: 'gray' }); }
    return tops; }
  function crater(b, x, y, s = 1, o = {}) {    // impact crater seen at an angle: rim, inner slope, trees on the rim. Fill the lake with NBX.pool at .lake
    b.push(x, y, s); const R = b.R, rim = [], n = 30; for (let i = 0; i < n; i++) { const a = i / n * TAU; rim.push([Math.cos(a) * 330 * (1 + .03 * Math.sin(a * 4 + 1)), Math.sin(a) * 122 * (1 + .05 * Math.sin(a * 3))]); }
    b.fill(rim, { col: o.earth ?? '#d8c6a4', a: .9, L: 80 }); b.loop(rim, { w: 7 }); b.arc(0, -10, 338, PI * 1.08, PI * 1.92, { w: 5 }, 128);
    for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + R() * .1, c1 = Math.cos(a), s1 = Math.sin(a); b.line(c1 * 318, s1 * 114, c1 * 252, s1 * 88 + 6, { w: 2.6, prof: 'tip', col: 'gray', amp: .6 }); }
    for (let i = 0; i < 9; i++) { const a = PI * 1.1 + i / 8 * PI * .8, tx = Math.cos(a) * 336, ty = Math.sin(a) * 126 - 8; b.disc(tx, ty - 12, 11 + R() * 6, { col: '#3f5a3a', L: 4 }); b.line(tx, ty, tx, ty - 8, { w: 3, prof: 'flat' }); }
    const c = b.pt(0, 8), A = { lake: [c[0], c[1], 236 * s, 82 * s], front: b.pt(0, 122), back: b.pt(0, -130) }; b.pop(); return A; }
  function signboard(b, x, y, s = 1, o = {}) { // road sign on two posts. (x, y) = ground centre
    b.push(x, y, s, o.rot ?? 0); const w = o.w ?? 200, h = o.h ?? 110, top = -(o.post ?? 250);
    b.line(-w * .34, 0, -w * .34, top + h, { w: 8, prof: 'flat' }); b.line(w * .34, 0, w * .34, top + h, { w: 8, prof: 'flat' });
    b.box(-w / 2, top, w, h, { col: o.bg ?? '#f4d35e', L: 30 }); b.rect(-w / 2, top, w, h, { w: 6 });
    if (o.text) b.text(o.text, 0, top + (o.sub ? h * .46 : h * .64), { size: o.size ?? 34, font: 'Baloo, Noto, Inter', weight: '800', L: 30 }); if (o.sub) b.text(o.sub, 0, top + h * .84, { size: (o.size ?? 34) * .8, font: 'Baloo, Noto, Inter', weight: '800', L: 20 });
    const A = { centre: b.pt(0, top + h / 2), top: b.pt(0, top) }; b.pop(); return A; }

  function chest(b, x, y, s = 1, o = {}) {     // open treasure chest heaped with coins. (x, y) = base centre. Anchor .mouth
    b.push(x, y, s, 0, o.flip ? -1 : 1); b.fill([[-140, -150], [-120, -250], [130, -262], [140, -150]], { col: '#6a4c2e', L: 40 }); b.poly([[-140, -150], [-120, -250], [130, -262], [140, -150]], { w: 6 });
    b.fill([[-124, -150], [-90, -196], [-30, -214], [50, -206], [110, -180], [126, -150]], { col: '#d9a23a', smooth: true, L: 40 }); for (let i = 0; i < 9; i++) b.arc(-96 + i * 24, -168 - (i % 3) * 12, 15, 0, TAU, { w: 2.6, prof: 'flat' }, 7);
    b.box(-140, -150, 280, 150, { col: '#7a5a38', L: 60 }); b.rect(-140, -150, 280, 150, { w: 7 }); for (const xx of [-84, 84]) b.box(xx - 11, -150, 22, 150, { col: '#d9a23a', L: 10 }); b.box(-20, -112, 40, 44, { col: '#d9a23a', L: 8 }); b.disc(0, -86, 7, { L: 3 });
    const A = { mouth: b.pt(0, -205) }; b.pop(); return A; }
  function sack(b, x, y, s = 1, o = {}) {      // tied gunny sack, (x, y) = base centre; open: true shows peppercorns on top
    b.push(x, y, s, o.rot ?? 0); const p = [[-62, 0], [-74, -70], [-56, -128], [-22, -150], [22, -150], [56, -128], [74, -70], [62, 0]]; b.fill(p, { col: o.col ?? '#c9b38a', smooth: true, L: 40 }); b.loop(p, { w: 6 });
    if (o.open) { b.fill(ell(0, -138, 44, 16, 0, TAU, 14).slice(0, -1), { L: 12 }); for (let i = 0; i < 6; i++) b.disc(-30 + i * 12, -150 - (i % 2) * 7, 7, { L: 2 }); } else { b.curve([[-22, -146], [0, -138], [22, -146]], { w: 5 }); b.curve([[-10, -148], [-22, -178], [-34, -170]], { w: 5, prof: 'tip' }); b.curve([[10, -148], [20, -180], [34, -172]], { w: 5, prof: 'tip' }); }
    b.hatch(-40, -100, 70, 70, 6, { dx: 12, dy: 0, col: 'gray' }); const A = { top: b.pt(0, -150) }; b.pop(); return A; }
  function pepperHeap(b, x, y, s = 1, o = {}) { // heap of black peppercorns, (x, y) = base centre
    b.push(x, y, s); b.fill([[-170, 0], [-110, -60], [-40, -112], [10, -124], [70, -100], [130, -50], [176, 0]], { smooth: true, L: 60 }); for (let i = 0; i < 26; i++) { const u = b.R(), px = -170 + u * 346, top = -122 * Math.sin(PI * u) * .95; b.disc(px, Math.min(-6, top + (b.R() - .3) * 26), 8 + b.R() * 4, { L: 2 }); }
    for (let i = 0; i < 8; i++) b.disc(-210 + b.R() * 420, -4 - b.R() * 8, 7, { L: 2 }); for (let i = 0; i < 7; i++) b.arc(-80 + i * 26, -60 - (i % 3) * 18, 5, PI, TAU * .9, { w: 2, col: 'paper', prof: 'flat', amp: .3 }); const A = { top: b.pt(0, -124) }; b.pop(); return A; }
  function pepperVine(b, x, y, s = 1, o = {}) { // pepper vine climbing a tree trunk. (x, y) = base; h = height
    const h = o.h ?? 520; b.push(x, y, s, 0, o.flip ? -1 : 1); b.curve([[0, 0], [6, -h * .4], [-4, -h * .8], [4, -h]], { w: 30, prof: 'root', col: '#5b4630', amp: 1 });
    if (o.crown !== false) for (const [cx, cy, r] of [[-70, -h - 20, 80], [50, -h - 50, 96], [120, -h + 10, 70], [-10, -h - 90, 74]]) b.fill(ell(cx, cy, r, r * .72, 0, TAU, 14).slice(0, -1), { col: '#4c6a44', a: .9, L: 30 });
    const vine = []; for (let i = 0; i <= 14; i++) { const u = i / 14; vine.push([Math.sin(u * 9) * 26, -20 - u * (h - 60)]); } b.curve(vine, { w: 5, col: '#2f4a2c' });
    for (let i = 1; i < 14; i++) { const [vx, vy] = vine[i], sd = i % 2 ? 1 : -1, lx = vx + sd * 34, ly = vy - 4; b.fill([[vx + sd * 6, vy], [lx - sd * 6, ly - 22], [lx + sd * 20, ly - 10], [lx + sd * 8, ly + 22]], { col: '#4f7a45', smooth: true, L: 8 }); b.line(vx + sd * 6, vy, lx + sd * 12, ly + 2, { w: 2, col: '#2f4a2c', prof: 'flat', amp: .3 });
      if (i % 3 === 0) { const sx = vx - sd * 20; b.line(vx, vy, sx, vy + 12, { w: 2.4, prof: 'flat' }); for (let k = 0; k < 6; k++) b.disc(sx + (k % 2 ? 4 : -4), vy + 14 + k * 9, 5.5, { col: k < 2 ? '#4f7a45' : null, L: 2 }); } }
    const A = { top: b.pt(0, -h) }; b.pop(); return A; }

  function stepTower(b, x, y, s = 1, o = {}) { // stepped stone tower (generic shore-temple outline, purely architectural). (x, y) = base centre; dash: true = a lost one
    b.push(x, y, s); const n = o.tiers ?? 5, d = o.dash, col = o.col ?? null, st2 = { w: d ? 4 : 6, col, dash: d ? [10, 12] : null }; let w = 150, yy = 0; const out = [[-w, 0]];
    for (let i = 0; i < n; i++) { const h = 74 - i * 6, nw = w - 24; out.push([-w, yy - 10], [-nw - 6, yy - 10], [-nw, yy - h]); yy -= h; w = nw; } out.push([-w * .55, yy - 34], [0, yy - 78], [w * .55, yy - 34]);
    const R2 = out.slice(1, -3).reverse().map(([px, py]) => [-px, py]); const full = [...out, ...R2, [150, 0]];
    if (!d) b.fill(full, { col: o.stone ?? '#cfc5b0', L: 80 }); b.poly([...full, full[0]], st2);
    if (!d) { let w2 = 150, y2 = 0; for (let i = 0; i < n; i++) { const h = 74 - i * 6; b.line(-w2 + 8, y2 - 10, w2 - 8, y2 - 10, { w: 3, prof: 'flat' }); for (let k = -1; k <= 1; k++) b.rect(k * (w2 - 50) * .6 - 9, y2 - h + 18, 18, 26, { w: 2.6 }); y2 -= h; w2 -= 24; } b.fill([[-26, 0], [-26, -44], [0, -62], [26, -44], [26, 0]], { L: 20 }); b.line(0, yy - 78, 0, yy - 104, { w: 5, prof: 'tip' }); }
    const A = { top: b.pt(0, yy - 104), centre: b.pt(0, yy / 2) }; b.pop(); return A; }
  function stoneLion(b, x, y, s = 1, o = {}) { // weathered seated stone lion, facing left. (x, y) = base centre
    b.push(x, y, s, 0, o.flip ? -1 : 1); const c2 = o.stone ?? '#a9a394';
    b.fill([[-70, 0], [-78, -90], [-56, -160], [0, -180], [70, -130], [104, -50], [104, 0]], { col: c2, smooth: true, L: 60 }); b.loop([[-70, 0], [-78, -90], [-56, -160], [0, -180], [70, -130], [104, -50], [104, 0]], { w: 6 });
    b.fill(ell(-58, -200, 70, 70, 0, TAU, 14).slice(0, -1), { col: '#8d887b', L: 30 }); b.circle(-58, -200, 70, { w: 6 }); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; b.line(-58 + Math.cos(a) * 50, -200 + Math.sin(a) * 50, -58 + Math.cos(a) * 66, -200 + Math.sin(a) * 66, { w: 3, prof: 'flat' }); }
    b.fill(ell(-66, -200, 44, 42, 0, TAU, 12).slice(0, -1), { col: c2, L: 20 }); b.circle(-66, -200, 44, { w: 5 }); b.line(-92, -210, -78, -206, { w: 5 }); b.line(-58, -206, -44, -210, { w: 5 }); b.fill([[-78, -196], [-58, -196], [-68, -182]], { L: 4 }); b.curve([[-82, -172], [-68, -178], [-54, -172]], { w: 4 });
    b.line(-50, -90, -54, 0, { w: 6 }); b.line(-14, -90, -12, 0, { w: 6 }); b.curve([[104, -30], [150, -60], [140, -120], [160, -140]], { w: 9, prof: 'tip' });
    const A = { head: b.pt(-66, -200) }; b.pop(); return A; }

  function tree(b, x, y, s = 1, o = {}) {      // round forest tree with a coloured canopy. (x, y) = base
    b.push(x, y, s); const c1 = o.col ?? '#3f7a45', h = o.h ?? 260; b.curve([[0, 0], [4, -h * .5], [-2, -h]], { w: 22, prof: 'root', col: o.trunk ?? '#6a4c2e', amp: 1 }); b.curve([[2, -h * .55], [40, -h * .8]], { w: 9, prof: 'tip', col: o.trunk ?? '#6a4c2e' });
    for (const [cx, cy, r] of [[-60, -h - 10, 78], [50, -h - 30, 88], [0, -h - 90, 80], [-20, -h + 20, 70], [90, -h + 30, 56]]) b.fill(ell(cx, cy, r, r * .78, 0, TAU, 14).slice(0, -1), { col: c1, a: .92, L: 20 });
    b.arc(-10, -h - 40, 120, PI * 1.1, PI * 1.9, { w: 4, col: '#2f5a34' }, 92); const A = { top: b.pt(0, -h - 150) }; b.pop(); return A; }
  function loco(b, x, y, s = 1, o = {}) {      // little steam tram engine, facing right. (x, y) = rail under its middle. Anchor .stack for NBX.steam
    b.push(x, y, s, 0, o.flip ? -1 : 1); const c1 = o.col ?? '#2f6a5a';
    b.box(-130, -150, 110, 110, { col: c1, L: 30 }); b.rect(-130, -150, 110, 110, { w: 6 }); b.box(-112, -134, 50, 40, { col: '#cfe6f2', L: 8 }); b.rect(-112, -134, 50, 40, { w: 4 }); b.box(-142, -164, 134, 16, { L: 10 });
    b.fill([[-20, -40], [-20, -118], [120, -118], [140, -96], [140, -40]], { col: c1, L: 30 }); b.poly([[-20, -40], [-20, -118], [120, -118], [140, -96], [140, -40], [-20, -40]], { w: 6 }); b.box(84, -170, 26, 54, { L: 10 }); b.box(76, -182, 42, 14, { L: 6 }); b.disc(30, -124, 16, { col: '#d9a23a', L: 6 });
    b.box(-140, -44, 290, 14, { col: '#c2412d', L: 10 }); b.fill([[150, -44], [176, -14], [150, -14]], { col: '#c2412d', L: 6 }); for (const wx of [-94, -10, 80]) { b.disc(wx, -26, 26, { L: 10 }); b.disc(wx, -26, 9, { col: 'paper', L: 3 }); } b.line(-94, -26, 80, -26, { w: 5, col: '#8d8d8d', prof: 'flat' });
    const A = { stack: b.pt(97, -186), back: b.pt(-140, -30) }; b.pop(); return A; }
  function logWagon(b, x, y, s = 1, o = {}) {  // flat wagon stacked with logs. (x, y) = rail under its middle
    b.push(x, y, s); b.box(-110, -50, 220, 16, { col: '#6a4c2e', L: 10 }); b.rect(-110, -50, 220, 16, { w: 5 }); for (const wx of [-70, 70]) { b.disc(wx, -24, 24, { L: 10 }); b.disc(wx, -24, 8, { col: 'paper', L: 3 }); } b.line(-140, -40, -110, -40, { w: 5 });
    const cols = o.cols ?? ['#b5803a', '#8a4a3a', '#b5803a']; for (const [lx, ly, i] of [[-56, -74, 0], [0, -74, 1], [56, -74, 2], [-28, -118, 1], [28, -118, 0]]) { b.box(lx - 30, ly - 22, 60, 44, { col: cols[i % cols.length], L: 6 }); b.fill(ell(lx + 30, ly, 12, 22, 0, TAU, 10).slice(0, -1), { col: '#e9c98a', L: 4 }); b.rect(lx - 30, ly - 22, 60, 44, { w: 4 }); b.arc(lx + 30, ly, 6, 0, TAU, { w: 2, prof: 'flat' }, 11); }
    b.line(-106, -50, -106, -140, { w: 5 }); b.line(106, -50, 106, -140, { w: 5 }); b.pop(); return b; }
  function railTrack(b, x0, x1, y, o = {}) {   // straight track with sleepers
    for (let x = x0; x <= x1; x += 44) b.box(x - 7, y, 14, 20, { col: '#6a4c2e', L: 2 }); b.line(x0, y, x1, y, { w: 7, col: o.col ?? null }); b.line(x0, y + 22, x1, y + 22, { w: 4, col: 'gray' }); return b; }

  // ------------------------------------------------------------------ live pieces (drawn every frame; cheap)
  function flame(g, x, y, s = 1, t = 0, o = {}) { const f = 1 + .14 * Math.sin(t * 11) + .07 * Math.sin(t * 17.3), a = o.a ?? 1; if (a <= 0) return; g.save(); g.globalAlpha *= a;
    if (o.glow !== 0) { const r = (o.glow ?? 150) * s * (.94 + .06 * f), gl = g.createRadialGradient(x, y - 14 * s, 3, x, y - 14 * s, r); gl.addColorStop(0, 'rgba(240,170,60,0.5)'); gl.addColorStop(.45, 'rgba(240,170,60,0.16)'); gl.addColorStop(1, 'rgba(240,170,60,0)'); g.fillStyle = gl; g.fillRect(x - r, y - r - 14 * s, 2 * r, 2 * r); }
    const lean = Math.sin(t * 6.3) * 3 * s; for (const [col, k] of [[st().accent, 1], ['#f0aa3c', .66], ['#fff0c0', .34]]) { const h = 46 * s * k * f, w = 13 * s * k; g.fillStyle = col; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 1.1, y - h * .5, x + lean * k, y - h); g.quadraticCurveTo(x + w * 1.1, y - h * .5, x + w, y); g.quadraticCurveTo(x, y + w * .9, x - w, y); g.fill(); }
    g.restore(); }
  function steam(g, x, y, s = 1, t = 0, o = {}) { const n = o.n ?? 3, a = o.a ?? 1; if (a <= 0) return; g.save(); g.strokeStyle = colOf(o.col ?? 'gray'); g.lineCap = 'round';
    for (let i = 0; i < n; i++) { const ph = (t * (o.speed ?? .45) + i / n) % 1, x0 = x + (i - (n - 1) / 2) * 22 * s, rise = (o.h ?? 150) * s; g.globalAlpha = a * Math.sin(PI * ph) * .8; g.lineWidth = (3 + 3 * ph) * s; g.beginPath();
      for (let k = 0; k <= 10; k++) { const u = k / 10, yy = y - rise * (ph * .6 + u * .5), xx = x0 + Math.sin(u * 5 + t * 1.6 + i * 2) * 13 * s * (.4 + u); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
    g.restore(); }
  function birds(g, t, o = {}) { const n = o.n ?? 4, y = o.y ?? 700, bat = o.bat, sp = o.speed ?? 46; g.save(); g.strokeStyle = colOf(o.col ?? null); g.fillStyle = g.strokeStyle; g.lineWidth = o.w ?? 3.5; g.lineCap = 'round'; g.globalAlpha *= o.a ?? 1;
    for (let i = 0; i < n; i++) { const x = ((i * 263 + t * sp * (1 + (i % 3) * .2) + (o.x0 ?? 0)) % (W + 300)) - 150, yy = y + Math.sin(i * 2.4 + t * .9) * 26 + (i * 53 % 90), f = Math.sin(t * (bat ? 13 : 7) + i * 1.9) * (bat ? 11 : 8), k = (o.s ?? 1) * (.8 + (i % 3) * .2);
      g.beginPath(); if (bat) { g.moveTo(x - 24 * k, yy - f); g.lineTo(x - 12 * k, yy - 2 * k); g.lineTo(x - 7 * k, yy + 5 * k); g.lineTo(x, yy - 3 * k); g.lineTo(x + 7 * k, yy + 5 * k); g.lineTo(x + 12 * k, yy - 2 * k); g.lineTo(x + 24 * k, yy - f); g.lineTo(x + 10 * k, yy + 9 * k - f * .2); g.lineTo(x, yy + 5 * k); g.lineTo(x - 10 * k, yy + 9 * k - f * .2); g.closePath(); g.fill(); }
      else { g.moveTo(x - 18 * k, yy - f); g.quadraticCurveTo(x - 7 * k, yy - 9 * k, x, yy); g.quadraticCurveTo(x + 7 * k, yy - 9 * k, x + 18 * k, yy - f); g.stroke(); } }
    g.restore(); }
  function water(g, x0, x1, y0, y1, t, o = {}) {   // backwater surface: drifting ink dashes (no fill)
    const R = rng(o.seed ?? 5), n = o.n ?? 22, a = o.a ?? 1; if (a <= 0) return; g.save(); g.strokeStyle = colOf(o.col ?? 'gray'); g.lineCap = 'round';
    for (let i = 0; i < n; i++) { const yy = y0 + R() * (y1 - y0), u = (yy - y0) / Math.max(1, y1 - y0), len = 40 + R() * 90 * (.5 + u), span = x1 - x0 + 200, x = x0 - 100 + ((R() * span + t * (10 + 22 * u) * (i % 2 ? 1 : -.6)) % span + span) % span;
      g.globalAlpha = a * (.25 + .5 * u) * (.6 + .4 * Math.sin(t * 1.7 + i)); g.lineWidth = 2 + 3 * u; g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + len / 2, yy - 5 - 4 * Math.sin(t * 2 + i), x + len, yy); g.stroke(); }
    g.restore(); }
  function ripples(g, x, y, w, t, o = {}) { g.save(); g.strokeStyle = colOf(o.col ?? 'gray'); g.lineWidth = o.w ?? 3; const a = o.a ?? 1; for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; g.globalAlpha = a * (1 - ph) * .7; g.beginPath(); g.ellipse(x, y, w * (.35 + ph * .75), w * .09 * (.35 + ph * .75), 0, PI * .05, PI * .95); g.stroke(); g.beginPath(); g.ellipse(x, y, w * (.35 + ph * .75), w * .09 * (.35 + ph * .75), 0, PI * 1.2, PI * 1.8); g.stroke(); } g.restore(); }
  function footprints(g, path, p, o = {}) {        // path: [[x, y], ...]; prints appear one by one as p goes 0 -> 1
    const n = o.n ?? 8, s = o.s ?? 1; g.save(); g.fillStyle = colOf(o.col ?? null);
    const at = u => { const f = u * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), q = f - i; return [mix(path[i][0], path[i + 1][0], q), mix(path[i][1], path[i + 1][1], q), Math.atan2(path[i + 1][1] - path[i][1], path[i + 1][0] - path[i][0])]; };
    for (let i = 0; i < n; i++) { const a = cl(p * n - i); if (a <= 0) break; const [x, y, ang] = at((i + .5) / n), side = i % 2 ? 1 : -1, k = s * (o.shrink ? 1 - (o.shrink * i) / n : 1); g.save(); g.translate(x, y); g.rotate(ang); g.translate(0, side * 17 * k); const sc = (.6 + .4 * back(a)) * k; g.scale(sc, sc); g.globalAlpha = (o.a ?? .9) * a * (o.fade ? 1 - o.fade * cl(p * n - i - 3) / 3 : 1);
      g.beginPath(); g.ellipse(6, 0, 17, 9, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-17, side * 1.5, 8, 7, 0, 0, TAU); g.fill(); for (let d = 0; d < 4; d++) { g.beginPath(); g.arc(26 - Math.abs(d - 1.5) * 2.2, (d - 1.5) * 5.4, 2.7, 0, TAU); g.fill(); } g.restore(); }
    g.restore(); }
  function doorLeaf(g, x, y, w, h, open, o = {}) {  // (x, y) = bottom centre of the opening; hinge on the left; open 0 -> 1
    const e = cl(open), lw = w * (1 - .78 * e), sk = h * .1 * e; g.save();
    if (e > 0 && o.light !== false) { const gr = g.createLinearGradient(x - w / 2 + lw, 0, x + w / 2, 0); gr.addColorStop(0, 'rgba(240,180,80,0.0)'); gr.addColorStop(1, `rgba(240,180,80,${.75 * e})`); g.fillStyle = gr; g.fillRect(x - w / 2 + lw, y - h, w - lw, h);
      g.fillStyle = `rgba(240,180,80,${.22 * e})`; g.beginPath(); g.moveTo(x - w / 2 + lw, y); g.lineTo(x + w / 2, y); g.lineTo(x + w / 2 + 260 * e, y + 300); g.lineTo(x - w / 2 + lw - 120 * e, y + 300); g.closePath(); g.fill(); }
    g.fillStyle = o.col ?? '#5b4630'; g.strokeStyle = st().ink; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - w / 2, y - h); g.lineTo(x - w / 2 + lw, y - h + sk); g.lineTo(x - w / 2 + lw, y - sk * .4); g.lineTo(x - w / 2, y); g.closePath(); g.fill(); g.stroke();
    g.lineWidth = 3; for (const u of [.33, .66]) { g.beginPath(); g.moveTo(x - w / 2 + lw * u, y - h + sk * u + 10); g.lineTo(x - w / 2 + lw * u, y - sk * .4 * u - 10); g.stroke(); }
    g.fillStyle = st().ink; g.beginPath(); g.arc(x - w / 2 + lw * .84, y - h * .48, 9, 0, TAU); g.fill(); g.restore(); }
  function magnifier(g, x, y, r = 110, o = {}) { const rot = o.rot ?? .7; g.save(); g.translate(x, y); g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
    g.strokeStyle = st().ink; g.lineCap = 'round'; g.lineWidth = r * .15; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.lineWidth = r * .2; g.beginPath(); g.moveTo(Math.cos(rot) * r * 1.08, Math.sin(rot) * r * 1.08); g.lineTo(Math.cos(rot) * r * 2.1, Math.sin(rot) * r * 2.1); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = r * .06; g.beginPath(); g.arc(0, 0, r * .74, PI * 1.1, PI * 1.45); g.stroke(); g.restore(); }
  function coin(g, x, y, r, spin = 0, o = {}) { const sx = Math.cos(spin); g.save(); g.translate(x, y); g.globalAlpha *= o.a ?? 1; g.scale(Math.max(.12, Math.abs(sx)), 1); g.fillStyle = o.col ?? '#d9a23a'; g.strokeStyle = st().ink; g.lineWidth = Math.max(3, r * .12); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.stroke();
    if (Math.abs(sx) > .3) { g.fillStyle = st().ink; g.font = `800 ${r * 1.1}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.sym ?? '₹', 0, r * .06); } g.restore(); }
  function pulse(g, x, y, r, t, o = {}) { const n = o.n ?? 3, a = o.a ?? 1; if (a <= 0) return; g.save(); g.strokeStyle = colOf(o.col ?? 'accent'); for (let i = 0; i < n; i++) { const ph = (t * (o.speed ?? .7) + i / n) % 1; g.globalAlpha = a * (1 - ph) * .8; g.lineWidth = (o.w ?? 6) * (1 - ph * .6); g.beginPath(); g.ellipse(x, y, r * (.25 + ph * .75), r * (.25 + ph * .75) * (o.squash ?? 1), 0, 0, TAU); g.stroke(); } g.restore(); }
  function eyes(g, x, y, s = 1, t = 0, o = {}) {    // a pair of eyes in the dark; they blink
    const a = o.a ?? 1; if (a <= 0) return; const bl = Math.pow(Math.max(0, Math.sin(t * 1.9 + (o.phase ?? 0))), 40), open = 1 - bl; g.save(); g.globalAlpha *= a; for (const sx of [-1, 1]) { g.fillStyle = o.col ?? '#f3e2a8'; g.beginPath(); g.ellipse(x + sx * 20 * s, y, 11 * s, 7 * s * open + .5, sx * -.2, 0, TAU); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.ellipse(x + sx * 20 * s + Math.sin(t * .8) * 2 * s, y, 3 * s, 6 * s * open, 0, 0, TAU); g.fill(); } g.restore(); }
  function burst(g, x, y, r, p, o = {}) {           // comic emphasis lines popping out of a point
    if (p <= 0 || p >= 1) return; const n = o.n ?? 10, e = eout(p); g.save(); g.strokeStyle = colOf(o.col ?? 'accent'); g.lineWidth = o.w ?? 7; g.lineCap = 'round'; g.globalAlpha *= 1 - p * p;
    for (let i = 0; i < n; i++) { const a = i / n * TAU + (o.rot ?? .3), r0 = r * (.45 + .35 * e), r1 = r * (.6 + .5 * e) + (i % 2) * r * .14; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } g.restore(); }
  function splat(g, x, y, r, p, o = {}) {           // ink splatter: a blot with flung droplets
    if (p <= 0) return; const R = rng(o.seed ?? 9), e = eout(cl(p)), n = o.n ?? 22; g.save(); g.fillStyle = colOf(o.col ?? null); g.globalAlpha *= o.a ?? 1;
    g.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU, rr = r * .34 * Math.min(1, e * 1.6) * (1 + .28 * Math.sin(a * 5 + (o.seed ?? 9)) + .14 * Math.sin(a * 9)); i ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : g.moveTo(x + rr, y); } g.fill();
    for (let i = 0; i < n; i++) { const a = R() * TAU, d = r * (.35 + R() * .75) * e, rr = (2 + R() * R() * r * .11) * Math.min(1, e * 2), st2 = R() < .3; g.beginPath(); if (st2) g.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, rr * 2.2, rr * .7, a, 0, TAU); else g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, rr, 0, TAU); g.fill(); }
    g.restore(); }
  function beam(g, x, y, ang, spread, len, a = 1, col = '240,180,80') { if (a <= 0) return; g.save(); const gr = g.createRadialGradient(x, y, 4, x, y, len); gr.addColorStop(0, `rgba(${col},${.55 * a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(x, y); g.arc(x, y, len, ang - spread / 2, ang + spread / 2); g.closePath(); g.fill(); g.restore(); }
  function bubbles(g, list, t, o = {}) {            // chat bubbles: [{ x, y, w, h, t0, side: 'l' | 'r', text?, col?, typing? }]
    for (const q0 of list) { const p = cl((t - q0.t0) / .28); if (p <= 0) continue; const s = back(p), h = q0.h ?? 64, left = q0.side !== 'r'; let q = q0; g.save();
      if (q0.text) { g.font = `${q0.weight ?? 700} ${q0.size ?? 34}px ${q0.font ?? 'Noto, Baloo, Inter'}`; const need = g.measureText(q0.text).width + 56; if (need > q0.w) q = { ...q0, w: need, x: left ? q0.x : q0.x - (need - q0.w) }; }   // the bubble grows to fit its text
      g.translate(left ? q.x : q.x + q.w, q.y + h); g.scale(s, s); g.translate(left ? 0 : -q.w, -h);
      g.fillStyle = q.col ?? (left ? '#ffffff' : '#dcebd0'); g.strokeStyle = st().ink; g.lineWidth = 3.5; g.beginPath(); g.roundRect(0, 0, q.w, h, Math.min(24, h / 2)); g.fill(); g.stroke(); g.beginPath(); if (left) { g.moveTo(4, h - 22); g.lineTo(-14, h + 2); g.lineTo(22, h - 4); } else { g.moveTo(q.w - 4, h - 22); g.lineTo(q.w + 14, h + 2); g.lineTo(q.w - 22, h - 4); } g.fill(); g.stroke();
      if (q.typing && t < q.t0 + (q.typing === true ? 99 : q.typing)) { g.fillStyle = st().ink; for (let i = 0; i < 3; i++) { g.globalAlpha = .35 + .65 * Math.max(0, Math.sin(t * 7 - i * .9)); g.beginPath(); g.arc(q.w / 2 + (i - 1) * 22, h / 2, 7, 0, TAU); g.fill(); } }
      else if (q.text) { g.fillStyle = q.ink ?? st().ink; g.font = `${q.weight ?? 700} ${q.size ?? 34}px ${q.font ?? 'Noto, Baloo, Inter'}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q.text, q.w / 2, h / 2 + 2); }
      else { g.strokeStyle = 'rgba(40,36,32,0.5)'; g.lineWidth = 6; g.lineCap = 'round'; const rows = h > 80 ? 2 : 1; for (let r = 0; r < rows; r++) { g.beginPath(); g.moveTo(20, h / 2 + (r - (rows - 1) / 2) * 24); g.lineTo(q.w - 20 - r * 40, h / 2 + (r - (rows - 1) / 2) * 24); g.stroke(); } }
      g.restore(); } }
  function rain(g, t, o = {}) { const R = rng(o.seed ?? 4), n = o.n ?? 60, a = o.a ?? 1; if (a <= 0) return; g.save(); g.strokeStyle = colOf(o.col ?? 'gray'); g.lineWidth = 2.5; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const v = .6 + R() * .8, x = (R() * (W + 300) - t * 150 * v) % (W + 300), y = (R() * (H + 100) + t * 1000 * v) % (H + 100) - 50; g.globalAlpha = a * (.2 + .3 * v); g.beginPath(); g.moveTo((x + W + 300) % (W + 300) - 100, y); g.lineTo((x + W + 300) % (W + 300) - 112, y + 44 * v); g.stroke(); } g.restore(); }

  const mixCol = (c1, c2, u) => `rgb(${Math.round(mix(c1[0], c2[0], u))},${Math.round(mix(c1[1], c2[1], u))},${Math.round(mix(c1[2], c2[2], u))})`;   // c = [r, g, b]
  function pool(g, x, y, rx, ry, col, a = 1, t = 0, o = {}) {   // a body of water seen from above at an angle; colour can change every frame
    if (a <= 0) return; g.save(); g.globalAlpha *= a; g.fillStyle = col; g.beginPath(); for (let i = 0; i <= 36; i++) { const an = i / 36 * TAU, k = 1 + .035 * Math.sin(an * 5 + (o.seed ?? 1)) + .02 * Math.sin(an * 9); i ? g.lineTo(x + Math.cos(an) * rx * k, y + Math.sin(an) * ry * k) : g.moveTo(x + rx * k, y); } g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.lineCap = 'round'; for (let i = 0; i < (o.glints ?? 5); i++) { const px = x + Math.sin(i * 2.4 + 1) * rx * .6 + Math.sin(t * .5 + i) * 14, py = y + Math.cos(i * 1.7) * ry * .55, l = 30 + (i * 17 % 30); g.globalAlpha = a * (.35 + .35 * Math.sin(t * 1.6 + i * 2)); g.beginPath(); g.moveTo(px - l / 2, py); g.quadraticCurveTo(px, py - 5, px + l / 2, py); g.stroke(); }
    g.restore(); }
  function meteor(g, x, y, ang, s = 1, t = 0, a = 1) {          // burning rock with a tail streaming back along ang
    if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(ang); const L = 300 * s * (1 + .06 * Math.sin(t * 23));
    for (const [col, w, l] of [['rgba(240,170,60,0.35)', 46, 1], [st().accent, 26, .72], ['#f0aa3c', 14, .5]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, -w * s / 2); g.lineTo(-L * l, (Math.sin(t * 17 + w) * 5) * s); g.lineTo(0, w * s / 2); g.fill(); }
    g.fillStyle = st().ink; g.beginPath(); for (let i = 0; i <= 10; i++) { const an = i / 10 * TAU, r = 24 * s * (1 + .18 * Math.sin(i * 2.3)); i ? g.lineTo(Math.cos(an) * r, Math.sin(an) * r) : g.moveTo(r, 0); } g.fill(); g.restore(); }
  function microbes(g, cx, cy, r, t, n = 14, o = {}) {          // rod-shaped microbes drifting inside a circle of radius r
    const R = rng(o.seed ?? 8); g.save(); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const a0 = R() * TAU, d = Math.sqrt(R()) * r * .82, sp = .2 + R() * .5, ph = R() * TAU, len = (o.len ?? 34) * (.7 + R() * .6);
      const x = cx + Math.cos(a0 + t * sp * .25) * d + Math.sin(t * 1.3 + ph) * 8, y = cy + Math.sin(a0 + t * sp * .25) * d + Math.cos(t * 1.1 + ph) * 8, an = ph + t * sp, grow = cl((o.grow ?? 1) * n - i);
      if (grow <= 0) continue; g.globalAlpha = (o.a ?? 1) * grow; g.strokeStyle = o.col ?? '#d9677f'; g.lineWidth = (o.w ?? 15) * (.7 + .3 * grow); g.beginPath(); g.moveTo(x - Math.cos(an) * len / 2, y - Math.sin(an) * len / 2); g.lineTo(x + Math.cos(an) * len / 2, y + Math.sin(an) * len / 2); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - Math.cos(an) * len * .3, y - Math.sin(an) * len * .3 - 3); g.lineTo(x + Math.cos(an) * len * .1, y + Math.sin(an) * len * .1 - 3); g.stroke(); }
    g.restore(); }
  function fieldLines(g, x, y, s, t, a = 1, o = {}) {           // pulsing dashed arcs above a magnet's poles
    if (a <= 0) return; g.save(); g.strokeStyle = colOf(o.col ?? 'accent'); g.lineWidth = 4; g.setLineDash([10, 12]); g.lineDashOffset = -t * 40; for (let i = 0; i < 3; i++) { g.globalAlpha = a * (.75 - i * .2); g.beginPath(); g.ellipse(x, y, 68 * s, (70 + i * 62) * s, 0, PI, TAU); g.stroke(); } g.setLineDash([]); g.restore(); }

  function heart(g, x, y, s = 1, t = 0, o = {}) {              // beating heart; o.bpm sets the pace, o.col the fill
    const bpm = o.bpm ?? 80, ph = (t * bpm / 60) % 1, k = s * (1 + (o.amp ?? .16) * (Math.exp(-ph * 9) + .5 * Math.exp(-Math.pow((ph - .22) * 14, 2)))), a = o.a ?? 1; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(k, k);
    g.fillStyle = o.col ?? st().accent; g.strokeStyle = st().ink; g.lineWidth = 6 / k; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, 46); g.bezierCurveTo(-70, -6, -62, -66, -28, -66); g.bezierCurveTo(-10, -66, 0, -52, 0, -40); g.bezierCurveTo(0, -52, 10, -66, 28, -66); g.bezierCurveTo(62, -66, 70, -6, 0, 46); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 5 / k; g.lineCap = 'round'; g.beginPath(); g.arc(-26, -36, 16, PI * 1.05, PI * 1.5); g.stroke(); g.restore(); }
  function ecg(g, x0, x1, y, t, o = {}) {                      // scrolling heartbeat trace between x0 and x1
    const bpm = o.bpm ?? 80, a = o.a ?? 1, amp = o.amp ?? 60; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = colOf(o.col ?? 'accent'); g.lineWidth = o.w ?? 6; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
    for (let x = x0; x <= x1; x += 6) { const ph = (((x - x0) / (o.span ?? 260) * (bpm / 80) - t * bpm / 60) % 1 + 1) % 1, v = ph < .08 ? -ph / .08 * .25 : ph < .14 ? -.25 + (ph - .08) / .06 * 1.25 : ph < .2 ? 1 - (ph - .14) / .06 * 1.5 : ph < .26 ? -.5 + (ph - .2) / .06 * .5 : 0; x === x0 ? g.moveTo(x, y - v * amp) : g.lineTo(x, y - v * amp); }
    g.stroke(); g.restore(); }
  function desk(b, x, y, s = 1, o = {}) {      // school desk, side view. (x, y) = floor under the centre. Anchor .top = desk surface centre
    b.push(x, y, s, 0, o.flip ? -1 : 1); b.box(-120, -150, 240, 18, { L: 20 }); b.line(-104, -132, -110, 0, { w: 9, prof: 'flat' }); b.line(104, -132, 110, 0, { w: 9, prof: 'flat' }); b.line(-106, -60, 106, -60, { w: 4, prof: 'flat' });
    if (o.paper !== false) { b.fill([[-60, -152], [40, -152], [56, -176], [-44, -176]], { col: '#fbf7ee', L: 8 }); b.poly([[-60, -152], [40, -152], [56, -176], [-44, -176], [-60, -152]], { w: 3.5 }); }
    const A = { top: b.pt(0, -152), paper: b.pt(0, -164) }; b.pop(); return A; }

  function calendar(b, x, y, s = 1, o = {}) {  // tear-off calendar page. (x, y) = centre. o.head = month, o.big = day number
    b.push(x, y, s, o.rot ?? 0); b.box(-130, -150, 260, 300, { col: '#fbf7ee', L: 40 }); b.box(-130, -150, 260, 78, { col: 'accent', L: 30 }); b.rect(-130, -150, 260, 300, { w: 7 }); for (const rx of [-70, 70]) b.arc(rx, -150, 13, PI * .9, PI * 2.1, { w: 6 }, 24);
    if (o.head) b.text(o.head, 0, -92, { size: o.headSize ?? 44, col: 'paper', font: 'Baloo, Noto', weight: '800', L: 20 }); if (o.big != null) b.text(String(o.big), 0, 104, { size: o.bigSize ?? 170, font: 'Baloo, Inter', weight: '800', L: 40 });
    const A = { centre: b.pt(0, 0), num: b.pt(0, 104) }; b.pop(); return A; }
  function firework(g, x, y, r, p, o = {}) {                   // one firework shell: p 0 -> 1 (rise, burst, fade)
    if (p <= 0 || p >= 1) return; const n = o.n ?? 16, col = o.col ?? st().accent; g.save(); g.lineCap = 'round';
    if (p < .25) { g.strokeStyle = col; g.lineWidth = 4; g.globalAlpha *= .8; const yy = y + (1 - p / .25) * (o.rise ?? 380); g.beginPath(); g.moveTo(x, yy + 50); g.lineTo(x, yy); g.stroke(); }
    else { const u = (p - .25) / .75, e = eout(u); g.globalAlpha *= 1 - u * u; for (let i = 0; i < n; i++) { const a = i / n * TAU + (o.rot ?? 0), r1 = r * e, r0 = r * e * .55, drop = u * u * r * .25; g.strokeStyle = i % 2 ? col : (o.col2 ?? '#d9a23a'); g.lineWidth = 5;
        g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 + drop); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1 + drop); g.stroke(); g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(x + Math.cos(a) * r1 * 1.08, y + Math.sin(a) * r1 * 1.08 + drop, 4.5, 0, TAU); g.fill(); } }
    g.restore(); }

  function seaEdge(g, edge, y0, y1, t, o = {}) {               // sea filling everything right of x = edge (wavy shoreline); move edge to make the tide go out or come back
    const col = o.col ?? 'rgba(61,107,140,0.55)'; g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(1500, y0); for (let y = y0; y <= y1; y += 20) g.lineTo(edge + (y - y0) * (o.slant ?? -.25) + Math.sin(y * .04 + t * 2) * 12, y); g.lineTo(1500, y1); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); for (let y = y0; y <= y1; y += 20) { const x = edge + (y - y0) * (o.slant ?? -.25) + Math.sin(y * .04 + t * 2) * 12; y === y0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const yy = y0 + 20 + i * (y1 - y0 - 30) / 7, x = Math.max(edge + 60, edge + 90 + ((i * 173 + t * 30) % 500)); g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + 40, yy - 8, x + 80, yy); g.stroke(); } g.restore(); }

  function note(g, x, y, s = 1, o = {}) {                      // a music note (o.two = beamed pair)
    const a = o.a ?? 1; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); g.fillStyle = g.strokeStyle = colOf(o.col ?? null); g.lineWidth = 6; g.lineCap = 'round';
    const head = hx => { g.beginPath(); g.ellipse(hx, 0, 17, 12, -.4, 0, TAU); g.fill(); g.beginPath(); g.moveTo(hx + 15, -4); g.lineTo(hx + 15, -70); g.stroke(); };
    head(0); if (o.two) { head(48); g.lineWidth = 12; g.beginPath(); g.moveTo(15, -68); g.lineTo(63, -68); g.stroke(); } else { g.beginPath(); g.moveTo(15, -70); g.quadraticCurveTo(44, -58, 36, -30); g.stroke(); } g.restore(); }
  function musicNotes(g, x, y, t, o = {}) {                    // notes drifting up and out of a point, looping
    const n = o.n ?? 5, a = o.a ?? 1; if (a <= 0) return; for (let i = 0; i < n; i++) { const ph = ((t * (o.speed ?? .35) + i / n) % 1), dir = (o.dir ?? 1), xx = x + dir * ph * (o.reach ?? 220) + Math.sin(ph * 7 + i * 2) * 26, yy = y - ph * (o.rise ?? 200) + Math.cos(i * 3) * 20;
      note(g, xx, yy, (o.s ?? .7) * (.7 + .5 * ph), { a: a * Math.sin(PI * ph), rot: Math.sin(t * 2 + i) * .25, two: i % 2 === 0, col: o.col }); } }
  function soundWaves(g, x, y, t, o = {}) { const a = o.a ?? 1; if (a <= 0) return; g.save(); g.strokeStyle = colOf(o.col ?? 'accent'); g.lineCap = 'round'; const ang = o.ang ?? 0; for (let i = 0; i < 3; i++) { const ph = ((t * 1.2 + i / 3) % 1), r = (o.r ?? 120) * (.3 + ph * .7); g.globalAlpha = a * (1 - ph); g.lineWidth = 7 * (1 - ph * .5); g.beginPath(); g.arc(x, y, r, ang - .7, ang + .7); g.stroke(); } g.restore(); }
  function face(g, x, y, r, mood = 0, t = 0, o = {}) {         // simple face; mood -1 (annoyed) .. 0 .. +1 (delighted)
    const a = o.a ?? 1; if (a <= 0) return; const m = cl(mood, -1, 1); g.save(); g.globalAlpha *= a; g.translate(x, y); g.fillStyle = o.col ?? mixCol([226, 150, 130], [242, 205, 120], (m + 1) / 2); g.strokeStyle = st().ink; g.lineWidth = r * .07; g.lineCap = 'round';
    g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.stroke(); const bl = Math.pow(Math.max(0, Math.sin(t * 1.9 + x)), 40);
    for (const sx of [-1, 1]) { g.fillStyle = st().ink; g.beginPath(); g.ellipse(sx * r * .36, -r * .14, r * .09, r * .12 * (1 - bl) * (m > .5 ? .5 : 1) + 1, 0, 0, TAU); g.fill(); const am = Math.max(0, -m), sd = o.sad ? -1 : 1; g.beginPath(); g.moveTo(sx * r * .56, -r * .42 - sd * r * .1 * am - (sd < 0 ? 0 : r * .12 * am)); g.lineTo(sx * r * .2, -r * .42 + sd * r * .16 * am - (m > 0 ? r * .06 * m : 0)); g.stroke(); }   // o.sad: worried brows (inner ends up) instead of angry ones
    g.beginPath(); g.moveTo(-r * .4, r * .42 - m * r * .08); g.quadraticCurveTo(0, r * .42 + m * r * .42, r * .4, r * .42 - m * r * .08); g.stroke(); g.restore(); }
  function shield(b, x, y, s = 1, o = {}) { b.push(x, y, s); const p = [[0, -110], [86, -78], [80, 10], [50, 70], [0, 110], [-50, 70], [-80, 10], [-86, -78]]; b.fill(p, { col: o.col ?? '#5a8f5a', L: 50 }); b.poly([...p, p[0]], { w: 8 }); b.poly([[-36, -4], [-8, 30], [42, -40]], { w: 13, col: 'paper' }); const A = { centre: b.pt(0, 0) }; b.pop(); return A; }

  // pal: a colourful cartoon person (big head with an expressive face), drawn live so it can blink, bob and change mood. Feet at (x, y), h = body height to the shoulders x 1.2.
  //   o: { mood -1..1, shirt, bottom: 'mundu' | 'pants' | 'skirt' | 'sari', bottomCol, hair: 'short' | 'bun' | 'grey' | 'long' | 'bald' | 'cap', skin, pose: 'down' | 'up' | 'point' | 'phone' | 'hold' | 'wave' | 'think' | 'hips' | 'cheer', flip, stride 0..1, prop(g) }
  function pal(g, x, y, h = 300, t = 0, o = {}) {
    const k = h / 300, f = o.flip ? -1 : 1, ink = st().ink, skin = o.skin ?? '#e2a878', shirt = o.shirt ?? '#3d6b8c', bot = o.bottom ?? 'mundu', pose = o.pose ?? 'down', a = o.a ?? 1, strd = o.stride ?? 0; if (a <= 0) return { hand: [x, y], head: [x, y - h] };
    g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(k * f, k); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = ink; g.lineWidth = 6;
    const P = pts => { g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); g.stroke(); }, sp = strd * 14;
    if (o.hair === 'long') { g.fillStyle = o.hairCol ?? '#2b2420'; g.beginPath(); g.roundRect(-66, -350, 132, 150, 50); g.fill(); }
    g.fillStyle = '#5b4630'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * (18 + sp), -6, 20, 10, 0, 0, TAU); g.fill(); g.stroke(); }
    if (bot === 'pants') { g.fillStyle = o.bottomCol ?? '#3d4a6a'; P([[-32, -134], [32, -134], [30 + sp, -12], [6 + sp * .6, -12], [0, -92], [-6 - sp * .6, -12], [-30 - sp, -12]]); }
    else if (bot === 'skirt' || bot === 'sari') { g.fillStyle = o.bottomCol ?? (bot === 'sari' ? '#b5456a' : '#c2412d'); P([[-32, -134], [32, -134], [54, -14], [-54, -14]]); if (bot === 'sari') { g.strokeStyle = '#d9a23a'; g.lineWidth = 7; g.beginPath(); g.moveTo(-50, -22); g.lineTo(50, -22); g.stroke(); g.strokeStyle = ink; g.lineWidth = 6; } }
    else { g.fillStyle = o.bottomCol ?? '#f6f1e4'; P([[-32, -134], [32, -134], [38 + sp, -16], [-38 - sp, -16]]); g.strokeStyle = '#d9a23a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-36 - sp, -26); g.lineTo(36 + sp, -26); g.stroke(); g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.moveTo(6, -130); g.lineTo(12, -30); g.stroke(); g.lineWidth = 6; }
    const arm = (sx, ex, ey) => { g.strokeStyle = ink; g.lineWidth = 30; g.beginPath(); g.moveTo(sx * 36, -222); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = shirt; g.lineWidth = 20; g.beginPath(); g.moveTo(sx * 36, -222); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = ink; g.lineWidth = 6; g.fillStyle = skin; g.beginPath(); g.arc(ex, ey, 14, 0, TAU); g.fill(); g.stroke(); };
    const wv = Math.sin(t * 7) * 14; let hand = [48, -140];
    const L = { down: [-50, -138], up: [-76, -300], cheer: [-78, -306 + wv * .4], hips: [-58, -160], wave: [-50, -138], point: [-50, -138], phone: [-50, -138], hold: [-50, -138], think: [-50, -138] }[pose] || [-50, -138];
    const R = { down: [50, -138], up: [76, -300], cheer: [78, -306 - wv * .4], hips: [58, -160], wave: [84 + wv * .5, -296 + Math.abs(wv) * .4], point: [112, -238], phone: [64, -196], hold: [86, -178], think: [34, -256] }[pose] || [50, -138];
    arm(-1, L[0], L[1]);
    g.fillStyle = shirt; g.beginPath(); g.roundRect(-40, -240, 80, 116, 22); g.fill(); g.stroke();
    if (bot === 'sari') { g.fillStyle = o.bottomCol ?? '#b5456a'; P([[-40, -150], [-40, -190], [30, -240], [40, -236], [40, -210], [-20, -130]]); }
    arm(1, R[0], R[1]); hand = R;
    if (o.hair === 'bun') { g.fillStyle = o.hairCol ?? '#2b2420'; g.beginPath(); g.arc(-44, -346, 24, 0, TAU); g.fill(); g.stroke(); }
    g.restore(); const hy = y - 296 * k, hx = x; face(g, hx, hy, 62 * k, o.mood ?? 0, t, { col: skin, a, sad: o.sad });
    g.save(); g.globalAlpha *= a; g.translate(hx, hy); g.scale(k * f, k); g.fillStyle = o.hairCol ?? (o.hair === 'grey' ? '#b9b4ac' : '#2b2420'); g.strokeStyle = ink; g.lineWidth = 5;
    if (o.hair === 'cap') { g.fillStyle = o.capCol ?? '#c2412d'; g.beginPath(); g.arc(0, -2, 64, PI * 1.13, PI * 1.87); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.roundRect(18, -40, 72, 14, 7); g.fill(); g.stroke(); }
    else if (o.hair !== 'bald') { g.beginPath(); g.arc(0, 0, 63, PI * 1.08, PI * 1.92); g.quadraticCurveTo(20, -34, 0, -40); g.quadraticCurveTo(-30, -30, -59, -24); g.closePath(); g.fill(); }
    if (o.glasses) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 4; for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * 22, -8, 17, 0, TAU); g.fill(); g.stroke(); } g.beginPath(); g.moveTo(-5, -8); g.lineTo(5, -8); g.stroke(); }
    g.restore(); return { hand: [x + hand[0] * k * f, y + hand[1] * k], head: [hx, hy], top: [hx, hy - 66 * k] }; }
  function miniPhone(g, x, y, s = 1, o = {}) {                 // a small phone held in a hand or flying; o.col body, o.msg = colour of a message bar on the screen
    g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); g.globalAlpha *= o.a ?? 1; g.fillStyle = o.col ?? '#2b2420'; g.strokeStyle = st().ink; g.lineWidth = 5; g.beginPath(); g.roundRect(-30, -52, 60, 104, 10); g.fill(); g.stroke(); g.fillStyle = '#f6f0e0'; g.fillRect(-23, -40, 46, 74); if (o.msg) { g.fillStyle = o.msg; g.beginPath(); g.roundRect(-18, -30, 36, 16, 5); g.fill(); g.fillRect(-18, -8, 26, 8); } g.restore(); }
  function envelope(g, x, y, s = 1, o = {}) {                  // a message flying as a little paper plane
    g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); g.globalAlpha *= o.a ?? 1; g.fillStyle = o.col ?? st().accent; g.strokeStyle = st().ink; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(34, 0); g.lineTo(-30, -22); g.lineTo(-16, 0); g.lineTo(-30, 22); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(34, 0); g.lineTo(-16, 0); g.stroke(); g.restore(); }

  // ------------------------------------------------------------------ overlay marks: emphasis, numbers, labels (screen space)
  function roll(g, text, x, y, p, o = {}) {         // odometer: digits spin and settle left to right. p 0 -> 1
    if (p <= 0) return; const size = o.size ?? 120; g.save(); g.font = `${o.weight ?? 800} ${size}px ${o.font ?? 'Baloo, Inter'}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = colOf(o.col ?? null);
    const chars = String(text).match(/\d|[^\d]+/g) || [], dw = g.measureText('0').width + (o.gap ?? 0), ws = chars.map(ch => /\d/.test(ch) ? dw : g.measureText(ch).width + (o.gap ?? 0)), tot = ws.reduce((a, c) => a + c, 0); let cx = x - (o.align === 'left' ? 0 : o.align === 'right' ? tot : tot / 2), di = 0; const nd = chars.filter(ch => /\d/.test(ch)).length, xs = [];
    g.globalAlpha *= cl(p * 5);
    chars.forEach((ch, i) => { xs.push(cx + ws[i] / 2); if (/\d/.test(ch)) { const lp = eout(cl((p - di * .5 / Math.max(1, nd)) / .5)), v = +ch + (1 - lp) * (9 + di * 4), f = v - Math.floor(v), d0 = ((Math.floor(v) % 10) + 10) % 10, d1 = (d0 + 1) % 10; di++;
        g.save(); g.beginPath(); g.rect(cx - 4, y - size * .92, ws[i] + 8, size * 1.14); g.clip(); g.textAlign = 'center'; g.fillText(String(d0), cx + ws[i] / 2, y + f * size * 1.1); g.fillText(String(d1), cx + ws[i] / 2, y - (1 - f) * size * 1.1); g.restore(); }
      else { g.textAlign = 'center'; g.fillText(ch, cx + ws[i] / 2, y); } cx += ws[i]; });
    g.restore(); return { w: tot, xs, dw }; }   // xs = centre x of every character (for ticks, rings, crosses under digits)
  function hilite(g, x, y, w, p, o = {}) {          // highlighter swipe behind text; (x, y) = left end, text baseline
    if (p <= 0) return; const h = o.h ?? 54, e = eio(cl(p)), ww = w * e; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = o.col ?? 'rgba(245,197,66,0.62)'; g.beginPath(); g.moveTo(x - 10, y - h * .82); g.lineTo(x + ww + 6, y - h * .9); g.lineTo(x + ww + 12, y + h * .12); g.lineTo(x - 6, y + h * .2); g.closePath(); g.fill(); g.restore(); }
  function underline(g, x, y, w, p, o = {}) {       // hand-drawn double underline
    if (p <= 0) return; const e = eio(cl(p)); g.save(); g.strokeStyle = colOf(o.col ?? 'accent'); g.lineCap = 'round'; g.lineWidth = o.w ?? 8;
    for (let k = 0; k < (o.single ? 1 : 2); k++) { const pe = cl(e * 2 - k), n = Math.max(2, Math.round(20 * pe)); if (pe <= 0) break; g.beginPath(); for (let i = 0; i <= n; i++) { const u = i / 20, xx = k ? x + w * (1 - u * .86) : x + w * u, yy = y + k * 15 + Math.sin(u * 9 + k * 2) * 3.5 - u * 5; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.lineWidth = (o.w ?? 8) * .7; }
    g.restore(); }
  function ring(g, x, y, rx, ry, p, o = {}) {       // hand-drawn circle around something important (overshoots, like a real pen)
    if (p <= 0) return; const e = eio(cl(p)), n = 40, end = Math.round(n * 1.12 * e); g.save(); g.strokeStyle = colOf(o.col ?? 'accent'); g.lineWidth = o.w ?? 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
    for (let i = 0; i <= end; i++) { const a = -2.3 + i / n * TAU, k = 1 + .05 * Math.sin(i * .5) + i / n * .05; i ? g.lineTo(x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k) : g.moveTo(x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k); } g.stroke(); g.restore(); }
  function cross(g, x, y, r, p, o = {}) { if (p <= 0) return; g.save(); g.strokeStyle = colOf(o.col ?? 'accent'); g.lineWidth = o.w ?? 14; g.lineCap = 'round'; const a = eout(cl(p * 2)), b2 = eout(cl(p * 2 - 1)); g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); g.stroke(); if (b2 > 0) { g.beginPath(); g.moveTo(x + r, y - r); g.lineTo(x + r - 2 * r * b2, y - r + 2 * r * b2); g.stroke(); } g.restore(); }
  function arrow(g, pts, p, o = {}) {               // curved hand arrow through 3 points [[x,y],[cx,cy],[x,y]]
    if (p <= 0) return; const e = eio(cl(p)), [a, c, b2] = pts, q = u => [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * c[0] + u * u * b2[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * c[1] + u * u * b2[1]]; g.save(); g.strokeStyle = colOf(o.col ?? 'accent'); g.lineWidth = o.w ?? 8; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 24; i++) { const pt2 = q(i / 24 * e); i ? g.lineTo(pt2[0], pt2[1]) : g.moveTo(pt2[0], pt2[1]); } g.stroke();
    if (e > .15) { const t1 = q(e), t0 = q(e - .06), ang = Math.atan2(t1[1] - t0[1], t1[0] - t0[0]), hd = o.head ?? 30; g.beginPath(); g.moveTo(t1[0] - hd * Math.cos(ang - .5), t1[1] - hd * Math.sin(ang - .5)); g.lineTo(t1[0], t1[1]); g.lineTo(t1[0] - hd * Math.cos(ang + .5), t1[1] - hd * Math.sin(ang + .5)); g.stroke(); } g.restore(); }
  function write(g, text, x, y, p, o = {}) {        // handwriting revealed left to right (clip wipe, safe for Malayalam shaping)
    if (p <= 0) return 0; const size = o.size ?? 56; g.save(); g.font = `${o.weight ?? ''} ${size}px ${o.font ?? 'Chilanka, Hand'}`; g.textAlign = 'left'; const w = g.measureText(text).width, x0 = o.align === 'left' ? x : o.align === 'right' ? x - w : x - w / 2; y = cl(y, SAFE.y0 - 60, SAFE.y1);
    g.beginPath(); g.rect(x0 - 10, y - size * 1.2, (w + 20) * eio(cl(p)), size * 1.7); g.clip(); g.fillStyle = colOf(o.col ?? null); g.fillText(text, x0, y); g.restore(); return w; }
  function tag(g, text, x, y, a, o = {}) {          // paper label that stays inside the safe band; optional leader line to o.to
    if (a <= 0) return; const yy = o.free ? y : cl(y, SAFE.y0 + 10, SAFE.y1 - 40), xx = o.free ? x : cl(x, SAFE.x0 + 120, SAFE.x1 - 120);   // free: true = local coordinates (inside a moved or rotated group), no clamping
    if (o.to) { g.save(); g.globalAlpha = a; g.strokeStyle = colOf(o.lineCol ?? null); g.lineWidth = 3.5; g.setLineDash([3, 11]); g.lineCap = 'round'; g.beginPath(); g.moveTo(xx, yy); g.lineTo(mix(xx, o.to[0], a), mix(yy, o.to[1], a)); g.stroke(); g.setLineDash([]); g.fillStyle = colOf(o.lineCol ?? null); g.beginPath(); g.arc(o.to[0], o.to[1], 7 * a, 0, TAU); g.fill(); g.restore(); }
    NB.label(g, text, xx, yy - (1 - a) * 14, a, { size: o.size ?? 46, rot: o.rot ?? -.025, bg: o.bg, col: o.col, font: o.font, weight: o.weight }); }
  function kicker(g, text, x, y, a, o = {}) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `800 ${o.size ?? 28}px Inter, Baloo, Noto`; g.textAlign = 'center'; g.fillStyle = colOf(o.col ?? 'accent'); g.fillText(/^[\x00-\x7f]*$/.test(text) ? text.toUpperCase().split('').join('\u200a') : text, x, cl(y, SAFE.y0 - 70, SAFE.y1)); g.restore(); }   // letter-spacing only for Latin text (it would break Malayalam shaping)
  function stamp(g, text, x, y, t, t0, o = {}) {    // red stamp that slams down at t0 (with a small ink burst)
    const p = cl((t - t0) / .22); if (p <= 0) return; splat(g, x, y, (o.size ?? 64) * 1.9, cl((t - t0) / .3), { col: 'accent', a: .16, seed: o.seed ?? 3, n: 14 }); NB.stamp(g, text, x, cl(y, SAFE.y0 - 40, SAFE.y1 - 30), p, o); burst(g, x, y, (o.size ?? 64) * 2.6, cl((t - t0 - .05) / .4), { n: 12 }); }
  function ticks(g, i, n, t, o = {}) {              // small chapter ticks: "you are here" across the reel (continuity device)
    const x0 = o.x ?? 70, y = o.y ?? 540; g.save(); g.lineCap = 'round'; for (let k = 0; k < n; k++) { const on = k < i || (k === i), w = 34; g.strokeStyle = colOf(k === i ? 'accent' : null); g.globalAlpha = on ? .85 : .22; g.lineWidth = k === i ? 8 : 5; g.beginPath(); g.moveTo(x0 + k * 46, y); g.lineTo(x0 + k * 46 + (k === i ? w * cl(.25 + .75 * t / DURATION) : w), y - 2); g.stroke(); } g.restore(); }
  function guides(g) { g.save(); g.strokeStyle = 'rgba(0,120,255,0.6)'; g.lineWidth = 3; g.setLineDash([12, 10]); g.strokeRect(SAFE.x0, SAFE.y0, SAFE.x1 - SAFE.x0, SAFE.y1 - SAFE.y0); g.fillStyle = 'rgba(255,0,0,0.08)'; g.fillRect(0, 0, W, 384); g.fillRect(0, 1440, W, 480); g.restore(); }

  return { SAFE, cl, mix, eio, eout, back, rng, builder, now, paintAll, scene, wipe,
    backdrop, pal, miniPhone, envelope, tree, loco, logWagon, railTrack, heart, ecg, desk, calendar, firework, note, musicNotes, soundWaves, face, shield, stepTower, stoneLion, seaEdge, ship, church, tomb, crater, chest, sack, pepperHeap, pepperVine, sign, seal, mudCity, key, padlock, slab, car, magnet, peaks, signboard, mixCol, pool, meteor, microbes, fieldLines,
    ground, house, palm, boat, fort, bungalow, teaShop, teaGlass, lantern, oilLamp, tunnel, doorFrame, scroll, ola, person, crowd, brain, ticket, phone, coins, notes, thought, qmark, moon,
    flame, steam, birds, water, ripples, footprints, doorLeaf, magnifier, coin, pulse, eyes, burst, splat, beam, bubbles, rain,
    roll, hilite, underline, ring, cross, arrow, write, tag, kicker, stamp, ticks, guides };
})();

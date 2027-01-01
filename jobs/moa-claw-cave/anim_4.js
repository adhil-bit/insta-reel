// TWO WORLDS · Above: a shore, a row of moa, a canoe lands and the birds fade one by one while suns and moons wheel past. Below, cut into the ground: the dry cave, still holding the one foot.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.523, GY = 920, SK = '#b98f5c', SK2 = '#7d5c38', HORN = '#2a221c', BONE = '#eadfc6', PAPER = '#f1e8d4';
function limb(pts, ws, k = 1) { const L = [], Rr = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], e = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1, nx = -(e[1] - a[1]) / d, ny = (e[0] - a[0]) / d, w = ws[i] * k; L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]); } return L.concat(Rr.reverse()); }
function foot(b, x, y, s = 1, rot = 0) {      // (x, y) = the pad where the three toes meet; the leg runs up to the left
  b.push(x, y, s, rot);
  const shaft = [[-330, -330], [-225, -215], [-110, -105], [10, 4]], sw = [52, 46, 52, 84];
  const toes = [[-0.36, 300], [0.16, 360], [0.74, 280]].map(([a, len]) => { const fr = [0, .2, .4, .6, .8, 1], p = fr.map(f => [30 + Math.cos(a + f * 0.16) * len * f, Math.sin(a + f * 0.16) * len * f]); return { a: a + 0.16, p, w: [50, 37, 43, 31, 36, 23] }; });
  // skin
  b.fill(limb(shaft, sw), { col: SK, smooth: true, L: 60 });
  toes.forEach(T => b.fill(limb(T.p, T.w), { col: SK, smooth: true, L: 40 }));
  b.fill(limb(shaft.map(p => [p[0] + 10, p[1] + 20]), sw, 0.5), { col: SK2, a: 0.42, smooth: true, L: 20 });
  toes.forEach(T => b.fill(limb(T.p.map(p => [p[0] + 4, p[1] + 15]), T.w, 0.5), { col: SK2, a: 0.42, smooth: true, L: 20 }));
  b.fill(limb(shaft.map(p => [p[0] + 8, p[1] - 16]), sw, 0.3), { col: '#d8b684', a: 0.55, smooth: true, L: 20 });
  // bone end (clean, pale) and the ragged edge of the dry skin
  b.push(110, -68); b.disc(-462, -250, 34, { col: BONE, L: 14 }); b.disc(-436, -296, 30, { col: BONE, L: 14 }); b.circle(-462, -250, 34, { w: 4.5 }); b.circle(-436, -296, 30, { w: 4.5 });
  b.arc(-466, -256, 16, 3.4, 5.2, { w: 2.2, col: 'gray', prof: 'flat' });
  b.poly([[-470, -212], [-452, -226], [-446, -206], [-428, -232], [-418, -250], [-400, -262], [-408, -284], [-392, -300], [-400, -318]], { w: 5 }); b.pop();
  // outlines
  b.loop(limb(shaft, sw), { w: 6 }); toes.forEach(T => b.loop(limb(T.p, T.w), { w: 6 }));
  // scutes across the top of every toe, scales on the leg, wrinkles at the joints
  toes.forEach(T => { for (let i = 1; i < 26; i++) { const f = i / 26 * 5, k = Math.floor(f), u = f - k, p = [T.p[k][0] + (T.p[k + 1][0] - T.p[k][0]) * u, T.p[k][1] + (T.p[k + 1][1] - T.p[k][1]) * u], w = T.w[k] + (T.w[k + 1] - T.w[k]) * u, dx = T.p[k + 1][0] - T.p[k][0], dy = T.p[k + 1][1] - T.p[k][1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d;
      b.curve([[p[0] - nx * w * 0.93, p[1] - ny * w * 0.93], [p[0] - nx * w * 0.4 + dx / d * 7, p[1] - ny * w * 0.4 + dy / d * 7], [p[0] + nx * w * 0.12, p[1] + ny * w * 0.12]], { w: 2.4, col: '#4d3822', prof: 'flat', amp: .5 }); } });
  for (let i = 0; i < 34; i++) { const u = 0.06 + b.R() * 0.9, v = (b.R() - 0.5) * 1.5, px = -330 + 340 * u - v * 32, py = -330 + 334 * u + v * 32; b.arc(px, py, 9, 3.6, 5.9, { w: 2.2, col: '#4d3822', prof: 'flat', amp: .4 }); }
  b.hatch(-80, -70, 120, 110, 9, { dx: 16, dy: -14, col: '#4d3822', w: 2.2 });
  // claws: dark horn, curved down, a thin light along the ridge
  const tips = toes.map(T => { const t0 = T.p[5], cp = [], cw = [22, 21, 17, 11, 2]; for (let k = 0; k < 5; k++) { const a = T.a + k * 0.3; cp.push(k ? [cp[k - 1][0] + Math.cos(a) * 33, cp[k - 1][1] + Math.sin(a) * 33] : [t0[0] - Math.cos(a) * 8, t0[1] - Math.sin(a) * 8]); }
    b.fill(limb(cp, cw), { col: HORN, smooth: true, L: 20 }); b.loop(limb(cp, cw), { w: 4.5 }); b.curve(cp.slice(0, 4).map((p, k) => [p[0] + 5, p[1] - cw[k] * 0.5]), { w: 2.4, col: '#a08a70', prof: 'tip', amp: .3 }); return b.pt(cp[4][0], cp[4][1]); });
  const out = { tips, skin: b.pt(-200, -195), pad: b.pt(0, 0) }; b.pop(); return out;
}
const NECK = { fwd: [[105, -520], [185, -620], [222, -740], [262, -840], [330, -885]], up: [[100, -530], [150, -670], [158, -800], [160, -920], [186, -992]] }, NW = [70, 46, 34, 28, 26];
const BODY = [[-200, -425], [-178, -520], [-95, -588], [30, -604], [125, -574], [176, -500], [152, -418], [80, -356], [-40, -340], [-150, -366]];
// moa(b, x, y, s, o): (x, y) = ground between the feet, facing right. o.neck 'fwd' | 'up' | null; o.dash = unknown outline only; o.foot = colour for the near foot
function moa(b, x, y, s = 1, o = {}) { b.push(x, y, s); const col = o.col ?? null, legs = [[[-62, -400], [-96, -250], [-112, -28], 0.86], [[34, -400], [52, -246], [36, -28], 1]];
  if (o.dash) { const st = { w: 5, col: 'gray', dash: [16, 14], prof: 'flat' }; b.loop(BODY, st); if (o.neck) { const P = limb(NECK[o.neck], NW); b.curve(P.slice(0, 5), st); b.curve(P.slice(5), st); const e = NECK[o.neck][4]; b.circle(e[0] + 22, e[1] - 2, 40, st, 26); }
    legs.forEach(([h, k, a]) => { b.poly([[h[0] - 40, h[1]], [k[0] - 18, k[1]], [a[0] - 14, a[1]]], st); b.poly([[h[0] + 44, h[1]], [k[0] + 20, k[1]], [a[0] + 14, a[1]]], st); }); b.pop(); return; }
  legs.forEach(([h, k, a, sh], i) => { const c2 = i ? col : (o.back ?? '#3a332d');
    b.fill(limb([h, [(h[0] + k[0]) / 2, (h[1] + k[1]) / 2], k], [78, 56, 26]), { col: c2, smooth: true, L: 30 });
    const fc = i && o.foot ? o.foot : c2; b.fill(limb([k, [(k[0] + a[0]) / 2 + 4, (k[1] + a[1]) / 2], a], [24, 19, 24]), { col: fc, L: 20 });
    for (const [dx, dy, w] of [[104, 24, 15], [66, 30, 14], [-6, 30, 13]]) { b.fill(limb([[a[0], a[1] + 4], [a[0] + dx * .55, a[1] + dy * .7], [a[0] + dx, a[1] + dy]], [20, w, 9]), { col: fc, smooth: true, L: 10 }); b.fill([[a[0] + dx - 6, a[1] + dy - 9], [a[0] + dx + 30, a[1] + dy + 6], [a[0] + dx - 6, a[1] + dy + 8]], { col: '#1b1b1b', L: 4 }); }
    if (i && o.foot) { b.poly(limb([k, [(k[0] + a[0]) / 2 + 4, (k[1] + a[1]) / 2], a], [24, 19, 24]).concat([[k[0] + 24, k[1]]]), { w: 4 }); for (const [dx, dy] of [[104, 24], [66, 30], [-6, 30]]) b.curve([[a[0], a[1] - 12], [a[0] + dx * .55, a[1] + dy * .7 - 15], [a[0] + dx, a[1] + dy - 9]], { w: 3.4 }); for (let j = 1; j < 9; j++) b.line(k[0] - 16 - j * 0.2, k[1] + j * 23, k[0] + 14 - j * 1.6, k[1] + j * 23 + 5, { w: 2.2, col: '#4d3822', prof: 'flat', amp: .4 }); } });
  b.fill(BODY, { col, smooth: true, L: 90 });
  if (o.neck) { const P = NECK[o.neck], e = P[4]; b.fill(limb(P, NW), { col, smooth: true, L: 60 }); b.disc(e[0] + 22, e[1] - 2, 42, { col, L: 12 }, 27); b.fill([[e[0] + 44, e[1] - 20], [e[0] + 112, e[1] + 8], [e[0] + 100, e[1] + 20], [e[0] + 40, e[1] + 24]], { col, smooth: false, L: 10 }); }
  // shaggy, hair-like feathers: strands hanging off the silhouette and lighter strands inside it
  for (let i = 0; i < 30; i++) { const a = 0.25 + i / 30 * 2.9, px = -12 + Math.cos(a) * 186 * (1 + (b.R() - .5) * .08), py = -470 + Math.sin(a) * 122; b.curve([[px, py - 12], [px - 10, py + 12], [px - 26 - b.R() * 14, py + 30 + b.R() * 16]], { w: 4.2, col, prof: 'tip', amp: .6 }); }
  for (let i = 0; i < 26; i++) { const px = -160 + b.R() * 290, py = -560 + b.R() * 170; b.curve([[px, py], [px - 12, py + 22], [px - 30, py + 40 + b.R() * 20]], { w: 2.6, col: o.hair ?? '#6a5e52', prof: 'tip', amp: .5 }); }
  b.pop(); }
const S = NBX.scene({ seed: 815, wipeIn: true, wipeOut: true });
S.cam([[0, 560, 980, 1.0], [T1, 540, 1000, 1.0], [T1 + 1.3, 540, 1030, 1.02, 'out'], [D, 540, 1036, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ r: [640, 900, 700, 90] }, '#7f9bb0', 0.4, { t0: -1, dur: 0.5, blur: 26 }); far.wash({ e: [540, 1200, 560, 250] }, '#98a3ab', 0.34, { t0: -1, dur: 0.5, blur: 40 });
far.wash({ e: [540, 1196, 330, 130] }, '#e0ae5c', 0.5, { t0: T1 - 0.2, dur: 0.9, blur: 30 });
// the land in section: surface line, shore, soil layers, and the cave pocket
mid.ink(-1.2, 0.2, b => { b.curve([[-200, GY - 4], [200, GY], [560, GY - 2], [680, GY + 6], [730, GY + 30]], { w: 7 }); b.curve([[730, GY + 30], [820, GY + 46], [1300, GY + 50]], { w: 3.4, col: 'gray' });
  for (const x of [60, 300, 560]) { b.line(x, GY, x - 6, GY - 26, { w: 3 }); b.line(x + 10, GY, x + 18, GY - 20, { w: 3 }); }
  b.curve([[-100, 1010], [300, 1030], [700, 1020], [1200, 1040]], { w: 3, col: 'gray', dash: [34, 20], prof: 'flat' }); b.curve([[-100, 1372], [400, 1384], [1200, 1368]], { w: 3, col: 'gray', dash: [34, 20], prof: 'flat' });
  b.hatch(40, 1020, 1000, 60, 12, { dx: 24, dy: 10, col: 'pale' }); b.hatch(40, 1330, 1000, 40, 10, { dx: 24, dy: 10, col: 'pale' });
  const CH = [[200, 1214], [240, 1104], [420, 1060], [660, 1064], [850, 1114], [890, 1214], [800, 1304], [540, 1326], [290, 1310]];
  b.fill(CH, { col: PAPER, smooth: true, L: 80 }); b.fill([[220, 1254], [540, 1274], [870, 1244], [800, 1304], [540, 1326], [290, 1310]], { col: '#d9c9a4', a: 0.7, smooth: true, L: 30 }); b.loop(CH, { w: 7 });
  for (const [x, y, h] of [[330, 1088, 44], [430, 1064, 70], [560, 1062, 40], [680, 1070, 60], [770, 1092, 36]]) { b.fill([[x - 12, y], [x + 12, y], [x, y + h]], { col: '#98a3ab', L: 6 }); b.poly([[x - 12, y], [x, y + h], [x + 12, y]], { w: 4 }); }
  for (const [x, y, r] of [[300, 1280, 12], [760, 1282, 15], [800, 1270, 8]]) { b.disc(x, y, r, { col: '#8f8676', L: 4 }, r * .7); b.circle(x, y, r, { w: 3 }, r * .7); } }, { pen: false });
let F; mid.ink(-1, 0.3, b => { F = foot(b, 520, 1204, 0.37, 0.06); }, { pen: false });
// the row of birds: each one fades to a dashed memory
const BR = [[170, 0.2, 0.30], [268, 0.235, 0.36], [366, 0.19, 0.42], [462, 0.225, 0.47], [560, 0.2, 0.515]];
BR.forEach(([x, s, f], i) => { const tf = D * f; mid.ink(-1 + i * 0.1, 0.15 + i * 0.03, b => moa(b, x, GY, s, { neck: i % 2 ? 'up' : 'fwd' }), { pen: false, pivot: [x, GY], fn: t => ({ a: 1 - cl((t - tf) / 0.45), dy: -10 * cl((t - tf) / 0.45) }) });
  mid.ink(tf, tf + 0.5, b => moa(b, x, GY, s, { dash: true, neck: i % 2 ? 'up' : 'fwd' }), { ghost: 0, pen: false, boil: false }); });
// the canoe
const cx = t => 1180 - 330 * NBX.eout(cl((t - 0.1) / (D * 0.3)));
mid.ink(-1, 0, b => { b.fill([[-150, -34], [-120, 0], [110, 0], [160, -44], [110, -16], [-110, -16]].map(p => [1180 + p[0], GY + 40 + p[1]]), { col: '#3a2c20', smooth: false, L: 20 }); b.curve([[1030, GY + 6], [1062, GY + 40], [1290, GY + 40], [1340, GY - 4]], { w: 6 });
  for (const [dx, fl] of [[-60, false], [10, false], [78, false]]) NBX.person(b, 1180 + dx, GY + 30, 78, { pose: 'hold', flip: true }); for (const dx of [-84, -14, 54]) b.line(1180 + dx, GY - 30, 1180 + dx - 22, GY + 52, { w: 4 }); },
  { pen: false, boil: false, fn: t => ({ dx: cx(t) - 1180, dy: 4 * Math.sin(t * 2.2), rot: 0.012 * Math.sin(t * 1.8) }), pivot: [1180, GY + 40] });
const fr = x => x - Math.floor(x);
mid.live((g, t) => { NBX.water(g, 740, 1200, GY + 44, GY + 84, t, { n: 9 }); NBX.ripples(g, cx(t) - 140, GY + 44, 60, t, { a: 0.6 });
  BR.forEach(([x, s, f], i) => { const k = cl((t - D * f) / 0.8); if (k <= 0 || k >= 1) return; for (let j = 0; j < 9; j++) { const a = j * 0.7 + i; g.fillStyle = 'rgba(40,36,32,' + 0.5 * (1 - k) + ')'; g.beginPath(); g.arc(x + Math.cos(a) * 60 * k + (j - 4) * 5, GY - 110 * s * 5 * fr(j * 0.37) - 60 * k, 5 * (1 - k) + 1, 0, 6.3); g.fill(); } });
  // days and nights wheel past above the land
  const w = cl((t - T1) / 0.5); if (w > 0) { const a = (t - T1) * 1.9; for (let k = 0; k < 2; k++) { const an = a + k * PI, x = 380 + Math.cos(an) * 200, y = GY - Math.sin(an) * 200 + 10; if (y > GY - 20) continue; const al = w * cl((GY - 20 - y) / 60); g.save(); g.globalAlpha = al; if (k === 0) { NB.glow(g, x, y, 90, 'rgba(240,180,80,0.9)', 0.6 * al); g.fillStyle = '#e0a53c'; g.beginPath(); g.arc(x, y, 26, 0, 6.3); g.fill(); g.strokeStyle = '#1b1b1b'; g.lineWidth = 3.5; g.stroke(); } else { g.fillStyle = '#e4e9ec'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 3.5; g.beginPath(); g.arc(x, y, 22, 0, 6.3); g.fill(); g.stroke(); g.lineWidth = 2; g.strokeStyle = 'rgba(40,36,32,0.4)'; g.beginPath(); g.arc(x - 6, y - 4, 6, 0, 6.3); g.stroke(); g.beginPath(); g.arc(x + 8, y + 7, 4, 0, 6.3); g.stroke(); } g.restore(); }
    g.save(); g.beginPath(); g.rect(-200, 640, 1500, GY - 646); g.clip(); NBX.rain(g, t, { n: 34, a: 0.5 * w * (0.5 + 0.5 * Math.sin((t - T1) * 1.9 + 2)) }); g.restore(); }
  const fl = 0.9 + 0.1 * Math.sin(t * 2.1); NB.glow(g, 540, 1200, 330, 'rgba(255,214,140,0.8)', 0.5 * fl * cl((t - T1) / 0.7));
  for (let i = 0; i < 10; i++) { const k = fr(t * 0.06 + i * 0.21); g.fillStyle = 'rgba(120,96,60,' + 0.5 * Math.sin(PI * k) * cl((t - T1) / 0.6) + ')'; g.beginPath(); g.arc(300 + fr(i * 0.618) * 500 + 12 * Math.sin(t + i), 1110 + k * 150, 2.6, 0, 6.3); g.fill(); }
  NBX.ring(g, 500, 1196, 180, 96, cl((t - T1 - 1.0) / 0.5), { w: 8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ഇല്ലാതായി', 720, 730, t, D * 0.44, { size: 56, rot: -0.06 });
  NBX.tag(g, 'ഈ ഒരു കാൽ മാത്രം', 540, 1348, cl((t - T1 - 1.2) / 0.3), { size: 50, rot: -0.02 });
  NBX.ticks(g, 4, 6, t);
}); };

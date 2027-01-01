// CLOSE · The foot in a museum glass case on a plinth; behind it the brush sketches the whole bird back as a dashed ghost. "Which one?" and chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.746, SK = '#b98f5c', SK2 = '#7d5c38', HORN = '#2a221c', BONE = '#eadfc6';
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
const S = NBX.scene({ seed: 816, wipeIn: true });
S.cam([[0, 520, 1100, 1.1], [T1, 540, 1050, 1.0], [D, 545, 1040, 0.98]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [420, 1130, 300, 260] }, '#d6ad68', 0.3, { t0: -1, dur: 0.5, blur: 40 }); far.wash({ e: [700, 1000, 300, 400] }, '#8ea3b3', 0.18, { t0: 0.2, dur: 1, blur: 44 });
mid.ink(-1, 0.2, b => { b.line(-200, 1402, 1280, 1404, { w: 6 }); b.line(60, 1428, 1020, 1430, { w: 2.6, col: 'gray', prof: 'flat' }); }, { pen: false });
mid.ink(0.25, T1 * 0.8, b => moa(b, 660, 1400, 0.66, { dash: true, neck: 'fwd' }), { ghost: 0.08, pivot: [660, 1400], breathe: 0.006, hz: 0.4 });
// plinth, glass case, label card
mid.ink(-1.2, 0.2, b => { b.box(250, 1236, 300, 166, { col: '#e6dcc6', L: 40 }); b.box(470, 1236, 80, 166, { col: '#b9ad94', a: 0.5, L: 20 }); b.rect(250, 1236, 300, 166, { w: 6 }); b.fill([[226, 1214], [574, 1214], [574, 1238], [226, 1238]], { col: '#cfc4ae', L: 20 }); b.rect(226, 1214, 348, 24, { w: 5 });
  b.box(330, 1290, 140, 64, { col: '#fbf7ee', L: 10 }); b.rect(330, 1290, 140, 64, { w: 3 }); b.scribble(346, 1312, 106, { col: 'gray' }); b.scribble(346, 1334, 70, { col: 'gray' }); }, { pen: false });
let F; mid.ink(-1, 0.1, b => { F = foot(b, 400, 1124, 0.3, 0.05); }, { pen: false });
mid.ink(-0.9, 0.3, b => { b.box(236, 990, 328, 224, { col: '#cfe0e6', a: 0.28, L: 40 }); b.rect(236, 990, 328, 224, { w: 5 }); b.line(262, 1010, 262, 1190, { w: 2.4, col: 'gray', prof: 'flat' }); b.fill([[470, 990], [520, 990], [440, 1214], [390, 1214]], { col: '#ffffff', a: 0.3, L: 10 }); b.fill([[536, 990], [552, 990], [472, 1214], [456, 1214]], { col: '#ffffff', a: 0.3, L: 10 }); }, { pen: false });
mid.ink(0.5, 1.1, b => NBX.qmark(b, 820, 1210, 0.55), { ghost: 0, pen: false, pivot: [820, 1270], fn: t => ({ s: 1 + 0.07 * Math.sin(t * 5) }) });
mid.live((g, t) => { const k = (t * 0.35) % 1; g.save(); g.beginPath(); g.rect(238, 992, 324, 220); g.clip(); g.globalAlpha = 0.35 * Math.sin(PI * k); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(180 + k * 420, 992); g.lineTo(210 + k * 420, 992); g.lineTo(130 + k * 420, 1212); g.lineTo(100 + k * 420, 1212); g.fill(); g.restore();
  NBX.pulse(g, 400, 1110, 190, t, { a: 0.35 * cl((t - T1) / 0.4), n: 2 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഏത്?', 300, 790, cl((t - D * 0.42) / 0.25), { size: 96, rot: -0.04, col: '#b5281f' });
  NBX.bubbles(g, [{ x: 150, y: 870, w: 230, h: 84, t0: T1, side: 'l', typing: true }, { x: 640, y: 700, w: 210, h: 80, t0: T1 + 0.35, side: 'r', typing: true }], t);
  NBX.ticks(g, 5, 6, t);
}); };

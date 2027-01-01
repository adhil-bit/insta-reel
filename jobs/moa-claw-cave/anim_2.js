// PORTRAIT · The found foot stands alone under a dashed "unknown" outline; then the brush fills the whole bird in as one dark silhouette: the moa. A red ring where a wing should be.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.511, T2 = D * 0.659, SK = '#b98f5c', BX = 560, BY = 1400, BS = 0.72;
function limb(pts, ws, k = 1) { const L = [], Rr = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], e = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1, nx = -(e[1] - a[1]) / d, ny = (e[0] - a[0]) / d, w = ws[i] * k; L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]); } return L.concat(Rr.reverse()); }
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
const S = NBX.scene({ seed: 813, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1120, 1.08], [T1, 540, 1060, 1.0], [D, 540, 1045, 1.03]]);
const far = S.layer(0.45), mid = S.layer(1), near = S.layer(1.5);
far.wash({ e: [560, 1080, 380, 400] }, '#d6ad68', 0.26, { t0: -1, dur: 0.6, blur: 44 }); far.wash({ e: [250, 1330, 330, 130] }, '#8fa07a', 0.24, { t0: -1, dur: 0.6, blur: 36 });
far.ridge(1300, 60, 'rgba(90,110,96,0.22)', { t0: -1, dur: 0.5 });
mid.ink(-1, 0.2, b => { NBX.ground(b, -200, 1280, BY + 24, { tufts: 6, stones: 3 }); }, { pen: false });
// the found foot, alone, before anyone knows what it belonged to
mid.ink(-1.2, 0.1, b => { b.push(BX, BY, BS); const k = [52, -246], a = [36, -28]; b.fill(limb([k, [48, -137], a], [24, 19, 24]), { col: SK, L: 20 });
  for (const [dx, dy, w] of [[104, 24, 15], [66, 30, 14], [-6, 30, 13]]) { b.fill(limb([[a[0], a[1] + 4], [a[0] + dx * .55, a[1] + dy * .7], [a[0] + dx, a[1] + dy]], [20, w, 9]), { col: SK, smooth: true, L: 10 }); b.fill([[a[0] + dx - 6, a[1] + dy - 9], [a[0] + dx + 30, a[1] + dy + 6], [a[0] + dx - 6, a[1] + dy + 8]], { col: '#1b1b1b', L: 4 }); b.curve([[a[0], a[1] - 12], [a[0] + dx * .55, a[1] + dy * .7 - 15], [a[0] + dx, a[1] + dy - 9]], { w: 3.4 }); }
  b.poly([[k[0] - 24, k[1]], [24, -137], [a[0] - 24, a[1]]], { w: 4 }); b.poly([[k[0] + 24, k[1]], [68, -137], [a[0] + 24, a[1]]], { w: 4 }); b.poly([[26, -250], [40, -262], [52, -248], [64, -264], [78, -250]], { w: 4 });
  for (let j = 1; j < 9; j++) b.line(k[0] - 16, k[1] + j * 23, k[0] + 12 - j * 1.6, k[1] + j * 23 + 5, { w: 2.2, col: '#4d3822', prof: 'flat', amp: .4 }); b.pop(); }, { pen: false, fn: t => ({ a: 1 - cl((t - T1 - 0.5) / 0.2) }) });
mid.ink(0.15, T1 * 0.7, b => moa(b, BX, BY, BS, { dash: true, neck: 'fwd' }), { ghost: 0.12, fn: t => ({ a: 1 - cl((t - T1 - 0.1) / 0.4) }) });
mid.ink(T1 * 0.55, T1 * 0.55 + 0.5, b => NBX.qmark(b, 540, 1075, 0.62), { ghost: 0, pen: false, pivot: [540, 1130], fn: t => ({ s: 1 + 0.06 * Math.sin(t * 5), a: 1 - cl((t - T1) / 0.2) }) });
mid.ink(T1, T1 + 0.75, b => moa(b, BX, BY, BS, { neck: 'fwd', foot: SK }), { ghost: 0, pivot: [BX, BY], breathe: 0.006, hz: 0.35 });
near.ink(-1, 0.3, b => { for (const [x, h, l] of [[70, 150, -30], [110, 210, 12], [150, 120, 34], [1000, 170, -20], [1040, 120, 24]]) b.curve([[x, 1470], [x + l * .3, 1470 - h * .6], [x + l, 1470 - h]], { w: 7, col: '#4f5f45', prof: 'tip' }); }, { pen: false, pivot: [100, 1470], sway: 0.02 });
mid.live((g, t) => { const fr = x => x - Math.floor(x);
  for (let i = 0; i < 9; i++) { const k = fr(t * 0.09 + i * 0.137), a = cl((t - T1 - 0.3) / 0.5) * Math.sin(PI * k); if (a <= 0) continue; g.save(); g.globalAlpha = a * 0.7; g.translate(380 + fr(i * 0.61) * 460 + 40 * Math.sin(t * 0.8 + i), 900 + k * 460); g.rotate(Math.sin(t * 1.3 + i) * 0.8); g.strokeStyle = '#3a332d'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(0, -7, 14, 0); g.stroke(); g.restore(); }
  NBX.ring(g, 535, 1060, 118, 72, cl((t - T2 - 0.1) / 0.4), { w: 8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'മോവ', 270, 760, cl((t - T1 - 0.25) / 0.25), { size: 84, rot: -0.04 });
  NBX.tag(g, 'ചിറകേ ഇല്ലാത്ത പക്ഷി', 350, 900, cl((t - T2 - 0.3) / 0.3), { size: 44, rot: 0.015, to: [425, 1020], lineCol: 'accent' });
  NBX.ticks(g, 2, 6, t);
}); };

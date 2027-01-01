// SCALE · A door, the bird and a ruler on one ground line. The neck stretches up past the 3 m mark; then the gap above the door is measured in red.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.138, T2 = D * 0.667, GY = 1400, M = 200, BX = 560, BS = 0.64, RX = 800, INK = '#1b1b1b';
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
const S = NBX.scene({ seed: 814, wipeIn: true, wipeOut: true });
S.cam([[0, 528, 1075, 0.96], [T1 + 1.4, 528, 1055, 0.93], [T2, 528, 1050, 0.93], [D, 528, 1045, 0.945]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [250, 1180, 250, 330] }, '#b5703a', 0.16, { t0: -1, dur: 0.5, blur: 40 }); far.wash({ e: [590, 1050, 330, 420] }, '#8ea3b3', 0.2, { t0: -1, dur: 0.5, blur: 44 });
mid.ink(-1, 0.2, b => { NBX.ground(b, -200, 1280, GY + 2, { tufts: 0, stones: 0 }); b.line(60, GY + 26, 1010, GY + 28, { w: 2.6, col: 'gray', prof: 'flat' }); }, { pen: false });
// the door: frame, panelled leaf, knob, mat. 2 m tall, 0.9 m wide
mid.ink(-1.2, 0.25, b => { const x0 = 160, x1 = 340, y0 = GY - 2 * M;
  b.box(x0, y0, 180, 2 * M, { col: '#b98252', L: 50 }); b.box(x0 + 110, y0, 70, 2 * M, { col: '#8a5a34', a: 0.35, L: 20 });
  b.poly([[x0 - 22, GY], [x0 - 22, y0 - 24], [x1 + 22, y0 - 24], [x1 + 22, GY]], { w: 8 }); b.rect(x0, y0, 180, 2 * M, { w: 5 });
  for (const [py, ph] of [[y0 + 26, 140], [y0 + 194, 180]]) { b.rect(x0 + 24, py, 132, ph, { w: 3.4, prof: 'flat' }); b.line(x0 + 34, py + 12, x0 + 34, py + ph - 12, { w: 2, col: 'gray', prof: 'flat' }); }
  b.disc(x1 - 26, GY - 190, 10, { col: '#d9b56a', L: 6 }); b.circle(x1 - 26, GY - 190, 10, { w: 3 });
  b.fill([[x0 - 30, GY + 4], [x1 + 30, GY + 4], [x1 + 44, GY + 22], [x0 - 44, GY + 22]], { col: '#8fa07a', L: 10 }); b.poly([[x0 - 30, GY + 4], [x1 + 30, GY + 4], [x1 + 44, GY + 22], [x0 - 44, GY + 22], [x0 - 30, GY + 4]], { w: 3.4 });
});
// the ruler
mid.ink(-0.9, 0.3, b => { b.box(RX - 18, GY - 3.4 * M, 36, 3.4 * M, { col: '#ead9a8', L: 40 }); b.rect(RX - 18, GY - 3.4 * M, 36, 3.4 * M, { w: 4.5 });
  for (let i = 1; i <= 33; i++) { const y = GY - i * M / 10, big = i % 10 === 0, half = i % 5 === 0; b.line(RX - 18, y, RX - 18 + (big ? 36 : half ? 22 : 11), y, { w: big ? 4 : 2.2, prof: 'flat', amp: .3 }); }
  for (let m = 1; m <= 3; m++) b.text(m + ' m', RX + 30, GY - m * M + 16, { size: 44, font: 'Baloo, Inter', weight: '800', align: 'left', L: 30 }); }, { pen: false });
mid.ink(-0.8, 0.3, b => moa(b, BX, GY, BS, {}), { pen: false });
const up = t => NBX.eio(cl((t - T1 - 0.1) / 1.3)), topY = t => { const u = up(t); return GY - BS * (NBX.mix(911, 1018, u)) - 3 * Math.sin(t * 1.6) * u; };
mid.live((g, t) => { const u = up(t), sw = 0.5 + 0.5 * Math.sin(t * 1.6), P = NECK.fwd.map((p, i) => [BX + BS * (NBX.mix(p[0], NECK.up[i][0], u) + (i > 1 ? (i - 1) * 3 * sw * (1 - u * .6) : 0)), GY + BS * NBX.mix(p[1], NECK.up[i][1], u) - (i > 2 ? 3 * Math.sin(t * 1.6) * u : 0)]), O = limb(P, NW, BS), n = O.length;
  g.fillStyle = INK; g.beginPath(); g.moveTo((O[n - 1][0] + O[0][0]) / 2, (O[n - 1][1] + O[0][1]) / 2); for (let i = 0; i < n; i++) { const a = O[i], b2 = O[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2); } g.fill();
  const e = P[4]; g.beginPath(); g.ellipse(e[0] + 22 * BS, e[1] - 2 * BS, 42 * BS, 27 * BS, 0, 0, 6.3); g.fill(); g.beginPath(); g.moveTo(e[0] + 44 * BS, e[1] - 20 * BS); g.lineTo(e[0] + 112 * BS, e[1] + 8 * BS); g.lineTo(e[0] + 100 * BS, e[1] + 20 * BS); g.lineTo(e[0] + 40 * BS, e[1] + 24 * BS); g.fill();
  // red height marker that rides up the ruler with the head
  const a = cl((t - T1) / 0.25), y = topY(t); if (a > 0) { g.save(); g.globalAlpha = a; g.strokeStyle = '#b5281f'; g.lineWidth = 5; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(e[0] + 10, y); g.lineTo(RX - 24, y); g.stroke(); g.setLineDash([]); g.fillStyle = '#b5281f'; g.beginPath(); g.moveTo(RX - 20, y); g.lineTo(RX - 52, y - 17); g.lineTo(RX - 52, y + 17); g.fill(); g.restore(); }
  // door height carried across, and the gap
  const d = cl((t - T2) / 0.5); if (d > 0) { g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 5; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(138, GY - 2 * M - 24); g.lineTo(138 + (RX - 160) * NBX.eout(d), GY - 2 * M - 24); g.stroke(); g.restore(); }
  NBX.arrow(g, [[204, GY - 2 * M - 44], [192, 880], [204, topY(t) + 14]], cl((t - T2 - 0.35) / 0.5), { w: 9, head: 28 });
  NBX.pulse(g, 250, GY - 2 * M - 24, 70, t, { a: 0.5 * cl((t - T2) / 0.3), n: 2 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'മൂന്ന് മീറ്ററിലധികം', 380, 690, cl((t - T1 - 1.3) / 0.3), { size: 46, rot: -0.02 });
  NBX.stamp(g, 'എത്രയോ മുകളിൽ', 420, 860, t, T2 + 0.8, { size: 38, rot: -0.05 });
  NBX.ticks(g, 3, 6, t);
}); };

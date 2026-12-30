// October: the big wind arrow swings round; clouds now come from the other side, rain falls on the dry plain and it greens over.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const GRN = '#6c8f4e', DRY = '#c9a25e', INK = '#2b2420', TAU = Math.PI * 2;
function ridgePts(px, py, x0, x1, gy) { const h = gy - py, wl = px - x0, wr = x1 - px;   // cross-section: steep on the sea side, long on the far side
  return [[x0, gy], [x0 + wl * .32, gy - h * .1], [x0 + wl * .58, gy - h * .36], [x0 + wl * .76, gy - h * .52], [x0 + wl * .9, gy - h * .86], [px, py], [px + wr * .1, py + h * .16], [px + wr * .28, py + h * .4], [px + wr * .5, py + h * .62], [px + wr * .76, py + h * .86], [x1, gy]]; }
function yAt(P, x) { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const u = (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u; } return P[P.length - 1][1]; }
function mountain(b, P, gy) { b.curve(P, { w: 8 }); const cx = (P[0][0] + P[P.length - 1][0]) / 2;
  [.8, .6, .4].forEach((k, j) => b.curve(P.slice(1, -1).map(([x, y]) => [cx + (x - cx) * k + (j - 1) * 14, gy - (gy - y) * k + 8]), { w: 3 - j * .3, col: 'gray', prof: 'flat', amp: 1.2 }));
  for (let i = 0; i < 10; i++) { const x = P[0][0] + 60 + b.R() * (P[P.length - 1][0] - P[0][0] - 120), y = gy - b.R() * (gy - yAt(P, x)) * .7 - 14; b.line(x, y, x + 18, y + 7, { w: 2.6, prof: 'flat', col: 'gray', amp: .5 }); } }
function bush(b, x, y, s, col = '#4f7d45') { b.push(x, y, s); b.line(0, 0, 0, -26, { w: 6, col: '#5b4630', prof: 'root' }); b.disc(-14, -40, 22, { col, L: 6 }, 19); b.disc(14, -44, 24, { col, L: 6 }, 20); b.disc(0, -62, 22, { col, L: 6 }, 19); b.arc(0, -52, 36, Math.PI * 1.1, Math.PI * 1.9, { w: 2.6, col: '#2f5a34', prof: 'flat' }, 28); b.pop(); }
function thorn(b, x, y, s) { b.push(x, y, s); const c = '#5b4630'; b.curve([[0, 0], [6, -50], [-4, -104]], { w: 9, prof: 'root', col: c }); for (const [y0, dx, dy] of [[-50, 52, -44], [-70, -50, -40], [-96, 40, -46], [-104, -30, -44]]) { b.curve([[0, y0], [dx * .6, y0 + dy * .4], [dx, y0 + dy]], { w: 5, prof: 'tip', col: c }); b.line(dx * .6, y0 + dy * .45, dx * .95, y0 + dy * .3, { w: 3, prof: 'tip', col: c }); } b.pop(); }
function cracks(b, x0, x1, y0, y1, n) { for (let i = 0; i < n; i++) { let x = x0 + (i + b.R()) / n * (x1 - x0), y = y0 + 4; const p = [[x, y]], d = y0 + 34 + b.R() * (y1 - y0 - 34); while (y < d) { x += (b.R() - .5) * 46; y += 16 + b.R() * 18; p.push([x, y]); } b.poly(p, { w: 3.6, prof: 'tip', amp: .6 }); if (p.length > 2) { const q = p[1 + Math.floor(b.R() * (p.length - 2))]; b.poly([q, [q[0] + (b.R() - .5) * 90, q[1] + 14 + b.R() * 16]], { w: 2.6, prof: 'tip', amp: .5 }); } } }
function cloud(g, x, y, s, dark, a) { if (a <= 0 || s <= 0.02) return; const P = [[-74, 12, 40], [-30, -20, 52], [28, -12, 48], [74, 12, 38], [0, 20, 48]], m = (p, q) => Math.round(p + (q - p) * dark); g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s);
  g.fillStyle = INK; for (const [cx, cy, r] of P) { g.beginPath(); g.arc(cx, cy, r + 3.5, 0, TAU); g.fill(); } g.fillStyle = `rgb(${m(248, 122)},${m(244, 130)},${m(234, 142)})`; for (const [cx, cy, r] of P) { g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(43,36,32,0.35)'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.arc(-30, -20, 34, 3.6, 5.2); g.stroke(); g.beginPath(); g.arc(28, -12, 30, 4, 5.4); g.stroke(); g.restore(); }
function rainUnder(g, x, y, w, h, t, a, seed = 1) { if (a <= 0) return; g.save(); g.strokeStyle = 'rgba(50,80,110,0.8)'; g.lineWidth = 3.5; g.lineCap = 'round'; for (let i = 0; i < 16; i++) { const fx = ((i * 0.618 + seed * .37) % 1), ph = ((t * 1.7 + i * 0.37 + seed) % 1), xx = x - w / 2 + fx * w - ph * h * .18, yy = y + ph * h; g.globalAlpha = a * Math.sin(Math.PI * ph) * .9; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 7, yy + 30); g.stroke(); } g.restore(); }
const B1 = D * 0.194, B2 = D * 0.45, B3 = D * 0.798, GY = 1280, P = ridgePts(250, 830, -60, 640, GY);
const S = NBX.scene({ seed: 95 });
S.cam([[0, 520, 1020, 0.97], [B2, 560, 1030, 1.0], [D, 600, 1050, 1.05]]);
const far = S.layer(0.5), mid = S.layer(1);
far.ridge(1160, 80, 'rgba(70,90,100,0.18)', { seed: 3, t0: -1, freq: 280 });
mid.wash({ p: P }, '#8d8474', 0.5, { t0: -0.6, dur: 0.6, blur: 8 });
mid.wash({ e: [20, 1180, 200, 160] }, GRN, 0.45, { t0: -0.5, dur: 0.6 });
mid.wash({ r: [600, GY - 70, 900, 80] }, DRY, 0.4, { t0: -0.5, dur: 0.6, blur: 18 });
mid.wash({ r: [600, GY + 6, 900, 200] }, '#d9b98a', 0.5, { t0: -0.5, dur: 0.6, blur: 16 });
mid.wash({ r: [560, GY - 110, 900, 130] }, GRN, 0.6, { t0: B3 - 0.3, dur: 1.5, blur: 20 });
mid.wash({ r: [600, GY + 6, 900, 200] }, '#6f7a4a', 0.4, { t0: B3 - 0.1, dur: 1.5, blur: 16 });
mid.ink(-0.8, 0.3, b => { mountain(b, P, GY); NBX.ground(b, 636, 1500, GY + 2, { tufts: 0, stones: 4 }); for (const [x, s] of [[20, .8], [80, .9], [140, .75], [190, .6]]) bush(b, x, yAt(P, x) + 4, s); });
mid.ink(-0.3, 0.6, b => { thorn(b, 760, GY, 1.2); thorn(b, 1010, GY, 0.9); thorn(b, 480, yAt(P, 480) + 4, 0.6); }, { pen: false });
mid.ink(-0.3, 0.7, b => cracks(b, 640, 1150, GY, 1420, 10), { t1: 0, pen: false, fn: t => ({ a: 1 - 0.8 * cl((t - B3) / 1.2) }) });
mid.ink(B3, B3 + 1.3, b => { for (let i = 0; i < 16; i++) { const x = 650 + i * 30 + b.R() * 16, h = 20 + b.R() * 26; for (const d of [-9, 0, 9]) b.curve([[x + d * .4, GY + 2], [x + d * .7, GY - h * .6], [x + d * 1.5, GY - h]], { w: 3.4, prof: 'tip', amp: .5, col: '#3f7a45' }); }
  for (const [x, y, s] of [[795, GY - 128, .5], [742, GY - 96, .42], [1030, GY - 100, .4], [985, GY - 78, .36]]) { b.disc(x, y, 30 * s * 2, { col: '#5b8a4a', L: 6 }, 24 * s * 2); } bush(b, 900, GY, 1.0); bush(b, 690, GY, .8, '#5b8a4a'); }, { ghost: 0, pen: false });
mid.live((g, t) => {
  // wind arrow: points one way, swings to the other at beat 1
  const k = cl((t - B1) / 0.8), ang = Math.PI * NBX.back(k) * (k > 0 ? 1 : 0), a0 = cl((t - 0.2) / 0.4); if (a0 > 0) { g.save(); g.globalAlpha = a0; g.translate(590, 800 + Math.sin(t * 1.5) * 5); g.rotate(ang); g.strokeStyle = '#c2412d'; g.fillStyle = '#c2412d'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 16; g.beginPath(); g.moveTo(-210, 0); g.quadraticCurveTo(-60, -22, 150, 0); g.stroke(); g.beginPath(); g.moveTo(232, 0); g.lineTo(140, -48); g.lineTo(156, 0); g.lineTo(140, 48); g.closePath(); g.fill();
    g.lineWidth = 6; for (const [x, y, w] of [[-190, 44, 110], [-150, -46, 90], [-240, -20, 0]]) if (w) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + 3); g.stroke(); } g.restore(); }
  for (let i = 0; i < 3; i++) { const u = NBX.eout(cl((t - B2 + 0.5 - i * 0.45) / 2.2)); if (u <= 0) continue; const x = 1330 - u * (380 + i * 150), y = 1000 - i * 30 + Math.sin(t * 1.2 + i * 2) * 6, ra = cl((t - B2 - 0.2 - i * 0.3) / 0.5);
    rainUnder(g, x, y + 50, 180, GY - y - 60, t, ra, i + 3); cloud(g, x, y, 1.1 - i * 0.1, 0.75, 1); }
  for (let i = 0; i < 3; i++) NBX.ripples(g, 720 + i * 150, GY + 8, 60, t + i * 0.3, { a: cl((t - B2 - 1) / 0.5) * 0.8, col: '#3d6b8c' });
  NBX.tag(g, 'തമിഴ്നാട്', 820, 1362, cl((t - 0.5) / 0.3), { size: 54 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഒക്ടോബർ', 330, 700, cl((t - B1 - 0.1) / 0.3), { size: 66 });
  NBX.stamp(g, 'പ്രധാന മഴക്കാലം', 390, 1215, t, B2 + 1.2, { size: 50, rot: -0.05 });
  NBX.ticks(g, 4, 6, t);
}); };

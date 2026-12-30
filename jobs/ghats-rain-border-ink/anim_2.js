// June: clouds roll in off the sea, meet the steep slope, are pushed up, darken, and empty on the green side.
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
const B1 = D * 0.383, B2 = D * 0.675, GY = 1320, P = ridgePts(900, 770, 300, 1700, GY);
const S = NBX.scene({ seed: 93 });
S.cam([[0, 500, 1050, 0.97], [B1, 540, 1040, 1.0], [D, 580, 1020, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.ridge(1180, 80, 'rgba(70,90,100,0.18)', { seed: 6, t0: -1, freq: 280 });
mid.wash({ p: P }, '#8d8474', 0.5, { t0: -0.6, dur: 0.6, blur: 8 });
mid.wash({ p: [[300, GY], [492, 1265], [648, 1122], [756, 1034], [840, 847], [900, 770], [900, 900], [700, 1200], [420, GY]] }, GRN, 0.5, { t0: -0.3, dur: 0.8, blur: 14 });
mid.wash({ p: [[300, GY], [492, 1265], [648, 1122], [756, 1034], [840, 847], [900, 770], [900, 1000], [660, 1300], [400, GY + 20]] }, '#4f8a4a', 0.4, { t0: B2 + 0.3, dur: 1.2, blur: 16 });
mid.wash({ r: [-300, GY + 14, 590, 150] }, NB.BLUE, 0.5, { t0: -0.4, dur: 0.8, blur: 14 });
mid.ink(-1.5, -0.05, b => { mountain(b, P, GY); b.curve([[-300, GY + 10], [100, GY + 6], [300, GY]], { w: 6 }); b.curve([[250, GY + 6], [270, GY + 60], [240, GY + 130]], { w: 4, col: 'gray' }); }, { pen: false });
mid.ink(-0.2, 0.9, b => { for (const [x, s] of [[360, .9], [430, 1.0], [500, .9], [560, 1.0], [620, .85], [680, .9], [730, .75], [775, .7], [815, .55]]) bush(b, x, yAt(P, x) + 4, s, s > .86 ? '#4f7d45' : '#5b8a4a'); }, { pen: false });
mid.ink(0.1, 1.0, b => NBX.palm(b, 318, GY, 0.4, { lean: 36, flip: true }), { pivot: [318, GY], sway: 0.02, pen: false });
mid.ink(B2 + 0.5, B2 + 1.4, b => { for (const x of [470, 590, 700]) b.curve([[x, yAt(P, x) + 26], [x - 40, yAt(P, x - 60) + 40], [x - 110, yAt(P, x - 130) + 34]], { w: 4, col: '#3d6b8c', prof: 'tip' }); }, { ghost: 0, pen: false });
const cs = (t, i) => 0.12 + t * 0.16 - i * 0.13, cpos = s => { const x = s < 0.4 ? -140 + (s / 0.4) * 500 : 360 + ((s - 0.4) / 0.6) * 470, lift = NBX.eio(cl((s - 0.34) / 0.2)); return [x, 960 + (yAt(P, x + 60) - 190 - 960) * lift]; };
mid.live((g, t) => {
  g.strokeStyle = 'rgba(40,60,80,0.55)'; g.lineCap = 'round'; for (let r = 0; r < 3; r++) { g.lineWidth = 5 - r; g.beginPath(); for (let x = -300; x <= 284 - r * 14; x += 14) { const y = GY + 26 + r * 36 + Math.sin(x / 50 + t * (2.4 - r * .4) + r * 2) * (8 - r * 2); x === -300 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  for (let i = 3; i >= 0; i--) { const s = cs(t, i); if (s < -0.1) continue; const [x, y] = cpos(s), dk = cl((s - 0.42) / 0.3), ra = cl((t - B2) / 0.4) * cl((s - 0.5) / 0.08);
    rainUnder(g, x, y + 50, 170, yAt(P, x) - y - 60, t, ra, i); cloud(g, x, y + Math.sin(t * 1.3 + i * 2) * 6, 1.05 - i * 0.07 + dk * 0.12, dk, 1); }
  NBX.arrow(g, [[300, 1150], [470, 1110], [600, 900]], cl((t - B1) / 0.6) * (1 - cl((t - B2 - 0.3) / 0.4)), { w: 10, head: 36 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'അറബിക്കടൽ', 290, 1345, cl((t - 0.5) / 0.3), { size: 50 });
  NBX.tag(g, 'ജൂൺ', 250, 720, cl((t - 0.15) / 0.3), { size: 70 });
  NBX.tag(g, 'മഴ', 800, 1330, cl((t - B2 - 0.3) / 0.3), { size: 76, lineCol: 'accent' });
  NBX.ticks(g, 2, 6, t);
}); };

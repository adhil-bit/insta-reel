// The pass: a hairpin road climbs the green face, slips through the notch and comes down a dry face. A red lorry makes the crossing.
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
const B1 = D * 0.226, B2 = D * 0.443, GY = 1330;
const chk = (p, n = 3) => { for (let k = 0; k < n; k++) { const o = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } o.push(p[p.length - 1]); p = o; } return p; };
const OUT = [[-160, 1330], [60, 1210], [190, 980], [320, 810], [430, 900], [550, 1010], [660, 930], [770, 840], [890, 1000], [1020, 1220], [1240, 1330]];
const ROAD = chk([[30, 1340], [330, 1296], [130, 1236], [420, 1196], [290, 1128], [510, 1092], [552, 1022], [598, 1092], [820, 1124], [690, 1196], [950, 1236], [770, 1296], [1060, 1340]]);
const RL = (() => { let L = 0; const a = [0]; for (let i = 1; i < ROAD.length; i++) { L += Math.hypot(ROAD[i][0] - ROAD[i - 1][0], ROAD[i][1] - ROAD[i - 1][1]); a.push(L); } return a; })();
const onRoad = u => { const d = u * RL[RL.length - 1]; let i = 1; while (i < RL.length - 1 && RL[i] < d) i++; const q = (d - RL[i - 1]) / (RL[i] - RL[i - 1]), A = ROAD[i - 1], Bp = ROAD[i]; return [A[0] + (Bp[0] - A[0]) * q, A[1] + (Bp[1] - A[1]) * q, Math.atan2(Bp[1] - A[1], Bp[0] - A[0])]; };
const S = NBX.scene({ seed: 92 });
S.cam([[0, 520, 1050, 0.97], [B2, 540, 1055, 1.0], [D, 565, 1060, 1.04]]);
const sky = S.layer(0.15), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [860, 800, 85, 85] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 });
far.ridge(1090, 120, 'rgba(70,90,100,0.2)', { seed: 8, t0: -1, freq: 300 });
mid.wash({ p: [[-160, 1330], [60, 1210], [190, 980], [320, 810], [430, 900], [550, 1010], [600, 1100], [590, 1330]] }, GRN, 0.5, { t0: -0.6, dur: 0.8, blur: 24 });
mid.wash({ p: [[500, 1100], [550, 1010], [660, 930], [770, 840], [890, 1000], [1020, 1220], [1240, 1330], [510, 1330]] }, DRY, 0.5, { t0: -0.4, dur: 0.8, blur: 24 });
mid.ink(-0.9, 0.35, b => { b.curve(OUT, { w: 8 }); b.curve([[320, 810], [350, 930], [330, 1040]], { w: 3, col: 'gray', prof: 'tip' }); b.curve([[770, 840], [740, 950], [770, 1050]], { w: 3, col: 'gray', prof: 'tip' }); b.curve([[190, 980], [230, 1040], [220, 1110]], { w: 3, col: 'gray', prof: 'tip' }); b.curve([[890, 1000], [860, 1070], [880, 1130]], { w: 3, col: 'gray', prof: 'tip' }); NBX.ground(b, -300, 1400, GY + 14, { tufts: 0, stones: 3 }); });
mid.ink(0.1, 1.2, b => { b.poly(ROAD, { w: 21, prof: 'flat', amp: .4 }); b.poly(ROAD, { w: 14, prof: 'flat', col: '#efe6d2', amp: .4 }); b.poly(ROAD, { w: 2, prof: 'flat', col: 'gray', dash: [12, 16], amp: .4 }); });
mid.ink(0.3, 1.3, b => { for (const [x, y, s] of [[90, 1290, .9], [210, 1180, .8], [250, 1066, .75], [120, 1170, .7], [330, 1000, .7], [420, 1040, .8], [470, 1160, .75], [300, 900, .6], [400, 1270, .9], [500, 1240, .7]]) bush(b, x, y, s, s > .78 ? '#4f7d45' : '#5b8a4a'); }, { pen: false });
mid.ink(0.5, 1.4, b => { thorn(b, 700, 1060, .55); thorn(b, 880, 1180, .6); thorn(b, 630, 1280, .55); thorn(b, 1010, 1300, .7); for (const [x, y] of [[760, 1010], [840, 1270], [960, 1180], [700, 1160]]) b.arc(x, y, 14, Math.PI, TAU, { w: 3, prof: 'flat' }, 8); b.hatch(640, 940, 300, 330, 10, { dx: 14, dy: 5, col: 'gray' }); }, { pen: false });
mid.live((g, t) => {
  const u = NBX.eio(cl((t - B2 + 0.4) / (D - B2 - 0.1))), [x, y, a] = onRoad(u), fl = Math.cos(a) < 0 ? -1 : 1, al = cl((t - B2 + 0.5) / 0.3);
  if (al > 0) { g.save(); g.globalAlpha = al; g.translate(x, y - 6 + Math.sin(t * 22) * 1.2); g.rotate(fl < 0 ? a + Math.PI : a); g.scale(fl * 1.6, 1.6); g.lineJoin = 'round'; g.fillStyle = '#c2412d'; g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.rect(-30, -34, 38, 28); g.fill(); g.stroke(); g.fillStyle = '#efe6d2'; g.beginPath(); g.rect(8, -26, 20, 20); g.fill(); g.stroke(); g.fillStyle = INK; for (const wx of [-18, 16]) { g.beginPath(); g.arc(wx, -3, 7.5, 0, TAU); g.fill(); } g.restore();
    NBX.pulse(g, x, y - 14, 60, t, { n: 2, a: al * 0.6, w: 5 }); }
  NBX.tag(g, 'ചുരം', 550, 890, cl((t - B2 - 0.1) / 0.3), { to: [552, 1000], size: 54, lineCol: 'accent' });
  NBX.tag(g, 'കേരളം', 310, 1400, cl((t - 0.3) / 0.3), { size: 56 }); NBX.tag(g, 'തമിഴ്നാട്', 810, 1400, cl((t - 0.8) / 0.3), { size: 56 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'പശ്ചിമഘട്ടം', 540, 705, cl((t - B1) / 0.7), { size: 82, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 737, w, cl((t - B1 - 0.6) / 0.5));
  NBX.ticks(g, 1, 6, t);
}); };

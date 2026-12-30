// Seen from above: a paw trail and a hoof trail come to the same water. "Here is enough." Then, today: the twenty-foot crown, built of cane and cloth, on its stand.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const GR = { leaf: '#71895f', dark: '#2f4336', ink: '#2b2420', trunk: '#33271f', stone: '#c9a27c', stoneD: '#96694a', lilac: '#8d86a8', red: '#c2412d' };
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mixCol = (a, b, u) => { const A = hx(a), B = hx(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',') + ')'; };
function blob(cx, cy, rx, ry, R, n = 11, j = .2) { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283, k = 1 + (R() - .5) * 2 * j; p.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } return p; }
function canopy(b, cx, cy, rx, ry, o = {}) { const R = b.R, c1 = o.col ?? GR.leaf, c2 = o.col2 ?? GR.dark, n = o.n ?? 5, m = n + 3;
  b.fill(blob(cx, cy, rx * .8, ry * .78, R, 11, .1), { col: c2, a: o.a ?? .96, smooth: true, L: 40 });
  for (let i = 0; i < m; i++) { const a = i / m * 6.283 + R() * .4, low = Math.sin(a) > 0, x = cx + Math.cos(a) * rx * .66, y = cy + Math.sin(a) * ry * (low ? .5 : .6); b.fill(blob(x, y, rx * (.3 + R() * .12), ry * (low ? .3 : .42), R, 9, .16), { col: c2, a: o.a ?? .96, smooth: true, L: 10 }); }
  for (let i = 0; i < n; i++) { const a = Math.PI * 1.08 + (i + .3) / n * Math.PI * .8, x = cx + Math.cos(a) * rx * .56 - rx * .06, y = cy + Math.sin(a) * ry * .56; b.fill(blob(x, y, rx * (.22 + R() * .1), ry * .26, R, 8, .18), { col: c1, a: .62, smooth: true, L: 10 }); }
  for (let i = 0; i < n + 1; i++) { const a0 = Math.PI * 1.05 + (i + .5) / (n + 1) * Math.PI * .9, x = cx + Math.cos(a0) * rx * .8, y = cy + Math.sin(a0) * ry * .86; b.arc(x, y, rx * .19, a0 - .9, a0 + .9, { w: o.w ?? 4.5 }, ry * .22); }
  for (let i = 0; i < (o.h ?? 6); i++) { const x = cx + (R() - .5) * rx * 1.2, y = cy + (R() - .5) * ry * .9; b.arc(x, y, rx * .1, 3.6, 5.5, { w: 2.6, col: 'paper', prof: 'flat' }, ry * .13); } }
function trunk(b, x, y, h, w, o = {}) { const l = o.lean ?? 0, c = o.col ?? GR.trunk; b.fill([[x - w * .62, y], [x - w * .34 + l * .4, y - h * .45], [x - w * .24 + l, y - h], [x + w * .24 + l, y - h], [x + w * .34 + l * .4, y - h * .45], [x + w * .62, y]], { col: c, L: 30 });
  b.curve([[x - w * .5, y - 4], [x - w * 1.0, y + 4], [x - w * 1.5, y + 8]], { w: 6, prof: 'tip', col: c }); b.curve([[x + w * .5, y - 4], [x + w * 1.0, y + 4], [x + w * 1.6, y + 6]], { w: 6, prof: 'tip', col: c });
  if (o.fork !== false) { b.curve([[x + l, y - h + 10], [x + l - w * .9, y - h - h * .12], [x + l - w * 1.6, y - h - h * .3]], { w: w * .3, prof: 'tip', col: c }); b.curve([[x + l, y - h + 10], [x + l + w * .8, y - h - h * .16], [x + l + w * 1.5, y - h - h * .32]], { w: w * .28, prof: 'tip', col: c }); } }
// roofless stone shrine: an open box of laterite walls on a plinth, seen slightly from above. (x, y) = base centre
function shrine(b, x, y, s = 1, o = {}) { b.push(x, y, s); const W2 = 200, T = -190, P = 46;
  b.fill([[-W2 - 40, 0], [W2 + 40, 0], [W2 + 26, -P], [-W2 - 26, -P]], { col: GR.stoneD, a: .9, L: 30 }); b.poly([[-W2 - 26, -P], [-W2 - 40, 0], [W2 + 40, 0], [W2 + 26, -P]], { w: 6 });
  b.fill([[-W2, -P], [W2, -P], [W2, T], [-W2, T]], { col: GR.stone, L: 40 });
  b.fill([[-W2, T], [W2, T], [W2 - 46, T - 74], [-W2 + 46, T - 74]], { col: '#e2c9a4', L: 20 });                       // wall tops (rim)
  b.fill([[-W2 + 30, T - 8], [W2 - 30, T - 8], [W2 - 62, T - 64], [-W2 + 62, T - 64]], { col: '#4a3a30', a: .92, L: 20 });   // the open inside
  b.fill([[-W2 + 90, T - 8], [W2 - 60, T - 8], [W2 - 90, T - 64], [-W2 + 110, T - 64]], { col: '#f0dfae', a: .5, L: 10 });                  // sky light falling in
  b.poly([[-W2, -P], [-W2, T], [W2, T], [W2, -P]], { w: 7 }); b.poly([[-W2, T], [-W2 + 46, T - 74], [W2 - 46, T - 74], [W2, T]], { w: 6 }); b.poly([[-W2 + 30, T - 8], [-W2 + 62, T - 64], [W2 - 62, T - 64], [W2 - 30, T - 8], [-W2 + 30, T - 8]], { w: 3.5, prof: 'flat' });
  for (let r = 1; r < 4; r++) { const yy = -P + (T + P) * r / 4; b.line(-W2 + 8, yy, -62, yy, { w: 2.4, prof: 'flat', col: 'gray' }); b.line(62, yy, W2 - 8, yy, { w: 2.4, prof: 'flat', col: 'gray' }); }
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { const yy = -P + (T + P) * r / 4, xx = 86 + k * 42 + (r % 2) * 20; b.line(xx, yy, xx, yy + (T + P) / 4, { w: 2.2, prof: 'flat', col: 'gray' }); b.line(-xx, yy, -xx, yy + (T + P) / 4, { w: 2.2, prof: 'flat', col: 'gray' }); }
  b.fill([[-48, -P], [48, -P], [48, T + 34], [-48, T + 34]], { col: '#2b2420', L: 20 }); b.fill([[-44, -P], [44, -P], [20, -P - 34], [-20, -P - 34]], { col: '#f0dfae', a: .45, L: 8 }); b.poly([[-58, -P], [-58, T + 24], [58, T + 24], [58, -P]], { w: 6 });
  for (let k = 0; k < 3; k++) { const w = 86 + k * 22, yy = -P + 4 + k * 15; b.fill([[-w, yy], [w, yy], [w, yy + 15], [-w, yy + 15]], { col: '#dcc09a', L: 8 }); b.rect(-w, yy, 2 * w, 15, { w: 3.5, prof: 'flat' }); }
  b.fill(blob(-W2 + 30, T - 4, 34, 10, b.R, 7), { col: GR.leaf, a: .8, smooth: true, L: 6 }); b.fill(blob(W2 - 70, T - 70, 30, 9, b.R, 7), { col: GR.leaf, a: .8, smooth: true, L: 6 });
  const A = { top: b.pt(0, T - 40), door: b.pt(0, -P - 40) }; b.pop(); return A; }
function leaves(g, t, o = {}) { const n = o.n ?? 9; for (let i = 0; i < n; i++) { const ph = ((t * (o.sp ?? .13) + i * .618) % 1), x = (o.x0 ?? 100) + ((i * 197) % (o.w ?? 880)) + Math.sin(t * 1.3 + i * 2) * 40, y = (o.y0 ?? 700) + ph * (o.h ?? 640); g.save(); g.translate(x, y); g.rotate(t * 1.5 + i); g.globalAlpha *= Math.min(1, ph * 6, (1 - ph) * 6) * (o.a ?? .85); g.fillStyle = i % 3 ? GR.leaf : '#b5703a'; g.beginPath(); g.ellipse(0, 0, 12, 5, 0, 0, 6.283); g.fill(); g.restore(); } }
function motes(g, t, x0, x1, y0, y1, n = 12, a = 1) { for (let i = 0; i < n; i++) { const ph = (t * .09 + i * .381) % 1, x = x0 + ((i * 73) % (x1 - x0)) + Math.sin(t + i) * 14, y = y1 - ph * (y1 - y0); g.globalAlpha = a * .7 * Math.sin(ph * Math.PI); g.fillStyle = '#f1d27a'; g.beginPath(); g.arc(x, y, 4 + (i % 3), 0, 6.283); g.fill(); } g.globalAlpha = 1; }
function fire(g, x, y, s, t, c0, c1, a = 1) { if (a <= 0 || s <= 0.02) return; g.save(); g.translate(x, y); g.lineJoin = 'round';
  const T = [[-0.52, .62, .5], [0.5, .7, .55], [-0.2, .86, .7], [0.22, .8, .66], [0, 1, 1]];
  const tongue = (ox, h, w, k, ph) => { const f = 1 + .08 * Math.sin(t * 8 + ph) + .05 * Math.sin(t * 13.7 + ph * 2), sw = Math.sin(t * 3.7 + ph) * 18 * s * h, X = ox * 120 * s, W = 78 * w * s * k, Hh = 310 * h * s * k * f; g.beginPath(); g.moveTo(X - W, 0); g.bezierCurveTo(X - W * 1.7, -Hh * .36, X - W * .1 + sw, -Hh * .56, X + sw * 1.8, -Hh); g.bezierCurveTo(X + W * .4 + sw, -Hh * .6, X + W * 1.7, -Hh * .36, X + W, 0); g.quadraticCurveTo(X, 26 * s * k, X - W, 0); };
  T.forEach(([ox, h, w], i) => { tongue(ox, h, w, 1, i * 1.9); g.globalAlpha = a * .7; g.fillStyle = c0; g.fill(); g.globalAlpha = a * .85; g.strokeStyle = GR.ink; g.lineWidth = Math.max(2.5, 4.5 * Math.min(1, s)); g.stroke(); });
  T.slice(2).forEach(([ox, h, w], i) => { tongue(ox, h, w, .62, i * 1.9 + 4); g.globalAlpha = a * .8; g.fillStyle = c1; g.fill(); });
  tongue(0, 1, 1, .3, 9); g.globalAlpha = a * .9; g.fillStyle = '#f3e3b4'; g.fill();
  for (let i = 0; i < 7; i++) { const ph = (t * .6 + i / 7) % 1; g.globalAlpha = a * (1 - ph) * .9; g.fillStyle = i % 2 ? c1 : GR.ink; g.beginPath(); g.arc(Math.sin(i * 2.3 + t) * 110 * s, -330 * s * ph - 150 * s, 4 * s * (1 - ph) + 1.5, 0, 6.283); g.fill(); } g.restore(); }

const S = NBX.scene({ seed: 315, wipeOut: true, wipeDur: 0.13 }); const B1 = D * 0.263, B2 = D * 0.573, B3 = D * 0.749;
S.cam([[0, 540, 1040, 1.0], [B2 - 0.3, 570, 1050, 1.06], [B2 + 0.4, 540, 1040, 1.0], [D, 540, 1030, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
const fa = t => 1 - cl((t - B2 + 0.35) / 0.4), fb = t => cl((t - B2 + 0.05) / 0.4), mA = { fn: t => ({ a: fa(t) }), t1: 0, boil: false };
far.wash({ e: [600, 1040, 480, 330] }, GR.leaf, 0.24, { t0: -1, dur: 0.6, blur: 30, m: mA });
far.wash({ e: [560, 1020, 300, 420] }, NB.GOLD, 0.26, { t0: B2, dur: 1.0, blur: 30 });
const PX = 660, PY = 1020;
mid.live((g, t) => { NBX.pool(g, PX, PY, 250, 160, '#7fa3b5', 0.85, t, { seed: 3 }); g.strokeStyle = GR.ink; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 40; i++) { const an = i / 40 * 5.4 + 0.5, k = 1 + .035 * Math.sin(an * 5 + 3) + .02 * Math.sin(an * 9), x = PX + Math.cos(an) * 252 * k, y = PY + Math.sin(an) * 162 * k; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  NBX.ripples(g, 470, 1000, 90, t, { a: cl((t - 1.7) / 0.4) }); NBX.ripples(g, 500, 1090, 90, t + 0.4, { a: cl((t - 1.9) / 0.4) }); }, mA);
mid.ink(-1.4, 0.4, b => { for (const [x, y, n] of [[900, 900, 5], [930, 1100, 4], [640, 1200, 5], [420, 880, 4], [760, 850, 3]]) for (let i = 0; i < n; i++) { const xx = x + i * 16 - n * 8; b.curve([[xx, y], [xx - 8 + i * 4, y - 40], [xx - 14 + i * 9, y - 70 - (i % 2) * 20]], { w: 4.5, prof: 'tip', col: GR.dark }); }
  for (const [x, y] of [[250, 820], [840, 1280], [1000, 1000], [330, 1330]]) b.loop(blob(x, y, 34, 22, b.R, 7), { w: 3.5, col: 'gray' }); b.hatch(120, 780, 840, 600, 14, { dx: 14, dy: 4, col: 'pale' }); }, mA);
const paw = (g, x, y, ang, s, a) => { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.globalAlpha *= a; g.beginPath(); g.ellipse(0, 0, 15, 17, 0, 0, 6.283); g.fill(); for (let d = 0; d < 4; d++) { g.beginPath(); g.ellipse(24 - Math.abs(d - 1.5) * 5, (d - 1.5) * 12, 7.5, 6, 0, 0, 6.283); g.fill(); } g.restore(); };
const hoof = (g, x, y, ang, s, a) => { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.globalAlpha *= a; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(-18, sd * 3); g.quadraticCurveTo(-16, sd * 19, 8, sd * 15); g.quadraticCurveTo(26, sd * 9, 24, sd * 3); g.closePath(); g.fill(); } g.restore(); };
const trail = (g, P, p, fn, n, s) => { for (let i = 0; i < n; i++) { const a = cl(p * n - i); if (a <= 0) break; const u = (i + .5) / n, f = u * (P.length - 1), k = Math.min(P.length - 2, Math.floor(f)), q = f - k, x = NBX.mix(P[k][0], P[k + 1][0], q), y = NBX.mix(P[k][1], P[k + 1][1], q), ang = Math.atan2(P[k + 1][1] - P[k][1], P[k + 1][0] - P[k][0]), sd = i % 2 ? 1 : -1; fn(g, x - Math.sin(ang) * sd * 22, y + Math.cos(ang) * sd * 22, ang, s * (.7 + .3 * NBX.eout(a)), a); } };
mid.live((g, t) => { g.fillStyle = GR.ink; trail(g, [[90, 1400], [200, 1300], [330, 1200], [440, 1120]], cl((t + 0.9) / 2.6), paw, 7, 1.25); g.fillStyle = '#5b4630'; trail(g, [[80, 900], [190, 930], [310, 965], [420, 990]], cl((t + 0.7) / 2.6), hoof, 7, 1.25);
  NBX.ring(g, PX - 40, PY + 10, 330, 235, cl((t - B1 - 0.1) / 0.6), { w: 7 }); }, mA);
// part two: the crown (mudi) as an object
const hw = y => 60 + (30 - 60) * ((-230 - y) / 480);
mid.ink(B2 - 0.1, B2 + 1.3, b => { b.push(540, 1400, 1);
  b.line(-110, 0, -36, -92, { w: 8 }); b.line(-36, 0, -110, -92, { w: 8 }); b.line(110, 0, 36, -92, { w: 8 }); b.line(36, 0, 110, -92, { w: 8 }); b.line(-140, -92, 140, -92, { w: 9, prof: 'flat' }); b.line(-150, 0, 150, 0, { w: 5, col: 'gray' });
  const arc = (r, a0, a1, n = 18) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([Math.cos(a) * r, -96 + Math.sin(a) * r]); } return p; };
  b.fill([...arc(178, Math.PI, 2 * Math.PI)], { col: '#b23a2c', L: 40 }); b.fill([...arc(150, Math.PI, 2 * Math.PI)], { col: '#efe6d2', L: 30 }); b.fill([...arc(96, Math.PI, 2 * Math.PI)], { col: NB.GOLD, a: .8, L: 20 }); b.fill([...arc(52, Math.PI, 2 * Math.PI)], { col: '#b23a2c', L: 10 });
  b.poly([[-178, -96], ...arc(178, Math.PI, 2 * Math.PI), [178, -96]], { w: 6 }); b.poly(arc(150, Math.PI, 2 * Math.PI), { w: 3.5, prof: 'flat' }); b.poly(arc(96, Math.PI, 2 * Math.PI), { w: 3.5, prof: 'flat' }); b.poly(arc(52, Math.PI, 2 * Math.PI), { w: 3.5, prof: 'flat' });
  for (let i = 1; i < 12; i++) { const a = Math.PI + i / 12 * Math.PI; b.line(Math.cos(a) * 98, -96 + Math.sin(a) * 98, Math.cos(a) * 150, -96 + Math.sin(a) * 150, { w: 2.4, prof: 'flat', col: 'gray' }); }
  for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI; b.disc(Math.cos(a) * 190, -96 + Math.sin(a) * 190, 7, { col: '#efe6d2', L: 3 }); b.circle(Math.cos(a) * 190, -96 + Math.sin(a) * 190, 7, { w: 2.4, prof: 'flat' }); }
  for (let k = 0; k < 10; k++) { const y0 = -230 - k * 48, y1 = y0 - 48; b.fill([[-hw(y0), y0], [hw(y0), y0], [hw(y1), y1], [-hw(y1), y1]], { col: k % 2 ? '#efe6d2' : '#b23a2c', L: 12 }); if (k % 2) { b.line(-hw(y0) + 8, y0 - 16, hw(y0) - 8, y0 - 16, { w: 2.2, prof: 'flat', col: 'gray' }); b.line(-hw(y0) + 8, y0 - 32, hw(y0) - 8, y0 - 32, { w: 2.2, prof: 'flat', col: 'gray' }); } else b.poly([[-hw(y0) + 6, y0 - 6], [0, y1 + 8], [hw(y0) - 6, y0 - 6]], { w: 2.4, prof: 'flat', col: 'paper' }); }
  b.poly([[-hw(-230), -230], [-hw(-710), -710], [hw(-710), -710], [hw(-230), -230]], { w: 6 }); b.line(0, -270, 0, -700, { w: 2.4, prof: 'flat', col: 'gray' });
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.3; b.line(Math.cos(a) * 12, -712 + Math.sin(a) * 12, Math.cos(a) * 62, -712 + Math.sin(a) * 62, { w: 4, prof: 'tip' }); b.disc(Math.cos(a) * 68, -712 + Math.sin(a) * 68, 6, { col: '#b23a2c', L: 3 }); }
  for (const sd of [-1, 1]) for (const y of [-300, -440, -580]) { b.curve([[sd * hw(y), y], [sd * (hw(y) + 26), y + 14], [sd * (hw(y) + 30), y + 58]], { w: 3.5 }); b.disc(sd * (hw(y) + 30), y + 66, 10, { col: '#b23a2c', L: 4 }); }
  b.pop(); }, { ghost: 0, pivot: [540, 1400], sway: 0.004, hz: 0.5 });
mid.ink(B2 + 0.7, B2 + 1.4, b => { NBX.person(b, 240, 1402, 205, { pose: 'stand' }); NBX.ground(b, -200, 1280, 1404, { tufts: 3 }); }, { ghost: 0, pen: false });
mid.live((g, t) => { const p = NBX.eio(cl((t - B3) / 0.8)); if (p > 0) { g.save(); g.strokeStyle = GR.red; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(800, 1400); g.lineTo(800, 1400 - 772 * p); g.moveTo(776, 1400); g.lineTo(824, 1400); g.moveTo(776, 1400 - 772 * p); g.lineTo(824, 1400 - 772 * p); g.stroke(); g.restore(); }
  motes(g, t, 380, 700, 700, 1300, 9, fb(t)); NBX.tag(g, 'മുടി', 265, 800, cl((t - B3 - 1.2) / 0.3), { size: 60, to: [480, 800] }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  if (t < B2 + 0.1) { g.save(); g.globalAlpha = fa(t); NBX.tag(g, 'പുലിയും പശുവും', 330, 720, cl((t - 0.5) / 0.3), { size: 50 }); const w = NBX.write(g, 'ഇവിടെ മതി', 560, 1350, cl((t - B1 - 0.3) / 0.6), { size: 92, font: 'Baloo, Noto', weight: 800, col: 'accent' }); g.restore(); }
  NBX.roll(g, '20 അടി', 290, 1010, cl((t - B3 - 0.1) / 1.0), { size: 78, col: 'accent', font: 'Baloo, Noto' });
  NBX.ticks(g, 4, 6, t);
}); };

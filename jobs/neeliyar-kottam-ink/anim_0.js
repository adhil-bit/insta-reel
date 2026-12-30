// HOOK · the grove is one great ink canopy with a gap of sky; under the gap, a stone shrine with no roof. A red roof is sketched on, and struck off.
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

const S = NBX.scene({ seed: 311 }); const B2 = D * 0.198, B3 = D * 0.422, B4 = D * 0.69;
S.cam([[0, 540, 1000, 1.0], [B2, 540, 995, 1.015], [B3 + 0.5, 540, 990, 1.03, 'out'], [D, 545, 988, 1.045]]); S.shake(B3 + 0.75, 8, 0.35);
const sky = S.layer(0.2), far = S.layer(0.55), mid = S.layer(1), near = S.layer(1.35);
sky.wash({ p: [[450, 600], [640, 600], [760, 1300], [330, 1300]] }, NB.GOLD, 0.34, { t0: -1, dur: 0.6, blur: 26 });
far.wash({ e: [540, 1050, 620, 330] }, GR.leaf, 0.2, { t0: -1, dur: 0.6, blur: 30 });
far.ridge(1150, 120, 'rgba(63,90,64,0.30)', { seed: 14, freq: 120, t0: -1 });
mid.ink(-0.6, 0.25, b => { NBX.ground(b, -200, 1280, 1300, { tufts: 7 }); b.hatch(120, 1320, 840, 90, 14, { dx: 18, dy: 3, col: 'gray' }); }, { pen: false });
mid.ink(-2.6, 0.3, b => shrine(b, 540, 1300, 1.18));
mid.ink(-2.4, 0.2, b => { trunk(b, 150, 1305, 430, 64, { lean: 24 }); trunk(b, 950, 1305, 450, 60, { lean: -30 }); }, { pen: false });
mid.ink(-2.2, 0.3, b => { canopy(b, 150, 800, 235, 150, { n: 6 }); canopy(b, 30, 960, 150, 120, { n: 4 }); canopy(b, 350, 705, 150, 72, { n: 4 }); b.curve([[250, 900], [262, 1000], [248, 1090]], { w: 3.5, col: GR.dark }); b.curve([[330, 770], [338, 880], [322, 960]], { w: 3.5, col: GR.dark }); }, { pivot: [150, 1300], sway: 0.006, hz: 0.35, pen: false });
mid.ink(-2.0, 0.5, b => { canopy(b, 930, 800, 235, 150, { n: 6 }); canopy(b, 1050, 970, 150, 120, { n: 4 }); canopy(b, 735, 705, 150, 72, { n: 4 }); b.curve([[820, 890], [810, 990], [826, 1070]], { w: 3.5, col: GR.dark }); b.curve([[760, 770], [752, 870], [766, 940]], { w: 3.5, col: GR.dark }); }, { pivot: [950, 1300], sway: 0.006, hz: 0.35, phase: 2 });
mid.live((g, t) => { const a = 0.55 + 0.2 * Math.sin(t * 1.7); g.save(); g.globalAlpha = a * 0.5; const gr = g.createLinearGradient(0, 640, 0, 1080); gr.addColorStop(0, 'rgba(241,210,122,0)'); gr.addColorStop(1, 'rgba(241,210,122,0.9)'); g.fillStyle = gr; g.beginPath(); g.moveTo(480, 640); g.lineTo(600, 640); g.lineTo(650, 1080); g.lineTo(430, 1080); g.fill(); g.restore();
  motes(g, t, 450, 630, 700, 1080, 12); leaves(g, t, { n: 8, y0: 760, h: 560 });
  const p = cl((t - B3) / 0.55); if (p > 0) { g.save(); g.strokeStyle = GR.red; g.lineWidth = 8; g.lineCap = 'round'; g.setLineDash([22, 16]); const pts = [[300, 1040], [540, 890], [780, 1040]], L = p * 2; g.beginPath(); g.moveTo(270, 1010); g.lineTo(270 + 270 * cl(L), 1010 - 160 * cl(L)); if (L > 1) g.lineTo(540 + 270 * (L - 1), 850 + 160 * (L - 1)); g.stroke(); g.restore(); }
  NBX.cross(g, 540, 940, 58, cl((t - B3 - 0.6) / 0.35) * (1 - cl((t - B4) / 0.2)), { w: 15 });
  NBX.ring(g, 540, 1160, 330, 215, cl((t - B2) / 0.5) * (1 - cl((t - B3) / 0.3)), { w: 7 }); });
near.live((g, t) => leaves(g, t + 3, { n: 4, y0: 700, h: 760, sp: 0.2, x0: 60, w: 960 }));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'കണ്ണൂരിൽ ഒരു കാട്', 540, 1380, cl((t - 0.15) / 0.3) * (1 - cl((t - B3 - 0.3) / 0.3)), { size: 52 });
  NBX.stamp(g, 'മേൽക്കൂരയില്ല', 540, 1385, t, B3 + 0.75, { size: 66, rot: -0.04 });
  const qa = cl((t - B4 - 0.1) / 0.4); if (qa > 0) { g.save(); g.globalAlpha = qa; g.font = '800 ' + (150 + 10 * Math.sin(t * 5)) + 'px Baloo, Noto'; g.textAlign = 'center'; g.fillStyle = GR.red; g.fillText('?', 540, 870 - (1 - qa) * 30); g.restore(); }
  NBX.ticks(g, 0, 6, t);
}); };

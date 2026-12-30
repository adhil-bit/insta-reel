// TWIST · the fire of her anger fills the burnt grove; everyone's footprints run; one small figure stays. The fire turns gold, sinks into a lamp, and the trees come back green.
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

const S = NBX.scene({ seed: 314 }); const B1 = D * 0.152, B2 = D * 0.455, B3 = D * 0.705;
S.cam([[0, 620, 1100, 1.12], [B1 + 0.4, 530, 1095, 1.04, 'out'], [B3, 540, 1090, 1.06], [D, 555, 1085, 1.09]]);
const far = S.layer(0.5), mid = S.layer(1);
const calm = t => NBX.eio(cl((t - B2) / 1.2)), love = t => NBX.eio(cl((t - B3) / 0.9));
far.wash({ e: [720, 1080, 360, 360] }, GR.red, 0.24, { t0: -1, dur: 0.6, blur: 30, m: { fn: t => ({ a: 1 - calm(t) }) } });
far.wash({ e: [720, 1100, 400, 330] }, NB.GOLD, 0.34, { t0: B2, dur: 1.2, blur: 30 });
far.wash({ e: [540, 900, 600, 230] }, GR.leaf, 0.24, { t0: B3, dur: 1.0, blur: 30 });
far.ridge(1150, 90, 'rgba(110,104,140,0.2)', { seed: 9 });
mid.ink(-0.4, 0.3, b => NBX.ground(b, -200, 1280, 1332, { tufts: 2, stones: 3 }), { pen: false });
mid.ink(-1.5, 0.3, b => { trunk(b, 110, 1334, 330, 50, { lean: 14 }); trunk(b, 990, 1334, 370, 54, { lean: -18 }); b.curve([[120, 1100], [70, 1040], [40, 960]], { w: 8, prof: 'tip', col: GR.trunk }); b.curve([[975, 1080], [1020, 1010], [1050, 940]], { w: 8, prof: 'tip', col: GR.trunk }); }, { pen: false });
mid.ink(B3 + 0.1, B3 + 1.2, b => { canopy(b, 110, 900, 190, 125, { n: 5 }); canopy(b, 990, 870, 190, 125, { n: 5 }); canopy(b, 330, 800, 130, 70, { n: 4 }); }, { ghost: 0, pivot: [540, 1330], sway: 0.004 });
mid.ink(B1 - 0.15, B1 + 0.55, b => NBX.person(b, 350, 1334, 250, { pose: 'stand' }), { pivot: [350, 1334], breathe: 0.012, hz: 0.4, ghost: 0 });
let LP; mid.ink(B3 + 0.1, B3 + 0.8, b => { LP = NBX.oilLamp(b, 640, 1334, 1.5); }, { ghost: 0 });
mid.live((g, t) => { const k = calm(t), l = love(t), fa = 1 - cl((t - B1 - 0.6) / 0.6);
  if (fa > 0) { g.save(); g.globalAlpha = fa; NBX.footprints(g, [[560, 1372], [330, 1392], [60, 1384]], cl((t + 0.5) / 1.1), { n: 7, s: 0.9 }); NBX.footprints(g, [[600, 1426], [380, 1438], [40, 1430]], cl((t + 0.3) / 1.2), { n: 7, s: 0.9, col: 'gray' }); g.restore(); }
  const s = NBX.mix(1.45, 0.3, l), fy = NBX.mix(1328, LP.flame[1] + 6, l), fx = NBX.mix(720, LP.flame[0], l);
  if (k > 0 && l < 1) { g.save(); g.globalAlpha = 0.5 * k * (1 - l); const rg = g.createRadialGradient(fx, fy - 200 * s, 20, fx, fy - 200 * s, 330); rg.addColorStop(0, 'rgba(246,231,184,0.95)'); rg.addColorStop(1, 'rgba(246,231,184,0)'); g.fillStyle = rg; g.beginPath(); g.arc(fx, fy - 200 * s, 330, 0, 6.283); g.fill(); g.restore(); }
  fire(g, fx, fy, s, t * (1 - 0.45 * k), mixCol('#c2412d', '#e0a030', k), mixCol('#e8853a', '#f1d27a', k));
  motes(g, t, 560, 900, 800, 1250, 10, l); leaves(g, t, { n: 7, y0: 860, h: 440, a: 0.85 * l });
  NBX.tag(g, 'പേടിച്ചില്ല', 330, 990, cl((t - B1 - 0.4) / 0.3), { size: 50, to: [350, 1066] }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.write(g, 'അമ്മ', 730, 720, cl((t - B2 - 0.2) / 0.5) * (t < B3 + 0.2 ? 1 : 0), { size: 96, font: 'Baloo, Noto', weight: 800, col: 'accent' }); const w = NBX.write(g, 'സ്നേഹമായി', 690, 1000, cl((t - B3 - 0.6) / 0.6), { size: 84, font: 'Baloo, Noto', weight: 800, col: 'accent' }); NBX.underline(g, 690 - w / 2, 1030, w, cl((t - B3 - 1.1) / 0.4));
  NBX.ticks(g, 3, 6, t);
}); };

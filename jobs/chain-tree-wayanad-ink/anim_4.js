// A hairpin in the rain: skid marks, a wheel going over the edge, a pale thing rising from the drop. It drifts to the tree, iron goes round the trunk link by link; then the rain stops, and a lamp and flowers are left there.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const GR = { leaf: '#71895f', dark: '#2f4336', ink: '#2b2420', trunk: '#33271f', stone: '#c9a27c', stoneD: '#96694a', lilac: '#8d86a8', slate: '#6f8296', steel: '#aab0b8', red: '#c2412d' };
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
function leaves(g, t, o = {}) { const n = o.n ?? 9; for (let i = 0; i < n; i++) { const ph = ((t * (o.sp ?? .13) + i * .618) % 1), x = (o.x0 ?? 100) + ((i * 197) % (o.w ?? 880)) + Math.sin(t * 1.3 + i * 2) * 40, y = (o.y0 ?? 700) + ph * (o.h ?? 640); g.save(); g.translate(x, y); g.rotate(t * 1.5 + i); g.globalAlpha *= Math.min(1, ph * 6, (1 - ph) * 6) * (o.a ?? .85); g.fillStyle = i % 3 ? GR.leaf : '#b5703a'; g.beginPath(); g.ellipse(0, 0, 12, 5, 0, 0, 6.283); g.fill(); g.restore(); } }
function motes(g, t, x0, x1, y0, y1, n = 12, a = 1) { for (let i = 0; i < n; i++) { const ph = (t * .09 + i * .381) % 1, x = x0 + ((i * 73) % (x1 - x0)) + Math.sin(t + i) * 14, y = y1 - ph * (y1 - y0); g.globalAlpha = a * .7 * Math.sin(ph * Math.PI); g.fillStyle = '#f1d27a'; g.beginPath(); g.arc(x, y, 4 + (i % 3), 0, 6.283); g.fill(); } g.globalAlpha = 1; }
// great banyan: buttressed trunk, three limbs, hanging aerial roots, a wide canopy. (x, y) = base centre. Anchors: hollow, limbR, wrap(y) half-width
function banyan(b, x, y, s = 1, o = {}) { b.push(x, y, s); const c = GR.trunk;
  b.fill([[-150, 0], [-96, -60], [-78, -200], [-92, -330], [-150, -400], [-262, -470], [-240, -500], [-110, -452], [-40, -470], [-14, -540], [22, -540], [44, -468], [120, -456], [262, -486], [274, -458], [156, -400], [92, -330], [80, -200], [100, -60], [160, 0]], { col: c, L: 60 });
  for (const [sx, l] of [[-1, 230], [1, 250], [-1, 150], [1, 160]]) b.curve([[sx * 110, -30], [sx * (110 + l * .5), -6], [sx * (110 + l), 6]], { w: l > 200 ? 13 : 9, prof: 'tip', col: c });
  for (const [x0, y0, len, w] of [[-236, -470, 300, 5], [-196, -456, 452, 9], [-150, -420, 240, 4], [176, -430, 250, 4], [214, -456, 456, 9], [250, -470, 330, 5], [-120, -420, 160, 3.5], [130, -420, 180, 3.5]]) b.curve([[x0, y0], [x0 + 6, y0 + len * .5], [x0 - 4, y0 + len]], { w, col: c, prof: len > 400 ? 'flat' : 'tip' });
  for (const [x0, y0, y1] of [[-40, -40, -300], [-8, -60, -420], [34, -30, -330], [-66, -180, -350], [58, -150, -300]]) b.curve([[x0, y0], [x0 + 8, (y0 + y1) / 2], [x0 - 4, y1]], { w: 2.6, prof: 'flat', col: 'rgba(243,234,214,0.35)' });
  b.fill(ellp(0, -150, 30, 56), { col: '#14100d', L: 10 }); b.arc(0, -150, 34, 2.6, 6.6, { w: 3, prof: 'flat', col: 'rgba(243,234,214,0.4)' }, 60);
  canopy(b, -280, -560, 250, 140, { n: 6 }); canopy(b, 290, -570, 250, 140, { n: 6 }); canopy(b, 0, -660, 270, 140, { n: 6 }); canopy(b, -130, -520, 150, 80, { n: 4, h: 3 }); canopy(b, 150, -525, 150, 80, { n: 4, h: 3 });
  const A = { hollow: b.pt(0, -150), limbR: b.pt(236, -452), limbL: b.pt(-230, -460) }; b.pop(); return A; }
function ellp(cx, cy, rx, ry, n = 16) { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; }
// iron chain along f(u) -> [x, y]; p reveals it link by link; k = link size
function chain(g, f, len, p = 1, k = 1, a = 1) { const n = Math.max(2, Math.round(len / (27 * k))), m = Math.floor(n * Math.min(1, p) + 0.001); if (m <= 0 || a <= 0) return; g.save(); g.lineCap = 'round'; g.globalAlpha *= a;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < m; i++) { const u = i / (n - 1 || 1), [x, y] = f(u), [x2, y2] = f(Math.min(1, u + 0.02)), [x1, y1] = f(Math.max(0, u - 0.02)), ang = Math.atan2(y2 - y1, x2 - x1); g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = pass ? GR.steel : GR.ink; g.lineWidth = (pass ? 3 : 8.5) * k;
    g.beginPath(); if (i % 2) { g.moveTo(-13 * k, 0); g.lineTo(13 * k, 0); g.lineWidth = (pass ? 4 : 10) * k; } else g.ellipse(0, 0, 19 * k, 10.5 * k, 0, 0, 6.283); g.stroke(); g.restore(); } g.restore(); }
const bez = (A, C, B) => u => [(1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * C[0] + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * C[1] + u * u * B[1]];
function mist(g, t, y, a = 1, col = '111,130,150') { for (let i = 0; i < 4; i++) { const x = ((t * (14 + i * 5) + i * 370) % 1700) - 300, yy = y + i * 46 + Math.sin(t * .4 + i) * 12, rg = g.createRadialGradient(x, yy, 10, x, yy, 300); rg.addColorStop(0, `rgba(${col},${0.2 * a})`); rg.addColorStop(1, `rgba(${col},0)`); g.save(); g.translate(0, yy); g.scale(1, .28); g.translate(0, -yy); g.fillStyle = rg; g.beginPath(); g.arc(x, yy, 300, 0, 6.283); g.fill(); g.restore(); } }
function wisp(g, x, y, s, t, a = 1) { if (a <= 0) return; g.save(); g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(141,134,168,${0.5 * a})`; g.lineWidth = (16 - i * 3) * s; g.beginPath(); for (let k = 0; k <= 12; k++) { const u = k / 12, xx = x + Math.sin(u * 5 + t * 2.2 + i * 1.7) * (26 + i * 12) * s * u, yy = y - u * (200 + i * 34) * s; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  const rg = g.createRadialGradient(x, y - 60 * s, 4, x, y - 60 * s, 150 * s); rg.addColorStop(0, `rgba(170,160,205,${0.55 * a})`); rg.addColorStop(1, 'rgba(170,160,205,0)'); g.fillStyle = rg; g.beginPath(); g.arc(x, y - 60 * s, 150 * s, 0, 6.283); g.fill(); g.restore(); }
function road(L, pts, t0, t1, w = 30) { L.ink(t0, t1, b => b.curve(pts, { w, prof: 'flat', amp: .8 })); L.ink(t0 + 0.12, t1 + 0.12, b => b.curve(pts, { w: w - 9, prof: 'flat', amp: .8, col: '#e9dfc8' }), { pen: false }); }

const S = NBX.scene({ seed: 415, wipeOut: true, wipeDur: 0.13 }); const B1 = D * 0.162, B2 = D * 0.443, B3 = D * 0.784;
S.cam([[0, 330, 1040, 1.02], [B2 - 0.3, 370, 1040, 1.05], [B2 + 1.0, 760, 1030, 1.0], [B3, 770, 1030, 1.03], [D, 780, 1020, 1.07]]); S.shake(0.45, 12, 0.5);
const far = S.layer(0.4), mid = S.layer(1), near = S.layer(1.3);
const storm = t => 1 - cl((t - B3 + 0.2) / 0.8), hero = t => NBX.eio(cl((t - B3) / 1.0));
far.wash({ r: [-500, 640, 2300, 500] }, '#55606c', 0.3, { t0: -1, dur: 0.6, blur: 40, m: { fn: t => ({ a: storm(t) }), t1: 0 } });
far.wash({ e: [860, 1050, 460, 380] }, NB.GOLD, 0.34, { t0: B3, dur: 1.2, blur: 34 });
far.ridge(1100, 120, 'rgba(90,110,125,0.26)', { seed: 18, freq: 240, t0: -1 });
const mA = { fn: t => ({ a: 1 - 0.75 * cl((t - B2 - 0.6) / 0.6) }), t1: 0, boil: false };
road(mid, [[-260, 800], [120, 850], [380, 950], [450, 1060], [380, 1170], [100, 1260], [-260, 1300]], -2.2, 0.1, 70);
mid.ink(-0.6, 0.5, b => { for (const [x, y] of [[250, 842], [350, 880], [420, 940], [395, 1215], [300, 1262], [190, 1290]]) { b.fill([[x - 9, y], [x + 9, y], [x + 9, y - 30], [x - 9, y - 30]], { col: '#e6dcc6', L: 6 }); b.rect(x - 9, y - 30, 18, 30, { w: 4 }); } b.line(456, 1010, 492, 990, { w: 7 }); b.line(470, 1100, 510, 1118, { w: 7 }); b.curve([[474, 1000], [520, 1100], [500, 1220], [540, 1340]], { w: 5 }); b.hatch(480, 1100, 90, 240, 9, { dx: 6, dy: 20, col: 'gray' });
  b.curve([[150, 900], [330, 990], [470, 1050]], { w: 5, col: 'gray', dash: [18, 12] }); b.curve([[130, 940], [310, 1030], [462, 1082]], { w: 5, col: 'gray', dash: [18, 12] }); }, mA);
mid.ink(-0.4, 0.4, b => NBX.ground(b, 560, 1500, 1338, { tufts: 5, stones: 2 }), { pen: false });
let T; mid.ink(-1.5, 0.4, b => { T = banyan(b, 900, 1338, 0.72); }, { pivot: [900, 1338], sway: 0.003, hz: 0.3, pen: false });
mid.ink(B3 + 0.2, B3 + 0.9, b => NBX.oilLamp(b, 690, 1340, 1.15), { ghost: 0 });
mid.live((g, t) => { const wa = cl((t - 0.5) / 0.2) * (1 - cl((t - B2) / 0.4)); for (let k = 0; k < 2; k++) { const u = ((t - 0.5) * 0.42 + k * 0.5) % 1, x = 470 + 60 * u, y = 1070 + 300 * u * u, r = 36 - 8 * k; g.save(); g.globalAlpha = wa * Math.min(1, u * 8, (1 - u) * 4); g.translate(x, y); g.rotate(t * 6 + k); g.strokeStyle = GR.ink; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, r, 0, 6.283); g.stroke(); g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.stroke(); } g.fillStyle = GR.ink; g.beginPath(); g.arc(0, 0, 7, 0, 6.283); g.fill(); g.restore(); }
  NBX.burst(g, 470, 1060, 80, cl((t - 0.45) / 0.4), { n: 9, w: 5 });
  const go = NBX.eio(cl((t - B2) / 1.1)), wx = NBX.mix(540, T.hollow[0], go), wy = NBX.mix(1330, T.hollow[1] + 40, go) - 60 * Math.sin(go * Math.PI), ws = NBX.mix(1.15, 0.45, go), bound = cl((t - B2 - 2.4) / 0.6);
  wisp(g, wx, wy, ws, t, cl((t - B1 + 0.2) / 0.6) * (1 - 0.75 * bound) * (1 - 0.6 * hero(t)));
  const cp = cl((t - B2 - 1.0) / 1.3), X = 900, Y = 1338; chain(g, bez([X - 64, Y - 168], [X, Y - 136], [X + 64, Y - 164]), 140, cl(cp * 3), 0.8); chain(g, bez([X - 62, Y - 200], [X + 2, Y - 168], [X + 64, Y - 196]), 140, cl(cp * 3 - 1), 0.8); chain(g, bez([X + 170, Y - 320], [X + 250 + Math.sin(t * 1.7) * 12, Y - 150], [X + 290, Y - 30]), 320, cl(cp * 3 - 2), 0.9);
  for (let i = 0; i < 3; i++) NBX.burst(g, X + (i - 1) * 50, Y - 180, 60, cl((t - B2 - 1.1 - i * 0.4) / 0.3), { n: 6, col: GR.steel, w: 4 });
  const h = hero(t); if (h > 0) { NBX.flame(g, 690 + 83, 1340 - 51, 1.1, t, { a: cl((t - B3 - 0.8) / 0.3) }); const f = bez([X - 70, Y - 250], [X, Y - 200], [X + 70, Y - 246]); for (let i = 0; i < 13; i++) { const a = cl(h * 13 - i); if (a <= 0) break; const [x, y] = f(i / 12); g.globalAlpha = a; g.fillStyle = i % 2 ? '#d9a23a' : '#c2412d'; g.beginPath(); g.arc(x, y, 9, 0, 6.283); g.fill(); g.strokeStyle = GR.ink; g.lineWidth = 2; g.stroke(); } g.globalAlpha = 1; motes(g, t, 700, 1100, 800, 1300, 10, h); leaves(g, t, { n: 6, y0: 780, h: 520, x0: 560, w: 600, a: 0.85 * h }); }
  mist(g, t, 1200, storm(t));
  NBX.tag(g, 'അപകടങ്ങൾ', 250, 760, cl((t - 0.5) / 0.3) * (1 - cl((t - B2) / 0.3)), { size: 54, lineCol: 'accent', free: true }); });
near.live((g, t) => NBX.rain(g, t, { a: 0.75 * storm(t), n: 60 }));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'പേടിച്ചു', 700, 800, cl((t - B1 - 0.3) / 0.3) * (1 - cl((t - B2) / 0.3)), { size: 54 });
  NBX.stamp(g, 'ചങ്ങലയിട്ടു', 320, 715, t, B2 + 2.2, { size: 62, rot: -0.05 });
  const w = NBX.write(g, 'വീരനാണ്', 360, 1150, cl((t - B3 - 0.5) / 0.6), { size: 84, font: 'Baloo, Noto', weight: 800, col: 'accent' }); NBX.underline(g, 360 - w / 2, 1180, w, cl((t - B3 - 1.0) / 0.4));
  NBX.ticks(g, 4, 6, t);
}); };

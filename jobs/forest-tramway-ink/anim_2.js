// The route in one picture: a timber trestle over a river, then a steep incline where the wagon is hauled up on a rope by a winding drum.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const INK = '#2b2420', WOOD = '#6a4c2e', SAGE = '#5d7f55', TAU = Math.PI * 2;
function fern(b, x, y, s, flip = 1) { b.push(x, y, s, 0, flip); for (const [ex, ey] of [[-70, -56], [-30, -96], [22, -102], [66, -70], [92, -28]]) { b.curve([[0, 0], [ex * .45, ey * .8], [ex, ey]], { w: 3.6, col: '#3f6a45', prof: 'root', amp: .5 }); const L = Math.hypot(ex, ey), nx = -ey / L, ny = ex / L;
  for (let k = 1; k <= 5; k++) { const u = k / 6, px = ex * u * (.8 + .2 * u), py = ey * u * (1.25 - .25 * u), l = 17 * (1.1 - u * .7); b.line(px, py, px + nx * l + ex / L * 6, py + ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); b.line(px, py, px - nx * l + ex / L * 6, py - ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); } } b.pop(); }
function canopy(b, x, y, r, col = SAGE) { b.disc(x, y, r, { col, a: .9, L: 14 }, r * .78); b.disc(x - r * .6, y + r * .25, r * .62, { col, a: .9, L: 8 }, r * .5); b.disc(x + r * .62, y + r * .2, r * .66, { col, a: .9, L: 8 }, r * .52);
  b.arc(x - r * .2, y - r * .1, r * .7, Math.PI * 1.05, Math.PI * 1.75, { w: 3, col: '#2f4a34', prof: 'flat' }, r * .55); b.arc(x + r * .5, y + r * .2, r * .5, Math.PI * 1.2, Math.PI * 1.9, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .4); b.arc(x - r * .6, y + r * .3, r * .44, Math.PI * 1.1, Math.PI * 1.8, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .34); }
function trunk(b, x, y0, y1, w, lean = 0) { b.curve([[x, y0], [x + lean * .4 + w * .08, (y0 + y1) / 2], [x + lean, y1]], { w, prof: 'root', col: '#3a2e22', amp: 1 }); b.curve([[x - w * .18, y0 - 20], [x + lean * .4 - w * .1, (y0 + y1) / 2], [x + lean - w * .1, y1 + 30]], { w: Math.max(2, w * .07), prof: 'flat', col: 'pale', amp: 1 }); }
function leaves(g, t, x0, x1, y0, y1, n, a = 1) { for (let i = 0; i < n; i++) { const u = ((t * (0.16 + (i % 3) * 0.03) + i * 0.377) % 1), x = x0 + ((i * 0.618) % 1) * (x1 - x0) + Math.sin(u * 8 + i) * 36, y = y0 + u * (y1 - y0); g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.globalAlpha = a * Math.min(1, u * 6, (1 - u) * 5) * 0.8; g.fillStyle = i % 3 ? '#7d8f52' : '#a9773c'; g.beginPath(); g.ellipse(0, 0, 14, 6.5, 0, 0, TAU); g.fill(); g.restore(); } }
const B1 = D * 0.646, DY = 1230, TOP = [900, 930], FOOT = [560, DY], ANG = Math.atan2(TOP[1] - FOOT[1], TOP[0] - FOOT[0]);
const S = NBX.scene({ seed: 103 });
S.cam([[0, 510, 1075, 0.9], [B1, 540, 1075, 0.9], [D, 640, 1065, 0.9]]);
const far = S.layer(0.5), mid = S.layer(1);
far.ridge(1100, 120, 'rgba(70,100,80,0.26)', { seed: 14, t0: -1, freq: 260 });
mid.wash({ p: [[470, DY + 4], [560, DY + 4], [900, 934], [1400, 934], [1400, 1460], [470, 1460]] }, SAGE, 0.42, { t0: -0.5, dur: 0.7, blur: 14 });
mid.wash({ r: [100, 1372, 330, 90] }, NB.BLUE, 0.5, { t0: -0.4, dur: 0.8, blur: 12 }); mid.wash({ p: [[-300, DY + 4], [70, DY + 4], [110, 1460], [-300, 1460]] }, SAGE, 0.42, { t0: -0.5, dur: 0.7, blur: 14 });
mid.ink(-0.9, 0.3, b => { b.curve([[-300, DY + 2], [40, DY], [76, DY + 6], [100, 1370], [112, 1450]], { w: 7 }); b.curve([[430, 1450], [440, 1370], [466, DY + 6], [560, DY + 2]], { w: 7 }); b.poly([[556, DY + 2], [TOP[0], TOP[1] + 2], [1400, TOP[1] + 4]], { w: 7 });
  b.line(60, DY - 2, 480, DY - 2, { w: 9 }); b.line(60, DY + 16, 480, DY + 16, { w: 4 }); for (const x of [150, 270, 390]) { b.line(x - 26, DY + 16, x - 36, 1400, { w: 7, prof: 'flat', col: WOOD }); b.line(x + 26, DY + 16, x + 36, 1400, { w: 7, prof: 'flat', col: WOOD }); b.line(x - 27, DY + 30, x + 34, 1380, { w: 3.5, prof: 'flat', col: WOOD }); b.line(x + 27, DY + 30, x - 34, 1380, { w: 3.5, prof: 'flat', col: WOOD }); b.line(x - 32, DY + 90, x + 32, DY + 90, { w: 4, prof: 'flat', col: WOOD }); }
  for (let i = 0; i < 10; i++) b.line(80 + i * 42, DY - 2, 80 + i * 42, DY + 16, { w: 3, prof: 'flat', col: WOOD }); for (let i = 1; i < 9; i++) { const x = FOOT[0] + (TOP[0] - FOOT[0]) * i / 9, y = FOOT[1] + (TOP[1] - FOOT[1]) * i / 9; b.line(x + 4, y + 4, x + 12, y + 16, { w: 5, prof: 'flat', col: WOOD }); }
  b.hatch(620, 1180, 700, 240, 14, { dx: 14, dy: 5, col: 'gray' }); });
mid.ink(-0.2, 0.9, b => { const hx = 1010, hy = TOP[1]; b.box(hx - 70, hy - 110, 150, 110, { col: '#e6dcc4', L: 14 }); b.rect(hx - 70, hy - 110, 150, 110, { w: 5 }); const rf = [[hx - 90, hy - 106], [hx + 5, hy - 170], [hx + 100, hy - 106]]; b.fill(rf, { col: '#a8624a', L: 14 }); b.poly([...rf, rf[0]], { w: 5 });
  for (const [x, s] of [[1130, .55], [1230, .7]]) NBX.tree(b, x, TOP[1], s, { col: SAGE }); for (const [x, y, s, f] of [[700, 1300, 1, 1], [860, 1220, .9, -1], [1000, 1330, 1.1, 1]]) fern(b, x, y, s, f); for (const [x, s] of [[-160, .6], [-40, .5]]) NBX.tree(b, x, DY, s, { col: SAGE }); }, { pen: false });
const wpos = t => { const u1 = NBX.eio(cl(t / (B1 - 0.1))), u2 = NBX.eio(cl((t - B1) / (D - B1 - 0.2))); return u2 > 0 ? [FOOT[0] + (TOP[0] - 70 - FOOT[0]) * u2, FOOT[1] + (TOP[1] + 58 - FOOT[1]) * u2, ANG * cl(u2 * 6), u2] : [100 + (FOOT[0] - 100) * u1, DY, 0, 0]; };
mid.live((g, t) => {
  g.strokeStyle = 'rgba(40,60,80,0.55)'; g.lineCap = 'round'; for (let r = 0; r < 2; r++) { g.lineWidth = 4 - r; g.beginPath(); for (let x = 116; x <= 424; x += 12) { const y = 1392 + r * 30 + Math.sin(x / 30 + t * (2.4 - r * .5) + r * 2) * 5; x === 116 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  const [x, y, a, u2] = wpos(t), dr = [1010, TOP[1] - 50];
  const ra = cl((t - B1 + 0.5) / 0.4); if (ra > 0) { g.globalAlpha = ra; g.strokeStyle = WOOD; g.lineWidth = 4; g.beginPath(); g.moveTo(x + Math.cos(a) * 80, y - 28 + Math.sin(a) * 80); g.lineTo(TOP[0] + 10, TOP[1] - 16); g.lineTo(dr[0], dr[1]); g.stroke(); g.globalAlpha = 1; }
  g.save(); g.translate(dr[0], dr[1]); g.rotate(u2 * 14); g.fillStyle = '#f6efdc'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fill(); g.stroke(); g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-34 * Math.cos(i * 1.05), -34 * Math.sin(i * 1.05)); g.lineTo(34 * Math.cos(i * 1.05), 34 * Math.sin(i * 1.05)); g.stroke(); } g.restore();
  g.save(); g.translate(x, y); g.rotate(a); NBX.now(g, b => NBX.logWagon(b, 0, -2, 0.7, { cols: ['#b98a48', '#7a4038', '#b98a48'] }), 4); g.restore();
  NBX.tag(g, 'പറമ്പിക്കുളം', 820, 690, cl((t - 0.6) / 0.3), { to: [1000, 760], size: 50, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '80 കിലോമീറ്റർ', 430, 770, cl((t - 0.9) / 1.0), { size: 64, font: 'Baloo, Noto' });
  NBX.ticks(g, 2, 6, t);
}); };

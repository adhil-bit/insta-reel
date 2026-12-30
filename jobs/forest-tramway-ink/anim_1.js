// 1907, Chalakudy: the line is laid sleeper by sleeper towards the forest; then the little engine steams out past the station board.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const INK = '#2b2420', WOOD = '#6a4c2e', SAGE = '#5d7f55', TAU = Math.PI * 2;
function fern(b, x, y, s, flip = 1) { b.push(x, y, s, 0, flip); for (const [ex, ey] of [[-70, -56], [-30, -96], [22, -102], [66, -70], [92, -28]]) { b.curve([[0, 0], [ex * .45, ey * .8], [ex, ey]], { w: 3.6, col: '#3f6a45', prof: 'root', amp: .5 }); const L = Math.hypot(ex, ey), nx = -ey / L, ny = ex / L;
  for (let k = 1; k <= 5; k++) { const u = k / 6, px = ex * u * (.8 + .2 * u), py = ey * u * (1.25 - .25 * u), l = 17 * (1.1 - u * .7); b.line(px, py, px + nx * l + ex / L * 6, py + ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); b.line(px, py, px - nx * l + ex / L * 6, py - ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); } } b.pop(); }
function canopy(b, x, y, r, col = SAGE) { b.disc(x, y, r, { col, a: .9, L: 14 }, r * .78); b.disc(x - r * .6, y + r * .25, r * .62, { col, a: .9, L: 8 }, r * .5); b.disc(x + r * .62, y + r * .2, r * .66, { col, a: .9, L: 8 }, r * .52);
  b.arc(x - r * .2, y - r * .1, r * .7, Math.PI * 1.05, Math.PI * 1.75, { w: 3, col: '#2f4a34', prof: 'flat' }, r * .55); b.arc(x + r * .5, y + r * .2, r * .5, Math.PI * 1.2, Math.PI * 1.9, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .4); b.arc(x - r * .6, y + r * .3, r * .44, Math.PI * 1.1, Math.PI * 1.8, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .34); }
function trunk(b, x, y0, y1, w, lean = 0) { b.curve([[x, y0], [x + lean * .4 + w * .08, (y0 + y1) / 2], [x + lean, y1]], { w, prof: 'root', col: '#3a2e22', amp: 1 }); b.curve([[x - w * .18, y0 - 20], [x + lean * .4 - w * .1, (y0 + y1) / 2], [x + lean - w * .1, y1 + 30]], { w: Math.max(2, w * .07), prof: 'flat', col: 'pale', amp: 1 }); }
function leaves(g, t, x0, x1, y0, y1, n, a = 1) { for (let i = 0; i < n; i++) { const u = ((t * (0.16 + (i % 3) * 0.03) + i * 0.377) % 1), x = x0 + ((i * 0.618) % 1) * (x1 - x0) + Math.sin(u * 8 + i) * 36, y = y0 + u * (y1 - y0); g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.globalAlpha = a * Math.min(1, u * 6, (1 - u) * 5) * 0.8; g.fillStyle = i % 3 ? '#7d8f52' : '#a9773c'; g.beginPath(); g.ellipse(0, 0, 14, 6.5, 0, 0, TAU); g.fill(); g.restore(); } }
const B1 = D * 0.12, B2 = D * 0.301, GY = 1310;
const S = NBX.scene({ seed: 102 });
S.cam([[0, 520, 1040, 0.98], [B2, 540, 1050, 1.0], [D, 550, 1055, 1.03]]);
const sky = S.layer(0.15), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [760, 860, 90, 90] }, NB.GOLD, 0.45, { t0: 0, dur: 0.8 });
far.ridge(1140, 110, 'rgba(70,100,80,0.3)', { seed: 11, t0: -1, freq: 250 });
far.wash({ e: [1000, 1120, 260, 200] }, SAGE, 0.42, { t0: -0.3, dur: 1 });
far.ink(0.3, 1.4, b => { for (const [x, s] of [[900, .7], [1010, .85], [1120, .75], [1230, .9]]) NBX.tree(b, x, GY - 20, s, { col: SAGE, h: 250 }); }, { pen: false });
mid.wash({ r: [-300, GY + 10, 1800, 130] }, '#c9a25e', 0.34, { t0: -0.5, dur: 0.8, blur: 18 });
mid.ink(-0.5, 0.3, b => NBX.ground(b, -300, 1500, GY + 34, { tufts: 5, stones: 4 }), { pen: false });
mid.ink(-0.6, 0.35, b => { b.box(96, GY - 30, 330, 30, { col: '#d8ccb0', L: 20 }); b.rect(96, GY - 30, 330, 30, { w: 5 }); for (const x of [130, 392]) b.line(x, GY - 30, x, GY - 260, { w: 9, prof: 'flat', col: WOOD }); const rf = [[84, GY - 252], [150, GY - 318], [372, GY - 318], [438, GY - 252]]; b.fill(rf, { col: '#a8624a', L: 20 }); b.poly([...rf, rf[0]], { w: 5.5 }); for (let i = 0; i < 7; i++) b.line(120 + i * 44, GY - 256, 160 + i * 34, GY - 314, { w: 2, prof: 'flat', col: 'gray', amp: .4 });
  b.line(180, GY - 250, 180, GY - 226, { w: 3, prof: 'flat' }); b.line(342, GY - 250, 342, GY - 226, { w: 3, prof: 'flat' }); b.box(150, GY - 226, 222, 70, { col: '#f6efdc', L: 14 }); b.rect(150, GY - 226, 222, 70, { w: 5 }); b.text('ചാലക്കുടി', 261, GY - 176, { size: 40, font: 'Baloo, Noto', weight: '800', L: 60 });
  b.box(170, GY - 78, 180, 12, { col: WOOD, L: 8 }); b.line(184, GY - 66, 184, GY - 30, { w: 6, prof: 'flat', col: WOOD }); b.line(336, GY - 66, 336, GY - 30, { w: 6, prof: 'flat', col: WOOD }); }, { pen: false });
const lay = t => NBX.eio(cl((t - B1 - 0.2) / (D * 0.5)));
let L; mid.ink(-3, -2, b => { L = NBX.loco(b, 0, GY, 1.0, { col: '#5f7f6a' }); }, { pivot: [0, GY], t1: 0, ghost: 0, pen: false, boil: false, fn: t => ({ dx: -260 + 780 * NBX.eout(cl((t - B2 - 0.9) / (D - B2 - 1.0))), dy: Math.sin(t * 24) * 1.2 }) });
mid.live((g, t) => { const e = lay(t), xe = -260 + e * 1560; g.fillStyle = WOOD; g.strokeStyle = INK; g.lineWidth = 2.5; for (let x = -240; x <= xe; x += 46) { const a = cl((xe - x) / 60); g.globalAlpha = a; g.beginPath(); g.rect(x - 8, GY + 2 - (1 - a) * 30, 16, 22); g.fill(); g.stroke(); } g.globalAlpha = 1; g.lineCap = 'round';
  g.lineWidth = 8; g.beginPath(); g.moveTo(-260, GY); g.lineTo(Math.max(-260, xe - 40), GY); g.stroke(); g.strokeStyle = 'rgba(40,36,32,0.42)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-260, GY + 24); g.lineTo(Math.max(-260, xe - 70), GY + 24); g.stroke();
  if (e > 0 && e < 1) NBX.burst(g, xe - 30, GY, 44, (t * 3) % 1, { n: 6, col: '#d9a23a', w: 4 }); }, null);
mid.live((g, t) => { const dx = -260 + 780 * NBX.eout(cl((t - B2 - 0.9) / (D - B2 - 1.0))); if (t > B2 + 0.8) NBX.steam(g, L.stack[0] + dx, L.stack[1] - 4, 1.3, t, { n: 4 }); NBX.arrow(g, [[640, 1180], [760, 1150], [880, 1190]], cl((t - B2 - 0.2) / 0.6) * (1 - cl((t - D + 1.4) / 0.4)), { w: 8, head: 30 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1907', 560, 800, cl((t - 0.05) / 0.8), { size: 150, font: 'Baloo, Inter' });
  NBX.tag(g, 'കൊച്ചി രാജ്യം', 700, 900, cl((t - B2 - 0.1) / 0.3), { size: 50 });
  NBX.ticks(g, 1, 6, t);
}); };

// Closing: an old framed picture of the little engine on a veranda wall, an empty easy chair and a lantern beneath it. Who told you about it?
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const INK = '#2b2420', WOOD = '#6a4c2e', SAGE = '#5d7f55', TAU = Math.PI * 2;
function fern(b, x, y, s, flip = 1) { b.push(x, y, s, 0, flip); for (const [ex, ey] of [[-70, -56], [-30, -96], [22, -102], [66, -70], [92, -28]]) { b.curve([[0, 0], [ex * .45, ey * .8], [ex, ey]], { w: 3.6, col: '#3f6a45', prof: 'root', amp: .5 }); const L = Math.hypot(ex, ey), nx = -ey / L, ny = ex / L;
  for (let k = 1; k <= 5; k++) { const u = k / 6, px = ex * u * (.8 + .2 * u), py = ey * u * (1.25 - .25 * u), l = 17 * (1.1 - u * .7); b.line(px, py, px + nx * l + ex / L * 6, py + ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); b.line(px, py, px - nx * l + ex / L * 6, py - ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); } } b.pop(); }
function canopy(b, x, y, r, col = SAGE) { b.disc(x, y, r, { col, a: .9, L: 14 }, r * .78); b.disc(x - r * .6, y + r * .25, r * .62, { col, a: .9, L: 8 }, r * .5); b.disc(x + r * .62, y + r * .2, r * .66, { col, a: .9, L: 8 }, r * .52);
  b.arc(x - r * .2, y - r * .1, r * .7, Math.PI * 1.05, Math.PI * 1.75, { w: 3, col: '#2f4a34', prof: 'flat' }, r * .55); b.arc(x + r * .5, y + r * .2, r * .5, Math.PI * 1.2, Math.PI * 1.9, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .4); b.arc(x - r * .6, y + r * .3, r * .44, Math.PI * 1.1, Math.PI * 1.8, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .34); }
function trunk(b, x, y0, y1, w, lean = 0) { b.curve([[x, y0], [x + lean * .4 + w * .08, (y0 + y1) / 2], [x + lean, y1]], { w, prof: 'root', col: '#3a2e22', amp: 1 }); b.curve([[x - w * .18, y0 - 20], [x + lean * .4 - w * .1, (y0 + y1) / 2], [x + lean - w * .1, y1 + 30]], { w: Math.max(2, w * .07), prof: 'flat', col: 'pale', amp: 1 }); }
function leaves(g, t, x0, x1, y0, y1, n, a = 1) { for (let i = 0; i < n; i++) { const u = ((t * (0.16 + (i % 3) * 0.03) + i * 0.377) % 1), x = x0 + ((i * 0.618) % 1) * (x1 - x0) + Math.sin(u * 8 + i) * 36, y = y0 + u * (y1 - y0); g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.globalAlpha = a * Math.min(1, u * 6, (1 - u) * 5) * 0.8; g.fillStyle = i % 3 ? '#7d8f52' : '#a9773c'; g.beginPath(); g.ellipse(0, 0, 14, 6.5, 0, 0, TAU); g.fill(); g.restore(); } }
const B1 = D * 0.772, FY = 1410;
const S = NBX.scene({ seed: 106, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1010, 1.08], [D, 540, 1050, 1.0]]);
const back = S.layer(0.7), mid = S.layer(1);
back.wash({ e: [540, 1010, 500, 330] }, '#c9a25e', 0.22, { t0: -0.5, dur: 0.8 });
mid.ink(-0.5, 0.2, b => { b.line(-300, FY, 1400, FY, { w: 7 }); b.line(-300, FY + 26, 1400, FY + 26, { w: 3, col: 'gray' }); for (let i = 0; i < 8; i++) b.line(-100 + i * 190, FY, -130 + i * 190, FY + 26, { w: 2.4, prof: 'flat', col: 'gray' }); }, { pen: false });
const sw = { pivot: [560, 800], sway: 0.012, hz: 0.3, t1: 0 };
mid.ink(-0.5, 0.3, b => { b.line(560, 800, 380, 876, { w: 3, prof: 'flat' }); b.line(560, 800, 740, 876, { w: 3, prof: 'flat' }); b.disc(560, 800, 9, { L: 3 }); b.box(300, 870, 520, 350, { col: WOOD, L: 30 }); b.rect(300, 870, 520, 350, { w: 7 }); b.box(330, 900, 460, 290, { col: '#efe4c8', L: 30 }); b.rect(330, 900, 460, 290, { w: 4 }); }, sw);
mid.ink(0.4, 1.9, b => { NBX.railTrack(b, 346, 776, 1140); NBX.loco(b, 480, 1140, 0.72, { col: '#8a7a5a' }); NBX.logWagon(b, 690, 1140, 0.52, { cols: ['#b98a48', '#7a4038', '#b98a48'] }); b.curve([[548, 1000], [570, 960], [556, 930], [590, 912]], { w: 3.5, col: 'gray' }); }, sw);
mid.ink(-0.3, 0.6, b => { b.push(310, FY, 1.25); b.line(-110, 0, 60, -190, { w: 10, prof: 'flat', col: WOOD }); b.line(110, 0, -70, -150, { w: 10, prof: 'flat', col: WOOD }); b.curve([[60, -190], [-10, -110], [-78, -148]], { w: 6, col: '#b8a888' }); b.fill([[62, -192], [-8, -108], [-80, -150], [-70, -160], [-8, -122], [54, -200]], { col: '#e6dcc4', L: 10 }); b.line(-120, -112, 96, -124, { w: 9, col: WOOD }); b.line(-112, -112, -112, -4, { w: 6, prof: 'flat', col: WOOD }); b.pop(); });
let LN; mid.ink(0, 0.8, b => { LN = NBX.lantern(b, 850, FY, 0.9); });
mid.live((g, t) => { NBX.flame(g, LN.flame[0], LN.flame[1], 0.8, t, { a: cl((t - 0.9) / 0.4) }); NBX.pulse(g, LN.flame[0], LN.flame[1], 110, t, { col: '#d9a23a', a: cl((t - 0.9) / 0.4) * 0.5, speed: 0.4, w: 5 });
  NBX.bubbles(g, [{ x: 500, y: 1245, w: 200, h: 80, t0: B1 - 1.2, typing: true }, { x: 590, y: 1335, w: 170, h: 70, t0: B1, typing: true, side: 'r' }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'കേട്ടിട്ടുണ്ടോ?', 540, 730, cl((t - 0.3) / 0.7), { size: 100, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 764, w, cl((t - 1.0) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };

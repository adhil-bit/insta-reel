// From above: the track runs diagonally across the paper. 1963: the rails are pulled away, most sleepers go, and the forest creeps back over what is left.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const INK = '#2b2420', WOOD = '#6a4c2e', SAGE = '#5d7f55', TAU = Math.PI * 2;
function fern(b, x, y, s, flip = 1) { b.push(x, y, s, 0, flip); for (const [ex, ey] of [[-70, -56], [-30, -96], [22, -102], [66, -70], [92, -28]]) { b.curve([[0, 0], [ex * .45, ey * .8], [ex, ey]], { w: 3.6, col: '#3f6a45', prof: 'root', amp: .5 }); const L = Math.hypot(ex, ey), nx = -ey / L, ny = ex / L;
  for (let k = 1; k <= 5; k++) { const u = k / 6, px = ex * u * (.8 + .2 * u), py = ey * u * (1.25 - .25 * u), l = 17 * (1.1 - u * .7); b.line(px, py, px + nx * l + ex / L * 6, py + ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); b.line(px, py, px - nx * l + ex / L * 6, py - ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); } } b.pop(); }
function canopy(b, x, y, r, col = SAGE) { b.disc(x, y, r, { col, a: .9, L: 14 }, r * .78); b.disc(x - r * .6, y + r * .25, r * .62, { col, a: .9, L: 8 }, r * .5); b.disc(x + r * .62, y + r * .2, r * .66, { col, a: .9, L: 8 }, r * .52);
  b.arc(x - r * .2, y - r * .1, r * .7, Math.PI * 1.05, Math.PI * 1.75, { w: 3, col: '#2f4a34', prof: 'flat' }, r * .55); b.arc(x + r * .5, y + r * .2, r * .5, Math.PI * 1.2, Math.PI * 1.9, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .4); b.arc(x - r * .6, y + r * .3, r * .44, Math.PI * 1.1, Math.PI * 1.8, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .34); }
function trunk(b, x, y0, y1, w, lean = 0) { b.curve([[x, y0], [x + lean * .4 + w * .08, (y0 + y1) / 2], [x + lean, y1]], { w, prof: 'root', col: '#3a2e22', amp: 1 }); b.curve([[x - w * .18, y0 - 20], [x + lean * .4 - w * .1, (y0 + y1) / 2], [x + lean - w * .1, y1 + 30]], { w: Math.max(2, w * .07), prof: 'flat', col: 'pale', amp: 1 }); }
function leaves(g, t, x0, x1, y0, y1, n, a = 1) { for (let i = 0; i < n; i++) { const u = ((t * (0.16 + (i % 3) * 0.03) + i * 0.377) % 1), x = x0 + ((i * 0.618) % 1) * (x1 - x0) + Math.sin(u * 8 + i) * 36, y = y0 + u * (y1 - y0); g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.globalAlpha = a * Math.min(1, u * 6, (1 - u) * 5) * 0.8; g.fillStyle = i % 3 ? '#7d8f52' : '#a9773c'; g.beginPath(); g.ellipse(0, 0, 14, 6.5, 0, 0, TAU); g.fill(); g.restore(); } }
const B1 = D * 0.28, B2 = D * 0.5, CX = 540, CY = 1110, ROT = -0.38;
const S = NBX.scene({ seed: 105, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1040, 1.0], [D, 540, 1050, 1.06]]);
const mid = S.layer(1);
mid.wash({ e: [540, 1100, 560, 330] }, '#c9a25e', 0.3, { t0: -0.5, dur: 0.6, blur: 26 });
mid.wash({ e: [140, 1340, 300, 200] }, SAGE, 0.5, { t0: B2 - 0.2, dur: 1.2 }); mid.wash({ e: [930, 900, 300, 190] }, SAGE, 0.5, { t0: B2, dur: 1.2 }); mid.wash({ e: [540, 1110, 520, 300] }, SAGE, 0.3, { t0: B2 + 0.4, dur: 1.4 });
const keep = i => i === 6 || i === 7 || i === 9;
for (const kp of [false, true]) mid.ink(-0.8, 0.2, b => { b.push(CX, CY, 1, ROT); for (let i = 0; i < 16; i++) { if (keep(i) !== kp) continue; const x = -690 + i * 92; b.box(x - 15, -112, 30, 224, { col: kp ? '#5a4630' : WOOD, L: 6 }); b.rect(x - 15, -112, 30, 224, { w: 3.5 }); b.line(x - 5, -90, x - 3, 80, { w: 2, prof: 'flat', col: 'pale', amp: .6 }); } b.pop(); }, { pen: false, t1: 0, fn: t => ({ a: kp ? 1 : 1 - cl((t - B1 - 0.5) / 0.7) }) });
mid.live((g, t) => { const u = NBX.eio(cl((t - B1) / 0.9)); g.save(); g.translate(CX, CY); g.rotate(ROT); g.lineCap = 'round'; for (const s of [-1, 1]) { const dx = s * u * 900; g.globalAlpha = 1 - cl((u - 0.6) / 0.4); g.strokeStyle = INK; g.lineWidth = 13; g.beginPath(); g.moveTo(-760 + dx, s * 66); g.lineTo(760 + dx, s * 66); g.stroke(); g.strokeStyle = '#b8b2a4'; g.lineWidth = 4; g.beginPath(); g.moveTo(-760 + dx, s * 66 - 2); g.lineTo(760 + dx, s * 66 - 2); g.stroke(); } g.restore(); });
[[110, 1400, 1.5, 1, 0], [260, 1440, 1.2, -1, 1], [60, 1220, 1.1, 1, 2], [960, 860, 1.4, -1, 0.5], [820, 800, 1.1, 1, 1.5], [1010, 1010, 1.1, -1, 2.5], [420, 1330, 0.9, 1, 3], [700, 900, 0.9, -1, 1]].forEach(([x, y, s, f, ph], i) => mid.ink(B2 + i * 0.1, B2 + 0.8 + i * 0.1, b => fern(b, x, y, s, f), { pivot: [x, y], sway: 0.03, hz: 0.4, phase: ph, ghost: 0, pen: i === 0 }));
mid.ink(B2 + 0.3, B2 + 1.3, b => { b.curve([[250, 1300], [380, 1230], [470, 1250], [560, 1150], [650, 1160], [760, 1040]], { w: 5.5, col: '#3f6a45' }); for (const [x, y, r] of [[330, 1256, .5], [430, 1240, -.6], [520, 1196, .5], [610, 1150, -.5], [710, 1090, .5]]) { b.push(x, y, 1, r); b.disc(0, -13, 9, { col: '#5d8a50', L: 3 }, 15); b.pop(); } }, { ghost: 0, pen: false });
mid.live((g, t) => { NBX.ring(g, 600, 1085, 200, 150, cl((t - B2 - 0.9) / 0.5), { w: 8 }); leaves(g, t, 150, 950, 700, 1420, 6, cl((t - B2) / 0.4)); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1963', 300, 790, cl((t - 0.05) / 0.6), { size: 140, font: 'Baloo, Inter' });
  NBX.stamp(g, 'പാത അടച്ചു', 730, 765, t, 0.55, { size: 50, rot: 0.06 });
  NBX.tag(g, 'അടയാളങ്ങൾ', 700, 1360, cl((t - B2 - 1.1) / 0.3), { size: 56, lineCol: 'accent' });
  NBX.ticks(g, 4, 6, t);
}); };

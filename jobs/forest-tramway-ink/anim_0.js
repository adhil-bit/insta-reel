// HOOK · looking down a forest line: two rails run to a vanishing point and the trees close over them. Creepers already cross the track. Cover complete at t = 0.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const INK = '#2b2420', WOOD = '#6a4c2e', SAGE = '#5d7f55', TAU = Math.PI * 2;
function fern(b, x, y, s, flip = 1) { b.push(x, y, s, 0, flip); for (const [ex, ey] of [[-70, -56], [-30, -96], [22, -102], [66, -70], [92, -28]]) { b.curve([[0, 0], [ex * .45, ey * .8], [ex, ey]], { w: 3.6, col: '#3f6a45', prof: 'root', amp: .5 }); const L = Math.hypot(ex, ey), nx = -ey / L, ny = ex / L;
  for (let k = 1; k <= 5; k++) { const u = k / 6, px = ex * u * (.8 + .2 * u), py = ey * u * (1.25 - .25 * u), l = 17 * (1.1 - u * .7); b.line(px, py, px + nx * l + ex / L * 6, py + ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); b.line(px, py, px - nx * l + ex / L * 6, py - ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); } } b.pop(); }
function canopy(b, x, y, r, col = SAGE) { b.disc(x, y, r, { col, a: .9, L: 14 }, r * .78); b.disc(x - r * .6, y + r * .25, r * .62, { col, a: .9, L: 8 }, r * .5); b.disc(x + r * .62, y + r * .2, r * .66, { col, a: .9, L: 8 }, r * .52);
  b.arc(x - r * .2, y - r * .1, r * .7, Math.PI * 1.05, Math.PI * 1.75, { w: 3, col: '#2f4a34', prof: 'flat' }, r * .55); b.arc(x + r * .5, y + r * .2, r * .5, Math.PI * 1.2, Math.PI * 1.9, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .4); b.arc(x - r * .6, y + r * .3, r * .44, Math.PI * 1.1, Math.PI * 1.8, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .34); }
function trunk(b, x, y0, y1, w, lean = 0) { b.curve([[x, y0], [x + lean * .4 + w * .08, (y0 + y1) / 2], [x + lean, y1]], { w, prof: 'root', col: '#3a2e22', amp: 1 }); b.curve([[x - w * .18, y0 - 20], [x + lean * .4 - w * .1, (y0 + y1) / 2], [x + lean - w * .1, y1 + 30]], { w: Math.max(2, w * .07), prof: 'flat', col: 'pale', amp: 1 }); }
function leaves(g, t, x0, x1, y0, y1, n, a = 1) { for (let i = 0; i < n; i++) { const u = ((t * (0.16 + (i % 3) * 0.03) + i * 0.377) % 1), x = x0 + ((i * 0.618) % 1) * (x1 - x0) + Math.sin(u * 8 + i) * 36, y = y0 + u * (y1 - y0); g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.globalAlpha = a * Math.min(1, u * 6, (1 - u) * 5) * 0.8; g.fillStyle = i % 3 ? '#7d8f52' : '#a9773c'; g.beginPath(); g.ellipse(0, 0, 14, 6.5, 0, 0, TAU); g.fill(); g.restore(); } }
const B1 = D * 0.327, B2 = D * 0.614, VY = 970, BY = 1425;
const rx = (side, y) => 540 + side * (18 + (y - VY) / (BY - VY) * 235);
const S = NBX.scene({ seed: 101 });
S.cam([[0, 540, 1035, 0.94], [D, 540, 1030, 0.98]]);
const far = S.layer(0.6), mid = S.layer(1), near = S.layer(1.5);
far.wash({ e: [540, 940, 430, 220] }, SAGE, 0.5, { t0: -1, dur: 0.5, blur: 30 }); far.wash({ e: [540, 950, 150, 120] }, '#27382c', 0.6, { t0: -1, dur: 0.5, blur: 22 });
far.ink(-2, -0.05, b => { for (const [x, y0, w] of [[410, 1010, 16], [668, 1006, 15], [352, 1060, 22], [726, 1064, 24], [470, 980, 10], [612, 978, 10]]) trunk(b, x, y0, 840, w); for (const [x, y, r] of [[380, 850, 72], [700, 846, 76], [540, 826, 62], [460, 890, 46], [630, 886, 48]]) canopy(b, x, y, r, '#4d6d4a'); }, { pen: false });
mid.wash({ p: [[rx(-1, BY) - 90, BY], [rx(-1, VY) - 6, VY], [rx(1, VY) + 6, VY], [rx(1, BY) + 90, BY]] }, '#c9a25e', 0.4, { t0: -1, dur: 0.5, blur: 12 });
mid.wash({ e: [150, 1250, 220, 260] }, SAGE, 0.42, { t0: -1, dur: 0.5 }); mid.wash({ e: [940, 1250, 220, 260] }, SAGE, 0.42, { t0: -1, dur: 0.5 });
mid.ink(-2, -0.05, b => { for (const u of [1, .84, .69, .56, .44, .34, .25, .17, .11, .06]) { const y = VY + (BY - VY) * u, h = 30 * u + 3, xl = rx(-1, y) - 46 * u - 4, xr = rx(1, y) + 46 * u + 4; b.fill([[xl, y - h], [xr, y - h], [xr + 4 * u, y], [xl - 4 * u, y]], { col: WOOD, L: 6 }); b.line(xl, y - h, xr, y - h, { w: 2 + 2.5 * u, prof: 'flat' }); }
  for (const s of [-1, 1]) { b.poly([[rx(s, BY), BY], [rx(s, VY), VY]], { w: 11, prof: 'swell' === 'x' ? 'flat' : 'tip', amp: .6 }); b.poly([[rx(s, BY) + s * 12, BY], [rx(s, VY + 60) + s * 3, VY + 60]], { w: 3, prof: 'tip', col: '#8a5a3a', amp: .5 }); } }, { pen: false });
mid.ink(-2, -0.05, b => { trunk(b, 232, 1300, 780, 44, -20); trunk(b, 852, 1290, 786, 46, 24); canopy(b, 190, 810, 104); canopy(b, 890, 814, 108); canopy(b, 310, 860, 62, '#6c8f5e'); canopy(b, 772, 866, 60, '#6c8f5e');
  b.curve([[250, 850], [300, 960], [286, 1060]], { w: 4, col: '#3f6a45', prof: 'tip' }); b.curve([[830, 860], [790, 950], [806, 1040]], { w: 4, col: '#3f6a45', prof: 'tip' }); }, { pen: false });
for (const [x, y, s, f, ph] of [[190, 1330, 1.5, 1, 0], [330, 1220, 1.0, -1, 1], [860, 1340, 1.6, -1, 2], [740, 1210, 0.95, 1, 3], [395, 1130, 0.6, 1, 1.5], [680, 1126, 0.6, -1, 2.5]]) mid.ink(-1.5, -0.05, b => fern(b, x, y, s, f), { pivot: [x, y], sway: 0.03, hz: 0.4, phase: ph, pen: false, boil: false });
mid.ink(-1.5, -0.05, b => { b.curve([[250, 1330], [380, 1290], [470, 1318], [560, 1286], [660, 1300]], { w: 6, col: '#3f6a45' }); for (const [x, y, r] of [[330, 1296, .5], [430, 1306, -.6], [520, 1296, .4], [610, 1290, -.5]]) { b.push(x, y, 1, r); b.disc(0, -14, 9, { col: '#5d8a50', L: 3 }, 16); b.pop(); } }, { pen: false });
mid.ink(B1 - 0.2, B1 + 1.2, b => { b.curve([[830, 1210], [720, 1180], [640, 1200], [540, 1172], [440, 1190], [380, 1170]], { w: 5.5, col: '#3f6a45' }); for (const [x, y, r] of [[760, 1186, .5], [670, 1192, -.5], [590, 1182, .5], [490, 1180, -.5], [410, 1176, .4]]) { b.push(x, y, 1, r); b.disc(0, -12, 8, { col: '#5d8a50', L: 3 }, 14); b.pop(); } }, { ghost: 0 });
mid.live((g, t) => { leaves(g, t, 200, 880, 760, 1400, 7); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ട്രെയിനില്ല', 540, 1120, t, B1 + 0.55, { size: 84, rot: -0.06 });
  NBX.tag(g, 'എന്തിനായിരുന്നു?', 540, 730, cl((t - B2 - 0.2) / 0.3), { size: 58, lineCol: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };

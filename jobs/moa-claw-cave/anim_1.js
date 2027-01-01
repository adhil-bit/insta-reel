// CUTAWAY · A mountain sliced open: a passage winds in from the slope to a dry chamber where the foot lies. A lamp walks in; the camera dives into the chamber; "recently?".
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.351, SK = '#b98f5c', SK2 = '#7d5c38', HORN = '#2a221c', BONE = '#eadfc6', ROCK = '#98a3ab', PAPER = '#f1e8d4';
function limb(pts, ws, k = 1) { const L = [], Rr = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], e = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1, nx = -(e[1] - a[1]) / d, ny = (e[0] - a[0]) / d, w = ws[i] * k; L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]); } return L.concat(Rr.reverse()); }
function foot(b, x, y, s = 1, rot = 0) {      // (x, y) = the pad where the three toes meet; the leg runs up to the left
  b.push(x, y, s, rot);
  const shaft = [[-330, -330], [-225, -215], [-110, -105], [10, 4]], sw = [52, 46, 52, 84];
  const toes = [[-0.36, 300], [0.16, 360], [0.74, 280]].map(([a, len]) => { const fr = [0, .2, .4, .6, .8, 1], p = fr.map(f => [30 + Math.cos(a + f * 0.16) * len * f, Math.sin(a + f * 0.16) * len * f]); return { a: a + 0.16, p, w: [50, 37, 43, 31, 36, 23] }; });
  // skin
  b.fill(limb(shaft, sw), { col: SK, smooth: true, L: 60 });
  toes.forEach(T => b.fill(limb(T.p, T.w), { col: SK, smooth: true, L: 40 }));
  b.fill(limb(shaft.map(p => [p[0] + 10, p[1] + 20]), sw, 0.5), { col: SK2, a: 0.42, smooth: true, L: 20 });
  toes.forEach(T => b.fill(limb(T.p.map(p => [p[0] + 4, p[1] + 15]), T.w, 0.5), { col: SK2, a: 0.42, smooth: true, L: 20 }));
  b.fill(limb(shaft.map(p => [p[0] + 8, p[1] - 16]), sw, 0.3), { col: '#d8b684', a: 0.55, smooth: true, L: 20 });
  // bone end (clean, pale) and the ragged edge of the dry skin
  b.push(110, -68); b.disc(-462, -250, 34, { col: BONE, L: 14 }); b.disc(-436, -296, 30, { col: BONE, L: 14 }); b.circle(-462, -250, 34, { w: 4.5 }); b.circle(-436, -296, 30, { w: 4.5 });
  b.arc(-466, -256, 16, 3.4, 5.2, { w: 2.2, col: 'gray', prof: 'flat' });
  b.poly([[-470, -212], [-452, -226], [-446, -206], [-428, -232], [-418, -250], [-400, -262], [-408, -284], [-392, -300], [-400, -318]], { w: 5 }); b.pop();
  // outlines
  b.loop(limb(shaft, sw), { w: 6 }); toes.forEach(T => b.loop(limb(T.p, T.w), { w: 6 }));
  // scutes across the top of every toe, scales on the leg, wrinkles at the joints
  toes.forEach(T => { for (let i = 1; i < 26; i++) { const f = i / 26 * 5, k = Math.floor(f), u = f - k, p = [T.p[k][0] + (T.p[k + 1][0] - T.p[k][0]) * u, T.p[k][1] + (T.p[k + 1][1] - T.p[k][1]) * u], w = T.w[k] + (T.w[k + 1] - T.w[k]) * u, dx = T.p[k + 1][0] - T.p[k][0], dy = T.p[k + 1][1] - T.p[k][1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d;
      b.curve([[p[0] - nx * w * 0.93, p[1] - ny * w * 0.93], [p[0] - nx * w * 0.4 + dx / d * 7, p[1] - ny * w * 0.4 + dy / d * 7], [p[0] + nx * w * 0.12, p[1] + ny * w * 0.12]], { w: 2.4, col: '#4d3822', prof: 'flat', amp: .5 }); } });
  for (let i = 0; i < 34; i++) { const u = 0.06 + b.R() * 0.9, v = (b.R() - 0.5) * 1.5, px = -330 + 340 * u - v * 32, py = -330 + 334 * u + v * 32; b.arc(px, py, 9, 3.6, 5.9, { w: 2.2, col: '#4d3822', prof: 'flat', amp: .4 }); }
  b.hatch(-80, -70, 120, 110, 9, { dx: 16, dy: -14, col: '#4d3822', w: 2.2 });
  // claws: dark horn, curved down, a thin light along the ridge
  const tips = toes.map(T => { const t0 = T.p[5], cp = [], cw = [22, 21, 17, 11, 2]; for (let k = 0; k < 5; k++) { const a = T.a + k * 0.3; cp.push(k ? [cp[k - 1][0] + Math.cos(a) * 33, cp[k - 1][1] + Math.sin(a) * 33] : [t0[0] - Math.cos(a) * 8, t0[1] - Math.sin(a) * 8]); }
    b.fill(limb(cp, cw), { col: HORN, smooth: true, L: 20 }); b.loop(limb(cp, cw), { w: 4.5 }); b.curve(cp.slice(0, 4).map((p, k) => [p[0] + 5, p[1] - cw[k] * 0.5]), { w: 2.4, col: '#a08a70', prof: 'tip', amp: .3 }); return b.pt(cp[4][0], cp[4][1]); });
  const out = { tips, skin: b.pt(-200, -195), pad: b.pt(0, 0) }; b.pop(); return out;
}
const S = NBX.scene({ seed: 812, wipeIn: true, wipeOut: true });
const TZ = T1 + 0.15;
S.cam([[0, 540, 1010, 0.62], [TZ, 540, 1010, 0.645], [TZ + 1.2, 520, 1075, 1.0, 'out'], [D, 500, 1070, 1.07]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [540, 900, 700, 500] }, '#9fb2bf', 0.2, { t0: -1, dur: 0.5, blur: 50 });
const MT = [[-120, 1480], [40, 1240], [170, 1000], [430, 730], [560, 860], [730, 790], [900, 900], [1130, 1090], [1320, 1480]];
const CH = [[210, 1110], [250, 1000], [420, 940], [610, 950], [770, 1000], [810, 1090], [740, 1172], [500, 1186], [290, 1180]];
const PS = [[1124, 1082], [1020, 1040], [930, 965], [840, 990], [770, 1060]];
mid.ink(-1.4, 0.25, b => {
  b.fill(MT, { col: ROCK, a: 0.62, L: 200 }); b.fill([[340, 823], [430, 730], [560, 860], [510, 884], [470, 840], [420, 900], [380, 860]], { col: '#fbf7ee', L: 40 }); b.fill([[655, 822], [730, 790], [810, 842], [752, 850], [710, 884]], { col: '#fbf7ee', L: 40 });
  b.poly(MT, { w: 11 }); b.poly([[340, 823], [380, 860], [420, 900], [470, 840], [510, 884], [560, 860]], { w: 5, col: 'gray' }); b.poly([[655, 822], [710, 884], [752, 850], [810, 842]], { w: 5, col: 'gray' });
  for (let i = 0; i < 5; i++) { const y = 975 + i * 118, x0 = 200 - i * 60, x1 = 960 + i * 52; b.curve([[x0 + 40, y + 20], [(x0 + x1) / 2 - 80, y - 14], [(x0 + x1) / 2 + 120, y + 18], [x1 - 40, y - 6]], { w: 3.4, col: 'gray', prof: 'flat', dash: i % 2 ? [40, 22] : null }); }
  b.hatch(20, 1270, 1150, 190, 22, { dx: 34, dy: 16, col: 'pale', w: 4 });
  for (let i = 0; i < 9; i++) { const x = -360 + i * 26 + b.R() * 10; b.line(x, 1480, x, 1452, { w: 4 }); b.fill([[x - 12, 1462], [x, 1420 - b.R() * 14], [x + 12, 1462]], { col: '#55664a', L: 6 }); }
  b.line(-520, 1480, 1640, 1480, { w: 8 }); for (let i = 0; i < 6; i++) { const x = 1360 + i * 34; b.line(x, 1480, x, 1452, { w: 4 }); b.fill([[x - 12, 1462], [x, 1424], [x + 12, 1462]], { col: '#55664a', L: 6 }); }
}, { pen: false });
mid.ink(-1.0, 0.3, b => {
  b.fill(limb(PS, [40, 34, 32, 34, 40]), { col: PAPER, smooth: true, L: 40 }); b.fill(CH, { col: PAPER, smooth: true, L: 80 });
  b.fill([[230, 1130], [500, 1150], [790, 1110], [740, 1172], [500, 1186], [290, 1180]], { col: '#d9c9a4', a: 0.7, smooth: true, L: 30 });
  b.loop(CH, { w: 7 }); b.curve(limb(PS, [40, 34, 32, 34, 40]).slice(0, 5), { w: 6 }); b.curve(limb(PS, [40, 34, 32, 34, 40]).slice(5), { w: 6 });
  for (const [x, y, h] of [[330, 972, 50], [400, 950, 80], [470, 944, 44], [560, 946, 66], [650, 962, 40]]) { b.fill([[x - 13, y], [x + 13, y], [x, y + h]], { col: ROCK, L: 6 }); b.poly([[x - 13, y], [x, y + h], [x + 13, y]], { w: 4 }); }
  b.curve([[250, 1150], [420, 1160], [600, 1152], [770, 1130]], { w: 3.4, col: 'gray' });
  for (const [x, y, r] of [[300, 1150, 12], [690, 1140, 15], [724, 1150, 8]]) { b.disc(x, y, r, { col: '#8f8676', L: 4 }, r * .7); b.circle(x, y, r, { w: 3 }, r * .7); }
}, { pen: false });
let F; mid.ink(-0.8, 0.3, b => { F = foot(b, 450, 1108, 0.36, 0.05); }, { pen: false });
const path = u => { const P = [[1170, 1100], [1124, 1096], [1020, 1060], [930, 985], [840, 1012], [770, 1084], [650, 1146]], f = cl(u) * (P.length - 1), k = Math.min(P.length - 2, Math.floor(f)), v = f - k; return [P[k][0] + (P[k + 1][0] - P[k][0]) * v, P[k][1] + (P[k + 1][1] - P[k][1]) * v]; };
const wu = t => NBX.eio(cl((t - 0.45) / (T1 + 0.25 - 0.45)));
mid.live((g, t) => { const [x, y] = path(wu(t)), fl = 0.9 + 0.1 * Math.sin(t * 13); NB.glow(g, x - 26, y - 60, 240, 'rgba(255,206,120,0.85)', 0.75 * fl * cl(t / 0.3)); NB.glow(g, 450, 1090, 260, 'rgba(255,214,140,0.7)', 0.6 * cl((t - T1) / 0.6)); });
mid.ink(-1, 0.2, b => NBX.person(b, 1170, 1100, 120, { pose: 'hold', flip: true }), { pen: false, boil: false, fn: t => { const [x, y] = path(wu(t)), st = wu(t) < 1 ? Math.abs(Math.sin(t * 9)) * 5 : 0; return { dx: x - 1170, dy: y - 1100 - st }; } });
mid.live((g, t) => { const [x, y] = path(wu(t)); g.fillStyle = '#f2b54a'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 3; g.beginPath(); g.rect(x - 34, y - 72 - (wu(t) < 1 ? Math.abs(Math.sin(t * 9)) * 5 : 0), 14, 18); g.fill(); g.stroke();
  for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i * 0.37) % 1), dx = [330, 470, 560][i]; g.fillStyle = 'rgba(60,70,80,' + 0.6 * (1 - k) + ')'; g.beginPath(); g.ellipse(dx, 1000 + [22, 0, 18][i] + k * 150, 3, 6, 0, 0, 6.3); g.fill(); }
  NBX.ring(g, 432, 1100, 150, 84, cl((t - TZ - 1.0) / 0.45), { w: 8 });
  NBX.birds(g, t, { n: 3, y: 560, speed: 40, w: 5 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { const o = 1 - cl((t - TZ) / 0.3);
  NBX.tag(g, 'മൗണ്ട് ഓവൻ', 290, 730, cl((t - 0.2) / 0.3) * o, { size: 50, rot: -0.03 });
  NBX.roll(g, '1980', 800, 740, cl((t - 0.5) / 0.8) * (o > 0 ? 1 : 0), { size: 96, col: 'accent' });
  NBX.tag(g, 'അടുത്ത കാലത്ത്?', 560, 1290, cl((t - D * 0.62) / 0.3), { size: 56, rot: -0.02 });
  NBX.ticks(g, 1, 6, t);
}); };

const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const B = [0, .404, .798].map(f => f * (D - .2));
// generic Company officer: red coat, bicorne hat. No emblems.
S.WHO.off = { skin: '#f0c4a0', dark: '#d39c7c', hair: '#8a5a30', hs: 'short', top: '#c8323f', top2: '#98202e', legs: '#f0e8d8' };
const _hat = S.hat; S.hat = (g2, k, dx = 0) => { if (k !== 'bic') return _hat(g2, k, dx); g2.save(); g2.translate(dx, 0); S.shape(g2, () => { g2.moveTo(-158, -62); g2.bezierCurveTo(-120, -150, -50, -196, 0, -200); g2.bezierCurveTo(50, -196, 120, -150, 158, -62); g2.quadraticCurveTo(0, -112, -158, -62); }, '#2b2233', 8); S.curve(g2, [-140, -76, 0, -128, 140, -76], '#e8b84a', 8); S.ell(g2, 0, -150, 15, 15, '#e8b84a', 5); g2.restore(); };
const coat = () => { for (let i = 0; i < 4; i++) S.ell(g, 0, 100 + i * 58, 10, 10, '#f2c24e', 4); for (const d of [-1, 1]) S.ell(g, d * 104, 40, 34, 16, '#f2c24e', 6, INK, d * .25); S.poly(g, [[-46, 8], [0, 62], [-8, 88], [-68, 30]], '#fff4dd', 5); S.poly(g, [[46, 8], [0, 62], [8, 88], [68, 30]], '#fff4dd', 5); };
// stylised king silhouette: crown, shawl, sword. origin = feet, ~730 tall. pose 'up' | 'side'
const king = (q, x, y, s, col, o = {}) => S.at(q, x, y, s, o.r || 0, () => {
  const sw = o.sw || 0, F = fn => S.shape(q, fn, col, 0), ln = (p, w) => S.line(q, p, col, w);
  F(() => { q.moveTo(-112, -468); q.bezierCurveTo(-200 + sw, -380, -210 + sw * 2, -220, -236 + sw * 3, -90); q.quadraticCurveTo(-170 + sw * 2, -120, -128, -80); q.quadraticCurveTo(-120, -300, -84, -440); q.closePath(); });
  if (o.pose === 'side') { F(() => { q.moveTo(156, -330); q.lineTo(158, -44); q.lineTo(170, 0); q.lineTo(182, -44); q.lineTo(184, -330); q.closePath(); }); ln([[132, -332], [208, -332]], 16); ln([[170, -332], [170, -388]], 18); ln([[108, -452], [156, -436], [170, -392]], 40); }
  else { F(() => { q.moveTo(152, -430); q.lineTo(150, -730); q.lineTo(166, -782); q.lineTo(182, -730); q.lineTo(180, -430); q.closePath(); }); ln([[126, -428], [206, -428]], 16); ln([[166, -428], [166, -372]], 18); ln([[108, -452], [198, -352], [166, -398]], 40); }
  ln([[-108, -452], [-180, -372], [-84, -318]], 40);
  F(() => { q.moveTo(-80, -310); q.lineTo(80, -310); q.quadraticCurveTo(104, -150, 122, 0); q.lineTo(-122, 0); q.quadraticCurveTo(-104, -150, -80, -310); });
  F(() => { q.moveTo(-78, -300); q.quadraticCurveTo(-96, -400, -120, -462); q.quadraticCurveTo(-60, -500, 0, -490); q.quadraticCurveTo(60, -500, 120, -462); q.quadraticCurveTo(96, -400, 78, -300); q.closePath(); });
  q.fillStyle = col; q.fillRect(-22, -524, 44, 44); S.ell(q, 0, -552, 50, 56, col, 0); for (const d of [-1, 1]) S.ell(q, d * 54, -540, 9, 12, col, 0);
  F(() => { q.moveTo(-60, -590); q.lineTo(-74, -652); q.lineTo(-42, -630); q.quadraticCurveTo(-34, -712, 0, -722); q.quadraticCurveTo(34, -712, 42, -630); q.lineTo(74, -652); q.lineTo(60, -590); q.quadraticCurveTo(0, -606, -60, -590); }); S.ell(q, 0, -734, 11, 11, col, 0);
});
const hill = (pts, col, lw = 10) => S.shape(g, () => { g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i += 2) g.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]); g.lineTo(1700, 2900); g.lineTo(-500, 2900); g.closePath(); }, col, lw);
const bird = (x, y, s, t) => { const f = Math.sin(t * 7 + x) * 10 * s; S.curve(g, [x - 26 * s, y - f, x - 10 * s, y - 14 * s, x, y], INK, 6 * s); S.curve(g, [x, y, x + 10 * s, y - 14 * s, x + 26 * s, y - f], INK, 6 * s); };
window.renderFrame = t => {
  const rise = io(seg(t, 0, B[1])), k1 = seg(t, B[1] + .15, B[1] + .45), k2 = seg(t, B[2], B[2] + .3), sy = L(1100, 850, rise);
  const cam = { x: L(560, 540, rise), y: L(1060, 985, rise), z: L(1.12, 1.03, rise) + .02 * io(seg(t, B[1], D)) };
  S.layer(g, cam, .1, () => { S.sky(g, [S.mixCol('#2a2a6a', '#2f7fc0', rise), S.mixCol('#c0527a', '#ffb070', rise), S.mixCol('#f79a6a', '#ffe9a0', rise), '#fff6cc'], 250, 1150); g.save(); g.globalCompositeOperation = 'screen'; S.rays(g, 640, sy, 16, t * 1.4, `rgba(255,226,150,${.05 + .07 * rise})`); g.restore(); S.glow(g, 640, sy, 760, 'rgba(255,240,170,.95)', .6 + .4 * rise); S.ell(g, 640, sy, 250, 250, '#fff6c8', 0); S.ell(g, 640, sy, 212, 212, '#fffbe6', 0); S.cloud(g, 150, 800, .62, '#ffd9b8', 0, t); S.cloud(g, 990, 720, .5, '#ffe2c4', 0, t + 2); for (const [x, y, z] of [[230, 700, .8], [320, 740, .6], [900, 860, .7]]) bird(x + t * 14, y - t * 4, z, t); });
  S.layer(g, cam, .3, () => { hill([[-500, 1120], [-100, 900], [260, 1080], [420, 1140], [640, 1090], [900, 960], [1250, 1040], [1500, 1100], [1700, 1080]], '#6a8fc0', 9); for (let i = 0; i < 5; i++) S.alpha(g, .5, () => S.ell(g, ((i * 420 + t * 18) % 1900) - 350, 1120 + (i % 2) * 34, 300, 40, '#fff6e6', 0)); hill([[-500, 1220], [0, 1050], [300, 1190], [520, 1260], [800, 1180], [1100, 1060], [1700, 1200]], '#4f8fa0', 9); });
  S.layer(g, cam, .7, () => {
    // the hill and the statue
    hill([[-500, 1340], [100, 1320], [300, 1240], [470, 1126], [650, 1128], [830, 1130], [990, 1250], [1200, 1340], [1700, 1310]], '#3f9460', 10);
    S.shape(g, () => { g.moveTo(590, 1136); g.bezierCurveTo(520, 1260, 760, 1300, 560, 1500); g.lineTo(820, 1500); g.bezierCurveTo(900, 1300, 640, 1260, 690, 1136); g.closePath(); }, '#e8cf96', 8);
    g.save(); g.globalAlpha = .3; for (let i = 0; i < 5; i++) S.curve(g, [250 - i * 60, 1310 + i * 34, 640, 1190 + i * 50, 1050 + i * 60, 1320 + i * 34], '#1f6a48', 7); g.restore();
    for (const [x, y, z] of [[60, 1290, .5], [-70, 1310, .62], [1040, 1280, .46], [1150, 1310, .6]]) S.tree(g, x, y, z, '#2f7a56', t);
    S.rect(g, 440, 1102, 400, 44, 8, '#b9a48e', 9); S.rect(g, 468, 1010, 344, 96, 8, '#d8c4a8', 9); g.save(); g.globalAlpha = .3; S.rect(g, 722, 1010, 90, 96, 0, '#7a5a4a', 0); g.restore(); S.rect(g, 452, 992, 376, 30, 8, '#e6d4b8', 9);
    for (const [dx, dy] of [[-7, -3], [-4, -7], [6, -4]]) king(g, 640 + dx, 994 + dy, .5, S.mixCol('#f79a4a', '#fff3b0', rise), { pose: 'side', sw: Math.sin(t * 1.2) * 3 });
    king(g, 640, 994, .5, S.mixCol('#2a1f52', '#5a3424', rise), { pose: 'side', sw: Math.sin(t * 1.2) * 3 });
    // lamps and flowers at the foot
    for (const d of [-1, 1]) { const x = 640 + d * 250; S.rect(g, x - 6, 1076, 12, 66, 4, '#e8b84a', 6); S.ell(g, x, 1074, 26, 9, '#f2bd3c', 6); S.glow(g, x, 1046, 80, 'rgba(255,200,100,.95)', .8 + .15 * Math.sin(t * 9 + d)); S.ell(g, x, 1056, 7, 14 + Math.sin(t * 12 + d) * 3, '#ffb02e', 4); }
    for (let i = 0; i < 9; i++) S.ell(g, 470 + i * 42, 1148 + (i % 2) * 6, 12, 10, i % 3 ? '#ff7a8a' : '#ffd23f', 4);
  });
  S.tag(g, 'പഴശ്ശിരാജ', 640, 1052, k1, { size: 60 });
  S.layer(g, cam, 1, () => {
    hill([[-500, 1420], [200, 1360], [540, 1400], [900, 1440], [1700, 1380]], '#58ac62', 10);
    for (const [x, y] of [[40, 1460], [330, 1470], [640, 1500], [1000, 1480]]) for (let i = 0; i < 5; i++) S.curve(g, [x + i * 12, y, x + i * 14 - 10 + Math.sin(t * 2 + i + x) * 5, y - 44, x + i * 20 - 30 + Math.sin(t * 2 + i + x) * 9, y - 80], '#2f7a4a', 8);
    const up = [.55, -.85], wv = Math.sin(t * 6) * .5 + .5;
    S.person(g, 150, 1318, .62, 'anu', { t, seed: 2, exp: S.mix('calm', 'happy', rise), look: up, tilt: -.06, legs: 'stand', L: [-120, 280], R: k2 > 0 ? [150, -150 - wv * 40] : [128, 290] });
    S.person(g, 385, 1340, .6, 'boy', { t, seed: 5, exp: S.mix('think', 'happy', k1), look: [.45, -.85], legs: 'stand', L: [-120, 280], R: [70, 60], frontArms: 1, tilt: .04, prop: () => S.phoneBack(g, 76, 30, 1, -.12) });
    S.person(g, 935, 1330, .62, 'maya', { t, seed: 8, exp: S.mix('calm', 'happy', rise), look: [-.6, -.85], tilt: .06, legs: 'stand', L: k1 > 0 ? [-40, 120] : [-128, 290], R: [128, 290], frontArms: k1 > 0 });
  });
  // the viewer's one word
  if (k1 > 0) { const pulse = 1 + .05 * Math.sin(t * 6) * k2; S.bubble(g, '', 285, 850, k1, { w: 400 * pulse, h: 190 * pulse, tx: -120, ty: 280, rot: -.03, draw: () => { S.line(g, [[-120, 34], [120, 34]], '#c9bfd6', 10, [26, 18]); if (Math.sin(t * 7) > 0) S.line(g, [[-124, -40], [-124, 22]], '#c8323f', 10); S.text(g, '?', 148, -6, { size: 90, col: '#ffb02e', stroke: 0 }); } }); }
  S.bubble(g, '', 935, 1000, seg(t, B[2] + .25, B[2] + .5), { w: 190, h: 110, tx: 30, ty: 150, rot: .04, draw: () => { for (let i = 0; i < 3; i++) S.ell(g, -44 + i * 44, Math.sin(t * 8 - i * .9) * 8, 12, 12, '#8a7aa0', 0); } });
  S.burst(g, 285, 850, t, B[2], '#ffd23f', 14, 250);
  S.finish(g, t, { vig: .22 });
};

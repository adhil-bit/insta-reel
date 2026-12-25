const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const B = [0, .245, .345, .436].map(f => f * (D - .2));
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
S.WHO.v1 = { skin: '#8a5634', dark: '#6b4026', hair: '#1c1418', hs: 'short', mous: 1, top: '#d9a441', top2: '#b07f26', legs: '#f1e6c8' };
S.WHO.v2 = { ...S.WHO.ammamma, skin: '#a86f48', dark: '#86522f', top: '#e9dcc0', top2: '#c9b48a', glasses: 0 };
S.WHO.v3 = { ...S.WHO.maya, skin: '#96603a', dark: '#754626', top: '#3f9a8a', top2: '#2c7568', legs: '#efe3c4' };
S.WHO.v4 = { ...S.WHO.kid, skin: '#a06a40', dark: '#7d4d2b', top: '#e0703a', top2: '#b8522a' };
const trunk = (x, y, s, col, col2) => S.at(g, x, y, s, 0, () => { S.shape(g, () => { g.moveTo(-70, 10); g.quadraticCurveTo(-30, -60, -34, -400); g.lineTo(-30, -1700); g.lineTo(34, -1700); g.lineTo(36, -400); g.quadraticCurveTo(34, -60, 84, 10); g.quadraticCurveTo(30, -14, 6, 16); g.quadraticCurveTo(-30, -14, -70, 10); }, col, 9); g.save(); g.globalAlpha = .5; S.line(g, [[14, -40], [18, -1700]], col2, 14); g.restore(); for (let i = 0; i < 6; i++) S.curve(g, [-22, -200 - i * 230, -6, -230 - i * 230, -18, -270 - i * 230], 'rgba(0,0,0,.25)', 6); });
const leaves = (y, col, t, n, seed, r = 120) => { const R = S.rnd(seed); for (let i = 0; i < n; i++) { const x = -200 + i * 1500 / n + R() * 60, yy = y + R() * 150, rr = r * (.8 + R() * .5); S.ell(g, x + Math.sin(t * .9 + i) * 6, yy, rr, rr * .72, col, 9); } };
const fern = (x, y, s, col, t) => S.at(g, x, y, s, 0, () => { for (let i = 0; i < 7; i++) { const a = -2.7 + i * .38 + Math.sin(t * 1.4 + i + x) * .04, ex = Math.cos(a) * 210, ey = Math.sin(a) * 250; S.shape(g, () => { g.moveTo(0, 0); g.quadraticCurveTo(ex * .3 - 30, ey * .8, ex, ey); g.quadraticCurveTo(ex * .5 + 30, ey * .5, 0, 0); }, i % 2 ? col : S.mixCol(col, '#0c2a30', .3), 7); } });
const mist = (y, t, a, sp = 26, n = 5) => { for (let i = 0; i < n; i++) S.alpha(g, a, () => S.ell(g, ((i * 380 + t * sp) % 1900) - 400, y + (i % 2) * 46, 300, 50, '#eafff4', 0)); };
const lantern = on => () => { S.line(g, [[150, -4], [150, 36]], INK, 6); S.glow(g, 150, 110, 300, 'rgba(255,196,90,.95)', on); S.rect(g, 112, 36, 76, 20, 6, '#2b2233', 6); S.rect(g, 118, 56, 64, 96, 8, '#ffe08a', 7); S.line(g, [[150, 56], [150, 152]], INK, 5); S.ell(g, 150, 112, 10, 20, '#ff9a2f', 0); S.rect(g, 108, 150, 84, 20, 6, '#2b2233', 6); };
const ask = (x, y, k, tx, ty, rot, n = 1) => S.bubble(g, '', x, y, k, { w: 190 + n * 62, h: 150, tx, ty, rot, draw: () => { g.translate(-(n - 1) * 31, 0); for (let i = 1; i < n; i++) S.text(g, '?', 62 + i * 62, 6, { size: 120, col: '#c8323f', stroke: 0 }); S.shape(g, () => { g.moveTo(-98, 34); g.lineTo(-108, -30); g.lineTo(-78, -6); g.lineTo(-58, -44); g.lineTo(-38, -6); g.lineTo(-8, -30); g.lineTo(-18, 34); g.closePath(); }, '#ffc93c', 7); S.text(g, '?', 62, 6, { size: 120, col: '#c8323f', stroke: 0 }); } });
window.renderFrame = t => {
  const k2 = io(seg(t, B[2] - .1, B[2] + .9)), k3 = seg(t, B[3], B[3] + .3), walk = seg(t, 0, 1.5), ox = L(40, 262, out(walk));
  const cam = { x: L(500, 575, io(seg(t, 0, D))), y: L(1030, 985, io(seg(t, B[1], B[1] + 1.4))), z: 1.03 + .05 * io(seg(t, B[1], B[3] + 1)) };
  S.layer(g, cam, .15, () => { S.sky(g, ['#0c3444', '#2a7c7c', '#c4ecc8', '#f6f3c0'], 300, 1250); S.glow(g, 770, 790, 620, 'rgba(255,246,190,.95)', .4 + .6 * k2); S.alpha(g, .55 + .45 * k2, () => S.ell(g, 770, 770, 190, 190, '#fff8d2', 0)); });
  S.layer(g, cam, .3, () => {
    S.shape(g, () => { g.moveTo(-500, 1010); g.quadraticCurveTo(100, 760, 520, 900); g.quadraticCurveTo(800, 960, 1150, 830); g.lineTo(1700, 900); g.lineTo(1700, 2600); g.lineTo(-500, 2600); g.closePath(); }, '#3c8c86', 9);
    mist(1010, t, .3, 14);
    // the king watches from the ridge
    S.shape(g, () => { g.moveTo(-500, 1080); g.quadraticCurveTo(200, 900, 600, 912); g.quadraticCurveTo(820, 880, 1000, 940); g.quadraticCurveTo(1300, 1020, 1700, 980); g.lineTo(1700, 2600); g.lineTo(-500, 2600); g.closePath(); }, '#1f5d62', 9);
    S.alpha(g, .25 + .75 * k2, () => king(g, 770, L(940, 912, k2), .41, '#0e3038', { pose: 'up', sw: Math.sin(t * 1.5) * 6 }));
    for (const [x, y, z] of [[-60, 1010, .62], [150, 1040, .5], [330, 1000, .56], [1060, 1030, .6], [1230, 1000, .7]]) S.tree(g, x, y, z, x % 4 ? '#1c5a5c' : '#226866', t);
    mist(1090, t, .45, 20);
  });
  S.layer(g, cam, .6, () => {
    trunk(120, 1250, 1.0, '#184650', '#2a6a6c'); trunk(520, 1230, .8, '#1b4e56', '#2a6a6c'); trunk(1010, 1250, 1.05, '#184650', '#2a6a6c');
    // watchers behind the trees
    S.person(g, 590, 1140, .36, 'v3', { t, seed: 9, exp: 'worry', look: [-.8, .1] }); trunk(628, 1236, .62, '#205a5e', '#2f7672');
    leaves(360, '#17474e', t, 9, 3, 140); leaves(250, '#1f5c5c', t, 8, 5, 130); for (const [x, l] of [[250, 250], [420, 170], [930, 210]]) { const w = Math.sin(t * 1.3 + x) * 12; S.curve(g, [x, 480, x + w, 480 + l * .6, x + w * 1.8, 480 + l], INK, 18); S.curve(g, [x, 480, x + w, 480 + l * .6, x + w * 1.8, 480 + l], '#3f9a66', 8); }
    g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 4; i++) S.poly(g, [[640 + i * 90, 560], [700 + i * 90, 560], [420 + i * 150, 1300], [300 + i * 150, 1300]], `rgba(255,246,190,${(.05 + .03 * Math.sin(t + i)) * (.5 + k2)})`, 0); g.restore();
    mist(1200, t, .5, 34);
  });
  S.layer(g, cam, 1, () => {
    S.shape(g, () => { g.moveTo(-500, 1250); g.quadraticCurveTo(300, 1200, 800, 1240); g.quadraticCurveTo(1200, 1270, 1700, 1230); g.lineTo(1700, 2900); g.lineTo(-500, 2900); g.closePath(); }, '#2f6a54', 10);
    S.shape(g, () => { g.moveTo(-300, 2100); g.quadraticCurveTo(200, 1500, 560, 1290); g.lineTo(700, 1290); g.quadraticCurveTo(700, 1600, 1100, 2100); g.closePath(); }, '#b99a66', 8);
    for (const [x, y] of [[80, 1420], [900, 1380], [1020, 1560], [-40, 1640]]) fern(x, y, .5, '#3f9a66', t);
    const gl = .85 + .1 * Math.sin(t * 7); S.glow(g, ox + 130, 1280, 520, 'rgba(255,190,90,.9)', .55 * gl);
    // villagers
    const lk = k3 > 0 ? Math.sin(t * 2.2) * .5 : 0;
    S.person(g, 1000, 1262, .56, 'v4', { t, seed: 6, exp: S.mix('calm', 'worry', k3), look: [-.8 + lk * .3, -.3], legs: 'stand', L: [-60, 120], R: [120, 290] });
    S.person(g, 660, 1228, .7, 'v1', { t, seed: 2, exp: S.mix('calm', 'think', k3), hat: 'turban', look: [L(-.9, .7, io(seg(t, B[3] + 1, B[3] + 1.5))), .05], legs: 'stand', L: [-70, 150], R: [70, 150], frontArms: 1, under: 'rgba(255,170,80,.5)' });
    S.person(g, 840, 1238, .66, 'v2', { t, seed: 4, exp: S.mix('calm', 'sad', k3 * .6), look: [-.8 + lk, 0], legs: 'stand', prop: () => { S.line(g, [[138, -90], [150, 560]], INK, 22); S.line(g, [[138, -90], [150, 560]], '#9a6a45', 11); }, R: [142, 120], frontArms: 1 });
    // the officer with his lantern
    S.person(g, ox, 1200, .8, 'off', { t, seed: 3, exp: S.mix('smug', 'think', seg(t, B[3] + 2, B[3] + 2.6)), look: [.85, L(.1, -.1, k3)], hat: 'bic', sleeve: 1, legs: walk < 1 ? 'run' : 'stand', ph: t * 6, L: k3 > 0 ? [-40 + Math.sin(t * 5) * 14, 150] : [-120, 290], R: [150, 0 + Math.sin(t * 2) * 6], frontArms: 1, prop: () => { coat(); lantern(gl)(); }, under: 'rgba(255,170,80,.6)' });
    mist(1650, t, .32, 44, 4);
  });
  S.layer(g, cam, 1.35, () => { trunk(-70, 1900, 1.7, '#0c2a34', '#123c44'); trunk(1180, 1950, 1.8, '#0c2a34', '#123c44'); fern(1050, 1900, 1.1, '#14484a', t); fern(20, 1930, 1.0, '#14484a', t); });
  for (let i = 0; i < 9; i++) { const R = S.rnd(i + 40), x = 100 + R() * 880 + Math.sin(t * (.6 + R()) + i) * 40, y = 700 + R() * 600 + Math.cos(t * (.5 + R()) + i) * 30; S.glow(g, x, y, 26, 'rgba(230,255,160,.95)', .4 + .5 * Math.abs(Math.sin(t * 2 + i))); }
  { const n = t < B[3] + 1 ? 1 : t < B[3] + 2 ? 2 : 3, t0 = B[3] + n - 1; ask(455, 930, n === 1 ? k3 : .8 + .2 * seg(t, t0, t0 + .25), -140, 130, -.04, n); }
  S.tag(g, 'ബേബർ', 250, 770, seg(t, .45, .75) * (1 - seg(t, B[3] + .7, B[3] + .9)), { size: 96, bg: '#fff', rot: -.04 });
  S.finish(g, t, { vig: .26 });
};

const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const B = [0, .268, .507].map(f => f * (D - .2));
// Mavila Thodu at dawn: symbolic only. A sword planted by the stream, a crown laid down, a lamp, drifting flowers.
const bank = (pts, col, lw = 10) => S.shape(g, () => { g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i += 2) g.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]); g.closePath(); }, col, lw);
const trunk = (x, y, s, col) => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(-70, 10); g.quadraticCurveTo(-30, -60, -34, -400); g.lineTo(-30, -1700); g.lineTo(34, -1700); g.lineTo(36, -400); g.quadraticCurveTo(34, -60, 84, 10); g.quadraticCurveTo(0, -14, -70, 10); }, col, 9));
// kneeling / bowing villager silhouette, origin = ground. k = bow 0..1
const mourner = (x, y, s, k, col, flip = 1) => S.at(g, x, y, [s * flip, s], 0, () => { S.shape(g, () => { g.moveTo(-70, 0); g.quadraticCurveTo(-80, -70, -30, -90); g.lineTo(60, -60); g.quadraticCurveTo(96, -30, 90, 0); g.closePath(); }, col, 0); S.at(g, -20, -80, 1, k * .75, () => { S.shape(g, () => { g.moveTo(-40, 10); g.quadraticCurveTo(-50, -110, -10, -150); g.lineTo(34, -150); g.quadraticCurveTo(52, -80, 44, 10); g.closePath(); }, col, 0); S.ell(g, 14, -186, 34, 38, col, 0); S.line(g, [[20, -120], [70, -70], [100, -110]], col, 24); }); });
const flower = (x, y, r, a, col) => S.at(g, x, y, [1, .55], a, () => { for (let i = 0; i < 5; i++) S.ell(g, Math.cos(i * 1.257) * r * .6, Math.sin(i * 1.257) * r * .6, r * .55, r * .55, col, 4); S.ell(g, 0, 0, r * .34, r * .34, '#ffd23f', 0); });
const sword = (x, y, s, r) => S.at(g, x, y, s, r, () => { S.shape(g, () => { g.moveTo(-17, -330); g.lineTo(-15, -40); g.lineTo(0, 8); g.lineTo(15, -40); g.lineTo(17, -330); g.closePath(); }, '#e6eef6', 8); S.line(g, [[-4, -320], [-3, -50]], '#a9b9cc', 7); S.rect(g, -62, -350, 124, 26, 12, '#e8b84a', 8); S.rect(g, -15, -432, 30, 86, 10, '#7a3b2a', 8); for (let i = 0; i < 3; i++) S.line(g, [[-14, -410 + i * 22], [14, -404 + i * 22]], '#e8b84a', 5); S.ell(g, 0, -444, 22, 20, '#e8b84a', 8); });
const crown = (x, y, s, r) => S.at(g, x, y, s, r, () => { S.shape(g, () => { g.moveTo(-70, 0); g.lineTo(-86, -74); g.lineTo(-48, -48); g.quadraticCurveTo(-38, -140, 0, -152); g.quadraticCurveTo(38, -140, 48, -48); g.lineTo(86, -74); g.lineTo(70, 0); g.quadraticCurveTo(0, -18, -70, 0); }, '#f2bd3c', 9); S.curve(g, [-66, -18, 0, -36, 66, -18], '#c8323f', 12); S.ell(g, 0, -166, 13, 13, '#f2bd3c', 7); S.ell(g, 0, -80, 13, 17, '#c8323f', 5); g.save(); g.globalAlpha = .4; S.curve(g, [-30, -60, -24, -110, -6, -134], '#fff', 8); g.restore(); });
const lamp = (x, y, s, t, k) => S.at(g, x, y, s, 0, () => { S.glow(g, 0, -250, 330, 'rgba(255,200,100,.95)', k * (.85 + .1 * Math.sin(t * 9))); S.ell(g, 0, 0, 72, 20, '#d39a2c', 8); S.rect(g, -13, -200, 26, 200, 6, '#e8b84a', 8); for (const yy of [-60, -130]) S.ell(g, 0, yy, 24, 12, '#d39a2c', 6); S.ell(g, 0, -206, 66, 20, '#f2bd3c', 8); S.rect(g, -8, -250, 16, 40, 6, '#e8b84a', 6); if (k > .02) S.shape(g, () => { const w = Math.sin(t * 11) * 6; g.moveTo(-16 * k, -214); g.quadraticCurveTo(-20 * k, -250, w, -214 - 76 * k); g.quadraticCurveTo(20 * k, -250, 16 * k, -214); g.closePath(); }, '#ffb02e', 6); });
window.renderFrame = t => {
  const k1 = io(seg(t, B[1], B[1] + 1.2)), k2 = io(seg(t, B[2], B[2] + 1.4)), fall = seg(t, B[2] + .1, B[2] + .9);
  const cam = { x: L(600, 540, io(seg(t, 0, B[2]))), y: L(940, 1010, io(seg(t, 0, B[2] + 1))), z: 1.1 - .06 * io(seg(t, 0, B[2])) + .05 * io(seg(t, B[2], D)) };
  S.layer(g, cam, .12, () => { S.sky(g, ['#3a2a6a', '#b0527a', '#f79a6a', '#ffe2a0'], 250, 1150); S.glow(g, 590, 1040, 700, 'rgba(255,236,170,.95)', .9); S.ell(g, 590, 1040, 140, 140, '#fff3c0', 0); g.save(); g.globalCompositeOperation = 'screen'; S.rays(g, 590, 1040, 14, t * 1.5, 'rgba(255,220,150,.07)'); g.restore(); S.cloud(g, 200, 760, .6, '#ffc9a0', 0, t); S.cloud(g, 900, 700, .5, '#ffd2b0', 0, t + 3); });
  S.layer(g, cam, .3, () => { for (let i = 0; i < 4; i++) S.shape(g, () => { const x = -220 + i * 430; g.moveTo(x - 460, 1160); g.quadraticCurveTo(x - 40, 820 - (i % 2) * 70, x + 460, 1160); g.closePath(); }, i % 2 ? '#7a4a86' : '#8a5690', 9); for (let i = 0; i < 6; i++) S.alpha(g, .4, () => S.ell(g, ((i * 330 + t * 16) % 1800) - 300, 1060 + (i % 2) * 40, 280, 40, '#ffe9d6', 0)); });
  S.layer(g, cam, .6, () => {
    for (const [x, z] of [[-150, .9], [-10, .7], [1090, .72], [1230, .95]]) S.tree(g, x, 1170, z, '#3f3270', t);
    S.shape(g, () => { g.moveTo(-500, 1160); g.quadraticCurveTo(540, 1120, 1700, 1160); g.lineTo(1700, 1500); g.lineTo(-500, 1500); g.closePath(); }, '#3a2c66', 9);
    // villagers on the far bank, heads bowed towards the stream
    for (const [x, s2, f] of [[70, .8, 1], [205, .95, 1], [345, .74, 1], [745, .78, -1], [880, .98, -1], [1020, .8, -1]]) mourner(x, 1168, s2, .12 + .88 * k2, '#1f1644', f);
  });
  S.layer(g, cam, 1, () => {
    S.shape(g, () => { g.moveTo(-500, 1205); g.lineTo(1700, 1205); g.lineTo(1700, 2900); g.lineTo(-500, 2900); g.closePath(); }, '#7fd0e0', 9);
    g.save(); g.beginPath(); g.moveTo(-500, 1205); g.lineTo(1700, 1205); g.lineTo(1700, 2900); g.lineTo(-500, 2900); g.closePath(); g.clip();
    S.glow(g, 580, 1230, 520, 'rgba(255,226,160,.95)', .9); S.poly(g, [[540, 1205], [640, 1205], [760, 1900], [420, 1900]], 'rgba(255,240,190,.22)', 0);
    for (let i = 0; i < 18; i++) { const R = S.rnd(i + 11), u = (R() + t * .09) % 1, y = 1215 + u * u * 900, x = 590 + (R() - .45) * (160 + u * 760) + Math.sin(u * 6) * 30; S.alpha(g, .6, () => S.curve(g, [x - 30 - u * 50, y, x, y - 8, x + 30 + u * 50, y], '#fff', 4 + u * 6)); }
    for (let i = 0; i < 10; i++) { const R = S.rnd(i + 70), u = (R() + t * (.05 + R() * .03)) % 1, y = 1230 + u * u * 760, x = 600 + (R() - .45) * (90 + u * 620) + Math.sin(u * 7 + i) * 26; S.alpha(g, Math.min(1, u * 6) * k2, () => flower(x, y, 18 + u * 28, t * .5 + i, i % 3 ? '#ff7a8a' : '#fff3d6')); }
    g.restore();
    bank([[-500, 1215], [150, 1175], [470, 1222], [570, 1250], [520, 1340], [470, 1450], [380, 1560], [280, 1700], [240, 2000], [200, 2500], [180, 2900], [-500, 2900], [-500, 2900]], '#3f7a5c', 10);
    bank([[-500, 1262], [150, 1222], [440, 1266], [500, 1290], [462, 1352], [410, 1450], [330, 1560], [230, 1700], [180, 2000], [140, 2500], [120, 2900], [-500, 2900], [-500, 2900]], '#58a070', 0);
    bank([[1700, 1200], [1000, 1175], [690, 1222], [630, 1262], [700, 1340], [800, 1450], [930, 1540], [1060, 1650], [1100, 1900], [1150, 2500], [1200, 2900], [1700, 2900], [1700, 2900]], '#3f7a5c', 10);
    bank([[1700, 1250], [1000, 1225], [740, 1262], [700, 1290], [752, 1350], [850, 1450], [980, 1540], [1110, 1650], [1150, 1900], [1200, 2500], [1250, 2900], [1700, 2900], [1700, 2900]], '#58a070', 0);
    for (const [x, y, r] of [[560, 1400, 34], [470, 1520, 26], [770, 1420, 30], [940, 1600, 40]]) { S.ell(g, x, y, r * 1.5, r, '#7a6a90', 8); S.alpha(g, .35, () => S.ell(g, x - r * .4, y - r * .4, r * .6, r * .3, '#fff', 0)); }
    for (const [x, y] of [[30, 1420], [330, 1640], [900, 1330], [1000, 1480], [1040, 1740]]) for (let i = 0; i < 5; i++) S.curve(g, [x + i * 12, y, x + i * 14 - 10 + Math.sin(t * 2 + i + x) * 5, y - 60, x + i * 20 - 30 + Math.sin(t * 2 + i + x) * 9, y - 110], '#235a48', 8);
    // lamp, sword, crown
    lamp(150, 1372, .92, t, 1 - .75 * fall);
    S.glow(g, 305, 1080, 420, 'rgba(255,240,190,.95)', .3 + .5 * k2);
    S.ell(g, 305, 1342, 80, 18, 'rgba(20,40,40,.35)', 0); sword(305, 1340, 1.12, .035); S.ell(g, 305, 1342, 44, 12, '#2f6a50', 7);
    if (t > B[2]) { const drop = Math.min(1, fall * 1.25), bnc = Math.abs(Math.sin(seg(t, B[2] + .74, B[2] + 1.2) * 3.14)) * 30; S.ell(g, 440, 1338, 76 * drop, 13, 'rgba(20,40,40,.32)', 0); S.alpha(g, Math.min(1, fall * 6), () => crown(L(420, 440, drop), L(1010, 1330, drop * drop) - bnc, .84, L(-.6, .3, drop))); }
    // falling leaves
    for (let i = 0; i < 10; i++) { const R = S.rnd(i + 30), u = (R() + t * (.1 + R() * .06)) % 1, x = R() * 1080 + Math.sin(u * 9 + i) * 60, y = 620 + u * 900; S.at(g, x, y, 1, t * (1 + R()) + i, () => S.ell(g, 0, 0, 17, 8, i % 2 ? '#f79a4a' : '#ffd23f', 4)); }
  });
  S.layer(g, cam, 1.3, () => { trunk(-90, 2000, 1.7, '#241a48'); trunk(1190, 2050, 1.8, '#241a48'); for (let i = 0; i < 7; i++) S.ell(g, -120 + i * 220, 330 + (i % 2) * 70, 190, 130, '#2c2054', 10); });
  S.tag(g, '1805 നവംബർ 30', 680, 760, seg(t, .25, .55) * (1 - seg(t, B[1] - .15, B[1] + .05)), { size: 76, bg: '#fff', rot: -.03 });
  S.tag(g, 'മാവിലത്തോട്', 690, 760, seg(t, B[1] + .1, B[1] + .4), { size: 92, rot: .03 });
  S.finish(g, t, { vig: .3 });
};

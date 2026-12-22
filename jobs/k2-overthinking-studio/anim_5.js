const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, BADGE = "സത്യം #30";
window.renderFrame = t => {
  const cam = { x: 540, y: 1000, z: 1.0 + io(seg(t, 0, D)) * .08 };
  S.layer(g, cam, .3, () => { S.sky(g, ['#ff8d7a', '#ffb98a', '#ffe6b0']); S.glow(g, 540, 1080, 620, 'rgba(255,245,190,.85)'); S.ell(g, 540, 1080, 170, 170, '#fff4c4', 0); });
  S.layer(g, cam, .55, () => { S.shape(g, () => { g.moveTo(-300, 1180); g.bezierCurveTo(100, 1040, 300, 1180, 560, 1120); g.bezierCurveTo(820, 1060, 1000, 1170, 1400, 1080); g.lineTo(1400, 2400); g.lineTo(-300, 2400); g.closePath(); }, '#5cab8a', 0); S.palm(g, 70, 1260, 480, 60, t); S.palm(g, 1010, 1240, 430, -70, t + 1); });
  S.layer(g, cam, .8, () => { S.shape(g, () => { g.moveTo(-300, 1420); g.quadraticCurveTo(540, 1340, 1400, 1420); g.lineTo(1400, 2400); g.lineTo(-300, 2400); g.closePath(); }, '#7cc36a', 9); });
  S.layer(g, cam, 1, () => {
    const lk = seg(t, 1.7, 2);
    S.person(g, 335, 1270, 1.18, 'anu', { t, seed: 2, exp: S.mix('smug', 'laugh', .5 + .5 * Math.sin(t * 4)), look: [L(.8, 0, lk), L(.2, .1, lk)], tilt: .05 + Math.sin(t * 2) * .03, L: [-120, 270], R: [96, 170] });
    S.person(g, 745, 1255, 1.18, 'maya', { t, seed: 4, exp: 'happy', look: [L(-.8, 0, lk), .1], tilt: -.05 + Math.sin(t * 2.2 + 1) * .03, L: [-90, 150], R: [130, 270] });
    S.shape(g, () => { g.moveTo(-300, 1545); g.lineTo(1400, 1545); g.lineTo(1400, 2500); g.lineTo(-300, 2500); g.closePath(); }, '#c96a4a', 9); for (let r = 0; r < 4; r++) for (let q = 0; q < 8; q++) S.rect(g, -120 + q * 190 + (r % 2) * 95, 1615 + r * 100, 178, 88, 12, r % 2 ^ q % 2 ? '#d97c58' : '#cf7250', 0); S.rect(g, -300, 1520, 1700, 74, 16, '#ffe3bd', 9);
    S.phone(g, 545, 1440, .5, Math.sin(t * 2) * .03, h => { h.fillStyle = '#1f9d84'; h.fillRect(-134, -272, 268, 74); S.msg(h, -116, -160, 130, 90, '#fff', -1); S.text(h, 'ok', -52, -112, { size: 60, col: S.INK, stroke: 0 }); });
    S.hand(g, 455, 1460, 0, '#e0a273', 1); S.hand(g, 634, 1448, 0, '#b87849', -1);
  });
  [['ok', 200, 850, .35, '#fff'], ['hmm', 470, 715, .75, '#ffd23f'], ['പിന്നെ പറയാം', 755, 855, 1.15, '#bff0d0']].forEach(([w, x, y, a, bg], i) => S.bubble(g, w, x, y + Math.sin(t * 2 + i * 2) * 9, seg(t, a, a + .3), { size: 62, bg, tx: [40, 0, -20][i], ty: [104, 96, 104][i], rot: (i - 1) * .04 }));
  const k = seg(t, 2.7, 3); S.at(g, 545, 1075 + Math.sin(t * 9) * 9, back(k), 0, () => { S.poly(g, [[-26, -52], [26, -52], [26, 4], [58, 4], [0, 66], [-58, 4], [-26, 4]], '#ff4d5e', 8); });
  S.finish(g, t, { badge: BADGE, vig: .22, scrim: .34 });
};

const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #31';
const heart = (x, y, s, col = '#ff4d6d') => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(0, 34); g.bezierCurveTo(-64, -6, -44, -56, 0, -24); g.bezierCurveTo(44, -56, 64, -6, 0, 34); }, col, 7));
const pot = (x, y, s, r = 0) => S.at(g, x, y, s, r, () => { S.shape(g, () => { g.moveTo(-50, -190); g.bezierCurveTo(-190, -170, -170, 10, -70, 14); g.lineTo(70, 14); g.bezierCurveTo(170, 10, 190, -170, 50, -190); g.closePath(); }, '#c4623c', 9); S.ell(g, 0, -192, 56, 20, '#a34c2c', 8); S.rect(g, -34, -198, 68, 11, 5, INK, 0); g.globalAlpha = .3; S.ell(g, -74, -120, 22, 44, '#fff', 0, INK, .3); g.globalAlpha = 1; for (let i = 0; i < 6; i++) S.ell(g, -100 + i * 40, -70, 8, 8, '#ffd98a', 0); });
const lantern = (x, y, r, t) => { S.line(g, [[x, y - 500], [x, y - r]], INK, 5); S.glow(g, x, y, r * 3, 'rgba(255,210,110,.9)', .75 + .25 * Math.sin(t * 3 + x)); S.star5(g, x, y, r, '#ff5d5d', 8, Math.sin(t * 1.2 + x) * .06); S.star5(g, x, y, r * .55, '#ffe08a', 0, Math.sin(t * 1.2 + x) * .06); };
const night = (cam, t) => { S.layer(g, cam, .2, () => { S.sky(g, ['#14164a', '#2c2f7c', '#5a4a9c']); S.stars(g, t, 44, 5, -100, 200, 1300, 1000); }); };
const shawl = h => { S.shape(h, () => { h.moveTo(-60, 6); h.bezierCurveTo(-150, 20, -170, 90, -160, 250); h.lineTo(-40, 330); h.quadraticCurveTo(-24, 160, 0, 90); h.quadraticCurveTo(24, 160, 40, 330); h.lineTo(160, 250); h.bezierCurveTo(170, 90, 150, 20, 60, 6); h.quadraticCurveTo(0, 70, -60, 6); }, '#e5383b', 8); for (let i = 0; i < 4; i++) for (const d of [-1, 1]) S.ell(h, d * (104 - i * 8), 90 + i * 52, 9, 9, '#ffd23f', 0); for (let i = 0; i < 5; i++) for (const d of [-1, 1]) S.line(h, [[d * (50 + i * 24), 322 - i * 14], [d * (50 + i * 24), 348 - i * 14]], '#ffd23f', 6); };
window.renderFrame = t => {
  const m = 1.35, no = 2.9, cam = { x: 540, y: 1010, z: 1.03 + io(seg(t, 0, D)) * .09 }; night(cam, t);
  S.layer(g, cam, .5, () => { S.house(g, 830, 1330, 1.0, { lit: 1, wall: '#e8d8f0', roof: '#b84a5a' }); S.palm(g, 80, 1340, 560, 60, t, '#1f6a5a'); });
  S.layer(g, cam, .75, () => { S.lights(g, -80, 640, 1160, 660, 110, 12, t); lantern(190, 845, 92, t); });
  S.layer(g, cam, 1, () => {
    S.glow(g, 540, 1400, 640, 'rgba(255,190,90,.6)', .8);
    S.person(g, 560, 1235, 1.32, 'kid', { t, seed: 3, exp: t < no ? S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 5)) : S.mix('happy', 'think', seg(t, no, no + .3) - seg(t, no + .8, no + 1.1)), look: t < no ? [-.5, .9] : [.5, -.4], tilt: Math.sin(t * 1.8) * .04, L: [-150, 214], R: [130, 226], frontArms: 1, under: 'rgba(255,190,90,.6)' });
    S.rect(g, -300, 1520, 1700, 1100, 0, '#8a4a3a', 10); S.rect(g, -300, 1490, 1700, 64, 14, '#b9694c', 10);
    pot(330, 1500, 1.15, -.5 * io(seg(t, .15, .8)) );
    for (let i = 0; i < 16; i++) { const u = seg(t, .35 + i * .06, .9 + i * .06); if (u > 0) S.coin(g, L(410, 470 + (i * 67) % 440, u), L(1340, 1488 - (i % 3) * 16, u) - Math.sin(u * Math.PI) * 130, 27, u * 9 + (u >= 1 ? 0 : t * 6)); }
  });
  if (t > m) S.at(g, 880, 1010, back(seg(t, m, m + .3)), .05 + Math.sin(t * 3) * .02, () => S.text(g, '₹200', 0, 0, { size: 124, col: '#ffd23f' })); S.burst(g, 862, 1010, t, m + .05, '#fff', 14, 210);
  if (t > no + .7) heart(860, 1190 + Math.sin(t * 4) * 8, back(seg(t, no + .7, no + 1)) * 1.3);
  S.finish(g, t, { vig: .42, scrim: .3 });
};

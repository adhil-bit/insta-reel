const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK; const MIRA = { wear: { hs: 'pony', top: '#e8d9a8', top2: '#c9b67c', legs: '#8a6a45' }, hat: 'sun', sleeve: 1 };
window.renderFrame = t => {
  const cam = { x: 540, y: 1000, z: 1 + io(seg(t, 0, D)) * .07 };
  S.layer(g, cam, .3, () => { S.sky(g, ['#1f7f8c', '#4fb8a4', '#f5e2a0']); S.rays(g, 540, 1080, 16, t); });
  S.layer(g, cam, 1, () => {
    S.seal(g, 540, 1075, .98, Math.sin(t * 1.4) * .03, { lit: i => .5 + .5 * Math.sin(t * 4 - i), seed: 0 });
    S.person(g, 200, 1390, 1.02, 'maya', { t, seed: 3, ...MIRA, exp: 'think', look: [.8, -.5], R: [96, 44 + Math.sin(t * 2) * 6], L: [-110, 260], frontArms: 1 });
    S.person(g, 885, 1420, .98, 'kid', { t, seed: 6, exp: S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 4)), look: [-.8, -.4], L: [-200, -90 + Math.sin(t * 6) * 16], R: [120, 250] });
    S.rect(g, -300, 1660, 1700, 900, 0, '#b8704a', 9); S.rect(g, -300, 1630, 1700, 60, 14, '#e09a68', 9);
  });
  [['പേര്?', 215, 800, .3, '#fff'], ['കണക്ക്?', 540, 725, .7, '#ffd23f'], ['കഥ?', 850, 830, 1.1, '#bff0d0']].forEach(([w, x, y, a, bg], i) => S.bubble(g, w, x, y + Math.sin(t * 2 + i * 2) * 9, seg(t, a, a + .3), { size: 70, bg, tx: [0, 0, 20][i], ty: [116, 100, 116][i], rot: (i - 1) * .04 }));
  S.finish(g, t, { vig: .22 });
};

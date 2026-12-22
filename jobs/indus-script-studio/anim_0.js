const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK; const MIRA = { wear: { hs: 'pony', top: '#e8d9a8', top2: '#c9b67c', legs: '#8a6a45' }, hat: 'sun', sleeve: 1 };
window.renderFrame = t => {   // torch-lit find
  const q = 4.35, fl = .85 + .15 * Math.sin(t * 11) * Math.sin(t * 7), cam = { x: 540, y: 1000, z: 1.12 - io(seg(t, 0, 2)) * .08 + io(seg(t, q, D)) * .12 };
  S.layer(g, cam, .35, () => { S.sky(g, ['#2a1430', '#5a2c3c', '#8a4a3a']); for (let r = 0; r < 14; r++) for (let k = 0; k < 9; k++) S.rect(g, -160 + k * 170 + (r % 2) * 85, 300 + r * 112, 160, 102, 14, ['rgba(255,170,90,.10)', 'rgba(255,170,90,.05)', 'rgba(20,0,20,.10)'][(r * 3 + k) % 3], 0); });
  S.layer(g, cam, .8, () => { S.glow(g, 330, 1010, 780, 'rgba(255,170,70,.75)', fl); });
  S.layer(g, cam, 1, () => {
    S.seal(g, 360, 965, 1.28, -.05 + Math.sin(t * .8) * .012, { lit: i => seg(t, .5 + i * .34, .8 + i * .34) * (t > 2.6 ? .55 + .45 * Math.sin(t * 5 - i) : 1), seed: 0 });
    for (let i = 0; i < 22; i++) { const u = (t * .22 + i * .137) % 1; S.alpha(g, .7 * (1 - u), () => S.ell(g, 60 + (i * 173) % 960 + Math.sin(t + i) * 20, 1500 - u * 900, 4, 4, '#ffd98a', 0)); }
    S.person(g, 800, 1330, 1.28, 'maya', { t, seed: 3, ...MIRA, exp: t < q ? S.mix('happy', 'shock', seg(t, .3, .7) - seg(t, 2.4, 3) * .4) : 'think', look: t < q ? [-1, -.25 + Math.sin(t * 2) * .2] : [Math.sin(t * 2) * .3, -.3], tilt: -.06 + seg(t, q, q + .4) * .12, L: [-190, 90 + Math.sin(t * 2) * 10], R: [130, 280], frontArms: 1, under: 'rgba(255,170,70,.5)' });
  });
  S.layer(g, cam, 1.15, () => { S.shape(g, () => { g.moveTo(-300, 1620); g.quadraticCurveTo(300, 1530, 700, 1610); g.quadraticCurveTo(1000, 1660, 1500, 1580); g.lineTo(1500, 2500); g.lineTo(-300, 2500); }, '#7a4632', 9); for (let i = 0; i < 9; i++) S.ell(g, 40 + i * 130, 1700 + (i % 3) * 50, 26 + (i % 3) * 10, 16, '#95603f', 6); });
  const k = seg(t, q, q + .3); if (k > 0) { S.at(g, 850, 745, back(k), Math.sin(t * 3) * .08, () => S.text(g, '?', 0, 0, { size: 210, col: '#ffd23f' })); S.burst(g, 850, 740, t, q, '#ffd23f', 12, 140); }
  S.finish(g, t, { vig: .5, scrim: .3 });
};

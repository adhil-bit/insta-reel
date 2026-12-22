const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK; const MIRA = { wear: { hs: 'pony', top: '#e8d9a8', top2: '#c9b67c', legs: '#8a6a45' }, hat: 'sun', sleeve: 1 };
window.renderFrame = t => {   // the prize nobody has claimed
  const dol = 4.1, no = 6.35, cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, dol - .4, dol + .4)) * .06 };
  S.layer(g, cam, .3, () => { S.sky(g, ['#3a1464', '#7a2a8c', '#d8578a']); S.rays(g, 540, 1080, 20, t * 2, 'rgba(255,220,140,.10)'); });
  S.layer(g, cam, .6, () => { for (const [x, d] of [[-120, 1], [1200, -1]]) S.shape(g, () => { g.moveTo(x - 260, -200); g.lineTo(x + 260, -200); g.quadraticCurveTo(x + 200 * d, 700, x + 190 * d + Math.sin(t) * 10, 1500); g.lineTo(x - 260 * d, 1500); g.closePath(); }, '#c22f4c', 9); });
  S.layer(g, cam, 1, () => {
    S.rect(g, -300, 1400, 1700, 1200, 0, '#6a3560', 9); S.rect(g, 250, 1290, 580, 130, 20, '#ffd86b', 9); S.rect(g, 330, 1190, 420, 110, 18, '#ffe59a', 9);
    // chest of dollars
    const op = out(seg(t, dol - .3, dol + .1)); S.glow(g, 540, 1040, 480, 'rgba(255,225,120,.9)', .4 + op * .6);
    if (op > 0) for (let i = 0; i < 26; i++) { const u = (t * .7 + i * .13) % 1, a = -Math.PI * (.15 + .7 * ((i * 37) % 26) / 26); S.coin(g, 540 + Math.cos(a) * u * 480, 1080 + Math.sin(a) * u * 520 + u * u * 420, 26, t * 7 + i); }
    S.rect(g, 390, 1060, 300, 140, 16, '#a5562f', 10); S.at(g, 540, 1064, 1, -op * .16, () => { S.shape(g, () => { g.moveTo(-160, 0 - op * 70); g.quadraticCurveTo(0, -130 - op * 70, 160, 0 - op * 70); g.closePath(); }, '#c46a3c', 10); }); S.rect(g, 512, 1050, 56, 60, 10, '#ffd23f', 8);
    // hopefuls
    S.person(g, 170, 1240, .86, 'uncle', { t, seed: 6, exp: t > no ? 'sad' : 'happy', look: [.9, -.2], L: [-120, 260], R: [t > no ? 120 : 205, t > no ? 260 : -110 + Math.sin(t * 7) * 20], legs: 'stand' });
    S.person(g, 915, 1240, .86, 'maya', { t, seed: 3, ...MIRA, exp: t > no ? 'think' : 'happy', look: [-.9, -.2], L: [t > no ? -120 : -205, t > no ? 260 : -110 + Math.sin(t * 7 + 1) * 20], R: [120, 260], legs: 'stand' });
  });
  S.tag(g, '2025', 540, 720, seg(t, .35, .65) * (1 - seg(t, dol - .3, dol - .05)), { size: 130 });
  if (t > dol) S.at(g, 540, 730, back(seg(t, dol, dol + .3)), -.03, () => S.text(g, '$1,000,000', 0, 0, { size: 158, col: '#ffd23f', max: 860 }));
  S.stamp(g, 'ആരും നേടിയിട്ടില്ല', 540, 925, t, no, { size: 78 });
  S.finish(g, t, { vig: .3 });
};

const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
window.renderFrame = t => {   // carving one seal -> a rain of seals -> ~400 signs
  const r = 1.9, w = 4.1;
  if (t < w) {
    const rain = seg(t, r, w), cam = { x: 540, y: 1000, z: 1.12 - io(rain) * .1 }, hit = Math.max(0, Math.sin(t * 9));
    S.layer(g, cam, .4, () => { S.sky(g, ['#1f6f7a', '#3a9c94', '#a9dcae']); S.rays(g, 540, 1000, 16, t); });
    S.layer(g, cam, .9, () => { for (let i = 0; i < 34; i++) { const s0 = r + (i * .37 % 1) * 1.6, u = t - s0; if (u < 0) continue; const x = 70 + (i * 211) % 950, y = Math.min(420 + u * u * 1500, 1360 - (i % 5) * 60 - Math.floor(i / 7) * 34 + 0); S.seal(g, x, y, .36, Math.sin(i * 7) * .5 + (y < 1100 ? t * 2 : 0), { seed: i, noBull: i % 3 === 0 }); } });
    S.layer(g, cam, 1, () => {
      S.person(g, 560, 1120, 1.1, 'appuppan', { t, seed: 4, wear: { hs: 'bald', glasses: 0, top: '#f7ead0', top2: '#dcc79c' }, exp: rain > .1 ? 'shock' : 'calm', look: rain > .1 ? [Math.sin(t * 6) * .8, -.8] : [-.3, 1], L: [-30, 268], R: [96, 210 - hit * 40], frontArms: 1 });
      S.rect(g, -200, 1440, 1500, 900, 0, '#8a4d33', 9); S.rect(g, -200, 1400, 1500, 60, 12, '#b8704a', 9);
      S.seal(g, 500, 1330, .46, -.05, { lit: i => seg(t, .2 + i * .3, .4 + i * .3) });
      S.line(g, [[660, 1330 - hit * 44], [560, 1300]], INK, 26); S.line(g, [[660, 1330 - hit * 44], [560, 1300]], '#c9c3d6', 14); if (hit > .9) S.burst(g, 540, 1300, .2, 0, '#fff', 8, 60);
    });
    S.finish(g, t, { vig: .24 });
  } else {
    const u = t - w; S.sky(g, ['#7a2a3e', '#c4503f', '#f09a5a']); S.rays(g, 540, 1000, 18, t, 'rgba(255,255,255,.07)');
    for (let i = 0; i < 30; i++) { const q = i % 5, r2 = Math.floor(i / 5), k = back(seg(u, i * .022, i * .022 + .2)), n = i + Math.floor(t * 5 + i * .7); if (k <= 0 || r2 === 3) continue; S.at(g, 156 + q * 192, 960 + r2 * 186, k, 0, () => { S.rect(g, -80, -76, 160, 160, 24, '#f2d9a8', 8); const f = Math.abs(Math.cos((t * 5 + i * .7) % 1 * Math.PI)); g.scale(1, Math.max(.15, f)); S.sign(g, n, 0, 4, 1.25, '#6b3216', 10); }); }
    S.at(g, 540, 760, back(seg(u, .1, .45)), -.03, () => { S.text(g, '~' + Math.round(L(0, 400, out(seg(u, .1, 1.1)))), 0, 0, { size: 210, col: '#ffd23f' }); });
    S.finish(g, t, { vig: .26, fade: 1 - seg(u, 0, .14) });
  }
};

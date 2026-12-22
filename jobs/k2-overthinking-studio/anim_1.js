const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, BADGE = "സത്യം #30";
window.renderFrame = t => {
  const ok = 3.55, q1 = 4.35, q2 = 5.2, sh = S.shake(t, ok, 18), cold = io(seg(t, ok, ok + .7));
  const cam = { x: 540 + sh[0], y: 1000 + sh[1], z: 1.02 + io(seg(t, 0, ok)) * .06 + io(seg(t, q1, D)) * .1 };
  S.layer(g, cam, .4, () => {
    S.sky(g, [S.mixCol('#ff9a76', '#4b5fae', cold), S.mixCol('#ffc48a', '#7b86cf', cold), S.mixCol('#ffe0ad', '#a9a5de', cold)]);
    for (let i = 0; i < 12; i++) S.ell(g, 60 + (i * 211) % 1100, 330 + (i * 317) % 1500, 60 + (i % 4) * 22, 60 + (i % 4) * 22, 'rgba(255,255,255,.07)', 0);
  });
  S.layer(g, cam, .9, () => {   // Anu, right
    const e = t < 1 ? S.EXP.happy : t < ok ? S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 3)) : S.mix(S.mix('calm', 'shock', seg(t, ok, ok + .15)), 'worry', seg(t, ok + .5, ok + 1));
    const bite = seg(t, q2, q2 + .4);
    S.person(g, 775, 1190, 1.42, 'anu', { t, seed: 3, exp: t < ok ? S.mix('happy', 'calm', .3 + .3 * Math.sin(t * 2)) : e, look: t < q1 ? [-1, .35] : [L(-1, -.2, seg(t, q1, q1 + .3)), -.5], tilt: L(-.03, .07, cold), L: [-150, 250], R: [L(130, 62, bite), L(280, -26, bite)], rotR: L(0, -.9, bite), sweat: t > q2 });
  });
  S.layer(g, cam, 1, () => {   // sofa in front of her: grounds the figure
    const col = S.mixCol('#e8574f', '#5a4aa8', cold), d2 = S.mixCol('#c8433f', '#483a8c', cold);
    S.rect(g, 330, 1560, 1100, 900, 70, col, 10); S.rect(g, 420, 1610, 420, 800, 60, d2, 0); S.rect(g, 880, 1610, 420, 800, 60, d2, 0); S.rect(g, -300, 1650, 760, 900, 80, col, 10);
  });
  S.layer(g, cam, 1.1, () => {   // big phone, left
    const lines = Math.min(7, Math.floor(seg(t, .15, 2.7) * 7.99)), grow = seg(t, .15, 2.7);
    S.phone(g, 300, 1060 + Math.sin(t * 1.6) * 6, 1.22, -.07 + sh[0] * .002, h => {
      h.fillStyle = '#1f9d84'; h.fillRect(-134, -272, 268, 74); S.ell(h, -92, -228, 22, 22, '#ffc233', 0); S.rect(h, -58, -238, 110, 16, 8, 'rgba(255,255,255,.85)', 0);
      const hh = 46 + grow * 236; S.msg(h, -86, -170, 206, hh, '#b8f0c8', 1);
      for (let i = 0; i <= lines; i++) { const y = -146 + i * 34; if (y > -170 + hh - 14) break; S.rect(h, -66, y, i === lines ? 60 + (t * 160) % 90 : 150 - (i * 37) % 60, 13, 6, '#3d8f66', 0); }
      if (t > 2.75 && t < ok) { S.msg(h, -120, 136, 96, 52, '#fff', -1); for (let i = 0; i < 3; i++) S.ell(h, -96 + i * 24, 162 - Math.max(0, Math.sin(t * 9 - i)) * 8, 7, 7, '#9b93ad', 0); }
      if (t >= ok) { const k = back(seg(t, ok, ok + .25)); h.save(); h.translate(-120, 190); h.scale(k, k); S.msg(h, 0, -56, 126, 78, '#fff', -1); S.text(h, 'ok', 62, -14, { size: 52, col: S.INK, stroke: 0 }); h.restore(); }
    });
    if (t > ok) { const k = seg(t, ok + .1, ok + .5); g.save(); g.setLineDash([900 * k, 900]); g.beginPath(); g.ellipse(226, 1272, 118, 80, -.1, -1.2, 5.3); g.strokeStyle = '#ff4d4d'; g.lineWidth = 13; g.lineCap = 'round'; g.stroke(); g.restore(); }
  });
  S.layer(g, cam, 1.3, () => {
    S.bubble(g, 'ദേഷ്യമാണോ?', 640, 715, seg(t, q1, q1 + .3), { size: 62, bg: '#ffd23f', tx: 110, ty: 112, rot: -.04 + Math.sin(t * 2) * .015 });
    S.bubble(g, 'തെറ്റ് പറഞ്ഞോ?', 690, 1285, seg(t, q2, q2 + .3), { size: 58, bg: '#ff8e84', tx: 120, ty: -118, rot: .03 + Math.sin(t * 2 + 1) * .015 });
  });
  S.finish(g, t, { badge: BADGE, vig: .34 });
};

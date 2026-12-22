const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, BADGE = "സത്യം #30";
window.renderFrame = t => {
  const chew = 3.2, k = io(seg(t, chew - .3, chew + 1.2)), cold = io(seg(t, 1, 6)), sp = t * 5 + k * (t - chew) * 3, cam = { x: 540, y: 1010, z: 1.08 - io(seg(t, 0, 2)) * .06 + io(seg(t, 5.2, D)) * .1, r: Math.sin(t * 2) * .006 };
  S.layer(g, cam, .3, () => { S.sky(g, [S.mixCol('#ffb14a', '#39406f', cold), S.mixCol('#ffd07a', '#5a5f94', cold), S.mixCol('#ffeab8', '#8e8fbb', cold)]); });
  S.layer(g, cam, .5, () => {   // sun sinks behind a growing cloud
    const sy = 760 + cold * 90; S.glow(g, 830, sy, 330, 'rgba(255,240,160,.8)', 1 - cold * .8); S.ell(g, 830, sy, 96, 96, S.mixCol('#fff0a0', '#c9c1b0', cold), 8); const m = L(.9, -.9, cold); for (const d of [-32, 32]) S.ell(g, 830 + d, sy - 14, 8, 12, S.INK, 0); S.curve(g, [792, sy + 30 - m * 9, 830, sy + 30 + m * 26, 868, sy + 30 - m * 9], S.INK, 9);
    S.alpha(g, cold * 1.3, () => { S.cloud(g, L(1300, 850, cold), 830, .95, '#59598a', 9, t); S.cloud(g, L(-300, 170, cold), 770, .7, '#6a6a9b', 9, t + 2); });
    if (cold > .55) S.alpha(g, (cold - .55) * 2.2, () => { for (let i = 0; i < 46; i++) { const x = (i * 97) % 1200 - 60, y = ((i * 211 + t * 1300) % 1300) + 760; S.line(g, [[x, y], [x - 10, y + 46]], 'rgba(200,220,255,.6)', 5); } });
  });
  S.layer(g, cam, .75, () => { S.shape(g, () => { g.moveTo(-300, 1500); g.quadraticCurveTo(540, 1400, 1400, 1500); g.lineTo(1400, 2400); g.lineTo(-300, 2400); g.closePath(); }, S.mixCol('#7cc36a', '#4b5b78', cold), 9); });
  S.layer(g, cam, 1, () => {
    const X = 470, Y = 1030, R = 345, a0 = -sp * .5;
    S.poly(g, [[X - 30, Y], [X - 250, 1560], [X - 180, 1560], [X, Y + 60], [X + 180, 1560], [X + 250, 1560], [X + 30, Y]], '#8a5a45', 9);
    S.ell(g, X, Y, R, R, 'rgba(255,255,255,.14)', 0); S.ell(g, X, Y, R, R, null, 46); S.ell(g, X, Y, R, R, null, 30, S.mixCol('#ff6f59', '#b05a86', cold)); for (let i = 0; i < 10; i++) { const a = a0 + i / 10 * 6.283; S.line(g, [[X + Math.cos(a) * (R - 24), Y + Math.sin(a) * (R - 24)], [X + Math.cos(a) * (R + 14), Y + Math.sin(a) * (R + 14)]], S.INK, 9); }
    for (let i = 0; i < 5; i++) { const a = a0 + i / 5 * 6.283 + .3; S.at(g, X + Math.cos(a) * R, Y + Math.sin(a) * R, 1, a + 1.57, () => { S.rect(g, -58, -40, 116, 80, 30, i % 2 ? '#fff' : '#ffd23f', 7); S.text(g, i % 2 ? 'ok' : 'ok?', 0, 4, { size: 48, col: S.INK, stroke: 0 }); }); }
    S.person(g, X - 10, Y - 104 - Math.abs(Math.sin(sp)) * 12, .7, 'anu', { t, seed: 2, exp: S.mix('worry', 'tired', k), look: [.8, .1], lean: .1, legs: 'run', ph: sp, L: [-70 + Math.sin(sp) * 90, 190 - Math.abs(Math.sin(sp)) * 40], R: [70 - Math.sin(sp) * 90, 190 - Math.abs(Math.sin(sp)) * 40], sweat: 1 });
  });
  S.tag(g, 'ഒരേ ചിന്ത', 835, 720, seg(t, chew, chew + .3), { size: 62, rot: -.05 });
  const mk = seg(t, .5, .85); if (mk > 0) S.at(g, 925, 1130, back(mk), 0, () => { const lv = L(.92, .14, cold); S.rect(g, -36, -190, 72, 380, 36, '#fff', 8); g.save(); g.beginPath(); g.roundRect(-28, -182, 56, 364, 28); g.clip(); S.rect(g, -30, 184 - 368 * lv, 60, 370, 0, S.mixCol('#ff5d73', '#ffd23f', lv), 0); g.restore(); S.text(g, 'സന്തോഷം', -14, 232, { size: 44 }); });
  S.finish(g, t, { badge: BADGE, vig: .3 + cold * .1 });
};

const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK; const MIRA = { wear: { hs: 'pony', top: '#e8d9a8', top2: '#c9b67c', legs: '#8a6a45' }, hat: 'sun', sleeve: 1 };
window.renderFrame = t => {   // five signs only; no bilingual stone; no key
  const two = 4.0, key = 6.55;
  const sh = S.shake(t, key, 18), cam = { x: 540 + sh[0], y: 1000 + sh[1], z: 1.03 + io(seg(t, 0, D)) * .06 };
  S.layer(g, cam, .3, () => { S.sky(g, ['#232a63', '#3c4a9a', '#7f86d0']); S.rays(g, 540, 1000, 14, t, 'rgba(255,255,255,.045)'); });
  if (t < two) S.layer(g, cam, 1, () => {
    const o = io(seg(t, two - .25, two)); g.translate(-1200 * o, 0);
    S.rect(g, 90, 860, 900, 300, 40, '#e9c993', 10); S.rect(g, 110, 880, 860, 260, 28, '#f3dbad', 0);
    const f = L(0, 4, seg(t, 1.1, 3.1)), cx = 210 + f * 165;
    for (let i = 0; i < 5; i++) { S.sign(g, i * 5 + 2, 210 + i * 165, 1005, 1.7, '#7a3b1c', 9); const k = seg(t, 1.1 + i * .5, 1.35 + i * .5); if (k > 0) S.at(g, 210 + i * 165, 800, back(k), 0, () => { S.ell(g, 0, 0, 46, 46, '#ffd23f', 8); S.text(g, String(i + 1), 0, 5, { size: 60, col: INK, stroke: 0 }); }); }
    S.magnify(g, cx, 1010, 128, -.4, h => { h.fillStyle = '#fff0cf'; h.fillRect(0, 700, 1200, 600); S.at(h, cx, 1010, 1.5, 0, () => { for (let i = 0; i < 5; i++) S.sign(h, i * 5 + 2, 210 + i * 165 - cx, -4, 1.7, '#d8380f', 10); }); });
  });
  if (t > two - .1 && t < key) S.layer(g, cam, 1, () => { const u = t - two; g.translate(1200 * (1 - out(seg(u, -.1, .3))), 0);
    S.shape(g, () => { g.moveTo(330, 740); g.lineTo(730, 700); g.quadraticCurveTo(790, 710, 786, 780); g.lineTo(760, 1290); g.quadraticCurveTo(540, 1350, 316, 1300); g.lineTo(300, 800); g.quadraticCurveTo(300, 750, 330, 740); }, 'rgba(190,200,255,.16)', 0); g.save(); g.setLineDash([34, 26]); g.lineDashOffset = -t * 60; S.shape(g, () => { g.moveTo(330, 740); g.lineTo(730, 700); g.quadraticCurveTo(790, 710, 786, 780); g.lineTo(760, 1290); g.quadraticCurveTo(540, 1350, 316, 1300); g.lineTo(300, 800); g.quadraticCurveTo(300, 750, 330, 740); }, null, 10, '#fff'); g.restore();
    S.alpha(g, .75, () => { for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) S.sign(g, i * 3 + r * 4, 380 + i * 80, 810 + r * 90, .8, '#fff', 8); S.line(g, [[330, 980], [760, 965]], '#fff', 7, [20, 16]); S.text(g, 'അ ആ ഇ ഈ', 545, 1070, { size: 84, stroke: 0 }); S.text(g, 'ക ഖ ഗ ഘ', 545, 1190, { size: 84, stroke: 0 }); });
    const k = seg(u, 1.5, 1.8); if (k > 0) { S.line(g, [[330, 760], [330 + 420 * out(k), 760 + 520 * out(k)]], INK, 48); S.line(g, [[330, 760], [330 + 420 * out(k), 760 + 520 * out(k)]], '#ff4d5e', 30); const k2 = seg(u, 1.7, 2); if (k2 > 0) { S.line(g, [[750, 760], [750 - 420 * out(k2), 760 + 520 * out(k2)]], INK, 48); S.line(g, [[750, 760], [750 - 420 * out(k2), 760 + 520 * out(k2)]], '#ff4d5e', 30); } }
    S.person(g, 900, 1420, .9, 'maya', { t, seed: 3, ...MIRA, exp: S.mix('think', 'sad', seg(u, 1.6, 2)), look: [-1, -.4], L: [-130, 270], legs: 'stand' });
  });
  if (t >= key) S.layer(g, cam, 1, () => { const u = t - key, k = back(seg(u, 0, .3)); S.at(g, 540, 1040, k, Math.sin(u * 22) * .06 * (1 - seg(u, .2, 1)), () => { S.shape(g, () => { g.moveTo(-120, -90); g.lineTo(-120, -190); g.bezierCurveTo(-120, -350, 120, -350, 120, -190); g.lineTo(120, -90); }, null, 74); g.beginPath(); g.moveTo(-120, -90); g.lineTo(-120, -190); g.bezierCurveTo(-120, -350, 120, -350, 120, -190); g.lineTo(120, -90); g.strokeStyle = '#cfd4e6'; g.lineWidth = 50; g.stroke(); S.rect(g, -210, -110, 420, 360, 50, '#ffc233', 11); S.rect(g, -186, -86, 120, 312, 34, 'rgba(255,255,255,.3)', 0); S.ell(g, 0, 40, 46, 46, INK, 0); S.poly(g, [[-24, 60], [24, 60], [40, 160], [-40, 160]], INK, 0); }); S.burst(g, 540, 1040, t, key + .05, '#ffd23f', 16, 330); });
  S.stamp(g, 'താക്കോൽ ഇല്ല', 540, 1250, t, key + .35, { size: 96 });
  S.finish(g, t, { vig: .32 });
};

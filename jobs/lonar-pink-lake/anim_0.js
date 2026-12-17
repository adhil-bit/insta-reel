// HOOK · the green crater lake is on the paper at frame 1; at the word "pink" the colour floods across it with a shake.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const GREEN = [108, 143, 78], PINK = [222, 104, 134], TX = 1.5;
const S = NBX.scene({ seed: 51 });
S.cam([[0, 540, 1030, 1.0], [TX, 540, 1050, 1.05], [TX + 0.45, 540, 1080, 1.09, 'out'], [D, 540, 1080, 1.12]]); S.shake(TX, 14, 0.4);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [820, 720, 100, 100] }, NB.GOLD, 0.55, { t0: -1, dur: 0.6 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 690, speed: 36 }));
far.ridge(1010, 90, 'rgba(70,100,80,0.28)', { seed: 6, t0: -1 });
let C; mid.ink(-2.2, 0.3, b => { C = NBX.crater(b, 540, 1120, 1.08); });
mid.live((g, t) => { const [x, y, rx, ry] = C.lake, u = cl((t - TX) / 0.9);
  NBX.pool(g, x, y, rx, ry, NBX.mixCol(GREEN, GREEN, 0), 0.92, t);
  if (u > 0) { g.save(); g.beginPath(); g.arc(x - rx * 0.7, y, rx * 2.1 * NBX.eout(u), 0, 6.283); g.clip(); NBX.pool(g, x, y, rx, ry, NBX.mixCol(PINK, PINK, 0), 0.96, t); g.restore(); }
  NBX.ripples(g, x, y + 10, rx * 1.2, t, { col: 'rgba(255,255,255,0.7)' }); NBX.burst(g, x, y, 330, cl((t - TX) / 0.5), { n: 16, col: '#de6886' }); });
mid.ink(0.4, 1.0, b => { NBX.person(b, 230, 1330, 130, { pose: 'point', kind: 'pants' }); NBX.person(b, 150, 1340, 118, { kind: 'woman' }); }, { pivot: [190, 1335], fn: t => ({ dy: t > TX && t < TX + 0.5 ? -14 * Math.abs(Math.sin((t - TX) * 12)) : 0 }), pen: false });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'പച്ച', 300, 740, cl((t - 0.2) / 0.25) * (1 - cl((t - TX) / 0.2)), { size: 60 });
  NBX.stamp(g, 'പിങ്ക്!', 300, 760, t, TX + 0.15, { size: 104, col: '#d1456b', rot: -0.1 });
  NBX.roll(g, '2020', 790, 1400, cl((t - 0.4) / 0.9), { size: 96 });
  NBX.ticks(g, 0, 6, t);
}); };

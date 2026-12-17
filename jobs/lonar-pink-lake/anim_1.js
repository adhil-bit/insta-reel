// A rock from the sky: the meteor streaks in, the ground shakes, the crater is brushed in where it hit, and the lake fills.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 52 });
const HIT = D * 0.3; S.cam([[0, 600, 980, 1.0], [HIT, 560, 1060, 1.08], [D, 540, 1100, 1.15]]); S.shake(HIT, 26, 0.6);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.live((g, t) => { for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(60,50,40,${0.25 + 0.25 * Math.sin(t * 2 + i)})`; g.beginPath(); g.arc(60 + (i * 197) % 980, 620 + (i * 83) % 260, 3, 0, 6.283); g.fill(); } });
far.ridge(1090, 100, 'rgba(70,100,80,0.26)', { seed: 9 });
mid.wash({ e: [540, 1250, 620, 120] }, NB.BROWN, 0.3, { t0: 0, dur: 0.8 });
mid.ink(-0.4, 0.4, b => NBX.ground(b, -200, 1280, 1190, { tufts: 9, stones: 4 }), { fn: t => ({ a: 1 - cl((t - HIT) / 0.3) }), pen: false });
let C; mid.ink(HIT + 0.05, HIT + 1.2, b => { C = NBX.crater(b, 540, 1210, 1.2); b.line(-200, 1196, 150, 1200, { w: 6 }); b.line(930, 1200, 1280, 1196, { w: 6 }); }, { ghost: 0 });
mid.live((g, t) => {
  const u = cl(t / HIT), e = u * u, x = NBX.mix(1010, 540, e), y = NBX.mix(610, 1190, e);
  if (u < 1) NBX.meteor(g, x, y, Math.atan2(1190 - 610, 540 - 1010), 1.1, t);
  NBX.splat(g, 540, 1190, 520, cl((t - HIT) / 0.5), { col: '#8a6a4a', a: 0.75 * (1 - cl((t - HIT - 0.4) / 0.5)), n: 34, seed: 4 });
  NBX.burst(g, 540, 1190, 420, cl((t - HIT) / 0.5), { n: 18, w: 9 });
  const [lx, ly, rx, ry] = C.lake; NBX.pool(g, lx, ly, rx, ry, 'rgb(108,143,78)', 0.92 * NBX.eio(cl((t - D * 0.62) / 0.8)), t);
  NBX.steam(g, 540, 1150, 1.6, t, { a: cl((t - HIT - 0.2) / 0.3) * (1 - cl((t - D * 0.6) / 0.5)), n: 4, h: 260 });
  NBX.tag(g, 'ഉൽക്ക', 700, 740, cl((t - 0.15) / 0.2) * (1 - cl((t - HIT) / 0.2)), { size: 50 });
  NBX.tag(g, 'ലോണാർ', 250, 960, cl((t - D * 0.55) / 0.3), { size: 54 });
  NBX.tag(g, 'തടാകം', 800, 1000, cl((t - D * 0.75) / 0.3), { to: [lx + 60, ly], size: 44, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };

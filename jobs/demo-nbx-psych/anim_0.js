// HOOK · recipe "Object Hero": one big object already on the paper at frame 1, the number rolls in, the camera snaps to the one detail that matters.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 21, wipeOut: true });
S.cam([[0, 540, 1010, 1.0], [1.25, 540, 1010, 1.02], [1.7, 610, 1040, 1.1, 'out'], [D, 600, 1040, 1.13]]); S.shake(1.3, 10, 0.35);
const back = S.layer(0.5), mid = S.layer(1), m = { pivot: [540, 1010], sway: 0.012, bob: 6, hz: 0.35, t1: 0.9 };
back.wash({ e: [540, 1010, 430, 250] }, NB.GOLD, 0.3, { t0: -1, dur: 0.6 });
back.live((g, t) => { for (let i = 0; i < 7; i++) { const ph = ((t * 0.13 + i * 0.37) % 1), x = 110 + ((i * 397) % 860), y = 560 + ph * 1000; NBX.coin(g, x, y, 30 + (i % 3) * 6, t * 2.2 + i * 1.3, { a: 0.55 * Math.sin(Math.PI * ph) }); } });
let T; mid.ink(-1.6, 0.35, b => { T = NBX.ticket(b, 540, 1010, 1.42, { rot: -0.03 }); }, m);
mid.live((g, t) => { g.translate(T.num[0], T.num[1]); g.rotate(-0.03);
  const R = NBX.roll(g, '482913', 0, 0, cl((t - 0.05) / 1.15), { size: T.size * 1.08, gap: 14 });
  if (R) { NBX.ring(g, R.xs[5], -T.size * 0.36, 52, 70, cl((t - 1.3) / 0.35), { w: 10 }); NBX.burst(g, R.xs[5], -T.size * 0.36, 120, cl((t - 1.35) / 0.5)); }
}, m);
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഒന്നാം സമ്മാനം: 482915', 540, 690, cl((t - 1.9) / 0.3), { size: 56 });
  NBX.stamp(g, '1 അക്കം!', 330, 1350, t, 2.5, { size: 92 });
  NBX.ticks(g, 0, 6, t);
}); };

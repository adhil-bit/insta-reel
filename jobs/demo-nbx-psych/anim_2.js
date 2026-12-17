// recipe "Compare Board": two numbers checked digit by digit; the miss lands with a shake; the consequence slides in.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 23, wipeIn: true, wipeOut: true });
const TX = D * 0.52; S.cam([[0, 540, 1010, 1.0], [TX, 540, 1010, 1.03], [TX + 0.4, 640, 1000, 1.14, 'out'], [D * 0.7, 640, 1000, 1.14], [D, 560, 1040, 1.04]]); S.shake(TX, 14, 0.4);
const mid = S.layer(1);
mid.wash({ r: [170, 700, 740, 200] }, NB.GOLD, 0.28, { t0: 0, dur: 0.8 });
mid.ink(0.05, 0.9, b => { b.rect(150, 680, 780, 232, { w: 8 }); b.box(150, 680, 780, 64, { L: 60 }); b.text('ഒന്നാം സമ്മാനം', 540, 728, { size: 44, col: 'paper', font: 'Baloo, Noto', weight: '800', L: 40 }); b.line(250, 912, 250, 960, { w: 6 }); b.line(830, 912, 830, 960, { w: 6 }); });
const slide = { pivot: [600, 1200], ghost: 0, pen: false, boil: false, fn: t => ({ a: cl((t - D * 0.72) / 0.2), dx: -70 * (1 - NBX.eout(cl((t - D * 0.72) / 0.45))), rot: 0.05 }) };
mid.ink(-2, -1, b => NBX.ticket(b, 590, 1200, 1.12), slide);
let T; mid.ink(0.7, 1.7, b => { T = NBX.ticket(b, 520, 1170, 1.12, { rot: -0.02 }); });
mid.live((g, t) => {
  const R = NBX.roll(g, '482915', 540, 880, cl((t - 0.3) / 1.1), { size: 112, gap: 16 });
  g.save(); g.translate(T.num[0], T.num[1]); g.rotate(-0.02); NBX.roll(g, '482913', 0, 0, cl((t - 1.3) / 1.0), { size: T.size * 1.05, gap: 12 }); g.restore();
  if (!R) return; const t0 = D * 0.34, dt = (TX - t0) / 5;
  for (let i = 0; i < 5; i++) { const p = cl((t - t0 - i * dt) / 0.16); if (p > 0) { g.strokeStyle = NB.GREEN; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(R.xs[i] - 18, 946); g.lineTo(R.xs[i] - 4, 962); if (p > 0.5) g.lineTo(R.xs[i] + 22, 962 - 34 * (p - 0.5) * 2); g.stroke(); } }
  NBX.cross(g, R.xs[5], 950, 22, cl((t - TX) / 0.2), { w: 10 }); NBX.ring(g, R.xs[5], 842, 50, 66, cl((t - TX - 0.1) / 0.3)); NBX.burst(g, R.xs[5], 842, 120, cl((t - TX) / 0.45));
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'x 2', 860, 1390, t, D * 0.8, { size: 100, rot: 0.1 });
  NBX.ticks(g, 2, 6, t);
}); };

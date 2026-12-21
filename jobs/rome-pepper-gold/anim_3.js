// TWIST · a Roman writer at his scroll (generic toga figure, no face); the yearly drain rolls up as a number; coins stream away east; x100.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 74, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 520, 1060, 1.0], [D, 560, 1050, 1.08]]);
const back = S.layer(0.6), mid = S.layer(1);
back.wash({ e: [600, 1120, 430, 260] }, NB.GOLD, 0.24, { t0: 0, dur: 1 });
mid.ink(-0.3, 0.4, b => NBX.ground(b, -200, 1280, 1402, { tufts: 2, stones: 2 }), { pen: false });
mid.ink(-0.5, 0.9, b => NBX.person(b, 190, 1400, 380, { pose: 'hold', kind: 'toga' }), { pivot: [190, 1400], breathe: 0.01, hz: 0.4 });
mid.ink(0.4, 1.6, b => NBX.scroll(b, 650, 1130, 1.0, { rot: -0.03, lines: 5 }), { pivot: [650, 1130], bob: 4, hz: 0.35 });
mid.live((g, t) => { NBX.tag(g, 'പ്ലിനി', 200, 950, cl((t - 0.7) / 0.3), { size: 50 });
  const a = cl((t - D * 0.4) / 0.4); for (let i = 0; i < 9; i++) { const u = ((t * 0.4 + i / 9) % 1); NBX.coin(g, 380 + 760 * u, 1380 - 60 * Math.sin(Math.PI * u) - 40 * u, 24, t * 6 + i * 2, { a: a * Math.min(1, u * 6), sym: '' }); }
  NBX.tag(g, 'ഇന്ത്യയിലേക്ക്', 830, 1440, cl((t - D * 0.5) / 0.3), { size: 44, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const p = cl((t - D * 0.22) / (D * 0.3)); NBX.hilite(g, 150, 770, 800, cl((t - D * 0.52) / 0.4), { h: 110 });
  NBX.roll(g, '50,000,000', 550, 770, p, { size: 124, font: 'Baloo, Inter' });
  NBX.tag(g, 'ഓരോ വർഷവും', 540, 870, cl((t - D * 0.5) / 0.3), { size: 46 });
  NBX.stamp(g, 'x 100', 800, 1010, t, D * 0.74, { size: 110, rot: 0.08 });
  NBX.ticks(g, 3, 6, t);
}); };

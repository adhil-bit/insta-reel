// One seal becomes thousands: mini seals pop in below it, then the count of signs rolls up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 33, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 900, 1.12], [D * 0.3, 540, 940, 1.08], [D * 0.45, 540, 1030, 1.0], [D, 540, 1040, 1.05]]);
const back = S.layer(0.6), mid = S.layer(1);
back.wash({ e: [540, 830, 300, 190] }, NB.BROWN, 0.3, { t0: 0, dur: 0.8 });
mid.ink(-0.5, 1.1, b => NBX.seal(b, 540, 830, 0.8), { pivot: [540, 830], bob: 4, sway: 0.008, hz: 0.4 });
const T0 = D * 0.32, sets = [[4, 2, 6], [5, 1, 9], [3, 8, 2], [7, 0, 4], [9, 6, 1], [1, 3, 5], [8, 2, 0], [6, 4, 7], [0, 9, 3], [2, 5, 8]];
sets.forEach((ids, i) => { const x = 180 + (i % 5) * 180, y = 1090 + Math.floor(i / 5) * 160, ti = T0 + i * 0.13;
  mid.ink(-2, -1, b => NBX.seal(b, x, y, 0.42, { signs: ids, signScale: 1.3 }), { pivot: [x, y], ghost: 0, pen: false, boil: false, fn: t => ({ a: cl((t - ti) / 0.12), s: 0.4 + 0.6 * NBX.back(cl((t - ti) / 0.3)), rot: (i % 3 - 1) * 0.05, dy: Math.sin(t * 1.6 + i) * 2.5 }) }); });
mid.live((g, t) => { NBX.tag(g, 'ആയിരക്കണക്കിന്', 320, 985, cl((t - T0 - 0.6) / 0.3), { size: 44 });
  NBX.roll(g, '400 ചിഹ്നങ്ങൾ', 540, 1432, cl((t - D * 0.62) / (D * 0.22)), { size: 84, col: 'accent', font: 'Baloo, Noto' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };

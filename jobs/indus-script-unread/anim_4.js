// The prize: the number rolls up over a pile of money; the seal still asks its question; nobody has claimed it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 35 });
S.cam([[0, 540, 980, 1.08], [D, 540, 1030, 1.0]]);
const back = S.layer(0.5), mid = S.layer(1);
back.wash({ e: [540, 950, 460, 230] }, NB.GOLD, 0.3, { t0: 0, dur: 1 });
back.live((g, t) => { for (let i = 0; i < 6; i++) { const ph = ((t * 0.12 + i * 0.41) % 1), x = 130 + ((i * 331) % 820), y = 640 + ph * 760; NBX.coin(g, x, y, 28 + (i % 3) * 5, t * 2.1 + i, { a: 0.5 * Math.sin(Math.PI * ph), sym: '$' }); } });
mid.ink(-0.7, 0.8, b => { NBX.notes(b, 330, 1040, 1.0, { sym: '$' }); NBX.notes(b, 580, 1030, 0.92, { sym: '$', rot: 0.07 }); NBX.coins(b, 810, 1090, 0.95, { sym: '$', n: 6 }); }, { pivot: [540, 1090], breathe: 0.008, hz: 0.4 });
mid.ink(D * 0.42, D * 0.56, b => NBX.seal(b, 280, 1345, 0.5), { pivot: [280, 1345], bob: 4, hz: 0.45, pen: false });
mid.ink(D * 0.5, D * 0.62, b => NBX.person(b, 870, 1430, 270, { pose: 'think', flip: true }), { pivot: [870, 1430], breathe: 0.01, hz: 0.4 });
mid.ink(D * 0.6, D * 0.68, b => NBX.qmark(b, 560, 1345, 0.36), { pivot: [560, 1345], breathe: 0.07, hz: 0.8, ghost: 0, pen: false });
mid.live((g, t) => { const p = cl((t - 0.5) / (D * 0.3)); NBX.hilite(g, 170, 860, 740, cl((t - 0.5 - D * 0.3) / 0.4), { h: 120 });
  NBX.roll(g, '$1,000,000', 540, 860, p, { size: 132, font: 'Baloo, Inter' }); NBX.tag(g, '2025', 250, 690, cl((t - 0.3) / 0.3), { size: 52 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ആരും നേടിയിട്ടില്ല', 440, 1165, t, D * 0.76, { size: 56, rot: -0.06 });
  NBX.ticks(g, 4, 6, t);
}); };

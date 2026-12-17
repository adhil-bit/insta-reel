// HOOK · recipe "Night Gate": the place is already half-inked on frame 1, fast push-in, a walker with a lantern, a red question in the dark.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 11, wipeOut: true, tone: ['#1f2a3a', 0.55] });
S.cam([[0, 540, 1020, 1.0], [1.2, 540, 1100, 1.1, 'out'], [D, 540, 1130, 1.17]]);
const far = S.layer(0.3), mid = S.layer(1), near = S.layer(1.8);
far.wash({ e: [270, 700, 150, 150] }, '#ead9a0', 0.75, { t0: -1, dur: 0.5 });
far.ink(-1, -0.5, b => NBX.moon(b, 270, 700, 96));
far.ridge(1040, 140, 'rgba(27,27,27,0.24)', { t0: -1, seed: 5 });
far.live((g, t) => NBX.birds(g, t, { bat: true, n: 5, y: 640, speed: 80, s: 1.15, x0: 300 }));
mid.wash({ r: [130, 1060, 820, 280] }, NB.BROWN, 0.3, { t0: -0.6, dur: 1.4 });
mid.ink(-1.3, 0.8, b => { NBX.fort(b, 540, 1340, 1.0); });
mid.ink(0.7, 1.2, b => NBX.ground(b, -160, 1240, 1350, { tufts: 9 }), { pen: false });
mid.ink(1.15, 1.75, b => NBX.qmark(b, 540, 1272, 0.42), { pivot: [540, 1272], breathe: 0.06, hz: 0.8, ghost: 0 });
mid.live((g, t) => {                                             // the walker: every value from t
  const u = NBX.eio(cl((t - 0.2) / (D * 0.62))), x = NBX.mix(120, 425, u), moving = u > 0 && u < 1, st = moving ? Math.abs(Math.sin(t * 6.5)) : 0, y = 1348 - st * 5;
  let P; NBX.now(g, b => { P = NBX.person(b, x, y, 210, { pose: 'carry', stride: st }); NBX.lantern(b, P.hand[0], P.hand[1] + 62, 0.3); }, 9);
  NBX.flame(g, P.hand[0], P.hand[1] + 44, 0.55, t, { glow: 420 });
  NB.glow(g, 540, 1280, 120, 'rgba(181,40,31,0.35)', cl((t - 1.5) / 0.5) * (0.6 + 0.4 * Math.sin(t * 5)));
});
near.ink(-1.2, 0.5, b => NBX.palm(b, 30, 1590, 1.45, { lean: 130 }), { pivot: [30, 1590], sway: 0.018, pen: false });
near.ink(-0.9, 0.7, b => NBX.palm(b, 1060, 1620, 1.3, { lean: 110, flip: true }), { pivot: [1060, 1620], sway: 0.016, phase: 2, pen: false });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'തുറക്കരുത്', 700, 790, t, 2.0, { size: 84, rot: -0.1 });
  NBX.ticks(g, 0, 6, t);
}); };

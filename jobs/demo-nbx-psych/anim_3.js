// recipe "Inside the Head": the brain breathes; the event flies in; one region lights up and keeps pulsing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 24, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1010, 1.0], [D, 520, 1000, 1.14]]);
const back = S.layer(0.6), mid = S.layer(1), bm = { pivot: [560, 1010], breathe: 0.014, hz: 0.5, t1: 1.6 };
back.wash({ e: [560, 1000, 330, 250] }, '#e3a59c', 0.4, { t0: 0.2, dur: 1.2 });
let B; mid.ink(0, 1.6, b => { B = NBX.brain(b, 560, 1010, 1.34); }, bm);
const hit = D * 0.42;
mid.live((g, t) => { const a = cl((t - hit) / 0.3);
  NB.glow(g, B.reward[0], B.reward[1], 170, 'rgba(194,40,31,0.75)', a * (0.7 + 0.3 * Math.sin(t * 6)));
  NBX.pulse(g, B.reward[0], B.reward[1], 190, t, { a, n: 3, speed: 0.8 }); NBX.burst(g, B.reward[0], B.reward[1], 150, cl((t - hit) / 0.45)); }, bm);
mid.ink(D * 0.14, D * 0.3, b => NBX.ticket(b, 250, 1330, 0.4, { rot: -0.1 }), { pivot: [250, 1330], bob: 5, hz: 0.5, pen: false });
mid.live((g, t) => {
  NBX.arrow(g, [[250, 1260], [240, 1150], [B.front[0] - 6, B.front[1] + 80]], cl((t - D * 0.3) / (hit - D * 0.3)), { w: 9 });
  NBX.tag(g, 'ജയത്തിന്റെ ഭാഗം', 740, 730, cl((t - D * 0.55) / 0.3), { to: [B.reward[0] + 30, B.reward[1] - 40], size: 46, lineCol: 'accent' });
  NBX.roll(g, '2009', 250, 760, cl((t - 0.4) / 1.0), { size: 84, col: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ഏകദേശം ജയിച്ചു?', 720, 1410, t, D * 0.72, { size: 56, rot: -0.06 });
  NBX.ticks(g, 3, 6, t);
}); };

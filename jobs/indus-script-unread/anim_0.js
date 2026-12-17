// HOOK · Object Hero: the seal is on the paper at frame 1, its signs are brushed in one by one, the camera snaps to the line nobody can read.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 31 });
S.cam([[0, 540, 1010, 1.0], [1.4, 540, 1005, 1.03], [1.85, 540, 950, 1.16, 'out'], [D, 540, 955, 1.2]]); S.shake(1.45, 10, 0.35);
const back = S.layer(0.5), mid = S.layer(1), m = { pivot: [540, 1010], sway: 0.008, bob: 5, hz: 0.35, t1: 0.5 };
back.wash({ e: [540, 1010, 400, 320] }, NB.BROWN, 0.32, { t0: -1, dur: 0.6 });
let A; mid.ink(-3, 0.05, b => { A = NBX.seal(b, 540, 1010, 1.5, { blank: true }); }, m);
[0, 2, 1, 7, 3].forEach((id, i) => mid.ink(0.1 + i * 0.22, 0.34 + i * 0.22, b => NBX.sign(b, id, A.signs[i][0], A.signs[i][1], 1.4, { w: 6 }), { ...m, ghost: 0 }));
mid.live((g, t) => { NBX.ring(g, 540, A.signs[2][1], 215, 66, cl((t - 1.45) / 0.4), { w: 9 }); NBX.burst(g, 540, A.signs[2][1], 250, cl((t - 1.5) / 0.5), { n: 14 }); }, m);
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '5000 വർഷം', 540, 700, cl((t - 0.15) / 1.1), { size: 96, col: 'accent', font: 'Baloo, Noto' });
  NBX.stamp(g, 'വായിക്കാൻ കഴിയില്ല', 560, 1395, t, 2.4, { size: 66, rot: -0.07 });
  NBX.ticks(g, 0, 6, t);
}); };

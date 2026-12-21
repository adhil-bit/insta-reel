// HOOK · a Kerala hillside home is on the paper at frame 1 and the rain is already red; a red puddle grows; then the wild claim lands as a stamp.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const RED = 'rgba(194,40,31,0.85)';
const S = NBX.scene({ seed: 81, tone: ['#3a3438', 0.35] });
S.cam([[0, 540, 1040, 1.0], [1.3, 540, 1070, 1.06, 'out'], [D, 560, 1080, 1.1]]); S.shake(2.3, 10, 0.35);
const sky = S.layer(0.2), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [540, 700, 520, 90] }, '#55595f', 0.45, { t0: -1, dur: 0.6, blur: 26, m: { drift: 26, hz: 0.2 } });
far.ridge(1040, 130, 'rgba(60,90,70,0.34)', { seed: 6, t0: -1 }); far.ridge(1110, 90, 'rgba(60,90,70,0.3)', { seed: 15, t0: -1 });
mid.wash({ e: [540, 1330, 600, 80] }, NB.GREEN, 0.22, { t0: -1, dur: 0.6 });
mid.ink(-2.2, 0.3, b => { NBX.house(b, 380, 1300, 0.85); NBX.ground(b, -200, 1280, 1304, { tufts: 9 }); });
mid.ink(-1.4, 0.5, b => NBX.palm(b, 860, 1304, 0.7, { lean: 50 }), { pivot: [860, 1304], sway: 0.02, hz: 0.6, pen: false });
mid.ink(0.5, 1.2, b => NBX.person(b, 660, 1304, 220, { pose: 'up' }), { pivot: [660, 1304], breathe: 0.012, hz: 0.7, pen: false });
mid.live((g, t) => { NBX.pool(g, 600, 1392, 60 + 200 * NBX.eout(cl(t / (D * 0.7))), 14 + 26 * NBX.eout(cl(t / (D * 0.7))), 'rgb(194,60,50)', 0.8, t, { glints: 3 });
  NBX.rain(g, t, { col: RED, n: 80, a: 1 }); for (let i = 0; i < 6; i++) { const ph = (t * 1.4 + i * 0.17) % 1; g.strokeStyle = RED; g.lineWidth = 3; g.globalAlpha = 1 - ph; g.beginPath(); g.ellipse(460 + i * 60, 1392 + (i % 2) * 8, 6 + ph * 22, 2 + ph * 6, 0, 0, 6.283); g.stroke(); } g.globalAlpha = 1; });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '2001', 250, 730, cl((t - 0.2) / 0.9), { size: 120, col: 'accent' });
  NBX.stamp(g, 'അന്യഗ്രഹ ജീവികൾ?', 520, 880, t, 2.3, { size: 58, rot: -0.04 });
  NBX.ticks(g, 0, 6, t);
}); };

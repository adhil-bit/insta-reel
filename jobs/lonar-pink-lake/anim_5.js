// Closing question at the rim: two visitors look down at the pink lake; chat bubbles answer. Pull-back camera.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 56 });
S.cam([[0, 540, 1120, 1.12], [D, 540, 1080, 1.0]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [840, 900, 95, 95] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 880, speed: 32 }));
far.ridge(1080, 80, 'rgba(70,100,80,0.28)', { seed: 13 });
let C; mid.ink(-0.5, 0.9, b => { C = NBX.crater(b, 500, 1190, 1.2); });
mid.live((g, t) => { const [x, y, rx, ry] = C.lake; NBX.pool(g, x, y, rx, ry, NBX.mixCol([222, 104, 134], [236, 140, 160], 0.5 + 0.5 * Math.sin(t * 1.5)), 0.95, t); NBX.ripples(g, x, y + 10, rx * 1.2, t, { col: 'rgba(255,255,255,0.7)' }); });
mid.ink(0.8, 1.6, b => NBX.person(b, 840, 1425, 300, { pose: 'point', kind: 'pants', flip: true }), { pivot: [840, 1425], sway: 0.01, hz: 0.5 });
mid.ink(1.1, 1.9, b => NBX.person(b, 950, 1430, 270, { kind: 'woman', flip: true }), { pivot: [950, 1430], breathe: 0.01, hz: 0.4 });
mid.live((g, t) => NBX.bubbles(g, [{ x: 620, y: 960, w: 300, h: 88, t0: D * 0.42, side: 'r', text: 'ഞാൻ പോകും!', size: 40 }, { x: 150, y: 900, w: 200, h: 80, t0: D * 0.62, typing: true }], t));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'പോകുമോ?', 540, 740, cl((t - D * 0.1) / 0.7), { size: 104, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 772, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };

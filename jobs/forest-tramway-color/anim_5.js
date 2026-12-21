// Closing question: grandfather tells the story, and in the cloud above them the little engine still runs. Pull-back camera.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 266 });
S.cam([[0, 540, 1100, 1.1], [D, 540, 1070, 1.0]]);
const sky = S.layer(0.3), mid = S.layer(1);
NBX.backdrop(sky, '#f6d9a0', '#a8c890', 1390, { top: 640, bottom: 1470, t0: 0 });
sky.ink(0.2, 1.0, b => { NBX.tree(b, 900, 1390, 0.9); NBX.house(b, 180, 1390, 0.5, { wall: '#f1d9a8', roof: '#a8452f' }); }, { pen: false });
mid.ink(-0.3, 0.3, b => b.line(-200, 1390, 1280, 1390, { w: 6 }), { pen: false });
mid.ink(D * 0.25, D * 0.4, b => NBX.thought(b, 600, 950, 1.0), { pivot: [600, 950], bob: 6, hz: 0.3, ghost: 0 });
mid.ink(-2, -1, b => { NBX.loco(b, 640, 990, 0.42); NBX.logWagon(b, 520, 990, 0.42); b.line(440, 990, 760, 990, { w: 4 }); }, { pivot: [600, 990], ghost: 0, pen: false, t1: 0, fn: t => ({ a: cl((t - D * 0.4) / 0.3), dx: Math.sin(t * 1.2) * 24, dy: Math.sin(t * 0.3 * 6.283) * 6 }) });
mid.live((g, t) => { NBX.pal(g, 430, 1390, 300, t, { pose: 'point', mood: 0.8, shirt: '#f6f1e4', bottom: 'mundu', hair: 'grey', glasses: true }); NBX.pal(g, 640, 1392, 190, t + 1, { pose: 'cheer', mood: 1, shirt: '#3d8ac4', bottom: 'pants', flip: true });
  NBX.steam(g, 664 + Math.sin(t * 1.2) * 24, 910, 0.5, t, { n: 2, h: 90, a: cl((t - D * 0.4) / 0.3) }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { const w = NBX.write(g, 'കേട്ടിട്ടുണ്ടോ?', 540, 705, cl((t - D * 0.1) / 0.7), { size: 100, font: 'Baloo, Noto', weight: 800 }); NBX.underline(g, 540 - w / 2, 736, w, cl((t - D * 0.1 - 0.6) / 0.5)); NBX.ticks(g, 5, 6, t); }); };

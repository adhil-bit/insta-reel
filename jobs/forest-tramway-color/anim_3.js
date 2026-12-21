// TWIST · the train pulls in, and there is not one passenger on it: wagon after wagon of logs. Teak. Rosewood.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 264, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1080, 1.0], [D, 540, 1070, 1.05]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
NBX.backdrop(sky, '#cfe8d8', '#a8c890', 1300, { top: 620, bottom: 1480, t0: 0 });
far.ridge(1050, 130, 'rgba(60,110,70,0.5)', { seed: 6 });
far.ink(-0.3, 0.8, b => { for (const [x, s, c2] of [[140, 0.8, '#3f7a45'], [420, 0.9, '#2f6a3a'], [700, 0.8, '#4f8a4a'], [940, 0.9, '#3f7a45']]) NBX.tree(b, x, 1290, s, { col: c2 }); }, { pen: false });
mid.ink(-0.4, 0.6, b => NBX.railTrack(b, -200, 1300, 1340));
const tx = t => 1500 * (1 - NBX.eout(cl((t - 0.4) / (D * 0.5)))), tm = i => ({ pivot: [0, 1340], t1: 0, ghost: 0, pen: false, boil: false, fn: t => ({ dx: -tx(t), dy: -Math.abs(Math.sin(t * 14 + i)) * 1.5 * (tx(t) > 5 ? 1 : 0) }) });
let L; mid.ink(-2, -1, b => { L = NBX.loco(b, 770, 1340, 1.0); }, tm(0));
mid.ink(-2, -1, b => NBX.logWagon(b, 500, 1340, 1.0), tm(1)); mid.ink(-2, -1, b => NBX.logWagon(b, 250, 1340, 1.0, { cols: ['#8a4a3a', '#6a3a30', '#8a4a3a'] }), tm(2));
mid.live((g, t) => { NBX.steam(g, L.stack[0] - tx(t), L.stack[1], 1.1, t, { n: 3, h: 190, col: 'rgba(250,250,250,0.9)' });
  const a = cl((t - D * 0.55) / 0.3); NBX.tag(g, 'തേക്ക്', 500, 1130, a, { to: [500, 1230], size: 46 }); NBX.tag(g, 'ഈട്ടി', 250, 1130, cl((t - D * 0.66) / 0.3), { to: [250, 1230], size: 46 });
  const p = cl((t - D * 0.4) / 0.3); if (p > 0) { g.globalAlpha = p; NBX.pal(g, 840, 1000, 150, t, { pose: 'down', mood: 0, shirt: '#8d8d8d', bottom: 'pants', bottomCol: '#6d6d6d', skin: '#c9c9c9', hairCol: '#6d6d6d' }); g.globalAlpha = 1; NBX.cross(g, 840, 900, 80, cl((t - D * 0.4 - 0.3) / 0.25), { w: 14 }); } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'യാത്രക്കാരില്ല', 420, 760, t, D * 0.48, { size: 76, rot: -0.06 }); NBX.tag(g, 'കാടിന്റെ തടി', 540, 1425, cl((t - D * 0.78) / 0.3), { size: 48, free: true }); NBX.ticks(g, 3, 6, t); }); };

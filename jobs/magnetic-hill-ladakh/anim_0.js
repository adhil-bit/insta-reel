// HOOK · the road, the mountains and the car are on the paper at frame 1; engine off, the car creeps UP the slope; red arrow, red question.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const A = -0.17, PV = [540, 1250];
const S = NBX.scene({ seed: 61 });
S.cam([[0, 540, 1030, 1.0], [1.2, 520, 1080, 1.07, 'out'], [D, 560, 1090, 1.12]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [240, 730, 95, 95] }, NB.GOLD, 0.5, { t0: -1, dur: 0.6 }); sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 690, speed: 30 }));
far.wash({ r: [-200, 900, 1500, 260] }, NB.BROWN, 0.26, { t0: -1, dur: 0.6, blur: 24 });
far.ink(-1.6, 0.4, b => NBX.peaks(b, -160, 1240, 1150, { n: 4, h: 330 }), { pen: false });
mid.ink(-1.8, 0.3, b => { b.push(PV[0], PV[1], 1, A); b.line(-640, 0, 640, 0, { w: 9 }); b.line(-640, 36, 640, 36, { w: 5, col: 'gray' }); for (let x = -600; x < 620; x += 92) b.line(x, 18, x + 44, 18, { w: 3.5, prof: 'flat', col: 'gray' }); b.pop(); }, { pen: false });
const d = t => -330 + 470 * NBX.eio(cl((t - 0.3) / (D * 0.95))), cm = { pivot: PV, t1: 0, boil: false, fn: t => ({ dx: d(t) * Math.cos(A), dy: d(t) * Math.sin(A) }) };
mid.ink(-1.5, 0.3, b => { b.push(PV[0], PV[1], 1, A); NBX.car(b, 0, -3, 1.05); b.pop(); }, cm);
mid.live((g, t) => { g.translate(PV[0], PV[1]); g.rotate(A); NBX.tag(g, 'എഞ്ചിൻ ഓഫ്', 0, -190, cl((t - 0.5) / 0.3), { size: 44, rot: 0.02, free: true }); }, cm);
mid.live((g, t) => { g.translate(PV[0], PV[1]); g.rotate(A); NBX.arrow(g, [[-120, 120], [120, 150], [400, 120]], cl((t - 1.3) / 0.6), { w: 11, head: 40 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ലഡാക്ക്', 760, 720, cl((t - 0.2) / 0.3), { size: 56 });
  NBX.stamp(g, 'ശരിക്കും?', 320, 1400, t, 2.3, { size: 92, rot: -0.08 });
  NBX.ticks(g, 0, 6, t);
}); };

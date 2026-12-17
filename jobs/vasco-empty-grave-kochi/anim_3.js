// The church in Fort Kochi: front and nave drawn live, mourners walk to the door, then the stone is laid in front with its rail.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 44, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 560, 1010, 1.0], [D * 0.55, 500, 1030, 1.06], [D, 470, 1080, 1.12]]);
const sky = S.layer(0.15), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [860, 740, 100, 100] }, NB.GOLD, 0.55, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 700, speed: 30 }));
far.ridge(1130, 80, 'rgba(70,100,80,0.28)', { seed: 7 });
far.ink(0.6, 1.5, b => NBX.palm(b, 960, 1215, 0.62, { lean: 40 }), { pivot: [960, 1215], sway: 0.014, pen: false });
far.ink(0.8, 1.6, b => NBX.palm(b, 60, 1215, 0.52, { lean: 50, flip: true }), { pivot: [60, 1215], sway: 0.014, phase: 2, pen: false });
mid.wash({ e: [540, 1230, 560, 70] }, NB.BROWN, 0.25, { t0: 0.4, dur: 1 });
let C; mid.ink(-0.4, 1.6, b => { C = NBX.church(b, 400, 1215, 0.95); });
mid.live((g, t) => {                                                                      // three mourners walk to the door
  for (let i = 0; i < 3; i++) { const u = NBX.eio(cl((t - 1.0 - i * 0.35) / (D * 0.4))), x = NBX.mix(1000 + i * 90, 470 + i * 62, u), stp = u > 0 && u < 1 ? Math.abs(Math.sin(t * 6 + i)) : 0, a = cl((t - 0.9 - i * 0.3) / 0.3); if (a <= 0) continue; g.globalAlpha = a;
    NBX.now(g, b => NBX.person(b, x, 1232 - stp * 3, 150, { pose: 'slump', kind: i === 1 ? 'woman' : 'coat', flip: true, stride: stp }), 5 + i); }
  g.globalAlpha = 1; NBX.tag(g, 'ഫോർട്ട് കൊച്ചി', 700, 840, cl((t - D * 0.3) / 0.3), { size: 46 });
});
const TS = D * 0.6;
mid.ink(TS, TS + 0.9, b => NBX.tomb(b, 420, 1370, 0.8), { ghost: 0 });
mid.live((g, t) => { NBX.arrow(g, [[400, 1150], [330, 1230], [390, 1300]], cl((t - TS - 0.2) / 0.5), { w: 8 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };

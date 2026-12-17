// The legend: in neutral the car climbs; people point at the hill and "see" a giant magnet inside it pulling the car.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const A = -0.17, PV = [500, 1290];
const S = NBX.scene({ seed: 63, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 500, 1050, 1.0], [D, 550, 1040, 1.07]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ r: [420, 760, 800, 420] }, NB.BROWN, 0.28, { t0: 0.2, dur: 1, blur: 24 });
far.ink(-0.3, 1.0, b => { b.poly([[380, 1200], [520, 1040], [640, 900], [760, 760], [820, 720], [900, 800], [1010, 900], [1200, 1010], [1300, 1100]], { w: 7 }); b.poly([[770, 780], [800, 800], [830, 770], [860, 810], [890, 800]], { w: 3, prof: 'flat', col: 'gray' }); });
const M = { pivot: [800, 960], breathe: 0.03, hz: 0.9, t1: D * 0.5, ghost: 0 };
far.ink(D * 0.36, D * 0.5, b => NBX.magnet(b, 800, 960, 0.95, { rot: -2.2 }), M);
far.live((g, t) => { g.translate(800, 960); g.rotate(-2.2); NBX.fieldLines(g, 0, -118, 0.95, t, cl((t - D * 0.5) / 0.4)); });
mid.ink(-0.3, 0.8, b => { b.push(PV[0], PV[1], 1, A); b.line(-640, 0, 700, 0, { w: 9 }); b.line(-640, 36, 700, 36, { w: 5, col: 'gray' }); for (let x = -600; x < 680; x += 92) b.line(x, 18, x + 44, 18, { w: 3.5, prof: 'flat', col: 'gray' }); b.pop(); });
const d = t => -300 + 420 * NBX.eio(cl((t - 0.8) / (D * 0.9))), cm = { pivot: PV, t1: 0, boil: false, fn: t => ({ dx: d(t) * Math.cos(A), dy: d(t) * Math.sin(A) }) };
mid.ink(0.2, 1.0, b => { b.push(PV[0], PV[1], 1, A); NBX.car(b, 0, -3, 0.95); b.pop(); }, cm);
mid.live((g, t) => { g.translate(PV[0], PV[1]); g.rotate(A); NBX.tag(g, 'ന്യൂട്രൽ', 0, -175, cl((t - 0.9) / 0.3), { size: 42, rot: 0.02, free: true }); }, cm);
mid.ink(1.2, 2.0, b => { NBX.person(b, 230, 1440, 190, { pose: 'point', kind: 'pants' }); NBX.person(b, 140, 1446, 170, { kind: 'woman' }); }, { pivot: [190, 1440], breathe: 0.012, hz: 0.6, pen: false });
mid.live((g, t) => NBX.bubbles(g, [{ x: 110, y: 1010, w: 280, h: 84, t0: D * 0.5, text: 'മലയിൽ കാന്തം!', size: 36 }], t));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'കാന്തം?', 400, 760, t, D * 0.72, { size: 88, rot: -0.08 });
  NBX.ticks(g, 2, 6, t);
}); };

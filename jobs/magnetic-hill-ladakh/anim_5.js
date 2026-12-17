// Closing question: the same slope and car, a board with a question mark, people asking. Pull-back camera.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const A = -0.1, PV = [540, 1300];
const S = NBX.scene({ seed: 66 });
S.cam([[0, 540, 1100, 1.12], [D, 540, 1070, 1.0]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ r: [-200, 940, 1500, 260] }, NB.BROWN, 0.26, { t0: 0, dur: 0.8, blur: 24 });
far.ink(-0.4, 0.8, b => NBX.peaks(b, -160, 1240, 1190, { n: 4, h: 280 }), { pen: false });
mid.ink(-0.3, 0.7, b => { b.push(PV[0], PV[1], 1, A); b.line(-640, 0, 640, 0, { w: 9 }); b.line(-640, 36, 640, 36, { w: 5, col: 'gray' }); for (let x = -600; x < 620; x += 92) b.line(x, 18, x + 44, 18, { w: 3.5, prof: 'flat', col: 'gray' }); b.pop(); });
const d = t => -300 + 200 * Math.sin(t * 0.5), cm = { pivot: PV, t1: 0, boil: false, fn: t => ({ dx: d(t) * Math.cos(A), dy: d(t) * Math.sin(A) }) };
mid.ink(0.1, 0.9, b => { b.push(PV[0], PV[1], 1, A); NBX.car(b, 0, -3, 0.85); b.pop(); }, cm);
mid.ink(0.6, 1.4, b => NBX.signboard(b, 560, 1300, 1.0, { text: '?', size: 84, w: 150, h: 120, post: 250 }), { pivot: [560, 1300], sway: 0.006, hz: 0.6 });
mid.ink(1.0, 1.8, b => NBX.person(b, 850, 1420, 310, { pose: 'point', kind: 'pants', flip: true }), { pivot: [850, 1420], sway: 0.01, hz: 0.5 });
mid.ink(1.3, 2.0, b => NBX.person(b, 960, 1426, 280, { kind: 'woman', flip: true }), { pivot: [960, 1426], breathe: 0.01, hz: 0.4 });
mid.live((g, t) => NBX.bubbles(g, [{ x: 640, y: 930, w: 320, h: 88, t0: D * 0.42, side: 'r', text: 'എന്റെ നാട്ടിലുണ്ട്!', size: 38 }, { x: 110, y: 960, w: 200, h: 80, t0: D * 0.62, typing: true }], t));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'നാട്ടിൽ ഉണ്ടോ?', 540, 740, cl((t - D * 0.1) / 0.7), { size: 96, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 772, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };

// Cut-away: under the stone there is a hollow. In 1539 the casket rises and leaves for a waiting ship; the stone stays, the hollow is empty.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 45 });
const T0 = D * 0.3, T1 = D * 0.62; S.cam([[0, 480, 1080, 1.1], [T0, 480, 1080, 1.1], [T1, 600, 1020, 1.0], [D, 560, 1060, 1.06]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ r: [640, 930, 700, 110] }, NB.BLUE, 0.36, { t0: 0.3, dur: 1.2, blur: 18 });
const sm = { pivot: [900, 1010], bob: 5, sway: 0.014, hz: 0.4, fn: t => ({ dx: 120 * NBX.eio(cl((t - T1) / (D * 0.36))) }), t1: 0, pen: false };
far.ink(0.3, 1.3, b => NBX.ship(b, 900, 1010, 0.62), sm);
far.live((g, t) => NBX.water(g, 640, 1300, 950, 1040, t, { n: 10, seed: 3 }));
mid.wash({ r: [-300, 1130, 1700, 500] }, NB.BROWN, 0.34, { t0: 0.2, dur: 1.2, blur: 20 });
mid.ink(-0.4, 1.0, b => { b.line(-200, 1120, 150, 1120, { w: 7 }); b.line(610, 1120, 1280, 1120, { w: 7 }); b.poly([[150, 1120], [150, 1400], [610, 1400], [610, 1120]], { w: 7 }); b.box(154, 1124, 452, 272, { col: '#efe7d4', L: 80 });
  b.hatch(-150, 1160, 280, 260, 14, { dx: 14, dy: 5, col: 'gray' }); b.hatch(640, 1160, 400, 260, 16, { dx: 14, dy: 5, col: 'gray' }); });
mid.ink(-0.2, 1.2, b => { b.fill([[120, 1120], [640, 1120], [640, 1088], [120, 1088]], { col: '#cfc5b0', L: 40 }); b.rect(120, 1088, 520, 32, { w: 6 }); b.scribble(200, 1106, 360, { h: 4, w: 2.6 });
  for (const x of [130, 380, 630]) { b.line(x, 1088, x, 1020, { w: 6, prof: 'flat', col: '#8a6a2a' }); b.disc(x, 1014, 8, { col: '#8a6a2a', L: 4 }); } b.line(130, 1034, 630, 1034, { w: 4.5, prof: 'flat', col: '#8a6a2a' }); });
mid.ink(T1 - 0.2, T1 + 0.5, b => b.rect(230, 1270, 300, 110, { w: 4, dash: [10, 12], col: 'accent' }), { pen: false, ghost: 0 });
const lift = { pivot: [380, 1325], ghost: 0, pen: false, boil: false, t1: 0, fn: t => { const u = NBX.eio(cl((t - T0) / (T1 - T0))), v = Math.sin(Math.PI * u); return { dx: 520 * u, dy: -330 * u - 190 * v, s: 1 - 0.55 * u, rot: -0.12 * v, a: 1 - cl((u - 0.9) / 0.1) }; } };
mid.ink(-1, 0.6, b => { b.box(230, 1270, 300, 110, { col: '#7a5a38', L: 40 }); b.rect(230, 1270, 300, 110, { w: 6 }); b.line(230, 1300, 530, 1300, { w: 3, prof: 'flat' }); b.box(362, 1292, 36, 30, { col: '#d9a23a', L: 6 }); }, lift);
mid.live((g, t) => { NBX.arrow(g, [[420, 1230], [560, 800], [830, 900]], cl((t - T0) / (T1 - T0)), { w: 7 });
  NBX.tag(g, 'പോർച്ചുഗലിലേക്ക്', 760, 740, cl((t - T1 + 0.3) / 0.3), { size: 46 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1539', 250, 740, cl((t - 0.3) / 1.0), { size: 110, col: 'accent' });
  NBX.stamp(g, 'ഉള്ളിൽ ആരുമില്ല', 400, 1215, t, T1 + 0.5, { size: 54, rot: -0.05 });
  NBX.ticks(g, 4, 6, t);
}); };

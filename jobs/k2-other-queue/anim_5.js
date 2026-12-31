// Closing question: the red car at a painted fork, seen from above. One arrow bends into the next lane, the other runs straight on; the indicator blinks; replies start typing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.769, SLATE = '#5f7f96', OCH = '#d9a23a', SAGE = '#7f9a6c', RED = '#c2412d';
function sprite(w, h, fn, seed = 5) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.translate(w / 2, h / 2); const b = NBX.builder(seed); fn(b); NBX.paintAll(x, b.items, 0); return cv; }
const MINE = sprite(200, 300, b => {
  const body = [[-42, -116], [42, -116], [56, -94], [59, -20], [57, 96], [45, 117], [-45, 117], [-57, 96], [-59, -20], [-56, -94]];
  b.fill(body.map(p => [p[0] + 12, p[1] + 12]), { col: 'rgba(30,26,22,0.2)', smooth: true });
  for (const [x, y] of [[-58, -72], [58, -72], [-58, 70], [58, 70]]) b.box(x - 8, y - 21, 16, 42, { L: 4 });
  b.fill(body, { col: RED, smooth: true }); b.loop(body, { w: 6 });
  const ws = [[-43, -62], [43, -62], [37, -26], [-37, -26]], rw = [[-37, 52], [37, 52], [41, 80], [-41, 80]];
  b.fill(ws, { col: '#e6edf0' }); b.poly([...ws, ws[0]], { w: 3.5 }); b.fill(rw, { col: '#e6edf0' }); b.poly([...rw, rw[0]], { w: 3.5 });
  b.line(-37, -26, -37, 52, { w: 3, prof: 'flat' }); b.line(37, -26, 37, 52, { w: 3, prof: 'flat' }); b.line(-56, -50, -72, -44, { w: 6 }); b.line(56, -50, 72, -44, { w: 6 });
  b.disc(-34, -106, 8, { col: '#f6e7a8', L: 4 }, 5); b.disc(34, -106, 8, { col: '#f6e7a8', L: 4 }, 5); b.box(-44, 106, 20, 8, { col: '#8c2a1e', L: 4 }); b.box(24, 106, 20, 8, { col: '#8c2a1e', L: 4 });
}, 11);
const S = NBX.scene({ seed: 426 });
S.cam([[0, 560, 1120, 1.12], [D, 540, 1050, 1.0]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [200, 1000, 170, 330] }, SAGE, 0.2, { t0: -0.5, dur: 0.6, blur: 34 });
mid.wash({ p: [[300, 640], [860, 640], [860, 1480], [300, 1480]] }, '#6e6a66', 0.3, { t0: -1, dur: 0.5, blur: 12, flat: true });
mid.ink(-1.5, 0.1, b => { b.line(300, 640, 300, 1486, { w: 7 }); b.line(860, 640, 860, 1486, { w: 7 }); b.line(282, 660, 282, 1470, { w: 2.6, prof: 'flat', col: 'gray' }); b.line(878, 660, 878, 1470, { w: 2.6, prof: 'flat', col: 'gray' });
  for (let y = 664; y < 1460; y += 96) b.line(580, y, 580, y + 52, { w: 7, col: '#f4ecd8', prof: 'flat', amp: .6 });
  for (const [x, y, r] of [[200, 800, 42], [168, 870, 28], [214, 1290, 46], [956, 1380, 36]]) { b.disc(x + 8, y + 10, r, { col: 'rgba(30,26,22,0.16)', L: 6 }); b.disc(x, y, r, { col: SAGE, L: 10 }); b.disc(x - r * .2, y - r * .2, r * .55, { col: '#9bb487', a: .8, L: 6 }); b.arc(x, y, r, 0.4, 4.6, { w: 4 }); }
}, { pen: false });
// the two painted choices
mid.ink(0.15, 0.9, b => { b.curve([[440, 1170], [440, 1040], [470, 960], [650, 900], [718, 850], [722, 770]], { w: 20, col: RED, prof: 'flat', amp: 1 }); b.fill([[682, 790], [722, 700], [764, 790]], { col: RED, L: 20 }); });
mid.ink(0.6, 1.3, b => { b.line(440, 1170, 440, 800, { w: 20, col: '#f4ecd8', prof: 'flat', amp: 1 }); b.fill([[400, 810], [440, 720], [480, 810]], { col: '#f4ecd8', L: 20 }); b.poly([[400, 810], [440, 720], [480, 810]], { w: 3, prof: 'flat' }); });
mid.live((g, t) => {
  const idle = Math.sin(t * 26) * 1.2; g.save(); g.translate(440 + idle * 0.3, 1300); g.drawImage(MINE, -100, -150);
  if (Math.sin(t * 9) > 0) { g.fillStyle = '#f0a020'; for (const y of [-104, 110]) { g.beginPath(); g.arc(50, y, 11, 0, TAU); g.fill(); } g.strokeStyle = '#f0a020'; g.lineWidth = 4; g.lineCap = 'round'; for (const a of [-0.9, -0.3, 0.3]) { g.beginPath(); g.moveTo(50 + Math.cos(a) * 20, -104 + Math.sin(a) * 20); g.lineTo(50 + Math.cos(a) * 36, -104 + Math.sin(a) * 36); g.stroke(); } }
  g.restore();
  NBX.bubbles(g, [{ x: 140, y: 1010, w: 150, h: 84, t0: B1 - 0.3, side: 'l', text: '?', size: 54 }, { x: 110, y: 1120, w: 190, h: 78, t0: B1 + 0.2, typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'മാറുമോ?', 740, 1010, cl((t - D * 0.12) / 0.3), { size: 58, col: RED });
  NBX.tag(g, 'നിൽക്കുമോ?', 740, 1120, cl((t - D * 0.4) / 0.3), { size: 58 });
  NBX.ticks(g, 5, 6, t);
}); };

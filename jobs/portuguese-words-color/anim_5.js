// Closing question: a thinking face, a spinning ring of little question bubbles, and the prompt underlined.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 216 });
S.cam([[0, 540, 1080, 1.1], [D, 540, 1060, 1.0]]);
const back = S.layer(0.7), mid = S.layer(1);
NBX.backdrop(back, '#bfe0ee', '#f3dfae', 1330, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.3, 0.3, b => b.line(-200, 1400, 1280, 1400, { w: 6 }), { pen: false });
mid.live((g, t) => { NBX.pal(g, 540, 1400, 380, t, { pose: 'think', mood: 0.3, shirt: '#3d6b8c', bottom: 'mundu', glasses: true });
  NBX.bubbles(g, [{ x: 170, y: 930, w: 190, h: 80, t0: D * 0.3, text: '?', size: 54, col: '#f7c9bd' }, { x: 730, y: 900, w: 190, h: 80, t0: D * 0.42, side: 'r', text: '?', size: 54, col: '#dcebd0' }, { x: 190, y: 1130, w: 200, h: 76, t0: D * 0.56, typing: true }, { x: 720, y: 1110, w: 200, h: 76, t0: D * 0.68, side: 'r', typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'വേറെ വാക്ക് അറിയാമോ?', 540, 730, cl((t - D * 0.1) / 0.7), { size: 78, font: 'Baloo, Noto', weight: 800 }); NBX.underline(g, 540 - w / 2, 760, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };

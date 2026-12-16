NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(69); s.poly([[160,1200],[160,1000],[300,900],[440,1000],[440,1200],[160,1200]], {w: 7}); s.figure(760, 1380, 300, 'stand', {w: 6}); s.rect(820, 1200, 110, 140, {w: 5}); s.arrow(640, 1100, 480, 1100, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.6]]});
NB.label(g, 'ഗൾഫ്', 820, 820, NB.cl((t - D * 0.55) / 0.25), {size: 48});
};

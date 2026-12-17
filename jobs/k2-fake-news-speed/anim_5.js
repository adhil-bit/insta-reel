NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(811); s.rect(410, 760, 260, 460, {w: 8}); s.line(510.0, 1190, 570.0, 1190, {w: 5}); s.line(470, 1060, 610, 1060, {w: 12}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.stamp(g, 'STOP', 540, 680, NB.cl((t - D * 0.45) / 0.25));
NB.label(g, 'ഫാമിലി ഗ്രൂപ്പ്', 540, 1300, NB.cl((t - D * 0.6) / 0.25), {size: 48});
};

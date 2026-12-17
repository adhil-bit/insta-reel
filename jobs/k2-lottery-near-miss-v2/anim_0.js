NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(501); s.rect(220, 860, 640, 300, {w: 8}); s.line(220, 960, 860, 960, {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.35]]});
NB.note(g, '4 8 2 9 1 3', 540, 1070, {a: NB.cl((t - D * 0.3) / 0.3), size: 90, col: NB.RED});
NB.glow(g, 790, 1060, 80, 'rgba(181,40,31,0.6)', NB.cl((t - D * 0.6) / 0.3));
NB.stamp(g, '1 അക്കം', 540, 760, NB.cl((t - D * 0.65) / 0.25));
};

NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(65); for (let i = 0; i < 4; i++) { s.poly([[150 + i * 220,1000],[170 + i * 220,1200],[290 + i * 220,1200],[310 + i * 220,1000]], {w: 6}); } const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.6]]});
NB.note(g, 'x 4', 540, 1400, {a: NB.cl((t - D * 0.6) / 0.3), size: 110, col: NB.RED});
};

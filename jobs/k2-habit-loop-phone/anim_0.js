NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1501); s.figure(400, 1400, 340, 'stand', {w: 7}); s.rect(600, 1000, 130, 220, {w: 8}); s.line(635.0, 1190, 695.0, 1190, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.stamp(g, '?', 820, 820, NB.cl((t - D * 0.5) / 0.25), {size: 120});
NB.note(g, '20 min', 540, 700, {a: NB.cl((t - D * 0.65) / 0.3), size: 80, col: NB.RED});
};

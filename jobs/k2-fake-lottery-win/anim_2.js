NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1605); s.circle(540, 1020, 220, {w: 8}); s.line(540, 1020, 540, 880, {w: 8}); s.line(540, 1020, 640, 1060, {w: 8}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.note(g, '₹10,000', 540, 1360, {a: NB.cl((t - D * 0.45) / 0.3), size: 90, col: NB.RED});
NB.stamp(g, 'ഇന്ന് തന്നെ!', 700, 720, NB.cl((t - D * 0.6) / 0.25));
};

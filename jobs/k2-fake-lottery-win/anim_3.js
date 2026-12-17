NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1607); s.figure(540, 1400, 330, 'shrug', {w: 7}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.stamp(g, 'മുദ്ര', 260, 820, NB.cl((t - D * 0.35) / 0.25));
NB.stamp(g, 'ധൃതി', 540, 760, NB.cl((t - D * 0.5) / 0.25));
NB.stamp(g, '₹₹₹', 820, 820, NB.cl((t - D * 0.65) / 0.25));
};

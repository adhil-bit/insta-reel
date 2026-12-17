NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(309); s.line(540, 760, 540, 1300, {w: 9}); s.line(420, 860, 660, 860, {w: 8}); s.circle(540, 720, 40, {w: 7}); s.arc(540, 1150, 200, 0.15, Math.PI - 0.15, {w: 9}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.55]]});
NB.stamp(g, 'INS KUNJALI', 540, 1460, NB.cl((t - D * 0.6) / 0.25));
NB.label(g, 'മുംബൈ', 840, 760, NB.cl((t - D * 0.7) / 0.25), {size: 46});
};

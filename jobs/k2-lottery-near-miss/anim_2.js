NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(505); s.rect(220, 860, 640, 300, {w: 8}); s.line(220, 960, 860, 960, {w: 4}); s.rect(220, 1260, 640, 160, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.3]]});
NB.note(g, '4 8 2 9 1 5', 540, 1070, {a: NB.cl((t - D * 0.25) / 0.3), size: 90, col: NB.RED});
NB.label(g, 'ഒന്നാം സമ്മാനം', 540, 810, NB.cl((t - D * 0.2) / 0.25), {size: 46});
NB.label(g, '4 8 2 9 1 3', 540, 1350, NB.cl((t - D * 0.45) / 0.25), {size: 60});
NB.stamp(g, 'x 2', 860, 1450, NB.cl((t - D * 0.75) / 0.25), {size: 90});
};

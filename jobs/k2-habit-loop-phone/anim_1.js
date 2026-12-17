NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1503); s.rect(410, 820, 260, 460, {w: 8}); s.line(510.0, 1250, 570.0, 1250, {w: 5}); s.arrow(200, 1450, 400, 1150, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.label(g, 'ടിങ്!', 820, 800, NB.cl((t - D * 0.45) / 0.25), {size: 52});
NB.label(g, 'ബോറടി', 220, 820, NB.cl((t - D * 0.6) / 0.25), {size: 46});
};

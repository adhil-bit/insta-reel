NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1609); s.rect(300, 820, 480, 300, {w: 7}); s.line(300, 820, 780, 1120, {w: 9}); s.line(780, 820, 300, 1120, {w: 9}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.label(g, 'ടിക്കറ്റ് ഇല്ല = സമ്മാനം ഇല്ല', 540, 1240, NB.cl((t - D * 0.5) / 0.25), {size: 46});
NB.note(g, '1930', 540, 1420, {a: NB.cl((t - D * 0.65) / 0.3), size: 120, col: NB.RED});
};

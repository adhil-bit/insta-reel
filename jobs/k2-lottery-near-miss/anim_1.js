NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(503); s.figure(420, 1400, 360, 'stand', {w: 7}); s.rect(560, 980, 200, 110, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.label(g, 'ടിക്കറ്റ്', 660, 900, NB.cl((t - D * 0.5) / 0.25), {size: 46});
NB.label(g, 'ഇന്ന് റിസൾട്ട്', 540, 700, NB.cl((t - D * 0.65) / 0.25), {size: 50});
};

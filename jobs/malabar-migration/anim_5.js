NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(33); s.figure(400, 1360, 340, 'point', {w: 7}); s.text('?', 760, 900, {size: 220}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.label(g, 'എവിടെ നിന്ന്?', 760, 1150, NB.cl((t - D * 0.5) / 0.3), {size: 52});
};

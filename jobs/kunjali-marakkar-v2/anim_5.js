NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(311); s.figure(400, 1380, 340, 'point', {w: 7}); s.text('?', 760, 940, {size: 220}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.label(g, 'പഠിച്ചിട്ടുണ്ടോ?', 760, 1180, NB.cl((t - D * 0.5) / 0.25), {size: 50});
};

NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(303); s.figure(320, 1380, 340, 'stand', {w: 7}); s.figure(760, 1380, 340, 'point', {w: 7}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.label(g, 'സാമൂതിരി', 320, 920, NB.cl((t - D * 0.45) / 0.25), {size: 48});
NB.label(g, 'കുഞ്ഞാലി', 760, 920, NB.cl((t - D * 0.6) / 0.25), {size: 48});
};

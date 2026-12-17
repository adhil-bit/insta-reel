NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1109); s.rect(240, 820, 600, 400, {w: 8}); s.line(300, 960, 780, 960, {w: 4}); s.line(300, 1060, 700, 1060, {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.35]]});
NB.label(g, 'PORTUGUESE', 540, 960, NB.cl((t - D * 0.35) / 0.25), {size: 50});
NB.wash(g, [[280,930],[800,930],[800,990],[280,990]], 'rgba(40,40,40,1)', 0.85 * NB.cl((t - D * 0.55) / 0.3));
NB.stamp(g, 'DUTCH PALACE', 540, 1350, NB.cl((t - D * 0.65) / 0.25));
};

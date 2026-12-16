NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(21); for (let i = 0; i < 4; i++) s.figure(260 + i * 150, 1380, i == 3 ? 180 : 300 - i * 20, 'stand', {w: 6}); s.arrow(780, 1100, 1000, 900, {w: 8}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.55]]});
NB.note(g, '1940s', 860, 760, {a: NB.cl((t - D * 0.5) / 0.3), size: 72, col: NB.RED});
};

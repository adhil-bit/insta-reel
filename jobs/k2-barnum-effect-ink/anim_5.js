NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(51); s.figure(420, 1380, 340, 'point', {w: 7}); s.rect(600, 820, 240, 300, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.note(g, '?', 720, 990, {a: NB.cl((t - D * 0.45) / 0.2), size: 160, col: NB.RED});
};

NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(509); for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) s.rect(170 + i * 260, 760 + r * 220, 220, 150, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.note(g, '= ഒരേ സാധ്യത', 540, 1500, {a: NB.cl((t - D * 0.55) / 0.3), size: 80, col: NB.RED});
};

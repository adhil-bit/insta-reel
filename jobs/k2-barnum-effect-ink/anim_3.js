NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(47); for (let i = 0; i < 4; i++) { s.rect(130 + i * 220, 820, 170, 230, {w: 5}); for (let k = 0; k < 4; k++) s.line(150 + i * 220, 860 + k * 45, 280 + i * 220, 860 + k * 45, {w: 3}); if (i < 3) s.text('=', 315 + i * 220, 960, {size: 70}); } const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.note(g, '4.26 / 5', 540, 1300, {a: NB.cl((t - D * 0.55) / 0.3), size: 110, col: NB.RED});
};

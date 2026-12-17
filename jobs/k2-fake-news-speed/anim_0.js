NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(801); s.rect(410, 700, 260, 400, {w: 8}); s.line(510.0, 1070, 570.0, 1070, {w: 5}); const A = s.mark(); for (let i = 0; i < 6; i++) { const x = 130 + i * 165; s.arrow(540, 1110, x, 1330, {w: 4, head: 16}); s.rect(x - 40, 1340, 80, 130, {w: 4}); } const B = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.3], [A, B, D * 0.3, D * 0.65]]});
NB.stamp(g, 'FORWARD', 540, 640, NB.cl((t - D * 0.25) / 0.25));
NB.note(g, 'x 50', 900, 900, {a: NB.cl((t - D * 0.7) / 0.3), size: 90, col: NB.RED});
};

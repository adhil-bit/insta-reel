NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1601); s.rect(410, 760, 260, 460, {w: 8}); s.line(510.0, 1190, 570.0, 1190, {w: 5}); s.rect(440, 820, 200, 160, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.note(g, '₹25,00,000', 540, 700, {a: NB.cl((t - D * 0.35) / 0.3), size: 70, col: NB.RED});
NB.stamp(g, 'NO TICKET', 540, 1380, NB.cl((t - D * 0.65) / 0.25));
};

NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(601); s.rect(410, 760, 260, 460, {w: 8}); s.line(510.0, 1190, 570.0, 1190, {w: 5}); const A = s.mark(); for (let i = 0; i < 5; i++) { s.figure(140 + i * 200, 1560, 160, 'stand', {w: 4}); s.arrow(540, 1230, 140 + i * 200, 1380, {w: 4, head: 18}); } const B = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.3], [A, B, D * 0.35, D * 0.7]]});
NB.note(g, '₹5,000', 540, 680, {a: NB.cl((t - D * 0.25) / 0.3), size: 90, col: NB.RED});
};

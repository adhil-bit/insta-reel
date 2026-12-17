NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1201); for (let i = 0; i < 6; i++) { const x = 120 + i * 170; s.line(x, 1220, x, 900, {w: 6}); s.circle(x, 860, 70, {w: 5}); } s.line(80, 1300, 1000, 1240, {w: 6}); s.line(80, 1360, 1000, 1300, {w: 6}); for (let i = 0; i < 12; i++) s.line(110 + i * 78, 1290 - i * 5, 120 + i * 78, 1370 - i * 5, {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.55]]});
NB.stamp(g, '?', 840, 700, NB.cl((t - D * 0.6) / 0.25), {size: 140});
};

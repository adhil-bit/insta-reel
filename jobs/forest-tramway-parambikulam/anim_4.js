NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1209); for (let i = 0; i < 6; i++) { const x = 120 + i * 170; s.line(x, 1220, x, 900, {w: 6}); s.circle(x, 860, 70, {w: 5}); } s.line(80, 1300, 420, 1278, {w: 6}); s.line(80, 1360, 420, 1338, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.note(g, '1963', 820, 760, {a: NB.cl((t - D * 0.5) / 0.3), size: 96, col: NB.RED});
NB.blob(g, 700, 1320, 300, 60, 'rgba(70,120,60,1)', NB.cl((t - D * 0.5) / 0.4));
};

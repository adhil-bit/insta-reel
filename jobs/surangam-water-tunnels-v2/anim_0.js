NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(201); s.poly([[340,900],[340,760],[540,620],[740,760],[740,900]], {w: 8}); s.line(80, 940, 1000, 940, {w: 7}); const A = s.mark(); s.curve([[200,1200],[420,1190],[660,1210],[900,1200]], {w: 7, dash: true}); const B = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.35], [A, B, D * 0.35, D * 0.65]]});
NB.wash(g, [[80,940],[1000,940],[1000,1500],[80,1500]], 'rgba(120,80,50,1)', 0.25);
NB.stamp(g, '?', 820, 1100, NB.cl((t - D * 0.65) / 0.25), {size: 140});
};

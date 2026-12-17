NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(305); s.poly([[260,1100],[820,1100],[740,1220],[340,1220],[260,1100]], {w: 8}); s.line(540, 1100, 540, 760, {w: 7}); s.poly([[540,790],[760,880],[540,1000]], {w: 6}); for (let i = 0; i < 4; i++) { const x = 160 + i * 250, y = 1420 - (i % 2) * 60; s.poly([[x - 70, y],[x + 70, y],[x + 40, y + 40],[x - 40, y + 40],[x - 70, y]], {w: 5}); } const A = s.mark(); for (let i = 0; i < 4; i++) s.arrow(160 + i * 250, 1360, 400 + i * 80, 1200, {w: 4, head: 20}); const B = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4], [A, B, D * 0.45, D * 0.7]]});
NB.note(g, 'x 100 YEARS', 540, 680, {a: NB.cl((t - D * 0.7) / 0.3), size: 70, col: NB.RED});
};

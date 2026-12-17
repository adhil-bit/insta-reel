NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1101); s.poly([[160,1320],[160,1000],[920,1000],[920,1320]], {w: 9}); s.poly([[120,1000],[540,800],[960,1000]], {w: 9}); for (let i = 0; i < 5; i++) s.rect(220 + i * 150, 1080, 80, 120, {w: 5}); s.rect(490, 1180, 100, 140, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.stamp(g, 'DUTCH?', 820, 700, NB.cl((t - D * 0.55) / 0.25));
NB.note(g, '?', 260, 760, {a: NB.cl((t - D * 0.7) / 0.3), size: 140, col: NB.RED});
};

NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(105); s.poly([[200,1300],[240,1000],[840,1000],[880,1300]], {w: 9}); for (let i = 0; i < 6; i++) s.rect(250 + i * 100, 950, 50, 50, {w: 6}); s.arc(540, 1300, 80, Math.PI, 0, {w: 7}); s.line(540, 950, 540, 640, {w: 7}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.wash(g, [[540,640],[780,690],[540,750]], 'rgba(40,60,120,1)', NB.cl((t - D * 0.45) / 0.3));
NB.stamp(g, 'DUTCH', 800, 560, NB.cl((t - D * 0.5) / 0.25));
NB.note(g, '1663', 260, 760, {a: NB.cl((t - D * 0.55) / 0.3), size: 90, col: NB.RED});
};

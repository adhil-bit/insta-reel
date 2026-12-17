NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(109); s.poly([[200,1300],[240,1000],[840,1000],[880,1300]], {w: 9}); for (let i = 0; i < 6; i++) s.rect(250 + i * 100, 950, 50, 50, {w: 6}); s.arc(540, 1300, 80, Math.PI, 0, {w: 7}); s.line(540, 950, 540, 640, {w: 7}); for (let i = 0; i < 4; i++) s.curve([[120 + i * 40, 1280 + i * 50], [320 + i * 40, 1250 + i * 50], [520 + i * 40, 1280 + i * 50], [720 + i * 40, 1250 + i * 50], [920 + i * 40, 1280 + i * 50]], {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.wash(g, [[540,640],[780,690],[540,750]], 'rgba(181,40,31,1)', NB.cl((t - D * 0.5) / 0.3));
NB.stamp(g, 'BRITISH', 800, 560, NB.cl((t - D * 0.55) / 0.25));
NB.note(g, '1790', 260, 760, {a: NB.cl((t - D * 0.6) / 0.3), size: 90, col: NB.RED});
};

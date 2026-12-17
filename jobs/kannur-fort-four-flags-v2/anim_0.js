NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(101); s.poly([[200,1300],[240,1000],[840,1000],[880,1300]], {w: 9}); for (let i = 0; i < 6; i++) s.rect(250 + i * 100, 950, 50, 50, {w: 6}); s.arc(540, 1300, 80, Math.PI, 0, {w: 7}); s.line(540, 950, 540, 640, {w: 7}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.label(g, '1505', 220, 700, NB.cl((t - D * 0.45) / 0.25), {size: 48});
NB.label(g, '1663', 860, 760, NB.cl((t - D * 0.55) / 0.25), {size: 48});
NB.label(g, '1772', 220, 860, NB.cl((t - D * 0.65) / 0.25), {size: 48});
NB.label(g, '1790', 860, 900, NB.cl((t - D * 0.75) / 0.25), {size: 48});
};

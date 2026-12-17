NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(805); s.rect(410, 800, 260, 460, {w: 8}); s.line(510.0, 1230, 570.0, 1230, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.3]]});
NB.label(g, 'തിരുത്ത്', 540, 1000, NB.cl((t - D * 0.3) / 0.25), {size: 48});
NB.label(g, 'വ്യാജം', 540, 1100, NB.cl((t - D * 0.4) / 0.25), {size: 48});
NB.note(g, '0 forwards', 540, 1450, {a: NB.cl((t - D * 0.6) / 0.3), size: 70, col: NB.RED});
};

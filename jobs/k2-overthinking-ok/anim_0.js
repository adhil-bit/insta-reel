NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1301); s.rect(410, 760, 260, 460, {w: 8}); s.line(510.0, 1190, 570.0, 1190, {w: 5}); s.rect(440, 900, 200, 70, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.label(g, 'ok', 540, 935, NB.cl((t - D * 0.35) / 0.25), {size: 56});
NB.stamp(g, '?', 840, 800, NB.cl((t - D * 0.6) / 0.25), {size: 120});
NB.label(g, '2:47 AM', 540, 1420, NB.cl((t - D * 0.7) / 0.25), {size: 44});
};

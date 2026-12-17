NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1603); s.rect(380, 700, 320, 560, {w: 8}); s.line(510.0, 1230, 570.0, 1230, {w: 5}); s.circle(540, 850, 70, {w: 6}); s.circle(540, 850, 50, {w: 3}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.label(g, 'SEAL', 540, 850, NB.cl((t - D * 0.45) / 0.25), {size: 36});
NB.label(g, 'OFFICIAL', 540, 1000, NB.cl((t - D * 0.55) / 0.25), {size: 40});
NB.stamp(g, '?', 840, 760, NB.cl((t - D * 0.7) / 0.25), {size: 120});
};

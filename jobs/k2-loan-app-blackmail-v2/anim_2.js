NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(605); s.figure(540, 1380, 330, 'sit', {w: 7}); s.rect(640, 1080, 120, 200, {w: 8}); s.line(670.0, 1250, 730.0, 1250, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.wash(g, [[0,600],[1080,600],[1080,1600],[0,1600]], 'rgba(40,40,50,1)', 0.25 * NB.cl((t - D * 0.4) / 0.4));
NB.stamp(g, 'പേടി', 300, 820, NB.cl((t - D * 0.55) / 0.25));
NB.stamp(g, 'നാണക്കേട്', 780, 820, NB.cl((t - D * 0.7) / 0.25));
};

NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(41); s.figure(420, 1380, 330, 'stand', {w: 7}); s.rect(560, 860, 220, 290, {w: 6}); for (let i = 0; i < 5; i++) s.line(590, 910 + i * 45, 750, 910 + i * 45, {w: 3}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.stamp(g, 'ഇത് ഞാൻ!', 680, 720, NB.cl((t - D * 0.55) / 0.25));
};

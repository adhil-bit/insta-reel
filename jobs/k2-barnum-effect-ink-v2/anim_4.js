NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(49); s.rect(450, 700, 180, 240, {w: 6}); for (let i = 0; i < 5; i++) { s.figure(160 + i * 190, 1420, 200, 'stand', {w: 5}); s.arrow(540, 960, 160 + i * 190, 1180, {w: 4, head: 22}); } const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.65]]});
NB.stamp(g, 'ബാർണം', 820, 700, NB.cl((t - D * 0.6) / 0.25));
};

NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(803); for (let i = 0; i < 4; i++) { s.figure(160 + i * 250, 1400, 280 - (i % 2) * 30, 'stand', {w: 6}); if (i < 3) s.arrow(220 + i * 250, 1150, 350 + i * 250, 1150, {w: 5}); } const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.6]]});
NB.stamp(g, 'സത്യമാണോ?', 540, 820, NB.cl((t - D * 0.65) / 0.25));
};

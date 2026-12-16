NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(23); s.rect(240, 760, 600, 420, {w: 8}); s.rect(420, 900, 240, 160, {w: 6}); for (let i = 0; i < 3; i++) s.figure(330 + i * 200, 1420, 200, 'stand', {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
const k = NB.cl((t - D * 0.45) / 0.4); NB.wash(g, [[240,760],[840,760],[840,1180],[240,1180]], 'rgba(181,40,31,1)', k * (1 - 0.6 * k));
NB.stamp(g, 'ഭൂമി കുറവ്', 540, 980, NB.cl((t - D * 0.6) / 0.25));
};

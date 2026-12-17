NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(107); s.figure(300, 1380, 320, 'stand', {w: 7}); s.figure(780, 1380, 320, 'point', {w: 7}); s.rect(470, 1000, 140, 100, {w: 6}); s.arrow(430, 1050, 650, 1050, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.stamp(g, 'SOLD', 540, 820, NB.cl((t - D * 0.5) / 0.25), {size: 90});
NB.label(g, 'അറയ്ക്കൽ', 780, 900, NB.cl((t - D * 0.65) / 0.25), {size: 50});
NB.note(g, '1772', 300, 860, {a: NB.cl((t - D * 0.6) / 0.3), size: 72, col: NB.RED});
};

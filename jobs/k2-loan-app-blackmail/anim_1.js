NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(603); s.rect(380, 700, 320, 560, {w: 8}); s.line(510.0, 1230, 570.0, 1230, {w: 5}); for (let i = 0; i < 3; i++) s.rect(420, 790 + i * 150, 240, 100, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.35]]});
NB.label(g, 'Contacts', 540, 840, NB.cl((t - D * 0.3) / 0.25), {size: 42});
NB.label(g, 'Photos', 540, 990, NB.cl((t - D * 0.42) / 0.25), {size: 42});
NB.label(g, 'Allow', 540, 1140, NB.cl((t - D * 0.54) / 0.25), {size: 42});
NB.stamp(g, 'Allow', 820, 1350, NB.cl((t - D * 0.7) / 0.25));
};

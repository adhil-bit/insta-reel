NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(11); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; s.line(540 + Math.cos(a) * 380, 960 + Math.sin(a) * 380, 540 + Math.cos(a) * 120, 960 + Math.sin(a) * 120, {w: 8}); } s.circle(540, 960, 110, {w: 9}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.55]]});
NB.glow(g, 540, 960, 200, 'rgba(240,190,80,0.6)', NB.cl((t - D * 0.5) / 0.4));
NB.stamp(g, '7', 540, 960, NB.cl((t - D * 0.55) / 0.2), {size: 120});
NB.note(g, 'സപ്ത ഭാഷാ സംഗമ ഭൂമി', 540, 1420, {a: NB.cl((t - D * 0.65) / 0.3), size: 64, col: NB.RED});
};

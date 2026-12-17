NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(609); s.figure(300, 1400, 300, 'point', {w: 7}); s.figure(560, 1400, 260, 'stand', {w: 6}); s.figure(780, 1400, 260, 'stand', {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.note(g, '1930', 540, 820, {a: NB.cl((t - D * 0.4) / 0.3), size: 160, col: NB.RED});
NB.label(g, 'cybercrime.gov.in', 540, 1520, NB.cl((t - D * 0.6) / 0.25), {size: 44});
};

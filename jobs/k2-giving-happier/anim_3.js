NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1407); s.figure(300, 1400, 300, 'stand', {w: 6}); s.figure(780, 1400, 300, 'point', {w: 6}); s.rect(250, 900, 100, 60, {w: 5}); s.rect(730, 900, 100, 60, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.note(g, '2008', 540, 700, {a: NB.cl((t - D * 0.4) / 0.3), size: 90, col: NB.RED});
NB.label(g, 'എനിക്ക്', 300, 1480, NB.cl((t - D * 0.5) / 0.25), {size: 44});
NB.label(g, 'മറ്റൊരാൾക്ക്', 780, 1480, NB.cl((t - D * 0.6) / 0.25), {size: 44});
};

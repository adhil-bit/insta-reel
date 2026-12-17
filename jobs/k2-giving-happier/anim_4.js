NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1409); s.line(160, 1350, 920, 1350, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.2]]});
const k = NB.cl((t - D * 0.25) / 0.5); NB.wash(g, [[260,1350],[260,1350 - 260 * k],[440,1350 - 260 * k],[440,1350]], 'rgba(90,90,100,1)', 0.85); NB.wash(g, [[620,1350],[620,1350 - 460 * k],[800,1350 - 460 * k],[800,1350]], 'rgba(240,160,60,1)', 0.95);
NB.label(g, 'എനിക്ക്', 350, 1420, NB.cl((t - D * 0.3) / 0.25), {size: 42});
NB.label(g, 'മറ്റൊരാൾക്ക്', 710, 1420, NB.cl((t - D * 0.3) / 0.25), {size: 42});
NB.stamp(g, '$5 = $20', 540, 720, NB.cl((t - D * 0.7) / 0.25));
};

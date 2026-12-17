NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(409); s.line(140, 700, 140, 1150, {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.2]]});
NB.label(g, 'കോപ്പ  =  copo', 540, 760, NB.cl((t - D * 0.15) / 0.25), {size: 50});
NB.label(g, 'തൂവാല  =  toalha', 540, 890, NB.cl((t - D * 0.25) / 0.25), {size: 50});
NB.label(g, 'വരാന്ത  =  varanda', 540, 1020, NB.cl((t - D * 0.35) / 0.25), {size: 50});
NB.note(g, '500 YEARS', 540, 1330, {a: NB.cl((t - D * 0.6) / 0.3), size: 90, col: NB.RED});
};

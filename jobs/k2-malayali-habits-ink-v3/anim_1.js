NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(63); s.poly([[180,980],[200,1120],[300,1120],[320,980]], {w: 6}); s.arc(560, 960, 110, Math.PI, 0, {w: 7}); s.line(560, 960, 560, 1140, {w: 6}); s.rect(760, 900, 180, 230, {w: 6}); for (let k = 0; k < 4; k++) s.line(780, 940 + k * 45, 920, 940 + k * 45, {w: 3}); s.curve([[240,1300],[300,1360],[380,1330]], {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.7]]});
NB.label(g, 'ചായ', 250, 1210, NB.cl((t - D * 0.3) / 0.2), {size: 36});
NB.label(g, 'കുട', 560, 1210, NB.cl((t - D * 0.45) / 0.2), {size: 36});
NB.label(g, 'പത്രം', 850, 1210, NB.cl((t - D * 0.6) / 0.2), {size: 36});
};

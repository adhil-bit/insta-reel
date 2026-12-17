NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(707); s.rect(360, 980, 360, 280, {w: 8}); s.rect(480, 920, 120, 60, {w: 6}); s.figure(860, 1400, 260, 'stand', {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.note(g, '1997', 540, 760, {a: NB.cl((t - D * 0.4) / 0.3), size: 100, col: NB.RED});
NB.glow(g, 540, 1120, 240, 'rgba(240,160,170,0.6)', NB.cl((t - D * 0.55) / 0.3));
NB.label(g, 'കൂടുതൽ സുന്ദരം', 540, 1500, NB.cl((t - D * 0.65) / 0.25), {size: 48});
};

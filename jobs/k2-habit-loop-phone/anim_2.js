NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1505); s.rect(410, 760, 260, 460, {w: 8}); s.line(510.0, 1190, 570.0, 1190, {w: 5}); for (let i = 0; i < 3; i++) s.arrow(700, 1100 - i * 90, 700, 1020 - i * 90, {w: 4, head: 16}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.glow(g, 540, 980, 90, 'rgba(240,190,80,0.6)', NB.cl((t - D * 0.40) / 0.1) * (1 - NB.cl((t - D * 0.50) / 0.1)));
NB.glow(g, 540, 980, 90, 'rgba(240,190,80,0.6)', NB.cl((t - D * 0.55) / 0.1) * (1 - NB.cl((t - D * 0.65) / 0.1)));
NB.glow(g, 540, 980, 90, 'rgba(240,190,80,0.6)', NB.cl((t - D * 0.70) / 0.1) * (1 - NB.cl((t - D * 0.80) / 0.1)));
};

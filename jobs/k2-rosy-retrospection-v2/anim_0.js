NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(701); s.rect(300, 880, 480, 380, {w: 9}); s.rect(340, 920, 400, 300, {w: 5}); s.line(460, 880, 400, 760, {w: 5}); s.line(620, 880, 680, 760, {w: 5}); s.line(360, 1260, 340, 1330, {w: 6}); s.line(720, 1260, 740, 1330, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.glow(g, 540, 1070, 200, 'rgba(240,190,80,0.6)', NB.cl((t - D * 0.45) / 0.3));
NB.note(g, '90s', 540, 1080, {a: NB.cl((t - D * 0.5) / 0.3), size: 120, col: NB.RED});
NB.stamp(g, '?', 860, 760, NB.cl((t - D * 0.7) / 0.25), {size: 120});
};

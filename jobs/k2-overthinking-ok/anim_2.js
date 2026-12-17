NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1305); s.rect(410, 760, 260, 460, {w: 8}); s.line(510.0, 1190, 570.0, 1190, {w: 5}); for (let i = 0; i < 4; i++) s.rect(440, 820 + i * 80, 200, 50, {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.stamp(g, 'ബസ്സിൽ ആയിരുന്നു', 540, 1380, NB.cl((t - D * 0.7) / 0.25));
NB.glow(g, 540, 990, 200, 'rgba(240,190,80,0.5)', NB.cl((t - D * 0.7) / 0.3));
};

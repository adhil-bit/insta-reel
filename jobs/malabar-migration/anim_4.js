NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(31); for (let i = 0; i < 6; i++) { s.line(160 + i * 150, 1380, 160 + i * 150, 1120, {w: 7}); s.circle(160 + i * 150, 1080, 55, {w: 5}); } s.poly([[640,900],[720,820],[800,900],[800,980],[640,980],[640,900]], {w: 6}); s.poly([[820,920],[900,840],[980,920],[980,1000],[820,1000],[820,920]], {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.7]]});
NB.blob(g, 540, 1250, 520, 160, 'rgba(70,120,60,1)', NB.cl((t - D * 0.5) / 0.4));
};

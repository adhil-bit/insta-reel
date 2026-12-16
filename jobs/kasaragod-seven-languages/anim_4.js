NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(13); s.poly([[180,1180],[260,860],[420,820],[560,860],[720,820],[880,860],[940,1180]], {w: 9}); for (let i = 0; i < 6; i++) s.rect(280 + i * 105, 780, 50, 50, {w: 6}); s.arc(540, 1180, 70, Math.PI, Math.PI * 2, {w: 7}); const A = s.mark(); for (let i = 0; i < 5; i++) s.curve([[120 + i * 40, 1250 + i * 40], [220 + i * 40, 1230 + i * 40], [320 + i * 40, 1250 + i * 40]], {w: 4}); const B = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
NB.wash(g, [[0,1220],[1080,1220],[1080,1500],[0,1500]], 'rgba(60,100,130,1)', NB.cl((t - D * 0.5) / 0.4));
s.draw(g, t, {parts: [[0, A, 0, D * 0.55], [A, B, D * 0.55, D * 0.8]]});
NB.stamp(g, 'ബേക്കൽ', 820, 640, NB.cl((t - D * 0.6) / 0.25));
};

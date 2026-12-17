NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(207); s.curve([[60,1500],[260,1100],[520,860],[800,900],[1020,1200]], {w: 9}); s.line(300, 1220, 860, 1180, {w: 6}); s.poly([[120,1300],[140,1420],[240,1420],[260,1300]], {w: 6}); const A = s.mark(); for (let i = 0; i < 6; i++) s.circle(400 + i * 80, 1150, 10, {w: 4}); const B = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.35], [A, B, D * 0.35, D * 0.6]]});
NB.wash(g, [[300,1205],[860,1170],[860,1190],[300,1235]], 'rgba(60,110,160,1)', NB.cl((t - D * 0.45) / 0.3));
NB.blob(g, 200, 1360, 70, 40, 'rgba(60,110,160,1)', NB.cl((t - D * 0.6) / 0.3));
NB.stamp(g, 'വെള്ളം', 760, 760, NB.cl((t - D * 0.65) / 0.25));
};

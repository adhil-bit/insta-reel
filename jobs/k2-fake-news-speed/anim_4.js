NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(809); s.figure(540, 1400, 360, 'point', {w: 7}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.stamp(g, 'പുതുമ', 260, 820, NB.cl((t - D * 0.4) / 0.25));
NB.stamp(g, 'ഞെട്ടൽ', 820, 820, NB.cl((t - D * 0.55) / 0.25));
NB.label(g, 'മനുഷ്യർ, റോബോട്ടുകളല്ല', 540, 1520, NB.cl((t - D * 0.7) / 0.25), {size: 44});
};

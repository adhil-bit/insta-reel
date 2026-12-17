NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1509); s.circle(540, 1050, 300, {w: 6, dash: true}); s.arrow(780, 860, 830, 960, {w: 6}); s.arrow(660, 1330, 560, 1350, {w: 6}); s.arrow(270, 1050, 300, 930, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.35]]});
NB.label(g, 'സൂചന', 540, 760, NB.cl((t - D * 0.35) / 0.25), {size: 46});
NB.label(g, 'പതിവ്', 840, 1150, NB.cl((t - D * 0.45) / 0.25), {size: 46});
NB.label(g, 'പ്രതിഫലം', 240, 1150, NB.cl((t - D * 0.55) / 0.25), {size: 46});
NB.stamp(g, 'പതിവ് മാറ്റൂ', 540, 1050, NB.cl((t - D * 0.75) / 0.25));
};

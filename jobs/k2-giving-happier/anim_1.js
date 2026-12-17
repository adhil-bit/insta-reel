NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1403); s.figure(380, 1400, 300, 'stand', {w: 7}); s.circle(760, 1150, 110, {w: 7}); s.curve([[660,1120],[760,1170],[860,1120]], {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.label(g, 'പുതിയ ബോൾ', 760, 960, NB.cl((t - D * 0.5) / 0.25), {size: 46});
};

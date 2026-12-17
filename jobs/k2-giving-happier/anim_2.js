NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1405); s.figure(320, 1400, 260, 'stand', {w: 6}); s.figure(740, 1400, 340, 'stand', {w: 7}); s.curve([[620,1130],[740,1210],[860,1130]], {w: 9}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.wash(g, [[620,1110],[860,1110],[860,1240],[620,1240]], 'rgba(181,40,31,1)', 0.6 * NB.cl((t - D * 0.5) / 0.3));
NB.label(g, 'അമ്മൂമ്മ', 740, 960, NB.cl((t - D * 0.55) / 0.25), {size: 46});
NB.glow(g, 540, 1100, 260, 'rgba(240,190,80,0.45)', NB.cl((t - D * 0.7) / 0.3));
};

NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(5); s.curve([[540,470],[575,640],[610,800],[655,960],[715,1120],[780,1280],[830,1400]], {w: 9}); s.curve([[540,470],[640,480],[700,620],[745,780],[800,940],[860,1100],[905,1260],[880,1400],[830,1400]], {w: 9}); const A = s.mark(); s.arrow(300, 620, 560, 560, {w: 7}); s.text('കർണാടക', 380, 470, {size: 54}); const B = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
NB.wash(g, [[560,520],[640,520],[700,700],[600,700]], 'rgba(181,40,31,1)', NB.cl((t - D * 0.5) / 0.4));
s.draw(g, t, {parts: [[0, A, 0, D * 0.45], [A, B, D * 0.5, D * 0.75]]});
NB.stamp(g, 'കാസർഗോഡ്', 760, 620, NB.cl((t - D * 0.6) / 0.25));
};

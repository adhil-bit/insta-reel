// Closing question on a buzzing phone: the little replies that keep people awake arrive one by one, then the question.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 226 });
S.cam([[0, 540, 1050, 1.1], [D, 540, 1050, 1.0]]);
const back = S.layer(0.6), mid = S.layer(1);
NBX.backdrop(back, '#8f9fd0', '#c9b8e0', 1100, { top: 640, bottom: 1470, t0: 0 });
const T = [0.5, D * 0.26, D * 0.42, D * 0.6], m = { pivot: [540, 1090], sway: 0.008, bob: 4, hz: 0.4, t1: 0.9, fn: t => ({ rot: T.reduce((r, t0) => r + (t > t0 ? 0.035 * Math.sin((t - t0) * 55) * Math.exp(-(t - t0) * 9) : 0), 0) }) };
mid.ink(-0.4, 0.8, b => NBX.phone(b, 540, 1090, 1.0, { body: '#2a9d8f' }), m);
mid.live((g, t) => { NBX.bubbles(g, [{ x: 402, y: 850, w: 120, h: 72, t0: T[0], text: 'ok', size: 40, font: 'Baloo, Inter', weight: 800 }, { x: 402, y: 952, w: 120, h: 72, t0: T[1], text: 'hmm', size: 36, font: 'Baloo, Inter', weight: 800 }, { x: 402, y: 1054, w: 200, h: 72, t0: T[2], text: 'പിന്നെ പറയാം', size: 28 }, { x: 428, y: 1160, w: 250, h: 84, t0: T[3], side: 'r', typing: D * 0.14, text: 'നിങ്ങളുടേത്?', size: 36, col: '#f3c4ba' }], t); }, m);
mid.live((g, t) => { NBX.face(g, 250, 1000, 70, -0.5 + 0.2 * Math.sin(t * 2), t, { sad: true }); NBX.face(g, 840, 1180, 60, -0.3, t + 1, { sad: true }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.write(g, 'കമന്റിൽ പറയൂ', 540, 680, cl((t - D * 0.7) / 0.5), { size: 66, font: 'Baloo, Noto', weight: 800, col: 'accent' }); NBX.ticks(g, 5, 6, t); }); };

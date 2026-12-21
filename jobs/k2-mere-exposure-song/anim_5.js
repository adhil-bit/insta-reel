// Closing question on a buzzing phone: a playlist row at number one, notes floating out, friends answering. Pull-back camera.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 136 });
S.cam([[0, 540, 1050, 1.1], [D, 540, 1050, 1.0]]);
const back = S.layer(0.5), mid = S.layer(1);
back.wash({ e: [540, 1060, 470, 330] }, NB.GOLD, 0.22, { t0: 0, dur: 1 });
back.ink(0.1, 1.0, b => NBX.crowd(b, -40, 1120, 1450, 8, 250, { col: 'gray' }), { pivot: [540, 1450], bob: 5, hz: 0.5, pen: false });
back.live((g, t) => { NBX.musicNotes(g, 250, 1000, t, { n: 4, reach: -120, rise: 300, s: 0.8, col: 'accent' }); NBX.musicNotes(g, 830, 1000, t + 0.5, { n: 4, reach: 120, rise: 300, s: 0.8, col: 'accent' }); });
const T = [0.5, D * 0.3, D * 0.46, D * 0.62], m = { pivot: [540, 1090], sway: 0.008, bob: 4, hz: 0.4, t1: 0.9, fn: t => ({ rot: T.reduce((r, t0) => r + (t > t0 ? 0.035 * Math.sin((t - t0) * 55) * Math.exp(-(t - t0) * 9) : 0), 0) }) };
mid.ink(-0.4, 0.8, b => NBX.phone(b, 540, 1090, 1.0), m);
mid.live((g, t) => { NBX.bubbles(g, [{ x: 402, y: 850, w: 240, h: 72, t0: T[0], text: 'ആദ്യം ഇഷ്ടമല്ല…', size: 28 }, { x: 428, y: 952, w: 250, h: 72, t0: T[1], side: 'r', text: 'ഇപ്പോൾ ഫേവറിറ്റ്!', size: 28 }, { x: 402, y: 1054, w: 240, h: 72, t0: T[2], text: 'എനിക്കും ഒന്നുണ്ട്', size: 28 }, { x: 428, y: 1160, w: 250, h: 84, t0: T[3], side: 'r', typing: D * 0.14, text: 'നിങ്ങളുടെ പാട്ട്?', size: 32, col: '#f3c4ba' }], t); }, m);
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.write(g, 'കമന്റിൽ പറയൂ', 540, 680, cl((t - D * 0.7) / 0.5), { size: 66, font: 'Baloo, Noto', weight: 800, col: 'accent' }); NBX.ticks(g, 5, 6, t); }); };

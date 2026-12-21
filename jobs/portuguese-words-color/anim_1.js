// 1498: blue sea, green palms, a ship riding in to the Kozhikode shore; the year rolls up; traders wait on the sand.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 212 });
S.cam([[0, 500, 1040, 1.03], [D, 570, 1040, 1.07]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
NBX.backdrop(sky, '#bfe0ee', '#5fa3c4', 1150, { top: 620, bottom: 1480, t0: 0 }); sky.wash({ e: [250, 760, 90, 90] }, '#f6c85a', 0.9, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 700, speed: 34 }));
far.wash({ p: [[700, 1160], [1300, 1120], [1300, 1260], [760, 1250]] }, '#e9d49a', 0.95, { t0: 0.3, dur: 0.8, blur: 6, flat: true });
far.ink(0.4, 1.4, b => { NBX.palm(b, 880, 1180, 0.5, { lean: 40, leaf: '#3f7a45', trunk: '#6a4c2e' }); NBX.palm(b, 980, 1184, 0.6, { lean: 50, flip: true, leaf: '#3f7a45', trunk: '#6a4c2e' }); NBX.house(b, 1090, 1190, 0.3, { wall: '#f1d9a8', roof: '#a8452f' }); }, { pivot: [930, 1184], sway: 0.014, pen: false });
far.live((g, t) => { NBX.pal(g, 800, 1235, 110, t, { pose: 'wave', mood: 0.6, shirt: '#d9a23a' }); NBX.pal(g, 860, 1240, 104, t + 1, { pose: 'down', mood: 0.3, shirt: '#c2412d', bottom: 'sari', hair: 'bun' }); NBX.tag(g, 'കോഴിക്കോട്', 900, 900, cl((t - D * 0.4) / 0.3), { to: [930, 1010], size: 46 }); });
const sx = t => -220 + 220 * NBX.eout(cl(t / (D * 0.8))), sm = { pivot: [430, 1300], bob: 8, sway: 0.02, hz: 0.4, fn: t => ({ dx: sx(t) }), t1: 0 };
mid.ink(-0.8, 0.9, b => NBX.ship(b, 430, 1300, 0.98), sm);
mid.live((g, t) => { g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineCap = 'round'; for (let r = 0; r < 3; r++) { g.lineWidth = 6 - r; g.beginPath(); for (let x = -200; x <= 1300; x += 20) { const y = 1310 + r * 50 + Math.sin(x / 70 + t * (2 - r * 0.4) + r * 2) * (12 - r * 3); x === -200 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '1498', 560, 740, cl((t - 0.3) / 1.1), { size: 130, col: 'accent' }); NBX.ticks(g, 1, 6, t); }); };

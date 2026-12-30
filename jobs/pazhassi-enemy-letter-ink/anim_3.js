// The stream at Mavila Thodu, quiet: a calendar leaf, the water sliding by. A sword comes down and stands in the bank, its red sash moving; leaves drift past. No figures.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.268, T2 = D * 0.507, HIT = T2 + 0.35, SX = 410, SY = 1352, BLUE = '#5f7a8a';
const S = NBX.scene({ seed: 304, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 580, 1030, 1.06], [T2, 540, 1040, 1.02], [HIT + 0.3, 520, 1050, 1.04, 'out'], [D, 515, 1055, 1.06]]); S.shake(HIT, 14, 0.4);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [560, 690, 600, 90] }, '#4d5560', 0.3, { t0: T2 - 0.2, dur: 1.6, blur: 30 });
far.ridge(1020, 140, 'rgba(95,122,138,0.3)', { seed: 14, freq: 280, t0: -1, dur: 0.5 }); far.ridge(1110, 90, 'rgba(70,100,80,0.36)', { seed: 6, freq: 190, t0: -1, dur: 0.5 });
far.ink(-1.5, 0.2, b => { for (const [x, s] of [[80, 0.8], [520, 0.7], [700, 0.9], [900, 0.75], [1060, 0.85]]) NBX.tree(b, x, 1178, s, { col: '#7f9c6c', trunk: '#4a4038', h: 220 }); }, { pen: false, pivot: [540, 1178], sway: 0.004, hz: 0.3 });
mid.wash({ r: [-300, 1196, 1700, 300] }, BLUE, 0.42, { t0: -1, dur: 0.5, blur: 18 });
mid.ink(-1.6, -0.2, b => {
  b.curve([[-200, 1186], [120, 1180], [380, 1192], [640, 1182], [900, 1190], [1300, 1180]], { w: 6 });                                   // far bank
  for (const [x, h] of [[60, 40], [150, 30], [600, 44], [640, 30], [980, 40]]) for (const d of [-8, 0, 8]) b.curve([[x + d * .4, 1186], [x + d, 1186 - h * .6], [x + d * 1.8, 1186 - h]], { w: 3, prof: 'tip', amp: .5 });
  for (const [x, y, r] of [[640, 1300, 44], [730, 1318, 26], [900, 1260, 34], [540, 1238, 22]]) { b.disc(x, y, r, { col: '#8c857a', L: 10 }, r * .5); b.arc(x, y, r, PI, 2 * PI, { w: 5 }, r * .5); b.arc(x, y + 2, r, 0.1, PI - 0.1, { w: 2.4, col: 'gray', prof: 'flat' }, r * .3); }
}, { pen: false });
// the sword
mid.ink(-1, -0.5, b => { b.push(SX, SY, 1.2, 0.07);
  const bl = [[0, 0], [-17, -44], [-14, -340], [14, -340], [17, -44]]; b.fill(bl, { col: '#dedad0', L: 30 }); b.poly([...bl, bl[0]], { w: 5 }); b.line(0, -60, 0, -330, { w: 2.4, col: 'gray', prof: 'flat' });
  b.box(-52, -358, 104, 18, { col: '#8a6a3a', L: 10 }); b.rect(-52, -358, 104, 18, { w: 4.5 }); b.box(-10, -432, 20, 74, { L: 20 }); for (let i = 0; i < 4; i++) b.line(-10, -372 - i * 16, 10, -380 - i * 16, { w: 2, col: NB.GOLD, prof: 'flat' }); b.disc(0, -446, 18, { col: '#8a6a3a', L: 8 }); b.circle(0, -446, 18, { w: 4.5 });
  b.pop(); }, { ghost: 0, pen: false, boil: false, t1: 0, pivot: [SX, SY], fn: t => { const u = cl((t - T2 + 0.05) / 0.4); return { a: cl((t - T2 + 0.05) / 0.08), dy: -760 * (1 - u * u), rot: t > HIT ? 0.05 * Math.exp(-(t - HIT) * 4) * Math.sin((t - HIT) * 26) : 0 }; } });
// near bank (covers the tip)
mid.ink(-1.6, -0.2, b => { const bk = [[-200, 1322], [80, 1300], [300, 1308], [470, 1330], [540, 1380], [520, 1470], [-200, 1470]]; b.fill(bk, { col: '#b9a57c', L: 40 }); b.curve(bk.slice(0, 6), { w: 7 });
  for (const [x, h] of [[40, 46], [120, 60], [200, 40], [450, 44]]) for (const d of [-9, 0, 9]) b.curve([[x + d * .4, 1312], [x + d, 1312 - h * .6], [x + d * 1.9, 1312 - h]], { w: 3.4, prof: 'tip', amp: .5 });
  b.hatch(-100, 1350, 560, 90, 9, { dx: 16, dy: 4, col: 'gray' }); }, { pen: false });
mid.live((g, t) => {
  NBX.water(g, -200, 1300, 1210, 1440, t, { n: 20, a: 0.9 });
  for (let i = 0; i < 9; i++) { const u = ((t * 0.11 + i / 9) % 1), x = -80 + 1260 * u, y = 1225 + (i * 61 % 190) + 6 * Math.sin(t * 2 + i); if (x < 560 && y > 1300) continue; g.fillStyle = i % 3 ? '#b08a3c' : '#6f8f5a'; g.globalAlpha = 0.9 * Math.min(1, u * 8, (1 - u) * 8); g.beginPath(); g.ellipse(x, y, 15, 6, 0.3 * Math.sin(t + i), 0, 6.3); g.fill(); }
  for (let i = 0; i < 7; i++) { const u = (t - T2 - i * 0.3) / 2.4; if (u <= 0 || u >= 1) continue; g.fillStyle = i % 2 ? '#b08a3c' : '#6f8f5a'; g.globalAlpha = Math.min(1, u * 5, (1 - u) * 5); g.beginPath(); g.ellipse(180 + i * 120 + 40 * Math.sin(u * 7 + i), 700 + 520 * u, 14, 6, u * 6 + i, 0, 6.3); g.fill(); }
  g.globalAlpha = 1; if (t > HIT) { NBX.ripples(g, 560, 1392, 150, t, { a: 0.8 * cl((t - HIT) / 0.3) }); NBX.burst(g, SX, SY - 10, 90, cl((t - HIT) / 0.45), { n: 9, col: '#8a6a3a', w: 5, rot: 3.4 });
    // the sash on the hilt
    const hx = SX + 0.07 * 420 + 30, hy = SY - 418, a = cl((t - HIT) / 0.4); g.strokeStyle = '#c8963c'; g.lineWidth = 15; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = a; for (const [len, ph, w] of [[150, 0, 15], [110, 1.4, 11]]) { g.lineWidth = w; g.beginPath(); g.moveTo(hx, hy); for (let k = 1; k <= 10; k++) { const v = k / 10; g.lineTo(hx + len * v, hy + 34 * v * v + 16 * v * Math.sin(t * 5 - v * 5 + ph)); } g.stroke(); } g.globalAlpha = 1; }
  NBX.tag(g, 'മാവിലത്തോട്', 700, 985, cl((t - T1) / 0.3), { to: [720, 1230], size: 52 });
});
mid.ink(-1.4, -0.1, b => NBX.calendar(b, 215, 800, 0.62, { head: 'നവംബർ', big: 30, rot: -0.04 }), { pen: false, pivot: [215, 707], sway: 0.012, hz: 0.5 });
sky.live((g, t) => NBX.birds(g, t * (t > HIT ? 1 : 0.4) + (t > HIT ? (t - HIT) * 3 : 0), { n: 5, y: 760, speed: 60, x0: 380, a: cl((t - HIT + 0.1) / 0.3) }));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1805', 250, 985, cl((t + 0.2) / 0.9), { size: 84, col: 'accent', font: 'Baloo, Inter' });
  NBX.ticks(g, 3, 6, t);
}); };

// A tall section through the ground: a red marker runs down the scale while 1800 rolls in; a chisel works along the vault and pots are set inside, the lid slides shut; then the village's own name for it drifts up as a lilac thought.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const GY = 880, T1 = D * 0.34, T2 = D * 0.673, TERRA = '#b5633a', LILAC = '#8f84b8';
const S = NBX.scene({ seed: 205, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 505, 1050, 1.0], [T1, 515, 1062, 1.03], [T2, 520, 1085, 1.06], [T2 + 1.4, 560, 1050, 1.02], [D, 575, 1045, 1.04]]);
const sky = S.layer(0.2), far = S.layer(0.55), mid = S.layer(1);
far.ridge(860, 70, 'rgba(70,100,80,0.26)', { seed: 4, freq: 250, t0: -1, dur: 0.5 });
sky.wash({ e: [470, 740, 250, 130] }, LILAC, 0.34, { t0: T2 + 0.1, dur: 1.4, blur: 28 });
mid.wash({ r: [-300, GY + 8, 1700, 700] }, TERRA, 0.5, { t0: -1, dur: 0.5, blur: 18 });
mid.wash({ e: [395, 1300, 250, 150] }, LILAC, 0.3, { t0: T2 + 0.5, dur: 1.6, blur: 30 });
const DOME = [[200, 1400], [208, 1310], [250, 1235], [320, 1192], [366, 1184], [366, 1150], [414, 1150], [414, 1184], [460, 1192], [530, 1235], [572, 1310], [575, 1322], [640, 1322], [640, 1400]];
mid.ink(-2.2, -0.3, b => {
  for (let i = 0; i < 44; i++) { const x = -120 + b.R() * 1320, y = 930 + b.R() * 520; b.arc(x, y, 7 + b.R() * 8, b.R() * 6, b.R() * 6 + 3.4, { w: 2.4, col: '#8a4526', prof: 'flat', amp: .6 }, 5 + b.R() * 4); }
  for (const yy of [985, 1085]) b.curve([[170, yy], [420, yy + 12], [700, yy - 6], [1180, yy + 8]], { w: 2.4, col: '#8a4526', prof: 'flat', dash: [22, 14] });
  NBX.ground(b, -200, 1380, GY, { tufts: 9, stones: 0 });
  b.fill(DOME, { col: 'paper', L: 60 }); b.fill([[200, 1400], [208, 1310], [250, 1235], [320, 1192], [296, 1260], [276, 1400]], { col: 'rgba(60,44,34,0.26)', L: 30 }); b.fill([[204, 1374], [640, 1374], [640, 1400], [200, 1400]], { col: 'rgba(60,44,34,0.2)', L: 20 });
  b.curve(DOME.slice(0, 5), { w: 8 }); b.line(366, 1186, 366, 1148, { w: 6 }); b.line(414, 1148, 414, 1186, { w: 6 }); b.curve(DOME.slice(7, 12), { w: 8 }); b.poly([DOME[11], DOME[12], DOME[13]], { w: 6 }); b.line(190, 1402, 656, 1402, { w: 8 });
  b.poly([[590, 1400], [590, 1338], [628, 1338]], { w: 3, prof: 'flat', col: 'gray' });
  // the scale down the side
  b.line(150, 906, 150, 1404, { w: 6, prof: 'flat' }); for (let i = 0; i <= 10; i++) b.line(150, 906 + i * 49.6, i % 5 ? 172 : 188, 906 + i * 49.6, { w: i % 5 ? 3 : 5, prof: 'flat', amp: .4 });
  // a surveyor's ranging rod on the surface
  b.line(232, GY, 232, 716, { w: 9, prof: 'flat', col: '#efe6d2' }); for (let k = 0; k < 4; k++) b.line(232, GY - 12 - k * 42, 232, GY - 32 - k * 42, { w: 9, prof: 'flat', col: 'accent', amp: .3 }); b.line(226, GY, 226, 714, { w: 2.4, prof: 'flat' }); b.line(238, GY, 238, 714, { w: 2.4, prof: 'flat' });
}, { pen: false });
far.ink(-1.5, 0.2, b => { NBX.house(b, 850, GY + 2, 0.42); NBX.palm(b, 1000, GY + 2, 0.5, { lean: 36 }); }, { pen: false });
// chisel marks appear along the vault as the chisel works
const NM = 15, ma = i => PI * (1.1 + i * 0.057);
mid.ink(T1 + 0.1, T1 + 2.6, b => { for (let i = 0; i < NM; i++) { const a = ma(i); for (const r of [138, 162]) b.line(390 + Math.cos(a) * r, 1400 + Math.sin(a) * r * 1.22, 390 + Math.cos(a + .03) * (r + 16), 1400 + Math.sin(a + .03) * (r + 16) * 1.22, { w: 3, prof: 'flat', amp: .5 }); } }, { ghost: 0, pen: false });
const pot = (b, x, y, s, pr, col) => { b.push(x, y, s); const L = pr.map(p => [-p[0], p[1]]), top = pr[pr.length - 1]; b.fill([...L, ...pr.slice().reverse()], { col: col ?? TERRA, smooth: true, L: 20 }); b.curve(L, { w: 5 }); b.curve(pr, { w: 5 }); b.line(-pr[0][0], 0, pr[0][0], 0, { w: 5 }); b.disc(0, top[1], top[0], { col: '#3a2a22', L: 6 }, top[0] * .3); b.arc(0, top[1], top[0], 0, 6.3, { w: 4 }, top[0] * .3); b.pop(); };
const drop = t0 => ({ ghost: 0, pen: false, t1: 0, fn: t => { const u = cl((t - t0) / 0.45); return { a: cl(u * 4), dy: -70 * (1 - NBX.eout(u)) - 8 * Math.sin(PI * cl((t - t0 - 0.45) / 0.25)) }; } });
mid.ink(-1, -0.5, b => pot(b, 300, 1396, 0.62, [[30, 0], [70, -26], [84, -76], [56, -112], [64, -128]]), drop(T1 + 1.5));
mid.ink(-1, -0.5, b => pot(b, 404, 1396, 0.72, [[34, 0], [82, -30], [100, -90], [82, -150], [46, -176], [58, -198]], '#a85a36'), drop(T1 + 2.1));
mid.ink(-1, -0.5, b => pot(b, 500, 1396, 0.6, [[26, 0], [60, -20], [66, -52], [50, -64]]), drop(T1 + 2.7));
mid.ink(-1, -0.5, b => { b.box(346, 1132, 88, 20, { col: '#a39a8c', L: 10 }); b.rect(346, 1132, 88, 20, { w: 4.5 }); b.line(360, 1142, 392, 1143, { w: 2.2, prof: 'flat', col: 'gray' }); }, { ghost: 0, pen: false, t1: 0, fn: t => ({ dx: -130 * (1 - NBX.eio(cl((t - T1 - 3.1) / 0.6))) }) });
mid.live((g, t) => {
  // red marker running down the scale
  const m = NBX.eio(cl((t - 0.3) / (T1 * 0.62))), my = 906 + 496 * m; g.strokeStyle = '#b5281f'; g.fillStyle = '#b5281f'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(150, 906); g.lineTo(150, my); g.stroke(); g.beginPath(); g.moveTo(138, my); g.lineTo(96, my - 20); g.lineTo(96, my + 20); g.closePath(); g.fill();
  const da = cl((t - T1 * 0.7) / 0.4) * (1 - cl((t - T1) / 0.4)); if (da > 0) { g.save(); g.globalAlpha = da; g.setLineDash([4, 14]); g.lineWidth = 5; g.beginPath(); g.moveTo(164, 1402); g.lineTo(194, 1402); g.stroke(); g.restore(); }
  // chisel and mallet working along the vault
  const ca = cl((t - T1) / 0.3) * (1 - cl((t - T1 - 2.7) / 0.3)); if (ca > 0) { const a = ma(NM * cl((t - T1 - 0.1) / 2.5)), ph = (t * 3.1) % 1, hit = ph < 0.18 ? ph / 0.18 : 1 - (ph - 0.18) / 0.82, tx = 390 + Math.cos(a) * 132, ty = 1400 + Math.sin(a) * 132 * 1.22; g.save(); g.globalAlpha = ca; g.translate(tx, ty); g.rotate(a + PI / 2); g.scale(0.72, 0.72);
    g.fillStyle = '#2a2a2c'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.setLineDash([]); g.beginPath(); g.moveTo(0, 0); g.lineTo(13, 34); g.lineTo(13, 150); g.lineTo(-13, 150); g.lineTo(-13, 34); g.closePath(); g.fill(); g.stroke();
    g.translate(0, 160 + 60 * hit); g.fillStyle = '#7a5632'; g.fillRect(-52, 0, 104, 60); g.strokeRect(-52, 0, 104, 60); g.fillRect(-170, 20, 118, 18); g.strokeRect(-170, 20, 118, 18); g.restore();
    for (let k = 0; k < 4; k++) { const u = (ph + k * 0.09) % 1; g.fillStyle = TERRA; g.globalAlpha = ca * (1 - u); g.beginPath(); const x = tx + (k - 1.5) * 16 * u, y = ty + 10 + 150 * u * u; g.moveTo(x, y); g.lineTo(x + 10, y + 3); g.lineTo(x + 3, y + 10); g.fill(); } g.globalAlpha = 1; }
});
// the legend: a thought cloud above the village
const CL = [[0, -92], [70, -108], [130, -78], [172, -30], [160, 30], [110, 72], [40, 86], [-40, 90], [-110, 70], [-164, 28], [-170, -30], [-124, -80], [-60, -106]];
mid.ink(T2 + 0.15, T2 + 1.1, b => { b.push(470, 740, 1.2); b.fill(CL, { col: '#ebe6ee', smooth: true, L: 50 }); b.loop(CL, { w: 5, col: '#5d5378' }); b.circle(196, 64, 18, { w: 4.5, col: '#5d5378' }); b.circle(238, 92, 10, { w: 4, col: '#5d5378' }); b.pop(); }, { ghost: 0, pivot: [470, 740], bob: 5, hz: 0.3 });
mid.live((g, t) => { NBX.write(g, 'പാണ്ഡവ ഗുഹ', 470, 760 + 5 * Math.sin((t - T2) * 1.9) * cl((t - T2 - 1.8) / 0.7), cl((t - T2 - 0.9) / 0.8), { size: 50, col: '#4d4370' }); });
far.live((g, t) => NBX.steam(g, 868, GY - 150, 0.8, t, { a: 0.7 }));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const na = 1 - cl((t - T1 + 0.1) / 0.4);
  if (na > 0) { g.save(); g.globalAlpha = na; NBX.roll(g, '1800', 780, 1100, cl((t - 0.35) / (T1 * 0.6)), { size: 160, col: 'accent', font: 'Baloo, Inter' }); g.restore(); NBX.tag(g, 'ഏകദേശം', 700, 935, cl((t - 0.1) / 0.3) * na, { size: 40 }); NBX.tag(g, 'വർഷം പഴക്കം', 780, 1185, cl((t - T1 * 0.55) / 0.3) * na, { size: 48 }); }
  NBX.tag(g, 'മഹാശിലായുഗം', 725, 1010, cl((t - T1 - 0.4) / 0.3), { size: 44 });
  NBX.tag(g, 'മരിച്ചവർക്കായി', 730, 1120, cl((t - T1 - 1.3) / 0.3), { size: 44, rot: 0.02 }); NBX.underline(g, 600, 1170, 260, cl((t - T1 - 1.8) / 0.5), { w: 6 });
  NBX.ticks(g, 4, 6, t);
}); };

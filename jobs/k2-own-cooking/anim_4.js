// A kitchen counter, close: a small hand chops a carrot into uneven coins and a little heart rises with every cut; a step stool slides in; the chunky pieces hop into the bowl.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
// a small hand (solid silhouette, white cuff) holding a kitchen knife; local origin = the fist, blade points right
function knifeHand(b, x, y, s = 1, rot = 0, o = {}) { b.push(x, y, s, rot);
  b.fill([[70, -8], [210, -2], [226, 10], [204, 36], [70, 30]], { col: '#d5dadd', L: 10 }); b.poly([[70, -8], [210, -2], [226, 10], [204, 36], [70, 30], [70, -8]], { w: 4.5 }); b.line(82, 24, 204, 30, { w: 2, prof: 'flat', col: 'gray' });
  b.line(-36, 8, 72, 12, { w: 22, prof: 'flat', col: '#6f4e2c' });
  if (o.hand !== false) { const arm = [[-200, -150], [-150, -196], [-22, -44], [-64, -6]]; b.fill(arm, { col: '#f4ecd8', L: 20 }); b.poly([...arm, arm[0]], { w: 5 }); b.line(-58, -52, -96, -22, { w: 4 });
    b.fill([[-52, -28], [-8, -46], [34, -30], [46, 6], [30, 38], [-24, 40], [-56, 14]], { col: '#1d1a18', smooth: true, L: 14 }); for (const fx of [-22, 0, 22]) b.line(fx, 10, fx + 4, 34, { w: 2, prof: 'flat', col: '#5a5550' }); }
  b.pop(); }
const OCH = '#c99a4e', SAGE = '#6f8f5a', LEAF = '#3f5f3a', CAR = '#cf7a35', TERRA = '#b5643c';
const B1 = D * 0.22, B2 = D * 0.559, CY = 1100, FY = 1432, PER = Math.max(0.3, D * 0.045), NP = 7;
const S = NBX.scene({ seed: 605 });
S.cam([[0, 470, 1010, 1.12], [B1, 520, 1060, 1.0], [B2, 560, 1050, 1.03], [D, 560, 1040, 1.04]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [520, 960, 330, 200] }, OCH, 0.24, { t0: 0, dur: 0.8 }); far.wash({ e: [850, 1010, 170, 130] }, SAGE, 0.24, { t0: B2, dur: 0.8 });
// counter and cupboard
mid.ink(-0.6, 0.3, b => { b.box(-200, CY, 1480, 34, { col: '#8d8a80', a: 0.75, L: 30 }); b.line(-200, CY, 1280, CY, { w: 8 }); b.line(-200, CY + 34, 1280, CY + 34, { w: 5 }); b.box(-200, CY + 36, 1480, FY - CY - 36, { col: '#c9a77a', a: 0.35, L: 30 });
  for (const x of [80, 560, 1040]) b.line(x, CY + 40, x, FY - 4, { w: 3.5, col: 'gray' }); b.line(-200, FY, 1280, FY, { w: 6 }); }, { pen: false });
// tomato and beans waiting
mid.ink(-0.3, 0.6, b => { b.disc(150, CY - 44, 46, { col: '#b3382a', L: 14 }, 42); b.circle(150, CY - 44, 46, { w: 5 }, 42); for (let i = 0; i < 5; i++) { const a = -1.57 + (i - 2) * 0.5; b.line(150, CY - 84, 150 + Math.cos(a) * 22, CY - 84 + Math.sin(a) * 14 + 8, { w: 3.5, col: LEAF, prof: 'tip' }); } b.arc(134, CY - 58, 16, 3.4, 4.6, { w: 3, col: '#e58a7a', prof: 'flat' });
  for (let i = 0; i < 5; i++) b.curve([[220, CY - 8 - i * 9], [290, CY - 16 - i * 8], [356, CY - 6 - i * 9]], { w: 8, col: i % 2 ? '#5d8a45' : '#4c7a3a', prof: 'tip' }); });
// board, carrot
mid.ink(-0.5, 0.5, b => { b.box(410, CY - 24, 330, 24, { col: '#c08f5a', L: 20 }); b.rect(410, CY - 24, 330, 24, { w: 5.5 }); b.line(424, CY - 12, 724, CY - 11, { w: 2, prof: 'flat', col: 'gray' }); });
const cut = t => Math.min(NP, Math.max(0, Math.floor((t - 0.25) / PER)));
mid.live((g, t) => {
  const n = cut(t), len = 230 - n * 20;                                  // the carrot gets shorter with every cut
  NBX.now(g, b => { b.push(440, CY - 52, 1); const cp = [[0, -8], [len * 0.5, -26], [len, -24], [len, 24], [len * 0.5, 26], [0, 8]]; b.fill(cp, { col: CAR, L: 20 }); b.poly([...cp, cp[0]], { w: 5 }); for (let i = 1; i < 5; i++) if (i * 40 < len - 10) b.line(i * 40, -14 - i * 2, i * 40 + 6, -2, { w: 2.2, prof: 'flat', col: '#8a4a1c' }); b.disc(len, 0, 9, { col: '#e6a35e', L: 3 }, 24); b.arc(len, 0, 9, 0, 6.3, { w: 3 }, 24);
    for (const a of [-0.5, 0, 0.45]) b.curve([[0, 0], [-40, a * 60], [-74, a * 110 - 10]], { w: 6, col: LEAF, prof: 'tip' }); b.pop(); }, 21);
  // cut pieces: uneven, landing in a row, later hopping into the bowl
  for (let i = 0; i < n; i++) { const born = 0.25 + (i + 1) * PER, u = cl((t - born) / 0.25), hop = cl((t - B2 - 0.2 - i * Math.max(0.14, (D - B2) * 0.06)) / 0.5), w = [15, 9, 20, 12, 24, 10, 17][i], r = [26, 22, 25, 20, 24, 18, 21][i], x0 = 440 + 240 - i * 20, xr = 706 - i * 11 + (i % 2) * 5, yr = CY - 26 - r * 0.5 - (i % 3) * 3;
    let x = x0 + (xr - x0) * NBX.eout(u), y = CY - 52 + (yr - (CY - 52)) * u * u, rot = (1 - u) * 1.2 + i; if (hop > 0) { const e = NBX.eio(hop), bx = 850 + ((i * 37) % 70) - 35, by = CY - 96 - (i % 3) * 12; x = xr + (bx - xr) * e; y = yr + (by - yr) * e - 170 * Math.sin(Math.PI * e); rot += e * 4; }
    g.save(); g.translate(x, y); g.rotate(Math.sin(rot) * 0.5); g.fillStyle = '#e6a35e'; g.strokeStyle = NB.style.ink; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 0, w * 0.5 + 7, r, 0, 0, 6.2832); g.fill(); g.stroke(); g.fillStyle = CAR; g.beginPath(); g.ellipse(-2, 0, w * 0.3 + 3, r * 0.62, 0, 0, 6.2832); g.fill(); g.restore(); }
  // the bowl (front, drawn over the pieces that have landed)
  NBX.now(g, b => { const bw = [[-110, -70], [-96, -22], [-54, 0], [54, 0], [96, -22], [110, -70]]; b.push(850, CY, 1); b.fill(bw, { col: '#cfd4d8', L: 30 }); b.curve(bw, { w: 6.5 }); b.line(-112, -70, 112, -70, { w: 6 }); b.curve([[-92, -52], [-80, -24], [-48, -10]], { w: 3, col: '#ffffff', prof: 'flat' }); b.pop(); }, 22);
  // the small hand and the knife
  const ka = 1 - cl((t - 0.25 - (NP + 0.6) * PER) / 0.4); if (ka > 0) { const ph = ((t - 0.25) / PER) % 1, up = t < 0.25 ? 60 : 66 * Math.abs(Math.cos(Math.PI * ph)), x = 440 + 230 - cut(t) * 20; g.save(); g.globalAlpha = ka; NBX.now(g, b => knifeHand(b, x - 150, CY - 118 - up, 0.8, 0.42 - up * 0.004), 23); g.restore(); }
  // a little heart for every cut
  for (let i = 0; i < NP; i++) { const u = cl((t - 0.25 - (i + 1) * PER) / Math.max(1.0, D * 0.14)); if (u <= 0 || u >= 1) continue; NBX.heart(g, 610 + Math.sin(i * 2.3) * 70 + Math.sin(u * 5 + i) * 14, CY - 190 - 300 * NBX.eout(u), 0.34 + 0.07 * (i % 3), t, { a: Math.min(1, u * 6, (1 - u) * 3), amp: 0.08 }); }
  const fin = cl((t - B2 - 0.2 - NP * Math.max(0.14, (D - B2) * 0.06) - 0.4) / 0.4); NBX.heart(g, 850, CY - 250, 0.9 * NBX.back(fin), t, { a: cl(fin * 3), bpm: 70 });
  NBX.tag(g, 'അവർ അരിഞ്ഞ പച്ചക്കറി', 560, 730, cl((t - B2 - 0.5) / 0.3), { size: 46 });
});
// the step stool
mid.ink(-1, -0.5, b => { b.push(300, FY, 1); b.fill([[-92, -150], [92, -150], [100, -130], [-100, -130]], { col: '#b98a55', L: 14 }); b.poly([[-92, -150], [92, -150], [100, -130], [-100, -130], [-92, -150]], { w: 5.5 }); b.line(-80, -130, -104, 0, { w: 9 }); b.line(80, -130, 104, 0, { w: 9 }); b.line(-94, -60, 94, -60, { w: 6 }); b.line(-60, -128, -66, -62, { w: 3, col: 'gray' }); b.line(60, -128, 66, -62, { w: 3, col: 'gray' }); b.pop(); },
  { pivot: [300, FY], t1: 0, ghost: 0, pen: false, fn: t => { const u = cl((t - B1) / 0.6); return { dx: -520 * (1 - NBX.eout(u)), rot: 0.05 * Math.sin(u * 9) * (1 - u), a: cl((t - B1 + 0.05) / 0.1) }; } });
mid.live((g, t) => { NBX.footprints(g, [[80, FY + 16], [200, FY + 14]], cl((t - B1 - 0.5) / 0.6), { n: 3, s: 0.62, a: 0.75 }); NBX.tag(g, 'അടുക്കളയിൽ കൂട്ടൂ', 420, 1240, cl((t - B1 - 0.5) / 0.3), { size: 46 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

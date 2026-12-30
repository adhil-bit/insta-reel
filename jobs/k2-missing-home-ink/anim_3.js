// TWIST · a framed picture of home hangs on the wall. Calendar pages fall day after day, the colours drip out of the picture, and the picture itself goes pale.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SL = '#5f7f95', OC = '#c99a4a', TE = '#b5623f', GR = '#7f9468', B1 = D * 0.121, B2 = D * 0.433, B3 = D * 0.723;
const S = NBX.scene({ seed: 314, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 520, 1075, 1.0], [B2, 545, 1085, 1.04], [D, 540, 1100, 1.06]]);
const far = S.layer(0.6), mid = S.layer(1);
const dr = t => NBX.eio(cl((t - B1 - 0.3) / (B3 - B1 - 0.6))), pale = t => 1 - 0.62 * cl((t - B2) / 1.2);
far.wash({ e: [380, 930, 400, 300] }, OC, 0.16, { t0: -0.5, dur: 0.6, blur: 30 });
mid.ink(-0.6, 0.3, b => { b.poly([[250, 700], [380, 640], [510, 700]], { w: 3.5, prof: 'flat' }); b.disc(380, 640, 9, { L: 6 });
  b.fill([[104, 700], [656, 700], [656, 1116], [104, 1116]], { col: '#9a7446', L: 80 }); b.fill([[140, 736], [620, 736], [620, 1080], [140, 1080]], { col: '#f6f0e0', L: 60 }); b.rect(104, 700, 552, 416, { w: 7 }); b.rect(140, 736, 480, 344, { w: 4 });
  b.line(104, 700, 140, 736, { w: 3, prof: 'flat' }); b.line(656, 700, 620, 736, { w: 3, prof: 'flat' }); b.line(104, 1116, 140, 1080, { w: 3, prof: 'flat' }); b.line(656, 1116, 620, 1080, { w: 3, prof: 'flat' });
  b.line(60, 1268, 720, 1268, { w: 8 }); b.line(60, 1290, 720, 1290, { w: 4, col: 'gray', prof: 'flat' }); b.poly([[130, 1292], [130, 1350], [190, 1292]], { w: 5 }); b.poly([[650, 1292], [650, 1350], [590, 1292]], { w: 5 }); }, { pen: false });
mid.live((g, t) => { const k = 1 - dr(t); if (k <= 0) return; g.save(); g.beginPath(); g.rect(142, 738, 476, 340); g.clip();                 // the washes inside the picture
  const E = (x, y, rx, ry, col, a) => { g.globalAlpha = a * k; g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.3); g.fill(); };
  E(380, 850, 300, 120, SL, 0.3); E(300, 820, 200, 80, SL, 0.2); E(545, 806, 38, 38, OC, 0.9); E(545, 806, 60, 60, OC, 0.25); E(380, 1070, 300, 30, GR, 0.6); E(240, 1060, 120, 22, GR, 0.4); g.restore(); });
mid.ink(-0.5, 0.5, b => { NBX.house(b, 350, 1052, 0.56, { roof: 'rgba(40,36,32,0.5)' }); NBX.palm(b, 560, 1052, 0.36, { lean: 40, flip: true }); b.line(150, 1054, 610, 1054, { w: 4 }); }, { boil: false, fn: t => ({ a: pale(t) }) });
mid.ink(-0.5, 0.5, b => { NBX.house(b, 350, 1052, 0.56, { roof: TE, wall: '#e6cf9a' }); NBX.palm(b, 560, 1052, 0.36, { lean: 40, flip: true, leaf: '#55703f', trunk: '#6f5231' }); }, { boil: false, pen: false, fn: t => ({ a: 1 - dr(t) }) });
mid.live((g, t) => { const d = dr(t), cols = [SL, TE, OC, GR, SL, OC]; if (d <= 0) return;                                                    // colour drips off the frame and pools on the shelf
  for (let i = 0; i < 6; i++) { const x = 190 + i * 76, ph = (t * 0.85 + i * 0.29) % 1, a = Math.min(1, ph * 6, (1 - ph) * 5) * Math.sin(Math.PI * cl(d * 1.02)) ; g.save(); g.globalAlpha = a; g.fillStyle = cols[i]; const y = 1124 + ph * ph * 126, r = 9; g.beginPath(); g.moveTo(x, y - r * 2); g.quadraticCurveTo(x + r * 1.25, y, x, y + r); g.quadraticCurveTo(x - r * 1.25, y, x, y - r * 2); g.fill(); g.restore();
    g.save(); g.globalAlpha = 0.5 * d; g.fillStyle = cols[i]; g.beginPath(); g.ellipse(x + (i % 2) * 14, 1262, 16 + 44 * d, 4 + 5 * d, 0, 0, 6.3); g.fill(); g.restore();
    g.save(); g.globalAlpha = 0.55 * Math.sin(Math.PI * cl(d)); g.strokeStyle = cols[i]; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 1082); g.lineTo(x, 1082 + 40 * cl(d * 3)); g.stroke(); g.restore(); } });
mid.ink(-0.4, 0.4, b => { NBX.calendar(b, 860, 900, 0.78); b.disc(860, 770, 9, { L: 6 }); }, { pen: false });
const N = 7, T0 = B1 + 0.1, ST = (B3 - B1) / N;
mid.live((g, t) => { const n = Math.max(0, Math.min(N, Math.floor((t - T0) / ST) + 1)); g.save(); g.font = '800 132px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = '#1b1b1b'; g.fillText(String(1 + n), 860, 982); g.restore();
  for (let i = 0; i < N; i++) { const u = (t - T0 - i * ST) / 1.5; if (u <= 0 || u >= 1) continue; const x = 860 + 70 * Math.sin(u * 4 + i * 2) - 40 * u, y = 930 + u * u * 430, r = Math.sin(u * 5 + i) * 0.7; g.save(); g.translate(x, y); g.rotate(r); g.globalAlpha = Math.min(1, (1 - u) * 3); g.fillStyle = '#fbf7ee'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.beginPath(); g.rect(-96, -84, 192, 168); g.fill(); g.stroke(); g.font = '800 110px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = 'rgba(27,27,27,0.75)'; g.fillText(String(1 + i), 0, 40); g.restore(); }
  NBX.tag(g, 'എന്നും', 850, 700, cl((t - B1 - 0.1) / 0.3), { size: 56 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ഹെഡോണിക് അഡാപ്റ്റേഷൻ', 550, 1296, t, B3 + 0.25, { size: 46, rot: -0.03 });
  NBX.ticks(g, 3, 6, t);
}); };

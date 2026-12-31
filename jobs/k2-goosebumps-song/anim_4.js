// Skin in section, left to right = today to long ago. Left: fine hairs, each with a tiny red muscle that pulls it upright. Right: an ancestor's thick fur bristling in a cold wind. At the end one note does the same to the fine hairs.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.321, T2 = D * 0.802, SY = 1150, FX0 = 590;
const S = NBX.scene({ seed: 515 });
S.cam([[0, 400, 1130, 1.14], [T1 - 0.2, 410, 1125, 1.12], [T1 + 1.0, 600, 1060, 1.0], [T2, 590, 1060, 1.02], [T2 + 0.9, 540, 1060, 1.0], [D, 535, 1060, 1.02]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [800, 900, 300, 220] }, '#5f7286', 0.24, { t0: T1 - 0.2, dur: 1, blur: 34 });
mid.wash({ r: [-300, SY + 4, 1700, 110] }, '#e0b68c', 0.75, { t0: -1, dur: 0.5, blur: 8, flat: true }); mid.wash({ r: [-300, SY + 112, 1700, 190] }, '#d59a78', 0.5, { t0: -1, dur: 0.5, blur: 26, flat: true });
const FOL = [150, 300, 450];                                                   // three fine hairs of today
mid.ink(-2, -1, b => { b.curve([[-200, SY], [200, SY - 2], [560, SY + 2], [900, SY - 2], [1300, SY]], { w: 8 }); b.curve([[-200, SY + 112], [300, SY + 106], [700, SY + 116], [1300, SY + 108]], { w: 3, col: 'gray', prof: 'flat' });
  for (let i = 0; i < 26; i++) { const x = -60 + b.R() * 1240, y = SY + 20 + b.R() * 80; b.arc(x, y, 12 + b.R() * 8, 0, 6.2, { w: 2, col: 'rgba(150,90,50,0.45)', prof: 'flat', amp: .5 }, 8 + b.R() * 4); }
  for (let i = 0; i < 16; i++) { const x = -60 + b.R() * 1240, y = SY + 140 + b.R() * 130; b.arc(x, y, 20 + b.R() * 14, 0, 6.2, { w: 2, col: 'rgba(150,70,50,0.35)', prof: 'flat', amp: .6 }, 14 + b.R() * 8); }
  for (const x of FOL) { const sac = [[x - 12, SY + 4], [x + 60, SY + 120], [x + 96, SY + 150], [x + 122, SY + 138], [x + 116, SY + 104], [x + 14, SY + 4]]; b.fill(sac, { col: '#f1d9bd', smooth: true, L: 20 }); b.curve([[x - 12, SY + 4], [x + 60, SY + 120], [x + 96, SY + 150], [x + 122, SY + 138], [x + 116, SY + 104], [x + 14, SY + 4]], { w: 5 }); b.disc(x + 104, SY + 132, 11, { col: '#8a5a32', L: 5 }); b.line(x + 2, SY + 6, x + 98, SY + 126, { w: 4, col: '#2b2420' }); }
}, { pen: false });
const up = t => Math.max(NBX.eio(cl((t - 0.55) / 0.5)) * (1 - NBX.eio(cl((t - T1 + 0.5) / 0.5))), NBX.eio(cl((t - T2 - 0.75) / 0.35)));
const NF = 120, gust = t => cl((t - T1 - 1.0) / 0.3);
mid.live((g, t) => { g.lineCap = 'round'; const r = up(t);
  for (let k = 0; k < 3; k++) { const x = FOL[k], rr = cl(r * 1.2 - k * 0.1), a = -0.72 * (1 - rr) - 1.42 * rr + 0.05 * Math.sin(t * 4 + k) * rr, Ln = 150;                     // shaft, muscle, bump
    g.strokeStyle = '#b5281f'; g.lineWidth = 9 + 9 * rr; g.beginPath(); g.moveTo(x + 50, SY + 70); g.lineTo(x + 104 - 8 * rr, SY + 10); g.stroke(); g.strokeStyle = '#7d1a14'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x + 44, SY + 66); g.lineTo(x + 98, SY + 8); g.stroke();
    if (rr > 0.1) { g.fillStyle = '#e0b68c'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 46, SY); g.quadraticCurveTo(x, SY - 34 * rr, x + 46, SY); g.fill(); g.stroke(); }
    g.strokeStyle = '#2b2420'; g.lineWidth = 6.5; g.beginPath(); g.moveTo(x, SY + 2); g.quadraticCurveTo(x + Math.cos(a - 0.2) * Ln * 0.5, SY + Math.sin(a - 0.2) * Ln * 0.5, x + Math.cos(a) * Ln, SY + Math.sin(a) * Ln); g.stroke(); }
  // the ancestor's fur
  const fp = cl((t - T1 + 0.1) / 0.8), gu = gust(t); if (fp > 0) for (let i = 0; i < NF; i++) { const x = FX0 + i * 4.6 + Math.sin(i * 5) * 4, vr = Math.sin(i * 12.9898) * 0.5, gr = cl(fp * 1.5 - (i / NF) * 0.5), w = NBX.eio(cl((t - T1 - 1.0 - (NF - i) / NF * 0.5) / 0.3)), a = (-2.55 + vr * 0.2) * (1 - w) + (-1.66 + vr * 0.5 + 0.12 * Math.sin(t * 7 + i * 0.2)) * w + 0.06 * Math.sin(t * 2 + i) * (1 - w), Ln = (110 + (i * 37) % 120) * gr;
    g.strokeStyle = ['#3b2a1c', '#6a4c32', '#8a6a48', '#4a3524'][i % 4]; g.lineWidth = i % 4 === 2 ? 2.6 : 3.6; g.beginPath(); g.moveTo(x, SY + 2); g.quadraticCurveTo(x + Math.cos(a + 0.3 * (1 - w) + 0.22 * vr + 0.12) * Ln * 0.55, SY + Math.sin(a + 0.3 * (1 - w) + 0.22 * vr + 0.12) * Ln * 0.55, x + Math.cos(a) * Ln, SY + Math.sin(a) * Ln); g.stroke(); }
  // cold wind and snow from the right
  const wa = cl((t - T1 - 0.7) / 0.4) * (1 - cl((t - T2 - 0.2) / 0.5)); if (wa > 0) { g.strokeStyle = 'rgba(61,107,140,0.6)'; g.lineWidth = 4; for (let i = 0; i < 7; i++) { const u = (t * 0.9 + i / 7) % 1, x = 1150 - u * 760, y = 760 + i * 46; g.globalAlpha = wa * Math.sin(PI * u); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - 60, y - 16, x - 120, y + 16, x - 190, y); g.stroke(); }
    g.strokeStyle = '#3d6b8c'; g.lineWidth = 3; for (let i = 0; i < 12; i++) { const u = (t * 0.5 + i / 12) % 1, x = 1100 - u * 640 + Math.sin(i * 3) * 40, y = 720 + ((i * 97) % 300) + u * 120; g.globalAlpha = wa * Math.sin(PI * u); for (let k = 0; k < 3; k++) { const an = k * PI / 3 + t; g.beginPath(); g.moveTo(x - Math.cos(an) * 9, y - Math.sin(an) * 9); g.lineTo(x + Math.cos(an) * 9, y + Math.sin(an) * 9); g.stroke(); } } g.globalAlpha = 1; }
  // today: one note falls
  const nu = cl((t - T2 - 0.1) / 0.7); if (nu > 0) { const y = 760 + 200 * NBX.eio(nu); NBX.note(g, 290, y + (nu >= 1 ? 6 * Math.sin(t * 3) : 0), 1.3, { two: true, col: 'accent', rot: -0.1 + 0.2 * Math.sin(t * 3) }); NBX.soundWaves(g, 300, y + 40, t, { a: cl((t - T2 - 0.7) / 0.3), r: 130, ang: PI / 2 }); }
  NBX.ring(g, FOL[1] + 76, SY + 40, 70, 58, cl((t - 1.0) / 0.5) * (t < T1 - 0.2 ? 1 : 0), { w: 7 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'പഴയൊരു ശീലം', 520, 760, cl((t - 0.3) / 0.3) * (1 - cl((t - T1 + 0.3) / 0.3)), { size: 50 });
  NBX.tag(g, 'പൂർവികർ', 760, 690, cl((t - T1 - 0.4) / 0.3), { size: 54 });
  NBX.tag(g, 'ഇന്ന്', 300, 720, cl((t - T2 - 0.3) / 0.3), { size: 54, lineCol: 'accent' });
  NBX.ticks(g, 4, 6, t);
}); };

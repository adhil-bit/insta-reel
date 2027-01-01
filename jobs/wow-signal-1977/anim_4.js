// Macro of a strip-chart recorder: the paper keeps running, the pen keeps drawing a flat line. A tally of tries grows; then three explanation cards drop in, each still a question.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI;
const B1 = D * 0.368, B2 = D * 0.544, B3 = D * 0.76, INK = '#1b1b1b', RED = '#b5281f', SL = '#7d93a8', OC = '#d6ad68', PAPER = '#f8f3e6';
const WX0 = 236, WX1 = 844, WY0 = 1040, WY1 = 1290, LY = 1196, PENX = 720;
const S = NBX.scene({ seed: 775, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 550, 1040, 1.0], [D, 535, 1034, 0.98]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1170, 520, 230] }, SL, 0.24, { t0: 0, dur: 0.6, blur: 36 }); far.wash({ e: [540, 760, 430, 130] }, OC, 0.2, { t0: B2 - 0.2, dur: 0.7 });
// recorder body
mid.ink(-0.5, 0.7, b => {
  b.box(170, 980, 740, 370, { col: '#56616c', L: 60 }); b.fill([[170, 980], [910, 980], [890, 1004], [190, 1004]], { col: '#7d8994', L: 20 }); b.box(170, 1318, 740, 32, { col: '#3b444d', L: 20 });
  b.rect(170, 980, 740, 370, { w: 7 }); b.box(WX0 - 12, WY0 - 12, WX1 - WX0 + 24, WY1 - WY0 + 24, { L: 40 });
  for (const x of [196, 884]) for (const y of [1004, 1326]) b.disc(x, y, 7, { col: '#c9cfd0', L: 4 });
  b.line(180, 1350, 160, 1392, { w: 9, prof: 'flat' }); b.line(900, 1350, 920, 1392, { w: 9, prof: 'flat' }); b.curve([[-100, 1394], [300, 1390], [800, 1396], [1200, 1392]], { w: 5 });
  b.box(506, 946, 68, 40, { L: 14 }); b.disc(540, 962, 9, { col: '#c9cfd0', L: 4 });
});
mid.live((g, t) => {
  const sp = 120, sh = t * sp;
  g.save(); g.beginPath(); g.rect(WX0, WY0, WX1 - WX0, WY1 - WY0); g.clip(); g.fillStyle = PAPER; g.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  g.strokeStyle = 'rgba(143,160,122,0.55)'; g.lineWidth = 2; for (let x = WX0 - (sh % 50); x < WX1 + 50; x += 50) { g.beginPath(); g.moveTo(x, WY0); g.lineTo(x, WY1); g.stroke(); } for (let y = WY0 + 26; y < WY1; y += 50) { g.beginPath(); g.moveTo(WX0, y); g.lineTo(WX1, y); g.stroke(); }
  for (let x = WX0 - (sh % 100); x < WX1 + 100; x += 100) for (const y of [WY0 + 13, WY1 - 13]) { g.fillStyle = '#56616c'; g.beginPath(); g.arc(x, y, 6, 0, 6.3); g.fill(); }
  const ny = x => { const s = (x + sh) * 0.05; return LY + 3.2 * Math.sin(s * 1.7) * Math.sin(s * 0.43) + 1.6 * Math.sin(s * 4.3); };
  g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); for (let x = WX0 - 4; x <= PENX; x += 6) g.lineTo(x, ny(x)); g.stroke();
  g.fillStyle = 'rgba(40,30,20,0.16)'; g.fillRect(WX0, WY0, WX1 - WX0, 16); g.restore();
  // rollers
  for (const x of [WX0 - 34, WX1 + 34]) { g.fillStyle = '#c9cfd0'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, 1165, 20, 0, 6.3); g.fill(); g.stroke(); for (let k = 0; k < 3; k++) { const a = -sh / 20 + k * 2.094; g.beginPath(); g.moveTo(x, 1165); g.lineTo(x + Math.cos(a) * 18, 1165 + Math.sin(a) * 18); g.stroke(); } }
  // pen arm
  const ty = ny(PENX); g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = 9; g.beginPath(); g.moveTo(540, 962); g.lineTo(PENX - 6, ty - 46); g.stroke(); g.lineWidth = 3; g.strokeStyle = '#c9cfd0'; g.beginPath(); g.moveTo(552, 966); g.lineTo(PENX - 16, ty - 50); g.stroke();
  g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.moveTo(PENX, ty); g.lineTo(PENX - 14, ty - 44); g.lineTo(PENX + 10, ty - 48); g.closePath(); g.fill(); g.stroke();
  const lamp = 0.5 + 0.5 * Math.sin(t * 4); g.fillStyle = `rgba(143,160,122,${0.5 + 0.5 * lamp})`; g.beginPath(); g.arc(856, 1006, 9, 0, 6.3); g.fill(); g.lineWidth = 3; g.stroke();
  // tally of tries (upper left), leaves when the explanations arrive
  const out = cl((t - B2 + 0.35) / 0.3), ta = 1 - out;
  if (ta > 0) { g.save(); g.globalAlpha = ta; g.translate(330, 770 - 40 * out); g.rotate(-0.03); g.fillStyle = 'rgba(40,30,20,0.18)'; g.fillRect(-172, -82, 360, 180); g.fillStyle = PAPER; g.fillRect(-180, -90, 360, 180); g.strokeStyle = INK; g.lineWidth = 4.5; g.strokeRect(-180, -90, 360, 180); g.fillStyle = RED; g.beginPath(); g.arc(0, -90, 11, 0, 6.3); g.fill(); g.stroke();
    g.lineCap = 'round'; g.lineWidth = 6.5; for (let i = 0; i < 15; i++) { const p = cl((t - 0.25 - i * (B1 - 0.5) / 15) / 0.16); if (p <= 0) break; const gI = Math.floor(i / 5), k = i % 5, x0 = -140 + gI * 104; g.beginPath(); if (k < 4) { const x = x0 + k * 17; g.moveTo(x, -46 + (k % 2) * 3); g.lineTo(x + 3 * (k % 2 ? -1 : 1), -46 + 92 * p); } else { g.moveTo(x0 - 12, 34); g.lineTo(x0 - 12 + 88 * p, 34 - 66 * p); } g.stroke(); }
    g.restore(); NBX.tag(g, 'പലതവണ', 710, 770 - 40 * out, ta * cl((t - 0.5) / 0.3), { size: 54 }); }
  // explanation cards
  [[290, 736, -0.06], [540, 722, 0.03], [790, 740, 0.07]].forEach(([x, y, r], i) => { const p = cl((t - B2 - i * D * 0.045) / 0.4); if (p <= 0) return; const e = NBX.back(p), un = cl((t - B3 - i * 0.12) / 0.4), bob = 5 * Math.sin(t * 1.6 + i * 2);
    g.save(); g.globalAlpha = cl(p * 3); g.translate(x, y - (1 - e) * 120 + bob + un * 10); g.scale(0.9, 0.9); g.rotate(r + (1 - e) * 0.3 + un * (i - 1) * 0.05 + 0.012 * Math.sin(t * 1.3 + i)); g.fillStyle = 'rgba(40,30,20,0.18)'; g.fillRect(-92, -96, 200, 210); g.fillStyle = PAPER; g.fillRect(-100, -105, 200, 210); g.strokeStyle = INK; g.lineWidth = 4.5; g.lineJoin = 'round'; g.strokeRect(-100, -105, 200, 210);
    g.fillStyle = ['#7d93a8', '#d6ad68', '#8fa07a'][i]; g.globalAlpha *= 0.55; g.fillRect(-100, -105, 200, 40); g.globalAlpha = cl(p * 3); g.lineWidth = 3; g.beginPath(); g.moveTo(-100, -65); g.lineTo(100, -65); g.stroke();
    g.strokeStyle = 'rgba(27,27,27,0.45)'; g.lineWidth = 4; g.lineCap = 'round'; for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(-76, 62 + k * 20); g.lineTo(76 - k * 50 - i * 8, 62 + k * 20); g.stroke(); }
    g.font = '800 104px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = un > 0 ? RED : INK; g.save(); g.translate(0, 34); const k2 = 1 + 0.12 * Math.sin(PI * un); g.scale(k2, k2); g.fillText('?', 0, 0); g.restore(); g.restore(); });
  NBX.stamp(g, 'ഒന്നും കേട്ടില്ല', 452, 1106, t, B1 + 0.15, { size: 50, rot: -0.05 });
  NBX.tag(g, 'ഉറപ്പിച്ചിട്ടില്ല', 540, 892, cl((t - B3 - 0.3) / 0.3), { size: 50, col: RED });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

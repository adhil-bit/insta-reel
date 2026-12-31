// Close on the rock face: a chisel and mallet cut the stepped doorway straight into solid granite, chips pile up. Then a hand-ruled time line runs back from today to Ashoka's time.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.142, T2 = D * 0.75, GY = 1405, DX = 545, CUT = T2 - 0.35;
const S = NBX.scene({ seed: 412, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 580, 1150, 1.1], [T1 + 0.6, 575, 1140, 1.08], [T2 - 0.2, 560, 1080, 1.03], [T2 + 0.8, 540, 1040, 1.0], [D, 532, 1036, 1.02]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [760, 800, 320, 120] }, NB.GOLD, 0.2, { t0: -1, dur: 0.6, blur: 30 }); mid.wash({ e: [540, GY + 40, 700, 50] }, '#b9a06a', 0.4, { t0: -1, dur: 0.5 });
far.live((g, t) => NBX.birds(g, t, { n: 2, y: 690, speed: 22, x0: 600, s: 0.7 }));
const TOP = [[-260, 1040], [60, 960], [330, 912], [640, 900], [900, 930], [1120, 990], [1340, 1080]];
mid.ink(-2.4, -0.1, b => {
  b.fill([...TOP, [1340, GY], [-260, GY]], { col: '#9aa0a6', L: 140 });
  b.fill([[-260, 1046], [60, 966], [330, 918], [640, 906], [900, 936], [1120, 996], [1340, 1086], [1340, 1120], [1100, 1040], [880, 985], [640, 962], [330, 972], [60, 1020], [-260, 1100]], { col: '#cfd0c8', a: 0.8, L: 40 });
  b.fill([[-260, 1300], [1340, 1300], [1340, GY], [-260, GY]], { col: '#5d6470', a: 0.3, L: 40 });
  b.curve(TOP, { w: 9 });
  b.curve([[-100, 1130], [150, 1080], [330, 1150], [420, 1290]], { w: 3, col: 'gray', prof: 'flat' }); b.curve([[330, 1150], [260, 1260], [280, GY]], { w: 2.6, col: 'gray', prof: 'flat' });
  b.curve([[800, 960], [860, 1080], [1000, 1150], [1120, 1300]], { w: 3, col: 'gray', prof: 'flat' }); b.curve([[1000, 1150], [1100, 1120], [1240, 1160]], { w: 2.6, col: 'gray', prof: 'flat' });
  for (const [x, y, r] of [[110, 1240, 56], [930, 1250, 44], [240, 1010, 36]]) b.disc(x, y, r, { col: '#b9a05a', a: 0.22, L: 20 }, r * 0.6);
  b.hatch(-80, 1010, 1260, 380, 70, { dx: 5, dy: 3, col: 'gray', w: 3 }); b.hatch(-60, 1320, 420, 70, 10, { dx: 16, dy: 9, col: 'gray', w: 2.6 }); b.hatch(820, 1320, 380, 70, 10, { dx: -16, dy: 9, col: 'gray', w: 2.6 });
  NBX.ground(b, -260, 1340, GY + 2, { tufts: 6, stones: 3 }); for (const [x, r] of [[200, 34], [246, 24], [1010, 30]]) { b.disc(x, GY - r * 0.7, r, { col: '#7d8f62', a: 0.9, L: 10 }, r * 0.8); b.arc(x, GY - r * 0.7, r, 3.3, 6.2, { w: 3.5 }, r * 0.8); }
}, { pen: false });
// the doorway being cut: three recessed frames, then the dark opening (ghosted from the start so the plan is readable)
mid.ink(0.05, CUT, b => {
  const fr = [[150, 132, 1040], [116, 102, 1076], [84, 74, 1110]], cols = ['#8f8b84', '#7b7771', '#67635e'];
  fr.forEach(([wb, wt, y], i) => { const p = [[DX - wb, GY], [DX - wt, y], [DX + wt, y], [DX + wb, GY]]; b.fill(p, { col: cols[i], L: 60 }); b.poly(p, { w: 6 - i }); if (i) { const [, pw, py] = fr[i - 1]; b.line(DX - pw, py, DX - wt, y, { w: 3, prof: 'flat' }); b.line(DX + pw, py, DX + wt, y, { w: 3, prof: 'flat' }); } });
  b.fill([[DX - 62, GY], [DX - 54, 1138], [DX + 54, 1138], [DX + 62, GY]], { L: 110 }); b.line(DX - 74, 1110, DX - 54, 1138, { w: 3, prof: 'flat' }); b.line(DX + 74, 1110, DX + 54, 1138, { w: 3, prof: 'flat' });
  for (const s of [-1, 1]) for (let k = 0; k < 7; k++) b.line(DX + s * (140 - k * 2.4), 1076 + k * 46, DX + s * (124 - k * 2.4), 1092 + k * 46, { w: 2.6, prof: 'flat', amp: 0.5 });
  b.box(DX - 170, GY - 2, 340, 20, { col: '#bdb8ac', L: 20 }); b.rect(DX - 170, GY - 2, 340, 20, { w: 5 });
}, { pen: false, ghost: 0.22 });
// chips on the ground grow with the work
mid.ink(0.4, CUT, b => { for (let i = 0; i < 22; i++) { const x = DX + 190 + b.R() * 230 - i * 2, y = GY + 4 - b.R() * (26 - Math.abs(x - DX - 300) * 0.1), r = 7 + b.R() * 9, a = b.R() * 6; const p = [[x + Math.cos(a) * r, y + Math.sin(a) * r * 0.6], [x + Math.cos(a + 2.2) * r, y + Math.sin(a + 2.2) * r * 0.6], [x + Math.cos(a + 4.1) * r, y + Math.sin(a + 4.1) * r * 0.6]]; b.fill(p, { col: i % 3 ? '#b3ada2' : '#8d8982', L: 6 }); b.poly([...p, p[0]], { w: 2.6, prof: 'flat', amp: 0.4 }); } }, { pen: false, ghost: 0 });
mid.live((g, t) => {
  const ta = (1 - cl((t - CUT + 0.1) / 0.3)) * cl((t + 0.2) / 0.2);
  if (ta > 0) { const ph = (t * 3.1) % 1, hit = ph < 0.18 ? ph / 0.18 : 1 - (ph - 0.18) / 0.82, u = cl(t / (CUT - 0.1)), cx = DX + 142 - u * 6, cy = 1070 + 240 * u; g.save(); g.globalAlpha = ta; g.translate(cx, cy); g.rotate(PI / 2 + 0.22);
    g.fillStyle = '#2a2a2c'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(13, -34); g.lineTo(13, -176); g.lineTo(-13, -176); g.lineTo(-13, -34); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#8c8c90'; g.fillRect(-16, -188, 32, 14); g.strokeRect(-16, -188, 32, 14);
    g.translate(0, -196 - 70 * hit); g.rotate(0.25 * hit); g.fillStyle = '#7a5632'; g.fillRect(-58, -70, 116, 70); g.strokeRect(-58, -70, 116, 70); g.fillRect(-208, -44, 150, 20); g.strokeRect(-208, -44, 150, 20); g.restore();
    for (let k = 0; k < 6; k++) { const v = (ph + k * 0.07) % 1; g.fillStyle = k % 2 ? '#8d8982' : '#c9c4b8'; g.globalAlpha = ta * (1 - v); g.beginPath(); const x = cx + 6 + (70 + k * 24) * v, y = cy + 6 - 80 * v + 260 * v * v - k * 8 * v; g.moveTo(x, y); g.lineTo(x + 13, y + 4); g.lineTo(x + 4, y + 13); g.fill(); }
    if (ph < 0.2) { g.globalAlpha = ta * (1 - ph / 0.2); g.strokeStyle = '#c2412d'; g.lineWidth = 5; g.lineCap = 'round'; for (let k = 0; k < 4; k++) { const a = 2.2 + k * 0.5; g.beginPath(); g.moveTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16); g.lineTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40); g.stroke(); } } g.globalAlpha = 1; }
  for (let i = 0; i < 7; i++) { const u = ((t * 0.09 + i / 7) % 1); g.fillStyle = `rgba(120,110,96,${0.35 * Math.sin(PI * u)})`; g.beginPath(); g.arc(DX + 80 + ((i * 131) % 380) + u * 50, GY - 30 - ((i * 67) % 200) - u * 50, 3.2, 0, 6.3); g.fill(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ബരാബർ ഗുഹകൾ', 400, 740, cl((t - 0.15) / 0.3) * (1 - cl((t - T2 + 0.3) / 0.3)), { size: 56 });
  NBX.stamp(g, 'ഏറ്റവും പഴയ', 335, 1000, t, D * 0.44, { size: 44, rot: -0.07 });
  // time line: today on the right, the pen runs back to Ashoka's time
  const p = NBX.eio(cl((t - T2) / 0.9)); if (p > 0) { const x1 = 900, x0 = 900 - 700 * p, y = 846; g.save(); g.strokeStyle = '#2b2420'; g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(x1, y); g.lineTo(x0, y + Math.sin(p * 9) * 2); g.stroke(); g.lineWidth = 3.5; for (let k = 0; k <= 22; k++) { const x = 900 - k * 700 / 22; if (x < x0 - 2) break; g.beginPath(); g.moveTo(x, y - (k % 5 ? 10 : 20)); g.lineTo(x, y + 4); g.stroke(); } g.fillStyle = '#c2412d'; g.beginPath(); g.arc(x0, y, 13 + 2 * Math.sin(t * 6), 0, 6.3); g.fill(); g.restore(); }
  NBX.tag(g, 'ഇന്ന്', 880, 772, cl((t - T2 + 0.05) / 0.3), { size: 46 });
  NBX.tag(g, 'അശോക ചക്രവർത്തി', 420, 740, cl((t - T2 - 0.75) / 0.3), { size: 52, lineCol: 'accent' });
  NBX.ring(g, 200, 846, 40, 34, cl((t - T2 - 0.9) / 0.4), { w: 7 });
  NBX.ticks(g, 1, 6, t);
}); };

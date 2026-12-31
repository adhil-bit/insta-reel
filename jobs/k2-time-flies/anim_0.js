// HOOK · A tall hourglass that lets one grain fall at a time (a childhood summer) beside an alarm clock whose hands spin and shed calendar leaves (a year now).
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.403, B2 = D * 0.857, OC = '#d6ad68', SG = '#8fa07a', INK = '#1b1b1b', HX = 300, CX = 760, CY = 1070;
const S = NBX.scene({ seed: 601 });
S.cam([[0, 520, 1062, 0.97], [B1, 540, 1064, 0.97], [B1 + 0.7, 545, 1068, 1.0, 'out'], [D, 535, 1066, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [HX, 1040, 250, 330] }, OC, 0.26, { t0: -1, dur: 0.5, blur: 30 }); far.wash({ e: [CX, 1060, 250, 250] }, '#8ea3b3', 0.2, { t0: -1, dur: 0.5, blur: 30 });
mid.ink(-0.6, 0, b => { b.curve([[-200, 1342], [300, 1338], [700, 1342], [1280, 1338]], { w: 6 }); b.hatch(120, 1352, 360, 18, 8, { dx: 26, dy: 4, col: 'gray' }); b.hatch(620, 1352, 300, 18, 7, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
// hourglass
const GT = 760, GM = 1040, GB = 1320;
mid.ink(-2.4, -0.05, b => {
  const L = [[HX - 150, GT], [HX - 146, GT + 110], [HX - 90, GT + 220], [HX - 14, GM], [HX - 90, GB - 220], [HX - 146, GB - 110], [HX - 150, GB]], Rr = L.map(([x, y]) => [2 * HX - x, y]);
  b.fill([[HX - 140, GT + 60], [HX + 140, GT + 60], [HX + 92, GT + 216], [HX + 12, GM - 6], [HX - 12, GM - 6], [HX - 92, GT + 216]], { col: OC, L: 60 });
  b.fill([[HX - 142, GB - 4], [HX - 80, GB - 34], [HX, GB - 58], [HX + 80, GB - 34], [HX + 142, GB - 4]], { col: OC, L: 20 });
  b.curve(L, { w: 7 }); b.curve(Rr, { w: 7 });
  b.curve([[HX - 136, GT + 62], [HX - 60, GT + 50], [HX + 60, GT + 70], [HX + 136, GT + 60]], { w: 3, prof: 'flat' });
  b.curve([[HX + 96, GT + 90], [HX + 104, GT + 150], [HX + 70, GT + 200]], { w: 3, prof: 'flat', col: 'paper' }); b.curve([[HX + 90, GB - 180], [HX + 112, GB - 120], [HX + 116, GB - 80]], { w: 3, prof: 'flat', col: 'gray' });
  for (const y of [GT - 34, GB]) { b.box(HX - 186, y, 372, 34, { col: '#8a5a2a', L: 30 }); b.rect(HX - 186, y, 372, 34, { w: 7 }); b.line(HX - 176, y + 17, HX + 176, y + 17, { w: 2, prof: 'flat' }); }
  for (const x of [HX - 170, HX + 170]) { b.line(x, GT, x, GB, { w: 9, prof: 'flat' }); b.disc(x, GM, 13, { L: 6 }); b.disc(x, GT + 90, 9, { L: 4 }); b.disc(x, GB - 90, 9, { L: 4 }); }
  for (let i = 0; i < 16; i++) { const x = HX - 110 + b.R() * 220, y = GT + 76 + b.R() * 100; if (Math.abs(x - HX) < 150 - (y - GT) * 0.5) b.disc(x, y, 2.5, { col: '#9a7430', L: 2 }); } });
// alarm clock
mid.ink(-1.7, 0.1, b => {
  b.line(CX - 110, CY + 150, CX - 160, CY + 268, { w: 12, prof: 'flat' }); b.line(CX + 110, CY + 150, CX + 160, CY + 268, { w: 12, prof: 'flat' });
  for (const s of [-1, 1]) { const bell = [[CX + s * 60, CY - 180], [CX + s * 90, CY - 252], [CX + s * 170, CY - 250], [CX + s * 206, CY - 170], [CX + s * 150, CY - 120]]; b.fill(bell, { col: '#b5703a', smooth: true, L: 20 }); b.loop(bell, { w: 6 }); b.line(CX + s * 130, CY - 246, CX + s * 146, CY - 280, { w: 6 }); }
  b.line(CX, CY - 196, CX, CY - 262, { w: 7 }); b.disc(CX, CY - 270, 14, { L: 6 });
  b.disc(CX, CY, 198, { col: '#3a3a3a', L: 60 }); b.disc(CX, CY, 172, { col: '#f8f2e3', L: 60 }); b.circle(CX, CY, 198, { w: 8 }); b.circle(CX, CY, 172, { w: 3.5, prof: 'flat' });
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, r0 = i % 3 ? 150 : 138; b.line(CX + Math.cos(a) * r0, CY + Math.sin(a) * r0, CX + Math.cos(a) * 162, CY + Math.sin(a) * 162, { w: i % 3 ? 3 : 7, prof: 'flat', amp: .3 }); } },
  { pivot: [CX, CY + 268], t1: 0, fn: t => ({ rot: 0.03 * Math.sin(t * 46) * cl((t - B1) / 0.2) * (0.6 + 0.4 * Math.sin(t * 3)) }) });
mid.live((g, t) => {
  // grains: one at a time, slowly
  for (let i = 0; i < 3; i++) { const u = ((t * 0.55 + i / 3) % 1), y = GM - 4 + (GB - 62 - GM) * u * u; g.fillStyle = '#9a7430'; g.beginPath(); g.arc(HX + 2 * Math.sin(i * 5 + t), y, 5, 0, 6.3); g.fill(); }
  g.strokeStyle = '#9a7430'; g.lineWidth = 3; g.setLineDash([3, 14]); g.lineDashOffset = -t * 30; g.beginPath(); g.moveTo(HX, GM); g.lineTo(HX, GB - 60); g.stroke(); g.setLineDash([]);
  // clock hands
  const fast = cl((t - B1) / 0.4), ang = t * 0.5 + fast * (t - B1) * 13, ha = ang / 12 + 1; g.lineCap = 'round';
  if (fast > 0) { g.strokeStyle = 'rgba(181,40,31,0.25)'; g.lineWidth = 60; g.beginPath(); g.arc(CX, CY, 84, ang - 1.5 * fast - 1.57, ang - 1.57); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX + Math.sin(ha) * 86, CY - Math.cos(ha) * 86); g.stroke();
  g.strokeStyle = '#b5281f'; g.lineWidth = 8; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX + Math.sin(ang) * 138, CY - Math.cos(ang) * 138); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(CX, CY, 13, 0, 6.3); g.fill();
  // calendar leaves torn away by the speed
  for (let i = 0; i < 7; i++) { const u = ((t - B1 - 0.2) * 0.75 + i / 7) % 1; if (t < B1 + 0.2 + i * 0.12) continue; const x = CX + 150 + 150 * u, y = CY - 120 - 230 * u + 50 * Math.sin(u * 7 + i), a = Math.min(1, u * 6, (1 - u) * 2.2); g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(u * 5 + i); g.fillStyle = '#fbf7ee'; g.strokeStyle = INK; g.lineWidth = 4; g.fillRect(-26, -32, 52, 64); g.strokeRect(-26, -32, 52, 64); g.fillStyle = '#b5281f'; g.fillRect(-26, -32, 52, 16); g.fillStyle = INK; g.fillRect(-12, -2, 24, 5); g.fillRect(-12, 10, 16, 5); g.restore(); }
  NBX.soundWaves(g, CX - 150, CY - 262, t, { a: 0.8 * fast, r: 60, ang: 4.3 }); NBX.soundWaves(g, CX + 215, CY - 215, t, { a: 0.8 * fast, r: 90, ang: -0.75 });
  NBX.tag(g, 'വേനലവധി', HX, 1408, cl((t + 0.3) / 0.25), { size: 52, rot: -0.02 });
  NBX.tag(g, 'ഒരു വർഷം', CX - 10, 1408, cl((t - B1 - 0.2) / 0.25), { size: 52, rot: 0.02 });
  NBX.write(g, '?', 548, 778, cl((t - B2) / 0.3), { size: 165, font: 'Baloo, Inter', weight: 800, col: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 0, 6, t); }); };

// Ground level: a motor and a power line are struck out; water still pours from the old stone tunnel mouth, runs down a stone channel, greens a field and fills a pot.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.259, B2 = D * 0.75, OCH = '#d9b676', SLATE = '#3f6b86', SAGE = '#6f8f5a', GY = 1012;
const CL = [[226, GY], [246, 1110], [350, 1212], [545, 1300], [800, 1384], [1200, 1470]], CR = [[298, GY], [344, 1092], [476, 1170], [690, 1246], [960, 1312], [1250, 1352]];
const at = (P, u) => { const f = cl(u) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), k = f - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]; };
const ROWS = [0, 1, 2, 3, 4].map(r => [[560 + r * 14, 1040 + r * 38], [1100, 1010 + r * 50]]);
const S = NBX.scene({ seed: 415 });
S.cam([[0, 560, 1000, 1.0], [B1, 550, 1020, 1.02], [D, 590, 1060, 1.05]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [560, 900, 600, 200] }, OCH, 0.3, { t0: -1, dur: 0.6, blur: 40 });
far.ridge(GY - 40, 70, 'rgba(170,128,70,0.3)', { seed: 23, t0: -1, dur: 0.5, freq: 230 });
mid.wash({ r: [-400, GY + 4, 1900, 520] }, OCH, 0.42, { t0: -1, dur: 0.5, blur: 18 });
mid.wash({ p: [[540, 1020], [1300, 990], [1300, 1290], [700, 1240]] }, SAGE, 0.5, { t0: B2 - 0.2, dur: 1.4, blur: 22 });
// struck-out machines (top right): a motor pump and a power line
const gone = { pivot: [760, 780], t1: 0, fn: t => ({ a: 1 - 0.55 * cl((t - B1) / 0.5) }) };
mid.ink(-1.4, -0.1, b => {
  b.push(590, 800, 1); b.fill([[-78, -52], [50, -52], [66, -36], [66, 36], [50, 52], [-78, 52]], { col: '#b9c0c4', L: 24 }); b.poly([[-78, -52], [50, -52], [66, -36], [66, 36], [50, 52], [-78, 52], [-78, -52]], { w: 6 });
  for (let i = 0; i < 6; i++) b.line(-62 + i * 20, -44, -62 + i * 20, 44, { w: 2.6, prof: 'flat', amp: .4 }); b.box(-100, -30, 22, 60, { col: '#6f777c', L: 8 }); b.rect(-100, -30, 22, 60, { w: 4 });
  b.box(66, -10, 34, 20, { L: 8 }); b.poly([[100, -26], [118, -26], [118, 26], [100, 26], [100, -26]], { w: 5 }); b.line(-60, 52, -70, 74, { w: 6 }); b.line(40, 52, 50, 74, { w: 6 }); b.line(-92, 76, 72, 76, { w: 7, prof: 'flat' });
  b.curve([[118, 0], [150, 0], [152, 40], [152, 76]], { w: 9, prof: 'flat', col: '#6f777c' }); b.pop();
  b.push(810, 880, 1); b.line(0, 0, 0, -230, { w: 9, prof: 'root' }); b.line(-64, -196, 64, -196, { w: 7, prof: 'flat' }); b.line(-44, -160, 44, -160, { w: 6, prof: 'flat' }); b.line(-40, -160, 0, -120, { w: 3, prof: 'flat' });
  for (const x of [-58, 58, -38, 38]) b.box(x - 6, (Math.abs(x) > 50 ? -196 : -160) - 18, 12, 16, { L: 4 });
  b.curve([[58, -212], [160, -176], [420, -206]], { w: 3, prof: 'flat' }); b.curve([[38, -176], [150, -140], [420, -168]], { w: 3, prof: 'flat' }); b.curve([[-58, -212], [-110, -196], [-150, -204]], { w: 3, prof: 'flat', col: 'gray' }); b.pop();
}, { ...gone, pen: false });
// the bank with the tunnel mouth, the stone channel, furrows, the pot
mid.ink(-2.2, -0.2, b => {
  b.curve([[-400, GY + 3], [-120, GY]], { w: 7 }); b.curve([[436, GY + 2], [800, GY - 2], [1500, GY + 3]], { w: 7 });
  const bank = [[-120, GY], [-60, 930], [60, 880], [200, 862], [340, 874], [410, 930], [436, GY]]; b.fill(bank, { col: '#c9a468', smooth: false, L: 60 }); b.curve(bank, { w: 7 });
  b.hatch(-40, 900, 160, 80, 7, { dx: 20, dy: 6, col: '#8c6a3e' }); for (const x of [10, 372]) for (const d of [-9, 0, 9]) b.curve([[x + d * .4, 905], [x + d * .7, 885], [x + d * 1.6, 870]], { w: 3, prof: 'tip', amp: .5 });
  const arch = [[196, GY], [196, 950], ...[0, 1, 2, 3, 4, 5, 6].map(i => [262 + Math.cos(PI + i * PI / 6) * 66, 950 + Math.sin(PI + i * PI / 6) * 46]), [328, GY]]; b.fill(arch, { col: '#1f1c1a', L: 40 });
  for (let i = 0; i < 9; i++) { const a = PI + (i + .5) * PI / 9, x = 262 + Math.cos(a) * 86, y = 950 + Math.sin(a) * 62; b.disc(x, y, 18, { col: i % 2 ? '#cdbb9c' : '#a89474', L: 5 }, 14); b.arc(x, y, 18, 0, TAU, { w: 2.6, prof: 'flat', amp: .4 }, 14); }
  for (const x of [176, 348]) for (const y of [966, 996]) { b.disc(x, y, 18, { col: '#cdbb9c', L: 5 }, 14); b.arc(x, y, 18, 0, TAU, { w: 2.6, prof: 'flat', amp: .4 }, 14); }
  // channel bed and its stone edges
  b.fill([...CL, ...CR.slice().reverse()], { col: '#bf9a5e', L: 60 }); b.curve(CL, { w: 6 }); b.curve(CR, { w: 6 });
  for (let i = 1; i < 22; i++) { for (const [P, s] of [[CL, -1], [CR, 1]]) { const [x, y] = at(P, i / 22), k = 0.7 + 0.7 * i / 22; b.disc(x + s * 13 * k, y + (s < 0 ? 9 : -9) * k, 12 * k, { col: (i + (s > 0)) % 3 ? '#cdbb9c' : '#a89474', L: 4 }, 8 * k); b.arc(x + s * 13 * k, y + (s < 0 ? 9 : -9) * k, 12 * k, 0, TAU, { w: 2.2, prof: 'flat', amp: .4 }, 8 * k); } }
  // furrows of the field, fed by a side cut from the channel
  ROWS.forEach(([a, z]) => b.line(a[0], a[1], z[0], z[1], { w: 3.4, col: '#7a5a34', prof: 'flat', amp: 1 }));
  b.curve([[600, 1216], [560, 1150], [552, 1040]], { w: 5, col: '#7a5a34' });
  // clay pot at the channel edge
  const pot = [[212, 1296], [182, 1326], [170, 1372], [190, 1416], [236, 1436], [286, 1432], [322, 1404], [326, 1360], [304, 1322], [276, 1296]]; b.fill(pot, { col: '#b5633a', smooth: true, L: 30 }); b.loop(pot, { w: 6 });
  b.disc(244, 1292, 40, { col: '#8a4526', L: 8 }, 13); b.arc(244, 1292, 40, 0, TAU, { w: 5 }, 13); b.curve([[186, 1370], [196, 1404], [228, 1422]], { w: 2.6, prof: 'flat', col: '#6e3a22' });
  for (let i = 0; i < 12; i++) { const x = -60 + b.R() * 500, y = 1140 + b.R() * 300; if (x > 150 && x < 340 && y > 1270) continue; if (x > at(CL, (y - GY) / 460)[0] - 40) continue; b.arc(x, y, 7 + b.R() * 8, PI, TAU, { w: 2.4, prof: 'flat', col: 'gray' }, 5); }
}, { pen: false });
mid.live((g, t) => {
  // water runs down the channel (B1), a trickle before that
  const p = 0.12 + 0.88 * NBX.eio(cl((t - B1) / 1.5)), n = 40; g.fillStyle = SLATE; g.globalAlpha = 0.94; g.beginPath();
  for (let i = 0; i <= n; i++) { const u = i / n * p, a = at(CL, u), z = at(CR, u), q = [a[0] + (z[0] - a[0]) * 0.14, a[1] + (z[1] - a[1]) * 0.14]; i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }
  for (let i = n; i >= 0; i--) { const u = i / n * p, a = at(CL, u), z = at(CR, u); g.lineTo(a[0] + (z[0] - a[0]) * 0.86, a[1] + (z[1] - a[1]) * 0.86); } g.closePath(); g.fill();
  g.globalAlpha = 1; g.strokeStyle = 'rgba(240,248,252,0.9)'; g.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const u = ((t * 0.16 + i / 16) % 1) * p, u2 = Math.min(p, u + 0.022), w = 0.28 + 0.44 * ((i * 7) % 5) / 4, a = at(CL, u), z = at(CR, u), a2 = at(CL, u2), z2 = at(CR, u2), P = (A, Z, k) => [A[0] + (Z[0] - A[0]) * k, A[1] + (Z[1] - A[1]) * k], q0 = P(a, z, w - 0.1), q1 = P(a2, z2, w), q2 = P(a, z, w + 0.1);
    g.globalAlpha = Math.min(1, (p - u) * 12) * 0.85; g.lineWidth = 2.2 + 2.4 * u; g.beginPath(); g.moveTo(q0[0], q0[1]); g.quadraticCurveTo(q1[0], q1[1], q2[0], q2[1]); g.stroke(); }
  g.globalAlpha = 1;
  // spill at the mouth
  for (let i = 0; i < 5; i++) { const u = (t * 1.3 + i / 5) % 1; g.fillStyle = '#eef5f8'; g.globalAlpha = (1 - u) * cl((t - B1 + 0.2) / 0.4); g.beginPath(); g.arc(240 + i * 11, GY + 4 + 26 * u, 5 - 2 * u, 0, TAU); g.fill(); }
  g.globalAlpha = 1;
  // the side cut wets, then the crop rises (B2)
  const sc = cl((t - B2 + 0.5) / 0.6); if (sc > 0) { g.strokeStyle = SLATE; g.lineWidth = 7; g.beginPath(); g.moveTo(600, 1216); g.quadraticCurveTo(556, 1150, 552 + 0, 1216 - 176 * sc); g.stroke(); }
  ROWS.forEach(([a, z], r) => { for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, x = a[0] + (z[0] - a[0]) * u, y = a[1] + (z[1] - a[1]) * u, gr = NBX.back(cl((t - B2 - 0.1 - i * 0.07 - r * 0.05) / 0.5)), h = (20 + r * 5) * gr; if (gr <= 0) continue; const sw = Math.sin(t * 2.2 + i + r) * 3;
      g.strokeStyle = '#3f5f34'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sw, y - h); g.stroke(); g.fillStyle = (i + r) % 2 ? SAGE : '#86a66a'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + sw + s * h * 0.36, y - h * 0.95, h * 0.42, h * 0.2, s * -0.6, 0, TAU); g.fill(); } } });
  // the pot fills
  const pf = cl((t - B2 - 0.4) / 0.7); if (pf > 0) { g.fillStyle = SLATE; g.globalAlpha = pf; g.beginPath(); g.ellipse(244, 1292, 33, 9.5, 0, 0, TAU); g.fill(); g.globalAlpha = 1; NBX.ripples(g, 244, 1292, 50, t, { col: '#eef5f8', a: pf }); }
  NBX.cross(g, 594, 804, 74, cl((t - D * 0.04) / 0.35), { w: 13 }); NBX.cross(g, 810, 770, 74, cl((t - D * 0.14) / 0.35), { w: 13 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ഇന്നും!', 290, 730, t, B1 + 0.5, { size: 76, rot: -0.07 });
  NBX.tag(g, 'കൃഷി', 700, 950, cl((t - B2 - 0.5) / 0.3), { size: 56, lineCol: 'accent' });
  NBX.ticks(g, 4, 6, t);
}); };

// Top view of the desert floor: long straight ground lines (invented geometry) are drawn by the pen; then, beside a dry riverbed, a row of little spiral pits appears and gets its name.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.16, B2 = D * 0.408, B3 = D * 0.832, OCH = '#d9b676', SLATE = '#3f6b86';
const PITS = [[272, 1340, 60], [418, 1292, 68], [572, 1250, 76], [726, 1200, 68], [868, 1156, 58]];
const S = NBX.scene({ seed: 412, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 500, 960, 1.05], [B2, 520, 990, 1.03], [B2 + 1.4, 560, 1070, 1.03], [D, 570, 1085, 1.05]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [540, 1040, 640, 470] }, OCH, 0.34, { t0: -1, dur: 0.6, blur: 44 });
far.wash({ e: [760, 820, 260, 150] }, '#b98a4c', 0.16, { t0: -1, dur: 0.6, blur: 30 });
// desert floor texture and the dry riverbed
mid.ink(-2, -0.3, b => {
  for (let i = 0; i < 40; i++) { const x = -40 + b.R() * 1160, y = 660 + b.R() * 800; b.arc(x, y, 5 + b.R() * 7, 0, TAU, { w: 2, prof: 'flat', col: 'pale', amp: .4 }, 4 + b.R() * 3); }
  b.curve([[-80, 1420], [160, 1440], [420, 1380], [640, 1330], [860, 1262], [1160, 1220]], { w: 3, col: 'gray', prof: 'flat', dash: [22, 12] });
  b.curve([[-80, 1480], [200, 1492], [460, 1440], [700, 1384], [900, 1320], [1160, 1284]], { w: 3, col: 'gray', prof: 'flat', dash: [22, 12] });
  for (let i = 0; i < 9; i++) { const x = 60 + i * 120, y = 1462 - i * 24; b.curve([[x, y], [x + 22, y - 7], [x + 48, y - 2]], { w: 2, col: 'pale', prof: 'flat' }); }
}, { pen: false });
// the giant lines: a long wedge, crossing straight lines, a zigzag, rays from one point
const LCOL = '#8c6a3e';
mid.ink(-0.5, 0.7, b => {
  b.fill([[110, 1090], [760, 700], [800, 742], [124, 1104]], { col: 'rgba(250,240,214,0.7)', L: 40 });
  b.poly([[110, 1090], [760, 700], [800, 742], [124, 1104], [110, 1090]], { w: 5, col: LCOL, amp: .8 });
  b.line(70, 800, 1010, 1010, { w: 4, col: LCOL, amp: .7 }); b.line(84, 826, 1000, 1034, { w: 2.4, col: LCOL, amp: .7, prof: 'flat' });
});
mid.ink(0.5, B1 + 0.9, b => {
  b.poly([[200, 700], [252, 800], [304, 700], [356, 800], [408, 700], [460, 800], [512, 700]], { w: 4.5, col: LCOL, amp: .8 });
  for (let i = 0; i < 7; i++) { const a = PI * 0.74 + i * 0.2; b.line(900, 800, 900 + Math.cos(a) * (230 + (i % 3) * 60), 800 + Math.sin(a) * (150 + (i % 3) * 40), { w: 3.2, col: LCOL, amp: .7, prof: 'tip' }); }
  b.line(150, 960, 420, 1180, { w: 3, col: LCOL, amp: .7 });
});
// the pits, one after another (B2)
PITS.forEach(([x, y, r], i) => mid.ink(B2 + i * 0.22, B2 + 0.5 + i * 0.22, b => {
  b.disc(x + 7, y + 9, r * 1.08, { col: 'rgba(60,40,20,0.22)', L: 8 }); b.disc(x, y, r * 1.05, { col: '#e6cd9a', L: 12 }); b.disc(x, y, r * 0.72, { col: '#cfa96c', L: 8 }); b.disc(x, y, r * 0.44, { col: '#a87b45', L: 6 }); b.disc(x, y, r * 0.2, { col: '#274a61', L: 5 });
  const p = []; for (let k = 0; k <= 60; k++) { const u = k / 60, a = i * 1.3 + u * 2.6 * TAU, rr = r * (1 - 0.8 * u); p.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } b.poly(p, { w: 4.5, amp: .8 });
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + i; b.arc(x + Math.cos(a) * r * 1.13, y + Math.sin(a) * r * 1.13, 6, 0, TAU, { w: 2, prof: 'flat', amp: .3 }, 5); }
}, { ghost: 0, pen: i === 2 }));
// the hidden channel that links them (hint for the next scene)
mid.ink(B3 - 0.4, B3 + 0.7, b => { b.curve([[60, 1404], ...PITS.map(p => [p[0], p[1]]), [1040, 1094]], { w: 5, col: SLATE, prof: 'flat', dash: [16, 14] }); }, { ghost: 0, pen: false });
mid.live((g, t) => {
  // wind-blown sand streaks across the plain
  g.strokeStyle = 'rgba(150,112,60,0.4)'; g.lineCap = 'round'; g.lineWidth = 3;
  for (let i = 0; i < 9; i++) { const u = ((t * 0.13 + i / 9) % 1), x = -100 + 1300 * u, y = 690 + (i * 173 % 720) + 14 * Math.sin(u * 8 + i); g.globalAlpha = Math.sin(PI * u) * 0.8; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 8, x + 90, y - 3); g.stroke(); }
  g.globalAlpha = 1;
  PITS.forEach(([x, y, r], i) => { const a = cl((t - B2 - 0.6 - i * 0.22) / 0.4); if (a > 0) NBX.pulse(g, x, y, r * 0.5, t + i * 0.3, { a: 0.45 * a, n: 1, col: '#f4f8fa' }); });
  NBX.tag(g, 'ഭീമൻ വരകൾ', 640, 668, cl((t - B1) / 0.3), { to: [560, 815], size: 50 });
  NBX.tag(g, 'പുക്കിയോസ്', 730, 985, cl((t - B3) / 0.3), { to: [726, 1150], size: 62, lineCol: 'accent' });
  g.save(); g.translate(572, 1250); g.rotate(-0.3); NBX.ring(g, 0, 0, 368, 104, cl((t - B2 - 1.3) / 0.7), { w: 8 }); g.restore();
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  
  NBX.ticks(g, 1, 6, t);
}); };

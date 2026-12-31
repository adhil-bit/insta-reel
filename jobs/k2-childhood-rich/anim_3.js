// TRUTH · the 1998 question as two sheets pinned side by side. Left: my stack is small but taller than everyone else's. Right: my stack is twice as big, yet the others tower over it. Half a pie fills, the pen rings the left sheet and crosses the right one.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.127, B2 = D * 0.291, T3 = D * 0.52, T4 = D * 0.76, BY = 1246;
const ST = [[205, 4, 1, 0], [330, 2, 0, 0.1], [440, 2, 0, 0.16], [645, 8, 1, 0.24], [765, 12, 0, 0.3], [875, 12, 0, 0.36]];      // x, coins, mine?, delay
const S = NBX.scene({ seed: 524, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 0.96], [B2, 540, 1050, 0.99], [T3 + 0.5, 500, 1060, 1.03], [D, 490, 1060, 1.05]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [320, 1100, 250, 290] }, NB.GOLD, 0.24, { t0: T3, dur: 1.0 }); far.wash({ e: [760, 1100, 250, 290] }, '#5f7a8a', 0.14, { t0: -1, dur: 0.6 });
for (const [x, rot, t0] of [[320, -0.018, -1.4], [760, 0.02, -0.9]]) mid.ink(t0, t0 + 1.5, b => { b.push(x, 1040, 1, rot);
  b.fill([[-196, -236], [202, -236], [202, 246], [-196, 246]], { col: 'rgba(40,30,20,0.14)', L: 30 }); const sh = [[-204, -246], [196, -246], [196, 204], [160, 240], [-204, 240]]; b.fill(sh, { col: '#fbf7ee', L: 60 }); b.poly([...sh, sh[0]], { w: 6 }); b.fill([[196, 204], [160, 204], [160, 240]], { col: '#d9d1bd', L: 6 }); b.poly([[196, 204], [160, 204], [160, 240]], { w: 3.5 });
  b.fill([[-46, -262], [46, -266], [48, -232], [-44, -228]], { col: '#c9a25a', a: 0.75, L: 8 });
  b.line(-176, BY - 1040 + 4, 172, BY - 1040 + 4, { w: 6 }); b.hatch(-170, BY - 1040 + 12, 320, 14, 7, { dx: 20, dy: 4, col: 'gray', w: 2.4 });
  for (let i = 1; i <= 4; i++) b.line(-190, BY - 1040 - i * 76, -176, BY - 1040 - i * 76, { w: 2.6, col: 'gray', prof: 'flat' }); b.pop(); }, { pen: t0 > -1 });
const nAt = (t, n, d) => n * NBX.eio(cl((t - B1 - d * D * 0.5) / Math.min(1.5, D * 0.16)));
mid.live((g, t) => {
  for (const [x, n, mine, d] of ST) { const k = nAt(t, n, d), full = Math.floor(k + 0.001); g.lineWidth = 3.2; g.strokeStyle = '#2b2420';
    for (let i = 0; i < full; i++) { const y = BY - 8 - i * 19, dx = Math.sin(i * 2.3 + x) * 3; g.fillStyle = mine ? (i % 2 ? '#d9a23a' : '#e2b24e') : (i % 2 ? '#a9adb0' : '#b9bdc0'); g.beginPath(); g.ellipse(x + dx, y, 46, 13, 0, 0, 6.3); g.fill(); g.stroke(); g.beginPath(); g.ellipse(x + dx, y - 9, 46, 13, 0, 0, 6.3); g.fill(); g.stroke(); }
    if (k > 0 && full < n) { const f = k - full, y = BY - 8 - full * 19 - 9 - (1 - f) * 240; NBX.coin(g, x, y, 30, t * 9 + x, { col: mine ? '#d9a23a' : '#a9adb0', a: cl(f * 4), sym: '' }); }
    if (mine && full > 0) { const ty = BY - 26 - (full - 1) * 19 - 9; g.strokeStyle = '#2b2420'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, ty); g.lineTo(x, ty - 62); g.stroke(); g.fillStyle = '#c2412d'; g.beginPath(); g.moveTo(x, ty - 62); g.lineTo(x + 40 + 4 * Math.sin(t * 6), ty - 50 + 3 * Math.sin(t * 6 + 1)); g.lineTo(x, ty - 36); g.fill(); } }
  // the choice: ring the left sheet, cross the right one
  NBX.ring(g, 322, 1064, 228, 232, cl((t - T3) / 0.6), { w: 9 });
  NBX.cross(g, 762, 890, 62, cl((t - T3 - 0.9) / 0.4), { w: 13 });
  // "more than those around me": a dashed level from the top of my stack across the others
  const lv = cl((t - T4 + 0.5) / 0.5); if (lv > 0) { g.save(); g.strokeStyle = '#c2412d'; g.lineWidth = 6; g.setLineDash([16, 12]); g.lineCap = 'round'; g.beginPath(); g.moveTo(150, BY - 96); g.lineTo(150 + 350 * lv, BY - 96); g.stroke(); g.setLineDash([]); g.restore(); NBX.arrow(g, [[385, BY - 50], [400, BY - 76], [385, BY - 104]], cl((t - T4 + 0.1) / 0.3), { w: 6, head: 18 }); }
  for (let i = 0; i < 6; i++) { const u = ((t * 0.07 + i / 6) % 1); g.fillStyle = `rgba(160,140,100,${0.4 * Math.sin(PI * u)})`; g.beginPath(); g.arc(120 + ((i * 197) % 840), 1380 - ((i * 71) % 600) - u * 50, 3, 0, 6.3); g.fill(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, '1998', 260, 690, t, B1, { size: 56, rot: -0.07 });
  // about half of them: a pie that fills to one half
  const pa = cl((t - B2) / 0.3), pf = NBX.eio(cl((t - B2 - 0.2) / 0.8)); if (pa > 0) { g.save(); g.globalAlpha = pa; g.translate(560, 706); g.fillStyle = '#fbf7ee'; g.beginPath(); g.arc(0, 0, 50, 0, 6.3); g.fill(); g.fillStyle = '#c2412d'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 50, -PI / 2, -PI / 2 + PI * pf); g.closePath(); g.fill(); g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 50, 0, 6.3); g.stroke(); g.restore(); }
  NBX.tag(g, 'പകുതി പേർ', 780, 708, cl((t - B2 - 0.5) / 0.3), { size: 50 });
  NBX.tag(g, 'എനിക്ക്', 290, 1322, cl((t - B1 - 0.3) / 0.3), { size: 46 }); NBX.tag(g, 'ചുറ്റുമുള്ളവർ', 720, 1322, cl((t - B1 - 0.9) / 0.3), { size: 46 });
  const la = cl((t - B1 - 0.3) / 0.3), lb = cl((t - B1 - 0.9) / 0.3); g.lineWidth = 3.2; g.strokeStyle = '#2b2420'; for (const [x, col, a] of [[168, '#d9a23a', la], [508, '#a9adb0', lb]]) if (a > 0) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.ellipse(x, 1320, 26, 12, 0, 0, 6.3); g.fill(); g.stroke(); g.globalAlpha = 1; }
  NBX.tag(g, 'കുറച്ച്', 330, 890, cl((t - T3 - 0.4) / 0.3), { size: 54 });
  NBX.stamp(g, 'കൂടുതൽ!', 335, 1020, t, T4, { size: 56, rot: -0.06 });
  NBX.ticks(g, 3, 6, t);
}); };

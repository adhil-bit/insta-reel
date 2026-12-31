// TOP VIEW · Two rows of cards on a table. The colourful, all-different ones spread into a long row of memories; the identical grey ones slide together into a single card. A new card is dealt and the row grows.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.155, B2 = D * 0.447, B3 = D * 0.714, INK = '#1b1b1b', YT = 880, YB = 1200, CW = 94, CH = 140, GXC = 720;
const COL = ['#d6ad68', '#8fa07a', '#8ea3b3', '#c9774a', '#e6d9b8', '#b9a3c0', '#d6ad68'];
const S = NBX.scene({ seed: 605, wipeIn: true, wipeOut: true });
S.cam([[0, 520, 1010, 1.0], [B2, 540, 1015, 0.97], [D, 556, 1020, 0.99]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ r: [-300, 640, 1700, 840] }, '#9a7a52', 0.16, { t0: -1, dur: 0.5, blur: 30 }); far.wash({ e: [540, YT, 520, 170] }, '#d6ad68', 0.2, { t0: B1, dur: 1, blur: 30 });
mid.ink(-0.6, 0.2, b => { for (let i = 0; i < 4; i++) b.curve([[-100, 760 + i * 190], [400, 752 + i * 190], [1200, 764 + i * 190]], { w: 2, prof: 'flat', col: 'pale' }); for (let i = 0; i < 12; i++) { const x = 100 + b.R() * 860, y = 700 + b.R() * 700; b.curve([[x, y], [x + 40, y + 4], [x + 90, y - 2]], { w: 1.8, prof: 'flat', col: 'pale', amp: .4 }); } }, { pen: false });
const DOO = [
  g => { g.beginPath(); g.moveTo(-34, 26); g.lineTo(-8, -22); g.lineTo(6, 2); g.lineTo(18, -12); g.lineTo(36, 26); g.closePath(); g.stroke(); },
  g => { for (const y of [-10, 12]) { g.beginPath(); g.moveTo(-34, y); g.bezierCurveTo(-22, y - 18, -12, y + 18, 0, y); g.bezierCurveTo(12, y - 18, 22, y + 18, 34, y); g.stroke(); } },
  g => { g.beginPath(); g.moveTo(0, -34); g.lineTo(24, -6); g.lineTo(0, 22); g.lineTo(-24, -6); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(0, 22); g.quadraticCurveTo(14, 34, 2, 44); g.stroke(); },
  g => { g.beginPath(); g.arc(0, -10, 24, 0, 6.3); g.stroke(); g.beginPath(); g.moveTo(0, 14); g.lineTo(0, 40); g.stroke(); },
  g => { g.beginPath(); g.moveTo(-36, 12); g.lineTo(36, 12); g.lineTo(22, 32); g.lineTo(-24, 32); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(0, 12); g.lineTo(0, -34); g.lineTo(26, 2); g.stroke(); },
  g => { g.beginPath(); g.arc(0, 0, 16, 0, 6.3); g.stroke(); for (let i = 0; i < 8; i++) { const a = i * 0.785; g.beginPath(); g.moveTo(Math.cos(a) * 24, Math.sin(a) * 24); g.lineTo(Math.cos(a) * 36, Math.sin(a) * 36); g.stroke(); } },
  g => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -1.5708 + i * 0.6283, r = i % 2 ? 14 : 34; i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.stroke(); }];
function card(g, x, y, rot, col, doo, s = 1, hi = false) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = 'rgba(30,30,30,0.24)'; g.beginPath(); g.roundRect(-CW / 2 + 7, -CH / 2 + 10, CW, CH, 10); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(-CW / 2, -CH / 2, CW, CH, 10); g.fill(); g.strokeStyle = hi ? '#b5281f' : INK; g.lineWidth = hi ? 8 : 5; g.stroke();
  g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; if (doo) { g.lineWidth = 4.5; doo(g); } else { g.globalAlpha = 0.45; g.lineWidth = 5; for (let r = 0; r < 3; r++) { g.beginPath(); g.moveTo(-28, -24 + r * 24); g.lineTo(28 - r * 12, -24 + r * 24); g.stroke(); } } g.restore(); }
const SP = 105, tx = i => 540 + (i - 3) * SP, gx = i => 540 + (i - 3.5) * 104;
mid.live((g, t) => {
  // grey, identical days
  const sq = eio(cl((t - B2 - 0.1) / Math.max(0.9, (B3 - B2) * 0.55)));
  for (let i = 0; i < 8; i++) { const x = gx(i) + (GXC - gx(i)) * sq, y = YB + (1 - sq) * 6 * Math.sin(i * 2.1) - sq * (7 - i) * 2.2; card(g, x + sq * (i - 3.5) * 1.6, y, (1 - sq) * 0.05 * Math.sin(i * 1.7) + 0.02 * Math.sin(i), '#bdb6a8', null, 1); }
  if (sq > 0 && sq < 1) NBX.arrow(g, [[170, YB + 112], [320, YB + 124], [GXC - 110 - 180 * (1 - sq), YB + 112]], cl(sq * 3), { w: 7, col: 'gray' });
  // colourful, all different: from a pile to a long row
  const dt = Math.max(0.16, (B2 - B1) * 0.11);
  for (let i = 5; i >= 0; i--) { const k = eio(cl((t - B1 - 0.1 - i * dt) / 0.45)), x = 200 + i * 5 + (tx(i) - 200 - i * 5) * k, y = YT - i * 4 * (1 - k) - 70 * Math.sin(Math.PI * k); card(g, x, y, (1 - k) * (0.12 * Math.sin(i * 2.3)) + 0.03 * Math.sin(i * 1.3 + t * 0.8), COL[i], DOO[i], 1 + 0.12 * Math.sin(Math.PI * k)); }
  // empty seventh place, then the new card
  const sl = cl((t - B3 + 0.5) / 0.3) * (1 - cl((t - B3 - 0.55) / 0.2)); if (sl > 0) { g.save(); g.globalAlpha = sl; g.strokeStyle = '#b5281f'; g.lineWidth = 5; g.setLineDash([12, 10]); g.beginPath(); g.roundRect(tx(6) - CW / 2, YT - CH / 2, CW, CH, 10); g.stroke(); g.restore(); }
  const nk = NBX.eout(cl((t - B3 - 0.15) / 0.5)); if (nk > 0) { card(g, tx(6) + (1 - nk) * 260, YT + (1 - nk) * 420, (1 - nk) * 2.2, '#fbf7ee', DOO[6], 1 + 0.4 * (1 - nk), true); NBX.burst(g, tx(6), YT, 130, cl((t - B3 - 0.6) / 0.4), { n: 10 }); }
  // length bars
  const top = cl((t - B1 - 0.2 - 5 * dt) / 0.5), wT = (tx(5) - tx(0) + CW) + SP * nk, x0 = tx(0) - CW / 2;
  if (top > 0) { g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, YT + 112); g.lineTo(x0 + wT * eio(top), YT + 112); g.moveTo(x0, YT + 96); g.lineTo(x0, YT + 128); if (top >= 1) { g.moveTo(x0 + wT, YT + 96); g.lineTo(x0 + wT, YT + 128); } g.stroke(); g.restore(); }
  if (sq >= 1) { g.save(); g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(GXC - CW / 2, YB + 108); g.lineTo(GXC + CW / 2, YB + 108); g.moveTo(GXC - CW / 2, YB + 92); g.lineTo(GXC - CW / 2, YB + 124); g.moveTo(GXC + CW / 2, YB + 92); g.lineTo(GXC + CW / 2, YB + 124); g.stroke(); g.restore(); }
  NBX.write(g, 'പുതുമ', 540, 728, cl((t - 0.35) / 0.5), { size: 84, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.underline(g, 430, 748, 220, cl((t - 0.9) / 0.4), { w: 7 });
  NBX.tag(g, 'കൂടുതൽ ഓർമ്മകൾ', 372, YT + 172, cl((t - B1 - 0.3 - 5 * dt) / 0.25), { size: 40, rot: -0.02 });
  NBX.tag(g, 'ഒന്നായി ചുരുങ്ങും', 380, YB + 6, cl((t - B2 - 0.2 - Math.max(0.9, (B3 - B2) * 0.55)) / 0.25), { size: 44, rot: 0.02 });
  NBX.stamp(g, 'പുതിയത്!', 800, YT + 196, t, B3 + 0.75, { size: 52, rot: -0.07 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

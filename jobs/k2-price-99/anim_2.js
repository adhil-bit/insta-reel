// The bill unrolls on the table: twelve lines, every one of them 99. Then the total rolls up beside it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.391, B2 = D * 0.632, X0 = 180, X1 = 560, ROW = 45, Y0 = 742;
const OCH = '#d9b25a', TER = '#c0704a', SAGE = '#8fa07a', SLATE = '#6f8fa6', CREAM = '#f6efdc', KRAFT = '#c9a878', TAGC = '#f3e2b3';
function ptag(g, x, y, s, rot, txt, o = {}) { if ((o.a ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.rotate(rot); g.scale(s * (o.sx ?? 1), s); const w = 520, h = 330, ink = NB.style.ink, lw = Math.min(20, 7 / s);
  const path = d => { g.beginPath(); g.moveTo(-w / 2 + 70 + d, -44 + d); g.lineTo(w / 2 - 70 + d, -44 + d); g.lineTo(w / 2 + d, 26 + d); g.lineTo(w / 2 + d, h + d); g.lineTo(-w / 2 + d, h + d); g.lineTo(-w / 2 + d, 26 + d); g.closePath(); };
  g.fillStyle = 'rgba(40,30,20,0.16)'; path(Math.min(26, 10 / s)); g.fill(); g.fillStyle = o.col ?? TAGC; path(0); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  g.strokeStyle = 'rgba(43,36,32,0.28)'; g.lineWidth = lw * .4; g.strokeRect(-w / 2 + 24, 50, w - 48, h - 74);
  g.fillStyle = '#efe6d2'; g.beginPath(); g.arc(0, 0, 18, 0, 6.3); g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke();
  if (txt) { const size = o.size ?? 210, ch = String(txt).split(''), fs = c2 => c2 === '₹' ? size * .58 : size, ws = ch.map(c2 => { g.font = `800 ${fs(c2)}px Baloo, Inter`; return g.measureText(c2).width + (c2 === '₹' ? 14 : 0); }), tot = ws.reduce((a, b2) => a + b2, 0); let cx = -tot / 2; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    ch.forEach((c2, i) => { g.save(); g.translate(cx + ws[i] / 2, o.by ?? 276); const k = o.scl ? o.scl[i] ?? 1 : 1; g.scale(k, k); g.globalAlpha *= o.al ? o.al[i] ?? 1 : 1; g.font = `800 ${fs(c2)}px Baloo, Inter`; g.fillStyle = (o.cols && o.cols[i]) || ink; g.fillText(c2, 0, c2 === '₹' ? -size * .14 : 0); g.restore(); cx += ws[i]; }); }
  g.restore(); }
function hang(g, nx, ny, len, sw) { g.save(); g.translate(nx, ny); g.rotate(sw); g.strokeStyle = NB.style.ink; g.lineWidth = 3.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, len); g.stroke(); g.restore(); g.fillStyle = NB.style.ink; g.beginPath(); g.arc(nx, ny, 9, 0, 6.3); g.fill(); return [nx - len * Math.sin(sw), ny + len * Math.cos(sw)]; }
function item(g, k, x, y, s = 1, rot = 0, col = OCH, a = 1) { if (a <= 0) return; const ink = NB.style.ink; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.strokeStyle = ink; g.lineWidth = 4.5; g.lineJoin = 'round'; g.fillStyle = col;
  if (k === 0) { g.beginPath(); g.rect(-36, -92, 72, 92); g.fill(); g.stroke(); g.fillStyle = CREAM; g.fillRect(-24, -66, 48, 26); g.lineWidth = 2.5; g.strokeRect(-24, -66, 48, 26); g.beginPath(); g.moveTo(-36, -80); g.lineTo(36, -80); g.stroke(); }
  else if (k === 1) { g.beginPath(); g.roundRect(-24, -78, 48, 78, 10); g.fill(); g.stroke(); g.beginPath(); g.rect(-10, -104, 20, 28); g.fill(); g.stroke(); g.fillStyle = ink; g.fillRect(-13, -114, 26, 12); g.fillStyle = CREAM; g.fillRect(-22, -52, 44, 24); }
  else if (k === 2) { g.beginPath(); g.roundRect(-33, -66, 66, 66, 14); g.fill(); g.stroke(); g.fillStyle = ink; g.fillRect(-28, -80, 56, 15); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, -52); g.lineTo(-20, -18); g.stroke(); }
  else { g.beginPath(); g.rect(-26, -74, 52, 74); g.fill(); g.stroke(); g.fillStyle = CREAM; g.fillRect(-26, -54, 52, 30); g.lineWidth = 2.5; g.beginPath(); g.moveTo(-26, -54); g.lineTo(26, -54); g.moveTo(-26, -24); g.lineTo(26, -24); g.stroke(); g.beginPath(); g.ellipse(0, -74, 26, 6, 0, 0, 6.3); g.fillStyle = '#cfc8b8'; g.fill(); g.lineWidth = 3.5; g.stroke(); }
  g.restore(); }
function openHand(g, x, y, s, rot, a = 1) { if (a <= 0) return; const ink = NB.style.ink; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.fillStyle = ink; g.strokeStyle = ink; g.beginPath(); g.ellipse(0, 0, 44, 36, 0, 0, 6.3); g.fill(); g.lineWidth = 16; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-26, -22 + i * 15); g.lineTo(-98 + Math.abs(i - 1.4) * 10, -32 + i * 21); g.stroke(); } g.lineWidth = 17; g.beginPath(); g.moveTo(-2, -26); g.lineTo(-34, -68); g.stroke(); g.restore(); }
const S = NBX.scene({ seed: 513 });
S.cam([[0, 440, 900, 1.14], [B1, 500, 1030, 1.04], [B2 + 0.6, 540, 1040, 1.0, 'out'], [D, 538, 1045, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [370, 1000, 300, 420] }, OCH, 0.22, { t0: -1, dur: 0.5 }); far.wash({ e: [745, 1090, 240, 170] }, TER, 0.2, { t0: B2 - 0.1, dur: 0.8 });
mid.live((g, t) => { const ink = NB.style.ink, u = 0.1 + 0.9 * eio(cl((t + 0.2) / (B1 * 0.92))), ext = eio(cl((t - B2 + 0.1) / 0.5)), yb = mix(770, Y0 + 12 * ROW - 8, u) + ext * 108; g.lineCap = 'round'; g.lineJoin = 'round';
  // paper
  g.fillStyle = 'rgba(40,30,20,0.13)'; g.fillRect(X0 + 12, 660, X1 - X0, yb - 650); g.fillStyle = CREAM; g.beginPath(); g.moveTo(X0, yb); g.lineTo(X0, 652); for (let k = 0; k <= 19; k++) g.lineTo(X0 + (X1 - X0) * k / 19, 652 - (k % 2) * 13); g.lineTo(X1, yb); g.closePath(); g.fill();
  g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.moveTo(X0, yb); g.lineTo(X0, 652); for (let k = 0; k <= 19; k++) g.lineTo(X0 + (X1 - X0) * k / 19, 652 - (k % 2) * 13); g.lineTo(X1, yb); g.stroke();
  g.save(); g.beginPath(); g.rect(X0, 640, X1 - X0, yb - 640 - 14); g.clip();
  g.strokeStyle = ink; g.lineWidth = 7; g.beginPath(); g.moveTo(X0 + 110, 690); g.lineTo(X1 - 110, 690); g.stroke(); g.strokeStyle = 'rgba(43,36,32,0.4)'; g.lineWidth = 3; g.setLineDash([7, 9]); g.beginPath(); g.moveTo(X0 + 26, 716); g.lineTo(X1 - 26, 716); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 12; i++) { const y = Y0 + i * ROW + 34, hp = cl((t - B1 - i * 0.045) / 0.22); NBX.hilite(g, X1 - 104, y, 78, hp, { h: 40 });
    g.fillStyle = 'rgba(43,36,32,0.45)'; g.font = '600 26px Inter, Baloo'; g.textAlign = 'left'; g.fillText((i + 1) + '.', X0 + 26, y - 2); g.strokeStyle = 'rgba(43,36,32,0.5)'; g.lineWidth = 3.5; g.beginPath(); const len = 110 + (i * 53 % 80); for (let k = 0; k <= len; k += 9) { const yy = y - 12 + 5 * Math.sin(k * 0.21 + i * 2); k ? g.lineTo(X0 + 78 + k, yy) : g.moveTo(X0 + 78 + k, yy); } g.stroke();
    g.fillStyle = ink; g.font = '800 40px Baloo, Inter'; g.textAlign = 'right'; g.fillText('99', X1 - 30, y); }
  const ty = Y0 + 12 * ROW + 22; g.strokeStyle = ink; g.lineWidth = 4; g.beginPath(); g.moveTo(X0 + 26, ty - 6); g.lineTo(X1 - 26, ty - 6); g.moveTo(X0 + 26, ty + 2); g.lineTo(X1 - 26, ty + 2); g.stroke(); g.fillStyle = NB.style.accent; g.font = '800 50px Baloo, Inter'; g.textAlign = 'right'; g.fillText('1188', X1 - 30, ty + 56); g.restore();
  // the roll still to come
  g.fillStyle = '#e9dfc6'; g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.ellipse((X0 + X1) / 2, yb, (X1 - X0) / 2 + 6, 22, 0, 0, 6.3); g.fill(); g.stroke(); g.lineWidth = 2.5; g.strokeStyle = 'rgba(43,36,32,0.4)'; g.beginPath(); g.ellipse((X0 + X1) / 2, yb + 3, (X1 - X0) / 2 - 22, 9, 0, 0, PI); g.stroke();
  // 12 x 99
  const ba = cl((t - B1 - 0.2) / 0.4); if (ba > 0) { g.save(); g.globalAlpha = ba; g.strokeStyle = ink; g.lineWidth = 5; const bx = X1 + 34, y0 = Y0 + 8, y1 = mix(y0, Y0 + 12 * ROW - 12, eio(ba)), ym = (y0 + y1) / 2; g.beginPath(); g.moveTo(bx, y0); g.quadraticCurveTo(bx + 22, y0, bx + 22, y0 + 26); g.lineTo(bx + 22, ym - 22); g.quadraticCurveTo(bx + 22, ym, bx + 44, ym); g.quadraticCurveTo(bx + 22, ym, bx + 22, ym + 22); g.lineTo(bx + 22, y1 - 26); g.quadraticCurveTo(bx + 22, y1, bx, y1); g.stroke(); g.restore(); }
  NBX.tag(g, '12 × 99', 750, 800, cl((t - B1 - 0.45) / 0.3), { size: 62, font: 'Baloo, Inter', weight: 800 });
  NBX.ring(g, 770, 1072, 150, 92, cl((t - B2 - 0.75) / 0.5), { w: 9 });
});
mid.ink(B2 + 1.0, B2 + 1.6, b => NBX.qmark(b, 770, 1320, 0.46), { ghost: 0, pivot: [770, 1380], sway: 0.035, hz: 0.6 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1188', 770, 1106, cl((t - B2) / 0.9), { size: 100, font: 'Baloo, Inter' });
  NBX.ticks(g, 2, 6, t);
}); };

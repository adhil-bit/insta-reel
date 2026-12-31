// The shop: a shelf of things, a wire basket holding one bar of soap. A board drops on its strings, the shelf empties into the basket, and three paper bags stand by the door.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.341, B2 = D * 0.512, B3 = D * 0.724, GY = 1412, GAPT = (B3 - B2 + 0.25) / 8;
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
const S = NBX.scene({ seed: 512 });
S.cam([[0, 430, 1120, 1.12], [B1, 540, 1040, 1.0, 'out'], [B3, 540, 1045, 1.02], [D, 536, 1050, 1.04]]); S.shake(B1 + 0.32, 9, 0.3);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [350, 950, 300, 300] }, SAGE, 0.2, { t0: -1, dur: 0.5 }); far.wash({ e: [760, 1280, 230, 150] }, OCH, 0.26, { t0: B3 - 0.2, dur: 0.8 });
const SX = [176, 290, 404, 518], SYS = [836, 996, 1156], COLS = [OCH, TER, SAGE, SLATE, '#d8cdb4', TER, OCH, SLATE, SAGE, '#d8cdb4', TER, OCH], KIND = [0, 1, 2, 3, 2, 0, 3, 1, 1, 3, 0, 2], FLY = [1, 6, 8, 3, 10, 5, 11, 0];
mid.ink(0.05, 1.15, b => { b.rect(112, 700, 480, 540, { w: 7 }); for (const y of SYS) { b.box(112, y, 480, 16, { col: '#b98d5a', L: 30 }); b.line(112, y, 592, y, { w: 5 }); b.line(112, y + 16, 592, y + 16, { w: 3, prof: 'flat' }); }
  b.line(112, 1240, 112, GY, { w: 7 }); b.line(592, 1240, 592, GY, { w: 7 }); for (const y of [760, 920, 1080]) b.hatch(130, y, 430, 40, 4, { dx: 18, dy: 6, col: 'pale' }); }, { ghost: 0.3 });
mid.ink(-1, -0.1, b => { b.curve([[-200, GY], [300, GY - 3], [700, GY + 2], [1300, GY - 2]], { w: 6 }); b.hatch(600, GY + 12, 380, 22, 7, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
const HP = [[-84, 0, -0.3], [-22, 6, 0.2], [50, 2, -0.15], [96, 10, 0.35], [-56, 60, 0.25], [14, 66, -0.2], [72, 58, 0.4], [-8, 118, 0.1]], BK = [318, 1400];
mid.live((g, t) => { const ink = NB.style.ink; g.lineCap = 'round'; g.lineJoin = 'round';
  // things on the shelf
  for (let i = 0; i < 12; i++) { const j = FLY.indexOf(i), x = SX[i % 4], y = SYS[Math.floor(i / 4)]; if (j < 0 || t < B2 + j * GAPT) item(g, KIND[i], x, y, 1, 0, COLS[i], cl((t - 0.2 - i * 0.04) / 0.25)); }
  let landed = 0, last = -9; for (let j = 0; j < 8; j++) if (t > B2 + j * GAPT + 0.5) { landed++; last = B2 + j * GAPT + 0.5; }
  const sq = 1 + 0.035 * landed + (t - last < 0.25 ? 0.05 * Math.sin((t - last) / 0.25 * PI) : 0), bw = 150 * sq, RY = 1262 - landed * 2;
  // basket: back rim and handle
  g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.ellipse(BK[0], RY, bw, 26, 0, PI, 2 * PI); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(BK[0] - bw + 8, RY); g.quadraticCurveTo(BK[0], RY - 250 - landed * 6, BK[0] + bw - 8, RY); g.stroke();
  // the soap
  g.fillStyle = '#e8c4b4'; g.strokeStyle = ink; g.lineWidth = 4.5; g.beginPath(); g.roundRect(BK[0] - 48, BK[1] - 50, 96, 42, 14); g.fill(); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.roundRect(BK[0] - 30, BK[1] - 40, 60, 22, 9); g.stroke();
  // things in the air and in the heap
  for (let j = 0; j < 8; j++) { const i = FLY[j], u = cl((t - B2 - j * GAPT) / 0.5); if (u <= 0) continue; const e = eio(u), x0 = SX[i % 4], y0 = SYS[Math.floor(i / 4)], x1 = BK[0] + HP[j][0] * sq, y1 = 1300 - HP[j][1]; item(g, KIND[i], mix(x0, x1, e), mix(y0, y1, e) - 170 * Math.sin(PI * e) * (y0 < 1100 ? 1 : 1.5), 1, HP[j][2] * e + (u < 1 ? Math.sin(u * 9) * 0.5 * (1 - u) : 0), COLS[i]); }
  // basket front
  const L0 = [BK[0] - bw, RY], L1 = [BK[0] - bw * 0.78, BK[1]], R0 = [BK[0] + bw, RY], R1 = [BK[0] + bw * 0.78, BK[1]]; g.strokeStyle = ink; g.lineWidth = 3; for (let k = 1; k < 8; k++) { const v = k / 8; g.beginPath(); g.moveTo(mix(L0[0], R0[0], v), RY + 24 * Math.sin(PI * v)); g.lineTo(mix(L1[0], R1[0], v), BK[1] + 6 * Math.sin(PI * v)); g.stroke(); }
  for (const v of [0.36, 0.7]) { g.beginPath(); g.moveTo(mix(L0[0], L1[0], v), mix(L0[1], L1[1], v)); g.quadraticCurveTo(BK[0], mix(RY + 44, BK[1] + 12, v), mix(R0[0], R1[0], v), mix(R0[1], R1[1], v)); g.stroke(); }
  g.lineWidth = 7; g.beginPath(); g.moveTo(L0[0], L0[1]); g.lineTo(L1[0], L1[1]); g.quadraticCurveTo(BK[0], BK[1] + 12, R1[0], R1[1]); g.lineTo(R0[0], R0[1]); g.stroke(); g.lineWidth = 8; g.beginPath(); g.ellipse(BK[0], RY, bw, 26, 0, 0, PI); g.stroke();
  // the board
  const bu = cl((t - B1) / 0.42); if (bu > 0) { const e = bu < 0.75 ? Math.pow(bu / 0.75, 2) : 1 - 0.06 * Math.sin((bu - 0.75) / 0.25 * PI), by = mix(300, 690, e), sw = 0.03 * Math.sin(t * 2.2) * cl((t - B1 - 0.4) / 0.4), bx = 752; g.save(); g.translate(bx, 600); g.rotate(sw); g.translate(-bx, -600);
    g.strokeStyle = ink; g.lineWidth = 3.5; for (const dx of [-120, 120]) { g.beginPath(); g.moveTo(bx + dx * 0.9, Math.min(by, 632)); g.lineTo(bx + dx, by + 6); g.stroke(); g.fillStyle = ink; g.beginPath(); g.arc(bx + dx * 0.9, 632, 8, 0, 6.3); g.fill(); }
    g.fillStyle = 'rgba(40,30,20,0.15)'; g.fillRect(bx - 158, by + 12, 332, 236); g.fillStyle = CREAM; g.strokeStyle = ink; g.lineWidth = 7; g.beginPath(); g.rect(bx - 166, by, 332, 236); g.fill(); g.stroke(); g.strokeStyle = NB.style.accent; g.lineWidth = 4; g.strokeRect(bx - 152, by + 14, 304, 208);
    g.textAlign = 'center'; g.fillStyle = ink; g.font = '700 46px Noto, Baloo'; g.fillText('എല്ലാം', bx, by + 72); g.fillStyle = NB.style.accent; g.font = '800 124px Baloo, Inter'; g.fillText('₹99', bx, by + 180); g.fillStyle = ink; g.font = '700 34px Noto, Baloo'; g.fillText('മാത്രം!', bx, by + 216); g.restore();
    NBX.burst(g, bx, by + 120, 250, cl((t - B2) / 0.5), { n: 14, w: 7 }); }
  // three bags
  for (let k = 0; k < 3; k++) { const u = cl((t - B3 - 0.05 - k * 0.16) / 0.35); if (u <= 0) continue; const s = NBX.back(u), x = 640 + k * 118, hgt = 176 + (k % 2) * 16; g.save(); g.translate(x, GY - 2); g.scale(s, s); g.rotate(0.03 * (k - 1));
    item(g, [0, 1, 3][k], -14 + k * 12, -hgt + 30, 0.8, 0.2 * (k - 1), COLS[k + 1]);
    g.fillStyle = KRAFT; g.strokeStyle = ink; g.lineWidth = 5.5; g.beginPath(); g.moveTo(-56, 0); g.lineTo(-50, -hgt); g.lineTo(50, -hgt); g.lineTo(56, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(60,40,20,0.14)'; g.beginPath(); g.moveTo(26, -hgt); g.lineTo(50, -hgt); g.lineTo(56, 0); g.lineTo(30, 0); g.closePath(); g.fill();
    g.lineWidth = 2.5; g.beginPath(); g.moveTo(28, -hgt); g.lineTo(31, 0); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(-24, -hgt + 2); g.quadraticCurveTo(-6, -hgt - 64, 16, -hgt + 2); g.stroke(); g.restore(); }
  NBX.tag(g, 'ഒരു സോപ്പ്', 720, 1290, cl((t - 0.6) / 0.3) * (1 - cl((t - B2 + 0.1) / 0.3)), { size: 48, to: [372, 1378] });
  NBX.tag(g, 'മൂന്ന് സഞ്ചി', 750, 1140, cl((t - B3 - 0.5) / 0.3), { size: 48, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.ticks(g, 1, 6, t);
}); };

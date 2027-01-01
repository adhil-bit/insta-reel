// WIDE · Sunday: the cupboard doors swing open on a wall of hoarded things. A big discard box slides in. The clock runs a full hour. One old sock drops into the box: that is all.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio, eout = NBX.eout;
const OCH = '#d9b25a', TER = '#b9673f', SAGE = '#8fa07a', SLATE = '#6f8fa6', CREAM = '#f6efdc', KRAFT = '#c9a878', KDARK = '#8f7148', INK = '#2b2420';
const shadow = (g, x, y, rx, ry = 12) => { g.fillStyle = 'rgba(40,30,20,0.14)'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.3); g.fill(); };
function radio(g, x, y, s = 1, rot = 0, o = {}) {      // old box radio with a snapped aerial and a crack; (x, y) = base centre
  if ((o.a ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK;
  if (!o.flat) shadow(g, 8, 3, 158); g.lineWidth = 5; g.beginPath(); g.moveTo(96, -158); g.lineTo(122, -268); g.lineTo(178, -240); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(178, -240, 7, 0, 6.3); g.fill();
  g.fillStyle = INK; g.fillRect(-112, -6, 30, 12); g.fillRect(82, -6, 30, 12); g.fillStyle = o.col ?? TER; g.lineWidth = 6; g.beginPath(); g.roundRect(-142, -164, 284, 160, 22); g.fill(); g.stroke();
  g.fillStyle = '#eadfc4'; g.beginPath(); g.roundRect(-124, -146, 248, 110, 12); g.fill(); g.lineWidth = 3.5; g.stroke();
  g.fillStyle = '#3a3430'; g.beginPath(); g.arc(-62, -92, 44, 0, 6.3); g.fill(); g.strokeStyle = '#eadfc4'; g.lineWidth = 2.6; for (let i = -3; i <= 3; i++) { const h = Math.sqrt(40 * 40 - i * i * 121); g.beginPath(); g.moveTo(-62 + i * 11, -92 - h); g.lineTo(-62 + i * 11, -92 + h); g.stroke(); }
  g.strokeStyle = INK; g.fillStyle = CREAM; g.beginPath(); g.roundRect(2, -134, 108, 44, 6); g.fill(); g.lineWidth = 3; g.stroke(); g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(12 + i * 11, -104); g.lineTo(12 + i * 11, -104 + (i % 2 ? 8 : 13)); g.stroke(); }
  g.strokeStyle = NB.style.accent; g.lineWidth = 4; g.beginPath(); g.moveTo(70, -130); g.lineTo(70, -94); g.stroke(); g.strokeStyle = INK; g.fillStyle = '#3a3430'; for (const kx of [26, 86]) { g.beginPath(); g.arc(kx, -62, 14, 0, 6.3); g.fill(); }
  g.lineWidth = 3.2; g.beginPath(); g.moveTo(-142, -34); g.lineTo(-112, -50); g.lineTo(-124, -78); g.lineTo(-96, -96); g.lineTo(-104, -124); g.stroke(); g.restore(); }
function slipper(g, x, y, s = 1, rot = 0, o = {}) {    // one rubber slipper, seen from above; (x, y) = centre, toe to the right
  if ((o.a ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 6;
  const sole = () => { g.beginPath(); g.moveTo(-120, -6); g.bezierCurveTo(-124, -44, -70, -46, -30, -36); g.bezierCurveTo(30, -52, 124, -58, 126, -2); g.bezierCurveTo(126, 48, 40, 50, -20, 36); g.bezierCurveTo(-70, 46, -118, 40, -120, -6); g.closePath(); };
  g.save(); g.translate(7, 9); g.fillStyle = 'rgba(40,30,20,0.16)'; sole(); g.fill(); g.restore(); g.fillStyle = o.col ?? SLATE; sole(); g.fill(); g.stroke(); g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(-60, 0, 50, 30, 0, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(70, -4, 40, 34, 0, 0, 6.3); g.fill(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 15; g.beginPath(); g.moveTo(-6, -40); g.quadraticCurveTo(40, -26, 78, -2); g.quadraticCurveTo(40, 22, -2, 38); g.stroke(); g.strokeStyle = o.strap ?? TER; g.lineWidth = 8; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(80, -2, 8, 0, 6.3); g.fill(); g.restore(); }
function charger(g, x, y, s = 1, rot = 0, o = {}) {    // old plug and a tangle of cable; (x, y) = centre of the plug
  if ((o.a ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  const path = () => { g.beginPath(); g.moveTo(34, 0); for (let i = 1; i <= 90; i++) { const a = i / 90 * 9.4, k = Math.min(1, i / 12); g.lineTo(34 + k * (70 + 66 * Math.sin(a * 1.0 + 4.4) + 38 * Math.sin(a * 2.3)), k * (-8 + 46 * Math.cos(a * 1.7) + 22 * Math.sin(a * 3.1)) + (o.dangle ?? 0) * i / 90 * 60); } };
  g.strokeStyle = INK; g.lineWidth = 11; path(); g.stroke(); g.strokeStyle = '#efe9dc'; g.lineWidth = 5; path(); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#d8d2c4'; g.beginPath(); g.moveTo(-70, -12); g.lineTo(-40, -12); g.moveTo(-70, 12); g.lineTo(-40, 12); g.lineWidth = 8; g.stroke(); g.lineWidth = 5; g.fillStyle = '#efe9dc'; g.beginPath(); g.roundRect(-40, -34, 76, 68, 12); g.fill(); g.stroke(); g.lineWidth = 2.5; g.strokeRect(-18, -14, 30, 28); g.restore(); }
function sock(g, x, y, s = 1, rot = 0, o = {}) {       // one old sock with a hole at the toe; (x, y) = heel
  if ((o.a ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  const p = () => { g.beginPath(); g.moveTo(-34, -168); g.lineTo(34, -168); g.lineTo(34, -52); g.bezierCurveTo(70, -48, 122, -34, 128, -4); g.bezierCurveTo(130, 22, 96, 26, 60, 24); g.lineTo(6, 22); g.bezierCurveTo(-24, 20, -38, -4, -36, -40); g.closePath(); };
  g.fillStyle = o.col ?? SLATE; p(); g.fill(); g.save(); g.clip(); g.fillStyle = CREAM; g.fillRect(-40, -150, 80, 12); g.fillRect(-40, -126, 80, 12); g.fillStyle = TER; g.beginPath(); g.ellipse(-26, 10, 40, 34, 0, 0, 6.3); g.fill(); g.restore(); g.strokeStyle = INK; g.lineWidth = 6; p(); g.stroke();
  g.fillStyle = '#efe6d2'; g.lineWidth = 3.5; g.beginPath(); g.ellipse(102, 0, 14, 11, 0.3, 0, 6.3); g.fill(); g.stroke(); g.lineWidth = 2.6; for (const [a, b2] of [[116, -10], [120, 4], [112, 14]]) { g.beginPath(); g.moveTo(a - 6, b2 * 0.7); g.lineTo(a + 6, b2 * 1.4); g.stroke(); } g.restore(); }
function mug(g, x, y, s = 1, o = {}) {                 // plain mug; (x, y) = base centre
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; shadow(g, 14, 2, 120, 14);
  g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(88, -160); g.bezierCurveTo(170, -168, 170, -52, 82, -52); g.stroke(); g.strokeStyle = o.col ?? CREAM; g.lineWidth = 14; g.stroke();
  const b = () => { g.beginPath(); g.moveTo(-92, -200); g.lineTo(-80, -16); g.quadraticCurveTo(0, 8, 80, -16); g.lineTo(92, -200); g.closePath(); }; g.fillStyle = o.col ?? CREAM; b(); g.fill(); g.save(); g.clip(); g.fillStyle = o.band ?? SLATE; g.fillRect(-100, -132, 200, 56); g.fillStyle = 'rgba(40,30,20,0.13)'; g.fillRect(34, -210, 70, 230); g.restore(); g.strokeStyle = INK; g.lineWidth = 6; b(); g.stroke();
  g.fillStyle = '#d8cfb8'; g.beginPath(); g.ellipse(0, -200, 92, 19, 0, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = 'rgba(40,30,20,0.25)'; g.beginPath(); g.ellipse(0, -196, 78, 12, 0, 0, 6.3); g.fill(); g.restore(); }
function bag(g, x, y, s = 1, col = KRAFT, rot = 0, a = 1) {   // soft carry bag with two loop handles; (x, y) = base centre
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK;
  g.lineWidth = 5; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 28 - 34, -226); g.bezierCurveTo(d * 28 - 40, -300, d * 28 + 40, -300, d * 28 + 34, -226); g.stroke(); }
  const b = () => { g.beginPath(); g.moveTo(-96, 0); g.bezierCurveTo(-116, -70, -100, -160, -112, -228); g.lineTo(-40, -220); g.lineTo(0, -230); g.lineTo(48, -220); g.lineTo(112, -228); g.bezierCurveTo(100, -150, 118, -70, 98, 0); g.quadraticCurveTo(0, 10, -96, 0); g.closePath(); };
  g.fillStyle = col; b(); g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(-50, -120, 34, 110, 0.1, 0, 6.3); g.fill(); g.fillStyle = 'rgba(40,30,20,0.14)'; g.beginPath(); g.ellipse(84, -100, 40, 130, 0, 0, 6.3); g.fill(); g.restore(); g.lineWidth = 6; b(); g.stroke();
  g.lineWidth = 2.6; g.globalAlpha *= 0.6; for (const [x0, y0, x1, y1] of [[-60, -210, -40, -120], [20, -216, 34, -150], [-84, -60, -50, -20], [60, -80, 80, -30], [-10, -110, 6, -40]]) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } g.restore(); }
function cartonBack(g, x, y, w, h) { g.save(); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 6; shadow(g, x + 10, y + 3, w * 0.56, 14);
  g.fillStyle = '#b8976a'; g.beginPath(); g.moveTo(x - w / 2 + 30, y - h - 46); g.lineTo(x + w / 2 - 30, y - h - 46); g.lineTo(x + w / 2 - 8, y - h - 112); g.lineTo(x - w / 2 + 8, y - h - 112); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = KDARK; g.beginPath(); g.moveTo(x - w / 2, y - h); g.lineTo(x + w / 2, y - h); g.lineTo(x + w / 2 - 30, y - h - 46); g.lineTo(x - w / 2 + 30, y - h - 46); g.closePath(); g.fill(); g.stroke(); g.restore(); }
function cartonFront(g, x, y, w, h, o = {}) { g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = '#b8976a';
  for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * w / 2, y - h); g.lineTo(x + d * (w / 2 + 84), y - h + 34); g.lineTo(x + d * (w / 2 + 70), y - h + 66); g.lineTo(x + d * w / 2, y - h + 40); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = KRAFT; g.beginPath(); g.rect(x - w / 2, y - h, w, h); g.fill(); g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(x - 26, y - h, 52, h); g.fillStyle = 'rgba(40,30,20,0.1)'; g.fillRect(x + w / 2 - 70, y - h, 70, h); g.beginPath(); g.rect(x - w / 2, y - h, w, h); g.stroke();
  g.lineWidth = 2.6; g.globalAlpha = 0.5; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(x + w / 2 - 60 + i * 8, y - 40 - (i % 2) * 10); g.lineTo(x + w / 2 - 48 + i * 8, y - 20 - (i % 2) * 10); g.stroke(); } g.restore(); }
function openHand(g, x, y, s, rot, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.fillStyle = INK; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, 0, 44, 36, 0, 0, 6.3); g.fill(); g.lineWidth = 16; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-26, -22 + i * 15); g.lineTo(-98 + Math.abs(i - 1.4) * 10, -32 + i * 21); g.stroke(); } g.lineWidth = 17; g.beginPath(); g.moveTo(-2, -26); g.lineTo(-34, -68); g.stroke(); g.restore(); }
function arm(g, hx, hy, ang, s = 1, a = 1) {           // a sleeve and a hand reaching in; ang = direction the arm comes from (radians), fingers point the other way
  if (a <= 0) return; g.save(); g.globalAlpha *= a; const cx = Math.cos(ang), sy = Math.sin(ang); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 92 * s; g.beginPath(); g.moveTo(hx + cx * 900, hy + sy * 900); g.lineTo(hx + cx * 130 * s, hy + sy * 130 * s); g.stroke(); g.strokeStyle = CREAM; g.lineWidth = 80 * s; g.beginPath(); g.moveTo(hx + cx * 900, hy + sy * 900); g.lineTo(hx + cx * 132 * s, hy + sy * 132 * s); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 56 * s; g.beginPath(); g.moveTo(hx + cx * 96 * s, hy + sy * 96 * s); g.lineTo(hx + cx * 28 * s, hy + sy * 28 * s); g.stroke(); g.restore(); openHand(g, hx, hy, 1.15 * s, ang, a); }
function motes(g, t, x0, x1, y0, y1, n = 8, col = 'rgba(120,90,40,0.28)') { for (let i = 0; i < n; i++) { const u = (t * 0.05 + i / n + 0.13 * (i % 3)) % 1; g.fillStyle = col; g.globalAlpha = Math.min(1, u * 6, (1 - u) * 6); g.beginPath(); g.arc(x0 + (x1 - x0) * ((i * 0.37) % 1) + 26 * Math.sin(t * 0.6 + i), y1 - u * (y1 - y0), 3.5 + (i % 3) * 1.6, 0, 6.3); g.fill(); } g.globalAlpha = 1; }
const B1 = D * 0.295, B2 = D * 0.512, B3 = D * 0.713, GY = 1380, CX0 = 170, CX1 = 545, CY0 = 700, BX = 710, BW = 330, BH = 270;
const S = NBX.scene({ seed: 712 });
S.cam([[0, 480, 1030, 1.05], [B1, 540, 1030, 1.0], [B3, 540, 1040, 1.02], [D, 540, 1060, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [340, 1040, 300, 380] }, OCH, 0.3, { t0: -1, dur: 0.5 }); far.wash({ e: [790, 1200, 260, 220] }, SLATE, 0.18, { t0: B1, dur: 0.8 });
far.ink(-1, -0.1, b => { b.line(-200, 1290, 1300, 1292, { w: 2.6, prof: 'flat', col: 'pale' }); for (const x of [650, 900]) b.line(x, 1290, x + (x - 540) * 0.3, 1480, { w: 2.2, prof: 'flat', col: 'pale' }); }, { pen: false });
mid.ink(-1, -0.1, b => { b.curve([[-200, GY], [300, GY - 3], [700, GY + 2], [1300, GY - 2]], { w: 6 }); b.hatch(560, GY + 14, 420, 24, 8, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
mid.ink(-1.5, 0.2, b => {                                                  // the cupboard and everything in it
  const COL = [OCH, SLATE, TER, '#e9dcc0', SAGE, KRAFT]; b.box(CX0, CY0, CX1 - CX0, GY - 30 - CY0, { col: '#4a3a2c', L: 60 });
  for (let r = 0; r < 4; r++) { const y1 = CY0 + 24 + (r + 1) * 156, y0 = y1 - 148; let x = CX0 + 16, i = 0; while (x < CX1 - 40) { const w = 44 + b.R() * 66, h = 60 + b.R() * 80, k = Math.floor(b.R() * 6), ww = Math.min(w, CX1 - 14 - x);
      if ((i + r) % 3 === 0) { const n = 3 + Math.floor(b.R() * 3), hh = Math.min(132, n * 26); for (let j = 0; j < n; j++) { b.box(x, y1 - (j + 1) * hh / n, ww, hh / n - 3, { col: COL[(k + j) % 6], L: 8 }); b.rect(x, y1 - (j + 1) * hh / n, ww, hh / n - 3, { w: 2.6, prof: 'flat' }); } }
      else if ((i + r) % 3 === 1) { b.box(x, y1 - h, ww, h, { col: COL[k], L: 12 }); b.rect(x, y1 - h, ww, h, { w: 3.5 }); b.line(x + 6, y1 - h + 14, x + ww - 6, y1 - h + 14, { w: 2.2, prof: 'flat' }); }
      else { b.disc(x + ww / 2, y1 - h * 0.45, ww / 2, { col: COL[k], L: 12 }, h * 0.45); b.circle(x + ww / 2, y1 - h * 0.45, ww / 2, { w: 3.5 }, h * 0.45); b.line(x + ww / 2 - 8, y1 - h * 0.9, x + ww / 2 + 8, y1 - h * 0.9 - 14, { w: 4 }); }
      x += ww + 5; i++; } b.line(CX0, y1, CX1, y1, { w: 7, prof: 'flat' }); }
  b.rect(CX0, CY0, CX1 - CX0, GY - 30 - CY0, { w: 8 }); b.box(CX0 - 14, CY0 - 22, CX1 - CX0 + 28, 24, { L: 20 }); b.line(CX0 + 24, GY - 30, CX0 + 18, GY, { w: 9, prof: 'flat' }); b.line(CX1 - 24, GY - 30, CX1 - 18, GY, { w: 9, prof: 'flat' });
}, { pen: false });
const open = t => eout(cl((t - 0.25) / 0.9));
function door(g, hx, dir, o, t) { const th = o * 1.8, w = 190 * Math.cos(th), sk = Math.sin(th) * 34, y0 = CY0 + 6, y1 = GY - 36; g.save(); g.lineJoin = 'round'; g.fillStyle = o > 0.78 ? '#9a7348' : '#b08654'; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.moveTo(hx, y0); g.lineTo(hx + dir * w, y0 - sk); g.lineTo(hx + dir * w, y1 + sk); g.lineTo(hx, y1); g.closePath(); g.fill(); g.stroke();
  if (Math.abs(w) > 30) { g.lineWidth = 3; g.globalAlpha = 0.6; const a = 0.16, b2 = 0.84; g.beginPath(); g.moveTo(hx + dir * w * a, y0 + 30); g.lineTo(hx + dir * w * b2, y0 + 30 - sk * 0.7); g.lineTo(hx + dir * w * b2, y1 - 30 + sk * 0.7); g.lineTo(hx + dir * w * a, y1 - 30); g.closePath(); g.stroke(); g.globalAlpha = 1; g.fillStyle = INK; g.beginPath(); g.arc(hx + dir * w * 0.86, (y0 + y1) / 2, 9, 0, 6.3); g.fill(); } g.restore(); }
const boxX = t => mix(1320, BX, eout(cl((t - B1 + 0.15) / 0.6))), drop = t => cl((t - B3 - 0.15) / 0.7);
mid.live((g, t) => { const o = open(t) + 0.012 * Math.sin(t * 1.6) * open(t);
  door(g, CX0, 1, o, t); door(g, CX1, -1, o, t);
  // things that spill out when the doors open
  const f = cl((t - 0.7) / 0.7), e = f * f, bn = f >= 1 ? 0 : 0; slipper(g, mix(440, 610, f), mix(1270, GY - 22, e), 0.6, mix(0, 2.9, f), { a: cl(f * 6) }); const f2 = cl((t - 0.95) / 0.7); charger(g, mix(380, 500, f2), mix(1240, GY - 24, f2 * f2), 0.62, mix(0, -0.6, f2), { a: cl(f2 * 6) });
  // clock
  const ca = cl((t - B2 + 0.2) / 0.3), turn = eio(cl((t - B2) / Math.max(0.6, B3 - B2))); if (ca > 0) { g.save(); g.globalAlpha = ca; g.translate(810, 790); g.fillStyle = '#fbf6e8'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 88, 0, 6.3); g.fill(); g.stroke(); g.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.beginPath(); g.moveTo(Math.cos(a) * 70, Math.sin(a) * 70); g.lineTo(Math.cos(a) * (i % 3 ? 78 : 80), Math.sin(a) * (i % 3 ? 78 : 80)); g.stroke(); }
    g.save(); g.globalAlpha = ca * 0.28; g.fillStyle = NB.style.accent; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 66, -PI / 2, -PI / 2 + turn * 6.283); g.closePath(); g.fill(); g.restore();
    g.lineCap = 'round'; g.lineWidth = 8; g.save(); g.rotate((10 + turn) / 12 * 6.283); g.beginPath(); g.moveTo(0, 6); g.lineTo(0, -40); g.stroke(); g.restore(); g.strokeStyle = NB.style.accent; g.lineWidth = 6; g.save(); g.rotate(turn * 6.283); g.beginPath(); g.moveTo(0, 10); g.lineTo(0, -64); g.stroke(); g.restore(); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 8, 0, 6.3); g.fill(); g.restore(); }
  // the box and the single sock
  const bx = boxX(t), d = drop(t), win = eio(cl((t - B3 - 0.7) / 0.4)); cartonBack(g, bx, GY, BW, BH);
  if (d > 0 && d < 1) sock(g, bx - 60, mix(800, GY - 40, d * d), 0.8, 0.6 + d * 3.0);
  cartonFront(g, bx, GY, BW, BH);
  if (win > 0) { g.save(); g.globalAlpha = win; g.fillStyle = '#f3ead6'; g.strokeStyle = INK; g.lineWidth = 4; g.setLineDash([14, 10]); g.beginPath(); g.ellipse(bx, GY - 130, 150 * win, 104 * win, 0, 0, 6.3); g.fill(); g.stroke(); g.setLineDash([]); g.restore(); sock(g, bx - 46, GY - 84, 0.74, 0.22, { a: win }); NBX.ring(g, bx + 4, GY - 128, 112, 84, cl((t - B3 - 1.0) / 0.45), { w: 7 }); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'കളയാനുള്ള പെട്ടി', 700, 950, cl((t - B1 - 0.3) / 0.3) * (1 - cl((t - B3 + 0.1) / 0.25)), { size: 46 });
  NBX.tag(g, 'ഒരു പഴയ സോക്സ് മാത്രം', 680, 950, cl((t - B3 - 0.8) / 0.3), { size: 40, rot: 0.02 });
  NBX.ticks(g, 1, 6, t);
}); };

// MACRO · One plain mug on a table. A hand sets it down (a gift). Two price tags are tied to it: the owner's 7 and the buyer's 3. Same mug, ringed in red.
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
const B1 = D * 0.105, B2 = D * 0.414, B3 = D * 0.642, B4 = D * 0.858, GY = 1366, MX = 540, MS = 1.28;
const S = NBX.scene({ seed: 714 });
S.cam([[0, 540, 1080, 1.08], [B2, 540, 1030, 1.0], [D, 540, 1020, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.2);
far.wash({ e: [540, 1180, 300, 250] }, OCH, 0.3, { t0: -1, dur: 0.5 }); far.wash({ e: [320, 836, 210, 170] }, TER, 0.24, { t0: B2, dur: 0.8 }); far.wash({ e: [800, 846, 190, 160] }, SLATE, 0.26, { t0: B3, dur: 0.8 });
mid.wash({ r: [-300, GY, 1700, 140] }, '#8a6e4c', 0.28, { t0: -1, dur: 0.5, blur: 16 });
mid.ink(-1, -0.1, b => { b.curve([[-200, GY], [300, GY - 3], [700, GY + 2], [1300, GY - 2]], { w: 6 }); for (let i = 0; i < 8; i++) { const x = b.R() * 1000, y = GY + 20 + b.R() * 70; b.curve([[x, y], [x + 60, y + 4], [x + 130, y - 2]], { w: 2, prof: 'flat', col: 'pale', amp: .4 }); } }, { pen: false });
function ptag(g, x, y, s, rot, a, col) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; const P = d => { g.beginPath(); g.moveTo(-150 + d, -70 + d); g.lineTo(96 + d, -70 + d); g.lineTo(150 + d, 0 + d); g.lineTo(96 + d, 70 + d); g.lineTo(-150 + d, 70 + d); g.closePath(); };
  g.fillStyle = 'rgba(40,30,20,0.16)'; P(8); g.fill(); g.fillStyle = col; P(0); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.fillStyle = '#efe6d2'; g.beginPath(); g.arc(106, 0, 13, 0, 6.3); g.fill(); g.lineWidth = 4; g.stroke(); g.restore(); }
const string = (g, x0, y0, x1, y1, a, sag) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + sag, (y0 + y1) / 2 + 60, x1, y1); g.stroke(); g.restore(); };
const give = t => eout(cl((t - 0.05) / Math.max(0.7, B2 * 0.55)));
mid.live((g, t) => { const gv = give(t), mx = mix(230, MX, gv), set = cl((t - 0.05 - Math.max(0.7, B2 * 0.55)) / 0.3), sq = set > 0 && set < 1 ? 1 - 0.05 * Math.sin(PI * set) : 1;
  const a7 = NBX.back(cl((t - B2) / 0.4)), a3 = NBX.back(cl((t - B3) / 0.4)), s7 = 0.03 * Math.sin(t * 1.7), s3 = 0.03 * Math.sin(t * 1.5 + 2);
  string(g, MX - 100, GY - 250, 420, 872, cl((t - B2) / 0.3), -40); string(g, MX + 186, GY - 150, 700, 880, cl((t - B3) / 0.3), 70);
  g.save(); g.translate(mx, GY); g.scale(1 / sq, sq); mug(g, 0, 0, MS); g.restore();
  ptag(g, 320, 836, 1.0 * a7, -0.08 + s7, cl(a7), '#f1d7a8'); if (a7 > 0) { g.save(); g.translate(320, 836); g.rotate(-0.08 + s7); NBX.roll(g, '$7', -30, 44, cl((t - B2 - 0.1) / 0.6), { size: 112, col: NB.style.accent }); g.restore(); }
  ptag(g, 800, 846, 0.86 * a3, 3.14159 + 0.06 + s3, cl(a3), '#cfdde6'); if (a3 > 0) { g.save(); g.translate(800, 846); g.rotate(0.06 + s3); NBX.roll(g, '$3', 24, 34, cl((t - B3 - 0.1) / 0.6), { size: 96, col: '#3f5a70' }); g.restore(); }
  NBX.ring(g, MX + 18, GY - 130, 210, 176, cl((t - B4) / 0.5), { w: 9 });
  if (set > 0 && set < 1) NBX.burst(g, MX, GY - 130, 260, set, { n: 12, col: OCH, w: 6 });
});
near.live((g, t) => { const gv = give(t), out = eio(cl((t - 0.35 - Math.max(0.7, B2 * 0.55)) / 0.6)); if (out >= 1) return; const mx = mix(230, MX, gv); arm(g, mx - 170 - out * 500, GY - 150 + out * 60, PI - 0.12, 1.0, 1); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'വിൽക്കാൻ', 310, 980, cl((t - B2 - 0.3) / 0.3), { size: 48 });
  NBX.tag(g, 'വാങ്ങാൻ', 790, 974, cl((t - B3 - 0.3) / 0.3), { size: 48, rot: 0.02 });
  NBX.stamp(g, 'കപ്പ് ഒന്ന് തന്നെ!', 610, 668, t, B4 + 0.3, { size: 52, rot: -0.05 });
  NBX.ticks(g, 3, 6, t);
}); };

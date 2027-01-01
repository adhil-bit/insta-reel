// THE ONE THING · A dusty shelf: the tin, a bag, and between them a dashed outline of the thing you never threw away, with a brush question mark. Calendar leaves drift past. A comment bubble waits.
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
const B1 = D * 0.723, SH = 1300;
const S = NBX.scene({ seed: 716 });
S.cam([[0, 540, 1040, 1.04], [D, 540, 1020, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.3);
far.wash({ e: [540, 1060, 260, 260] }, OCH, 0.34, { t0: -1, dur: 0.5 }); far.wash({ r: [40, 640, 1000, 700] }, '#8a6e4c', 0.14, { t0: -1, dur: 0.5, blur: 30 });
mid.ink(-1, -0.1, b => { b.box(-200, SH, 1500, 34, { col: '#7a5c3c', L: 40 }); b.line(-200, SH, 1300, SH, { w: 7 }); b.line(-200, SH + 34, 1300, SH + 34, { w: 4 });
  // cobweb in the corner
  b.line(90, 640, 90, 1300, { w: 9, prof: 'flat' }); for (const a of [0.15, 0.5, 0.85, 1.2]) b.line(96, 650, 96 + Math.cos(a) * 260, 650 + Math.sin(a) * 260, { w: 2, prof: 'flat', col: 'gray' }); for (const r of [80, 150, 220]) b.curve([0.15, 0.5, 0.85, 1.2].map((a, i) => [96 + Math.cos(a) * r * (i % 2 ? 0.9 : 1), 650 + Math.sin(a) * r * (i % 2 ? 0.9 : 1)]), { w: 2, prof: 'flat', col: 'gray' }); }, { pen: false });
mid.ink(-0.6, 0.5, b => { const p = [[420, SH - 6], [400, SH - 150], [430, SH - 290], [520, SH - 350], [640, SH - 330], [690, SH - 200], [672, SH - 6]]; b.loop(p, { w: 6, dash: [18, 16], col: 'gray' }); });
mid.ink(0.1, 1.0, b => NBX.qmark(b, 548, SH - 186, 0.78), { pivot: [548, SH - 100], breathe: 0.04, fn: t => ({ rot: 0.04 * Math.sin(t * 1.6) }) });
mid.live((g, t) => { bag(g, 850, SH - 2, 0.78, KRAFT, 0.01 * Math.sin(t * 1.4)); 
  g.save(); g.translate(230, SH - 2); g.strokeStyle = INK; g.lineJoin = 'round'; g.lineWidth = 6; g.fillStyle = SLATE; g.beginPath(); g.moveTo(-120, -110); g.lineTo(-120, -16); g.quadraticCurveTo(0, 14, 120, -16); g.lineTo(120, -110); g.closePath(); g.fill(); g.save(); g.clip(); g.fillStyle = '#e9dcc0'; g.fillRect(-130, -84, 260, 46); g.restore(); g.stroke(); g.beginPath(); g.ellipse(0, -110, 120, 25, 0, 0, 6.3); g.fill(); g.stroke(); g.restore();
  NBX.pulse(g, 548, SH - 180, 250, t, { col: NB.style.accent, a: 0.35, speed: 0.4, w: 5 });
  // years: calendar leaves drifting down
  for (let i = 0; i < 6; i++) { const u = (t * 0.13 + i / 6) % 1, x = 170 + i * 150 + 40 * Math.sin(u * 6 + i), y = 640 + u * 640; g.save(); g.globalAlpha = Math.min(1, u * 5, (1 - u) * 5) * 0.85; g.translate(x, y); g.rotate(Math.sin(t * 1.6 + i * 2) * 0.5); g.fillStyle = '#fbf6e8'; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(-24, -28, 48, 56); g.strokeRect(-24, -28, 48, 56); g.fillStyle = NB.style.accent; g.fillRect(-24, -28, 48, 14); g.fillStyle = 'rgba(43,36,32,0.45)'; g.fillRect(-12, -2, 24, 6); g.fillRect(-12, 10, 16, 6); g.restore(); }
  NBX.bubbles(g, [{ x: 650, y: 720, w: 220, h: 110, t0: B1, side: 'r', typing: true }], t);
});
near.live((g, t) => motes(g, t, 120, 960, 700, 1280, 9, 'rgba(120,100,70,0.3)'));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'വർഷങ്ങളായി', 330, 720, cl((t - 0.3) / 0.3), { size: 50 });
  NBX.tag(g, 'ആ ഒരു സാധനം ഏത്?', 540, 1400, cl((t - D * 0.35) / 0.3), { size: 48, rot: 0.015 });
  NBX.ticks(g, 5, 6, t);
}); };

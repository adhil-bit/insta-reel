// Cutaway of the water column: a pale living layer on top, full of bubbles and small swimmers, ends at a drawn line. Below it nothing moves; the eaters turn back at the line; beside the ship a clock hand slows and stops.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.131, B2 = D * 0.438, B3 = D * 0.792, TOP = 680, LN = 980, FL = 1360, CX = 830, CY = 1205;
const SEA = '#2f4657', WOOD = '#ab8457', OCH = '#c9963f', INK = '#1b1b1b', PAPER = '#f3ecdc';
const topY = x => -122 - 58 * (x / 300) * (x / 300), botY = x => -4 - 176 * Math.pow(Math.abs(x / 300), 3);
function wreck(b, x, y, s, o = {}) {        // ancient single-mast trading ship, side view, bow to the right. (x, y) = keel on the sea floor
  b.push(x, y, s, o.rot || 0, o.flip ? -1 : 1); const col = o.col ?? WOOD, lc = o.lc ?? null, T = [], Bm = [];
  for (let i = -300; i <= 300; i += 50) { T.push([i, topY(i)]); Bm.push([i, botY(i)]); }
  if (!o.line) { b.fill([...T, ...Bm.slice().reverse()], { col, L: 90 }); b.fill([...T.map(([px]) => [px, topY(px) + (botY(px) - topY(px)) * 0.58]), ...Bm.slice().reverse()], { col: 'rgba(58,38,20,0.32)', L: 60 }); }
  b.curve(Bm, { w: 8, col: lc, dash: o.dash }); b.curve(T, { w: 6, col: lc, dash: o.dash });
  if (!o.line) for (const f of [0.3, 0.55, 0.78]) b.curve(T.filter((p, i) => i > 0 && i < 12).map(([px]) => [px * (1 - f * 0.06), topY(px) + (botY(px) - topY(px)) * f]), { w: 2.6, prof: 'flat', col: '#6b4a2a' });
  b.curve([[-298, -178], [-330, -244], [-316, -306], [-270, -318], [-248, -288], [-268, -268]], { w: 9, prof: 'root', col: lc, dash: o.dash });       // curled stern post
  b.curve([[300, -180], [328, -230], [322, -284]], { w: 9, prof: 'root', col: lc, dash: o.dash }); if (!o.line) b.disc(322, -292, 10, { L: 5 });
  b.line(14, -122, 14, -470, { w: 10, prof: 'flat', col: lc, amp: 0.8, dash: o.dash }); b.line(-138, -414, 158, -428, { w: 6, prof: 'flat', col: lc, dash: o.dash });   // mast and yard
  if (!o.line) { b.box(2, -434, 24, 22, { L: 8 }); b.line(14, -462, 292, -196, { w: 2, prof: 'flat', col: 'gray' }); b.curve([[14, -462], [-130, -320], [-170, -270], [-160, -210]], { w: 2, prof: 'flat', col: 'gray' });
    b.curve([[-134, -414], [-140, -360], [-128, -330]], { w: 2.4, prof: 'flat' }); b.curve([[156, -428], [164, -380], [156, -356]], { w: 2.4, prof: 'flat' }); }
  b.line(-232, -170, -290, -8, { w: 6, prof: 'flat', col: lc, dash: o.dash }); if (!o.line) { b.fill([[-288, -4], [-270, -56], [-300, -62], [-306, -8]], {}); b.line(-232, -170, -196, -186, { w: 5 }); }
  else b.poly([[-288, -4], [-270, -56], [-300, -62], [-306, -8], [-288, -4]], { w: 4, col: lc, dash: o.dash });
  if (!o.line) { for (let px = -200; px <= 220; px += 42) b.line(px, topY(px), px, topY(px) - 24, { w: 3.5, prof: 'flat', amp: 0.4 }); b.curve([-200, -100, 0, 100, 220].map(px => [px, topY(px) - 24]), { w: 3.5, prof: 'flat' });
    b.hatch(-210, -100, 420, 70, 14, { dx: 30, dy: 2, col: '#6b4a2a', w: 2 }); for (const px of [-150, -60, 40, 130, 210]) b.disc(px, topY(px) + 14, 4, { L: 3 }); }
  const A = { top: b.pt(14, -470), bow: b.pt(322, -284), stern: b.pt(-316, -306), mid: b.pt(0, -70) }; b.pop(); return A; }
function plate(g, x, y, w, h, a, rot = 0) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(20,20,20,0.25)'; g.fillRect(-w / 2 + 6, -h / 2 + 8, w, h); g.fillStyle = PAPER; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); }
function snow(g, t, n, y0, y1, a = 0.5) { for (let i = 0; i < n; i++) { const u = ((t * (0.02 + (i % 5) * 0.006) + i * 0.137) % 1), x = ((i * 389) % 1300) - 100 + 14 * Math.sin(t * 0.7 + i), y = y0 + (y1 - y0) * u; g.fillStyle = `rgba(243,236,220,${a * Math.sin(Math.PI * u) * (0.4 + (i % 3) * 0.3)})`; g.beginPath(); g.arc(x, y, 2 + (i % 3), 0, 6.3); g.fill(); } }
function rov(b, x, y, s) { b.push(x, y, s);        // small survey submersible: float block, open frame, lamp, thruster
  b.fill([[-92, -62], [92, -62], [100, -22], [-100, -22]], { col: OCH, L: 30 }); b.poly([[-92, -62], [92, -62], [100, -22], [-100, -22], [-92, -62]], { w: 6 });
  b.rect(-90, -22, 180, 70, { w: 6 }); b.line(-30, -22, -30, 48, { w: 4, prof: 'flat' }); b.line(40, -22, 40, 48, { w: 4, prof: 'flat' }); b.line(-90, 14, 90, 14, { w: 3, prof: 'flat' });
  b.box(-22, -8, 54, 40, { col: '#39424a', L: 14 }); b.disc(-70, 30, 20, { col: PAPER, L: 10 }); b.circle(-70, 30, 20, { w: 5 }); b.disc(-70, 30, 8, { col: '#e9c46a', L: 4 });
  b.disc(88, 8, 18, { L: 8 }); b.line(106, -14, 106, 30, { w: 5 }); b.line(-96, 50, -110, 64, { w: 5 }); b.line(96, 50, 110, 64, { w: 5 });
  b.curve([[20, -62], [60, -140], [160, -190], [330, -230], [560, -250]], { w: 3.5, prof: 'flat' }); const A = { lamp: b.pt(-70, 30) }; b.pop(); return A; }
function vessel(b, x, y, s) { b.push(x, y, s);       // modern survey vessel, side view: dark hull, white bridge, A-frame crane at the stern (left)
  b.fill([[-230, -44], [236, -44], [282, -62], [250, 0], [-214, 0]], { L: 60 }); b.line(-226, -22, 262, -22, { w: 3, col: 'accent', prof: 'flat' });
  b.box(40, -120, 130, 76, { col: PAPER, L: 30 }); b.rect(40, -120, 130, 76, { w: 5 }); b.box(70, -166, 80, 46, { col: PAPER, L: 20 }); b.rect(70, -166, 80, 46, { w: 5 }); for (let i = 0; i < 4; i++) b.box(56 + i * 28, -104, 16, 14, { L: 5 }); for (let i = 0; i < 3; i++) b.box(82 + i * 22, -154, 13, 12, { L: 5 });
  b.line(110, -166, 110, -236, { w: 5 }); b.line(92, -214, 128, -214, { w: 4 }); b.line(110, -236, 130, -230, { w: 4, col: 'accent' });
  b.poly([[-120, -44], [-196, -176], [-236, -44]], { w: 7 }); b.line(-196, -176, -216, -168, { w: 5 }); b.box(-90, -78, 86, 34, { col: OCH, L: 14 }); b.rect(-90, -78, 86, 34, { w: 4 }); b.disc(-46, -61, 12, { L: 6 });
  b.line(-30, -44, 36, -44, { w: 3, prof: 'flat' }); const A = { crane: b.pt(-214, -170) }; b.pop(); return A; }
function fish(g, x, y, s, dir, t, col) { g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; const w = Math.sin(t * 7) * 6; g.beginPath(); g.moveTo(26, 0); g.quadraticCurveTo(0, -13, -20, 0); g.lineTo(-36, -10 + w); g.lineTo(-32, 0); g.lineTo(-36, 10 + w); g.lineTo(-20, 0); g.quadraticCurveTo(0, 13, 26, 0); g.fill(); g.restore(); }

const S = NBX.scene({ seed: 814, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 900, 1.05], [B1 + 0.8, 540, 1030, 1.0, 'out'], [D, 545, 1060, 1.03]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ r: [-400, TOP, 1900, LN - TOP] }, '#8fb0bd', 0.5, { t0: -0.5, dur: 0.6, blur: 26, flat: true }); far.wash({ r: [-400, LN + 20, 1900, FL + 40 - LN] }, SEA, 0.9, { t0: 0, dur: 0.8, blur: 24, flat: true });
mid.ink(0.1, 0.8, b => { b.curve([[-200, FL + 4], [240, FL - 6], [600, FL + 4], [900, FL - 4], [1280, FL + 4]], { w: 6 }); b.hatch(80, FL + 12, 900, 24, 10, { dx: 30, dy: 2, col: 'gray' }); }, { pen: false });
mid.ink(0.1, 1.2, b => wreck(b, 350, FL + 4, 0.68));
mid.live((g, t) => {
  // surface and living layer: bubbles rise and pop at the top; none exists below the line
  g.strokeStyle = 'rgba(30,44,56,0.7)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); for (let x = -200; x <= 1300; x += 20) { const y = TOP + 6 + Math.sin(x / 80 + t * 1.5) * 6; x === -200 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  for (let i = 0; i < 22; i++) { const u = (t * (0.16 + (i % 4) * 0.03) + i * 0.173) % 1, x = 90 + ((i * 211) % 940) + 12 * Math.sin(t * 2 + i), y = LN - 14 - u * (LN - TOP - 40), r = 6 + (i % 4) * 3; g.strokeStyle = `rgba(250,246,236,${0.9 * Math.min(1, u * 6, (1 - u) * 5)})`; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.stroke(); g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 3.4, 4.6); g.stroke(); }
  for (let i = 0; i < 4; i++) { const x = ((t * (30 + i * 9) + i * 350) % 1400) - 150, d = i % 2 ? 1 : -1; fish(g, d > 0 ? x : 1100 - x, 760 + i * 52 + 8 * Math.sin(t + i), 1 + (i % 2) * 0.3, d, t + i, 'rgba(27,40,48,0.7)'); }
  // the line
  const lk = eio(cl((t - B1) / 0.6)); g.strokeStyle = '#b5281f'; g.lineWidth = 7; g.setLineDash([26, 16]); g.beginPath(); for (let x = -200; x <= -200 + 1500 * lk; x += 20) { const y = LN + Math.sin(x / 120) * 5; x === -200 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.setLineDash([]);
  // the eaters (shipworm) swim down, meet the line and turn back
  const ek = cl((t - B2) / Math.max(1.4, (B3 - B2) * 0.9)); if (ek > 0) for (let i = 0; i < 5; i++) { const u = cl(ek * 1.5 - i * 0.1), dn = Math.sin(Math.PI * Math.min(1, u)), bx = 250 + i * 150 + 20 * Math.sin(t + i), by = 790 + (LN - 36 - 790) * dn, an = 1.57 * (u < 0.5 ? 1 : -1); g.strokeStyle = 'rgba(250,244,230,0.95)'; g.lineWidth = 8; g.beginPath(); for (let j = 0; j <= 7; j++) { const d = (j - 3.5) * 9, o = Math.sin(j * 1.2 + t * 7 + i) * 6; const px = bx + o, py = by + d * (u < 0.5 ? 1 : -1); j ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(bx + Math.sin(7 * 1.2 + t * 7 + i) * 6, by + 3.5 * 9 * (u < 0.5 ? 1 : -1), 5, 0, 6.3); g.fill(); if (u > 0.42 && u < 0.75) NBX.cross(g, bx, LN, 20, (u - 0.42) / 0.12, { w: 7 }); }
  // clock beside the ship: the hand runs, slows, stops
  const ca = cl((t - B2 - 0.4) / 0.4); if (ca > 0) { g.save(); g.globalAlpha = ca; g.translate(CX, CY); g.fillStyle = '#f3ecdc'; g.beginPath(); g.arc(0, 0, 84, 0, 6.3); g.fill(); g.strokeStyle = '#1b1b1b'; g.lineWidth = 8; g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 72, 0, 6.3); g.stroke(); g.fillStyle = '#c9963f'; g.fillRect(-14, -110, 28, 24); g.strokeRect(-14, -110, 28, 24);
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.lineWidth = i % 3 ? 3 : 6; g.beginPath(); g.moveTo(Math.cos(a) * 56, Math.sin(a) * 56); g.lineTo(Math.cos(a) * 66, Math.sin(a) * 66); g.stroke(); }
    const tt = Math.min(t, B3), run = tt * 5 - Math.max(0, tt - (B3 - 0.8)) * Math.max(0, tt - (B3 - 0.8)) * 3.1, st = cl((t - B3) / 0.2); g.lineCap = 'round'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(run / 12 + 1) * 40, -Math.cos(run / 12 + 1) * 40); g.stroke(); g.strokeStyle = '#b5281f'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(run) * 58, -Math.cos(run) * 58); g.stroke(); g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(0, 0, 8, 0, 6.3); g.fill(); g.restore(); }
  // stillness below: dust hangs without moving
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(243,236,220,${0.18 + (i % 3) * 0.1})`; g.beginPath(); g.arc(60 + ((i * 389) % 980), LN + 50 + ((i * 131) % (FL - LN - 70)), 2 + (i % 3), 0, 6.3); g.fill(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഓക്സിജൻ', 330, 770, cl((t - 0.1) / 0.25) * (1 - 0), { size: 50 });
  NBX.tag(g, 'ഓക്സിജൻ ഇല്ല', 740, 1046, cl((t - B1 - 0.3) / 0.25), { size: 56, rot: 0.02, lineCol: 'accent' });
  NBX.tag(g, 'സമയം നിന്നു', 770, 1338, cl((t - B3) / 0.2), { size: 56, rot: -0.03, col: '#b5281f' }); NBX.burst(g, CX, CY, 150, cl((t - B3) / 0.45), { n: 12 });
  NBX.ticks(g, 3, 6, t);
}); };

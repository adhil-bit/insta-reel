// Cross-section, very wide: a survey vessel on the surface of the Black Sea lowers a cable to the submersible; far below, tiny, the ship on the floor. Stamp 2018; the wreck is ringed; a measuring line reads 23 m.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.124, B2 = D * 0.416, B3 = D * 0.823, SF = 800, FL = 1272, WX = 530, WS = 0.64, RX = 235, RY = 1030;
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

const S = NBX.scene({ seed: 812, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 500, 940, 1.06], [B2, 540, 1040, 1.0], [D, 545, 1060, 1.03]]);
const far = S.layer(0.4), mid = S.layer(1), near = S.layer(1.4);
far.wash({ r: [-400, SF, 1900, 260] }, '#6f8796', 0.5, { t0: 0, dur: 0.6, blur: 26, flat: true }); far.wash({ r: [-400, SF + 180, 1900, 380] }, SEA, 0.88, { t0: 0.1, dur: 0.7, blur: 44, flat: true });
far.ridge(FL - 44, 50, 'rgba(20,30,38,0.5)', { t0: 0.2, seed: 21, freq: 250 });
mid.ink(0.05, 0.9, b => { b.curve([[-200, FL + 4], [240, FL - 6], [600, FL + 4], [900, FL - 4], [1280, FL + 4]], { w: 6 }); b.curve([[120, FL], [170, FL - 22], [230, FL]], { w: 4 }); b.curve([[880, FL], [930, FL - 26], [990, FL]], { w: 4 }); b.hatch(80, FL + 12, 900, 30, 10, { dx: 30, dy: 2, col: 'rgba(240,232,214,0.3)' }); }, { pen: false });
let V; const vm = { pivot: [330, SF], sway: 0.012, bob: 6, hz: 0.35, t1: 0 };
mid.ink(-0.6, 0.5, b => { V = vessel(b, 330, SF + 12, 0.92); }, vm);
mid.live((g, t) => { g.strokeStyle = 'rgba(30,44,56,0.8)'; g.lineCap = 'round';            // surface swell
  for (let r = 0; r < 2; r++) { g.lineWidth = 6 - r * 2; g.beginPath(); for (let x = -200; x <= 1300; x += 20) { const y = SF + 8 + r * 26 + Math.sin(x / 80 + t * (1.6 - r * 0.5) + r * 2) * (7 - r * 2); x === -200 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  const k = eio(cl((t + 0.2) / Math.max(1.2, B2 * 0.9))), ry = SF + 80 + (RY - SF - 80) * k + 8 * Math.sin(t * 1.3), rx = RX + 10 * Math.sin(t * 0.6), cx = V.crane[0], cy = V.crane[1] + 6 * Math.sin(t * 2.2);
  g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.moveTo(cx, cy); g.bezierCurveTo(cx - 40, cy + 200, rx + 90, ry - 240, rx + 10, ry - 50); g.stroke();
  const on = cl((t - B2 + 0.1) / 0.3), ang = Math.atan2(FL - 110 - ry, WX - rx) + 0.05 * Math.sin(t); NBX.beam(g, rx + 56, ry + 26, ang, 0.7, 640, 0.95 * on, '255,240,200'); NBX.beam(g, rx + 56, ry + 26, ang, 0.34, 600, 0.6 * on, '255,246,220');
  g.save(); g.translate(rx, ry); g.rotate(0.03 * Math.sin(t)); g.scale(-1, 1); NBX.now(g, b => { b.push(0, 0, 0.8); b.fill([[-92, -62], [92, -62], [100, -22], [-100, -22]], { col: OCH }); b.poly([[-92, -62], [92, -62], [100, -22], [-100, -22], [-92, -62]], { w: 6, amp: 0.5 }); b.rect(-90, -22, 180, 70, { w: 6, amp: 0.5 }); b.line(-30, -22, -30, 48, { w: 4, prof: 'flat' }); b.line(40, -22, 40, 48, { w: 4, prof: 'flat' }); b.box(-22, -8, 54, 40, { col: '#39424a' }); b.disc(-70, 30, 20, { col: PAPER }); b.circle(-70, 30, 20, { w: 5, amp: 0.4 }); b.disc(-70, 30, 8, { col: '#e9c46a' }); b.disc(88, 8, 18, {}); b.pop(); }, 9); g.restore();
  for (let i = 0; i < 5; i++) { const u = (t * 0.25 + i / 5) % 1; g.strokeStyle = `rgba(243,236,220,${0.6 * (1 - u)})`; g.lineWidth = 2.5; g.beginPath(); g.arc(rx - 70 + 12 * Math.sin(i * 3 + t), ry - 70 - u * 150, 5 + 3 * (i % 2), 0, 6.3); g.stroke(); } });
let A; mid.ink(0.25, 1.35, b => { A = wreck(b, WX, FL + 4, WS); });
near.live((g, t) => snow(g, t, 34, SF + 120, FL + 30, 0.6));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'കരിങ്കടൽ', 760, 700, cl((t - 0.05) / 0.25), { size: 56, rot: 0.02 });
  NBX.stamp(g, '2018', 800, 905, t, B1 + 0.15, { size: 84, rot: 0.07 });
  NBX.tag(g, 'ഏറ്റവും പഴയ കപ്പൽ', 735, 1030, cl((t - B2 - 0.25) / 0.25), { size: 40, to: [690, 1150], lineCol: 'accent' });
  const k3 = eio(cl((t - B3) / 0.4)), x0 = WX - 200, x1 = WX + 200, y = FL + 40; if (k3 > 0) { g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + (x1 - x0) * k3, y); g.moveTo(x0, y - 16); g.lineTo(x0, y + 16); if (k3 > 0.97) { g.moveTo(x1, y - 16); g.lineTo(x1, y + 16); } g.stroke(); g.restore(); }
  plate(g, WX, FL + 100, 320, 80, cl((t - B3 - 0.2) / 0.2), -0.015); NBX.roll(g, '23', WX - 96, FL + 121, cl((t - B3 - 0.2) / 0.5), { size: 64, col: 'accent' }); NBX.write(g, 'മീറ്റർ', WX + 48, FL + 119, cl((t - B3 - 0.3) / 0.3), { size: 52, font: 'Baloo, Noto', weight: 800 });
  NBX.ticks(g, 1, 6, t);
}); };

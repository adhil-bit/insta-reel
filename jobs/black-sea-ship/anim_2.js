// Close-up in an ordinary, living sea: the same kind of wooden hull is eaten hole by hole by shipworm and microbes until only a dashed memory of it is left, and its iron nails drop into a loose heap on the sand.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.521, B2 = D * 0.709, FL = 1330, SX = 540, SS = 1.3, E0 = D * 0.1, E1 = D * 0.66;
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

const S = NBX.scene({ seed: 813 });
S.cam([[0, 560, 1080, 1.08], [B1, 540, 1060, 1.0], [D, 535, 1090, 1.05]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ r: [-400, 660, 1900, 720] }, '#7d9a9a', 0.5, { t0: -0.5, dur: 0.6, blur: 40, flat: true }); far.wash({ e: [540, 900, 420, 260] }, '#cfe0d2', 0.35, { t0: -0.3, dur: 0.6, blur: 40 });
far.live((g, t) => { for (let i = 0; i < 5; i++) { const x = ((t * (26 + i * 7) + i * 310) % 1400) - 150, d = i % 2 ? 1 : -1; fish(g, d > 0 ? x : 1100 - x, 740 + i * 58 + 10 * Math.sin(t + i), 0.9 + (i % 3) * 0.25, d, t + i, 'rgba(30,50,56,0.45)'); } });
mid.ink(-0.3, 0.5, b => { b.curve([[-200, FL + 4], [240, FL - 6], [600, FL + 4], [900, FL - 4], [1280, FL + 4]], { w: 7 }); b.hatch(60, FL + 16, 940, 50, 16, { dx: 30, dy: 3, col: 'gray' }); for (const [x, h] of [[120, 90], [150, 130], [960, 110], [990, 70]]) b.curve([[x, FL], [x - 12, FL - h * 0.5], [x + 10, FL - h]], { w: 5, col: '#4f6b57', prof: 'root' }); }, { pen: false });
mid.ink(E0, E0 + 1.2, b => wreck(b, SX, FL + 4, SS, { line: true, lc: 'rgba(27,27,27,0.3)', dash: [3, 13] }), { pen: false, ghost: 0 });
// the hull lives on its own sheet so that holes can be bitten out of it
let SH = null, WK = null; const OX = 60, OY = 560, R = NBX.rng(77), HOLES = [], NAILS = [];
for (let i = 0; i < 90; i++) { const u = R(), inMast = i % 6 === 0, x = inMast ? SX + 18 * SS + (R() - 0.5) * 320 * (R() < 0.5 ? 1 : 0.1) : SX + (R() - 0.5) * 820, y = inMast ? FL - 160 - R() * 470 : FL - 10 - R() * 250; HOLES.push([x, y, 50 + R() * 70, R() * 0.72 + (inMast ? 0.1 : 0)]); }
for (let i = 0; i < 26; i++) { const lx = -250 + (i % 13) * 41 + (R() - 0.5) * 14, f = i < 13 ? 0.28 : 0.62, ly = topY(lx) + (botY(lx) - topY(lx)) * f; NAILS.push({ x: SX + lx * SS, y: FL + 4 + ly * SS, t0: 0.3 + R() * 0.62, rx: SX + (R() - 0.5) * 560, ry: FL - 6 - R() * 12 - (i % 4 === 0 ? 14 : 0), rot: (R() - 0.5) * 2.6, sp: 3 + R() * 5 }); }
mid.live((g, t) => {
  if (!SH) { SH = document.createElement('canvas'); SH.width = 960; SH.height = 820; const x = SH.getContext('2d'); x.translate(-OX, -OY); NBX.now(x, b => wreck(b, SX, FL + 4, SS), 5); WK = document.createElement('canvas'); WK.width = 960; WK.height = 820; }
  const k = cl((t - E0) / (E1 - E0)), x = WK.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, 960, 820); x.drawImage(SH, 0, 0); x.globalCompositeOperation = 'destination-out';
  for (const [hx, hy, hr, h0] of HOLES) { const u = cl((k - h0) / 0.28); if (u <= 0) continue; const r = hr * eio(u) * (1 + 0.5 * k); x.beginPath(); for (let j = 0; j <= 10; j++) { const a = j / 10 * 6.283, rr = r * (0.82 + 0.25 * Math.sin(a * 3 + hx)); j ? x.lineTo(hx - OX + Math.cos(a) * rr, hy - OY + Math.sin(a) * rr) : x.moveTo(hx - OX + rr, hy - OY); } x.fill(); }
  if (k > 0.86) { x.globalAlpha = cl((k - 0.86) / 0.14); x.fillRect(0, 0, 960, 820); }
  g.drawImage(WK, OX, OY);
  // shipworm: pale wriggling lines at work on the wood, and specks of wood dust drifting off
  const wa = cl((t - E0 + 0.3) / 0.4) * (1 - cl((k - 0.8) / 0.2)); g.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const bx = SX - 330 + ((i * 167) % 660) + 50 * Math.sin(t * 0.5 + i), by = FL - 40 - ((i * 71) % 200) + 20 * Math.sin(t * 0.4 + i * 2), an = i * 1.3 + 0.4 * Math.sin(t + i); g.strokeStyle = `rgba(247,240,226,${0.95 * wa})`; g.lineWidth = 7; g.beginPath(); for (let j = 0; j <= 6; j++) { const d = (j - 3) * 9, o = Math.sin(j * 1.2 + t * 6 + i) * 5, px = bx + Math.cos(an) * d - Math.sin(an) * o, py = by + Math.sin(an) * d + Math.cos(an) * o; j ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
  for (let i = 0; i < 26; i++) { const u = (t * 0.22 + i * 0.077) % 1; g.fillStyle = `rgba(120,84,48,${0.6 * wa * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(SX - 380 + ((i * 97) % 760) + 26 * Math.sin(t + i), FL - 60 - ((i * 53) % 220) - u * 90, 3 + (i % 3), 0, 6.3); g.fill(); }
  // nails: they sit in the planks, then drop when the wood around them is gone
  for (const n of NAILS) { const u = cl((k - n.t0) / 0.16), e = u * u, bx = n.x + (n.rx - n.x) * u, by = n.y + (n.ry - n.y) * e, rot = u >= 1 ? n.rot : n.rot * e + Math.sin(u * n.sp) * 0.6 * (1 - u); g.save(); g.translate(bx, by); g.rotate(rot + (u > 0 ? 1.57 : 0) * cl(u * 3)); const L = u > 0 ? 34 : 0; g.strokeStyle = '#2a211c'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, L); g.stroke(); g.fillStyle = '#2a211c'; g.fillRect(-9, -5, 18, 9); g.restore(); }
  NBX.ring(g, SX + 10, FL - 12, 330, 46, cl((t - B2 - 0.25) / 0.5), { w: 8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'സാധാരണ കടൽ', 300, 712, cl((t - 0.1) / 0.25), { size: 46 });
  NBX.tag(g, 'കുറച്ച് വർഷം', 740, 860, cl((t - B1) / 0.25), { size: 52, rot: 0.02 }); NBX.underline(g, 600, 906, 280, cl((t - B1 - 0.2) / 0.4), { w: 6 });
  NBX.tag(g, 'ആണികൾ മാത്രം', 560, 1170, cl((t - B2) / 0.25), { size: 58, to: [560, FL - 60], lineCol: 'accent' });
  NBX.ticks(g, 2, 6, t);
}); };

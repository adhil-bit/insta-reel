// HOOK · Wide: an ancient wooden trading ship sits upright on the dark sea floor, mast still standing, in the lamp of a small survey submersible. A depth gauge rolls to 2,000 m; the mast is ringed; its age rolls up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.397, B2 = D * 0.618, B3 = D * 0.786, FL = 1272, SX = 530, SS = 1.12;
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

const S = NBX.scene({ seed: 811 });
S.cam([[0, 540, 1030, 1.0], [B1, 548, 1010, 1.04], [B2, 540, 1030, 1.02], [D, 536, 1040, 1.05]]);
const far = S.layer(0.4), mid = S.layer(1), near = S.layer(1.5);
far.wash({ r: [-400, 650, 1900, 200] }, '#6f8796', 0.4, { t0: -1, dur: 0.5, blur: 50, flat: true }); far.wash({ r: [-400, 740, 1900, 590] }, SEA, 0.88, { t0: -1, dur: 0.5, blur: 40, flat: true }); far.wash({ r: [-400, 1250, 1900, 90] }, '#1c2a35', 0.5, { t0: -1, dur: 0.5, blur: 30, flat: true });
far.ridge(1226, 60, 'rgba(20,30,38,0.5)', { t0: -1, seed: 14, freq: 260 });
let RV; const rm = { pivot: [850, 800], bob: 10, hz: 0.28, t1: -1, fn: t => ({ dx: 14 * Math.sin(t * 0.5), rot: 0.03 * Math.sin(t * 0.8) }) };
const bAng = t => 2.32 + 0.1 * Math.sin(t * 0.6) + 0.5 * (eio(cl((t - B1 + 0.2) / 0.5)) - eio(cl((t - B2) / 0.6)));
mid.live((g, t) => { NBX.beam(g, 780, 834, bAng(t), 0.62, 780, 0.95, '255,240,200'); NBX.beam(g, 780, 834, bAng(t), 0.3, 700, 0.6, '255,246,220'); }, rm);
mid.ink(-1, -0.2, b => { b.curve([[-200, FL + 4], [200, FL - 4], [520, FL + 6], [800, FL - 2], [1280, FL + 6]], { w: 7 }); for (let i = 0; i < 9; i++) { const x = -60 + b.R() * 1200, y = FL + 20 + b.R() * 60; b.arc(x, y, 14 + b.R() * 16, 3.3, 6.1, { w: 3, col: 'rgba(240,232,214,0.35)', prof: 'flat' }, 7); }
  b.curve([[150, FL], [190, FL - 26], [250, FL - 8], [300, FL]], { w: 5 }); b.curve([[840, FL], [900, FL - 34], [960, FL - 12], [1010, FL]], { w: 5 }); b.hatch(120, FL + 14, 800, 50, 14, { dx: 34, dy: 3, col: 'rgba(240,232,214,0.3)' }); }, { pen: false });
let A; mid.ink(-2.5, -0.1, b => { A = wreck(b, SX, FL + 6, SS); }, { pen: false });
mid.ink(-1.5, -0.2, b => { RV = rov(b, 850, 800, 0.95); }, { ...rm, pen: false });
near.live((g, t) => snow(g, t, 46, 700, 1350, 0.7));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  // depth gauge
  g.save(); g.strokeStyle = PAPER; g.lineWidth = 3; g.setLineDash([4, 12]); g.beginPath(); g.moveTo(108, 790); g.lineTo(108, 1262); g.stroke(); g.setLineDash([]); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(96, 836 + i * 82); g.lineTo(124, 836 + i * 82); g.stroke(); }
  const ay = 820 + 426 * eio(cl((t + 0.5) / 1.8)); g.fillStyle = '#b5281f'; g.beginPath(); g.moveTo(128, ay); g.lineTo(158, ay - 14); g.lineTo(158, ay + 14); g.fill(); g.restore();
  plate(g, 270, 716, 350, 112, 1, -0.02); NBX.roll(g, '2,000 m', 270, 744, cl((t + 1.3) / 2.4), { size: 78 });
  NBX.ring(g, A.top[0] + 4, A.top[1] + 70, 70, 120, cl((t - B1 - 0.15) / 0.45), { w: 8 });
  NBX.tag(g, 'കൊടിമരം', 300, 930, cl((t - B1) / 0.25), { size: 52, to: [A.top[0] - 66, A.top[1] + 90], lineCol: 'accent' });
  const p2 = cl((t - B2) / 0.25); plate(g, 735, 1368, 450, 100, p2, 0.015); NBX.roll(g, '2400', 620, 1393, cl((t - B2) / Math.min(1.1, D * 0.13)), { size: 68, col: 'accent' }); NBX.write(g, 'വർഷം', 845, 1391, cl((t - B2 - 0.1) / 0.3), { size: 58, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.stamp(g, 'എന്തുകൊണ്ട്?', 280, 1368, t, B3, { size: 42, rot: -0.05 });
  NBX.ticks(g, 0, 6, t);
}); };

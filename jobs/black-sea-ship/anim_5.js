// Closing question on a Kerala shore: palms above the waterline, and under the pale warm sea four dashed ship shapes appear one after another on the sand, each with a question mark. Pull-back camera; a chat bubble waits.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.535, B2 = D * 0.818, SF = 900, FL = 1340;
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

const GH = [[245, FL, 0.44, 0], [625, FL + 4, 0.52, 0.13], [925, FL - 6, 0.28, 0.26]];
const S = NBX.scene({ seed: 816 });
S.cam([[0, 500, 1090, 1.12], [D, 540, 1040, 1.0]]);
const far = S.layer(0.45), mid = S.layer(1);
far.ridge(SF - 6, 60, 'rgba(70,100,80,0.3)', { seed: 9 });
far.ink(-0.4, 0.8, b => { NBX.palm(b, 130, SF + 2, 0.5, { lean: 40 }); NBX.palm(b, 215, SF + 4, 0.4, { lean: 50, flip: true }); NBX.house(b, 370, SF - 2, 0.3); }, { pivot: [200, SF], sway: 0.014, pen: false });
mid.wash({ r: [-400, SF + 10, 1900, FL + 50 - SF] }, '#5f8ea0', 0.5, { t0: 0, dur: 0.8, blur: 26, flat: true });
mid.ink(-0.2, 0.6, b => { b.curve([[-200, FL + 4], [240, FL - 6], [600, FL + 4], [900, FL - 4], [1280, FL + 4]], { w: 6 }); b.hatch(60, FL + 12, 940, 26, 12, { dx: 30, dy: 2, col: 'gray' }); for (const [x, h] of [[90, 80], [120, 120], [1000, 100]]) b.curve([[x, FL], [x - 12, FL - h * 0.5], [x + 10, FL - h]], { w: 5, col: '#4f6b57', prof: 'root' }); }, { pen: false });
GH.forEach(([x, y, s, d], i) => { const t0 = D * (0.06 + d); mid.ink(t0, t0 + Math.min(0.9, D * 0.13), b => wreck(b, x, y, s, { line: true, lc: i === 1 ? '#1b1b1b' : 'rgba(27,27,27,0.75)', dash: [6, 12], flip: i === 2 }), { ghost: 0, pen: i === 1, pivot: [x, y], sway: 0.006, hz: 0.3 + i * 0.05 }); });
mid.live((g, t) => {
  g.strokeStyle = 'rgba(30,44,56,0.75)'; g.lineCap = 'round'; for (let r = 0; r < 2; r++) { g.lineWidth = 6 - r * 2; g.beginPath(); for (let x = -200; x <= 1300; x += 20) { const y = SF + 12 + r * 24 + Math.sin(x / 80 + t * (1.6 - r * 0.5) + r * 2) * (7 - r * 2); x === -200 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  NBX.water(g, -200, 1300, SF + 60, FL - 60, t, { n: 12, a: 0.5 });
  for (let i = 0; i < 4; i++) { const x = ((t * (26 + i * 8) + i * 330) % 1400) - 150, d = i % 2 ? 1 : -1; fish(g, d > 0 ? x : 1100 - x, 1000 + i * 40 + 8 * Math.sin(t + i), 0.8 + (i % 2) * 0.3, d, t + i, 'rgba(27,40,48,0.45)'); }
  GH.forEach(([x, y, s, d], i) => { const p = cl((t - D * (0.06 + d) - Math.min(0.9, D * 0.13)) / 0.3); NBX.write(g, '?', x + 90 * s, y - 250 * s, p, { size: 150 * s + 40, font: 'Baloo, Inter', weight: 800, col: 'accent' }); });
  NBX.bubbles(g, [{ x: 330, y: 960, w: 200, h: 80, t0: B2, typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'എത്ര കപ്പലുകൾ?', 610, 740, cl((t - D * 0.08) / 0.7), { size: 80, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 610 - w / 2, 770, w, cl((t - D * 0.08 - 0.6) / 0.5));
  NBX.tag(g, 'നമ്മുടെ കടൽ', 770, 990, cl((t - D * 0.3) / 0.25), { size: 46, rot: 0.02 });
  NBX.ticks(g, 5, 6, t);
}); };

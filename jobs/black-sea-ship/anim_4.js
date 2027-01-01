// Still life: a tall painted clay pot (own generic design). The wreck, small in its patch of dark water, sends its own outline across the paper; the outline grows and lands exactly on the ship painted round the pot.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.429, TER = '#b8683c', PX = 730, PY = 1375, WX = 290, WY = 900, WS = 0.5, VX = 726, VY = 1206, VS = 0.42;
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

const S = NBX.scene({ seed: 815 });
S.cam([[0, 480, 1000, 1.06], [B1, 540, 1040, 1.0], [D, 570, 1060, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [WX, WY - 110, 235, 185] }, SEA, 0.8, { t0: -0.4, dur: 0.6, blur: 26 }); far.wash({ e: [PX, 1100, 330, 380] }, OCH, 0.2, { t0: 0.2, dur: 0.8, blur: 30 });
mid.ink(-0.2, 0.5, b => { b.curve([[70, WY + 2], [290, WY - 4], [510, WY + 2]], { w: 5 }); }, { pen: false });
mid.ink(-0.9, 0.5, b => wreck(b, WX, WY + 2, WS), { pen: false });
mid.ink(0.1, 0.6, b => { b.curve([[330, PY + 4], [700, PY - 2], [1060, PY + 4]], { w: 6 }); b.hatch(420, PY + 14, 520, 20, 8, { dx: 28, dy: 3, col: 'gray' }); }, { pen: false });
// the pot: profile by radius at each height
const PR = [[0, 92], [18, 100], [34, 70], [60, 120], [150, 196], [250, 226], [340, 214], [410, 168], [452, 112], [470, 90], [520, 84], [556, 104], [572, 118], [584, 112]];
const side = sg => PR.map(([h, r]) => [PX + sg * r, PY - h]);
mid.ink(0.15, 1.5, b => { const L = side(-1), Rr = side(1), all = [...L, ...Rr.slice().reverse()];
  b.fill(all, { col: TER, L: 140 });
  b.fill([[PX - 200, PY - 158], [PX + 200, PY - 158], [PX + 222, PY - 250], [PX + 202, PY - 374], [PX - 202, PY - 374], [PX - 222, PY - 250]], { col: '#d99a62', L: 80 });          // picture band
  b.fill([...L.slice(0, 4), ...Rr.slice(0, 4).reverse()], { L: 40 }); b.fill([[PX - 168, PY - 410], [PX + 168, PY - 410], [PX + 112, PY - 452], [PX - 112, PY - 452]], { L: 40 }); b.fill([[PX - 104, PY - 556], [PX + 104, PY - 556], [PX + 118, PY - 572], [PX + 112, PY - 584], [PX - 112, PY - 584], [PX - 118, PY - 572]], { L: 30 });
  b.curve(L, { w: 7 }); b.curve(Rr, { w: 7 }); b.line(PX - 112, PY - 584, PX + 112, PY - 584, { w: 6 }); b.line(PX - 92, PY, PX + 92, PY, { w: 6 });
  for (const sg of [-1, 1]) { b.curve([[PX + sg * 96, PY - 548], [PX + sg * 176, PY - 560], [PX + sg * 226, PY - 500], [PX + sg * 204, PY - 420], [PX + sg * 176, PY - 398]], { w: 15, prof: 'flat' }); b.curve([[PX + sg * 100, PY - 540], [PX + sg * 170, PY - 550], [PX + sg * 214, PY - 498], [PX + sg * 196, PY - 426]], { w: 5, prof: 'flat', col: TER }); }
  b.line(PX - 204, PY - 158, PX + 204, PY - 158, { w: 5 }); b.line(PX - 202, PY - 374, PX + 202, PY - 374, { w: 5 });
  for (let i = 0; i < 13; i++) { const x = PX - 186 + i * 31; b.poly([[x - 12, PY - 382], [x, PY - 404], [x + 12, PY - 382]], { w: 3.5, prof: 'flat' }); }                      // tooth border above
  for (let i = 0; i < 8; i++) { const x = PX - 168 + i * 48; b.curve([[x - 22, PY - 128], [x - 8, PY - 146], [x + 6, PY - 128], [x + 22, PY - 112]], { w: 3.5, prof: 'flat' }); }   // wave border below
  for (let i = 0; i < 7; i++) b.line(PX - 72 + i * 24, PY - 470, PX - 72 + i * 24, PY - 520, { w: 4, prof: 'flat' });
  b.curve([[PX + 150, PY - 330], [PX + 176, PY - 260], [PX + 160, PY - 180]], { w: 4, col: 'rgba(255,240,210,0.5)', prof: 'flat' }); });
// the painted ship: black figure, with its sail still set
mid.ink(0.9, 1.9, b => { b.push(VX, VY, VS); const sail = [[-128, -404], [14, -416], [150, -420], [168, -330], [150, -236], [14, -226], [-124, -230], [-140, -310]]; b.fill(sail, { smooth: true, L: 60, col: '#f1dcb4' }); b.loop(sail, { w: 7 }); for (const x of [-70, -20, 48, 100]) b.line(x, -398, x, -236, { w: 4, prof: 'flat' }); b.line(-134, -330, 162, -338, { w: 4, prof: 'flat' });
  for (let i = 0; i < 6; i++) b.line(-170 + i * 70, -40, -200 + i * 70, 40, { w: 4, prof: 'flat' }); b.pop(); wreck(b, VX, VY, VS, { col: '#1b1b1b' }); }, { pen: false });
mid.live((g, t) => {
  const u = eio(cl((t - B1) / Math.min(1.5, D * 0.2))), a = cl((t - B1) / 0.2); if (a <= 0) return;
  const x = WX + (VX - WX) * u, y = WY + 2 + (VY - WY - 2) * u - 130 * Math.sin(Math.PI * u), s = WS + (VS - WS) * u, sn = cl((t - B1 - Math.min(1.5, D * 0.2)) / 0.3);
  g.save(); g.globalAlpha = a; g.setLineDash([]); NBX.now(g, b => wreck(b, x, y, s, { line: true, lc: '#b5281f' }), 5); g.restore();
  if (u < 1) { g.save(); g.globalAlpha = 0.5 * a * (1 - u); g.strokeStyle = '#b5281f'; g.lineWidth = 3; g.setLineDash([4, 12]); g.beginPath(); g.moveTo(WX, WY - 130); g.quadraticCurveTo((WX + x) / 2, WY - 300, x, y - 130); g.stroke(); g.restore(); }
  NBX.burst(g, VX, VY - 100, 260, sn, { n: 14, w: 6 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഗ്രീക്ക് വ്യാപാരക്കപ്പൽ', 335, 990, cl((t - D * 0.12) / 0.25), { size: 40 });
  NBX.tag(g, 'മൺപാത്രം', 290, 1320, cl((t - B1 * 0.75) / 0.25), { size: 50, rot: 0.02 });
  NBX.stamp(g, 'ഇതേ രൂപം', 300, 1150, t, B1 + Math.min(1.5, D * 0.2) + 0.1, { size: 48, rot: -0.06 });
  NBX.ticks(g, 4, 6, t);
}); };

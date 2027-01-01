// Inside a plain head outline, a small brass balance. "I helped" (the lent pen) lands on one pan and the beam tips; the mind adds a red "so I must like them" to the other pan until the sum is level. Then the year of the study rolls up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI, mix = NBX.mix;
const B1 = D * 0.222, B2 = D * 0.407, B3 = D * 0.719, INK = '#1b1b1b', RED = '#b5281f', OC = '#d6ad68', SL = '#7d93a8', PAPER = '#f8f3e6', PX = 520, PY = 880, ARM = 190;
const S = NBX.scene({ seed: 885, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1020, 0.98], [D, 545, 1030, 1.0]]); S.shake(B1 + 0.25, 8, 0.3);
const far = S.layer(0.5), mid = S.layer(1);
const HEAD = [[400, 1340], [392, 1250], [306, 1150], [236, 990], [262, 820], [372, 706], [530, 668], [690, 700], [790, 800], [822, 900], [830, 960], [842, 990], [896, 1064], [852, 1088], [860, 1124], [842, 1152], [844, 1200], [796, 1252], [700, 1264], [684, 1340]];
far.wash({ p: HEAD }, OC, 0.3, { t0: 0, dur: 0.6, blur: 26 }); far.wash({ e: [520, 960, 220, 200] }, PAPER, 0.5, { t0: 0, dur: 0.6, blur: 40 });
mid.ink(-1.0, 0.7, b => { b.curve(HEAD, { w: 8 }); b.curve([[300, 1340], [400, 1340]], { w: 6 }); b.curve([[684, 1340], [800, 1344]], { w: 6 }); b.hatch(300, 760, 120, 300, 8, { dx: 14, dy: 10, col: 'pale' }); b.curve([[430, 1180], [470, 1150], [470, 1100]], { w: 3, col: 'gray', prof: 'flat' }); });
// balance post and base (fixed)
mid.ink(-0.4, 0.9, b => { b.fill([[PX - 80, 1150], [PX + 80, 1150], [PX + 60, 1126], [PX - 60, 1126]], { col: OC, L: 14 }); b.poly([[PX - 80, 1150], [PX + 80, 1150], [PX + 60, 1126], [PX - 60, 1126], [PX - 80, 1150]], { w: 5 }); b.box(PX - 8, PY, 16, 248, { col: OC, L: 20 }); b.rect(PX - 8, PY, 16, 248, { w: 4.5 }); b.disc(PX, PY - 22, 14, { col: OC, L: 6 }); b.circle(PX, PY - 22, 14, { w: 4 }); });
function pen(g, x, y, rot, s = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#e9e1cf'; g.beginPath(); g.moveTo(-90, 0); g.lineTo(-60, -9); g.lineTo(-60, 9); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#25303c'; g.beginPath(); g.roundRect(-60, -13, 150, 26, 6); g.fill(); g.stroke(); g.fillStyle = OC; g.fillRect(6, -13, 14, 26); g.strokeRect(6, -13, 14, 26); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-54, -8, 56, 5); g.restore(); }
mid.live((g, t) => {
  // beam angle: level -> tips left when the pen lands -> level again as the heart grows
  const drop = cl((t - B1) / 0.3), hg = eio(cl((t - B2 - 0.1) / (D * 0.16))), tip = eout(cl((t - B1 - 0.25) / 0.4)), ang = -0.3 * tip * (1 - hg) + 0.03 * Math.sin(t * 2.3) * (tip > 0 && hg < 1 ? 0.3 : 1) + (hg >= 1 ? 0.025 * Math.sin((t - B2) * 6) * Math.exp(-(t - B2 - D * 0.18) * 2) : 0);
  const L = [PX - Math.cos(ang) * ARM, PY + Math.sin(-ang) * ARM * -1], R = [PX + Math.cos(ang) * ARM, PY - Math.sin(-ang) * ARM * -1];
  L[1] = PY - Math.sin(ang) * ARM; R[1] = PY + Math.sin(ang) * ARM;
  g.strokeStyle = INK; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(L[0], L[1]); g.lineTo(R[0], R[1]); g.stroke(); g.strokeStyle = OC; g.lineWidth = 5; g.beginPath(); g.moveTo(L[0], L[1]); g.lineTo(R[0], R[1]); g.stroke();
  for (const [P, side] of [[L, 0], [R, 1]]) { const py = P[1] + 150; g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.moveTo(P[0], P[1]); g.lineTo(P[0] - 78, py); g.moveTo(P[0], P[1]); g.lineTo(P[0] + 78, py); g.stroke(); g.fillStyle = OC; g.beginPath(); g.moveTo(P[0] - 92, py); g.quadraticCurveTo(P[0], py + 56, P[0] + 92, py); g.closePath(); g.fill(); g.lineWidth = 5; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(P[0], P[1], 8, 0, 6.3); g.fill();
    if (side === 0 && drop > 0) { const e = eout(drop); pen(g, P[0] + 4, py - 16 - (1 - e) * 260, -0.08 + (1 - e) * 0.9, 0.95); }
    if (side === 1 && hg > 0) { const s = 0.5 + 0.9 * hg + 0.06 * Math.sin(t * 6) * hg; NB.glow(g, P[0], py - 40, 120 * hg, 'rgba(226,74,52,0.6)', 0.5 * hg); NBX.heart(g, P[0], py - 44 * s - 4, s * 0.8, t, { a: cl(hg * 4) }); } }
  NBX.burst(g, L[0], L[1] + 130, 70, cl((t - B1 - 0.25) / 0.35), { n: 8, w: 6, col: INK });
  NBX.tag(g, 'സഹായിച്ചു', 330, 1224, cl((t - B1 - 0.3) / 0.3), { size: 46 });
  NBX.tag(g, 'ഇഷ്ടം', 720, 1224, cl((t - B2 - 0.5) / 0.3), { size: 50, col: RED });
  const eq = cl((t - B2 - D * 0.18) / 0.3); if (eq > 0) { g.save(); g.globalAlpha = eq; g.strokeStyle = RED; g.lineWidth = 10; g.lineCap = 'round'; for (const dy of [-12, 12]) { g.beginPath(); g.moveTo(PX - 26, 1214 + dy); g.lineTo(PX - 26 + 52 * eio(eq), 1214 + dy - 2); g.stroke(); } g.restore(); }
  // the study year
  const yp = cl((t - B3) / 0.9); NBX.hilite(g, 450, 1326, 190, cl((t - B3 - 0.7) / 0.35), { h: 70 }); NBX.roll(g, '1969', 545, 1326, yp, { size: 78 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

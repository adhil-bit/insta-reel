// Macro: a cracked tea cup that keeps dripping. A salary note pressed over the crack will not hold. Money settles the bills beside it. Then two tea glasses arrive together.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 435 });
const B1 = D * 0.283, B2 = D * 0.452, B3 = D * 0.657;
S.cam([[0, 400, 1080, 1.14], [B1, 430, 1070, 1.08], [B2 + 0.5, 530, 1030, 0.94], [B3 + 0.8, 540, 1060, 0.94], [D, 545, 1062, 0.96]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [330, 1090, 270, 250] }, '#5f7f96', 0.24, { t0: -0.5, dur: 0.8 }); far.wash({ e: [790, 1150, 230, 220] }, NB.GOLD, 0.34, { t0: B3, dur: 1.2 });
const CX = 330, CB = 1270, FL = 1310;
mid.ink(-0.4, 0.2, b => { b.curve([[-200, FL + 4], [300, FL - 2], [700, FL + 2], [1280, FL - 4]], { w: 6 }); b.hatch(100, FL + 12, 400, 20, 8, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
mid.ink(-2.0, 0, b => {                                                     // saucer, cup, handle, the crack
  const sau = [[CX - 230, CB + 4], [CX - 150, CB + 34], [CX + 150, CB + 34], [CX + 230, CB + 4]]; b.fill([...sau, [CX + 150, CB - 6], [CX - 150, CB - 6]], { col: '#fbf7ee', L: 30 }); b.curve(sau, { w: 7 }); b.arc(CX, CB + 2, 230, 3.3, 6.12, { w: 4, prof: 'flat' }, 20);
  const cup = [[CX - 170, CB - 250], [CX - 160, CB - 120], [CX - 110, CB - 30], [CX - 60, CB], [CX + 60, CB], [CX + 110, CB - 30], [CX + 160, CB - 120], [CX + 170, CB - 250]];
  b.fill(cup, { col: '#fbf7ee', L: 120 }); b.fill([[CX + 60, CB - 250], [CX + 170, CB - 250], [CX + 160, CB - 120], [CX + 110, CB - 30], [CX + 60, CB], [CX + 30, CB]], { col: '#d5dde2', a: 0.8, L: 40 });
  b.curve(cup, { w: 8 }); b.arc(CX, CB - 250, 170, 0, 6.2832, { w: 6 }, 30); b.fill([[CX - 140, CB - 250], [CX - 90, CB - 232], [CX, CB - 226], [CX + 90, CB - 232], [CX + 140, CB - 250], [CX + 90, CB - 262], [CX - 90, CB - 262]], { col: '#b5703a', smooth: true, a: 0.85, L: 30 });
  b.curve([[CX - 164, CB - 200], [CX - 240, CB - 210], [CX - 262, CB - 140], [CX - 220, CB - 84], [CX - 150, CB - 96]], { w: 9 }); b.curve([[CX - 160, CB - 170], [CX - 214, CB - 176], [CX - 228, CB - 140], [CX - 204, CB - 110], [CX - 158, CB - 124]], { w: 5 });
  b.line(CX - 160, CB - 200, CX + 160, CB - 200, { w: 3, prof: 'flat', col: '#5f7f96' }); b.line(CX - 158, CB - 186, CX + 158, CB - 186, { w: 2, prof: 'flat', col: '#5f7f96' });
  b.poly([[CX + 30, CB - 228], [CX + 12, CB - 190], [CX + 44, CB - 160], [CX + 20, CB - 118], [CX + 50, CB - 84], [CX + 34, CB - 44]], { w: 6, amp: 0.6 }); b.poly([[CX + 44, CB - 160], [CX + 76, CB - 146]], { w: 3.5 }); b.poly([[CX + 20, CB - 118], [CX - 8, CB - 104]], { w: 3.5 }); b.poly([[CX + 12, CB - 190], [CX - 12, CB - 196]], { w: 3 }); });
// the note that is pressed over the crack and slides off again
const nIn = t => NBX.eout(cl((t - B1 + 0.5) / 0.5)), nOff = t => cl((t - B1 - 0.55) / 0.9);
mid.ink(0, 0.05, b => NBX.notes(b, CX + 34, CB - 136, 0.62, { rot: 0.1 }), { pivot: [CX + 34, CB - 136], t1: -9, ghost: 0, pen: false, boil: false, fn: t => { const i = nIn(t), o = nOff(t); return { dx: 560 * (1 - i) + 40 * o, dy: -260 * (1 - i) + 190 * o * o, rot: 0.8 * (1 - i) + 1.2 * o * o, a: cl((t - B1 + 0.5) / 0.1) * (1 - cl((o - 0.7) / 0.3)) }; } });
// bills on a spike (things money does settle)
mid.ink(B2 - 0.15, B2 + 0.5, b => { b.push(800, 900, 1); b.fill([[-70, 0], [70, 0], [56, 20], [-56, 20]], { L: 10 }); b.line(0, 0, 0, -210, { w: 5 });
  for (let i = 0; i < 3; i++) { const y = -40 - i * 52, r = [-0.08, 0.06, -0.03][i]; b.push(0, y, 1, r); b.fill([[-120, -22], [120, -22], [120, 22], [-120, 22]], { col: i === 1 ? '#f6f0e0' : '#fbf7ee', L: 14 }); b.rect(-120, -22, 240, 44, { w: 4 }); b.scribble(-100, 2, 110, { col: 'gray' }); b.text('₹', 92, 13, { size: 30, font: 'Inter', weight: '800', L: 5 }); b.pop(); } b.pop(); }, { ghost: 0 });
// two glasses of tea, side by side
let G1, G2; const gm = { pivot: [790, FL], t1: 0, ghost: 0, fn: t => ({ dx: 420 * (1 - NBX.eout(cl((t - B3) / 0.7))), a: cl((t - B3 + 0.05) / 0.1) }) };
mid.ink(B3, B3 + 0.1, b => { b.fill([[640, FL - 16], [940, FL - 16], [952, FL + 2], [628, FL + 2]], { col: '#8a552c', L: 20 }); b.poly([[640, FL - 16], [940, FL - 16], [952, FL + 2], [628, FL + 2], [640, FL - 16]], { w: 5 }); G1 = NBX.teaGlass(b, 730, FL - 16, 1.25); G2 = NBX.teaGlass(b, 852, FL - 16, 1.25); }, gm);
mid.live((g, t) => { const a = cl((t - B3 - 0.8) / 0.5); NBX.steam(g, G1.top[0], G1.top[1], 1.1, t, { a, h: 150 }); NBX.steam(g, G2.top[0], G2.top[1], 1.1, t + 0.7, { a, h: 150 }); }, gm);
mid.live((g, t) => {
  const mend = cl((t - B3 - 1.3) / 1.2), drip = 1 - mend;                                                        // the drip from the crack, and the pool on the saucer
  g.fillStyle = 'rgba(123,82,48,0.85)'; g.strokeStyle = NB.style.ink; g.lineWidth = 3;
  const ph = (t * 0.9) % 1; if (drip > 0.05 && !(nIn(t) > 0.9 && nOff(t) < 0.15)) { const y = CB - 40 + (ph * ph) * 60, r = 9 * Math.min(1, ph * 4) * drip; g.beginPath(); g.moveTo(CX + 34, y - r * 2.2); g.quadraticCurveTo(CX + 34 + r * 1.3, y, CX + 34, y + r); g.quadraticCurveTo(CX + 34 - r * 1.3, y, CX + 34, y - r * 2.2); g.fill(); g.stroke(); }
  const pw = 30 + 60 * cl(t / (B3 + 1)); g.globalAlpha = 0.8; g.beginPath(); g.ellipse(CX + 60, CB + 20, pw, 9, 0, 0, 6.2832); g.fill(); g.globalAlpha = 1;
  if (mend > 0) { const P = [[CX + 30, CB - 228], [CX + 12, CB - 190], [CX + 44, CB - 160], [CX + 20, CB - 118], [CX + 50, CB - 84], [CX + 34, CB - 44]]; g.save(); g.strokeStyle = '#d9a23a'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const n = mend * (P.length - 1); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) { const u = cl(n - (i - 1)); if (u <= 0) break; g.lineTo(NBX.mix(P[i - 1][0], P[i][0], u), NBX.mix(P[i - 1][1], P[i][1], u)); } g.stroke(); g.restore(); }
  NBX.cross(g, CX + 40, CB - 130, 62, cl((t - B1 - 1.1) / 0.4) * (1 - cl((t - B3 - 1.0) / 0.3)), { w: 12 });
  for (let i = 0; i < 3; i++) { const u = cl((t - B2 - 0.5 - i * 0.28) / 0.25); if (u <= 0) continue; const x = 690, y = 862 - (2 - i) * 52 + 0; g.save(); g.strokeStyle = '#2f6b3a'; g.lineWidth = 11; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 60, y - 4); g.lineTo(x - 60 + 14 * Math.min(1, u * 2), y - 4 + 16 * Math.min(1, u * 2)); if (u > 0.5) g.lineTo(x - 46 + 30 * (u - 0.5) * 2, y + 12 - 46 * (u - 0.5) * 2); g.stroke(); g.restore(); }
  NBX.tag(g, 'സങ്കടം', 270, 800, cl((t - 0.6) / 0.3), { size: 50, to: [CX + 14, CB - 190], lineCol: 'accent' });
  NBX.tag(g, 'പല പ്രശ്നങ്ങളും', 790, 690, cl((t - B2 - 0.2) / 0.3), { size: 44 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

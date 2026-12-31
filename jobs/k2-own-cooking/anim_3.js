// TWIST · one sheet is folded into a clumsy paper bird and its maker hangs a huge price tag on it; seen from the other side it is a crumpled sheet and the tag shrinks to almost nothing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const OCH = '#c99a4e', PAP = '#fbf7ee', SHD = '#d8cfba', SLATE = '#5f7f96';
const B1 = D * 0.113, B2 = D * 0.464, B3 = D * 0.748, TY = 1300, BX = 510;
const F1 = B1 + (B2 - B1) * 0.22, F2 = B1 + (B2 - B1) * 0.6, FL = B3 + Math.min(0.9, (D - B3) * 0.35);
function sheet(b) { const p = [[-170, -8], [-30, -92], [170, -44], [40, 40]]; b.fill([[-160, 4], [48, 52], [178, -34], [170, -44], [40, 40], [-170, -8]], { col: 'rgba(60,44,34,0.25)', L: 10 }); b.fill(p, { col: PAP, L: 40 }); b.poly([...p, p[0]], { w: 5.5 }); b.line(-170, -8, 170, -44, { w: 2.4, prof: 'flat', col: 'gray', dash: [10, 10] }); b.line(-30, -92, 40, 40, { w: 2.4, prof: 'flat', col: 'gray', dash: [10, 10] }); }
function tri(b) { const p = [[-170, 0], [170, 0], [20, -150]]; b.fill(p, { col: PAP, L: 40 }); b.fill([[20, -150], [170, 0], [60, 0]], { col: SHD, L: 20 }); b.poly([...p, p[0]], { w: 5.5 }); b.line(20, -150, 60, 0, { w: 2.6, prof: 'flat', col: 'gray' }); b.line(-170, 0, -40, -50, { w: 2.2, prof: 'flat', col: 'gray', dash: [9, 9] }); }
function bird(b) {
  const tail = [[70, -30], [214, -128], [150, -16]], body = [[-120, -8], [-30, -86], [96, -30], [30, 0]], w1 = [[-36, -80], [-96, -226], [20, -66]], w2 = [[-10, -84], [70, -238], [84, -60]], neck = [[-120, -8], [-196, -150], [-160, -160], [-78, -44]], head = [[-196, -150], [-250, -118], [-176, -128]];
  b.fill(w1, { col: SHD, L: 20 }); b.poly([...w1, w1[0]], { w: 5 }); b.fill(tail, { col: SHD, L: 20 }); b.poly([...tail, tail[0]], { w: 5 });
  b.fill(body, { col: PAP, L: 30 }); b.poly([...body, body[0]], { w: 5.5 }); b.fill(neck, { col: PAP, L: 20 }); b.poly([...neck, neck[0]], { w: 5.5 }); b.fill(head, { col: SHD, L: 8 }); b.poly([...head, head[0]], { w: 5 });
  b.fill(w2, { col: PAP, L: 20 }); b.poly([...w2, w2[0]], { w: 5.5 }); b.fill([[70, -238], [44, -190], [80, -186]], { col: SHD, L: 5 }); b.poly([[44, -190], [80, -186]], { w: 3 });   // a dog-eared wing tip
  b.line(-30, -86, 30, 0, { w: 2.4, prof: 'flat', col: 'gray' }); b.line(-10, -84, 60, -40, { w: 2.2, prof: 'flat', col: 'gray' }); b.line(-150, -64, -110, -76, { w: 2.2, prof: 'flat', col: 'gray' }); b.line(20, -120, 60, -150, { w: 2, prof: 'flat', col: 'gray', dash: [7, 7] }); b.line(110, -60, 170, -84, { w: 2, prof: 'flat', col: 'gray' }); }
function crumple(b) { const p = [[-120, -6], [-134, -70], [-90, -130], [-30, -118], [10, -160], [80, -132], [130, -84], [108, -40], [136, -4], [60, 4], [-40, 2]];
  b.fill([[-124, 2], [140, 2], [120, 16], [-104, 16]], { col: 'rgba(60,44,34,0.22)', L: 8 }); b.fill(p, { col: '#efe8d6', L: 40 }); b.fill([[10, -160], [80, -132], [130, -84], [60, -70], [20, -100]], { col: SHD, L: 12 }); b.fill([[-134, -70], [-90, -130], [-60, -60], [-100, -30]], { col: SHD, L: 12 }); b.fill([[-40, 2], [60, 4], [40, -40], [-20, -30]], { col: SHD, a: 0.7, L: 10 });
  b.poly([...p, p[0]], { w: 5.5, amp: 2.4 }); for (const q of [[[-90, -130], [-60, -60], [-100, -30]], [[-60, -60], [20, -100], [10, -160]], [[20, -100], [60, -70], [130, -84]], [[60, -70], [40, -40], [108, -40]], [[-60, -60], [-20, -30], [40, -40]], [[-20, -30], [-40, 2]], [[-30, -118], [-60, -60]]]) b.poly(q, { w: 2.6, prof: 'flat', col: 'gray', amp: 1.6 }); }
const S = NBX.scene({ seed: 604, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 480, 1120, 1.12], [B2, 540, 1050, 1.0], [B3, 550, 1050, 1.02], [D, 570, 1060, 1.05]]); S.shake(B2 + 0.5, 8, 0.3);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [470, 1130, 300, 240] }, OCH, 0.26, { t0: 0, dur: 0.8 }); far.wash({ e: [470, 1130, 320, 250] }, SLATE, 0.1, { t0: FL, dur: 1.0 });
mid.ink(-0.5, 0.3, b => { b.line(-200, TY, 1280, TY, { w: 7 }); b.hatch(180, TY + 10, 500, 20, 10, { dx: 30, dy: 3, col: 'gray' });
  for (let i = 0; i < 4; i++) { const y = TY - 6 - i * 9, x = 800 + (i % 2) * 8; b.fill([[x - 90, y], [x + 90, y - 6], [x + 96, y - 14], [x - 84, y - 8]], { col: [PAP, '#d9c7a0', '#b9c9bd', PAP][i], L: 6 }); b.poly([[x - 90, y], [x + 90, y - 6], [x + 96, y - 14], [x - 84, y - 8], [x - 90, y]], { w: 3 }); } }, { pen: false });
mid.live((g, t) => {
  const sq = (t0) => { const u = cl((t - t0) / 0.36); return u <= 0 || u >= 1 ? 1 : Math.max(0.06, Math.abs(Math.cos(PI * u))); };
  const stage = t < F1 + 0.18 ? 0 : t < F2 + 0.18 ? 1 : 2, fu = cl((t - FL) / 0.7), fx = Math.cos(PI * fu), wob = 0.012 * Math.sin(t * 2.4);
  g.save(); g.translate(BX, TY - 6); g.scale(1.15, 1.15);
  if (stage === 0) { g.scale(1, sq(F1)); NBX.now(g, b => sheet(b), 11); }
  else if (stage === 1) { g.scale(1, sq(F1) * sq(F2)); NBX.now(g, b => tri(b), 12); }
  else if (fu < 0.5) { g.scale(Math.max(0.05, fx), sq(F2)); g.rotate(wob); NBX.now(g, b => bird(b), 13); }
  else { g.scale(Math.max(0.05, -fx), 1); g.rotate(-wob); NBX.now(g, b => crumple(b), 14); }
  g.restore();
  // fold flashes
  for (const f of [F1, F2]) NBX.burst(g, BX, TY - 110, 190, cl((t - f - 0.12) / 0.35), { n: 9, col: 'gray', w: 4 });
  // the price tag
  const pr = cl((t - B2 - 0.25) / 0.4); if (pr > 0) { const k = 0.9 * NBX.back(pr) * (1.0 - 0.7 * NBX.eio(cl((t - FL - 0.3) / 0.6))), sw = 0.05 * Math.sin(t * 2.1), ax = BX + 70, ay = TY - 250, tx = 610, ty = 930;
    g.save(); g.strokeStyle = NB.style.ink; g.lineWidth = 3.5; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + tx) / 2 + 20, ay - 90, tx, ty); g.stroke();
    g.translate(tx, ty); g.rotate(-0.1 + sw); g.scale(k, k); g.fillStyle = '#f2d9a0'; g.lineWidth = 6 / Math.max(0.3, k); g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(54, -84); g.lineTo(350, -84); g.lineTo(350, 84); g.lineTo(54, 84); g.closePath(); g.fill(); g.stroke(); g.fillStyle = NB.style.bg; g.beginPath(); g.arc(40, 0, 12, 0, 6.2832); g.fill(); g.stroke();
    g.fillStyle = NB.style.accent; g.font = '800 104px Inter, Noto, Baloo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('₹₹₹', 206, 6); g.restore(); }
  NBX.arrow(g, [[760, 1250], [560, 1440], [250, 1350]], cl((t - B3) / 0.6), { w: 8, col: SLATE });
  NBX.tag(g, 'പഠനം · 2012', 720, 1130, cl((t - B1 - 0.2) / 0.3) * (1 - cl((t - B2 + 0.2) / 0.3)), { size: 44 });
  NBX.tag(g, 'സ്വന്തം സൃഷ്ടി', 400, 760, cl((t - B2 - 0.1) / 0.3) * (1 - cl((t - FL) / 0.3)), { size: 52 });
  NBX.tag(g, 'ചുളിഞ്ഞ കടലാസ്', 470, 790, cl((t - FL - 0.5) / 0.3), { size: 52, lineCol: 'accent' });
  NBX.tag(g, 'മറ്റുള്ളവർ', 690, 1405, cl((t - B3 - 0.2) / 0.3), { size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };

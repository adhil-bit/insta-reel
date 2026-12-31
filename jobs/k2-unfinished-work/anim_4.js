NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SLATE = '#5f7f96', OCHRE = '#d9a23a', WOOD = '#9a6a3c', WOOD_D = '#6f4a28', SHEET = '#fbf7ee', REDP = '#d8553f', NIGHT = ['#1f2a3a', 0.5];
const bump = u => (u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0);
// a to-do slip, 170 x 110, centre origin. o.red = the one still open; otherwise ticked
function slip(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot || 0); const p = [[-85, -55], [85, -55], [85, 30], [60, 55], [-85, 55]];
  b.fill(p, { col: o.red ? REDP : SHEET, L: 30 }); b.fill([[85, 30], [60, 30], [60, 55]], { col: o.red ? '#a8382a' : '#d8cfba', L: 5 }); b.poly([...p, p[0]], { w: 5 }); b.poly([[60, 55], [60, 30], [85, 30]], { w: 3 });
  b.rect(-66, -34, 30, 30, { w: 3.5, col: o.red ? 'paper' : null }); b.scribble(-22, -24, 84, { col: o.red ? 'paper' : 'gray', w: 3.5 }); b.scribble(-66, 14, 100, { col: o.red ? 'paper' : 'gray', w: 3 });
  if (!o.red) b.poly([[-62, -22], [-52, -8], [-30, -42]], { w: 6, col: '#4f8a4a' }); b.pop(); }
function bill(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot || 0); const p = [[-75, -105], [75, -105], [75, 96]]; for (let i = 0; i <= 10; i++) p.push([75 - i * 15, 96 + (i % 2 ? 12 : 0)]); p.push([-75, -105]);
  b.fill(p, { col: SHEET, L: 40 }); b.box(-75, -105, 150, 44, { col: SLATE, a: 0.85, L: 12 }); b.poly(p, { w: 5 });
  const z = [[-52, -98], [-38, -98], [-44, -86], [-34, -86], [-52, -66], [-46, -80], [-56, -80]]; b.fill(z, { col: '#f2c84b', L: 5 }); b.poly([...z, z[0]], { w: 2.4, prof: 'flat' }); b.line(-18, -84, 56, -84, { w: 5, col: 'paper', prof: 'flat' });
  for (let i = 0; i < 3; i++) { b.scribble(-58, -40 + i * 26, 70, { col: 'gray' }); b.line(30, -40 + i * 26, 58, -40 + i * 26, { w: 3, prof: 'flat', col: 'gray' }); }
  b.rect(-58, 40, 116, 38, { w: 4, col: 'accent' }); b.text('₹', -40, 70, { size: 30, font: 'Inter', weight: '800', col: 'accent', L: 4 }); b.line(-14, 60, 44, 60, { w: 5, col: 'accent', prof: 'flat' }); b.pop(); }
function mail(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot || 0); b.box(-105, -70, 210, 140, { col: SHEET, L: 40 }); b.fill([[-105, -70], [0, 16], [105, -70]], { col: '#e6dcc6', L: 10 }); b.rect(-105, -70, 210, 140, { w: 5 });
  b.poly([[-105, -70], [0, 16], [105, -70]], { w: 4.5 }); b.line(-105, 70, -30, -6, { w: 3, prof: 'flat', col: 'gray' }); b.line(105, 70, 30, -6, { w: 3, prof: 'flat', col: 'gray' });
  b.disc(84, -62, 24, { col: 'accent', L: 6 }); b.text('1', 84, -50, { size: 32, font: 'Inter', weight: '800', col: 'paper', L: 3 }); b.pop(); }
function oldphone(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot || 0); const p = [[-42, -96], [-30, -106], [30, -106], [42, -96], [46, 90], [34, 106], [-34, 106], [-46, 90]];
  b.line(26, -104, 30, -140, { w: 9, prof: 'flat' }); b.fill(p, { col: '#3f4d5a', L: 40 }); b.poly([...p, p[0]], { w: 5 }); b.box(-30, -78, 60, 52, { col: '#cfe0c8', L: 8 }); b.rect(-30, -78, 60, 52, { w: 3 }); b.line(-12, -92, 12, -92, { w: 4, col: 'paper', prof: 'flat' });
  b.scribble(-22, -58, 40, { w: 2.6 }); b.line(-22, -42, 6, -42, { w: 2.6, prof: 'flat' }); b.box(-14, -14, 28, 12, { col: 'paper', L: 3 });
  for (let r = 0; r < 4; r++) for (let c2 = 0; c2 < 3; c2++) b.disc(-22 + c2 * 22, 16 + r * 22, 6.5, { col: 'paper', L: 2 }); b.pop(); }
function bulbInk(b, x, y, s = 1) { b.push(x, y, s); b.loop([[0, -80], [56, -58], [78, 0], [56, 52], [30, 84], [30, 104], [-30, 104], [-30, 84], [-56, 52], [-78, 0], [-56, -58]], { w: 6 });
  b.curve([[-14, 104], [-22, 30], [-8, 6], [0, 26], [8, 6], [22, 30], [14, 104]], { w: 3.5, prof: 'flat' }); b.curve([[-52, -30], [-40, -54], [-18, -66]], { w: 4, col: 'paper' });
  b.box(-30, 104, 60, 44, { col: '#8c9399', L: 8 }); b.rect(-30, 104, 60, 44, { w: 5 }); for (const yy of [118, 132]) b.line(-30, yy, 30, yy + 5, { w: 3, prof: 'flat' }); b.disc(0, 156, 12, { L: 4 }); b.pop(); }
function bulbLight(g, x, y, s, on, t) { g.save(); if (on > 0) { const r = 330 * s * (1 + 0.04 * Math.sin(t * 5)), gr = g.createRadialGradient(x, y, 20 * s, x, y, r); gr.addColorStop(0, `rgba(250,206,90,${0.62 * on})`); gr.addColorStop(0.45, `rgba(245,190,70,${0.2 * on})`); gr.addColorStop(1, 'rgba(245,190,70,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); }
  g.fillStyle = on > 0.5 ? '#ffe9a0' : '#dfe3e6'; g.globalAlpha = 0.95; g.beginPath(); g.arc(x, y, 76 * s, 0, 6.3); g.fill(); g.fillRect(x - 30 * s, y + 60 * s, 60 * s, 46 * s);
  if (on > 0.5) { g.globalAlpha = on; g.strokeStyle = '#e0a52c'; g.lineWidth = 6 * s; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = Math.PI * (0.92 + i * 1.16 / 8), r0 = (104 + 6 * Math.sin(t * 6 + i)) * s, r1 = r0 + (26 + (i % 2) * 14) * s; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } } g.restore(); }
// bed, side view, headboard on the left. origin = floor under the head end; 620 long at s = 1
function bed(b, x, y, s = 1, o = {}) { b.push(x, y, s);
  b.line(24, -72, 24, 0, { w: 12, prof: 'flat' }); b.line(598, -72, 598, 0, { w: 12, prof: 'flat' });
  const hb = [[-14, -70], [-14, -286], [-4, -306], [22, -312], [30, -290], [30, -70]]; b.fill(hb, { col: WOOD, L: 30 }); b.poly([...hb, hb[0]], { w: 6 }); b.line(8, -290, 8, -110, { w: 2.6, prof: 'flat', col: WOOD_D });
  const fb = [[596, -70], [596, -172], [606, -184], [624, -172], [624, -70]]; b.fill(fb, { col: WOOD, L: 16 }); b.poly([...fb, fb[0]], { w: 6 });
  b.box(-4, -102, 618, 34, { col: WOOD_D, L: 30 }); b.rect(-4, -102, 618, 34, { w: 5 });
  b.box(30, -150, 566, 50, { col: SHEET, L: 30 }); b.rect(30, -150, 566, 50, { w: 5 }); for (let i = 0; i < 8; i++) b.line(70 + i * 22, -112, 78 + i * 22, -112, { w: 2.4, prof: 'flat', col: 'gray' });
  const bl = [[232, -150], [246, -192], [300, -216], [400, -224], [500, -206], [580, -184], [612, -160], [618, -96], [606, -52], [560, -62], [500, -50], [430, -64], [360, -52], [290, -64], [240, -56]];
  b.fill(bl, { col: o.blanket ?? SLATE, smooth: true, L: 60 }); b.loop(bl, { w: 6 }); b.fill([[236, -152], [246, -190], [272, -204], [262, -160], [262, -70], [240, -62]], { col: SHEET, L: 10 }); b.curve([[272, -204], [262, -160], [264, -66]], { w: 4 });
  b.curve([[320, -206], [350, -150], [340, -70]], { w: 3, prof: 'flat', col: '#2f4252' }); b.curve([[440, -214], [470, -150], [456, -66]], { w: 3, prof: 'flat', col: '#2f4252' }); b.curve([[540, -192], [566, -140], [560, -72]], { w: 3, prof: 'flat', col: '#2f4252' }); b.hatch(300, -130, 280, 50, 10, { dx: 10, dy: 16, col: '#2f4252' });
  const pw = [[40, -150], [36, -192], [66, -214], [186, -212], [222, -194], [218, -152]]; b.fill(pw, { col: '#fffaf0', smooth: true, L: 20 }); b.loop(pw, { w: 5.5 }); b.curve([[70, -170], [120, -182], [180, -172]], { w: 2.6, prof: 'flat', col: 'gray' }); b.curve([[58, -196], [70, -180]], { w: 2.4, prof: 'flat', col: 'gray' });
  const A = { pillow: b.pt(128, -214) }; b.pop(); return A; }
function stars(g, t, list) { g.save(); g.strokeStyle = 'rgba(40,36,32,0.55)'; g.lineWidth = 2.6; g.lineCap = 'round'; list.forEach(([x, y, r], i) => { const k = r * (0.7 + 0.3 * Math.sin(t * 2.2 + i * 1.7)); g.beginPath(); g.moveTo(x - k, y); g.lineTo(x + k, y); g.moveTo(x, y - k); g.lineTo(x, y + k); g.stroke(); }); g.restore(); }
// The trick: a pencil writes "when" and "how" on a note; as the plan goes down the knocking slip quietens, lies down, and the door closes by itself.
const S = NBX.scene({ seed: 605, tone: ['#1f2a3a', 0.3] }), B1 = D * 0.227, B2 = D * 0.714, FY = 1335, DX = 850;
S.cam([[0, 560, 1040, 1.04], [B1, 500, 1040, 1.06], [B2, 525, 1036, 1.0], [D, 520, 1036, 0.99]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [380, 1040, 340, 330] }, OCHRE, 0.2, { t0: -1, dur: 0.6 }); far.wash({ e: [850, 1160, 170, 240] }, SLATE, 0.24, { t0: -1, dur: 0.6 });
mid.ink(-0.6, 0.2, b => b.line(600, FY, 1400, FY - 2, { w: 6 }), { pen: false });
mid.ink(-1.8, 0.2, b => { b.push(380, 1045, 1, -0.03); b.fill([[-246, -276], [262, -276], [262, 296], [-246, 296]], { col: '#d8cfba', L: 20 }); b.box(-258, -288, 516, 572, { col: SHEET, L: 80 }); b.rect(-258, -288, 516, 572, { w: 6 });
  for (let i = 0; i < 6; i++) b.line(-230, -170 + i * 86, 230, -170 + i * 86, { w: 2.2, prof: 'flat', col: 'pale' }); b.line(-196, -288, -196, 284, { w: 2.4, prof: 'flat', col: 'rgba(194,65,45,0.4)' });
  for (const y of [-200, 0, 200]) b.arc(-228, y, 11, 0, 6.28, { w: 3, prof: 'flat' }); b.fill([[-40, -306], [40, -306], [34, -262], [-34, -262]], { col: '#c9ccd2', L: 8 }); b.poly([[-40, -306], [40, -306], [34, -262], [-34, -262], [-40, -306]], { w: 4.5 }); b.pop(); });
mid.ink(-1.2, 0.2, b => NBX.doorFrame(b, DX, FY, 1, { w: 150, h: 330 }));
const open = t => 0.3 * (1 - NBX.eio(cl((t - B2 + 0.2) / 1.3))) + 0.012 * Math.sin(t * 3) * (t < B2 ? 1 : 0);
mid.live((g, t) => NBX.doorLeaf(g, DX, FY, 150, 330, open(t)));
const calm = t => 1 - cl((t - B1 - 0.3) / (B2 - B1 - 0.5)), down = t => NBX.eio(cl((t - B2 + 0.3) / 0.6));
mid.ink(-1, 0, b => slip(b, 716, 1262, 0.6, { red: true, rot: -0.1 }), { pivot: [716, 1295], t1: -1, fn: t => { const k = calm(t), kn = Math.max(0, Math.sin(t * 11)) * Math.max(0, Math.sin(t * 2.6)) * k, d = down(t); return { dx: 16 * kn, rot: 0.2 * kn + 1.42 * d, dy: 8 * d, a: 1 - 0.45 * d }; } });
mid.live((g, t) => { const k = calm(t); for (let i = 0; i < 12; i++) NBX.burst(g, 762, 1240, 34, cl((t - 0.4 - i * 0.6) / 0.25) * (k > 0.25 && t < B2 ? 1 : 0), { n: 5, w: 4, rot: 2.4 }); });
// the writing
const L1 = [B1 + 0.1, B1 + 0.1 + (B2 - B1) * 0.22], L2 = [B1 + (B2 - B1) * 0.48, B1 + (B2 - B1) * 0.7], wseg = (t, a, b2) => cl((t - a) / (b2 - a));
const scrib = (g, x, y, len, p) => { if (p <= 0) return null; g.save(); g.strokeStyle = 'rgba(40,36,32,0.75)'; g.lineWidth = 4.5; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= len * p; i += 6) { const yy = y + Math.sin(i * 0.19) * 7 + Math.sin(i * 0.05) * 3; i ? g.lineTo(x + i, yy) : g.moveTo(x, yy); } g.stroke(); g.restore(); return [x + len * p, y]; };
mid.live((g, t) => { g.save(); g.translate(380, 1045); g.rotate(-0.03); g.translate(-380, -1045); let tip = [600, 1230];
  const p1 = wseg(t, L1[0], L1[1]), p2 = wseg(t, L1[1], L1[1] + (L2[0] - L1[1]) * 0.8), p3 = wseg(t, L2[0], L2[1]), p4 = wseg(t, L2[1], B2 - 0.15);
  const w1 = NBX.write(g, 'എപ്പോൾ', 210, 900, p1, { size: 76, align: 'left' }); if (p1 > 0 && p1 < 1) tip = [210 + w1 * NBX.eio(p1), 890]; const s1 = scrib(g, 220, 975, 330, p2); if (s1 && p2 < 1) tip = s1;
  const w2 = NBX.write(g, 'എങ്ങനെ', 210, 1120, p3, { size: 76, align: 'left', col: 'accent' }); if (p3 > 0 && p3 < 1) tip = [210 + w2 * NBX.eio(p3), 1110]; const s2 = scrib(g, 220, 1195, 300, p4); if (s2 && p4 < 1) tip = s2;
  const busy = (p1 > 0 && p1 < 1) || (p2 > 0 && p2 < 1) || (p3 > 0 && p3 < 1) || (p4 > 0 && p4 < 1), rest = NBX.eio(cl((t - B2 + 0.15) / 0.5)), a0 = cl((t - 0.2) / 0.4);
  const px = NBX.mix(tip[0], 470, rest) + (1 - a0) * 300, py = NBX.mix(tip[1], 860, rest) - (1 - a0) * 200;
  g.translate(px, py + (busy ? Math.sin(t * 30) * 3 : 0)); g.rotate(-0.95 + (busy ? Math.sin(t * 17) * 0.04 : 0) + rest * 0.6); g.lineJoin = 'round'; g.strokeStyle = NB.style.ink; g.lineWidth = 4;
  g.fillStyle = '#e8c9a0'; g.beginPath(); g.moveTo(0, 0); g.lineTo(34, -14); g.lineTo(34, 14); g.closePath(); g.fill(); g.stroke(); g.fillStyle = NB.style.ink; g.beginPath(); g.moveTo(0, 0); g.lineTo(11, -5); g.lineTo(11, 5); g.closePath(); g.fill();
  g.fillStyle = '#d9a23a'; g.fillRect(34, -14, 190, 28); g.strokeRect(34, -14, 190, 28); g.beginPath(); g.moveTo(34, -4); g.lineTo(224, -4); g.stroke(); g.fillStyle = '#c9ccd2'; g.fillRect(224, -14, 16, 28); g.strokeRect(224, -14, 16, 28); g.fillStyle = '#d8776a'; g.fillRect(240, -14, 26, 28); g.strokeRect(240, -14, 26, 28);
  g.restore(); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ശല്യം മാറി', 805, 890, cl((t - B2 + 0.1) / 0.3), { size: 42 });
  NBX.stamp(g, 'പ്ലാൻ മതി!', 400, 1265, t, B2 + (D - B2) * 0.4, { size: 70, rot: -0.07 });
  NBX.ticks(g, 4, 6, t);
}); };

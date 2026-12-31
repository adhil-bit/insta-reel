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
// HOOK · close on the pillow at night: a bulb above it, and the three things forgotten all day (bill, mail, a phone call) hanging in its light.
const S = NBX.scene({ seed: 601, tone: NIGHT }), B1 = D * 0.204, B2 = D * 0.549, B3 = D * 0.85, BX = 300, BY = 925;
S.cam([[0, 540, 1040, 1.0], [B1, 540, 1040, 1.0], [B1 + 0.3, 546, 1034, 1.04, 'out'], [D, 556, 1030, 1.07]]); S.shake(B1, 9, 0.35);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [700, 900, 420, 330] }, SLATE, 0.3, { t0: -1, dur: 0.6, blur: 30 });
far.live((g, t) => stars(g, t, [[880, 690, 9], [960, 800, 7], [470, 680, 7], [120, 760, 8], [985, 1010, 6]]));
const on = t => t < 0.3 ? 1 : t < 0.55 ? (Math.sin(t * 60) > 0 ? 0.6 : 0.15) * (1 - (t - 0.3) / 0.25) : t < B1 ? 0 : t < B1 + 0.07 ? 1 : t < B1 + 0.13 ? 0.2 : 1;
const ia = t => 0.16 + 0.84 * (t < B1 ? 1 - cl((t - 0.3) / 0.35) : cl((t - B1) / 0.2));
mid.live((g, t) => bulbLight(g, BX, BY, 1.12, on(t), t));
mid.ink(-2, 0, b => bulbInk(b, BX, BY, 1.12), { pivot: [BX, BY], t1: -1, bob: 5, hz: 0.3 });
mid.ink(-2.6, 0, b => bed(b, 70, 1470, 1.5), { pivot: [500, 1470], t1: -1, breathe: 0.004, hz: 0.25 });
const IT = [[bill, 565, 800, 1.0, -0.07], [mail, 800, 860, 0.95, 0.06], [oldphone, 700, 1040, 0.9, -0.05]], ti = i => B2 + 0.1 + i * (B3 - B2 - 0.2) / 3;
IT.forEach(([fn, x, y, s, r], i) => mid.ink(-1.6 + i * 0.2, 0, b => fn(b, x, y, s, { rot: r }), { pivot: [x, y], t1: -1, bob: 7, hz: 0.33, phase: i * 2.1, fn: t => ({ a: ia(t), s: 1 + 0.16 * bump((t - ti(i)) / 0.45), rot: 0.03 * Math.sin(t * 1.3 + i) }) }));
mid.live((g, t) => { g.save(); g.setLineDash([3, 12]); g.lineCap = 'round'; g.lineWidth = 3.5; g.strokeStyle = 'rgba(40,36,32,0.5)'; g.globalAlpha = cl((t - B1 - 0.1) / 0.3); for (const [, x, y] of IT) { g.beginPath(); g.moveTo(BX + 70, BY - 20); g.lineTo(BX + 70 + (x - BX - 70) * 0.62, BY - 20 + (y - BY + 20) * 0.62); g.stroke(); } g.restore();
  const R = [[92, 122], [122, 86], [66, 118]]; IT.forEach(([, x, y], i) => NBX.ring(g, x, y, R[i][0], R[i][1], cl((t - ti(i) - 0.1) / 0.4), { w: 7 })); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.write(g, '?', 885, 1110, cl((t - B3) / 0.3), { size: 210, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };

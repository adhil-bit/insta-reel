// Close, front-on: a wooden shelf unit fills object by object (books and a reel of film, a radio and a record, a toy engine and top, kettle, pot, cup, iron). Red string ties it up as a parcel.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.179, T2 = D * 0.714, TB = T1, TS = D * 0.37, TT = D * 0.5, TH = D * 0.59;
const WOOD = '#b98a55', TER = '#a0492c', SLATE = '#5f7286', OCH = '#c9963f', DARK = '#2c2622';
const R1 = 918, R2 = 1156, R3 = 1392;                          // top of each shelf board
const S = NBX.scene({ seed: 413, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 520, 960, 1.1], [T1, 530, 980, 1.08], [TH, 545, 1060, 1.03], [T2 + 0.6, 540, 1045, 0.94], [D, 540, 1045, 0.95]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [540, 1040, 520, 420] }, SLATE, 0.2, { t0: -1, dur: 0.6, blur: 30 });
mid.ink(-2, -1, b => {
  b.box(150, 690, 780, 716, { col: '#e9dfc8', L: 80 });
  for (const y of [R1, R2, R3]) { b.box(150, y, 780, 22, { col: WOOD, L: 30 }); b.box(168, y + 22, 744, 12, { col: 'rgba(44,38,34,0.16)', L: 10 }); }
  b.box(128, 668, 824, 24, { col: WOOD, L: 30 }); b.box(128, 690, 24, 726, { col: WOOD, L: 30 }); b.box(928, 690, 24, 726, { col: WOOD, L: 30 });
  b.rect(128, 668, 824, 24, { w: 7 }); b.poly([[128, 692], [128, 1416], [152, 1416], [152, 692]], { w: 6 }); b.poly([[952, 692], [952, 1416], [928, 1416], [928, 692]], { w: 6 });
  for (const y of [R1, R2, R3]) { b.line(152, y, 928, y, { w: 6 }); b.line(152, y + 22, 928, y + 22, { w: 3.5, prof: 'flat' }); for (let i = 0; i < 5; i++) { const x = 180 + b.R() * 700; b.line(x, y + 8 + b.R() * 8, x + 40 + b.R() * 50, y + 9 + b.R() * 8, { w: 2, col: '#7a5632', prof: 'flat', amp: .4 }); } }
  b.line(96, 1418, 984, 1418, { w: 7 }); b.hatch(170, 700, 120, 200, 5, { dx: 10, dy: 14, col: 'pale' }); b.hatch(760, 940, 140, 200, 5, { dx: 10, dy: 14, col: 'pale' });
}, { pen: false });
const pop = t0 => ({ ghost: 0, pen: false });
// row 1: a clock (there from the start), books, a reel of film with tiny pages
mid.ink(-1, -0.4, b => { b.push(800, R1 - 84); b.box(-74, 60, 148, 24, { col: TER, L: 10 }); b.rect(-74, 60, 148, 24, { w: 5 }); b.disc(0, 0, 70, { col: OCH, L: 20 }); b.disc(0, 0, 56, { col: '#f6efdf', L: 20 }); b.circle(0, 0, 70, { w: 6 }); b.circle(0, 0, 56, { w: 3, prof: 'flat' });
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.line(Math.cos(a) * 44, Math.sin(a) * 44, Math.cos(a) * 52, Math.sin(a) * 52, { w: i % 3 ? 2.4 : 4.5, prof: 'flat', amp: .2 }); } b.disc(0, -82, 12, { col: OCH, L: 6 }); b.circle(0, -82, 12, { w: 4 }); b.pop(); }, { pen: false });
mid.live((g, t) => { g.strokeStyle = '#1b1b1b'; g.lineCap = 'round'; const cx = 800, cy = R1 - 84, m = -PI / 2 + Math.floor(t * 2) / 2 * 0.52 + 0.9, h = -PI / 2 + 2.1 + t * 0.04; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(h) * 26, cy + Math.sin(h) * 26); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(m) * 42, cy + Math.sin(m) * 42); g.stroke(); g.fillStyle = '#b5281f'; g.beginPath(); g.arc(cx, cy, 6, 0, 6.283); g.fill(); });
mid.ink(TB, TB + 0.8, b => { let x = 182; const bk = [[40, 190, TER], [30, 168, SLATE], [46, 204, OCH], [28, 150, DARK], [38, 180, '#7d8f6a']];
  bk.forEach(([w, h, col], i) => { b.box(x, R1 - h, w, h, { col, L: 20 }); b.rect(x, R1 - h, w, h, { w: 5 }); b.line(x + 4, R1 - h + 22, x + w - 4, R1 - h + 22, { w: 2.6, col: i === 3 ? '#e9dfc8' : null, prof: 'flat' }); b.line(x + 4, R1 - 26, x + w - 4, R1 - 26, { w: 2.6, col: i === 3 ? '#e9dfc8' : null, prof: 'flat' }); x += w + 3; });
  b.push(x + 44, R1, 1, 0.24); b.box(-20, -176, 40, 176, { col: '#8a6a52', L: 20 }); b.rect(-20, -176, 40, 176, { w: 5 }); b.line(-14, -150, 14, -150, { w: 2.6, prof: 'flat' }); b.pop(); }, { ghost: 0 });
mid.ink(TB + 0.5, TB + 1.4, b => { const cx = 560, cy = R1 - 74;                                              // film reel and strip
  b.fill([[cx, R1 - 30], [716, R1 - 30], [716, R1 - 2], [cx, R1 - 2]], { col: DARK, L: 30 }); for (let i = 0; i < 5; i++) { b.box(cx + 62 + i * 30, R1 - 25, 22, 18, { col: '#efe6d2', L: 6 }); b.line(cx + 66 + i * 30, R1 - 19, cx + 80 + i * 30, R1 - 19, { w: 1.6, prof: 'flat', amp: .2 }); b.line(cx + 66 + i * 30, R1 - 13, cx + 78 + i * 30, R1 - 13, { w: 1.6, prof: 'flat', amp: .2 }); }
  b.disc(cx, cy, 72, { col: '#8d9aa6', L: 20 }); b.disc(cx, cy, 48, { col: DARK, L: 14 }); b.circle(cx, cy, 72, { w: 6 }); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 0.3; b.disc(cx + Math.cos(a) * 58, cy + Math.sin(a) * 58, 9, { col: '#e9dfc8', L: 5 }); } b.disc(cx, cy, 12, { col: '#e9dfc8', L: 5 }); b.circle(cx, cy, 12, { w: 3 }); }, { ghost: 0, pen: false });
// row 2: a radio, a record in its sleeve; toys: a wooden engine and a spinning top
mid.ink(TS, TS + 0.9, b => { b.push(300, R2);
  const body = [[-112, 0], [-112, -120], [-96, -176], [-50, -208], [0, -216], [50, -208], [96, -176], [112, -120], [112, 0]]; b.fill(body, { col: '#9c6a3c', L: 40 }); b.poly([...body, body[0]], { w: 7 });
  const gr = [[-70, -92], [-70, -130], [-44, -170], [0, -182], [44, -170], [70, -130], [70, -92]]; b.fill(gr, { col: '#e0cfa6', L: 20 }); b.poly([...gr, gr[0]], { w: 4 }); for (let i = -2; i <= 2; i++) b.line(i * 24, -96, i * 24, -176 + Math.abs(i) * 14, { w: 3.5, prof: 'flat' });
  b.box(-60, -74, 120, 26, { col: '#f6efdf', L: 10 }); b.rect(-60, -74, 120, 26, { w: 3.5 }); for (let i = 0; i < 9; i++) b.line(-52 + i * 13, -70, -52 + i * 13, -60, { w: 2, prof: 'flat', amp: .2 }); b.line(14, -74, 14, -48, { w: 3.5, col: 'accent', prof: 'flat' });
  for (const x of [-62, 62]) { b.disc(x, -22, 16, { L: 8 }); b.line(x, -22, x + 8, -32, { w: 2.6, col: '#e9dfc8', prof: 'flat' }); } b.pop(); }, { ghost: 0 });
mid.ink(TS + 0.45, TS + 1.2, b => { b.push(540, R2); b.push(0, 0, 1, -0.1); b.box(-74, -160, 148, 160, { col: '#d8c49a', L: 20 }); b.rect(-74, -160, 148, 160, { w: 5 }); b.pop(); b.disc(26, -82, 78, { L: 30 }); b.disc(26, -82, 26, { col: TER, L: 10 }); b.disc(26, -82, 5, { col: '#e9dfc8', L: 3 }); for (const r of [40, 52, 64]) b.arc(26, -82, r, -0.9, 0.5, { w: 2, col: 'rgba(240,230,210,0.55)', prof: 'flat', amp: .3 }); b.pop(); }, { ghost: 0, pen: false });
mid.ink(TT, TT + 0.9, b => { b.push(790, R2);                                                                   // toy engine on a pull string
  b.box(-92, -74, 120, 50, { col: TER, L: 20 }); b.rect(-92, -74, 120, 50, { w: 6 }); b.box(18, -124, 70, 100, { col: SLATE, L: 20 }); b.rect(18, -124, 70, 100, { w: 6 }); b.box(34, -106, 38, 34, { col: '#f6efdf', L: 8 }); b.rect(34, -106, 38, 34, { w: 3.5 }); b.box(8, -136, 90, 14, { col: OCH, L: 8 }); b.rect(8, -136, 90, 14, { w: 4 });
  b.box(-70, -112, 26, 38, { col: OCH, L: 8 }); b.rect(-70, -112, 26, 38, { w: 5 }); b.fill([[-80, -124], [-34, -124], [-40, -110], [-74, -110]], { L: 6 }); b.disc(-14, -84, 14, { col: OCH, L: 6 }); b.arc(-14, -84, 14, PI, 6.283, { w: 4 });
  for (const x of [-62, -4, 54]) { b.disc(x, -24, 24, { col: OCH, L: 10 }); b.circle(x, -24, 24, { w: 5 }); b.disc(x, -24, 6, { L: 4 }); } b.curve([[-92, -40], [-126, -30], [-140, -6]], { w: 3 }); b.pop(); }, { ghost: 0 });
mid.ink(TT + 0.5, TT + 1.1, b => { b.push(678, R2, 1, 0.24); const tp = [[-40, -74], [40, -74], [30, -40], [0, 0], [-30, -40]]; b.fill(tp, { col: '#7d8f6a', L: 14 }); b.fill([[-40, -74], [40, -74], [36, -58], [-36, -58]], { col: TER, L: 8 }); b.poly([...tp, tp[0]], { w: 5 }); b.line(-34, -56, 34, -56, { w: 3, prof: 'flat' }); b.line(0, -74, 0, -104, { w: 7 }); b.disc(0, -108, 8, { L: 4 }); b.pop(); }, { ghost: 0, pen: false });
// row 3: things of the house: kettle, cooking pot, cup and saucer, a flat iron
mid.ink(TH, TH + 0.9, b => { b.push(270, R3); const k = [[-76, 0], [-90, -60], [-70, -116], [-30, -138], [30, -138], [70, -116], [90, -60], [76, 0]]; b.fill(k, { col: SLATE, smooth: false, L: 30 }); b.poly([...k, k[0]], { w: 7 });
  b.fill([[-60, -122], [-22, -110], [16, -150], [44, -150], [10, -96], [-50, -92]], { col: '#8d9aa6', a: .5, L: 10 }); b.curve([[84, -70], [126, -84], [140, -128], [152, -134]], { w: 12, prof: 'root' }); b.curve([[-52, -134], [-60, -196], [0, -214], [60, -196], [52, -134]], { w: 8 }); b.box(-34, -148, 68, 12, { L: 8 }); b.disc(0, -158, 10, { L: 5 }); b.line(-70, -30, 70, -30, { w: 2.6, prof: 'flat' }); b.pop(); }, { ghost: 0 });
mid.ink(TH + 0.4, TH + 1.2, b => { b.push(512, R3); b.box(-84, -96, 168, 96, { col: OCH, L: 30 }); b.poly([[-84, -96], [-84, -8], [-70, 0], [70, 0], [84, -8], [84, -96]], { w: 7 }); b.fill([[-94, -108], [94, -108], [94, -94], [-94, -94]], { L: 10 }); b.curve([[-60, -110], [-30, -140], [30, -140], [60, -110]], { w: 6 }); b.disc(0, -142, 10, { L: 5 });
  b.curve([[-84, -74], [-118, -72], [-116, -48], [-84, -48]], { w: 7 }); b.curve([[84, -74], [118, -72], [116, -48], [84, -48]], { w: 7 }); b.fill([[-70, -84], [-40, -84], [-52, -14], [-74, -14]], { col: '#e6c27a', a: .7, L: 8 }); b.pop(); }, { ghost: 0, pen: false });
mid.ink(TH + 0.8, TH + 1.5, b => { b.push(700, R3); b.fill([[-66, -8], [66, -8], [44, 0], [-44, 0]], { col: '#f6efdf', L: 8 }); b.poly([[-66, -8], [66, -8], [44, 0], [-44, 0], [-66, -8]], { w: 5 }); const cup = [[-40, -74], [40, -74], [30, -22], [14, -10], [-14, -10], [-30, -22]]; b.fill(cup, { col: '#f6efdf', L: 10 }); b.poly([...cup, cup[0]], { w: 5 }); b.curve([[38, -62], [66, -58], [60, -32], [32, -30]], { w: 5 }); b.line(-36, -56, 36, -56, { w: 4, col: TER, prof: 'flat' }); b.pop();
  b.push(846, R3); const ir = [[-70, 0], [-70, -30], [-30, -58], [50, -62], [70, -34], [70, 0]]; b.fill(ir, { col: '#3f4852', L: 14 }); b.poly([...ir, ir[0]], { w: 6 }); b.curve([[-44, -52], [-40, -100], [40, -104], [48, -62]], { w: 9 }); b.line(-62, -12, 62, -12, { w: 2.6, col: '#93a0ab', prof: 'flat' }); b.pop(); }, { ghost: 0, pen: false });
// the parcel: red string round the whole thing, a bow, a luggage label
const SP = t => cl((t - T2) / 0.9);
mid.live((g, t) => {
  NBX.soundWaves(g, 420, R2 - 150, t, { a: cl((t - TS - 0.8) / 0.3) * (1 - cl((t - TT - 0.6) / 0.5)), r: 110, ang: -0.5 });
  NBX.musicNotes(g, 400, R2 - 210, t, { a: cl((t - TS - 0.8) / 0.3) * (1 - cl((t - TT - 0.6) / 0.5)), n: 3, s: 0.5, reach: 120, rise: 110 });
  const p = SP(t); if (p > 0) { g.strokeStyle = '#b5281f'; g.lineCap = 'round'; g.lineWidth = 9; const v = cl(p * 2), h = cl(p * 2 - 0.6);
    g.beginPath(); g.moveTo(520, 650); g.quadraticCurveTo(528, 660 + 380 * v, 524 + 6 * Math.sin(v * 3), 660 + 768 * v); g.stroke();
    if (h > 0) { g.beginPath(); g.moveTo(118, 1052); g.quadraticCurveTo(118 + 420 * h, 1040, 118 + 846 * h, 1050); g.stroke(); }
    const k = NBX.back(cl((t - T2 - 0.8) / 0.4)); if (k > 0) { g.save(); g.translate(524, 1048); g.scale(k, k); g.fillStyle = '#b5281f'; g.strokeStyle = '#7d1a14'; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(s * 40, -70, s * 120, -60, s * 96, -6); g.bezierCurveTo(s * 110, 30, s * 40, 30, 0, 0); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 30, 60, s * 56, 104); g.lineWidth = 8; g.strokeStyle = '#b5281f'; g.stroke(); g.lineWidth = 4; g.strokeStyle = '#7d1a14'; } g.beginPath(); g.arc(0, 0, 17, 0, 6.283); g.fill(); g.stroke(); g.restore(); } }
  NBX.tag(g, 'നമ്മുടെ ലോകം', 470, 790, cl((t - 0.25) / 0.3) * (1 - cl((t - T1 + 0.1) / 0.3)), { size: 54 });
  NBX.tag(g, 'പാഴ്സൽ', 650, 626, cl((t - T2 - 1.15) / 0.3), { size: 60, rot: -0.05, to: [534, 668], lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };

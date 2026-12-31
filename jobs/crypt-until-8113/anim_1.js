// Cut-away: a college hall above, a tiled swimming pool in section below. The water drains, a concrete slab slides over, shelves and a steel door appear: a room. 1940, padlock.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.314, T2 = D * 0.814, GY = 930, BLUE = '61,107,140';
const IN = [[190, GY], [890, GY], [890, 1330], [330, 1330], [330, 1250], [260, 1250], [260, 1170], [190, 1170]];
const OUT = [[154, GY], [926, GY], [926, 1368], [296, 1368], [296, 1286], [226, 1286], [226, 1206], [154, 1206]];
const S = NBX.scene({ seed: 412, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1010, 1.03], [T1, 540, 1040, 1.0], [T2, 545, 1060, 1.04], [D, 548, 1060, 1.06]]);
const far = S.layer(0.5), mid = S.layer(1);
far.ridge(900, 60, 'rgba(70,100,80,0.24)', { seed: 14, t0: -1, dur: 0.5, freq: 210 });
mid.wash({ r: [-300, GY + 6, 1700, 560] }, '#b08a52', 0.34, { t0: -1, dur: 0.5, blur: 18 });
// the hall above ground (generic: tower, gables, arched windows)
mid.ink(-2, -1, b => {
  b.box(620, 800, 330, 130, { col: '#e3d8c0', L: 40 }); b.fill([[604, 802], [700, 742], [796, 802]], { col: '#8a6a52', L: 20 }); b.fill([[790, 802], [870, 752], [966, 802]], { col: '#8a6a52', L: 20 });
  b.box(748, 690, 64, 112, { col: '#e3d8c0', L: 20 }); b.fill([[738, 692], [780, 648], [822, 692]], { col: '#8a6a52', L: 14 });
  b.poly([[620, GY], [620, 802], [604, 802], [700, 742], [748, 772]], { w: 6 }); b.poly([[748, 800], [748, 692], [738, 692], [780, 648], [822, 692], [812, 692], [812, 776]], { w: 6 }); b.poly([[812, 790], [870, 752], [966, 802], [950, 802], [950, GY]], { w: 6 });
  b.line(626, 806, 946, 806, { w: 3, prof: 'flat' });
  for (let i = 0; i < 6; i++) { const x = 644 + i * 52; if (i === 3) { b.fill([[x - 4, GY], [x - 4, 872], [x + 14, 852], [x + 32, 872], [x + 32, GY]], { L: 12 }); continue; } b.fill([[x, 900], [x, 846], [x + 12, 834], [x + 24, 846], [x + 24, 900]], { col: '#4a545e', L: 8 }); b.line(x - 4, 904, x + 28, 904, { w: 2.4, prof: 'flat' }); }
  b.fill([[770, 760], [770, 724], [780, 714], [790, 724], [790, 760]], { col: '#4a545e', L: 6 });
  NBX.tree(b, 1010, GY, 0.5, {}); NBX.ground(b, -200, 150, GY, { tufts: 3, stones: 1 }); NBX.ground(b, 930, 1300, GY, { tufts: 3, stones: 0 });
  b.line(150, GY, 196, GY, { w: 6 }); b.line(884, GY, 930, GY, { w: 6 });
}, { pen: false });
// the pool basin in section: concrete shell, tiled inside, steps at the shallow end
mid.ink(-2.4, -1.4, b => {
  b.fill(OUT, { col: '#cfc4ae', L: 80 }); b.fill(IN, { col: '#f4eee0', L: 80 });
  for (let k = 1; k < 10; k++) { const y = GY + k * 44, xl = y < 1170 ? 190 : y < 1250 ? 260 : 330; if (y < 1330) b.line(xl, y, 890, y, { w: 2, col: `rgba(${BLUE},0.3)`, prof: 'flat', amp: .5 }); }
  for (let j = 1; j < 12; j++) { const x = 190 + j * 60, yb = x < 260 ? 1170 : x < 330 ? 1250 : 1330; b.line(x, GY + 2, x, yb, { w: 2, col: `rgba(${BLUE},0.3)`, prof: 'flat', amp: .5 }); }
  b.box(190, GY + 30, 700, 14, { col: `rgba(${BLUE},0.55)`, L: 30 });
  b.poly([...IN], { w: 7 }); b.poly([[154, GY], [154, 1206], [226, 1206], [226, 1286], [296, 1286], [296, 1368], [926, 1368], [926, GY]], { w: 6 });
  b.hatch(170, 1010, 14, 150, 5, { dx: 8, dy: 8, col: 'gray' }); b.hatch(340, 1340, 540, 18, 12, { dx: 12, dy: 6, col: 'gray' }); b.hatch(898, 960, 16, 380, 9, { dx: 8, dy: 8, col: 'gray' });
  b.hatch(-100, 1010, 230, 400, 14, { dx: 16, dy: 5, col: 'gray' }); b.hatch(950, 1010, 260, 400, 14, { dx: 16, dy: 5, col: 'gray' });
}, { pen: false });
// ladder and a springboard: they go when the roof arrives
mid.ink(-1.6, -0.9, b => {
  b.curve([[938, GY], [940, GY - 78], [906, GY - 96], [876, GY - 66], [874, 1120]], { w: 6 }); b.curve([[958, GY], [958, GY - 96], [904, GY - 118], [862, GY - 70]], { w: 4, col: 'gray' });
  for (const y of [990, 1034, 1078]) b.line(872, y, 890, y, { w: 5 });
  b.fill([[110, GY - 46], [330, GY - 52], [330, GY - 40], [110, GY - 34]], { col: '#c9963f', L: 20 }); b.poly([[110, GY - 46], [330, GY - 52], [330, GY - 40], [110, GY - 34], [110, GY - 46]], { w: 5 }); b.line(140, GY - 36, 140, GY, { w: 7 }); b.line(190, GY - 38, 176, GY, { w: 5 });
}, { pen: false, t1: 0, pivot: [540, GY], fn: t => ({ a: 1 - cl((t - T1 - 0.7) / 0.35) }) });
const lvl = t => NBX.eio(cl((t - T1) / 1.15));
mid.live((g, t) => { const L = lvl(t); if (L >= 1) return; const y0 = GY + 44 + (1330 - GY - 44) * L;             // the water: drains away
  g.save(); g.beginPath(); IN.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip();
  g.fillStyle = `rgba(${BLUE},0.46)`; g.beginPath(); g.moveTo(180, 1340); for (let x = 180; x <= 900; x += 20) g.lineTo(x, y0 + Math.sin(x / 46 + t * 3) * (5 + 6 * L)); g.lineTo(900, 1340); g.closePath(); g.fill();
  g.strokeStyle = `rgba(30,60,90,0.8)`; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); for (let x = 180; x <= 900; x += 20) { const y = y0 + Math.sin(x / 46 + t * 3) * (5 + 6 * L); x === 180 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const x = 230 + i * 96 + Math.sin(t * 1.3 + i) * 20, y = y0 + 40 + (i % 3) * 50; if (y > 1320) continue; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 44, y + 2); g.stroke(); }
  if (L > 0) { g.strokeStyle = 'rgba(30,60,90,0.7)'; g.lineWidth = 3.5; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(800, 1318, 60 - k * 18, 12 - k * 3, 0, t * 9 + k, t * 9 + k + 4.4); g.stroke(); } }
  g.restore(); });
// the roof slab slides across
mid.ink(-1, -0.5, b => { b.box(140, GY - 36, 800, 40, { col: '#bdb29c', L: 40 }); b.rect(140, GY - 36, 800, 40, { w: 7 }); b.hatch(160, GY - 28, 760, 20, 14, { dx: 14, dy: 6, col: 'gray' }); for (const x of [340, 540, 740]) b.line(x, GY - 34, x, GY + 2, { w: 2.6, prof: 'flat' }); },
  { pen: false, t1: 0, pivot: [540, GY], fn: t => ({ dx: -1150 * (1 - NBX.eout(cl((t - T1 - 0.75) / 0.8))) }) });
mid.wash({ p: IN }, '#2c2622', 0.2, { t0: T1 + 1.4, dur: 0.7, blur: 8 });
// it becomes a room: shelves, crates, a steel door
mid.ink(T1 + 1.45, T1 + 2.5, b => {
  for (const [x, w] of [[372, 150], [546, 130]]) { b.rect(x, 1100, w, 228, { w: 6 }); for (const y of [1176, 1252]) b.line(x, y, x + w, y, { w: 5 }); b.line(x - 6, 1330, x + w + 6, 1330, { w: 4 });
    for (let r = 0; r < 3; r++) { let xx = x + 10; const yb = 1172 + r * 76; for (let k = 0; k < 6 && xx < x + w - 22; k++) { const ww = 12 + b.R() * 12, hh = 34 + b.R() * 26; b.box(xx, yb - hh, ww, hh, { col: ['#a0492c', '#5f7286', '#c9963f', '#2c2622'][(k + r) % 4], L: 8 }); xx += ww + 4 + (k === 2 ? 14 : 0); } } }
  b.box(274, 1196, 46, 52, { col: '#b07b45', L: 10 }); b.rect(274, 1196, 46, 52, { w: 4 }); b.box(200, 1120, 52, 48, { col: '#b07b45', L: 10 }); b.rect(200, 1120, 52, 48, { w: 4 });
  b.box(728, 1118, 124, 212, { col: '#3f4852', L: 20 }); b.box(740, 1130, 100, 200, { col: '#93a0ab', L: 20 }); b.rect(740, 1130, 100, 200, { w: 6 }); b.line(744, 1196, 836, 1196, { w: 3, prof: 'flat' }); b.line(744, 1268, 836, 1268, { w: 3, prof: 'flat' });
  for (const y of [1146, 1212, 1312]) for (const x of [752, 828]) b.disc(x, y, 4.5, { L: 4 });
}, { ghost: 0 });
mid.ink(T2 + 0.1, T2 + 0.45, b => NBX.padlock(b, 790, 1262, 0.34), { ghost: 0, pen: false, pivot: [790, 1240], fn: t => ({ rot: 0.25 * Math.exp(-(t - T2 - 0.45) * 5) * Math.sin((t - T2) * 16) }) });
mid.live((g, t) => {
  NBX.tag(g, 'നീന്തൽക്കുളം', 360, 760, cl((t - 0.5) / 0.3) * (1 - cl((t - T1 - 0.9) / 0.3)), { to: [430, 1000], size: 50, lineCol: 'accent' });
  NBX.tag(g, 'രഹസ്യ മുറി', 400, 1010, cl((t - T1 - 2.2) / 0.3), { size: 50 });
  NBX.pulse(g, 790, 1250, 70, t, { a: cl((t - T2 - 0.5) / 0.3) * 0.6, n: 2 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.hilite(g, 212, 800, 290, cl((t - T2 - 0.5) / 0.3), { h: 100 });
  NBX.roll(g, '1940', 356, 800, cl((t - T2 + 0.15) / 0.7), { size: 124, col: 'accent', font: 'Baloo, Inter' });
  NBX.ticks(g, 1, 6, t);
}); };

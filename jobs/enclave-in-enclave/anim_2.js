// SIDE VIEW · A field with no house on it (the ghost house is crossed out). Pull back: the farmer's hut stands on the other side of a red dashed line.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const B1 = D * 0.176, B2 = D * 0.37, B3 = D * 0.648, INK = '#1b1b1b', GY = 1300, LX = 520;
const S = NBX.scene({ seed: 503, wipeIn: true, wipeOut: true });
S.cam([[0, 690, 1050, 1.05], [B2 - 0.2, 700, 1050, 1.07], [B2 + 0.9, 540, 1030, 0.96], [D, 548, 1028, 0.98]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ r: [-300, 640, 1700, 420] }, '#d6ad68', 0.16, { t0: -1, dur: 0.5, blur: 34 });
far.ridge(1080, 110, 'rgba(60,80,70,0.18)', { t0: -0.5, dur: 0.6 });
far.ink(-0.5, 0.3, b => { NBX.palm(b, 985, 1270, 0.8, { lean: -20 }); }, { pivot: [985, 1270], sway: 0.012, pen: false });
mid.wash({ p: [[LX + 30, GY], [1300, GY], [1300, GY + 150], [LX - 20, GY + 150]] }, '#7f9a55', 0.5, { t0: -0.4, dur: 0.6, blur: 10 });
mid.wash({ p: [[-200, GY], [LX - 30, GY], [LX - 60, GY + 150], [-200, GY + 150]] }, '#c8a878', 0.4, { t0: B2 - 0.2, dur: 0.6, blur: 10 });
mid.ink(-0.8, 0.1, b => { b.curve([[-200, GY + 2], [300, GY - 2], [700, GY + 2], [1300, GY - 2]], { w: 6 }); b.curve([[LX - 10, GY + 150], [800, GY + 154], [1300, GY + 148]], { w: 3, prof: 'flat', col: 'gray' }); }, { pen: false });
// ghost house that is NOT there
const ghost = { ghost: 0, pen: false, t1: 0, fn: t => ({ a: 1 - cl((t - B1 - 0.1) / 0.5) }) };
mid.ink(-0.7, 0.2, b => { const o = { w: 6, col: 'gray', dash: [14, 12], prof: 'flat' }; b.poly([[610, GY - 6], [610, GY - 210], [890, GY - 210], [890, GY - 6]], o); b.poly([[560, GY - 196], [750, GY - 360], [940, GY - 196]], o); b.poly([[715, GY - 6], [715, GY - 125], [790, GY - 125], [790, GY - 6]], o); }, ghost);
// the hut (other side)
mid.ink(B2 - 0.35, B2 + 0.7, b => { b.push(262, GY, 1.42);
  b.fill([[-110, 0], [-110, -130], [110, -130], [110, 0]], { col: '#e6d6b4', L: 40 }); b.fill([[-160, -118], [-60, -250], [70, -250], [165, -118]], { col: '#b08a4e', L: 50 });
  b.poly([[-110, 0], [-110, -122]], { w: 6 }); b.poly([[110, -122], [110, 0]], { w: 6 }); b.poly([[-160, -118], [-60, -250], [70, -250], [165, -118], [-160, -118]], { w: 7 });
  for (let i = 0; i < 11; i++) { const u = i / 10; b.line(-60 + 130 * u, -246, -150 + 305 * u, -124, { w: 2.2, prof: 'flat', col: i % 2 ? 'gray' : null }); }
  b.fill([[-28, 0], [-28, -92], [28, -92], [28, 0]], { col: '#3a2c20', L: 14 }); b.rect(58, -90, 34, 34, { w: 4 }); b.line(-150, 0, 150, 0, { w: 5 });
  b.pop(); }, { ghost: 0 });
mid.ink(B2 + 0.1, B2 + 0.6, b => { NBX.tree(b, 60, GY, 0.8, { col: '#7f9a6a' }); }, { ghost: 0, pen: false, pivot: [60, GY], sway: 0.008 });
// the farmer walks from the hut to the line
mid.ink(B2 + 0.5, B2 + 0.9, b => { NBX.person(b, 0, GY, 232, { pose: 'walk' }); }, { ghost: 0, pen: false, pivot: [0, GY], t1: 0, fn: t => { const u = NBX.eio(cl((t - B2 - 0.9) / (D - B2 - 1.2))); return { dx: 400 + 270 * u, dy: -Math.abs(Math.sin(u * 22)) * 5, a: cl((t - B2 - 0.5) / 0.3) }; } });
// boundary stone
mid.ink(B2 + 0.3, B2 + 0.8, b => { const p = [[LX - 30, GY], [LX - 22, GY - 98], [LX, GY - 124], [LX + 22, GY - 98], [LX + 30, GY]]; b.fill(p, { col: '#d9d2c2', L: 20 }); b.poly(p, { w: 7 }); b.line(LX - 16, GY - 56, LX + 16, GY - 56, { w: 3, prof: 'flat' }); }, { ghost: 0, pen: false });
mid.live((g, t) => {
  g.save(); g.lineCap = 'round';   // paddy
  for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) { const y = GY + 20 + r * 38, x = LX + 60 - r * 12 + k * (50 + r * 4) + (r % 2) * 22, s = 1.15 + r * 0.2, sw = Math.sin(t * 1.7 + k * 0.6 + r) * 6 * s; g.strokeStyle = (r + k) % 3 ? '#44612f' : '#5d7a3a'; g.lineWidth = 3.4 * s; for (const d of [-10, 0, 10]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * s * 0.6, y - 18 * s, x + d * s + sw, y - 34 * s); g.stroke(); } }
  g.restore();
  NBX.cross(g, 750, GY - 180, 110, cl((t - 0.4) / 0.4) * (t < B1 + 0.6 ? 1 : 0), { w: 13 });
  const lk = NBX.eout(cl((t - B2 - 0.2) / 0.7)); if (lk > 0) { g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 8; g.lineCap = 'round'; g.setLineDash([24, 18]); g.lineDashOffset = -t * 16; g.beginPath(); g.moveTo(LX, GY - 140); g.lineTo(LX, GY - 140 - 300 * lk); g.stroke(); g.beginPath(); g.moveTo(LX, GY + 6); g.lineTo(LX - 30 * lk, GY + 6 + 170 * lk); g.stroke(); g.restore(); }
  NBX.steam(g, 270, GY - 362, 1, t, { n: 3, a: 0.7 * cl((t - B2 - 0.8) / 0.4) });
  NBX.birds(g, t, { n: 2, y: 720, a: 0.6, speed: 30 });
  NBX.tag(g, 'പാടം മാത്രം', 750, 820, cl((t - B1 - 0.15) / 0.25) * (1 - cl((t - B2 + 0.1) / 0.3)), { size: 52 });
  NBX.tag(g, 'വീട് ബംഗ്ലാദേശിൽ', 345, 790, cl((t - B3) / 0.25), { size: 42, rot: -0.02 });
  NBX.tag(g, 'പാടം ഇന്ത്യയിൽ', 700, 985, cl((t - B3 - (D - B3) * 0.42) / 0.25), { size: 44, rot: 0.02, col: '#b5281f' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };

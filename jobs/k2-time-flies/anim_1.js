// WIDE · One long summer afternoon: a mango tree heavy with fruit, a pond, a bicycle against the trunk, two kites. The sun hardly moves along its arc.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.279, B2 = D * 0.451, B3 = D * 0.795, OC = '#d6ad68', SG = '#7f9a5c', INK = '#1b1b1b', GY = 1270, TX = 760;
const S = NBX.scene({ seed: 602, wipeIn: true, wipeOut: true });
S.cam([[0, 600, 1050, 1.03], [B2, 540, 1040, 0.97], [D, 535, 1035, 0.99]]);
const far = S.layer(0.35), mid = S.layer(1), near = S.layer(1.5);
far.wash({ r: [-300, 640, 1700, 520] }, OC, 0.2, { t0: -1, dur: 0.5, blur: 40 });
far.ridge(1130, 90, 'rgba(80,100,70,0.2)', { t0: -0.5, dur: 0.6 });
mid.wash({ r: [-300, GY, 1700, 200] }, '#b9c08a', 0.4, { t0: -0.6, dur: 0.6, blur: 16 });
mid.wash({ e: [280, GY + 92, 235, 58] }, '#6f95ad', 0.6, { t0: -0.4, dur: 0.6, blur: 8 });
mid.ink(-0.9, 0.05, b => { b.curve([[-200, GY + 2], [300, GY - 2], [700, GY + 2], [1300, GY - 2]], { w: 6 }); b.loop(NBX.eio ? [[60, GY + 92], [130, GY + 46], [300, GY + 34], [460, GY + 50], [510, GY + 96], [440, GY + 140], [270, GY + 150], [110, GY + 134]] : [], { w: 5 });
  for (const [x, y] of [[70, GY + 60], [500, GY + 70], [520, GY + 120]]) for (const d of [-10, 0, 10]) b.curve([[x, y], [x + d * 0.5, y - 20], [x + d, y - 38]], { w: 3, col: '#44612f' }); }, { pen: false });
// mango tree
const BL = [[TX - 130, 900, 150], [TX + 20, 820, 170], [TX + 150, 920, 140], [TX - 30, 960, 150], [TX - 190, 1000, 100], [TX + 90, 1010, 110]];
mid.ink(-2.2, 0.1, b => {
  const tr = [[TX - 40, GY], [TX - 30, GY - 120], [TX - 44, GY - 230], [TX + 30, GY - 230], [TX + 34, GY - 110], [TX + 50, GY]]; b.fill(tr, { col: '#7a5a36', L: 40 }); b.curve(tr.slice(0, 3), { w: 7 }); b.curve(tr.slice(3), { w: 7 });
  b.curve([[TX - 10, GY - 30], [TX - 4, GY - 120], [TX - 12, GY - 200]], { w: 2.6, prof: 'flat' }); b.curve([[TX - 36, GY - 200], [TX - 110, GY - 260], [TX - 150, GY - 300]], { w: 9, prof: 'tip' }); b.curve([[TX + 26, GY - 210], [TX + 100, GY - 270], [TX + 130, GY - 320]], { w: 9, prof: 'tip' });
  for (const [x, y, r] of BL) b.disc(x, y, r, { col: SG, a: 0.9, L: 50 }, r * 0.82);
  for (const [x, y, r] of BL) { b.arc(x, y, r, 3.3, 5.9, { w: 6 }, r * 0.82); b.arc(x - r * 0.2, y + r * 0.1, r * 0.5, 3.6, 5.2, { w: 2.6, prof: 'flat', col: 'gray' }, r * 0.4); }
  b.curve([[TX - 290, 1010], [TX - 250, 1090], [TX - 150, 1100], [TX - 60, 1108], [TX + 60, 1110], [TX + 170, 1090], [TX + 290, 1000]], { w: 6 }); }, { pivot: [TX, GY], sway: 0.006, hz: 0.25 });
const MG = [[TX - 170, 1128], [TX - 70, 1150], [TX + 40, 1140], [TX + 150, 1122], [TX - 120, 1060], [TX + 100, 1050]];
// bicycle leaning on the trunk
mid.ink(-1.2, 0.2, b => { b.push(520, GY, 1, -0.05); const o = { w: 6 };
  b.circle(-100, -72, 70, { w: 7 }); b.circle(100, -72, 70, { w: 7 }); b.poly([[-100, -72], [-30, -160], [70, -160], [10, -72], [-100, -72]], o); b.poly([[10, -72], [-30, -160]], o); b.poly([[70, -160], [100, -72]], o); b.poly([[70, -160], [62, -196], [96, -206]], o); b.poly([[-30, -160], [-38, -184]], o); b.fill([[-62, -196], [-10, -192], [-14, -180], [-60, -182]], { L: 6 }); b.disc(10, -72, 12, { L: 4 }); b.line(10, -72, 26, -44, { w: 5 }); b.pop(); });
mid.live((g, t) => {
  // sun: dotted arc, the sun barely creeps
  const sx = 205, sy = 770, cre = 0.12 + 0.05 * (t / D); g.save(); g.strokeStyle = 'rgba(40,36,32,0.4)'; g.lineWidth = 4; g.setLineDash([3, 16]); g.lineCap = 'round'; g.beginPath(); g.arc(430, 1200, 480, Math.PI * 1.03, Math.PI * 1.62); g.stroke(); g.restore();
  const a = Math.PI * (1.12 + cre), px = 430 + Math.cos(a) * 480, py = 1200 + Math.sin(a) * 480; g.fillStyle = '#e3a13a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(px, py, 50 + 2 * Math.sin(t * 2), 0, 6.3); g.fill(); g.stroke(); g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const r = i / 10 * 6.283 + t * 0.25; g.beginPath(); g.moveTo(px + Math.cos(r) * 66, py + Math.sin(r) * 66); g.lineTo(px + Math.cos(r) * (84 + 6 * Math.sin(t * 3 + i)), py + Math.sin(r) * (84 + 6 * Math.sin(t * 3 + i))); g.stroke(); }
  // mangoes
  MG.forEach(([x, y], i) => { const sw = Math.sin(t * 1.4 + i) * 0.12, drop = i === 2 ? cl((t - B2 - 0.1) / 0.5) : 0, yy = y + drop * drop * (GY - 20 - y); g.save(); g.translate(x, i === 2 && drop > 0 ? yy : y - 34); g.rotate(drop > 0 ? drop * 2 : sw); if (!(i === 2 && drop > 0)) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 16); g.stroke(); g.translate(0, 34); }
    g.fillStyle = i % 2 ? '#e0a53c' : '#d98f3a'; g.strokeStyle = INK; g.lineWidth = 4.5; g.beginPath(); g.ellipse(0, 0, 19, 25, 0.3, 0, 6.3); g.fill(); g.stroke(); g.restore(); });
  NBX.ring(g, TX + 40, 1140, 44, 48, cl((t - B2 + 0.25) / 0.3) * (t < B2 + 0.12 ? 1 : 0), { w: 7 });
  // pond
  const pk = cl((t - B2 - (B3 - B2) * 0.22) / 0.3); NBX.ripples(g, 280, GY + 92, 150, t, { a: 0.35 + 0.65 * pk, col: '#fbf7ee', w: 4 }); NBX.ripples(g, 360, GY + 104, 90, t + 0.4, { a: pk, col: '#fbf7ee', w: 3 });
  NBX.burst(g, 280, GY + 80, 80, cl((t - B2 - (B3 - B2) * 0.22) / 0.4), { n: 7, col: '#6f95ad', rot: -1.57 });
  // bicycle: spokes spin
  const bk = cl((t - B2 - (B3 - B2) * 0.48) / 0.3); g.save(); g.translate(520, GY); g.rotate(-0.05); g.strokeStyle = INK; g.lineWidth = 2; for (const wx of [-100, 100]) for (let i = 0; i < 8; i++) { const r = i / 8 * 6.283 + (wx > 0 ? bk * (t - B2) * 7 : 0); g.beginPath(); g.moveTo(wx, -72); g.lineTo(wx + Math.cos(r) * 66, -72 + Math.sin(r) * 66); g.stroke(); } g.restore();
  NBX.soundWaves(g, 600, GY - 205, t, { a: bk * (1 - cl((t - B3) / 0.5)), r: 70, ang: -0.8 });
  // two kites (new friends)
  const kk = eio(cl((t - B2 - (B3 - B2) * 0.72) / 0.9)); if (kk > 0) [[330, 930, '#b5281f', 0], [205, 1040, '#6f95ad', 1.3]].forEach(([x, y, col, ph]) => { const kx = x + 16 * Math.sin(t * 1.1 + ph), ky = y + (1 - kk) * 330 + 12 * Math.sin(t * 1.7 + ph); g.save(); g.globalAlpha = cl(kk * 3);
    g.strokeStyle = INK; g.lineWidth = 2.4; g.beginPath(); g.moveTo(kx, ky + 40); g.quadraticCurveTo(kx + 60, ky + 200, 420 + ph * 20, GY + 10); g.stroke();
    g.translate(kx, ky); g.rotate(0.25 * Math.sin(t * 1.3 + ph) - 0.2); g.fillStyle = col; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, -52); g.lineTo(38, 0); g.lineTo(0, 46); g.lineTo(-38, 0); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, -52); g.lineTo(0, 46); g.moveTo(-38, 0); g.lineTo(38, 0); g.stroke();
    g.lineWidth = 3.5; g.beginPath(); g.moveTo(0, 46); for (let i = 1; i <= 6; i++) g.lineTo(8 * Math.sin(i * 1.6 + t * 4), 46 + i * 12); g.stroke(); g.restore(); });
  NBX.birds(g, t, { n: 3, y: 700, a: 0.6, speed: 22 });
});
near.ink(-0.4, 0.3, b => { for (let i = 0; i < 7; i++) { const x = 760 + i * 46, y = 1440 + (i % 2) * 8; for (const d of [-12, 0, 12]) b.curve([[x, y], [x + d * 0.5, y - 26], [x + d, y - 50]], { w: 4, col: '#44612f' }); } }, { pen: false, sway: 0.02, pivot: [900, 1440] });
mid.live((g, t) => {
  NBX.tag(g, 'പത്ത് വയസ്സ്', 330, 1010, cl((t - 0.2) / 0.25) * (1 - cl((t - B1 + 0.1) / 0.25)), { size: 54 });
  NBX.tag(g, 'രണ്ട് മാസം അവധി', 345, 1010, cl((t - B1 - 0.05) / 0.25) * (1 - cl((t - B2 - (B3 - B2) * 0.6) / 0.3)), { size: 48 });
  NBX.tag(g, 'ദിവസം തീരുന്നേ ഇല്ല', 650, 1372, cl((t - B3 - 0.15) / 0.25), { size: 42, rot: -0.02, col: '#b5281f' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };

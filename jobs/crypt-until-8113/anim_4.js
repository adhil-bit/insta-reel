// Cut-away of the sealed room: oxygen (blue rings) is drawn out through a vent while nitrogen (ochre dots) swirls in from a cylinder; the steel door in the side wall is welded; grass grows on the roof as the years roll.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.444, T2 = D * 0.733, G0 = D * 0.07, GD = D * 0.25;
const IX = 190, IY = 980, IW = 530, IH = 300, VX = 300, NXI = 610, RT = IY - 34;               // room interior, vent x, inlet x, roof top
const S = NBX.scene({ seed: 415 });
S.cam([[0, 530, 1010, 1.0], [T1, 548, 1016, 1.03], [T2, 542, 1010, 1.02], [D, 540, 1004, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.ridge(940, 60, 'rgba(70,100,80,0.2)', { seed: 21, t0: -1, dur: 0.5 });
mid.wash({ r: [-300, RT + 4, 1700, 560] }, '#b08a52', 0.3, { t0: -1, dur: 0.5, blur: 18 });
mid.ink(-2.4, -1.4, b => {
  b.box(IX - 34, RT, IW + 68, IH + 68, { col: '#cfc4ae', L: 80 }); b.box(IX, IY, IW, IH, { col: '#f4eee0', L: 80 });
  b.rect(IX - 34, RT, IW + 68, IH + 68, { w: 7 }); b.rect(IX, IY, IW, IH, { w: 6 });
  b.hatch(IX - 26, IY, 14, IH, 9, { dx: 8, dy: 8, col: 'gray' }); b.hatch(IX, IY + IH + 8, IW, 16, 12, { dx: 12, dy: 6, col: 'gray' }); b.hatch(IX, RT + 6, IW, 16, 12, { dx: 12, dy: 6, col: 'gray' });
  NBX.ground(b, -200, IX - 40, RT, { tufts: 2, stones: 1 }); NBX.ground(b, 960, 1300, RT + 2, { tufts: 2, stones: 0 });
  b.hatch(-100, 1040, 250, 380, 12, { dx: 16, dy: 5, col: 'gray' });
  // inside: quiet shelves and boxes
  for (const [x, w] of [[228, 124], [376, 140]]) { b.rect(x, IY + 96, w, 204, { w: 4, col: 'gray' }); for (const y of [IY + 164, IY + 232]) b.line(x, y, x + w, y, { w: 3.5, col: 'gray' }); for (let r = 0; r < 3; r++) { let xx = x + 8; const yb = IY + 160 + r * 68; for (let k = 0; k < 5 && xx < x + w - 20; k++) { const ww = 12 + b.R() * 12, hh = 28 + b.R() * 26; b.box(xx, yb - hh, ww, hh, { col: ['rgba(160,73,44,0.5)', 'rgba(95,114,134,0.5)', 'rgba(201,150,63,0.55)'][(k + r) % 3], L: 6 }); xx += ww + 5; } } }
  b.box(560, IY + 236, 70, 64, { col: 'rgba(176,123,69,0.6)', L: 8 }); b.rect(560, IY + 236, 70, 64, { w: 3.5, col: 'gray' });
  // the vent pipe (left) and the inlet pipe (right) through the roof
  for (const x of [VX, NXI]) { b.box(x - 17, RT - 96, 34, 136, { col: '#93a0ab', L: 20 }); b.poly([[x - 17, IY + 6], [x - 17, RT - 96]], { w: 5 }); b.poly([[x + 17, IY + 6], [x + 17, RT - 96]], { w: 5 }); b.box(x - 24, RT - 20, 48, 12, { L: 8 }); }
  b.fill([[VX - 26, RT - 96], [VX + 26, RT - 96], [VX + 40, RT - 118], [VX - 40, RT - 118]], { col: '#93a0ab', L: 10 }); b.poly([[VX - 26, RT - 96], [VX + 26, RT - 96], [VX + 40, RT - 118], [VX - 40, RT - 118], [VX - 26, RT - 96]], { w: 5 });
  // the gas cylinder outside, with a gauge and a hose to the inlet
  b.push(872, IY + IH + 30); const cy = [[-46, 0], [-46, -250], [-30, -292], [30, -292], [46, -250], [46, 0]]; b.fill(cy, { col: '#c9963f', L: 40 }); b.fill([[14, -288], [30, -292], [46, -250], [46, 0], [20, 0]], { col: '#a87a2c', L: 20 }); b.poly([...cy, cy[0]], { w: 7 }); b.box(-14, -318, 28, 28, { L: 10 }); b.line(-44, -200, 44, -200, { w: 3, prof: 'flat' }); b.line(-44, -60, 44, -60, { w: 3, prof: 'flat' });
  b.disc(-4, -356, 30, { col: '#f4eee0', L: 10 }); b.circle(-4, -356, 30, { w: 5 }); for (let i = 0; i < 5; i++) { const a = PI * (1.1 + i * 0.2); b.line(-4 + Math.cos(a) * 20, -356 + Math.sin(a) * 20, -4 + Math.cos(a) * 26, -356 + Math.sin(a) * 26, { w: 2.4, prof: 'flat', amp: .2 }); } b.pop();
  b.curve([[868, IY + IH - 290], [850, 800], [720, 780], [NXI, 820], [NXI, RT - 96]], { w: 9 }); b.line(812, IY + IH + 32, 940, IY + IH + 32, { w: 6 });
}, { pen: false });
// the steel door in the right-hand wall
mid.ink(-2, -1, b => { b.box(IX + IW - 2, IY + 62, 40, 238, { col: '#3f4852', L: 20 }); b.box(IX + IW + 6, IY + 70, 46, 230, { col: '#93a0ab', L: 20 }); b.rect(IX + IW + 6, IY + 70, 46, 230, { w: 6 }); for (const y of [IY + 100, IY + 185, IY + 270]) { b.disc(IX + IW + 29, y, 6, { L: 4 }); } b.box(IX + IW + 50, IY + 110, 16, 34, { L: 6 }); b.box(IX + IW + 50, IY + 230, 16, 34, { L: 6 }); }, { pen: false });
const fr = x => x - Math.floor(x), NP = 26;
const rest = i => [IX + 50 + fr(Math.sin(i * 12.9898 + 1) * 43758.5) * (IW - 100), IY + 46 + fr(Math.sin(i * 78.233 + 2) * 12543.1) * (IH - 92)];
mid.live((g, t) => {
  g.save(); g.lineCap = 'round';
  for (let i = 0; i < NP; i++) { const [rx, ry] = rest(i), st = G0 + (i / NP) * GD, u = cl((t - st) / 1.3), jx = Math.sin(t * 1.3 + i * 2.1) * 9, jy = Math.cos(t * 1.1 + i * 1.3) * 8;
    if (u < 1) { let x, y, a = 1;                                                               // oxygen leaves by the vent
      if (u <= 0) { x = rx + jx; y = ry + jy; } else if (u < 0.6) { const k = NBX.eio(u / 0.6), sw = (1 - k) * 60; x = rx + (VX - rx) * k + Math.cos(u * 14 + i) * sw; y = ry + (IY + 16 - ry) * k + Math.sin(u * 14 + i) * sw * 0.6; }
      else { const k = (u - 0.6) / 0.4; x = VX + Math.sin(k * 9 + i) * 6 - 90 * k * k * (k > 0.6 ? 1 : 0.4); y = IY + 16 - 230 * k; a = 1 - k * k; }
      g.globalAlpha = a; g.strokeStyle = '#3d6b8c'; g.lineWidth = 4.5; g.beginPath(); g.arc(x - 8, y, 10, 0, 6.283); g.stroke(); g.beginPath(); g.arc(x + 8, y, 10, 0, 6.283); g.stroke(); }
    const v = cl((t - st - 0.5) / 1.5); if (v > 0) { const k = NBX.eout(v), sw = (1 - k) * 80, x = NXI + (rx - NXI) * k + Math.cos(v * 12 + i * 2) * sw, y = IY - 60 + (ry - IY + 60) * k + Math.sin(v * 12 + i * 2) * sw * 0.5 + (v >= 1 ? jy : 0);   // nitrogen swirls in
      g.globalAlpha = Math.min(1, v * 8); g.fillStyle = '#c9963f'; g.strokeStyle = '#2c2622'; g.lineWidth = 2.5; for (const d of [-8, 8]) { g.beginPath(); g.arc(Math.max(IX + 14, Math.min(IX + IW - 14, x + (v >= 1 ? jx : 0))) + d, Math.max(y, v < 0.2 ? RT - 90 : IY + 14), 9.5, 0, 6.283); g.fill(); g.stroke(); } } }
  g.globalAlpha = 1;
  const na = -2.4 + 1.6 * cl((t - G0) / (GD + 1.6)); g.strokeStyle = '#b5281f'; g.lineWidth = 5; g.beginPath(); g.moveTo(868, IY + IH + 30 - 356); g.lineTo(868 + Math.cos(na) * 22, IY + IH + 30 - 356 + Math.sin(na) * 22); g.stroke();    // gauge needle falls
  // welding the door shut
  const wu = cl((t - T1 - 0.15) / 1.5), wa = cl((t - T1 - 0.05) / 0.15) * (1 - cl((t - T1 - 1.65) / 0.3)), wx = IX + IW + 54, wy = IY + 70 + 230 * wu;
  if (t > T1) { for (let k = 0; k <= Math.floor(wu * 20); k++) { const heat = Math.exp(-(wu * 20 - k) / 4) * (wa > 0 ? 1 : 0); g.fillStyle = `rgb(${Math.round(52 + 200 * heat)},${Math.round(46 + 130 * heat)},${Math.round(42 + 20 * heat)})`; g.beginPath(); g.ellipse(wx, IY + 70 + k * 11.5, 7, 8, 0, 0, 6.283); g.fill(); } }
  if (wa > 0) { g.save(); g.globalAlpha = wa; g.translate(wx, wy); g.rotate(-0.5); g.strokeStyle = '#1b1b1b'; g.lineWidth = 18; g.beginPath(); g.moveTo(58, 0); g.lineTo(180, 0); g.stroke(); g.strokeStyle = '#c9963f'; g.lineWidth = 10; g.beginPath(); g.moveTo(20, 0); g.lineTo(60, 0); g.stroke(); g.restore();
    NB.glow(g, wx, wy, 130 * (0.8 + 0.2 * Math.sin(t * 43)), 'rgba(255,214,120,0.95)', 0.9 * wa); NB.glow(g, wx, wy, 40, 'rgba(255,255,255,1)', wa);
    for (let i = 0; i < 30; i++) { const q = t * 2 + i * 0.137, k = Math.floor(q), ph = q - k, a = fr(Math.sin(i * 12.9898 + k * 78.233) * 43758.5), sp = 160 + 280 * fr(a * 57.3), an = -1.2 + a * 2.4, x = wx + Math.cos(an) * sp * ph, y = wy + Math.sin(an) * sp * ph + 380 * ph * ph, x2 = wx + Math.cos(an) * sp * (ph - 0.06), y2 = wy + Math.sin(an) * sp * (ph - 0.06) + 380 * (ph - 0.06) * (ph - 0.06);
      g.globalAlpha = wa * (1 - ph) * (1 - ph); g.strokeStyle = i % 3 ? '#f4a62c' : '#fff3c4'; g.lineWidth = i % 3 ? 5 : 3.5; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x, y); g.stroke(); } g.globalAlpha = 1; }
  // years pass: grass climbs over the roof, dust motes settle
  const ga = cl((t - T2) / 1.6); if (ga > 0) { g.strokeStyle = '#5c7a45'; g.lineWidth = 4; for (let i = 0; i < 46; i++) { const x = IX - 20 + i * 13.4 + Math.sin(i * 7) * 5, h = (14 + (i * 37 % 30)) * cl(ga * 1.6 - (i % 7) * 0.08), le = Math.sin(t * 1.6 + i) * 4 + (i % 3 - 1) * 6; if (Math.abs(x - VX) < 30 || Math.abs(x - NXI) < 30 || h <= 0) continue; g.beginPath(); g.moveTo(x, RT); g.quadraticCurveTo(x + le * 0.4, RT - h * 0.6, x + le, RT - h); g.stroke(); } }
  g.restore();
  NBX.tag(g, 'ഓക്സിജൻ', 270, 720, cl((t - G0 - 0.2) / 0.3) * (1 - cl((t - T1 + 0.2) / 0.3)), { to: [VX - 6, RT - 130], size: 48, col: '#2a5578' });
  NBX.tag(g, 'നൈട്രജൻ', 690, 700, cl((t - G0 - 0.9) / 0.3) * (1 - cl((t - T2 + 0.2) / 0.3)), { to: [770, 790], size: 48 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '6000 വർഷം', 540, 760, cl((t - T2) / 1.1), { size: 104, col: 'accent', font: 'Baloo, Noto' });
  NBX.ticks(g, 4, 6, t);
}); };

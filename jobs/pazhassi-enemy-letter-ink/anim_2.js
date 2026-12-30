// A village street, close: three lit doors shut one after another and a bar drops across each; then a slip of the officer's own paper slides in and the quill writes it down.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.306, T2 = D * 0.735, BY = 1250, DX = [200, 510, 820], DW = 170, DH = 320, CT = [0.3, 0.9, 1.5];
const S = NBX.scene({ seed: 303, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 600, 1060, 1.1], [T1, 540, 1050, 1.03], [D, 530, 1060, 1.0]]); CT.forEach(ct => S.shake(ct + 0.42, 9, 0.3));
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [-300, 860, 1700, 420] }, '#d9c7a0', 0.42, { t0: -1, dur: 0.5, blur: 22 });
far.wash({ r: [-300, 640, 1700, 220] }, '#5f7a8a', 0.18, { t0: -1, dur: 0.5, blur: 30 });
mid.ink(-2, -0.2, b => {
  // long tiled eave across the street
  b.fill([[-200, 800], [1300, 800], [1300, 870], [-200, 870]], { col: '#7a4a32', L: 40 }); b.line(-200, 870, 1300, 870, { w: 8 }); b.line(-200, 800, 1300, 800, { w: 6 });
  for (let x = -180; x < 1300; x += 44) b.arc(x, 870, 22, PI, 2 * PI, { w: 3, prof: 'flat', amp: .5 }, 40);
  for (const x of [45, 355, 665, 975]) { b.line(x, 872, x, BY, { w: 9, prof: 'flat' }); b.line(x - 16, 884, x + 16, 884, { w: 5, prof: 'flat' }); }
  for (const x of DX) { b.poly([[x - DW / 2 - 18, BY], [x - DW / 2 - 18, BY - DH - 22], [x + DW / 2 + 18, BY - DH - 22], [x + DW / 2 + 18, BY]], { w: 8 }); b.line(x - DW / 2 - 34, BY - DH - 22, x + DW / 2 + 34, BY - DH - 22, { w: 9, prof: 'flat' }); }
  b.line(-200, BY, 1300, BY, { w: 7 }); b.line(-200, BY + 26, 1300, BY + 26, { w: 3, col: 'gray', prof: 'flat' });
  for (let i = 0; i < 12; i++) b.line(-100 + b.R() * 1280, BY + 8 + b.R() * 10, -60 + b.R() * 1280, BY + 10 + b.R() * 10, { w: 2, col: 'gray', prof: 'flat' });
}, { pen: false });
const closeAt = (t, i) => { const u = cl((t - CT[i]) / 0.42); return u * u; };
mid.live((g, t) => { DX.forEach((x, i) => { const cz = closeAt(t, i), x0 = x - DW / 2, lw = DW * (0.22 + 0.78 * cz);
  g.fillStyle = `rgba(240,180,80,${0.85 * (1 - cz)})`; g.fillRect(x0, BY - DH, DW, DH); g.fillStyle = `rgba(27,27,27,${0.9 * cz})`; g.fillRect(x0, BY - DH, DW, DH);
  if (cz < 1) { g.fillStyle = `rgba(240,180,80,${0.22 * (1 - cz)})`; g.beginPath(); g.moveTo(x0 + lw, BY); g.lineTo(x0 + DW, BY); g.lineTo(x0 + DW + 90, BY + 150); g.lineTo(x0 + lw - 40, BY + 150); g.closePath(); g.fill(); }
  const sk = DH * 0.07 * (1 - cz); g.fillStyle = '#5b4630'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x0, BY - DH); g.lineTo(x0 + lw, BY - DH + sk); g.lineTo(x0 + lw, BY - sk * 0.4); g.lineTo(x0, BY); g.closePath(); g.fill(); g.stroke();
  g.lineWidth = 3; for (const v of [0.33, 0.66]) { g.beginPath(); g.moveTo(x0 + lw * v, BY - DH + sk * v + 12); g.lineTo(x0 + lw * v, BY - sk * 0.4 * v - 12); g.stroke(); } g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(x0 + lw * 0.86, BY - DH * 0.48, 8, 0, 6.3); g.fill();
  const du = cl((t - CT[i] - 0.42) / 0.5); if (du > 0 && du < 1) { g.fillStyle = `rgba(120,100,84,${0.3 * (1 - du)})`; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(x + sx * (DW / 2 + 20 + du * 40), BY - 8, 26 + du * 30, 12 + du * 10, 0, 0, 6.3); g.fill(); } }
  // the bar
  const bu = NBX.eout(cl((t - T1 - 0.15 - i * 0.55) / 0.3)); if (bu > 0) { g.save(); g.globalAlpha = cl(bu * 3); g.translate(x, BY - DH * 0.52 - 80 * (1 - bu)); g.rotate(-0.25 * (1 - bu)); g.fillStyle = '#3a2c20'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.fillRect(-DW / 2 - 28, -15, DW + 56, 30); g.strokeRect(-DW / 2 - 28, -15, DW + 56, 30); g.fillStyle = '#8c8c90'; for (const sx of [-1, 1]) { g.fillRect(sx * (DW / 2 + 6) - 10, -22, 20, 44); g.strokeRect(sx * (DW / 2 + 6) - 10, -22, 20, 44); } g.restore(); } });
});
// the slip of paper and the quill
const SL = t => 1 - NBX.eout(cl((t - T2 + 0.35) / 0.45)), WT0 = T2 + 0.15, WT1 = D - 0.5;
const slipM = { t1: 0, pivot: [275, 1370], fn: t => ({ dy: 320 * SL(t), a: cl((t - T2 + 0.4) / 0.1) }) };
mid.ink(-1, -0.5, b => { b.push(275, 1372, 1, -0.03); const sh = [[-195, -66], [191, -70], [195, 62], [-191, 68]]; b.fill(sh.map(p => [p[0] + 8, p[1] + 10]), { col: 'rgba(40,50,60,0.22)' }); b.fill(sh, { col: '#f6efdc', L: 40 }); b.poly([...sh, sh[0]], { w: 5.5 }); b.pop(); }, { ...slipM, pen: false, ghost: 0 });
mid.ink(WT0, WT1, b => { b.push(275, 1372, 1, -0.03); b.scribble(-168, -24, 336, { h: 6, w: 3.2 }); b.scribble(-168, 26, 240, { h: 6, w: 3.2 }); b.pop(); }, { ghost: 0, pen: false });
const quill = (g, x, y, rot, s) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  g.fillStyle = '#f7f2e4'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(0, -84); g.bezierCurveTo(-58, -130, -52, -250, -6, -330); g.bezierCurveTo(8, -336, 14, -330, 12, -318); g.bezierCurveTo(54, -240, 44, -140, 0, -84); g.closePath(); g.fill(); g.stroke();
  g.lineWidth = 2.2; for (let i = 0; i < 9; i++) { const yy = -110 - i * 24; g.beginPath(); g.moveTo(1, yy); g.lineTo(-34 + i * 2.4, yy - 26); g.moveTo(1, yy); g.lineTo(30 - i * 1.8, yy - 24); g.stroke(); }
  g.lineWidth = 5; g.beginPath(); g.moveTo(0, -4); g.lineTo(2, -322); g.stroke(); g.fillStyle = '#1b1b1b'; g.beginPath(); g.moveTo(0, 2); g.lineTo(-7, -30); g.lineTo(7, -30); g.closePath(); g.fill(); g.restore(); };
mid.live((g, t) => { for (let i = 0; i < 7; i++) { const u = ((t * 0.22 + i / 7) % 1), x = -80 + 1250 * u, y = BY + 40 + (i * 37 % 60) - 50 * Math.abs(Math.sin(u * 9 + i)); g.fillStyle = i % 2 ? '#8a6a3a' : '#6f8f5a'; g.globalAlpha = 0.8 * Math.sin(PI * u); g.beginPath(); g.ellipse(x, y, 12, 5, t * 3 + i, 0, 6.3); g.fill(); } g.globalAlpha = 1;
  if (t < T2 - 0.3) return; const p = cl((t - WT0) / (WT1 - WT0)), f = p < .5 ? p * (.6 + .8 * p) : 1 - (1 - p) * (.6 + .8 * (1 - p)), tot = 576, d = f * tot, l2 = d > 336, x = l2 ? 107 + (d - 336) : 107 + d, y = (l2 ? 1398 : 1348) - (x - 275) * 0.03;
  quill(g, x, y + 320 * SL(t) + 3 * Math.sin(t * 30), 0.6 + 0.08 * Math.sin(t * 22), 0.8); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ആരും വഴി പറഞ്ഞില്ല', 540, 690, cl((t - 0.5) / 0.3), { size: 52 });
  NBX.tag(g, 'ബേബർ തന്നെ എഴുതി', 690, 1385, cl((t - T2 - 0.5) / 0.3), { size: 36, rot: 0.02 });
  NBX.ticks(g, 2, 6, t);
}); };

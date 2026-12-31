// HOOK · Four wooden trays nested one inside another, seen from above. Two are open and labelled; two lids slide off in turn; the last, tiny one gets the red ring.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const B1 = D * 0.221, B2 = D * 0.419, B3 = D * 0.669, SL = '#8ea3b3', OC = '#d6ad68', INK = '#1b1b1b';
const S = NBX.scene({ seed: 501 });
S.cam([[0, 540, 1000, 0.97], [B2, 540, 1004, 0.98], [B2 + 0.6, 540, 1012, 1.01, 'out'], [D, 540, 1014, 1.02]]);
S.shake(B2 + 0.12, 9, 0.4);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1050, 560, 470] }, '#9c8f78', 0.2, { t0: -1, dur: 0.5, blur: 40 });
const MX = x => 540 + (x - 540) * 0.95, MY = y => 1078 + (y - 1050) * 0.95;
const BX = [[110, 670, 970, 1430, SL], [200, 800, 880, 1375, OC], [300, 925, 780, 1325, SL], [410, 1045, 670, 1275, OC]].map(([a, b, c2, d, e]) => [MX(a), MY(b), MX(c2), MY(d), e]);
function tray(b, [x0, y0, x1, y1, col], last) { const wt = 15, bh = 34;
  b.fill([[x0 + 10, y0 + 14], [x1 + 12, y0 + 14], [x1 + 12, y1 + 16], [x0 + 10, y1 + 16]], { col: 'rgba(40,36,30,0.24)', L: 20 });
  b.box(x0, y0, x1 - x0, y1 - y0, { col: '#d9b988', L: 60 });
  b.box(x0 + wt, y0 + wt, x1 - x0 - 2 * wt, y1 - y0 - 2 * wt, { col: '#8f6c43', L: 40 });
  const f = [[x0 + wt + 12, y0 + wt + bh], [x1 - wt - 12, y0 + wt + bh], [x1 - wt - 5, y1 - wt - 4], [x0 + wt + 5, y1 - wt - 4]];
  b.fill(f, { col: '#f4ecd9', L: 40 }); b.fill(f, { col, a: 0.78, L: 60 });
  b.rect(x0, y0, x1 - x0, y1 - y0, { w: 7 }); b.rect(x0 + wt, y0 + wt, x1 - x0 - 2 * wt, y1 - y0 - 2 * wt, { w: 3.5, prof: 'flat' });
  b.poly([...f, f[0]], { w: 3, prof: 'flat' }); b.line(x0 + wt, y0 + wt, f[0][0], f[0][1], { w: 3, prof: 'flat' }); b.line(x1 - wt, y0 + wt, f[1][0], f[1][1], { w: 3, prof: 'flat' });
  for (let i = 0; i < 5; i++) { const u = (i + 0.5) / 5, xx = x0 + wt + 20 + (x1 - x0 - 2 * wt - 40) * u; b.line(xx, y0 + wt + 5, xx + 2, y0 + wt + bh - 5, { w: 1.8, prof: 'flat', col: 'gray' }); }
  for (const [cx, cy] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) { const sx = cx === x0 ? 1 : -1, sy = cy === y0 ? 1 : -1; b.line(cx + sx * wt, cy, cx + sx * wt, cy + sy * wt, { w: 2.2, prof: 'flat' }); }
  if (!last) b.hatch(x0 + 40, y1 - wt - 30, x1 - x0 - 120, 14, 7, { dx: 30, dy: 2, col: 'pale' }); }
BX.forEach((bx, i) => mid.ink(-2.6 + i * 0.5, -0.25 + i * 0.05, b => tray(b, bx, i === 3), { pen: i < 2 }));
function lid(g, [x0, y0, x1, y1], q, withQ) { const w = x1 - x0 + 16, h = y1 - y0 + 16; g.save(); g.translate((x0 + x1) / 2, (y0 + y1) / 2); g.lineJoin = 'round';
  g.fillStyle = 'rgba(40,36,30,0.25)'; g.fillRect(-w / 2 + 12, -h / 2 + 16, w, h); g.fillStyle = '#c9a26c'; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = INK; g.lineWidth = 7; g.strokeRect(-w / 2, -h / 2, w, h);
  g.lineWidth = 2.5; g.globalAlpha = 0.5; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-w / 2 + 6, -h / 2 + h * i / 4 + Math.sin(i * 3) * 3); g.lineTo(w / 2 - 6, -h / 2 + h * i / 4 - Math.sin(i * 2) * 3); g.stroke(); } g.globalAlpha = 1;
  g.fillStyle = '#7a5a36'; for (const sx of [-1, 1]) for (const sy of [-1, 1]) { g.beginPath(); g.arc(sx * (w / 2 - 20), sy * (h / 2 - 20), 6, 0, 6.3); g.fill(); }
  if (withQ) { g.fillStyle = '#b5281f'; g.font = `800 ${Math.min(h * 0.78, 230)}px Baloo, Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.scale(1 + 0.04 * Math.sin(q * 5), 1 + 0.04 * Math.sin(q * 5)); g.fillText('?', 0, 14); g.restore(); }
  else { g.fillStyle = '#7a5a36'; g.beginPath(); g.ellipse(0, 0, 30, 22, 0, 0, 6.3); g.fill(); g.lineWidth = 4; g.stroke(); }
  g.restore(); }
mid.live((g, t) => {
  const k4 = NBX.eio(cl((t - B2) / 0.55)), k3 = NBX.eio(cl((t - B1) / 0.6));
  if (k4 < 1) { g.save(); g.translate(-760 * k4, -80 * Math.sin(Math.PI * k4)); g.translate(540, MY(1160)); g.rotate(-0.5 * k4); g.scale(1 + 0.1 * Math.sin(Math.PI * k4), 1 + 0.1 * Math.sin(Math.PI * k4)); g.translate(-540, -MY(1160)); lid(g, BX[3], t, false); g.restore(); }
  if (k3 < 1) { g.save(); g.translate(900 * k3, -60 * Math.sin(Math.PI * k3)); g.translate(540, MY(1125)); g.rotate(0.012 * Math.sin(t * 2.2) + 0.45 * k3); g.translate(-540, -MY(1125)); lid(g, BX[2], t, true); g.restore(); }
  for (let i = 0; i < 12; i++) { const u = (t * 0.05 + i * 0.083) % 1, x = 140 + ((i * 197) % 800) + 30 * Math.sin(t * 0.6 + i), y = 1400 - u * 720; g.fillStyle = `rgba(60,50,40,${0.16 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 6.3); g.fill(); }
  NBX.pulse(g, 540, MY(1180), 200, t, { a: 0.8 * cl((t - B2 - 0.5) / 0.3), speed: 0.55, w: 7 });
  NBX.ring(g, 540, MY(1178), 112, 60, cl((t - B2 - 0.55) / 0.5), { w: 9 });
});
mid.live((g, t) => { const pop = t0 => cl((t - t0) / 0.22);
  NBX.tag(g, 'ബംഗ്ലാദേശ്', 540, MY(760), pop(-1), { size: 48, rot: -0.015 });
  NBX.tag(g, 'ഇന്ത്യ', 540, MY(888), pop(-1), { size: 48, rot: 0.02 });
  NBX.tag(g, 'ബംഗ്ലാദേശ്', 540, MY(1010), pop(B1 + 0.35), { size: 44, rot: -0.02 });
  NBX.tag(g, 'ഇന്ത്യ', 540, MY(1178), pop(B2 + 0.3), { size: 48, rot: 0.015, col: '#b5281f' });
  NBX.stamp(g, 'ശരിക്കും!', 700, MY(1318), t, B3 + 0.35, { size: 60, rot: -0.07 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 0, 6, t); }); };

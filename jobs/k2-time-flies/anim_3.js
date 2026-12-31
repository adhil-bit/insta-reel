// TRUTH · Two ribbons of the same length. Scissors cut the first into ten thick pieces, the second into forty thin ones; one piece of each turns red: 1/10 against 1/40.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.127, B2 = D * 0.53, B3 = D * 0.836, OC = '#d6ad68', SG = '#8fa07a', INK = '#1b1b1b', X0 = 190, LEN = 700, HT = 112, Y1 = 830, Y2 = 1175;
const S = NBX.scene({ seed: 604, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 520, 1000, 1.0], [B2, 540, 1010, 0.97], [D, 550, 1020, 0.99]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, Y1 + 40, 520, 150] }, OC, 0.2, { t0: -0.5, dur: 0.6, blur: 30 }); far.wash({ e: [540, Y2 + 40, 520, 150] }, SG, 0.22, { t0: -0.3, dur: 0.6, blur: 30 });
function scissors(g, x, y, open, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.lineJoin = 'round'; g.lineCap = 'round';
  for (const s of [-1, 1]) { g.save(); g.rotate(s * (0.16 + 0.34 * open)); g.fillStyle = '#c9c9c4'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-9, -30); g.lineTo(0, 150); g.lineTo(13, -30); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 11; g.strokeStyle = '#b5281f'; g.beginPath(); g.ellipse(s * -30, -92, 24, 36, s * 0.5, 0, 6.3); g.stroke(); g.lineWidth = 3; g.strokeStyle = INK; g.beginPath(); g.ellipse(s * -30, -92, 30, 42, s * 0.5, 0, 6.3); g.stroke(); g.restore(); }
  g.fillStyle = INK; g.beginPath(); g.arc(2, -20, 8, 0, 6.3); g.fill(); g.restore(); }
function ribbon(g, y, n, col, cutK, redI, lift, t) { const pw = LEN / n, gap = n === 10 ? 7 : 1.6, done = cutK * (n - 1);   // cuts 1..n-1 happen left to right
  for (let i = 0; i < n; i++) { const cutsLeft = Math.min(i, done), cutsRight = Math.min(i + 1, done), sp = (cl(cutsLeft - (i - 1)) > 0 ? 1 : 0);
    const off = (Math.min(i, Math.floor(done)) + cl(done - Math.floor(done)) * (i > Math.floor(done) ? 1 : 0) - done / 2) * gap, x = X0 + i * pw + off, red = i === redI ? cl(lift) : 0, yy = y - 46 * eio(red) + (cutsRight > i ? 0 : 0);
    g.fillStyle = 'rgba(30,30,30,0.2)'; g.fillRect(x + 6, yy + 9, pw, HT); g.fillStyle = red > 0.3 ? '#b5281f' : col; g.fillRect(x, yy, pw, HT);
    g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, yy + 16); g.lineTo(x + pw, yy + 16); g.moveTo(x, yy + HT - 16); g.lineTo(x + pw, yy + HT - 16); g.stroke();
    g.strokeStyle = INK; g.lineWidth = n === 10 ? 5 : 3; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + pw, yy); g.moveTo(x, yy + HT); g.lineTo(x + pw, yy + HT); if (i < done) { g.moveTo(x + pw, yy); g.lineTo(x + pw, yy + HT); } if (i > 0 && i - 1 < done) { g.moveTo(x, yy); g.lineTo(x, yy + HT); } g.stroke(); }
  // ends: swallow-tail
  g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; const xl = X0 - done / 2 * gap, xr = X0 + LEN + done / 2 * gap; g.fillStyle = col;
  g.beginPath(); g.moveTo(xl, y); g.lineTo(xl - 46, y); g.lineTo(xl - 22, y + HT / 2); g.lineTo(xl - 46, y + HT); g.lineTo(xl, y + HT); g.fill(); g.stroke(); g.beginPath(); g.moveTo(xr, y); g.lineTo(xr + 46, y); g.lineTo(xr + 22, y + HT / 2); g.lineTo(xr + 46, y + HT); g.lineTo(xr, y + HT); g.fill(); g.stroke();
  if (cutK > 0 && cutK < 1) { const cx = X0 + (Math.floor(done) + 1) * pw + (Math.floor(done) - done / 2) * gap, ph = done - Math.floor(done); scissors(g, cx, y - 130 + 70 * Math.sin(Math.PI * ph), 1 - Math.sin(Math.PI * ph), 1); } }
const span1 = Math.max(1.2, (B2 - B1) * 0.6), span2 = Math.max(1.0, (B3 - B2) * 0.62);
mid.live((g, t) => {
  const k1 = cl((t - B1 - 0.1) / span1), k2 = cl((t - B2 - 0.1) / span2), in1 = eio(cl((t + 0.2) / 0.6)), in2 = eio(cl((t - 0.1) / 0.6));
  g.save(); g.beginPath(); g.rect(-100, 0, 100 + (X0 + LEN + 140) * in1, 1010); g.clip(); ribbon(g, Y1, 10, OC, k1, 4, (t - B1 - 0.1 - span1) / 0.4, t); g.restore();
  g.save(); g.beginPath(); g.rect(-100, 1010, 100 + (X0 + LEN + 140) * in2, 900); g.clip(); ribbon(g, Y2, 40, SG, k2, 14, (t - B2 - 0.1 - span2) / 0.4, t); g.restore();
  const f1 = cl((t - B1 - 0.1 - span1 - 0.1) / 0.3), f2 = cl((t - B2 - 0.1 - span2 - 0.1) / 0.3);
  NBX.write(g, '1/10', 790, Y1 - 70, f1, { size: 104, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.write(g, '1/40', 790, Y2 - 70, f2, { size: 104, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.ring(g, X0 + 14.5 * LEN / 40 - 4, Y2 + 10, 40, 104, cl((t - B2 - span2 - 0.5) / 0.4), { w: 7 });
  NBX.tag(g, 'പത്ത് വയസ്സിൽ', 360, Y1 - 112, cl((t - B1) / 0.25), { size: 50, rot: -0.02 });
  NBX.tag(g, 'നാൽപ്പതിൽ', 330, Y2 - 112, cl((t - B2) / 0.25), { size: 50, rot: 0.02 });
  NBX.tag(g, 'ഒരു പഴയ ആശയം', 400, 1368, cl((t - B3) / 0.25), { size: 44, rot: -0.015 });
  NBX.write(g, 'Paul Janet · 1877', 790, 1380, cl((t - B3 - 0.3) / 0.5), { size: 34, col: 'gray' });
  for (let i = 0; i < 8; i++) { const u = (t * 0.07 + i * 0.125) % 1; g.fillStyle = `rgba(60,50,40,${0.14 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(140 + ((i * 233) % 800) + 20 * Math.sin(t + i), 1400 - u * 700, 3, 0, 6.3); g.fill(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };

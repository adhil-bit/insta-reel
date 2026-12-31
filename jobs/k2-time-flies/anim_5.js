// QUESTION · A new diary lies open at its blank first page. A fountain pen writes "1." and stops over the empty line; a red question mark; a comment bubble.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.716, INK = '#1b1b1b', TQ = D * 0.42;
const S = NBX.scene({ seed: 606, wipeIn: true });
S.cam([[0, 590, 1000, 1.05], [B1, 548, 1020, 1.0], [D, 540, 1024, 0.98]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [-300, 640, 1700, 840] }, '#9a7a52', 0.18, { t0: -1, dur: 0.5, blur: 30 }); far.wash({ e: [700, 1000, 330, 330] }, '#d6ad68', 0.22, { t0: -1, dur: 0.5, blur: 40 });
const BKx = 540, BKy = 1040;
mid.ink(-2.2, 0.15, b => { b.push(BKx, BKy, 0.86, -0.04);
  const cov = [[-410, -330], [410, -330], [418, 330], [-418, 330]]; b.fill(cov.map(p => [p[0] + 14, p[1] + 18]), { col: 'rgba(30,30,30,0.25)', L: 30 }); b.fill(cov, { col: '#7d2f27', L: 80 }); b.poly([...cov, cov[0]], { w: 8 });
  const lp = [[-392, -312], [-10, -306], [-6, 306], [-396, 312]], rp = [[10, -306], [392, -312], [396, 312], [6, 306]];
  b.fill(lp, { col: '#efe6d2', L: 60 }); b.fill(rp, { col: '#fbf7ee', L: 60 }); b.poly([...lp, lp[0]], { w: 5 }); b.poly([...rp, rp[0]], { w: 5 });
  b.fill([[-6, -306], [10, -306], [8, 306], [-8, 306]], { col: 'rgba(40,36,30,0.25)', L: 10 });
  for (let i = 0; i < 4; i++) b.line(380 + i * 4, -306 + i * 3, 384 + i * 4, 310 + i * 3, { w: 2, prof: 'flat', col: 'gray' });
  for (let i = 0; i < 8; i++) b.line(48, -200 + i * 64, 356, -202 + i * 64, { w: 2.4, prof: 'flat', col: 'pale', amp: .5 });
  b.line(100, -290, 100, 290, { w: 2.4, prof: 'flat', col: 'accent', amp: .4 });
  // inside cover: a small pocket and corner
  b.rect(-340, 60, 250, 180, { w: 3, prof: 'flat', col: 'gray' }); b.poly([[-340, 60], [-215, 130], [-90, 60]], { w: 3, prof: 'flat', col: 'gray' }); b.pop(); });
// ribbon bookmark
mid.ink(-0.8, 0.2, b => { const r = [[BKx - 12, BKy - 262], [BKx - 60, BKy - 150], [BKx - 40, BKy - 40], [BKx - 90, BKy + 50]]; b.curve(r, { w: 16, col: 'accent', prof: 'flat' }); b.poly([[BKx - 102, BKy + 44], [BKx - 92, BKy + 74], [BKx - 80, BKy + 52]], { w: 6, col: 'accent' }); }, { pen: false, pivot: [BKx - 12, BKy - 262], sway: 0.012, hz: 0.4 });
function pen(g, x, y, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.lineJoin = 'round'; g.lineCap = 'round'; g.fillStyle = 'rgba(30,30,30,0.18)'; g.beginPath(); g.ellipse(30, 26, 26, 8, 0, 0, 6.3); g.fill();
  g.fillStyle = '#d9b25a'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(-13, -46); g.lineTo(13, -46); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, -6); g.lineTo(0, -36); g.stroke();
  g.fillStyle = '#23282e'; g.lineWidth = 5; g.beginPath(); g.moveTo(-16, -46); g.lineTo(-22, -330); g.quadraticCurveTo(0, -352, 22, -330); g.lineTo(16, -46); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#d9b25a'; g.fillRect(-20, -104, 40, 12); g.fillRect(-22, -250, 44, 10); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-8, -120); g.lineTo(-11, -240); g.stroke(); g.restore(); }
mid.live((g, t) => {
  const co = Math.cos(-0.04), si = Math.sin(-0.04), Pt = (x, y) => [BKx + 0.86 * (x * co - y * si), BKy + 0.86 * (x * si + y * co)];
  const w1 = cl((t - 0.35) / 0.7), [nx, ny] = Pt(60, -212);
  g.save(); g.translate(nx, ny); g.rotate(-0.04); g.beginPath(); g.rect(-6, -80, 96 * eio(w1), 110); g.clip(); g.fillStyle = INK; g.font = '800 70px Baloo, Inter'; g.textAlign = 'left'; g.fillText('1.', 0, 0); g.restore();
  // dotted line being waited on
  const [lx, ly] = Pt(130, -200), wait = cl((t - 1.1) / 0.4); g.save(); g.globalAlpha = wait * (0.5 + 0.5 * Math.sin(t * 5)); g.fillStyle = INK; g.fillRect(lx + 6, ly - 54, 5, 58); g.restore();
  const [qx, qy] = Pt(215, 60); NBX.write(g, '?', qx, qy, cl((t - TQ) / 0.3), { size: 250, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  // the pen: writes, then hovers and taps
  const px = w1 < 1 ? nx + 10 + 70 * w1 : lx + 70 + 10 * Math.sin(t * 2), py = w1 < 1 ? ny - 8 + 8 * Math.sin(w1 * 20) : ly - 14 - Math.abs(Math.sin(t * 3.2)) * 16; pen(g, px, py, 0.62 + 0.04 * Math.sin(t * 2.4));
  NBX.bubbles(g, [{ x: 250, y: 840, w: 220, h: 96, t0: B1, side: 'l', typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };

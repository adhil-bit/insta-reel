// The date on a tear-off calendar; two hands cross and swap two puzzle pieces; night falls and a brush repaints a door's address plate in the other colour.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.178, B2 = D * 0.576, SL = '#8ea3b3', OC = '#d6ad68', INK = '#1b1b1b', PAP = '#f4ecd9';
const S = NBX.scene({ seed: 505, wipeIn: true, wipeOut: true });
S.cam([[0, 500, 960, 1.04], [B1, 500, 960, 1.04], [B1 + 0.8, 540, 1020, 0.97], [D, 545, 1030, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [330, 800, 300, 190] }, OC, 0.2, { t0: -1, dur: 0.5, blur: 30 });
far.wash({ e: [540, 1190, 900, 300] }, '#3f4f66', 0.36, { t0: B2 - 0.2, dur: 1.2, blur: 60 });
mid.ink(-1.4, 0.05, b => { NBX.calendar(b, 290, 800, 0.74, { head: 'ഓഗസ്റ്റ്', headSize: 46, big: 1, bigSize: 190 }); b.fill([[196, 914], [392, 914], [388, 928], [200, 928]], { col: '#d9d2c2', L: 6 }); b.line(196, 928, 390, 928, { w: 3, prof: 'flat' }); }, { pivot: [290, 690], sway: 0.008, hz: 0.3 });
// puzzle piece outline (unit ~ 150 wide), knob on the right
function piece(g, x, y, col, rot, s = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const p = () => { g.beginPath(); g.moveTo(-70, -62); g.lineTo(70, -62); g.lineTo(70, -18); g.bezierCurveTo(112, -44, 124, 44, 70, 18); g.lineTo(70, 62); g.lineTo(18, 62); g.bezierCurveTo(44, 20, -44, 20, -18, 62); g.lineTo(-70, 62); g.closePath(); };
  g.save(); g.translate(8, 10); g.fillStyle = 'rgba(30,30,30,0.25)'; p(); g.fill(); g.restore(); g.fillStyle = col; p(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; g.stroke(); g.lineWidth = 2; g.globalAlpha = 0.4; g.beginPath(); g.moveTo(-52, -40); g.lineTo(40, -44); g.moveTo(-50, -20); g.lineTo(10, -22); g.stroke(); g.restore(); }
function hand(g, x, y, dir) { g.save(); g.translate(x, y); g.scale(dir, 1); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.fillStyle = PAP;   // wrist enters from -x
  g.fillStyle = '#2a2a2a'; g.beginPath(); g.moveTo(-700, -46); g.lineTo(-190, -40); g.lineTo(-190, 52); g.lineTo(-700, 62); g.closePath(); g.fill();
  g.fillStyle = PAP; g.lineWidth = 6; g.beginPath(); g.moveTo(-196, -34); g.lineTo(-150, -36); g.bezierCurveTo(-110, -52, -70, -58, -34, -48); g.bezierCurveTo(-14, -42, -8, -20, -30, -12); g.lineTo(-56, -6); g.bezierCurveTo(-30, 0, -30, 26, -52, 30); g.bezierCurveTo(-36, 40, -44, 62, -70, 58); g.bezierCurveTo(-100, 66, -140, 56, -196, 46); g.closePath(); g.fill(); g.stroke();
  g.lineWidth = 3.5; g.beginPath(); g.moveTo(-56, -6); g.lineTo(-96, -4); g.moveTo(-52, 30); g.lineTo(-94, 28); g.stroke(); g.fillStyle = PAP; g.lineWidth = 5; g.beginPath(); g.rect(-214, -42, 22, 98); g.fill(); g.stroke(); g.restore(); }
const PL = { x: 540, y: 1175, w: 560, h: 180 };
mid.live((g, t) => {
  const fadeOut = 1 - cl((t - B2 + 0.25) / 0.4);
  if (fadeOut > 0 && t > B1 - 0.2) { g.save(); g.globalAlpha = fadeOut;
    const k = eio(cl((t - B1 - 0.05) / Math.max(0.9, (B2 - B1) * 0.55))), back = eio(cl((t - B1 - 0.05 - Math.max(0.9, (B2 - B1) * 0.55)) / 0.6)), inn = eio(cl((t - B1 + 0.2) / 0.3));
    const ax = -260 + 520 * inn - 0 + (k * 520), ay = 1040, bx = 1340 - 520 * inn - k * 520, by = 1230;      // piece A goes left -> right, piece B right -> left
    const AX = 260 + 520 * k, BX2 = 820 - 520 * k, show = inn;
    g.globalAlpha = fadeOut * show;
    piece(g, AX, ay, SL, 0.05 * Math.sin(t * 3) * (1 - back), 1.15); piece(g, BX2, by, OC, Math.PI + 0.05 * Math.sin(t * 3 + 1) * (1 - back), 1.15);
    hand(g, AX - 96 - 760 * back - 300 * (1 - inn), ay + 6, 1); hand(g, BX2 + 96 + 760 * back + 300 * (1 - inn), by + 6, -1);
    NBX.arrow(g, [[420, 950], [540, 905], [660, 950]], cl((t - B1 - 0.3) / 0.6), { w: 7 });
    g.restore(); }
  // night: moon and stars
  const nk = cl((t - B2) / 0.8); if (nk > 0) { g.save(); g.globalAlpha = nk; g.fillStyle = '#f6efd8'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.beginPath(); g.arc(850, 985, 46, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = 'rgba(63,79,102,0.55)'; g.beginPath(); g.arc(870, 973, 40, 0, 6.3); g.save(); g.clip(); g.beginPath(); g.arc(850, 985, 43, 0, 6.3); g.fill(); g.restore();
    for (let i = 0; i < 7; i++) { const x = 150 + ((i * 263) % 800), y = 960 + ((i * 97) % 70) + (i % 2) * 340, a = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); g.fillStyle = `rgba(246,239,216,${a})`; g.beginPath(); g.arc(x, y, 4 + (i % 2) * 2, 0, 6.3); g.fill(); } g.restore(); }
  // the address plate, repainted by a brush
  const pk = NBX.eout(cl((t - B2 - 0.1) / 0.5)); if (pk > 0) { const { x, y, w, h } = PL; g.save(); g.globalAlpha = cl(pk * 2); g.translate(0, (1 - pk) * 60);
    const sweep = eio(cl((t - B2 - 0.7) / Math.max(1.1, (D - B2) * 0.5))), cutx = x - w / 2 + w * sweep;
    g.fillStyle = 'rgba(20,20,20,0.3)'; g.fillRect(x - w / 2 + 10, y - h / 2 + 14, w, h); g.fillStyle = SL; g.fillRect(x - w / 2, y - h / 2, w, h); g.fillStyle = OC; g.beginPath(); g.moveTo(x - w / 2, y - h / 2); g.lineTo(cutx, y - h / 2); for (let i = 0; i <= 8; i++) g.lineTo(cutx + (i % 2 ? 10 : -6), y - h / 2 + h * i / 8); g.lineTo(x - w / 2, y + h / 2); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 8; g.lineJoin = 'round'; g.strokeRect(x - w / 2, y - h / 2, w, h); g.lineWidth = 3; g.strokeRect(x - w / 2 + 14, y - h / 2 + 14, w - 28, h - 28);
    g.fillStyle = INK; for (const sx of [-1, 1]) { g.beginPath(); g.arc(x + sx * (w / 2 - 36), y, 8, 0, 6.3); g.fill(); }
    g.lineWidth = 7; g.lineCap = 'round'; for (const [yy, ww] of [[-40, 380], [4, 300], [46, 340]]) { g.beginPath(); for (let i = 0; i <= 24; i++) { const xx = x - ww / 2 + ww * i / 24, y2 = y + yy + (i % 2 ? -7 : 7) * (0.5 + 0.5 * Math.sin(i * 1.7 + yy)); i ? g.lineTo(xx, y2) : g.moveTo(xx, y2); } g.stroke(); }
    if (sweep > 0 && sweep < 1) { g.translate(cutx, y + 30 * Math.sin(t * 9)); g.rotate(0.5); g.fillStyle = '#8a5a2a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.rect(-14, -260, 28, 180); g.fill(); g.stroke(); g.fillStyle = '#c9c2b2'; g.beginPath(); g.rect(-26, -84, 52, 30); g.fill(); g.stroke(); g.fillStyle = OC; g.beginPath(); g.moveTo(-28, -54); g.lineTo(28, -54); g.lineTo(22, 8); g.lineTo(0, 22); g.lineTo(-22, 8); g.closePath(); g.fill(); g.stroke(); }
    g.restore(); }
});
mid.live((g, t) => {
  NBX.roll(g, '2015', 660, 850, cl((t + 0.3) / 1.1), { size: 150 });
  NBX.underline(g, 500, 880, 320, cl((t - 0.7) / 0.4), { w: 8 });
  NBX.tag(g, 'പരസ്പരം കൈമാറി', 540, 1385, cl((t - B1 - 0.9) / 0.25) * (1 - cl((t - B2 + 0.3) / 0.3)), { size: 46 });
  NBX.tag(g, 'മേൽവിലാസം മാറി', 540, 1375, cl((t - B2 - (D - B2) * 0.55) / 0.25), { size: 50, rot: -0.02, col: '#b5281f' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

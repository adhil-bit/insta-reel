// Why: the eye looks for the horizon to judge "level". The mountains rise and hide it, so their tilted lines become the reference and the gentle descent reads as a climb.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 65 });
const UP = D * 0.3; S.cam([[0, 540, 1040, 1.0], [D, 550, 1050, 1.06]]);
const sky = S.layer(0.3), mid = S.layer(1);
sky.wash({ e: [900, 1040, 80, 80] }, NB.GOLD, 0.7, { t0: 0, dur: 0.6 });
mid.live((g, t) => { const p = NBX.eio(cl((t - 0.3) / 0.8)); g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 6; g.setLineDash([22, 14]); g.beginPath(); g.moveTo(300, 1050); g.lineTo(300 + 760 * p, 1050); g.stroke(); g.restore();
  NBX.tag(g, 'ചക്രവാളം', 700, 960, cl((t - 0.9) / 0.3) * (1 - cl((t - UP - 0.5) / 0.3)), { size: 46, lineCol: 'accent', to: [700, 1046] }); });
const rise = { pivot: [540, 1250], ghost: 0, pen: false, t1: 0, fn: t => ({ dy: 560 * (1 - NBX.eout(cl((t - UP) / 1.1))), rot: 0.07 }) };
mid.ink(-2, -1, b => { const M = [[330, 1270], [370, 1040], [450, 900], [530, 975], [610, 850], [700, 950], [790, 835], [880, 930], [970, 870], [1090, 950], [1500, 900], [1500, 1270]]; b.fill(M, { col: '#ddd3bf' }); b.poly(M.slice(0, -1), { w: 7 }); for (let i = 0; i < 4; i++) b.line(390, 1230 - i * 50, 1480, 1230 - i * 50, { w: 2.6, prof: 'flat', col: 'gray' }); for (const [px, py] of [[450, 900], [610, 850], [790, 835]]) b.poly([[px - 26, py + 46], [px - 8, py + 34], [px + 6, py + 52], [px + 26, py + 40]], { w: 3, prof: 'flat', col: 'gray' }); }, rise);
mid.ink(0.2, 0.9, b => { b.push(540, 1300, 1, 0.045); b.line(-700, 0, 700, 0, { w: 9 }); b.line(-700, 36, 700, 36, { w: 5, col: 'gray' }); for (let x = -660; x < 680; x += 92) b.line(x, 18, x + 44, 18, { w: 3.5, prof: 'flat', col: 'gray' }); NBX.car(b, 120, -3, 0.72); b.pop(); });
mid.live((g, t) => {                                                                       // the eye, and its sight line
  const bl = Math.pow(Math.max(0, Math.sin(t * 1.7)), 30), x = 190, y = 1050; g.save(); g.fillStyle = '#fbf7ee'; g.strokeStyle = NB.style.ink; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 100, y); g.quadraticCurveTo(x, y - 84 * (1 - bl), x + 100, y); g.quadraticCurveTo(x, y + 84 * (1 - bl), x - 100, y); g.closePath(); g.fill(); g.stroke();
  g.save(); g.clip(); const look = cl((t - UP) / 1.0) * 10; g.fillStyle = '#5b4630'; g.beginPath(); g.arc(x + 26, y - look, 36, 0, 6.283); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(x + 30, y - look, 16, 0, 6.283); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 40, y - look - 10, 6, 0, 6.283); g.fill(); g.restore(); g.restore();
  NBX.ring(g, 720, 1010, 150, 76, cl((t - UP - 1.1) / 0.4), { w: 8 }); NBX.tag(g, 'മറഞ്ഞു', 720, 900, cl((t - UP - 1.3) / 0.3), { size: 48 });
  const T3 = D * 0.72; for (let i = 0; i < 3; i++) { const p = cl((t - T3 - i * 0.18) / 0.3); if (p <= 0) continue; const cx = 330 + i * 230, cy = 760, s = NBX.back(p); g.save(); g.translate(cx, cy); g.scale(s, s); g.fillStyle = '#ddd3bf'; g.strokeStyle = NB.style.ink; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-80, 30); g.lineTo(80, 30); g.lineTo(80, -20 - i * 6); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = NB.style.ink; g.save(); g.translate(Math.sin(t * 1.5 + i) * 26, 5 - Math.sin(t * 1.5 + i) * 6 - i); g.rotate(-0.3); g.fillRect(-22, -22, 44, 16); g.fillRect(-12, -34, 24, 14); g.beginPath(); g.arc(-12, -5, 7, 0, 6.283); g.arc(12, -5, 7, 0, 6.283); g.fill(); g.restore(); g.restore(); }
  NBX.tag(g, 'ഗ്രാവിറ്റി ഹിൽ', 560, 660, cl((t - T3 - 0.5) / 0.3), { size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

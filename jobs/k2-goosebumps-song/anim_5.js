// Closing question: a cassette; its reels turn and the tape spills out of it, loops once and runs on as the ground line; notes rise; chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.681, CX = 540, CY = 1050, SAGE = '#7d8f6a', OCH = '#c9963f';
const S = NBX.scene({ seed: 516 });
S.cam([[0, 540, 1050, 1.05], [T1, 540, 1050, 1.0], [D, 540, 1050, 1.02]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1050, 420, 280] }, OCH, 0.2, { t0: -1, dur: 0.6, blur: 30 });
mid.ink(-2, -1, b => { b.push(CX, CY);
  const body = [[-290, -170], [-270, -186], [270, -186], [290, -170], [290, 170], [270, 186], [-270, 186], [-290, 170]]; b.fill(body, { col: '#3b3632', L: 80 }); b.poly([...body, body[0]], { w: 8 });
  b.box(-250, -150, 500, 216, { col: '#f6efdf', L: 60 }); b.box(-250, -150, 500, 44, { col: 'accent', a: .85, L: 40 }); b.box(-250, 40, 500, 26, { col: OCH, L: 30 }); b.rect(-250, -150, 500, 216, { w: 5 });
  b.scribble(-200, -80, 240, { h: 6, w: 3.5 }); b.scribble(-200, -56, 150, { h: 5, w: 3 });
  b.box(-176, -34, 352, 62, { col: '#2c2622', L: 40 }); b.rect(-176, -34, 352, 62, { w: 4 }); b.box(-60, -24, 120, 42, { col: '#8a6a52', L: 14 });
  const tr = [[-170, 186], [-140, 96], [140, 96], [170, 186]]; b.fill(tr, { col: '#57514b', L: 20 }); b.poly(tr, { w: 5 }); for (const x of [-96, -40, 40, 96]) { b.disc(x, 146, x * x > 2000 ? 12 : 8, { col: '#1b1b1b', L: 5 }); }
  for (const [x, y] of [[-268, -164], [268, -164], [-268, 164], [268, 164]]) { b.disc(x, y, 8, { col: '#8d857c', L: 4 }); b.line(x - 5, y - 5, x + 5, y + 5, { w: 2, prof: 'flat', amp: .2 }); }
  b.pop(); }, { pen: false });
const TAPE = []; (() => { const P = [[CX - 150, CY + 186], [CX - 190, CY + 250], [CX - 280, CY + 290], [CX - 360, CY + 250], [CX - 330, CY + 190], [CX - 250, CY + 220], [CX - 230, CY + 300], [CX - 300, CY + 352], [CX - 480, CY + 356], [-80, CY + 352]]; for (const p of P) TAPE.push(p); })();
mid.ink(0.25, D * 0.5, b => { b.curve([[CX - 150, CY + 186], [CX - 190, CY + 250], [CX - 280, CY + 290], [CX - 360, CY + 250], [CX - 330, CY + 190], [CX - 250, CY + 220], [CX - 230, CY + 300], [CX - 200, CY + 352], [CX + 100, CY + 356], [1200, CY + 350]], { w: 9, col: '#4a3524', prof: 'flat' }); b.curve([[CX - 200, CY + 352], [CX - 400, CY + 358], [-120, CY + 352]], { w: 9, col: '#4a3524', prof: 'flat' }); }, { ghost: 0.0 });
mid.live((g, t) => { for (const s of [-1, 1]) { g.save(); g.translate(CX + s * 118, CY - 3); g.fillStyle = '#f6efdf'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 27, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = '#4a3524'; g.beginPath(); g.arc(0, 0, s < 0 ? 27 + 16 * (1 - cl(t / D)) : 27 + 16 * cl(t / D), 0, 6.283); g.arc(0, 0, 27, 0, 6.283, true); g.fill(); g.rotate(t * 3.4); for (let k = 0; k < 6; k++) { g.rotate(PI / 3); g.fillStyle = '#1b1b1b'; g.fillRect(14, -3.5, 12, 7); } g.restore(); }
  const na = cl((t - 0.2) / 0.4); NBX.musicNotes(g, CX + 300, CY - 40, t, { a: na, n: 4, s: 0.7, reach: 130, rise: 150, speed: 0.3, col: 'accent' }); NBX.musicNotes(g, CX - 300, CY - 40, t + 0.7, { a: na, n: 3, s: 0.6, dir: -1, reach: 110, rise: 150, speed: 0.26 });
  g.lineCap = 'round'; const gy = CY + 352; for (let i = 0; i < 46; i++) { const x = 370 + i * 14.5, r = NBX.eio(cl((t - D * 0.42 - i * 0.03) / 0.3)); if (r <= 0) continue; const a = -1.45 + 0.16 * Math.sin(t * 5 - i * 0.5), Ln = (22 + (i * 37) % 22) * r; g.strokeStyle = '#2b2420'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, gy - 4); g.lineTo(x + Math.cos(a) * Ln, gy - 4 + Math.sin(a) * Ln); g.stroke(); }
  NBX.bubbles(g, [{ x: 560, y: 1268, w: 180, h: 78, t0: T1, side: 'l', typing: true }, { x: 770, y: 1290, w: 170, h: 74, t0: T1 + 0.3, side: 'r', typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ആ ഒരു പാട്ട് ഏത്?', 540, 720, cl((t - D * 0.08) / 0.7), { size: 78, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 750, w, cl((t - D * 0.08 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };

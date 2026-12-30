// HOOK · A writing desk by candlelight: the letter, a red seal, an officer's hat, ink and quill are on the paper at frame 1. The quill lifts and writes; a red question lands on the lines.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.071, T2 = D * 0.426, T3 = D * 0.73, SLATE = '#5f7a8a', LX = 500, LY = 1140, LR = -0.05, NL = 6, WE = T3 - 0.35;
const S = NBX.scene({ seed: 301 });
S.cam([[0, 540, 1010, 1.0], [T1 + 0.6, 545, 1020, 1.03, 'out'], [T2, 540, 1040, 1.05], [T3, 545, 1055, 1.04], [D, 550, 1060, 1.05]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [-300, 800, 1700, 800] }, SLATE, 0.24, { t0: -1, dur: 0.5, blur: 30 });
far.wash({ e: [170, 1040, 230, 230] }, NB.GOLD, 0.42, { t0: -1, dur: 0.5, blur: 30, m: { breathe: 0.04, hz: 1.3 } });
const L2W = (x, y) => [LX + x * Math.cos(LR) - y * Math.sin(LR), LY + x * Math.sin(LR) + y * Math.cos(LR)];
// the letter
mid.ink(-2.4, -0.3, b => { b.push(LX, LY, 1, LR);
  b.fill([[-262, -296], [282, -290], [290, 318], [-256, 310]], { col: 'rgba(40,50,60,0.22)', L: 20 });
  const sh = [[-270, -310], [270, -306], [274, 250], [226, 300], [-266, 302]]; b.fill(sh, { col: '#f6efdc', L: 60 }); b.poly([...sh, sh[0]], { w: 6 }); b.fill([[274, 250], [226, 300], [222, 246]], { col: '#ddd0b0', L: 10 }); b.poly([[274, 250], [222, 246], [226, 300]], { w: 4 });
  b.line(-262, -104, 266, -100, { w: 2, col: 'pale', prof: 'flat' }); b.line(-262, 100, 268, 104, { w: 2, col: 'pale', prof: 'flat' });
  b.scribble(60, -262, 150, { h: 6, w: 3 }); for (let i = 0; i < 3; i++) b.scribble(-210, -196 + i * 52, 420 - (i === 2 ? 130 : 0), { h: 6, w: 3.2 });
  b.disc(176, 236, 40, { col: 'accent', a: .92, L: 30 }); b.circle(176, 236, 26, { w: 3, col: 'paper', prof: 'flat' }); b.line(162, 236, 190, 236, { w: 3, col: 'paper', prof: 'flat' }); b.line(176, 222, 176, 250, { w: 3, col: 'paper', prof: 'flat' });
  b.pop(); }, { pen: false });
// the lines written live by the quill
mid.ink(T2, WE, b => { b.push(LX, LY, 1, LR); for (let i = 0; i < NL; i++) b.scribble(-210, -40 + i * 46, 420, { h: 6, w: 3.2 }); b.pop(); }, { ghost: 0, pen: false });
// candle, ink bottle, hat
let FL; mid.ink(-2, -0.2, b => { b.push(165, 1400);
  b.fill(NBX_ell(0, 0, 84, 20), { col: '#8a6a3a', L: 16 }); b.arc(0, 0, 84, 0, 6.3, { w: 5 }, 20); b.arc(0, -8, 60, PI, 2 * PI, { w: 4 }, 14); b.arc(92, -6, 22, -PI * 0.5, PI * 0.5, { w: 6 }, 18);
  const cd = [[-30, -6], [-30, -300], [-22, -316], [18, -322], [30, -304], [30, -6]]; b.fill(cd, { col: '#efe4c6', L: 40 }); b.poly(cd, { w: 5.5 });
  b.curve([[-30, -280], [-40, -230], [-34, -190], [-30, -200]], { w: 4 }); b.curve([[30, -290], [38, -250], [32, -236]], { w: 4 }); b.curve([[10, -318], [14, -260], [8, -240]], { w: 2.6, prof: 'flat', col: 'gray' });
  b.line(-2, -320, 0, -342, { w: 4, prof: 'flat' }); FL = b.pt(0, -344); b.pop(); }, { pen: false });
mid.ink(-1.6, -0.2, b => { b.push(868, 1410);
  const bt = [[-58, 0], [-66, -62], [-44, -96], [-26, -102], [-26, -134], [26, -134], [26, -102], [44, -96], [66, -62], [58, 0]]; b.fill(bt, { col: '#2f3d4f', L: 30 }); b.poly([...bt, bt[0]], { w: 5.5 }); b.line(-34, -136, 34, -136, { w: 8, prof: 'flat' });
  b.box(-34, -66, 68, 40, { col: '#e9dcc0', L: 8 }); b.scribble(-24, -46, 46, { h: 4, w: 2.4 }); b.curve([[-52, -20], [-58, -56], [-42, -86]], { w: 3, col: '#8fa3b5', prof: 'tip' }); b.pop(); }, { pen: false });
mid.ink(-1.8, -0.2, b => { b.push(850, 770, 0.8, -0.08);
  const h = [[-150, 6], [-112, -42], [-40, -92], [40, -92], [108, -50], [152, 2], [84, -18], [0, -26], [-80, -16]]; b.fill(h, { smooth: true, L: 30 }); b.curve([[-150, 6], [-80, 30], [0, 36], [84, 28], [152, 2]], { w: 6 }); b.fill([[-150, 6], [-80, -16], [0, -26], [84, -18], [152, 2], [84, 28], [0, 36], [-80, 30]], { col: '#2a2a2a', smooth: true, L: 20 });
  b.curve([[-96, -44], [-20, -70], [70, -56]], { w: 3, col: NB.GOLD, prof: 'flat' }); b.disc(26, -48, 15, { col: 'accent', L: 8 }); b.disc(26, -48, 6, { col: NB.GOLD, L: 4 }); b.pop(); }, { pen: false });
function NBX_ell(cx, cy, rx, ry) { const p = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.2832; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; }
const quill = (g, x, y, rot, s) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  g.fillStyle = '#f7f2e4'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(0, -84); g.bezierCurveTo(-58, -130, -52, -250, -6, -330); g.bezierCurveTo(8, -336, 14, -330, 12, -318); g.bezierCurveTo(54, -240, 44, -140, 0, -84); g.closePath(); g.fill(); g.stroke();
  g.lineWidth = 2.2; for (let i = 0; i < 9; i++) { const yy = -110 - i * 24; g.beginPath(); g.moveTo(1, yy); g.lineTo(-34 + i * 2.4, yy - 26); g.moveTo(1, yy); g.lineTo(30 - i * 1.8, yy - 24); g.stroke(); }
  g.lineWidth = 5; g.beginPath(); g.moveTo(0, -4); g.lineTo(2, -322); g.stroke(); g.fillStyle = '#1b1b1b'; g.beginPath(); g.moveTo(0, 2); g.lineTo(-7, -30); g.lineTo(7, -30); g.closePath(); g.fill(); g.restore(); };
mid.live((g, t) => {
  NBX.flame(g, FL[0], FL[1], 1.5, t, { glow: 190 }); NBX.steam(g, FL[0], FL[1] - 70, 0.7, t, { a: 0.5, n: 2 });
  // quill: resting in the bottle, then writing line after line, then back
  const rest = [868, 1284, 0.42 + 0.02 * Math.sin(t * 1.6)], p = cl((t - T2) / (WE - T2)), f = p < .5 ? p * (.6 + .8 * p) : 1 - (1 - p) * (.6 + .8 * (1 - p)), i = Math.min(NL - 1, Math.floor(f * NL)), u = f * NL - i;
  const wp = L2W(-210 + 420 * cl(u), -40 + i * 46 + 3 * Math.sin(t * 30)), wr = [wp[0], wp[1], 0.55 + 0.1 * Math.sin(t * 22)];
  const k = NBX.eio(cl((t - T2 + 0.5) / 0.5)) * (1 - NBX.eio(cl((t - WE) / 0.5))), lift = Math.sin(PI * k) * 120;
  quill(g, NBX.mix(rest[0], wr[0], k), NBX.mix(rest[1], wr[1], k) - lift, NBX.mix(rest[2], wr[2], k), 0.95);
  NBX.roll(g, '1805', 370, 780, cl((t + 1.2) / 1.1), { size: 124, col: 'accent', font: 'Baloo, Inter' }); NBX.underline(g, 232, 800, 280, cl((t - 0.05) / 0.45), { w: 7, col: null });
  NBX.ring(g, LX + 6, LY + 76, 270, 160, cl((t - T3 + 0.1) / 0.5), { w: 8 });
});
mid.ink(T3 + 0.25, T3 + 0.85, b => NBX.qmark(b, LX + 10, LY + 96, 0.62), { ghost: 0, pivot: [LX + 10, LY + 160], fn: t => ({ s: 1 + 0.05 * Math.sin(t * 5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.ticks(g, 0, 6, t);
}); };

// Closing: one more pedestal in the little museum, close up. The glass is empty, the plaque is blank; a red question mark hangs where your exhibit should be. Comment bubbles arrive.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.78, PX = 610, PY = 1210, FY = 1430;
const S = NBX.scene({ seed: 526, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 600, 1100, 1.16], [B1, 560, 1060, 1.04], [D, 545, 1050, 1.0]]);
const far = S.layer(0.55), mid = S.layer(1);
far.wash({ e: [PX, 1000, 330, 330] }, NB.GOLD, 0.26, { t0: -1, dur: 0.6, blur: 34, m: { breathe: 0.04, hz: 0.4 } });
far.ink(-1.5, 0.2, b => { b.line(-260, 770, 1340, 766, { w: 4, col: 'gray', prof: 'flat' }); b.line(-260, 784, 1340, 780, { w: 2.4, col: 'pale', prof: 'flat' });
  for (const [x, y, s] of [[190, 1200, 0.5], [70, 1230, 0.42]]) { b.push(x, y, s); b.box(-92, 22, 184, (FY - 30 - y) / s, { col: '#e9e2d0', a: 0.7, L: 30 }); b.rect(-92, 22, 184, (FY - 30 - y) / s, { w: 5, col: 'gray' }); b.rect(-112, 0, 224, 24, { w: 5, col: 'gray' }); b.arc(0, -130, 98, PI, 2 * PI, { w: 4, col: 'gray' }, 100); b.line(-98, -130, -98, 0, { w: 4, col: 'gray' }); b.line(98, -130, 98, 0, { w: 4, col: 'gray' }); b.disc(0, -40, 30, { col: s > 0.45 ? '#5f7a8a' : '#c9a25a', a: 0.5, L: 8 }, 24); b.pop(); } }, { pen: false });
mid.wash({ r: [-300, FY + 4, 1700, 80] }, '#b9a06a', 0.26, { t0: -1, dur: 0.5, blur: 12 });
mid.ink(-0.6, 0.2, b => { b.curve([[-260, FY + 2], [300, FY], [800, FY + 3], [1340, FY]], { w: 7 }); }, { pen: false });
mid.ink(-2.0, 0.15, b => { b.push(PX, PY, 1.5); const h = (FY - PY) / 1.5;
  b.fill([[-92, 22], [92, 22], [92, h], [-92, h]], { col: '#e9e2d0', L: 40 }); b.fill([[40, 22], [92, 22], [92, h], [40, h]], { col: '#b9b2a2', a: 0.5, L: 20 });
  b.box(-112, 0, 224, 24, { col: '#f6f1e2', L: 20 }); b.rect(-112, 0, 224, 24, { w: 4.5 }); b.poly([[-92, 24], [-92, h], [92, h], [92, 24]], { w: 4.5 });
  b.box(-64, 52, 128, 60, { col: '#c9a25a', a: 0.85, L: 10 }); b.rect(-64, 52, 128, 60, { w: 3, prof: 'flat' });
  const dome = [[-98, 0], [-98, -130]]; for (let i = 1; i < 14; i++) { const a = PI + PI * i / 14; dome.push([Math.cos(a) * 98, -130 + Math.sin(a) * 100]); } dome.push([98, -130], [98, 0]);
  b.fill(dome, { col: 'rgba(255,255,255,0.4)', L: 40 }); b.poly(dome, { w: 3.5, col: '#4a5560' }); b.disc(0, -236, 8, { col: '#4a5560', L: 4 });
  b.curve([[-76, -30], [-80, -120], [-56, -190]], { w: 4, col: 'rgba(255,255,255,0.95)', prof: 'tip' }); b.curve([[70, -150], [56, -196], [30, -216]], { w: 2.6, col: 'rgba(255,255,255,0.85)', prof: 'tip' });
  b.fill([[-70, -8], [70, -8], [56, -24], [-56, -24]], { col: '#8a3a30', a: 0.8, L: 10 }); b.poly([[-70, -8], [-56, -24], [56, -24], [70, -8], [-70, -8]], { w: 2.6, prof: 'flat' }); b.pop(); }, { pen: false });
// rope barrier in front
mid.ink(-0.3, 1.0, b => { for (const x of [330, 900]) { b.line(x, FY, x, FY - 150, { w: 8 }); b.disc(x, FY - 160, 14, { col: '#c9a25a', L: 6 }); b.circle(x, FY - 160, 14, { w: 4 }); b.line(x - 26, FY, x + 26, FY, { w: 7 }); } b.curve([[330, FY - 140], [470, FY - 86], [615, FY - 72], [760, FY - 86], [900, FY - 140]], { w: 9, col: '#8a3a30' }); b.curve([[330, FY - 140], [200, FY - 96], [60, FY - 90], [-100, FY - 130]], { w: 9, col: '#8a3a30' }); });
mid.ink(0.15, 0.7, b => NBX.qmark(b, PX, PY - 170, 0.72), { ghost: 0, pivot: [PX, PY - 40], bob: 7, hz: 0.5 });
mid.live((g, t) => {
  NBX.beam(g, PX, 640, PI / 2, 0.62, 620, 0.5 + 0.06 * Math.sin(t * 3), '250,214,130');
  for (let i = 0; i < 5; i++) { const q = ((t * 0.4 + i / 5) % 1), s2 = 16 * Math.sin(PI * q), sx = PX - 120 + ((i * 97) % 240), sy = PY - 330 + ((i * 61) % 280); g.fillStyle = 'rgba(255,250,225,0.95)'; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? s2 * 0.25 : s2, a = k * PI / 4; g.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } g.fill(); }
  // the blank plaque: a cursor waits for your answer
  if (Math.sin(t * 8) > 0) { g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(PX - 70, PY + 96); g.lineTo(PX - 70, PY + 150); g.stroke(); }
  g.strokeStyle = 'rgba(43,36,32,0.5)'; g.lineWidth = 4; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(PX - 54, PY + 150); g.lineTo(PX + 76, PY + 150); g.stroke(); g.setLineDash([]);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'നിങ്ങളുടെ കുട്ടിക്കാലം?', 480, 730, cl((t - 0.5) / 0.3), { size: 56, lineCol: 'accent' });
  NBX.bubbles(g, [{ x: 190, y: 880, w: 220, h: 84, t0: B1 - 0.5, side: 'l', typing: true }, { x: 240, y: 990, w: 180, h: 76, t0: B1, side: 'l', typing: true, col: '#dcebd0' }, { x: 200, y: 1090, w: 150, h: 70, t0: B1 + 0.4, side: 'l', typing: true }], t);
  NBX.ticks(g, 5, 6, t);
}); };

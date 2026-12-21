// HOOK · night-blue bedroom on the paper at frame 1: Anu on her bed with the phone. One tiny bubble pops, "ok". The clock spins, a scribble storm grows over her head.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 221, tone: ['#1f2a4a', 0.4] });
S.cam([[0, 540, 1060, 1.0], [0.9, 540, 1060, 1.0], [1.3, 500, 1040, 1.08, 'out'], [D, 520, 1050, 1.06]]); S.shake(0.9, 8, 0.3);
const back = S.layer(0.8), mid = S.layer(1);
NBX.backdrop(back, '#7f93c4', '#5a5f8a', 1340, { top: 640, bottom: 1470 });
back.ink(-2, 0, b => { b.box(690, 720, 200, 220, { col: '#2a3560' }); b.rect(690, 720, 200, 220, { w: 8 }); b.line(790, 720, 790, 940, { w: 3, prof: 'flat' }); b.disc(840, 780, 34, { col: '#f3e2a8' }); b.circle(250, 780, 62, { w: 7 }); b.disc(250, 780, 56, { col: '#fbf7ee' }); }, { pen: false });
back.live((g, t) => { const h = t * 3.2; g.strokeStyle = '#2b2420'; g.lineCap = 'round'; g.lineWidth = 7; g.beginPath(); g.moveTo(250, 780); g.lineTo(250 + Math.sin(h) * 30, 780 - Math.cos(h) * 30); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(250, 780); g.lineTo(250 + Math.sin(h * 12) * 46, 780 - Math.cos(h * 12) * 46); g.stroke(); });
mid.ink(-2.2, 0.1, b => { b.box(180, 1200, 640, 70, { col: '#c98fa8' }); b.rect(180, 1200, 640, 70, { w: 7 }); b.box(150, 1090, 40, 250, { col: '#8a5a2e' }); b.rect(150, 1090, 40, 250, { w: 6 }); b.box(810, 1180, 30, 160, { col: '#8a5a2e' }); b.rect(810, 1180, 30, 160, { w: 6 }); b.fill([[200, 1200], [210, 1150], [330, 1150], [340, 1200]], { col: '#fbf7ee', smooth: true }); b.loop([[200, 1200], [210, 1150], [330, 1150], [340, 1200]], { w: 5 }); b.line(-200, 1340, 1280, 1340, { w: 6 }); });
mid.live((g, t) => { const w = cl((t - 1.0) / (D * 0.6)), P = NBX.pal(g, 560, 1300, 300, t, { pose: 'phone', mood: 0.3 - 1.2 * w, shirt: '#b58ad0', sad: true, bottom: 'skirt', bottomCol: '#5a4a9a', hair: 'long' });
  NBX.miniPhone(g, P.hand[0] + 6, P.hand[1] - 34, 0.75, { col: '#2a9d8f' }); NB.glow(g, P.hand[0] + 6, P.hand[1] - 34, 150, 'rgba(200,230,255,0.55)', 0.9);
  NBX.bubbles(g, [{ x: 640, y: 1010, w: 150, h: 84, t0: 0.9, text: 'ok', size: 50, font: 'Baloo, Inter', weight: 800 }], t);
  g.strokeStyle = 'rgba(30,30,50,0.8)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); const n = Math.floor(90 * w); for (let i = 0; i <= n; i++) { const a = i * 0.5 + t * 0.6, r = 20 + i * 1.1; const x = 560 + Math.cos(a) * r * 1.5, y = 880 + Math.sin(a * 1.3) * r * 0.7; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'ഉറങ്ങിയില്ല', 330, 1420, t, 2.6, { size: 80, rot: -0.06 }); NBX.ticks(g, 0, 6, t); }); };

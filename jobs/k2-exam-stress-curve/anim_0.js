// HOOK · night: she studies under a lamp while the clock spins. Morning: the question paper drops on the desk and its lines fade to nothing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 91 });
const DAY = Math.min(2.2, D * 0.42); S.cam([[0, 540, 1060, 1.0], [DAY, 520, 1080, 1.05], [DAY + 0.4, 560, 1050, 1.05, 'out'], [D, 560, 1050, 1.07]]); S.shake(DAY + 0.9, 10, 0.35);
const wall = S.layer(0.8), mid = S.layer(1), top = S.layer(1);
wall.ink(-1.5, 0.2, b => { b.rect(140, 690, 220, 250, { w: 8 }); b.line(250, 690, 250, 940, { w: 3, prof: 'flat' }); b.line(140, 815, 360, 815, { w: 3, prof: 'flat' }); b.circle(820, 780, 78, { w: 8 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.line(820 + Math.cos(a) * 62, 780 + Math.sin(a) * 62, 820 + Math.cos(a) * 70, 780 + Math.sin(a) * 70, { w: 3, prof: 'flat' }); } });
wall.live((g, t) => { const h = t < DAY ? t * 5.5 : DAY * 5.5 + 0.3; g.strokeStyle = '#2b2420'; g.lineCap = 'round'; g.lineWidth = 8; g.beginPath(); g.moveTo(820, 780); g.lineTo(820 + Math.sin(h) * 38, 780 - Math.cos(h) * 38); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(820, 780); g.lineTo(820 + Math.sin(h * 12) * 56, 780 - Math.cos(h * 12) * 56); g.stroke();
  const n = 1 - cl((t - DAY) / 0.4); g.fillStyle = `rgba(234,217,160,${0.85 * n})`; g.beginPath(); g.arc(250, 790, 46, 0, 6.283); g.fill(); g.fillStyle = `rgba(240,200,110,${0.5 * (1 - n)})`; g.fillRect(146, 696, 208, 238); });
mid.ink(-0.4, 0.3, b => b.line(-200, 1380, 1280, 1380, { w: 6 }), { pen: false });
mid.ink(-2.2, 0.2, b => { b.box(360, 1150, 480, 22, {}); b.line(390, 1172, 380, 1380, { w: 10, prof: 'flat' }); b.line(810, 1172, 820, 1380, { w: 10, prof: 'flat' });
  for (let i = 0; i < 4; i++) { b.box(690, 1126 - i * 24, 120, 22, { col: ['#b5835a', '#3d6b8c', '#6c8f4e', '#c2412d'][i], a: 0.85, L: 10 }); b.rect(690, 1126 - i * 24, 120, 22, { w: 3.5 }); } b.line(430, 1150, 430, 1040, { w: 7, prof: 'flat' }); b.curve([[430, 1040], [450, 990], [500, 990]], { w: 7 }); b.fill([[470, 990], [560, 990], [580, 1040], [450, 1040]], {}); });
mid.ink(-1.8, 0.3, b => NBX.person(b, 300, 1380, 330, { pose: 'sit', kind: 'woman' }), { pivot: [300, 1380], fn: t => ({ rot: t < DAY ? 0.02 * Math.sin(t * 2) : 0.05 * NBX.eout(cl((t - DAY - 0.9) / 0.4)) }) });
const drop = { pivot: [590, 1110], t1: 0, ghost: 0, pen: false, boil: false, fn: t => { const u = NBX.eout(cl((t - DAY - 0.1) / 0.45)); return { dy: -420 * (1 - u), rot: -0.25 * (1 - u) - 0.06, a: cl((t - DAY) / 0.15) }; } };
mid.ink(-2, -1, b => { b.box(470, 960, 250, 310, { col: '#fbf7ee' }); b.rect(470, 960, 250, 310, { w: 6 }); }, drop);
mid.ink(-2, -1, b => { for (let i = 0; i < 6; i++) b.scribble(496, 1005 + i * 42, 200 - (i % 3) * 30, { h: 5, w: 3.5 }); }, { ...drop, fn: t => ({ ...drop.fn(t), a: cl((t - DAY) / 0.15) * (1 - cl((t - DAY - 0.8) / 0.6)) }) });
top.live((g, t) => { const n = 1 - cl((t - DAY) / 0.4); if (n > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(70,84,110,${0.6 * n})`; g.fillRect(-300, -300, 1700, 2600); g.restore(); NB.glow(g, 515, 1060, 330, 'rgba(240,190,90,0.75)', n * (0.92 + 0.08 * Math.sin(t * 9))); } });
mid.ink(DAY + 1.0, DAY + 1.5, b => NBX.qmark(b, 590, 1110, 0.5), { ghost: 0, pivot: [590, 1110], breathe: 0.06, hz: 0.9 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'രാത്രി മുഴുവൻ', 560, 700, cl((t - 0.2) / 0.3) * (1 - cl((t - DAY) / 0.3)), { size: 52 });
  NBX.stamp(g, 'തല ശൂന്യം!', 440, 880, t, DAY + 1.3, { size: 84, rot: -0.08 });
  NBX.ticks(g, 0, 6, t);
}); };

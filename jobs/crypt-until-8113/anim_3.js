// TWIST · the sum as a balance: a beam on a stone wedge, 1940 pinned at the middle. 6177 years drop on the past side and it tips; the same 6177 land on the future side, it levels, and 8113 is ringed.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.134, T2 = D * 0.276, T3 = D * 0.685, BYY = 1190, LX = 300, RX = 780, OCH = '#c9963f', SLATE = '#6d7f90';
const S = NBX.scene({ seed: 414, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1010, 1.0], [T2, 528, 1020, 1.02], [T3, 548, 1020, 1.02], [D, 544, 1012, 1.03]]); S.shake(T2 + 0.42, 10, 0.3); S.shake(T3 + 0.42, 10, 0.3);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [230, 1180, 250, 230] }, OCH, 0.26, { t0: -1, dur: 0.6 }); far.wash({ e: [860, 1180, 240, 230] }, '#5f7286', 0.22, { t0: T3 - 0.4, dur: 1.2 });
// far left: the old calendar's land (two plain stone pyramids, a low sun). far right: the door that waits.
far.ink(-1.5, -0.5, b => { b.fill([[40, 1330], [200, 1110], [360, 1330]], { col: '#d9bd84', a: .8, L: 30 }); b.fill([[200, 1110], [360, 1330], [262, 1330]], { col: '#b9975a', a: .8, L: 20 }); b.poly([[40, 1330], [200, 1110], [360, 1330]], { w: 4, col: 'gray' }); b.line(200, 1110, 262, 1330, { w: 2.6, col: 'gray', prof: 'flat' });
  b.fill([[300, 1330], [392, 1206], [480, 1330]], { col: '#d9bd84', a: .6, L: 20 }); b.poly([[300, 1330], [392, 1206], [480, 1330]], { w: 3, col: 'gray' }); for (let i = 0; i < 6; i++) b.line(90 + i * 22, 1300 - i * 30, 200 + i * 12, 1300 - i * 30, { w: 2, col: 'pale', prof: 'flat' }); }, { pen: false });
mid.ink(-0.6, 0.1, b => { NBX.ground(b, -200, 1280, 1344, { tufts: 3, stones: 3 }); }, { pen: false });
// the stone wedge
mid.ink(-1.6, -0.6, b => { const w = [[540, BYY + 6], [628, 1342], [452, 1342]]; b.fill(w, { col: '#bdb29c', L: 30 }); b.fill([[540, BYY + 6], [628, 1342], [570, 1342]], { col: '#93897a', L: 20 }); b.poly([...w, w[0]], { w: 7 }); b.hatch(486, 1270, 60, 60, 5, { dx: 10, dy: 8, col: 'gray' }); b.box(430, 1342, 220, 16, { col: '#93897a', L: 10 }); b.rect(430, 1342, 220, 16, { w: 5 }); }, { pen: false });
const drop = (t, T) => NBX.eio(cl((t - T - 0.3) / 0.3)), ang = t => { const a = drop(t, T2), b2 = drop(t, T3); return -0.085 * (a - b2) - 0.03 * (t > T2 + 0.6 ? Math.exp(-(t - T2 - 0.6) * 4) * Math.sin((t - T2 - 0.6) * 9) : 0) + 0.03 * (t > T3 + 0.6 ? Math.exp(-(t - T3 - 0.6) * 4) * Math.sin((t - T3 - 0.6) * 9) : 0) + 0.006 * Math.sin(t * 1.7); };
const M = { pivot: [540, BYY], t1: 0, pen: false, fn: t => ({ rot: ang(t) }) };
// the beam = the line of years, with tick marks, an end stop each side and the pin at the middle
mid.ink(-1.4, -0.4, b => { b.box(160, BYY - 12, 760, 24, { col: '#b98a55', L: 60 }); b.rect(160, BYY - 12, 760, 24, { w: 7 }); for (let i = 0; i <= 20; i++) { const x = 180 + i * 36; b.line(x, BYY - 10, x, BYY - (i % 5 ? 2 : -8), { w: i % 5 ? 2.4 : 4, prof: 'flat', amp: .3 }); }
  for (const x of [162, 918]) { b.box(x - 10, BYY - 34, 20, 46, { L: 10 }); } b.disc(540, BYY, 13, { col: 'accent', L: 8 }); b.circle(540, BYY, 13, { w: 4 }); }, M);
const blk = (b, x, col, col2) => { b.fill([[x - 118, BYY - 14], [x - 118, BYY - 150], [x + 118, BYY - 150], [x + 118, BYY - 14]], { col, L: 40 }); b.fill([[x + 70, BYY - 150], [x + 118, BYY - 150], [x + 118, BYY - 14], [x + 90, BYY - 14]], { col: col2, L: 20 }); b.rect(x - 118, BYY - 150, 236, 136, { w: 7 }); b.hatch(x - 108, BYY - 140, 60, 110, 4, { dx: 8, dy: 10, col: 'gray' }); };
const fall = T => t => ({ rot: ang(t), a: t < T ? 0 : 1, dy: -520 * (1 - NBX.eio(cl((t - T) / 0.42))) * (1 - 0.0) });
mid.ink(-1, -0.5, b => blk(b, LX, '#d9b56a', '#b9975a'), { pivot: [540, BYY], t1: 0, pen: false, fn: fall(T2) });
mid.ink(-1, -0.5, b => blk(b, RX, '#9fb0bd', '#7b8c9b'), { pivot: [540, BYY], t1: 0, pen: false, fn: fall(T3) });
const num = (T, x) => (g, t) => { if (t < T) return; NBX.roll(g, '6177', x - 14, BYY - 46, cl((t - T - 0.25) / 0.9), { size: 88, font: 'Baloo, Inter' }); };
mid.live(num(T2, LX), { pivot: [540, BYY], t1: 0, fn: fall(T2) }); mid.live(num(T3, RX), { pivot: [540, BYY], t1: 0, fn: fall(T3) });
mid.live((g, t) => {                                                 // the counter: a red runner slides along the line of years
  const u = t < T3 ? cl((t - T2 - 0.5) / Math.max(0.4, (T3 - T2 - 0.9))) * 0.5 : 0.5 + 0.5 * cl((t - T3 - 0.5) / 1.1), a = cl((t - T2 - 0.4) / 0.2); if (a <= 0) return;
  g.save(); g.translate(540, BYY); g.rotate(ang(t)); g.translate(-540, -BYY); const x = 180 + 720 * NBX.eio(u); g.globalAlpha = a; g.strokeStyle = '#b5281f'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(180, BYY + 30); g.lineTo(x, BYY + 30); g.stroke();
  g.fillStyle = '#b5281f'; g.beginPath(); g.moveTo(x, BYY + 14); g.lineTo(x + 16, BYY + 46); g.lineTo(x - 16, BYY + 46); g.closePath(); g.fill(); g.restore(); });
mid.live((g, t) => {
  NBX.tag(g, '1940', 540, 1040, cl((t - 0.2) / 0.3), { to: [540, BYY - 16], size: 52 });
  NBX.arrow(g, [[820, 1010], [880, 920], [790, 860]], cl((t - T3 - 1.3) / 0.5), { w: 8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const p = cl((t - T1 + 0.1) / 0.8); NBX.roll(g, '8113', 500, 830, p, { size: 170, col: 'accent', font: 'Baloo, Inter' });
  const qa = cl((t - T1 - 0.6) / 0.25) * (1 - cl((t - T3 - 1.2) / 0.3)); if (qa > 0) { g.save(); g.globalAlpha = qa; g.font = '800 150px Baloo, Inter'; g.fillStyle = '#1b1b1b'; g.textAlign = 'center'; g.fillText('?', 740 + 4 * Math.sin(t * 5), 826); g.restore(); }
  NBX.ring(g, 500, 772, 240, 108, cl((t - T3 - 1.5) / 0.5), { w: 9 });
  NBX.tag(g, 'ഈജിപ്തിലെ കലണ്ടർ', 420, 1400, cl((t - T2 - 0.2) / 0.3), { size: 44 });
  NBX.ticks(g, 3, 6, t);
}); };

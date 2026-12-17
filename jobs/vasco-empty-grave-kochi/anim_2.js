// TURN · a sick-room at night: a cot, a lantern, a window with the moon. The date rolls in; at the last word the flame goes out.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 43, tone: ['#1f2a3a', 0.6], wipeOut: true, wipeDur: 0.13 });
const OUT = D * 0.8; S.cam([[0, 540, 1060, 1.0], [D, 600, 1100, 1.14]]);
const wall = S.layer(0.8), mid = S.layer(1);
wall.wash({ e: [270, 800, 95, 95] }, '#ead9a0', 0.8, { t0: 0, dur: 0.6 });
wall.ink(-0.5, 0.6, b => { b.rect(150, 670, 240, 270, { w: 8 }); b.line(270, 670, 270, 940, { w: 3.5, prof: 'flat' }); b.line(150, 805, 390, 805, { w: 3.5, prof: 'flat' }); b.line(130, 940, 410, 940, { w: 9, prof: 'flat' }); NBX.moon(b, 270, 800, 56); });
wall.live((g, t) => { for (let i = 0; i < 5; i++) { const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.2 + i * 2)); g.fillStyle = `rgba(250,240,200,${a})`; const x = 175 + ((i * 53) % 190), y = 695 + ((i * 71) % 220); if (Math.hypot(x - 270, y - 800) < 70) continue; g.beginPath(); g.arc(x, y, 3.5, 0, 6.283); g.fill(); } });
mid.ink(-0.3, 0.4, b => b.line(-200, 1360, 1280, 1360, { w: 6 }), { pen: false });
mid.ink(0.1, 1.5, b => {                                                                  // cot with a sleeper under a blanket
  b.line(250, 1250, 860, 1250, { w: 12, prof: 'flat' }); for (const x of [270, 840]) b.line(x, 1250, x, 1360, { w: 11, prof: 'flat' }); b.line(250, 1250, 250, 1130, { w: 11, prof: 'flat' }); b.line(860, 1250, 860, 1190, { w: 10, prof: 'flat' });
  b.fill([[290, 1244], [300, 1196], [380, 1186], [390, 1244]], { col: '#efe6d2', smooth: true }); b.loop([[290, 1244], [300, 1196], [380, 1186], [390, 1244]], { w: 4 });
  b.disc(350, 1176, 30, {}, 32); b.fill([[390, 1246], [400, 1180], [520, 1150], [700, 1166], [800, 1150], [846, 1196], [850, 1246]], { col: '#9a3b2e', a: 0.9, smooth: true }); b.loop([[390, 1246], [400, 1180], [520, 1150], [700, 1166], [800, 1150], [846, 1196], [850, 1246]], { w: 5 });
  b.curve([[430, 1196], [560, 1180], [700, 1200]], { w: 2.6, prof: 'flat', col: 'paper' }); });
let Ln; mid.ink(0.8, 1.5, b => { b.rect(900, 1250, 120, 110, { w: 6 }); b.line(885, 1250, 1035, 1250, { w: 9, prof: 'flat' }); Ln = NBX.lantern(b, 960, 1246, 0.8); }, { pen: false });
mid.live((g, t) => { const on = 1 - cl((t - OUT) / 0.35); NBX.flame(g, Ln.flame[0], Ln.flame[1] + 12, 1.15, t, { glow: 460, a: cl((t - 1.2) / 0.4) * on });
  NBX.steam(g, Ln.flame[0], Ln.flame[1] - 10, 0.8, t, { a: cl((t - OUT) / 0.3) * 0.9, n: 2, h: 190 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '24 · 12 · 1524', 690, 760, cl((t - D * 0.3) / (D * 0.3)), { size: 84, col: 'accent', font: 'Baloo, Inter' });
  NBX.tag(g, 'ക്രിസ്മസ് തലേന്ന്', 700, 850, cl((t - D * 0.62) / 0.3), { size: 46 });
  NBX.ticks(g, 2, 6, t);
}); };

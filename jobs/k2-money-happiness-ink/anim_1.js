// Two desks in one office, a lantern on each. The same raise lands on both the same day: one flame leaps, the other does not move.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 432 });
const B1 = D * 0.154, B2 = D * 0.269, B3 = D * 0.477, B4 = D * 0.669;
S.cam([[0, 540, 1010, 0.94], [B3, 525, 1010, 0.97], [B4, 530, 1010, 0.97], [D, 560, 1010, 0.97]]);
const far = S.layer(0.5), mid = S.layer(1);
const LX = 298, RX = 782, FL = 1300, TOP = FL - 236;
far.wash({ e: [LX, 1000, 240, 250] }, NB.GOLD, 0.34, { t0: B3, dur: 0.9 }); far.wash({ e: [RX, 1020, 230, 240] }, '#5f7f96', 0.24, { t0: B4, dur: 1.2 });
far.ink(-0.2, 0.9, b => { b.rect(410, 660, 260, 200, { w: 5 }); b.line(540, 660, 540, 860, { w: 3, prof: 'flat' }); b.line(410, 760, 670, 760, { w: 3, prof: 'flat' }); b.line(396, 866, 684, 866, { w: 7 }); b.hatch(430, 680, 90, 60, 4, { dx: 30, dy: -30, col: 'pale' }); b.hatch(560, 780, 90, 60, 4, { dx: 30, dy: -30, col: 'pale' }); }, { pen: false });
mid.ink(-0.5, 0.2, b => { b.curve([[-200, FL + 4], [300, FL - 2], [700, FL + 2], [1280, FL - 4]], { w: 6 }); b.hatch(420, FL + 12, 260, 20, 6, { dx: 26, dy: 4, col: 'gray' }); b.line(-200, FL - 34, 1280, FL - 38, { w: 2.2, prof: 'flat', col: 'pale' }); }, { pen: false });
const desk = (b, x, s) => {                                                  // s = +1: drawers on the left
  b.fill([[x - 200, TOP], [x + 200, TOP], [x + 200, TOP + 22], [x - 200, TOP + 22]], { L: 30 }); b.fill([[x - 176, TOP + 22], [x + 176, TOP + 22], [x + 176, TOP + 150], [x - 176, TOP + 150]], { col: '#b5703a', a: 0.85, L: 50 }); b.rect(x - 176, TOP + 22, 352, 128, { w: 6 });
  b.hatch(x - 160, TOP + 34, 300, 100, 9, { dx: 34, dy: 2, col: '#8a552c' }); for (const lx of [-166, 166]) b.line(x + lx, TOP + 150, x + lx * 1.02, FL, { w: 11, prof: 'flat' }); b.line(x - 166, FL - 40, x + 166, FL - 40, { w: 4, prof: 'flat' });
  const dx = x - s * 96; b.rect(dx - 64, TOP + 150, 128, 60, { w: 5 }); b.line(dx - 20, TOP + 180, dx + 20, TOP + 180, { w: 7 });
  const fx = x + s * 128; for (let i = 0; i < 4; i++) { b.box(fx - 52 + (i % 2) * 6, TOP - 14 - i * 13, 96, 11, { col: i % 2 ? '#fbf7ee' : '#d9d2bf', L: 6 }); b.rect(fx - 52 + (i % 2) * 6, TOP - 14 - i * 13, 96, 11, { w: 2.6, prof: 'flat' }); }
};
mid.ink(-1.4, 0.1, b => desk(b, LX, 1)); mid.ink(-1.0, 0.4, b => desk(b, RX, -1));
// the lanterns: the left one hops when the raise comes
const hop = t => { const d = t - B3; return d > 0 && d < 2.0 ? -Math.abs(Math.sin(d * 7.2)) * 70 * Math.exp(-d * 1.1) : 0; }, hm = { pivot: [LX, TOP], t1: -9, boil: false, fn: t => ({ dy: hop(t), rot: 0.06 * Math.sin((t - B3) * 9) * cl((t - B3) * 4) * Math.exp(-Math.max(0, t - B3) * 1.4) }) };
let LA, RA; mid.ink(-0.8, 0.3, b => { LA = NBX.lantern(b, LX - 20, TOP, 0.92); }, hm); mid.ink(-0.5, 0.6, b => { RA = NBX.lantern(b, RX + 20, TOP, 0.92); });
mid.live((g, t) => { const k = NBX.eout(cl((t - B3) / 0.5)); NBX.flame(g, LA.flame[0], LA.flame[1], 0.85 + 1.0 * k, t, { glow: 110 + 200 * k }); }, hm);
mid.live((g, t) => {
  NBX.flame(g, RA.flame[0], RA.flame[1], 0.8, t * 0.6, { glow: 90 });
  for (const [x, i] of [[LX, 0], [RX, 1]]) { const u = cl((t - B2 - 0.05) / 0.55), e = u * u; if (u <= 0) continue;                // the same envelope, the same moment
    g.save(); g.translate(x + (i ? -120 : 120), NBX.mix(560, TOP - 62, e)); g.rotate((1 - e) * (i ? -0.5 : 0.5) + (i ? 0.05 : -0.05)); g.globalAlpha = Math.min(1, u * 5);
    NBX.now(g, b => { b.fill([[-70, -44], [70, -44], [70, 44], [-70, 44]], { col: '#fbf7ee' }); b.poly([[-70, -44], [70, -44], [70, 44], [-70, 44], [-70, -44]], { w: 5 }); b.poly([[-70, -44], [0, 8], [70, -44]], { w: 4 }); b.disc(0, 12, 17, { col: 'accent' }); b.text('₹', 0, 22, { size: 26, font: 'Inter', weight: '800', col: 'paper' }); }, 9 + i); g.restore();
    if (u >= 1) NBX.arrow(g, [[x + (i ? -60 : 180), TOP - 80], [x + (i ? -50 : 190), TOP - 130], [x + (i ? -60 : 180), TOP - 180]], cl((t - B2 - 0.6) / 0.35), { w: 9, head: 26 }); }
  NBX.burst(g, LA.flame[0], LA.flame[1] - 20, 170, cl((t - B3) / 0.5), { n: 12, w: 6, col: '#d9a23a' });
  for (let i = 0; i < 7; i++) { const v = cl((t - B3 - 0.1 - i * 0.07) / 1.2); if (v <= 0 || v >= 1) continue; const a0 = -2.6 + i * 0.36; NBX.coin(g, LA.flame[0] + Math.cos(a0) * 230 * v, LA.flame[1] + Math.sin(a0) * 250 * v + 330 * v * v, 17, t * 9 + i, { a: 1 - v, sym: '' }); }
  const q = cl((t - B4 - 0.5) / 0.4); if (q > 0) { g.save(); g.globalAlpha = q * 0.75; g.fillStyle = 'rgba(40,36,32,0.6)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(RX - 20 + i * 34, TOP - 250, 8 + 2 * Math.sin(t * 3 - i), 0, 6.2832); g.fill(); } g.restore(); }
  NBX.tag(g, 'വിനോദ്', LX, TOP + 90, cl((t - 0.15) / 0.3), { size: 50 }); NBX.tag(g, 'രതീഷ്', RX, TOP + 90, cl((t - 0.6) / 0.3), { size: 50 });
});
far.live((g, t) => NBX.tag(g, 'ഒരേ ഓഫീസ്', 540, 905, cl((t - B1) / 0.3) * (1 - cl((t - B2 - 0.1) / 0.25)), { size: 44 }));
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };

// HOOK · dusk over a sandstone village, already inked at frame 1. A line of lanterns walks out into the dunes and the window lights go dark one by one.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 111, tone: ['#2a2434', 0.55] });
S.cam([[0, 500, 1040, 1.0], [1.3, 540, 1070, 1.05, 'out'], [D, 580, 1080, 1.08]]);
const sky = S.layer(0.2), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [540, 900, 600, 120] }, '#d9773a', 0.4, { t0: -1, dur: 0.6, blur: 30 }); sky.wash({ e: [800, 720, 80, 80] }, '#ead9a0', 0.8, { t0: -1, dur: 0.6 });
far.ridge(1090, 90, 'rgba(150,110,70,0.4)', { seed: 7, t0: -1, freq: 260 });
mid.wash({ e: [540, 1290, 640, 90] }, NB.BROWN, 0.35, { t0: -1, dur: 0.6 });
mid.ink(-2.4, 0.3, b => NBX.mudCity(b, 430, 1260, 0.85, { wall: '#e3c58f' }));
const WN = [[150, 1130], [215, 1180], [300, 1160], [390, 1140], [470, 1190], [560, 1150], [640, 1185], [720, 1195]];
mid.live((g, t) => { WN.forEach(([x, y], i) => { const a = 1 - cl((t - 0.6 - i * (D * 0.09)) / 0.25); if (a > 0) { g.fillStyle = `rgba(245,190,80,${0.95 * a * (0.85 + 0.15 * Math.sin(t * 9 + i))})`; g.fillRect(x - 7, y - 11, 14, 22); NB.glow(g, x, y, 46, 'rgba(245,190,80,0.5)', a); } });
  for (let i = 0; i < 6; i++) { const u = cl((t - 0.2 - i * 0.12) / (D * 1.1)), x = 640 - i * 62 + 520 * u, y = 1320 + 50 * u, a = cl((t - 0.1 - i * 0.12) / 0.3) * cl((1080 - x) / 80); if (a <= 0) continue; const stp = Math.abs(Math.sin(t * 6 + i)); g.globalAlpha = a; let P; NBX.now(g, b => { P = NBX.person(b, x, y - stp * 3, 150 - i * 4, { pose: 'carry', kind: i % 2 ? 'woman' : undefined, stride: stp }); }, 5 + i); NBX.flame(g, P.hand[0] + 4, P.hand[1] + 16, 0.5, t + i, { glow: 150 }); g.globalAlpha = 1; } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഒരു രാത്രി', 300, 760, cl((t - 0.2) / 0.3), { size: 56 });
  NBX.stamp(g, 'ആരും തിരിച്ചു വന്നില്ല', 560, 900, t, 2.5, { size: 58, rot: -0.05 });
  NBX.ticks(g, 0, 6, t);
}); };

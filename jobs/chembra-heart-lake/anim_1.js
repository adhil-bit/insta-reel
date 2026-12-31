// Wide postcard: Chembra stands above layered Wayanad ridges; a red marker climbs the height scale while 2,100 m rolls in; a level line shows nothing else reaches it; tea rows unroll below and mist drifts in above.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#6f8f5a', SLATE = '#4f7896', LEAF = '#3f5f3a', B1 = D * 0.152, B2 = D * 0.462, B3 = D * 0.738;
const PK = [[-260, 1250], [-60, 1180], [80, 1100], [170, 1090], [250, 1010], [330, 940], [380, 850], [420, 842], [462, 856], [520, 930], [580, 960], [640, 1030], [720, 1060], [800, 1130], [900, 1160], [1300, 1260]];
const S = NBX.scene({ seed: 502 });
S.cam([[0, 600, 1010, 1.07], [B2, 545, 1030, 1.0], [D, 520, 1060, 1.04]]);
const sky = S.layer(0.15), far = S.layer(0.4), mid = S.layer(0.8), fg = S.layer(1);
sky.wash({ e: [200, 760, 100, 100] }, NB.GOLD, 0.36, { t0: 0, dur: 0.8 });
sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 700, speed: 26 }));
far.ridge(1060, 170, 'rgba(79,120,150,0.2)', { seed: 21, freq: 330, t0: -1, dur: 0.5 });
far.ridge(1150, 110, 'rgba(79,120,150,0.26)', { seed: 8, freq: 240, t0: -1, dur: 0.5 });
mid.wash({ p: [...PK, [1300, 1500], [-260, 1500]] }, SAGE, 0.4, { t0: -0.6, dur: 0.8, blur: 14 });
mid.ink(-0.9, 0.8, b => {
  b.curve(PK, { w: 8 });
  b.curve([[420, 842], [410, 930], [350, 1010], [300, 1110]], { w: 3.2, col: 'gray' }); b.curve([[462, 856], [480, 960], [560, 1050], [600, 1150]], { w: 3.2, col: 'gray' }); b.curve([[250, 1010], [230, 1080], [160, 1170]], { w: 3, col: 'gray' }); b.curve([[640, 1030], [650, 1100], [720, 1180]], { w: 3, col: 'gray' });
  for (const [x, y, s] of [[424, 868, 1], [452, 892, 0.7], [398, 902, 0.7]]) { b.push(x, y, s); b.fill([[-20, 6], [-9, -14], [13, -16], [24, 4]], { col: '#8d8a80', L: 6 }); b.poly([[-20, 6], [-9, -14], [13, -16], [24, 4]], { w: 3.2 }); b.pop(); }
  for (let i = 0; i < 46; i++) { const x = 60 + b.R() * 800, y = 1010 + b.R() * 220; if (y < 850 + Math.abs(x - 430) * 0.62) continue; const l = 8 + b.R() * 10; b.line(x, y, x + (b.R() - .5) * 8, y - l, { w: 2.3, prof: 'tip', col: i % 3 ? LEAF : 'gray', amp: .3 }); }
  for (const [x, y, r] of [[300, 1130, 22], [334, 1118, 28], [372, 1132, 24], [604, 1178, 22], [640, 1166, 28], [680, 1180, 22]]) { b.disc(x, y, r, { col: LEAF, a: 0.85, L: 5 }, r * .8); b.arc(x, y, r, 3.4, 6.1, { w: 2.4, prof: 'flat' }, r * .8); }
});
// the height scale
mid.ink(B1 - 0.5, B1 + 0.3, b => { b.line(850, 1262, 850, 836, { w: 6, prof: 'flat' }); for (let i = 0; i <= 21; i++) { const y = 1260 - i * 20; b.line(850, y, i % 5 ? 836 : 820, y, { w: i % 5 ? 2.6 : 4.5, prof: 'flat', amp: .3 }); } b.line(826, 1262, 874, 1262, { w: 6, prof: 'flat' }); }, { ghost: 0, pen: false });
mid.live((g, t) => {
  const m = NBX.eio(cl((t - B1) / Math.max(0.8, (B2 - B1) * 0.75))), my = 1260 - 420 * m, a = cl((t - B1 + 0.1) / 0.2); if (a > 0) { g.save(); g.globalAlpha = a; g.strokeStyle = '#b5281f'; g.fillStyle = '#b5281f'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(850, 1260); g.lineTo(850, my); g.stroke(); g.beginPath(); g.moveTo(862, my); g.lineTo(902, my - 19); g.lineTo(902, my + 19); g.closePath(); g.fill(); g.restore(); }
  const lv = cl((t - B2) / 0.7); if (lv > 0) { g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([16, 13]); g.beginPath(); g.moveTo(838, 840); g.lineTo(838 - 400 * NBX.eio(lv), 840); g.stroke(); g.restore(); }
  // a flag on the summit
  const f = cl((t - B2 - 0.5) / 0.3); if (f > 0) { const e = NBX.back(f), w = Math.sin(t * 5) * 5; g.save(); g.translate(421, 840); g.scale(1, e); g.strokeStyle = NB.style.ink; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -92); g.stroke(); g.fillStyle = NB.style.accent; g.beginPath(); g.moveTo(2, -92); g.quadraticCurveTo(30, -100 + w, 60, -76 + w * 0.6); g.quadraticCurveTo(30, -66 - w, 2, -58); g.closePath(); g.fill(); g.restore(); }
  NBX.tag(g, 'ചെമ്പ്ര', 230, 850, cl((t - 0.3) / 0.3), { size: 56, to: [392, 870] });
});
mid.wash({ e: [620, 950, 380, 46] }, '#f1ece0', 0.86, { t0: B3 + 0.1, dur: 1.2, blur: 26, flat: true, m: { drift: 60, hz: 0.14 } });
mid.wash({ e: [260, 1000, 300, 36] }, '#f1ece0', 0.8, { t0: B3 + 0.4, dur: 1.2, blur: 24, flat: true, m: { drift: -50, hz: 0.17, phase: 2 } });
fg.wash({ r: [-300, 1262, 1800, 210] }, '#55803f', 0.4, { t0: B3 - 0.2, dur: 0.9, blur: 16 });
fg.ink(-0.4, 0.5, b => NBX.ground(b, -260, 1340, 1262, { tufts: 7, stones: 2 }), { pen: false });
for (let r = 0; r < 4; r++) fg.ink(B3 + r * 0.14, B3 + 0.5 + r * 0.14, b => { const sp = 44 + r * 6, rr = 16 + r * 2.4; for (let x = -260 + r * 19; x <= 1330; x += sp) { const y = 1300 + r * 36 + Math.sin(x / 260 + r) * 9; b.disc(x, y, rr, { col: r % 2 ? '#4c7a3a' : '#3f6a34', a: 0.9, L: 3 }, rr * .62); b.arc(x, y, rr, 3.3, 6.15, { w: 2.6, prof: 'flat', amp: .4, col: '#24381f' }, rr * .62); } }, { ghost: 0 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '2,100 m', 670, 760, cl((t - B1) / Math.max(0.8, (B2 - B1) * 0.75)), { size: 104, col: 'accent', font: 'Baloo, Inter' });
  NBX.tag(g, 'ഏകദേശം', 330, 728, cl((t - B1 + 0.1) / 0.3), { size: 44 });
  NBX.stamp(g, 'ഏറ്റവും ഉയർന്ന', 668, 915, t, B2 + 0.9, { size: 42, rot: -0.03 });
  NBX.tag(g, 'തേയിലത്തോട്ടം', 650, 1250, cl((t - B3 - 0.5) / 0.3), { size: 46 });
  NBX.ticks(g, 1, 6, t);
}); };

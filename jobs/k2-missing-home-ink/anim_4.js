// The 2008 study: an eraser rubs the house off the paper ("imagine it never happened"); then the brush draws it again, this time in colour.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const TE = '#b5623f', B1 = D * 0.146, B2 = D * 0.715, E0 = B1 + 0.2, E1 = D * 0.43, R0 = D * 0.46, R1 = D * 0.66;
const S = NBX.scene({ seed: 315 });
S.cam([[0, 540, 1095, 1.0], [E1, 540, 1105, 1.03], [D, 548, 1122, 1.07]]);
const far = S.layer(0.45), mid = S.layer(1);
const HX = 540, HY = 1300, HS = 1.22;
far.wash({ e: [800, 830, 84, 84] }, NB.GOLD, 0.6, { t0: R0 + 0.3, dur: 1.2 }); far.wash({ e: [540, 1100, 430, 230] }, NB.GOLD, 0.26, { t0: R0 + 0.5, dur: 1.4 });
far.ridge(1190, 70, 'rgba(90,110,90,0.22)', { seed: 12, t0: -1 });
mid.wash({ e: [540, 1330, 520, 46] }, NB.GREEN, 0.32, { t0: R0 + 0.6, dur: 1.2 });
mid.ink(-0.5, 0.4, b => NBX.ground(b, -200, 1280, 1302, { tufts: 5, stones: 2 }), { pen: false });
mid.ink(-1, 0, b => NBX.house(b, HX, HY, HS, { roof: 'rgba(40,36,32,0.55)' }), { boil: false, pen: false, fn: t => ({ a: 0.2 * cl((t - E0) / 0.5) * (1 - cl((t - R0) / 0.8)) }) });      // the pale trace that the eraser leaves
const eu = t => NBX.eio(cl((t - E0) / (E1 - E0))), ex = t => NBX.mix(150, 960, eu(t)), ey = t => 1090 + 170 * Math.sin(eu(t) * Math.PI * 7);
mid.live((g, t) => { const u = eu(t); if (u >= 1) return; g.save(); const x = ex(t); g.beginPath(); g.moveTo(x - 10, 600); for (let y = 600; y <= 1320; y += 40) g.lineTo(x - 10 + ((y / 40) % 2 ? 26 : -8), y); g.lineTo(1400, 1320); g.lineTo(1400, 600); g.closePath(); g.clip(); NBX.now(g, b => NBX.house(b, HX, HY, HS), 7); g.restore();
  if (u > 0) { const R = NBX.rng(5); g.save(); g.fillStyle = 'rgba(60,54,48,0.55)'; for (let i = 0; i < 40; i++) { const px = 180 + R() * 760, ph = cl((x - px) / 160), py = 1000 + R() * 240 + ph * 60; if (px > x || ph >= 1) continue; g.globalAlpha = 1 - ph; g.fillRect(px, Math.min(py, 1296), 9, 3.5); } g.restore(); } });
mid.ink(R0, R1, b => NBX.house(b, HX, HY, HS, { roof: TE, wall: '#ecd9a6' }), { ghost: 0 });
mid.ink(R1 - 0.5, R1 + 0.3, b => NBX.palm(b, 935, 1300, 0.6, { lean: 50, flip: true, leaf: '#55703f', trunk: '#6f5231' }), { ghost: 0, pivot: [935, 1300], sway: 0.016, hz: 0.5 });
mid.live((g, t) => { const u = eu(t), a = cl((t - E0 + 0.5) / 0.3) * (1 - cl((t - E1 - 0.1) / 0.3)); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(ex(t), ey(t)); g.rotate(-0.5 + 0.25 * Math.sin(u * Math.PI * 7));
  g.fillStyle = '#d7907e'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.roundRect(-86, -44, 172, 88, 14); g.fill(); g.stroke(); g.fillStyle = '#5f7f95'; g.beginPath(); g.rect(-40, -44, 96, 88); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-24, -20); g.lineTo(40, -20); g.stroke(); g.restore(); });
mid.live((g, t) => { NBX.ring(g, 540, 1108, 372, 236, cl((t - B2 - 0.1) / 0.6), { w: 9 });
  NBX.tag(g, 'സംഭവിച്ചേയില്ല', 350, 1392, cl((t - E0 - 0.6) / 0.3) * (1 - cl((t - R0 - 0.2) / 0.3)), { size: 50 });
  NBX.tag(g, 'സന്തോഷം കൂടി', 640, 1392, cl((t - R1 + 0.3) / 0.3), { size: 52, rot: 0.02 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '2008', 250, 716, cl((t - 0.05) / 0.9), { size: 112 }); NBX.tag(g, 'പഠനം', 520, 684, cl((t - 0.6) / 0.3), { size: 50 });
  NBX.birds(g, t, { n: 3, y: 640, speed: 34, a: cl((t - R1) / 0.5) });
  NBX.ticks(g, 4, 6, t);
}); };

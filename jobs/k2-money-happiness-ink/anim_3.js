// TRUTH · income runs left to right, happiness is height. Most lanterns climb the long hill and keep climbing; on the lower path a few reach a ledge and go on level.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 434, wipeIn: true, wipeDur: 0.13 });
const B1 = D * 0.092, B2 = D * 0.342, B3 = D * 0.63;
S.cam([[0, 520, 1100, 0.93], [B2, 540, 1105, 0.9], [B3, 550, 1108, 0.9], [D, 560, 1108, 0.92]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [820, 720, 170, 60] }, '#7d8a94', 0.18, { t0: 0, dur: 1, m: { drift: 24, hz: 0.15 } }); sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 690, speed: 26 }));
far.ridge(1130, 90, 'rgba(95,127,150,0.22)', { seed: 8, freq: 260 });
const HI = [[60, 1296], [200, 1240], [340, 1160], [480, 1070], [620, 985], [760, 900], [900, 815], [1040, 740], [1200, 670]], LO = [[60, 1330], [180, 1300], [300, 1262], [400, 1228], [480, 1206], [560, 1198], [760, 1196], [960, 1196], [1200, 1196]];
const at = (P, u) => { const k = cl(u) * (P.length - 1), j = Math.min(P.length - 2, Math.floor(k)), f = k - j; return [NBX.mix(P[j][0], P[j + 1][0], f), NBX.mix(P[j][1], P[j + 1][1], f)]; };
mid.wash({ p: [...HI, [1200, 1340], [60, 1340]] }, '#8fa07a', 0.42, { t0: -0.4, dur: 1.0, blur: 14 }); mid.wash({ p: [...LO, [1200, 1345], [60, 1345]] }, '#5f7f96', 0.4, { t0: 0.2, dur: 1.0, blur: 10 });
mid.ink(-0.9, 0.5, b => { b.curve(HI, { w: 7 }); for (let i = 1; i < 8; i++) { const [x, y] = at(HI, i / 8 + 0.03); for (const d of [-8, 0, 8]) b.curve([[x + d * 0.4, y + 2], [x + d * 0.8, y - 14], [x + d * 1.6, y - 26]], { w: 3, prof: 'tip', amp: 0.5 }); }
  b.hatch(420, 1100, 560, 60, 12, { dx: 22, dy: -13, col: 'gray' }); b.hatch(700, 960, 320, 80, 8, { dx: 22, dy: -13, col: 'gray' });
  for (const [x, y, s] of [[905, 812, 1], [690, 942, 0.7]]) { b.line(x, y, x, y - 60 * s, { w: 5 }); b.fill([[x - 30 * s, y - 50 * s], [x - 12 * s, y - 104 * s], [x + 18 * s, y - 112 * s], [x + 34 * s, y - 62 * s]], { col: '#6f8a5e', smooth: true, L: 14 }); b.loop([[x - 30 * s, y - 50 * s], [x - 12 * s, y - 104 * s], [x + 18 * s, y - 112 * s], [x + 34 * s, y - 62 * s]], { w: 4 }); } });
mid.ink(-0.3, 1.0, b => { b.curve(LO, { w: 7 }); b.hatch(600, 1210, 380, 16, 8, { dx: 24, dy: 3, col: 'gray' }); for (const x of [700, 880]) b.arc(x, 1214, 14, 3.14, 6.28, { w: 3, prof: 'flat' }, 7); });
// income grows to the right: one note, two, a bundle
mid.ink(0.3, 1.3, b => { for (const [x, n] of [[170, 1], [520, 2], [860, 3]]) for (let i = n - 1; i >= 0; i--) { const xx = x + i * 12, yy = 1378 - i * 10; b.box(xx - 52, yy - 26, 104, 52, { col: '#dcebd0', L: 10 }); b.rect(xx - 52, yy - 26, 104, 52, { w: 3.5 }); if (!i) b.text('₹', xx, yy + 13, { size: 36, font: 'Inter', weight: '800', L: 6 }); } }, { pen: false });
function lamp(g, x, y, s, t, glow, col) { g.save(); const r = 46 * s * glow; if (glow > 0.05) { const gl = g.createRadialGradient(x, y - 22 * s, 2, x, y - 22 * s, r * 2.2); gl.addColorStop(0, `rgba(${col},0.62)`); gl.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gl; g.fillRect(x - r * 2.2, y - 22 * s - r * 2.2, r * 4.4, r * 4.4); }
  g.fillStyle = NB.style.ink; g.strokeStyle = NB.style.ink; g.lineWidth = 3.5 * s; g.fillRect(x - 13 * s, y - 8 * s, 26 * s, 8 * s); g.fillRect(x - 11 * s, y - 46 * s, 22 * s, 6 * s); g.beginPath(); g.moveTo(x - 11 * s, y - 8 * s); g.quadraticCurveTo(x - 20 * s, y - 26 * s, x - 9 * s, y - 42 * s); g.moveTo(x + 11 * s, y - 8 * s); g.quadraticCurveTo(x + 20 * s, y - 26 * s, x + 9 * s, y - 42 * s); g.stroke(); g.beginPath(); g.arc(x, y - 48 * s, 15 * s, 3.3, 6.1); g.stroke();
  g.restore(); NBX.flame(g, x, y - 12 * s, 0.42 * s * (0.5 + glow * 0.7), t + x, { glow: 0 }); }
mid.live((g, t) => {
  for (let i = 0; i < 7; i++) { const a = cl((t - B2 + 0.2 - i * 0.12) / 0.4); if (a <= 0) continue; const u = ((i / 7 + (t - B2) * 0.05) % 1 + 1) % 1, [x, y] = at(HI, 0.03 + u * 0.8); g.globalAlpha = a * Math.min(1, u * 14, (1 - u) * 10); lamp(g, x, y - 4 + Math.sin(t * 5 + i * 2) * 2.5, 1.05, t, 0.45 + u * 1.15, '240,170,60'); }
  for (let i = 0; i < 3; i++) { const a = cl((t - B3 + 0.3 - i * 0.15) / 0.4); if (a <= 0) continue; const u = ((i / 3 + (t - B3) * 0.055) % 1 + 1) % 1, [x, y] = at(LO, 0.03 + u * 0.8), h = cl((1330 - y) / 134); g.globalAlpha = a * Math.min(1, u * 14, (1 - u) * 10); lamp(g, x, y - 4, 1.05, t * 0.5, 0.25 + h * 0.3, '150,175,200'); }
  g.globalAlpha = 1;
  const lv = cl((t - B3 - 0.9) / 1.0); if (lv > 0) { g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 6; g.lineCap = 'round'; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(560, 1120); g.lineTo(560 + 470 * NBX.eio(lv), 1120); g.stroke(); g.restore(); }
  NBX.arrow(g, [[320, 1080], [480, 950], [640, 890]], cl((t - B2 - 0.5) / 0.8), { w: 8 });
  NBX.tag(g, 'മിക്കവരുടെയും സന്തോഷം', 420, 830, cl((t - B2 - 0.3) / 0.3), { size: 44 });
  NBX.tag(g, 'ഒരു പരിധി', 600, 1290, cl((t - B3 - 0.6) / 0.3), { size: 46, to: [556, 1200], lineCol: 'accent' });
});
// "they sat down together": the white chalk and the yellow chalk from the slate now lie side by side under the year
mid.ink(B1 - 0.2, B1 + 0.5, b => { for (const [dx, col, r] of [[0, '#f3efe4', -0.12], [44, '#e3b450', 0.1]]) { b.push(430 + dx, 730, 1, r); b.fill([[-15, -50], [15, -50], [15, 50], [-15, 50]], { col, L: 10 }); b.poly([[-15, -50], [15, -50], [15, 50], [-15, 50], [-15, -50]], { w: 3.5 }); b.pop(); } }, { ghost: 0, pen: false });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '2023', 250, 690, cl((t - B1 + 0.2) / 0.9), { size: 96, font: 'Baloo, Inter', col: 'accent' });
  NBX.ticks(g, 3, 6, t);
}); };

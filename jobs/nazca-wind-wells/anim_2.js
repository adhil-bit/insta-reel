// Cut-away, wide: a cracked dry surface under a hard sun; below it the ground holds water; the pen runs a long stone-lined tunnel through the earth and water follows it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.217, B2 = D * 0.547, OCH = '#d9b676', SLATE = '#3f6b86', GY = 905;
const TY = x => 1150 + (x - 540) * 0.035;                    // tunnel roof line (falls gently to the left)
const TW = 1.5;                                              // seconds the pen takes to run the tunnel
const S = NBX.scene({ seed: 413 });
S.cam([[0, 560, 960, 1.03], [B1, 560, 1010, 1.02], [B2, 640, 1040, 1.03], [D, 470, 1050, 1.04]]);
const sky = S.layer(0.3), mid = S.layer(1);
sky.wash({ e: [800, 720, 120, 120] }, '#e0a23c', 0.55, { t0: -1, dur: 0.6, blur: 26, m: { breathe: 0.05, hz: 0.5 } });
sky.wash({ e: [800, 720, 300, 190] }, '#e9c276', 0.3, { t0: -1, dur: 0.6, blur: 40 });
sky.ink(-1.5, -0.2, b => { b.circle(800, 720, 84, { w: 4.5, col: '#b9772a' }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.2; b.line(800 + Math.cos(a) * 104, 720 + Math.sin(a) * 104, 800 + Math.cos(a) * (128 + (i % 2) * 16), 720 + Math.sin(a) * (128 + (i % 2) * 16), { w: 3.5, col: '#b9772a', prof: 'tip', amp: .5 }); } }, { pen: false, pivot: [800, 720], fn: t => ({ rot: t * 0.05 }) });
mid.wash({ r: [-400, GY + 6, 1900, 640] }, OCH, 0.46, { t0: -1, dur: 0.5, blur: 18 });
mid.wash({ r: [-400, 1255, 1900, 300] }, SLATE, 0.5, { t0: B1 - 0.1, dur: 1.3, blur: 26 });
mid.wash({ e: [1010, 1200, 330, 150] }, SLATE, 0.42, { t0: B1 + 0.2, dur: 1.3, blur: 30 });
// the dry surface: ground line, mud cracks, a dead shrub, stones; strata and pebbles in the cut
mid.ink(-2, -0.2, b => {
  b.curve([[-400, GY + 4], [0, GY - 2], [400, GY + 3], [800, GY - 3], [1500, GY + 2]], { w: 7 });
  for (let i = 0; i < 15; i++) { const x = -300 + i * 118 + b.R() * 30; b.poly([[x, GY + 2], [x + 10 - b.R() * 20, GY + 30], [x + 18 - b.R() * 30, GY + 54 + b.R() * 24]], { w: 3, prof: 'tip', amp: .6 }); if (i % 2) b.poly([[x + 4, GY + 30], [x + 34, GY + 44]], { w: 2.2, prof: 'tip', amp: .4 }); }
  b.push(250, GY, 1); for (const [dx, dy, k] of [[-44, -92, 1], [-8, -120, 1], [40, -96, 1], [-70, -40, .6], [66, -50, .6]]) { b.curve([[0, 0], [dx * .4, dy * .5], [dx, dy]], { w: 5 * k, prof: 'tip' }); b.curve([[dx * .5, dy * .6], [dx * .9, dy * .62], [dx * 1.3, dy * .9]], { w: 2.6, prof: 'tip' }); } b.pop();
  for (const [x, r] of [[80, 16], [470, 12], [520, 20], [1010, 14]]) { b.disc(x, GY - r * .45, r, { col: '#cdbb9c', L: 5 }, r * .6); b.arc(x, GY - r * .45, r, 0, TAU, { w: 2.6, prof: 'flat' }, r * .6); }
  for (const yy of [990, 1070]) b.curve([[-400, yy + 8], [100, yy - 6], [560, yy + 6], [1000, yy - 4], [1500, yy + 6]], { w: 2.4, col: '#8c6a3e', prof: 'flat', dash: [30, 16] });
  for (let i = 0; i < 46; i++) { const x = -300 + b.R() * 1700, y = 950 + b.R() * 180; b.arc(x, y, 6 + b.R() * 9, b.R() * 6, b.R() * 6 + 3.6, { w: 2.2, col: '#8c6a3e', prof: 'flat', amp: .5 }, 5 + b.R() * 4); }
  for (let i = 0; i < 34; i++) { const x = -300 + b.R() * 1700, y = 1290 + b.R() * 170; b.arc(x, y, 8 + b.R() * 12, 0, TAU, { w: 2.2, col: '#2f5268', prof: 'flat', amp: .5 }, 6 + b.R() * 6); }
}, { pen: false });
// the tunnel: paper-white bore, cobble lining on roof and floor
const tunnel = (b, x0, x1) => { const n = Math.round((x1 - x0) / 40);
  b.fill([[x1, TY(x1)], [x0, TY(x0)], [x0, TY(x0) + 74], [x1, TY(x1) + 74]], { col: '#f4ecd8', L: 200 });
  b.line(x1, TY(x1), x0, TY(x0), { w: 6.5 }); b.line(x1, TY(x1) + 74, x0, TY(x0) + 74, { w: 6.5 });
  for (let i = 0; i < n; i++) { const x = x1 - (i + .5) * 40, w = 17 + (i * 5 % 5); for (const dy of [-13, 87]) { b.disc(x, TY(x) + dy, w, { col: i % 3 ? '#cdbb9c' : '#a89474', L: 6 }, 11); b.arc(x, TY(x) + dy, w, 0, TAU, { w: 2.4, prof: 'flat', amp: .4 }, 11); } } };
mid.ink(B2, B2 + TW, b => tunnel(b, -420, 1500), { ghost: 0 });
mid.live((g, t) => {
  // heat shimmer over the dry ground
  g.strokeStyle = 'rgba(160,110,50,0.45)'; g.lineCap = 'round'; g.lineWidth = 3;
  for (let i = 0; i < 7; i++) { const x = 60 + i * 150, ph = (t * 0.35 + i * 0.37) % 1; g.globalAlpha = Math.sin(PI * ph) * 0.8; g.beginPath(); for (let k = 0; k <= 8; k++) { const y = GY - 20 - ph * 60 - k * 9, xx = x + Math.sin(k * 1.2 + t * 3 + i) * 7; k ? g.lineTo(xx, y) : g.moveTo(xx, y); } g.stroke(); }
  g.globalAlpha = 1;
  // ground water: slow drifting dashes, a soft pulse when it is named
  NBX.water(g, -300, 1400, 1275, 1460, t, { n: 20, a: cl((t - B1 - 0.2) / 0.6), col: '#e8f1f5' });
  // water follows the pen through the tunnel, right to left
  const p = cl((t - B2 - 0.35) / (TW + 0.2)); if (p > 0) { const xl = 1500 - 1920 * p; g.save(); g.beginPath(); g.moveTo(1500, TY(1500) + 34); g.lineTo(xl, TY(xl) + 34); g.lineTo(xl, TY(xl) + 71); g.lineTo(1500, TY(1500) + 71); g.closePath(); g.fillStyle = SLATE; g.globalAlpha = 0.92; g.fill();
    g.globalAlpha = 1; g.strokeStyle = 'rgba(240,248,252,0.85)'; g.lineWidth = 3.5; for (let i = 0; i < 16; i++) { const x = 1500 - ((t * 150 + i * 122) % 1920); if (x < xl + 10) continue; g.beginPath(); g.moveTo(x, TY(x) + 46 + (i % 2) * 12); g.quadraticCurveTo(x - 22, TY(x) + 40 + (i % 2) * 12, x - 46, TY(x) + 46 + (i % 2) * 12); g.stroke(); }
    g.fillStyle = '#f4f8fa'; for (let i = 0; i < 4; i++) { g.globalAlpha = p < 1 ? 0.9 : 0; g.beginPath(); g.arc(xl + 6 + i * 9, TY(xl) + 40 + (i * 13 % 26) + 4 * Math.sin(t * 20 + i), 5 - i * 0.6, 0, TAU); g.fill(); } g.restore(); }
  NBX.tag(g, 'തുരങ്കം', 330, 1030, cl((t - B2 - TW * 0.8) / 0.3), { to: [380, TY(380) + 30], size: 58, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'വെള്ളം', 740, 1370, cl((t - B1 - 0.3) / 0.3), { size: 58, lineCol: 'accent' });
  NBX.tag(g, 'മഴ അപൂർവ്വം', 330, 700, cl((t - 0.25) / 0.3), { size: 52 });
  NBX.ticks(g, 2, 6, t);
}); };

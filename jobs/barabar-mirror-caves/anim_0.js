// HOOK · A huge granite whaleback with one tiny doorway is on the paper at frame 1. A magnified detail of the wall inside pops out: a lamp flame and its reflection in the stone. Then 2200 rolls up with a red question mark.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const GY = 1345, T1 = D * 0.214, T2 = D * 0.612, DX = 400, LX = 762, LY = 835, LR = 150;
const HILL = [[30, GY], [58, 1200], [130, 1062], [270, 952], [450, 897], [640, 907], [815, 978], [940, 1092], [1012, 1236], [1046, GY]];
const DOOR = [[DX - 40, GY - 2], [DX - 33, GY - 150], [DX + 33, GY - 150], [DX + 40, GY - 2]];
const S = NBX.scene({ seed: 411 });
S.cam([[0, 540, 1040, 1.0], [T1, 528, 1046, 1.03], [T1 + 0.9, 556, 1034, 1.05, 'out'], [D, 564, 1030, 1.08]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [250, 830, 240, 150] }, NB.GOLD, 0.24, { t0: -1, dur: 0.6, blur: 30, m: { breathe: 0.03, hz: 0.3 } });
sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 700, speed: 24, x0: 380, s: 0.8 }));
far.ridge(1300, 56, 'rgba(110,122,100,0.3)', { seed: 5, t0: -1, dur: 0.5, freq: 260 });
mid.wash({ e: [540, GY + 34, 640, 46] }, '#b9a06a', 0.4, { t0: -1, dur: 0.5 }); mid.wash({ e: [640, 1100, 420, 230] }, '#5f7a8a', 0.16, { t0: -1, dur: 0.5, blur: 30 });
far.ink(-2, -0.5, b => { const h = [[690, 1300], [760, 1215], [880, 1172], [1010, 1180], [1120, 1230], [1180, 1300]]; b.fill(h, { col: '#b4b6b4', a: 0.7, L: 30 }); b.curve(h, { w: 4, col: 'gray' }); }, { pen: false });
// the whaleback: one smooth mass of granite, lit crown, shadowed belly, sheeting joints and water stains
mid.ink(-2.6, 0.1, b => {
  b.fill([...HILL, [1046, GY + 6], [30, GY + 6]], { col: '#9aa0a6', L: 140 });
  b.fill([[140, 1070], [270, 962], [450, 906], [640, 916], [812, 986], [700, 990], [520, 968], [330, 1010], [200, 1110]], { col: '#cfd0c8', a: 0.85, smooth: true, L: 40 });
  b.fill([[62, 1226], [36, GY], [1040, GY], [1008, 1256], [900, 1300], [540, 1316], [200, 1300]], { col: '#5d6470', a: 0.4, smooth: true, L: 40 });
  b.curve(HILL, { w: 9 });
  b.curve([[140, 1180], [290, 1050], [465, 992], [640, 1002], [805, 1076], [912, 1190]], { w: 3.6, col: 'gray', prof: 'flat' }); b.curve([[96, 1250], [190, 1120], [290, 1050]], { w: 2.6, col: 'gray', prof: 'flat' });
  b.curve([[560, 1120], [700, 1140], [840, 1200], [920, 1290]], { w: 2.6, col: 'gray', prof: 'flat' });
  b.curve([[110, 1290], [200, 1200], [300, 1150]], { w: 2.6, col: 'gray', prof: 'flat' });
  for (const [x, y0, y1, d] of [[226, 990, 1180, -22], [330, 935, 1110, -10], [520, 902, 1130, 6], [585, 906, 1040, 4], [690, 930, 1170, 16], [846, 1006, 1230, 28], [930, 1100, 1280, 24]]) { b.curve([[x, y0], [x + d * 0.4, (y0 + y1) / 2], [x + d, y1]], { w: 9, col: 'rgba(60,62,70,0.16)', prof: 'tip', amp: 2 }); b.curve([[x + 5, y0], [x + 4 + d * 0.4, (y0 + y1) / 2], [x + 3 + d, y1 - 40]], { w: 2.4, col: 'gray', prof: 'tip', amp: 1.2 }); }
  b.hatch(170, 1150, 760, 170, 46, { dx: 5, dy: 3, col: 'gray', w: 3 }); b.hatch(300, 960, 480, 150, 26, { dx: 4, dy: 2, col: 'pale', w: 3 });
  b.hatch(90, 1270, 200, 56, 9, { dx: 14, dy: 10, col: 'gray', w: 2.6 }); b.hatch(820, 1250, 170, 70, 9, { dx: -14, dy: 10, col: 'gray', w: 2.6 });
}, { pen: false });
// the doorway (slightly trapezoid, a recessed frame) and, far right, a second one with a curved arch
mid.ink(-1.2, 0.15, b => {
  const fr = [[DX - 58, GY - 2], [DX - 49, GY - 172], [DX + 49, GY - 172], [DX + 58, GY - 2]];
  b.fill(fr, { col: '#77736d', L: 20 }); b.poly(fr, { w: 5 }); b.fill(DOOR, { L: 30 }); b.line(DX - 49, GY - 172, DX - 33, GY - 150, { w: 2.6, prof: 'flat' }); b.line(DX + 49, GY - 172, DX + 33, GY - 150, { w: 2.6, prof: 'flat' });
  const ar = []; for (let i = 0; i <= 12; i++) { const a = PI + PI * i / 12; ar.push([826 + Math.cos(a) * 26, GY - 74 + Math.sin(a) * 30]); }
  b.fill([[800, GY - 2], ...ar, [852, GY - 2]], { col: '#2b2420', a: 0.82, L: 14 }); b.curve([[792, GY - 2], [792, GY - 78], [808, GY - 112], [826, GY - 118], [844, GY - 112], [860, GY - 78], [860, GY - 2]], { w: 3.5, prof: 'flat' });
}, { pen: false });
// ground, boulders, dry grass: the brush is still finishing these at frame 1
mid.ink(-0.5, 1.1, b => {
  NBX.ground(b, -200, 1300, GY + 2, { tufts: 7, stones: 4 });
  for (const [x, r] of [[130, 34], [196, 20], [930, 30], [990, 44], [640, 18]]) { const p = [[x - r, GY + 4], [x - r * 0.8, GY - r * 0.7], [x, GY - r], [x + r * 0.9, GY - r * 0.6], [x + r, GY + 4]]; b.fill(p, { col: '#b3ada2', smooth: true, L: 10 }); b.curve(p, { w: 5 }); b.arc(x - r * 0.2, GY - r * 0.4, r * 0.4, 3.4, 5.2, { w: 2.2, col: 'gray', prof: 'flat' }); }
  for (const [x, r] of [[250, 30], [286, 22], [700, 26]]) { b.disc(x, GY - r * 0.7, r, { col: '#7d8f62', a: 0.9, L: 10 }, r * 0.8); b.arc(x, GY - r * 0.7, r, 3.3, 6.2, { w: 3.5 }, r * 0.8); }
  for (const [x, f] of [[70, 1], [1010, -1], [560, 1]]) for (let k = 0; k < 5; k++) b.curve([[x, GY + 2], [x + f * (k - 2) * 9, GY - 30], [x + f * (k - 2) * 20, GY - 50 - (k % 2) * 16]], { w: 3, prof: 'tip', col: '#6a5a34', amp: 0.6 });
}, { pivot: [540, GY], sway: 0.0015 });
mid.ink(T2 + 0.75, T2 + 1.25, b => NBX.qmark(b, 525, 742, 0.42), { ghost: 0, pivot: [525, 790], fn: t => ({ s: 1 + 0.05 * Math.sin(t * 5) }) });
function lens(g, t, p) {                     // magnified detail: polished wall, clay lamp, the flame mirrored in the stone
  const s = NBX.back(cl(p)), la = cl(p * 2.5);
  g.save(); g.globalAlpha = la; g.strokeStyle = '#2b2420'; g.lineWidth = 3.5; g.setLineDash([4, 12]); g.lineCap = 'round'; g.beginPath(); g.moveTo(DX - 30, GY - 156); g.lineTo(NBX.mix(DX - 30, LX - LR * 0.72, la), NBX.mix(GY - 156, LY - LR * 0.7, la)); g.moveTo(DX + 30, GY - 156); g.lineTo(NBX.mix(DX + 30, LX + LR * 0.72, la), NBX.mix(GY - 156, LY + LR * 0.7, la)); g.stroke(); g.restore();
  g.save(); g.translate(LX, LY); g.scale(s, s); g.fillStyle = 'rgba(40,30,20,0.18)'; g.beginPath(); g.arc(6, 10, LR + 4, 0, 6.3); g.fill();
  g.save(); g.beginPath(); g.arc(0, 0, LR, 0, 6.3); g.clip();
  const gr = g.createLinearGradient(-LR, -LR, LR, LR); gr.addColorStop(0, '#4c4f57'); gr.addColorStop(0.45, '#7d828b'); gr.addColorStop(0.62, '#a9aeb6'); gr.addColorStop(1, '#565a62'); g.fillStyle = gr; g.fillRect(-LR, -LR, 2 * LR, 2 * LR);
  for (let i = 0; i < 3; i++) { const u = ((t * 0.22 + i * 0.37) % 1), x = -LR * 1.5 + u * LR * 3.2; g.fillStyle = `rgba(255,255,255,${0.26 * Math.sin(PI * u)})`; g.beginPath(); g.moveTo(x, -LR); g.lineTo(x + 26 + i * 16, -LR); g.lineTo(x - 60 + i * 16, LR); g.lineTo(x - 86, LR); g.closePath(); g.fill(); }
  // the reflection, softer and stretched, as polished stone gives it
  const fl = 1 + 0.12 * Math.sin(t * 11); for (const [r, a] of [[92, 0.2], [54, 0.3], [24, 0.5]]) { const rg = g.createRadialGradient(46, -22, 2, 46, -22, r * fl); rg.addColorStop(0, `rgba(255,214,130,${a})`); rg.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = rg; g.beginPath(); g.ellipse(46, -22, r * 0.62 * fl, r * 1.5 * fl, 0, 0, 6.3); g.fill(); }
  g.fillStyle = 'rgba(255,240,200,0.75)'; g.beginPath(); g.ellipse(46 + Math.sin(t * 6.3) * 2, -24, 7, 26 * fl, 0, 0, 6.3); g.fill();
  g.fillStyle = '#3b3d43'; g.fillRect(-LR, 78, 2 * LR, LR); g.fillStyle = 'rgba(255,214,130,0.22)'; g.beginPath(); g.ellipse(-30, 92, 96, 12, 0, 0, 6.3); g.fill();
  g.restore();
  NBX.now(g, b => { const bowl = [[-92, 62], [-84, 86], [-58, 96], [-30, 86], [-22, 62]]; b.fill(bowl, { col: '#b5633a', smooth: false }); b.poly([...bowl, bowl[0]], { w: 5 }); b.line(-22, 62, -8, 54, { w: 5 }); }, 3);
  NBX.flame(g, -58, 60, 1.25, t, { glow: 120 });
  g.strokeStyle = '#2b2420'; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, LR, 0, 6.3); g.stroke(); g.strokeStyle = 'rgba(43,36,32,0.5)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, LR + 12, 0.5, 2.4); g.stroke();
  g.restore();
}
mid.live((g, t) => {
  const L = cl((t - T1 + 0.25) / 0.5); if (L > 0) { g.save(); g.beginPath(); DOOR.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip(); const gr = g.createLinearGradient(DX - 40, GY - 150, DX + 40, GY); gr.addColorStop(0, `rgba(255,226,150,${0.2 * L})`); gr.addColorStop(0.5, `rgba(255,214,130,${(0.75 + 0.2 * Math.sin(t * 5)) * L})`); gr.addColorStop(1, `rgba(240,170,60,${0.2 * L})`); g.fillStyle = gr; g.fillRect(DX - 60, GY - 160, 120, 160); const u = (t * 0.5) % 1; g.fillStyle = `rgba(255,255,255,${0.7 * L * Math.sin(PI * u)})`; g.beginPath(); g.moveTo(DX - 70 + u * 130, GY - 150); g.lineTo(DX - 52 + u * 130, GY - 150); g.lineTo(DX - 86 + u * 130, GY); g.lineTo(DX - 104 + u * 130, GY); g.fill(); g.restore();
    const k = cl((t - T1) / 0.35), sp = (1 - k) * 60 + 16 + 5 * Math.sin(t * 7); g.save(); g.translate(DX + 4, GY - 96); g.rotate(t * 0.6); g.fillStyle = `rgba(255,250,230,${L})`; g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? sp * 0.22 : sp, a = i * PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.restore(); }
  for (let i = 0; i < 9; i++) { const u = ((t * 0.07 + i / 9) % 1); g.fillStyle = `rgba(120,100,70,${0.4 * Math.sin(PI * u)})`; g.beginPath(); g.arc(60 + ((i * 197) % 960) + Math.sin(t + i) * 18 + u * 60, GY - 20 - ((i * 71) % 120) - u * 40, 3, 0, 6.3); g.fill(); }
  lens(g, t, (t - T1) / 0.45);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'കണ്ണാടി!', 770, 1030, t, T1 + 0.75, { size: 62, rot: -0.06 });
  NBX.roll(g, '2200', 300, 776, cl((t - T2) / 0.8), { size: 128, font: 'Baloo, Inter' });
  NBX.tag(g, 'വർഷം മുമ്പ്', 300, 846, cl((t - T2 - 0.45) / 0.3), { size: 50 });
  NBX.ticks(g, 0, 6, t);
}); };

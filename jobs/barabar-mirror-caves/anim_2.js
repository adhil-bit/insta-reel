// Cut-away through the hill: rough hatched rock outside, a barrel-vaulted room inside. A small figure carries a lamp in; the polished wall gives back the figure and the flame. Then: granite, and a chisel that bounces off it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.188, B2 = D * 0.564, B3 = D * 0.744, GY = 1388, WALK = B1 + (B2 - B1) * 0.42, HIT = B3 + 0.3;
const HILL = [[185, 1430], [206, 1215], [296, 1012], [468, 856], [690, 790], [930, 818], [1120, 934], [1320, 1150], [1420, 1430]];
const ROOM = (() => { const p = [[420, GY], [420, 1130]]; for (let i = 0; i <= 16; i++) { const a = PI + PI * i / 16; p.push([660 + Math.cos(a) * 240, 1130 + Math.sin(a) * 236]); } p.push([900, 1130], [900, GY]); return p; })();
const PASS = [[196, GY], [200, 1180], [424, 1180], [424, GY]];
const S = NBX.scene({ seed: 413, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 420, 1100, 1.1], [B1 - 0.1, 440, 1100, 1.08], [WALK, 640, 1085, 1.0], [B3, 650, 1080, 1.02], [D, 660, 1075, 1.04]]); S.shake(HIT, 12, 0.35);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [130, 900, 260, 200] }, NB.GOLD, 0.22, { t0: -1, dur: 0.6, blur: 30 });
far.ridge(1330, 50, 'rgba(110,122,100,0.28)', { seed: 9, t0: -1, dur: 0.5, freq: 240 });
mid.wash({ e: [40, GY + 36, 360, 44] }, '#b9a06a', 0.4, { t0: -1, dur: 0.5 });
mid.ink(-2.4, -0.1, b => {
  b.fill(HILL, { col: '#9aa0a6', L: 160 }); b.fill([[206, 1215], [296, 1012], [468, 856], [690, 790], [930, 818], [1120, 934], [1010, 900], [700, 850], [480, 910], [330, 1050], [250, 1230]], { col: '#cfd0c8', a: 0.75, L: 40 });
  b.hatch(260, 900, 1000, 500, 64, { dx: 26, dy: -26, col: 'rgba(40,36,32,0.3)', w: 2.6 });                                 // section hatching: this is solid rock
  b.hatch(240, 880, 1040, 520, 60, { dx: 5, dy: 3, col: 'gray', w: 3 });
  b.fill(PASS, { col: '#efe8d6', L: 40 }); b.fill(ROOM, { col: '#efe8d6', L: 90 });
  b.fill([[420, GY], [420, 1130], [470, 1010], [560, 930], [600, 912], [540, 1010], [506, 1130], [500, GY]], { col: '#7f8a96', a: 0.3, L: 30 });   // the curve of the vault, in shade
  b.fill([[900, GY], [900, 1130], [860, 1020], [790, 944], [820, 1040], [836, 1130], [840, GY]], { col: '#7f8a96', a: 0.18, L: 30 });
  b.fill([[196, GY - 16], [900, GY - 16], [900, GY], [196, GY]], { col: '#7f8a96', a: 0.3, L: 20 });
  b.curve(HILL.slice(1, 8), { w: 9 });
  b.poly([[206, 1180], [424, 1180]], { w: 6 }); b.poly(ROOM.slice(1, -1), { w: 7 }); b.line(416, 1130, 416, 1176, { w: 6 }); b.line(900, 1130, 900, GY, { w: 7 }); b.line(196, GY + 2, 906, GY + 2, { w: 8 });
  b.line(206, 1180, 196, 1150, { w: 4 }); b.line(196, GY, 180, GY + 4, { w: 4 });
  // rough outside skin: chisel pits and cracks along the slope
  for (let i = 0; i < 16; i++) { const u = i / 15, x = 218 + u * 250 - 40 * Math.sin(u * 3), y = 1160 - u * 300; b.line(x + 8, y - 4, x + 30 + b.R() * 14, y + 6 + b.R() * 10, { w: 3.4, prof: 'tip', amp: 1.4 }); if (i % 3 === 0) b.poly([[x + 18, y + 20], [x + 30, y + 40], [x + 22, y + 60]], { w: 2.6, prof: 'flat', col: 'gray' }); }
  NBX.ground(b, -260, 186, GY + 4, { tufts: 4, stones: 3 }); for (const [x, r] of [[60, 30], [100, 20]]) { b.disc(x, GY - r * 0.6, r, { col: '#7d8f62', a: 0.9, L: 10 }, r * 0.8); b.arc(x, GY - r * 0.6, r, 3.3, 6.2, { w: 3.5 }, r * 0.8); }
}, { pen: false });
// granite grain, drawn when the stone is named
mid.ink(B2 + 0.1, B2 + 1.1, b => { for (let i = 0; i < 90; i++) { const x = 925 + b.R() * 330, y = 880 + b.R() * 480 + (x - 930) * 0.5; if (y > 1400) continue; const r = 4 + b.R() * 6, a = b.R() * 6; const p = [0, 1.5, 2.9, 4.4].map(d => [x + Math.cos(a + d) * r, y + Math.sin(a + d) * r * 0.8]); b.fill(p, { col: i % 3 === 0 ? '#3d4048' : i % 3 === 1 ? '#e4e2da' : '#b98f86', a: 0.85, L: 6 }); if (i % 4 === 0) b.poly([...p, p[0]], { w: 2, prof: 'flat', amp: 0.3 }); } }, { ghost: 0, pen: false });
const px = t => t < B1 ? NBX.mix(60, 170, cl(t / B1)) : NBX.mix(170, 610, NBX.eio(cl((t - B1) / (WALK - B1 + 0.5))));
const figure = (g, x, y, h, st, seed) => NBX.now(g, b => NBX.person(b, x, y, h, { pose: 'hold', stride: st }), seed);
mid.live((g, t) => {
  const x = px(t), moving = t < WALK + 0.5, st = moving ? Math.sin(t * 9) : 0, R = cl((t - WALK + 0.2) / 0.9), fx = x + 60, fy = GY - 124;
  // sheen on the vault: slow bright bands sliding over the polished stone
  g.save(); g.beginPath(); ROOM.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip();
  const lit = cl((x - 380) / 160); for (let i = 0; i < 4; i++) { const u = ((t * 0.12 + i / 4) % 1), sx = 400 + u * 560; g.fillStyle = `rgba(255,255,255,${0.34 * Math.sin(PI * u) * (0.3 + 0.7 * lit)})`; g.beginPath(); g.moveTo(sx, 880); g.lineTo(sx + 30 + i * 12, 880); g.lineTo(sx - 50 + i * 12, GY); g.lineTo(sx - 80, GY); g.fill(); }
  if (R > 0) {                                 // the reflection in the wall: same figure, soft, a little apart; the flame beside it
    const rg = g.createRadialGradient(fx + 150, fy - 20, 4, fx + 150, fy - 20, 190); rg.addColorStop(0, `rgba(255,205,120,${0.5 * R})`); rg.addColorStop(1, 'rgba(255,205,120,0)'); g.fillStyle = rg; g.beginPath(); g.ellipse(fx + 150, fy - 20, 100, 230, 0, 0, 6.3); g.fill();
    g.save(); g.globalAlpha = 0.34 * R; g.filter = 'blur(3px)'; g.translate(2 * (x + 122), 0); g.scale(-1, 1); figure(g, x, GY - 10, 216, 0, 4); g.restore();
    g.fillStyle = `rgba(255,236,190,${0.8 * R})`; g.beginPath(); g.ellipse(fx + 124, fy - 14, 7, 24 * (1 + 0.12 * Math.sin(t * 11)), 0, 0, 6.3); g.fill();
    g.fillStyle = `rgba(60,66,76,${0.16 * R})`; g.beginPath(); g.ellipse(x + 20, GY - 6, 120, 9, 0, 0, 6.3); g.fill(); }
  g.restore();
  figure(g, x, GY - 2 + (moving ? -Math.abs(Math.sin(t * 9)) * 3 : 0), 200, st, 4);
  NBX.now(g, b => { const bowl = [[fx - 20, fy], [fx - 14, fy + 14], [fx + 14, fy + 14], [fx + 20, fy]]; b.fill(bowl, { col: '#b5633a' }); b.poly([...bowl, bowl[0]], { w: 4 }); }, 6);
  NBX.flame(g, fx, fy - 2, 0.8, t, { glow: 120 + 60 * lit });
  NBX.tag(g, 'പരുക്കൻ പാറ', 300, 820, cl((t - 0.25) / 0.3) * (1 - cl((t - B1) / 0.3)), { size: 52, to: [330, 1010], free: true });
  NBX.ring(g, x + 124, GY - 120, 86, 136, cl((t - WALK - 0.9) / 0.5) * (1 - cl((t - B2 + 0.1) / 0.3) * 0), { w: 6 });
  // the chisel that cannot bite: it strikes the crown of the hill, sparks, and springs back
  const k = cl((t - B3) / 0.3), back = t > HIT ? Math.exp(-(t - HIT) * 3) : 0;
  if (t > B3 - 0.05) { const d = t < HIT ? 150 * (1 - k * k) : 60 * (1 - back) + 46 * Math.abs(Math.sin((t - HIT) * 9)) * back, rot = 0.5 + (t > HIT ? 0.5 * (1 - back) : 0); g.save(); g.translate(880 + d * 0.5, 808 - d); g.rotate(rot); g.globalAlpha = cl((t - B3 + 0.05) / 0.1);
    g.fillStyle = '#2a2a2c'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(13, -30); g.lineTo(13, -150); g.lineTo(-13, -150); g.lineTo(-13, -30); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#8c8c90'; g.fillRect(-16, -162, 32, 14); g.strokeRect(-16, -162, 32, 14); g.restore();
    NBX.burst(g, 882, 806, 80, cl((t - HIT) / 0.4), { n: 9, w: 6 });
    for (let i = 0; i < 7; i++) { const v = (t - HIT) / (0.5 + i * 0.05); if (v <= 0 || v >= 1) continue; g.fillStyle = i % 2 ? '#f0aa3c' : '#c2412d'; g.globalAlpha = 1 - v; g.beginPath(); g.arc(882 + (i - 3) * 34 * v, 806 - 110 * v + 170 * v * v, 5, 0, 6.3); g.fill(); } g.globalAlpha = 1; }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'നിങ്ങളുടെ നിഴൽ', 600, 720, cl((t - WALK - 1.1) / 0.3) * (1 - cl((t - B2 + 0.1) / 0.3)), { size: 52, lineCol: 'accent' });
  NBX.tag(g, 'കരിങ്കല്ല്', 290, 725, cl((t - B2 - 0.2) / 0.3), { size: 60 });
  NBX.stamp(g, 'കടുപ്പം!', 600, 730, t, HIT + 0.15, { size: 50, rot: 0.05 });
  NBX.ticks(g, 2, 6, t);
}); };

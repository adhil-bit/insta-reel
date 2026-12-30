// HOOK · Cut-away: in heavy rain a great tree leans, then topples; its root plate lifts out of the laterite and daylight drops into a carved chamber below. Red question inside.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const GY = 1040, PV = [400, 1050], OX = -100, TERRA = '#b5633a', SAGE = '#6f8f5a';
const T1 = D * 0.119, T2 = D * 0.381, T3 = D * 0.627, HIT = T1 + 0.85;
const S = NBX.scene({ seed: 201 });
S.cam([[0, 505, 1000, 1.0], [T1, 510, 1000, 1.03], [HIT + 0.2, 570, 1000, 1.0, 'out'], [T2, 560, 1020, 1.02], [T2 + 1.3, 530, 1050, 1.03], [D, 535, 1055, 1.04]]); S.shake(HIT, 24, 0.55);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [560, 650, 560, 70] }, '#55595f', 0.34, { t0: -1, dur: 0.6, blur: 26, m: { drift: 26, hz: 0.18 } });
far.ridge(1010, 70, 'rgba(70,100,80,0.26)', { seed: 8, t0: -1, dur: 0.5, freq: 230 });
mid.wash({ r: [-300, GY + 8, 1700, 560] }, TERRA, 0.5, { t0: -1, dur: 0.5, blur: 18 });
// laterite: pores and block joints, ground line with a crater where the roots sat, and the chamber cut into the rock
const DOME = [[205, 1400], [215, 1310], [262, 1232], [330, 1188], [352, 1180], [352, 1118], [408, 1118], [408, 1180], [430, 1188], [498, 1232], [545, 1300], [548, 1318], [625, 1318], [625, 1400]];
mid.ink(-2.4, -0.4, b => { b.push(OX, 0);
  for (let i = 0; i < 46; i++) { const x = -120 + b.R() * 1320, y = 1090 + b.R() * 380; b.arc(x, y, 7 + b.R() * 9, b.R() * 6, b.R() * 6 + 3.4, { w: 2.6, col: '#8a4526', prof: 'flat', amp: .6 }, 5 + b.R() * 4); }
  for (const yy of [1170, 1290, 1420]) b.line(660 + b.R() * 60, yy, 1180, yy + 6, { w: 2.2, col: '#8a4526', prof: 'flat', dash: [26, 14] });
  NBX.ground(b, -200, 268, GY, { tufts: 3, stones: 0 }); NBX.ground(b, 492, 1480, GY, { tufts: 6, stones: 0 });
  b.fill([[262, GY - 2], [280, GY + 44], [330, GY + 74], [410, GY + 78], [460, GY + 50], [490, GY - 2]], { col: '#96502f', L: 20 }); b.curve([[262, GY - 2], [280, GY + 44], [330, GY + 74], [410, GY + 78], [460, GY + 50], [490, GY - 2]], { w: 6 });
  b.fill(DOME, { col: 'paper', L: 60 }); b.fill([[205, 1400], [215, 1310], [262, 1232], [330, 1188], [300, 1260], [280, 1400]], { col: 'rgba(60,44,34,0.28)', L: 30 }); b.fill([[212, 1372], [625, 1372], [625, 1400], [205, 1400]], { col: 'rgba(60,44,34,0.22)', L: 20 });
  b.curve([[205, 1400], [215, 1310], [262, 1232], [330, 1188], [352, 1180]], { w: 8 }); b.line(352, 1182, 352, 1116, { w: 6 }); b.line(408, 1116, 408, 1182, { w: 6 }); b.curve([[408, 1180], [430, 1188], [498, 1232], [545, 1300], [548, 1318]], { w: 8 });
  b.poly([[546, 1318], [625, 1318], [625, 1400]], { w: 6 }); b.line(196, 1402, 640, 1402, { w: 8 });
  b.poly([[560, 1400], [560, 1334], [612, 1334]], { w: 3, prof: 'flat', col: 'gray' });                                   // recessed door frame of the side entrance
  for (let i = 0; i < 9; i++) { const a = PI * (1.08 + i * 0.1), r = 150 + (i % 3) * 14; b.line(380 + Math.cos(a) * r, 1400 + Math.sin(a) * r * 1.2, 380 + Math.cos(a) * (r + 20), 1400 + Math.sin(a) * (r + 20) * 1.2, { w: 2.6, col: 'gray', prof: 'flat', amp: .5 }); }   // chisel marks on the vault
  b.pop(); }, { pen: false });
mid.wash({ e: [290, 1320, 150, 80] }, '#2c2622', 0.34, { t0: -1, dur: 0.5, blur: 22, m: { fn: t => ({ a: 1 - 0.7 * cl((t - HIT) / 0.8) }) } });
// the tree: buttressed trunk, sage canopy, and a root plate that tears out of the ground
const ang = t => { const u = cl((t - T1) / 0.85); return 0.3 + 1.08 * u * u + (t < T1 ? 0.014 * Math.sin(t * 8) : 0) - (u >= 1 ? 0.06 * Math.exp(-(t - HIT) * 5) * Math.abs(Math.sin((t - HIT) * 10)) : 0); };
mid.ink(-2.6, -0.2, b => { b.push(300, GY, 1.0);
  const plate = [[-150, -6], [100, -6], [96, 28], [56, 62], [-16, 80], [-92, 66], [-138, 36]]; b.fill(plate, { col: '#8a5334', smooth: true, L: 30 });
  for (const [x0, x1, y1, x2, y2] of [[-120, -150, 78, -176, 96], [-80, -92, 104, -70, 138], [-30, -24, 116, -46, 150], [20, 32, 106, 22, 144], [60, 84, 84, 104, 104], [-140, -180, 40, -206, 34], [-56, -58, 120, -30, 128]]) b.curve([[x0, 30], [x1, y1], [x2, y2]], { w: 7, prof: 'root', amp: 1 });
  for (let i = 0; i < 8; i++) b.arc(-120 + i * 28, 26 + (i % 3) * 14, 7, 0, 6.28, { w: 2.4, prof: 'flat', col: '#5c3320' }, 5);
  const trunk = [[-78, 0], [-44, -40], [-32, -110], [-28, -250], [-64, -318], [-44, -326], [-8, -282], [6, -340], [26, -338], [22, -276], [62, -318], [78, -306], [32, -244], [34, -110], [48, -40], [84, 0]];
  b.fill(trunk, { col: '#6a4c2e', L: 60 }); b.poly([...trunk, trunk[0]], { w: 6 });
  for (const [x, y0, y1] of [[-12, -30, -150], [8, -70, -230], [-20, -170, -240], [20, -20, -90]]) b.curve([[x, y0], [x + 4, (y0 + y1) / 2], [x - 2, y1]], { w: 2.6, prof: 'flat', amp: 1 });
  for (const [cx, cy, r] of [[-104, -356, 92], [96, -372, 98], [-10, -436, 104], [-30, -340, 80], [150, -310, 62], [-160, -300, 56]]) b.disc(cx, cy, r, { col: SAGE, a: .96, L: 24 }, r * .8);
  for (const [cx, cy, r] of [[-120, -322, 60], [70, -330, 70], [150, -296, 44], [-20, -372, 60]]) b.disc(cx, cy + 16, r, { col: '#557a48', a: .55, L: 14 }, r * .5);
  for (const [cx, cy, r] of [[-40, -478, 56], [70, -430, 50], [-130, -400, 40]]) b.disc(cx, cy, r, { col: '#8fae6e', a: .6, L: 14 }, r * .55);
  for (const [cx, cy, r, a0] of [[-104, -356, 92, 2.6], [96, -372, 98, -1.3], [-10, -436, 104, -2.3], [150, -310, 62, -.6], [-160, -300, 56, 1.9]]) b.arc(cx, cy, r, a0, a0 + 1.7, { w: 5 }, r * .8);
  for (let i = 0; i < 22; i++) { const x = -170 + b.R() * 330, y = -480 + b.R() * 190; b.arc(x, y, 15, PI * 1.1, PI * 1.9, { w: 2.6, prof: 'flat', amp: .5 }, 10); b.arc(x + 22, y + 5, 11, PI * 1.1, PI * 1.9, { w: 2.2, prof: 'flat', amp: .5 }, 8); }
  b.pop(); }, { pivot: PV, t1: 0, pen: false, fn: t => ({ rot: ang(t) }) });
mid.live((g, t) => { g.translate(OX, 0);
  // clods and leaves thrown as the roots tear out; dust where the crown lands
  for (let i = 0; i < 16; i++) { const u = (t - T1 - 0.15 - i * 0.035) / 1.1; if (u <= 0 || u >= 1) continue; const vx = -220 + (i * 61 % 300), vy = -520 - (i * 37 % 260), x = 360 + vx * u, y = GY + 20 + vy * u + 900 * u * u; if (y > GY + 30 && u > .3) continue; g.fillStyle = i % 3 ? '#8a5334' : '#1b1b1b'; g.globalAlpha = 1 - u * u; g.beginPath(); g.ellipse(x, y, 6 + i % 4 * 3, 5 + i % 3 * 2, i + t * 5, 0, 6.28); g.fill(); }
  for (let i = 0; i < 12; i++) { const u = (t - HIT + 0.2 - i * 0.05) / 2.2; if (u <= 0 || u >= 1) continue; const x = 640 + (i * 97 % 300) + Math.sin(t * 3 + i) * 26, y = 800 + (i * 53 % 120) + 240 * u; g.fillStyle = SAGE; g.globalAlpha = Math.min(1, u * 6) * (1 - u); g.beginPath(); g.ellipse(x, y, 13, 6, t * 2.4 + i, 0, 6.28); g.fill(); }
  g.globalAlpha = 1; const du = cl((t - HIT) / 1.4); if (du > 0 && du < 1) for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(120,100,84,${0.2 * (1 - du)})`; g.beginPath(); g.ellipse(650 + i * 62, GY - 10 - du * 50 * (1 + i % 2), 46 + du * 70, 22 + du * 30, 0, 0, 6.28); g.fill(); }
  // daylight falls through the hole into the chamber
  const L = cl((t - HIT - 0.1) / 0.8); if (L > 0) { g.save(); g.beginPath(); DOME.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip(); const gr = g.createLinearGradient(0, 1110, 0, 1400); gr.addColorStop(0, `rgba(244,190,96,${0.72 * L})`); gr.addColorStop(1, `rgba(244,190,96,${0.1 * L})`); g.fillStyle = gr; const w = 30 + 6 * Math.sin(t * 2); g.beginPath(); g.moveTo(354, 1110); g.lineTo(406, 1110); g.lineTo(380 + 120 + w, 1400); g.lineTo(380 - 120 - w, 1400); g.closePath(); g.fill();
    for (let i = 0; i < 9; i++) { const u = ((t * 0.16 + i / 9) % 1); g.fillStyle = `rgba(255,240,200,${0.7 * L * Math.sin(PI * u)})`; g.beginPath(); g.arc(380 + Math.sin(i * 2.3 + t) * (20 + 70 * u), 1130 + 250 * u, 3.2, 0, 6.28); g.fill(); } g.restore(); }
  NBX.tag(g, 'അറ', 900, 1240, cl((t - T2 - 0.25) / 0.3), { to: [640, 1352], size: 64, lineCol: 'accent' });
  NBX.pulse(g, 390, 1320, 90, t, { a: cl((t - T3 - 0.5) / 0.4) * 0.7, n: 2 });
});
mid.ink(T3, T3 + 0.6, b => NBX.qmark(b, 292, 1320, 0.52), { ghost: 0, pivot: [292, 1380], fn: t => ({ s: 1 + 0.05 * Math.sin(t * 5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.rain(g, t, { a: 1 - 0.5 * cl((t - T2) / 1.5), n: 120, col: '#2c3238' });
  NBX.tag(g, 'കനത്ത മഴ', 800, 740, cl((t + 0.3) / 0.3) * (1 - cl((t - T1 - 0.25) / 0.3)), { size: 52 });
  NBX.ticks(g, 0, 6, t);
}); };

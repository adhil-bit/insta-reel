// Close: a hilltop under the same stars. A folded paper plane, the reply, leaves a desk-lamp-lit sheet and climbs a dotted path toward the red star. Should we?
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI;
const B1 = D * 0.714, NIGHT = '#27344a', OC = '#d6ad68', INK = '#1b1b1b', RED = '#b5281f', PAPER = '#f8f3e6', STX = 800, STY = 742;
const S = NBX.scene({ seed: 776, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 560, 1060, 1.04], [D, 540, 1030, 1.0]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ p: [[-300, 690], [150, 672], [480, 700], [760, 668], [1400, 690], [1400, 1180], [-300, 1180]] }, NIGHT, 0.8, { t0: 0, dur: 0.4, blur: 30 });
far.wash({ e: [760, 800, 380, 150] }, '#4a5f86', 0.32, { t0: 0, dur: 0.5, blur: 44 });
far.live((g, t) => { const R = NBX.rng(43); for (let i = 0; i < 60; i++) { const x = -60 + R() * 1200, y = 670 + R() * 430, r = 2 + R() * R() * 5, tw = 0.55 + 0.45 * Math.sin(t * (1 + R() * 3) + i); g.globalAlpha = tw * 0.95 * cl(t / 0.3); g.fillStyle = i % 9 ? '#f6f0df' : '#e9cf8f'; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); if (r > 4.4) { g.strokeStyle = '#f6f0df'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - r * 2.6, y); g.lineTo(x + r * 2.6, y); g.moveTo(x, y - r * 2.6); g.lineTo(x, y + r * 2.6); g.stroke(); } } g.globalAlpha = 1; });
// hill and a small telescope far off
const HILL = [[-200, 1300], [60, 1262], [240, 1196], [400, 1176], [560, 1214], [760, 1296], [1000, 1336], [1280, 1350]];
mid.live((g, t) => { const gr = g.createLinearGradient(0, 1180, 0, 1470); gr.addColorStop(0, 'rgba(28,33,40,0.97)'); gr.addColorStop(0.55, 'rgba(28,33,40,0.9)'); gr.addColorStop(1, 'rgba(28,33,40,0)'); g.fillStyle = gr; g.globalAlpha = cl((t + 0.2) / 0.4); g.beginPath(); g.moveTo(-200, 1480); for (let i = 0; i <= 40; i++) { const f = i / 40 * 7, a = Math.min(6, Math.floor(f)), u = f - a, e = u * u * (3 - 2 * u); g.lineTo(HILL[a][0] + (HILL[a + 1][0] - HILL[a][0]) * u, HILL[a][1] + (HILL[a + 1][1] - HILL[a][1]) * e); } g.lineTo(1280, 1480); g.closePath(); g.fill(); g.globalAlpha = 1; });
mid.ink(-0.4, 0.5, b => { const H = HILL; b.curve(H, { w: 7 });
  for (const [x, y] of [[120, 1246], [190, 1216], [520, 1202], [640, 1244]]) { b.line(x, y, x - 6, y - 24, { w: 3 }); b.line(x + 8, y + 2, x + 14, y - 18, { w: 3 }); }
  // tiny flat + curved reflector on the ridge (right)
  b.fill([[850, 1318], [838, 1262], [846, 1260], [860, 1316]], { L: 6 }); b.line(838, 1262, 822, 1316, { w: 3 }); b.curve([[968, 1334], [976, 1290], [958, 1254]], { w: 6 }); b.line(962, 1258, 992, 1336, { w: 3 }); b.line(856, 1320, 966, 1334, { w: 4 }); b.box(908, 1308, 18, 18, { L: 4 }); }, { pen: false });
const path = u => [330 + (STX - 60 - 330) * u + 60 * Math.sin(PI * u), 1150 + (STY + 60 - 1150) * u - 120 * Math.sin(PI * u) * (1 - u)];
function plane(g, x, y, rot, s, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 5 / s + 2;
  g.fillStyle = '#d9d2c2'; g.beginPath(); g.moveTo(120, 0); g.lineTo(-96, 64); g.lineTo(-44, 6); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = PAPER; g.beginPath(); g.moveTo(120, 0); g.lineTo(-110, -58); g.lineTo(-44, 6); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#efe6d2'; g.beginPath(); g.moveTo(120, 0); g.lineTo(-44, 6); g.lineTo(-62, 44); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.moveTo(-70, -34); g.lineTo(0, -16); g.moveTo(-60, -20); g.lineTo(-14, -8); g.stroke(); g.restore(); }
mid.live((g, t) => {
  // the red star
  NB.glow(g, STX, STY, 120 + 10 * Math.sin(t * 3), 'rgba(226,74,52,0.9)', 0.6); g.fillStyle = '#fff3dc'; g.beginPath(); g.arc(STX, STY, 10, 0, 6.3); g.fill(); g.strokeStyle = '#fff3dc'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(STX - 30, STY); g.lineTo(STX + 30, STY); g.moveTo(STX, STY - 30); g.lineTo(STX, STY + 30); g.stroke();
  const u = 0.12 + 0.6 * eout(cl((t + 0.2) / (D * 0.9))), bobu = u + 0.012 * Math.sin(t * 2.2), P = path(bobu), Q = path(bobu + 0.02), rot = Math.atan2(Q[1] - P[1], Q[0] - P[0]);
  g.save(); g.strokeStyle = '#f6f0df'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([4, 18]); g.lineDashOffset = t * 30; g.beginPath(); for (let k = 0; k <= 30; k++) { const p = path(bobu * k / 30); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke();
  g.globalAlpha = 0.4; g.setLineDash([3, 22]); g.beginPath(); for (let k = 0; k <= 20; k++) { const p = path(bobu + 0.1 + (1 - bobu - 0.1) * k / 20); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); g.restore();
  plane(g, P[0], P[1] + 6 * Math.sin(t * 3), rot + 0.05 * Math.sin(t * 2.6), 1.25);
  NBX.tag(g, 'മറുപടി', 300, 800, cl((t - 0.35) / 0.3), { size: 60 });
  NBX.bubbles(g, [{ x: 150, y: 1310, w: 250, h: 88, t0: B1, typing: true, side: 'l' }, { x: 470, y: 1350, w: 210, h: 76, t0: B1 + 0.35, typing: true, side: 'r' }], t);
});
mid.ink(D * 0.3, D * 0.3 + 0.45, b => NBX.qmark(b, 470, 812, 0.5, { col: '#e8523a' }), { ghost: 0, pivot: [470, 860], fn: t => ({ s: 1 + 0.07 * Math.sin(t * 5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };

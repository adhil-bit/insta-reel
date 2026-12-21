// TWIST · the answer was on the tree outside: a trunk with rusty-red algae; the lens goes over it and shows round spores; wind lifts them to the cloud.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 84, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 520, 1060, 1.0], [D, 550, 1050, 1.05]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [760, 700, 240, 60] }, '#55595f', 0.4, { t0: D * 0.6, dur: 0.8, blur: 22 }); far.ridge(1150, 90, 'rgba(60,90,70,0.28)', { seed: 4 });
mid.wash({ p: [[150, 900], [250, 880], [262, 1180], [160, 1200]] }, '#c2512d', 0.7, { t0: 0.8, dur: 1, blur: 5 }); 
mid.ink(-0.5, 1.0, b => { b.curve([[130, 1420], [150, 1100], [140, 800], [160, 640]], { w: 9 }); b.curve([[290, 1420], [270, 1100], [280, 800], [262, 640]], { w: 9 }); for (let i = 0; i < 9; i++) b.curve([[170 + (i % 3) * 36, 700 + i * 78], [176 + (i % 3) * 36, 740 + i * 78], [168 + (i % 3) * 36, 780 + i * 78]], { w: 2.6, prof: 'flat', col: 'gray' });
  for (const [cx, cy, r] of [[110, 640, 110], [260, 610, 120], [370, 660, 90]]) b.fill(Array.from({ length: 14 }, (_, k) => [cx + Math.cos(k / 14 * 6.283) * r, cy + Math.sin(k / 14 * 6.283) * r * 0.6]), { col: '#4c6a44', a: 0.9 }); NBX.ground(b, -200, 1280, 1422, { tufts: 5 }); });
mid.live((g, t) => { const u = NBX.eout(cl((t - 0.9) / 0.9)), x = NBX.mix(400, 690, u), y = NBX.mix(1050, 1050, u), r = 235 * (0.3 + 0.7 * u), a = cl((t - 0.8) / 0.3); if (a <= 0) return; g.globalAlpha = a;
  g.strokeStyle = 'rgba(40,36,32,0.5)'; g.lineWidth = 3; g.setLineDash([6, 10]); g.beginPath(); g.moveTo(232, 1000); g.lineTo(x - r * 0.6, y - r * 0.8); g.moveTo(232, 1090); g.lineTo(x - r * 0.6, y + r * 0.8); g.stroke(); g.setLineDash([]);
  g.save(); g.beginPath(); g.arc(x, y, r - 8, 0, 6.283); g.clip(); g.fillStyle = '#f3e6d6'; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (let i = 0; i < 22; i++) { const gr = cl((t - 1.4 - i * 0.08) / 0.3); if (gr <= 0) continue; const an = i * 2.4, d = Math.sqrt((i + 0.5) / 22) * r * 0.82, sx = x + Math.cos(an) * d + Math.sin(t * 1.2 + i) * 6, sy = y + Math.sin(an) * d + Math.cos(t * 1.1 + i * 2) * 6, rr = (20 + (i % 4) * 5) * gr;
    g.fillStyle = i % 5 === 0 ? '#d9772e' : '#c2412d'; g.strokeStyle = '#5a1e14'; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, rr, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.arc(sx - rr * 0.3, sy - rr * 0.3, rr * 0.28, 0, 6.283); g.fill(); }
  g.restore(); NBX.magnifier(g, x, y, r, { rot: 2.4 }); g.globalAlpha = 1;
  for (let i = 0; i < 8; i++) { const ph = ((t * 0.28 + i / 8) % 1), a2 = cl((t - D * 0.6) / 0.5) * Math.sin(Math.PI * ph); g.globalAlpha = a2; g.fillStyle = '#c2412d'; g.beginPath(); g.arc(250 + ph * 420 + Math.sin(ph * 9 + i) * 20, 900 - ph * 190, 7, 0, 6.283); g.fill(); } g.globalAlpha = 1;
  NBX.tag(g, 'ആൽഗ', 210, 1290, cl((t - 0.9) / 0.3), { to: [215, 1150], size: 46, lineCol: 'accent' });
  NBX.tag(g, 'സ്പോറുകൾ', 720, 1350, cl((t - D * 0.45) / 0.3), { size: 50 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'നാട്ടിലെ മരങ്ങളിൽ', 660, 720, t, D * 0.78, { size: 60, rot: -0.05 });
  NBX.ticks(g, 3, 6, t);
}); };

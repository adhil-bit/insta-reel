// TWIST · the tide runs out and rows of cut stone stand on the sea bed; watchers stay up on the dune. Seconds later the water comes back and covers it all.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 124, wipeIn: true, wipeDur: 0.13 });
const OUT = D * 0.12, BACK = D * 0.66; S.cam([[0, 520, 1050, 1.0], [BACK, 600, 1080, 1.07], [D, 540, 1060, 1.0]]); S.shake(BACK + 0.5, 20, 0.7);
const sky = S.layer(0.15), mid = S.layer(1);
sky.wash({ e: [540, 720, 520, 70] }, '#6a6e76', 0.35, { t0: BACK - 0.5, dur: 1, blur: 26 });
mid.wash({ r: [-300, 1120, 1700, 360] }, '#d8c6a4', 0.5, { t0: 0, dur: 0.8, blur: 18 });
mid.ink(-0.5, 0.8, b => { b.curve([[-200, 1120], [60, 1050], [200, 1040], [300, 1100], [360, 1122], [1280, 1118]], { w: 6 }); NBX.stepTower(b, 170, 1044, 0.4, { tiers: 4 }); NBX.person(b, 250, 1066, 84, { pose: 'point', kind: 'pants' }); NBX.person(b, 296, 1090, 76, { kind: 'woman' }); });
mid.live((g, t) => { const u = NBX.eio(cl((t - OUT) / (D * 0.3))), r = cl((t - BACK) / 0.9), edge = 380 + 660 * u - 760 * r * r;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const x = 470 + i * 92 + j * 26, y = 1200 + j * 86; g.fillStyle = '#4a4640'; g.strokeStyle = '#2b2420'; g.lineWidth = 4; g.beginPath(); g.roundRect(x - 34, y - 26, 68, 52, 5); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.moveTo(x - 24, y - 14); g.lineTo(x + 20, y - 14); g.stroke(); }
  NBX.seaEdge(g, edge, 1126, 1470, t * (1 + 3 * r), { col: r > 0 ? 'rgba(48,88,120,0.72)' : 'rgba(61,107,140,0.55)', slant: -0.2 - 0.5 * Math.sin(Math.PI * r) });
  if (r > 0 && r < 1) { g.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 12; i++) { const y = 1130 + i * 28; g.beginPath(); g.arc(edge - 8 + Math.sin(i * 2 + t * 9) * 16 + (y - 1126) * (-0.2 - 0.5 * Math.sin(Math.PI * r)), y, 16 + (i % 3) * 6, 0, 6.283); g.fill(); } }
  NBX.ring(g, 720, 1290, 330, 150, cl((t - OUT - D * 0.3) / 0.4) * (1 - r), { w: 8 });
  NBX.tag(g, 'കല്ല് നിരകൾ', 720, 990, cl((t - OUT - D * 0.32) / 0.3) * (1 - cl((t - BACK) / 0.3)), { size: 52, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'നിമിഷങ്ങൾക്കുള്ളിൽ', 600, 820, t, BACK + 0.9, { size: 60, rot: -0.05 });
  NBX.ticks(g, 3, 6, t);
}); };

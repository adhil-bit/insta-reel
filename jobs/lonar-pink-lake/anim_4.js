// Cut-away of the lake: the level drops, salt shows on the banks, the microbes multiply and the water turns pink; then rain, the level rises and the pink fades.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const GREEN = [108, 143, 78], PINK = [222, 104, 134], RAIN = D * 0.62;
const S = NBX.scene({ seed: 55 });
S.cam([[0, 540, 1050, 1.0], [D, 540, 1080, 1.08]]);
const sky = S.layer(0.2), mid = S.layer(1);
sky.wash({ e: [850, 730, 115, 115] }, NB.GOLD, 0.7, { t0: 0, dur: 0.6, m: { fn: t => ({ a: 1 - 0.8 * cl((t - RAIN + 0.3) / 0.5) }) } });
sky.wash({ e: [520, 720, 330, 80] }, '#55595f', 0.42, { t0: RAIN - 0.4, dur: 0.8, blur: 22 });
sky.ink(RAIN - 0.3, RAIN + 0.4, b => { b.loop([[230, 760], [250, 700], [340, 680], [420, 650], [540, 640], [650, 660], [740, 690], [820, 720], [810, 770], [520, 790]], { w: 6 }); }, { pivot: [520, 720], drift: 14, hz: 0.3, ghost: 0, pen: false });
const hw = L => 430 * Math.sqrt(Math.max(0, (1340 - L) / 390));
mid.wash({ r: [-300, 960, 1700, 600] }, NB.BROWN, 0.34, { t0: 0.1, dur: 1, blur: 20 });
mid.live((g, t) => {                                                                       // the water (level and colour come from t)
  const d = NBX.eio(cl((t - 0.6) / (D * 0.3))), r = NBX.eio(cl((t - RAIN - 0.3) / (D * 0.3))), L = 1010 + 150 * d - 110 * r, pk = cl((t - D * 0.3) / (D * 0.2)) * (1 - r);
  g.fillStyle = '#efe7d4'; g.beginPath(); for (let i = 0; i <= 30; i++) { const x = 110 + i * (860 / 30), y = 950 + 390 * (1 - Math.pow((x - 540) / 430, 2)); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill();
  g.fillStyle = NBX.mixCol(GREEN, PINK, pk); g.globalAlpha = 0.9; g.beginPath(); const w = hw(L); g.moveTo(540 - w, L); for (let i = 0; i <= 12; i++) g.lineTo(540 - w + 2 * w * i / 12, L + Math.sin(i * 1.3 + t * 2.2) * 3);
  for (let i = 0; i <= 24; i++) { const x = 540 + w - 2 * w * i / 24; g.lineTo(x, 950 + 390 * (1 - Math.pow((x - 540) / 430, 2))); } g.closePath(); g.fill(); g.globalAlpha = 1;
  g.save(); g.clip(); NBX.microbes(g, 540, (L + 1340) / 2 + 20, Math.min(w, 300), t, 22, { grow: 0.1 + 0.9 * pk, len: 26, w: 10, col: '#b8405e', seed: 5 }); g.restore();
  for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1, yy = 1020 + (i >> 1) * 22, xx = 540 + side * (hw(yy) + 2), a = cl((L - yy) / 14) * (1 - r); if (a <= 0) continue; g.globalAlpha = a; g.fillStyle = '#fbf7ee'; g.strokeStyle = '#2b2420'; g.lineWidth = 3; g.save(); g.translate(xx - side * 12, yy); g.rotate(i * 0.8); g.fillRect(-10, -10, 20, 20); g.strokeRect(-10, -10, 20, 20); g.restore(); }
  g.globalAlpha = 1; NBX.rain(g, t, { a: cl((t - RAIN) / 0.4) * (1 - cl((t - D * 0.93) / 0.4)) * 0.9, n: 70 });
});
mid.ink(-0.4, 0.9, b => { const p = []; for (let i = 0; i <= 30; i++) { const x = 110 + i * (860 / 30); p.push([x, 950 + 390 * (1 - Math.pow((x - 540) / 430, 2))]); } b.poly([[-200, 952], ...p, [1280, 952]], { w: 7 }); b.hatch(-120, 1010, 200, 380, 10, { dx: 14, dy: 5, col: 'gray' }); b.hatch(990, 1010, 180, 380, 10, { dx: 14, dy: 5, col: 'gray' }); });
mid.live((g, t) => { const r = cl((t - RAIN) / 0.3);
  NBX.tag(g, 'വെള്ളം ↓', 250, 870, cl((t - D * 0.12) / 0.3) * (1 - r), { size: 46 }); NBX.tag(g, 'ഉപ്പ് ↑', 840, 870, cl((t - D * 0.3) / 0.3) * (1 - r), { size: 46, lineCol: 'accent' });
  NBX.tag(g, 'മഴ', 250, 870, cl((t - RAIN - 0.2) / 0.3), { size: 50 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

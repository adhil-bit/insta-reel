// The washing line: white clothes hang in the yard; the red rain falls and they turn pink; a bucket fills with red water.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const RED = 'rgba(194,40,31,0.85)';
const S = NBX.scene({ seed: 82 });
S.cam([[0, 500, 1050, 1.02], [D, 580, 1060, 1.1]]);
const sky = S.layer(0.2), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [540, 700, 520, 80] }, '#55595f', 0.4, { t0: 0, dur: 0.8, blur: 26, m: { drift: 26, hz: 0.2 } });
far.ridge(1060, 120, 'rgba(60,90,70,0.32)', { seed: 9 });
far.ink(0.3, 1.2, b => NBX.house(b, 880, 1180, 0.45), { pen: false });
mid.wash({ e: [540, 1380, 600, 70] }, NB.GREEN, 0.22, { t0: 0.2, dur: 1 });
const CL = [[220, 930, 150, 210], [420, 950, 170, 250], [650, 944, 150, 200]];
mid.ink(-0.4, 1.3, b => { b.line(120, 1380, 120, 880, { w: 10, prof: 'flat' }); b.line(900, 1380, 900, 880, { w: 10, prof: 'flat' }); b.curve([[120, 900], [500, 950], [900, 900]], { w: 4 }); NBX.ground(b, -200, 1280, 1382, { tufts: 8 });
  for (const [x, y, w, h] of CL) { const p = [[x, y], [x + w, y + 4], [x + w - 8, y + h], [x + w * 0.5, y + h - 14], [x + 10, y + h + 4]]; b.fill(p, { col: '#fbf7ee', L: 30 }); b.poly([...p, p[0]], { w: 5 }); b.line(x + 20, y - 8, x + 20, y + 14, { w: 5, prof: 'flat' }); b.line(x + w - 20, y - 6, x + w - 20, y + 16, { w: 5, prof: 'flat' }); } }, { pivot: [500, 900], sway: 0.006, hz: 0.5 });
mid.ink(1.0, 1.7, b => { b.poly([[720, 1380], [700, 1270], [840, 1270], [820, 1380], [720, 1380]], { w: 6 }); b.arc(770, 1270, 70, Math.PI, 0, { w: 4 }, 60); }, { pen: false });
mid.live((g, t) => { const u = NBX.eio(cl((t - D * 0.3) / (D * 0.45))); g.save(); g.globalCompositeOperation = 'multiply';
  for (const [x, y, w, h] of CL) { g.fillStyle = `rgba(226,110,140,${0.75 * u})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + 4); g.lineTo(x + w - 8, y + h * (0.25 + 0.75 * u)); g.lineTo(x + 10, y + h * (0.25 + 0.75 * u)); g.closePath(); g.fill(); } g.restore();
  NBX.pool(g, 770, 1300 - 16 * u, 56, 12, 'rgb(194,60,50)', 0.9 * cl((t - 1.4) / 0.6), t, { glints: 2 }); NBX.rain(g, t, { col: RED, n: 70 });
  NBX.tag(g, 'പിങ്ക്!', 500, 1290, cl((t - D * 0.68) / 0.3), { size: 56, col: '#c2305a' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, 'ജൂലൈ 2001', 540, 730, cl((t - 0.3) / 1.0), { size: 88, col: 'accent', font: 'Baloo, Noto' });
  NBX.tag(g, 'കോട്ടയം', 260, 820, cl((t - D * 0.2) / 0.3), { size: 44 }); NBX.tag(g, 'ഇടുക്കി', 800, 820, cl((t - D * 0.3) / 0.3), { size: 44 });
  NBX.ticks(g, 1, 6, t);
}); };

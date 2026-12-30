// Wide postcard: the laterite plateau after the rain, the fallen tree small in the middle; below the surface the brush cuts two domed chambers; the year rolls in.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const GY = 1090, TERRA = '#b5633a', SAGE = '#6f8f5a', T1 = D * 0.229, T2 = D * 0.467, T3 = D * 0.8;
const S = NBX.scene({ seed: 202, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 500, 1030, 1.03], [D, 580, 1040, 1.08]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [820, 700, 110, 110] }, NB.GOLD, 0.42, { t0: 0.4, dur: 1.6 });
sky.wash({ e: [420, 660, 420, 60] }, '#55595f', 0.3, { t0: -1, dur: 0.6, blur: 26, m: { fn: t => ({ dx: -160 * cl(t / D), a: 1 - 0.6 * cl(t / D) }) } });
sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 800, speed: 34, x0: 300 }));
far.ridge(1050, 90, 'rgba(70,100,80,0.3)', { seed: 12, freq: 260, t0: -1, dur: 0.5 });
far.ink(-1.4, 0.2, b => { NBX.palm(b, 965, 1085, 0.52, { lean: 40 }); NBX.palm(b, 1040, 1088, 0.4, { lean: 30, flip: true }); }, { pivot: [980, 1085], sway: 0.016, pen: false });
far.ink(-1.4, 0.3, b => NBX.palm(b, 60, 1088, 0.46, { lean: 46, flip: true }), { pivot: [60, 1088], sway: 0.014, phase: 2, pen: false });
mid.wash({ r: [-300, GY + 8, 1700, 520] }, TERRA, 0.5, { t0: -1, dur: 0.5, blur: 18 });
mid.ink(-2, -0.2, b => {
  for (let i = 0; i < 40; i++) { const x = -120 + b.R() * 1320, y = 1130 + b.R() * 320; b.arc(x, y, 7 + b.R() * 8, b.R() * 6, b.R() * 6 + 3.4, { w: 2.4, col: '#8a4526', prof: 'flat', amp: .6 }, 5 + b.R() * 4); }
  NBX.ground(b, -200, 372, GY, { tufts: 4, stones: 0 }); NBX.ground(b, 470, 1380, GY, { tufts: 6, stones: 0 });
  b.fill([[370, GY - 2], [380, GY + 22], [410, GY + 34], [446, GY + 26], [472, GY - 2]], { col: '#96502f', L: 12 }); b.curve([[370, GY - 2], [380, GY + 22], [410, GY + 34], [446, GY + 26], [472, GY - 2]], { w: 5 });
  // cut laterite blocks stacked at the edge of the plot
  for (const [x, y, w] of [[790, GY - 34, 70], [864, GY - 34, 70], [826, GY - 68, 70]]) { b.box(x, y, w, 32, { col: '#b86a42', L: 12 }); b.rect(x, y, w, 32, { w: 4 }); b.line(x + 12, y + 12, x + 30, y + 14, { w: 2, prof: 'flat', col: '#7a3d22' }); }
}, { pen: false });
// the fallen tree, small
mid.ink(-2, -0.1, b => { b.push(470, GY + 4, 0.44, 1.38); b.push(-100, 0);
  const plate = [[-150, -6], [100, -6], [96, 28], [56, 62], [-16, 80], [-92, 66], [-138, 36]]; b.fill(plate, { col: '#8a5334', smooth: true, L: 30 });
  for (const [x0, x1, y1, x2, y2] of [[-120, -150, 78, -176, 96], [-80, -92, 104, -70, 138], [-30, -24, 116, -46, 150], [20, 32, 106, 22, 144], [60, 84, 84, 104, 104]]) b.curve([[x0, 30], [x1, y1], [x2, y2]], { w: 8, prof: 'root', amp: 1 });
  const trunk = [[-78, 0], [-44, -40], [-32, -110], [-28, -250], [-64, -318], [-44, -326], [-8, -282], [6, -340], [26, -338], [22, -276], [62, -318], [78, -306], [32, -244], [34, -110], [48, -40], [84, 0]];
  b.fill(trunk, { col: '#6a4c2e', L: 60 }); b.poly([...trunk, trunk[0]], { w: 8 });
  for (const [cx, cy, r] of [[-104, -356, 92], [96, -372, 98], [-10, -436, 104], [-30, -340, 80], [150, -310, 62], [-160, -300, 56]]) b.disc(cx, cy, r, { col: SAGE, a: .96, L: 24 }, r * .8);
  for (const [cx, cy, r, a0] of [[-104, -356, 92, 2.6], [96, -372, 98, -1.3], [-10, -436, 104, -2.3], [150, -310, 62, -.6], [-160, -300, 56, 1.9]]) b.arc(cx, cy, r, a0, a0 + 1.7, { w: 8 }, r * .8);
  b.pop(); b.pop(); }, { pen: false });
// two chambers, cut live by the brush
const dome = (b, cx, fl, hw, h, door) => { const p = [[cx - hw, fl], [cx - hw * .96, fl - h * .45], [cx - hw * .62, fl - h * .85], [cx - 16, fl - h], [cx - 16, fl - h - 30], [cx + 16, fl - h - 30], [cx + 16, fl - h], [cx + hw * .62, fl - h * .85], [cx + hw * .96, fl - h * .45], [cx + hw, fl - h * .28], [cx + hw + door, fl - h * .28], [cx + hw + door, fl]];
  b.fill(p, { col: 'paper', L: 60 }); b.fill([[cx - hw, fl], [cx - hw * .96, fl - h * .45], [cx - hw * .62, fl - h * .85], [cx - hw * .4, fl - h * .5], [cx - hw * .5, fl]], { col: 'rgba(60,44,34,0.26)', L: 20 });
  b.curve(p.slice(0, 4), { w: 7 }); b.line(cx - 16, fl - h, cx - 16, fl - h - 30, { w: 5 }); b.line(cx + 16, fl - h - 30, cx + 16, fl - h, { w: 5 }); b.curve(p.slice(6, 10), { w: 7 }); b.poly([p[9], p[10], p[11]], { w: 5 }); b.line(cx - hw - 8, fl + 2, cx + hw + door + 10, fl + 2, { w: 7 });
  b.box(cx - 30, fl - h - 44, 60, 14, { col: '#7d7468', L: 10 }); b.rect(cx - 30, fl - h - 44, 60, 14, { w: 3.5 }); };
mid.ink(T2 - 0.1, T2 + 0.75, b => dome(b, 330, 1335, 118, 150, 46), { ghost: 0.16 });
mid.ink(T2 + 0.5, T2 + 1.35, b => dome(b, 690, 1335, 112, 140, 44), { ghost: 0.16 });
mid.live((g, t) => {
  NBX.ripples(g, 420, GY + 22, 70, t, { a: 0.8 });
  NBX.tag(g, 'കോളംകുളം', 850, 960, cl((t - T1) / 0.3), { to: [640, 1040], size: 48, lineCol: 'accent' });
  NBX.ring(g, 345, 1265, 170, 118, cl((t - T2 - 0.7) / 0.45), { w: 7 }); NBX.ring(g, 705, 1270, 165, 112, cl((t - T2 - 1.3) / 0.45), { w: 7 });
  NBX.tag(g, 'രണ്ട് അറകൾ', 520, 1425, cl((t - T2 - 0.9) / 0.3), { size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.rain(g, t, { a: 0.6 * (1 - cl(t / (D * 0.6))), n: 50, col: '#2c3238' });
  NBX.tag(g, 'കാസർകോട്', 230, 668, cl((t + 0.3) / 0.3), { size: 40 }); NBX.tag(g, 'കരിന്തളം', 300, 760, cl((t + 0.2) / 0.3), { size: 62 });
  NBX.roll(g, '2024', 770, 790, cl((t - T3 + 0.25) / 0.7), { size: 112, col: 'accent', font: 'Baloo, Inter' });
  NBX.ticks(g, 1, 6, t);
}); };

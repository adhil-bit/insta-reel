// Closing question at home: a surangam cut into a Kerala laterite hillside. Water drips at the mouth and runs out into a pot; replies start typing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.573, TERRA = '#b5633a', SLATE = '#3f6b86', SAGE = '#6f8f5a', GY = 1335, MX = 430, MY = 1180;
const S = NBX.scene({ seed: 416 });
S.cam([[0, 470, 1150, 1.1], [D, 540, 1060, 1.0]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [850, 880, 150, 150] }, NB.GOLD, 0.3, { t0: -0.5, dur: 0.8 });
far.ridge(1180, 90, 'rgba(70,100,80,0.3)', { seed: 9, t0: -0.5, dur: 0.6 });
far.ink(-0.6, 0.6, b => { NBX.palm(b, 930, 1250, 0.62, { lean: 46 }); NBX.palm(b, 1010, 1260, 0.48, { lean: 36, flip: true }); }, { pivot: [950, 1250], sway: 0.014, pen: false });
// laterite hillside
const HILL = [[-300, GY], [-300, 950], [60, 930], [330, 905], [560, 920], [700, 985], [770, 1090], [800, 1230], [840, GY]];
mid.wash({ p: HILL }, TERRA, 0.62, { t0: -1, dur: 0.5, blur: 14 });
mid.wash({ e: [520, GY + 40, 620, 60] }, SAGE, 0.3, { t0: 0, dur: 1 });
mid.ink(-1.8, 0.2, b => {
  b.curve(HILL.slice(1), { w: 8 }); NBX.ground(b, 836, 1500, GY, { tufts: 5, stones: 2 }); b.curve([[-300, GY + 2], [300, GY - 2], [840, GY]], { w: 7 });
  // block joints of cut laterite and its pores
  for (const yy of [1000, 1080, 1160, 1240, 1300]) b.line(-200, yy + 6, 700 + (yy - 960) * 0.3, yy, { w: 2.4, col: '#8a4526', prof: 'flat', dash: [40, 18] });
  for (let i = 0; i < 44; i++) { const x = -160 + b.R() * 900, y = 960 + b.R() * 360; if (Math.hypot(x - MX, (y - MY) * 0.8) < 220 || x > 640 + (y - 900) * 0.3) continue; b.arc(x, y, 7 + b.R() * 9, b.R() * 6, b.R() * 6 + 3.4, { w: 2.6, col: '#8a4526', prof: 'flat', amp: .6 }, 5 + b.R() * 4); }
  // the mouth: an arched cut, darker rings going in
  const arch = (w, h, top) => [[MX - w, GY - 2], [MX - w, top + h * 0.5], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => [MX + Math.cos(PI + i * PI / 8) * w, top + h * 0.5 + Math.sin(PI + i * PI / 8) * h * 0.5]), [MX + w, GY - 2]];
  b.fill(arch(150, 250, 1010), { col: '#7c3f22', L: 60 }); b.fill(arch(118, 200, 1058), { col: '#4c2a1a', L: 40 }); b.fill(arch(84, 150, 1110), { col: '#1f1612', L: 40 });
  b.poly(arch(150, 250, 1010), { w: 8 }); b.poly(arch(118, 200, 1058), { w: 3, prof: 'flat', col: '#2a1a12' });
  for (let i = 0; i < 10; i++) { const a = PI + (i + .5) * PI / 10; b.line(MX + Math.cos(a) * 160, 1135 + Math.sin(a) * 135, MX + Math.cos(a) * 186, 1135 + Math.sin(a) * 158, { w: 3, prof: 'flat', amp: .5 }); }   // chisel marks round the arch
  // the runnel on the floor and the pot that catches it
  const pot = [[650, GY + 8], [618, GY + 40], [610, GY + 86], [634, GY + 122], [690, GY + 136], [742, GY + 122], [766, GY + 86], [758, GY + 40], [726, GY + 8]]; b.fill(pot, { col: '#c98d3a', smooth: true, L: 30 }); b.loop(pot, { w: 6 }); b.disc(688, GY + 6, 42, { col: '#8a5a1e', L: 8 }, 12); b.arc(688, GY + 6, 42, 0, TAU, { w: 5 }, 12); b.curve([[626, GY + 80], [640, GY + 110], [672, GY + 126]], { w: 2.6, prof: 'flat', col: '#6e4a1a' });
});
// ferns and creepers hanging over the mouth
mid.ink(0.1, 1.0, b => { for (const [x, y, L, f] of [[300, 1000, 120, 1], [372, 986, 150, 1], [470, 984, 160, -1], [548, 1000, 120, -1], [220, 935, 90, 1], [610, 945, 100, -1]]) { b.curve([[x, y], [x - f * 14, y + L * .5], [x - f * 34, y + L]], { w: 4.5, prof: 'tip', col: '#3f5f34' });
    for (let k = 1; k < 7; k++) { const u = k / 7, px = x - f * (14 * u * 2 * (1 - u) + 34 * u * u), py = y + L * u, ll = 26 * (1.1 - u * .6); for (const s of [-1, 1]) b.line(px, py, px + s * ll, py + ll * .5, { w: 5, prof: 'tip', col: k % 2 ? SAGE : '#557a48', amp: .4 }); } }
  for (const x of [-40, 120, 520, 660]) for (const d of [-10, 0, 10]) b.curve([[x + d * .4, 932 + (x > 600 ? 36 : 0)], [x + d * .8, 906 + (x > 600 ? 36 : 0)], [x + d * 1.8, 886 + (x > 600 ? 36 : 0)]], { w: 3.4, prof: 'tip', col: '#3f5f34', amp: .5 });
}, { pivot: [430, 980], sway: 0.012, hz: 0.4, pen: false });
mid.live((g, t) => {
  // drips from the roof of the mouth
  for (let i = 0; i < 6; i++) { const x = MX - 110 + i * 44, y0 = 1135 - Math.sqrt(Math.max(0, 1 - Math.pow((x - MX) / 150, 2))) * 118, u = (t * (0.7 + (i % 3) * 0.13) + i * 0.37) % 1, hang = cl(u / 0.3), fall = cl((u - 0.3) / 0.7), y = y0 + 8 + 6 * hang + (GY - 14 - y0) * fall * fall;
    g.fillStyle = '#8fb9cf'; g.beginPath(); g.moveTo(x, y - 9 - 7 * hang - 8 * fall); g.quadraticCurveTo(x + 5 + 2 * hang, y, x, y + 4 + 3 * hang); g.quadraticCurveTo(x - 5 - 2 * hang, y, x, y - 9 - 7 * hang - 8 * fall); g.fill();
    if (fall > 0.92) NBX.ripples(g, x, GY - 8, 40, t + i, { col: '#dcebf2', a: 0.9 }); }
  // the stream out to the pot
  g.strokeStyle = SLATE; g.lineCap = 'round'; g.lineWidth = 9; g.beginPath(); g.moveTo(MX, GY - 8); g.bezierCurveTo(MX + 20, GY + 44, 560, GY + 6, 632, GY + 34); g.stroke();
  g.strokeStyle = 'rgba(240,248,252,0.9)'; g.lineWidth = 3; g.setLineDash([14, 22]); g.lineDashOffset = -t * 60; g.beginPath(); g.moveTo(MX, GY - 8); g.bezierCurveTo(MX + 20, GY + 44, 560, GY + 6, 632, GY + 34); g.stroke(); g.setLineDash([]);
  g.fillStyle = SLATE; g.beginPath(); g.ellipse(688, GY + 6, 35, 9, 0, 0, TAU); g.fill(); NBX.ripples(g, 688, GY + 6, 52, t, { col: '#eef5f8' });
  NBX.bubbles(g, [{ x: 660, y: 1000, w: 220, h: 88, t0: B1 + 0.1, side: 'r', text: 'ഉണ്ട്!', size: 44 }, { x: 720, y: 1110, w: 190, h: 78, t0: B1 + 0.6, typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'സുരംഗം കണ്ടിട്ടുണ്ടോ?', 520, 716, cl((t - D * 0.06) / 0.8), { size: 62, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 520 - w / 2, 742, w, cl((t - D * 0.06 - 0.7) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };

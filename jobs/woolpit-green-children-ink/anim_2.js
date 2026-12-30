// Close on a table: strange words nobody can read, bread and broth left untouched, then a green bean pod splits open and the beans go one by one.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const B1 = D * 0.376, B2 = D * 0.642, INK = '#2b2420';
const GL = [   // invented signs (unit box): nobody's alphabet
  [[[.2, .2], [.8, .2], [.8, .8], [.35, .8], [.35, .45], [.6, .45]]], [[[.5, .05], [.5, .95]], [[.5, .3], [.85, .2], [.9, .45]], [[.5, .6], [.15, .55], [.1, .8]]],
  [[[.2, .5], [.35, .15], [.7, .15], [.85, .5], [.7, .85], [.35, .85], [.2, .5]], [[.5, .45], [.55, .5]]], [[[.15, .15], [.8, .25], [.25, .5], [.85, .65], [.2, .9]]],
  [[[.2, .9], [.2, .3], [.5, .1], [.8, .3], [.8, .9]], [[.5, .1], [.5, .6]]], [[[.15, .3], [.5, .6], [.85, .3]], [[.5, .6], [.5, .95]], [[.3, .08], [.34, .12]], [[.68, .08], [.72, .12]]],
  [[[.8, .15], [.3, .2], [.2, .5], [.5, .6], [.75, .75], [.4, .95]]]];
function pod(g, cx, cy, rot, open, eaten, t) { const L = 235; g.save(); g.translate(cx, cy); g.rotate(rot); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK;
  const shell = s => { g.beginPath(); g.moveTo(-L, 0); g.bezierCurveTo(-L * .55, s * 92, L * .6, s * 86, L, 0); g.bezierCurveTo(L * .5, s * 16, -L * .4, s * 18, -L, 0); g.closePath(); };
  g.lineWidth = 7; g.beginPath(); g.moveTo(-L, 0); g.bezierCurveTo(-L - 30, -8, -L - 44, -40, -L - 78, -34); g.stroke(); g.beginPath(); g.moveTo(L, 0); g.quadraticCurveTo(L + 26, 4, L + 40, -10); g.stroke();
  g.fillStyle = '#4f7a3c'; shell(1); g.fill(); g.lineWidth = 6; g.stroke();
  if (open > 0.03) { g.fillStyle = '#c7d9a2'; g.beginPath(); g.moveTo(-L * .9, 4); g.bezierCurveTo(-L * .4, 30, L * .5, 28, L * .92, 4); g.bezierCurveTo(L * .4, -8, -L * .4, -8, -L * .9, 4); g.fill();
    for (let i = 0; i < 5; i++) { const k = cl(eaten - (4 - i)), s = (1 - k) * cl(open * 3 - i * 0.15) * (1 + 0.04 * Math.sin(t * 5 + i)); if (s <= 0.02) continue; const bx = -150 + i * 75, by = 8 - Math.sin(Math.PI * k) * 60 - k * 40;
      g.fillStyle = '#8fb85c'; g.beginPath(); g.ellipse(bx, by, 33 * s, 30 * s, 0, 0, 6.3); g.fill(); g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 4; g.beginPath(); g.arc(bx - 6 * s, by - 6 * s, 15 * s, 3.5, 4.6); g.stroke(); g.strokeStyle = INK; } }
  g.translate(-L, 0); g.rotate(-open * 0.62); g.translate(L, 0); g.fillStyle = '#638f48'; shell(-1); g.fill(); g.lineWidth = 6; g.stroke();
  g.lineWidth = 3; g.globalAlpha = 0.5; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-150 + i * 75, -30, 30, 3.6, 5.8); g.stroke(); } g.restore(); }
const S = NBX.scene({ seed: 83 });
S.cam([[0, 530, 1010, 0.97], [B2, 545, 1020, 0.97], [D, 555, 1030, 0.98]]);
const back = S.layer(0.6), mid = S.layer(1);
back.wash({ e: [460, 775, 400, 120] }, '#8d86a8', 0.2, { t0: 0, dur: 1 });
mid.wash({ p: [[120, 990], [980, 990], [1120, 1450], [-40, 1450]] }, NB.BROWN, 0.42, { t0: -0.6, dur: 0.6, blur: 14 });
mid.ink(-0.8, 0.25, b => { b.poly([[-40, 1450], [120, 990], [980, 990], [1120, 1450]], { w: 7 }); for (const u of [0.24, 0.5, 0.76]) b.line(120 + 860 * u, 996, -40 + 1160 * u, 1450, { w: 2.6, prof: 'flat', col: 'gray' });
  for (let i = 0; i < 16; i++) { const x = 140 + b.R() * 800, y = 1020 + b.R() * 380; b.curve([[x, y], [x + 40, y + 5], [x + 90, y - 2]], { w: 2, prof: 'flat', col: 'pale', amp: .4 }); } }, { pen: false });
const gone = { t1: 0, fn: t => ({ a: 1 - 0.68 * cl((t - B1 - 0.5) / 0.6), dx: -30 * NBX.eio(cl((t - B1 - 0.5) / 0.8)) }) };
mid.ink(-0.6, 0.3, b => { b.disc(300, 1110, 128, { col: '#c69252', L: 30 }, 66); b.circle(300, 1110, 128, { w: 6 }, 66); for (const dx of [-60, -10, 40]) b.curve([[300 + dx - 14, 1078], [300 + dx + 6, 1106], [300 + dx + 30, 1128]], { w: 4, col: '#8a5a2a' }); b.curve([[196, 1136], [300, 1172], [404, 1140]], { w: 3, prof: 'flat', col: 'gray' }); }, { pivot: [300, 1110], ...gone });
mid.ink(-0.3, 0.5, b => { const bw = [[150, 1290], [176, 1360], [240, 1392], [330, 1392], [394, 1360], [420, 1290]]; b.fill(bw, { col: '#e8dcc0', L: 30 }); b.curve(bw, { w: 6 }); b.disc(285, 1290, 135, { col: '#d9c391', L: 20 }, 34); b.circle(285, 1290, 135, { w: 6 }, 34); b.curve([[330, 1286], [400, 1240], [470, 1216]], { w: 8, col: '#6a4c2e' }); b.disc(326, 1288, 20, { col: '#6a4c2e', L: 4 }, 11); }, { pivot: [285, 1300], ...gone });
mid.live((g, t) => { NBX.steam(g, 285, 1250, 1, t, { n: 3, a: 0.8 * (1 - cl((t - B1 - 0.5) / 0.6)) }); });
mid.ink(-0.3, 0.35, b => { const bub = [[110, 720], [400, 682], [790, 706], [822, 778], [780, 856], [430, 872], [270, 864], [140, 950], [196, 856], [120, 820]]; b.fill(bub, { col: '#f8f2e3', smooth: true, L: 60 }); b.loop(bub, { w: 6 }); }, { pen: false });
mid.ink(0.3, B1 - 0.5, b => { GL.forEach((gl, i) => { const x0 = 168 + i * 88, y0 = 736; for (const st of gl) { const P = st.map(([x, y]) => [x0 + x * 60, y0 + y * 86]); st.length > 2 ? b.curve(P, { w: 7 }) : b.line(P[0][0], P[0][1], P[1][0], P[1][1], { w: 7 }); } b.wait(70); }); });
mid.live((g, t) => {
  NBX.cross(g, 300, 1110, 70, cl((t - B1 - 0.1) / 0.4), { w: 13 }); NBX.cross(g, 285, 1300, 70, cl((t - B1 - 0.35) / 0.4), { w: 13 });
  const op = NBX.eio(cl((t - B2 - 0.15) / 0.9)), ea = cl((t - B2 - 1.1) / (D - B2 - 1.25)) * 3.4, inn = NBX.eout(cl((t - B1 - 0.9) / 0.6));
  if (inn > 0) { g.save(); g.globalAlpha = cl(inn * 2); NBX.pulse(g, 650, 1165, 300, t, { col: '#6c8f4e', a: cl((t - B2) / 0.3) * 0.7, speed: 0.5, w: 7, squash: 0.6 }); pod(g, 650 + (1 - inn) * 300, 1165, -0.22 + Math.sin(t * 1.3) * 0.012, op, ea, t); g.restore(); }
});
mid.wash({ e: [650, 1165, 300, 170] }, NB.GREEN, 0.34, { t0: B2, dur: 1.0 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, '?', 870, 800, t, B1 - 0.45, { size: 104, rot: 0.1 });
  NBX.tag(g, 'പച്ച പയർ', 680, 1335, cl((t - B2 - 0.2) / 0.3), { size: 60, lineCol: 'accent' });
  NBX.ticks(g, 2, 6, t);
}); };

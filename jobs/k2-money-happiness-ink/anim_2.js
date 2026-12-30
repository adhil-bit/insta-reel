// The researchers' dispute on a school slate: two chalks clash, then each draws its claim. White: rises, then flat after a limit. Yellow: keeps rising.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 433, wipeOut: true, wipeDur: 0.13 });
const B1 = D * 0.276, B2 = D * 0.756;
S.cam([[0, 540, 1010, 0.95], [B1, 535, 1015, 0.9], [D, 545, 1015, 0.91]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1000, 500, 380] }, '#8fa07a', 0.16, { t0: -0.5, dur: 0.8 });
const X0 = 110, X1 = 970, Y0 = 690, Y1 = 1290, OX = 230, OY = 1180;
mid.ink(-1.6, 0.1, b => { b.curve([[540, 640], [548, 650], [540, 660]], { w: 5 }); b.poly([[540, 650], [330, Y0]], { w: 2.6, prof: 'flat' }); b.poly([[540, 650], [750, Y0]], { w: 2.6, prof: 'flat' });
  b.fill([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], { col: '#b5703a', L: 160 }); b.fill([[X0 + 34, Y0 + 34], [X1 - 34, Y0 + 34], [X1 - 34, Y1 - 34], [X0 + 34, Y1 - 34]], { col: '#2c3236', L: 200 });
  b.rect(X0, Y0, X1 - X0, Y1 - Y0, { w: 8 }); b.rect(X0 + 34, Y0 + 34, X1 - X0 - 68, Y1 - Y0 - 68, { w: 5 }); for (const [x, y] of [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]) b.poly([[x, y], [x + (x < 500 ? 34 : -34), y + (y < 900 ? 34 : -34)]], { w: 3.5 });
  b.hatch(X0 + 6, Y0 + 60, 16, 480, 8, { dx: 2, dy: 40, col: '#8a552c' }); b.hatch(X1 - 26, Y0 + 60, 16, 480, 8, { dx: 2, dy: 40, col: '#8a552c' });
  b.hatch(X0 + 70, Y0 + 70, 700, 440, 14, { dx: 50, dy: 12, col: 'rgba(255,255,255,0.07)', w: 14 });                                           // old chalk dust
  b.fill([[X0 - 10, Y1], [X1 + 10, Y1], [X1 + 22, Y1 + 22], [X0 - 22, Y1 + 22]], { col: '#8a552c', L: 30 }); b.poly([[X0 - 10, Y1], [X1 + 10, Y1], [X1 + 22, Y1 + 22], [X0 - 22, Y1 + 22], [X0 - 10, Y1]], { w: 5 });
  const rag = [[760, Y1 - 2], [790, Y1 - 30], [850, Y1 - 34], [890, Y1 - 12], [884, Y1 + 4], [770, Y1 + 6]]; b.fill(rag, { col: '#d9d2bf', smooth: true, L: 12 }); b.loop(rag, { w: 4 }); });
const CH = 'rgba(240,236,224,0.94)', CY = 'rgba(232,186,84,0.96)';
function chalk(g, pts, p, col, w = 10) { if (p <= 0) return null; let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let left = L * cl(p), tip = pts[0]; g.save(); g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [lw, a, dash, off] of [[w, 0.85, [], 0], [w * 0.5, 0.5, [7, 5], 2.5]]) { let rem = left; g.lineWidth = lw; g.globalAlpha = a; g.setLineDash(dash); g.beginPath(); g.moveTo(pts[0][0], pts[0][1] + off);
    for (let i = 1; i < pts.length && rem > 0; i++) { const u = Math.min(1, rem / seg[i - 1]); tip = [NBX.mix(pts[i - 1][0], pts[i][0], u), NBX.mix(pts[i - 1][1], pts[i][1], u)]; g.lineTo(tip[0], tip[1] + off); rem -= seg[i - 1]; } g.stroke(); }
  g.restore(); return tip; }
const smooth = (a, n = 24) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, k = u * (a.length - 1), j = Math.min(a.length - 2, Math.floor(k)), f = k - j; o.push([NBX.mix(a[j][0], a[j + 1][0], f), NBX.mix(a[j][1], a[j + 1][1], f)]); } return o; };
const LIM = 560, FLAT = smooth([[OX, OY], [300, 1120], [380, 1050], [460, 995], [LIM, 962], [640, 952], [740, 950], [860, 950]], 40), RISE = smooth([[OX, OY], [320, 1105], [420, 1030], [540, 950], [660, 880], [780, 822], [870, 790]], 40);
function stick(g, x, y, rot, col) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.strokeStyle = NB.style.ink; g.lineWidth = 3.5; g.beginPath(); g.roundRect(-8, -128, 34, 128, 6); g.fill(); g.stroke(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(14, -124, 8, 120); g.restore(); }
mid.live((g, t) => {
  chalk(g, [[OX, 790], [OX, OY], [890, OY]], cl((t + 0.3) / 0.9), CH, 7); chalk(g, [[OX - 14, 812], [OX, 786], [OX + 14, 812]], cl((t - 0.5) / 0.2), CH, 6); chalk(g, [[866, OY - 14], [894, OY], [866, OY + 14]], cl((t - 0.55) / 0.2), CH, 6);
  g.save(); g.font = '800 36px Baloo, Noto'; g.fillStyle = CH; g.globalAlpha = cl((t - 0.5) / 0.4) * 0.9; g.textAlign = 'center'; g.fillText('പണം', 800, OY + 52); g.textAlign = 'left'; g.fillText('സന്തോഷം', OX + 26, 806); g.restore();
  const pa = cl((t - B1 - 0.2) / 2.0), pb = cl((t - B2 - 0.1) / 0.9);
  const ta = chalk(g, FLAT, pa, CH, 11), tb = chalk(g, RISE, pb, CY, 11);
  chalk(g, [[LIM, OY], [LIM, 850]], cl((t - B1 - 1.1) / 0.5), 'rgba(240,236,224,0.6)', 5);
  if (cl((t - B1 - 1.1) / 0.5) > 0) { g.save(); g.setLineDash([]); g.restore(); }
  // the two chalks: they clash over the slate first, then each one draws its own line, then rests on the ledge
  const clash = cl((t - 0.2) / 0.3) * (1 - cl((t - B1 + 0.15) / 0.3)), kn = Math.abs(Math.sin(t * 7.5));
  const ax = pa > 0 && pa < 1 ? ta[0] : NBX.mix(300, 520 - kn * 26, clash), ay = pa > 0 && pa < 1 ? ta[1] : NBX.mix(Y1 + 2, 1000, clash), ar = pa > 0 && pa < 1 ? 0.5 : NBX.mix(1.45, 0.7 - kn * 0.2, clash);
  const drawnB = pb > 0 && pb < 1, bx = drawnB ? tb[0] : NBX.mix(480, 560 + kn * 26, clash), by = drawnB ? tb[1] : NBX.mix(Y1 + 2, 1000, clash), br = drawnB ? 0.5 : NBX.mix(1.5, -0.7 + kn * 0.2, clash);
  stick(g, ax, ay, ar, '#f3efe4'); stick(g, bx, by, br, '#e3b450');
  if (clash > 0.9) NBX.burst(g, 540, 930, 80, (t * 2.6) % 1, { n: 7, w: 5, col: 'rgba(240,236,224,0.9)' });
  NBX.tag(g, 'പരിധി', LIM, 1224, cl((t - B1 - 1.4) / 0.3), { size: 44 });
  NBX.tag(g, 'കൂട്ടില്ല', 780, 1030, cl((t - B1 - 2.3) / 0.3), { size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'കൂട്ടും!', 650, 772, t, B2 + 0.95, { size: 56, rot: -0.07 });
  NBX.ticks(g, 2, 6, t);
}); };

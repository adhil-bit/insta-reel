// HOOK · the first fish curry is on the paper at frame 1: a clay pot on a burner, charred underneath, a fish tail over the rim. Salt keeps pouring, one lonely chilli, then the cook's own verdict is stamped on it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const TERRA = '#b5643c', CURRY = '#a8361f', OCH = '#c99a4e', SAGE = '#6f8f5a', LEAF = '#3f5f3a';
// clay curry pot (chatti). (x, y) = centre of its base. o.burnt: charred bottom; o.fish: fish pieces in the curry; o.empty: no curry
function chatti(b, x, y, s = 1, o = {}) { b.push(x, y, s);
  const body = [[-250, -170], [-264, -128], [-236, -60], [-150, -8], [0, 4], [150, -8], [236, -60], [264, -128], [250, -170]];
  b.fill(body, { col: TERRA, smooth: false, L: 120 }); b.fill([[120, -170], [250, -170], [264, -128], [236, -60], [150, -8], [60, 2], [150, -70]], { col: '#8f4a2a', a: 0.6, L: 30 });
  if (o.burnt) { b.fill([[-250, -92], [-236, -60], [-150, -8], [0, 4], [150, -8], [236, -60], [250, -92], [170, -84], [90, -70], [0, -82], [-90, -68], [-170, -86]], { col: '#1d1a18', a: 0.93, L: 40 }); for (const [sx, sh] of [[-190, 50], [-110, 36], [-30, 58], [60, 40], [130, 54], [200, 40]]) b.curve([[sx - 18, -76], [sx, -80 - sh], [sx + 16, -74]], { w: 9, col: '#1d1a18', prof: 'tip' }); b.hatch(-200, -120, 400, 40, 14, { dx: 6, dy: -26, col: '#1d1a18', w: 3.4 }); }
  b.curve(body, { w: 8 }); b.curve([[-236, -150], [-244, -120], [-214, -64]], { w: 4, col: '#e2a878', prof: 'flat' });
  b.disc(0, -170, 252, { col: '#9a5330', L: 30 }, 46); b.arc(0, -170, 252, 0, 6.3, { w: 7 }, 46);
  b.disc(0, -168, 226, { col: o.empty ? '#6e3a22' : CURRY, L: 30 }, 35); b.arc(0, -168, 226, 0, 6.3, { w: 4 }, 35);
  if (!o.empty) { for (const [cx, cy, r] of [[-120, -172, 30], [60, -158, 40], [150, -176, 22], [-30, -186, 18]]) b.arc(cx, cy, r, 0.4, 5.2, { w: 2.6, col: '#e0a04a', prof: 'flat' }, r * 0.3);
    if (o.fish !== false) { for (const [fx, fy, fr] of [[-90, -176, 0.1], [84, -170, -0.15]]) { b.push(fx, fy, 1, fr); const st = [[-56, 4], [-40, -16], [0, -22], [44, -14], [58, 4], [36, 12], [-36, 12]]; b.fill(st, { col: '#e6d9bd', smooth: true, L: 12 }); b.loop(st, { w: 4 }); b.line(-34, -4, 36, -4, { w: 2.4, prof: 'flat', col: 'gray' }); for (let i = -2; i <= 2; i++) b.line(i * 14, -12, i * 14 + 4, 4, { w: 2, prof: 'flat', col: 'gray' }); b.pop(); }
      const tl = [[176, -176], [204, -236], [186, -300], [232, -266], [286, -290], [262, -228], [226, -172]]; b.fill(tl, { col: '#8d9aa3', L: 14 }); b.poly([...tl, tl[0]], { w: 4.5 }); b.line(206, -232, 196, -286, { w: 2.2, prof: 'flat' }); b.line(216, -226, 232, -262, { w: 2.2, prof: 'flat' }); b.line(226, -220, 270, -276, { w: 2.2, prof: 'flat' }); }
    for (const [lx, ly, lr] of [[-10, -160, 0.4], [-160, -160, -0.5], [130, -152, 0.2]]) { b.push(lx, ly, 1, lr); b.disc(0, 0, 17, { col: LEAF, L: 4 }, 6); b.line(-15, 0, 15, 0, { w: 1.6, prof: 'flat', col: '#24381f' }); b.pop(); } }
  const A = { rim: b.pt(0, -170), top: b.pt(0, -216), base: b.pt(0, 0) }; b.pop(); return A; }
const B1 = D * 0.227, B2 = D * 0.487, B3 = D * 0.857;
const S = NBX.scene({ seed: 601 });
S.cam([[0, 540, 1040, 1.0], [B2, 550, 1050, 1.04, 'out'], [D, 560, 1050, 1.06]]); S.shake(B2 + 0.42, 9, 0.35);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [560, 1080, 400, 300] }, OCH, 0.26, { t0: -1, dur: 0.6 }); far.wash({ e: [600, 820, 260, 150] }, '#6f7f8c', 0.16, { t0: -1, dur: 0.6, m: { drift: 20, hz: 0.2 } });
mid.ink(-0.6, 0, b => { b.curve([[-200, 1352], [300, 1346], [700, 1350], [1280, 1344]], { w: 6 }); b.hatch(300, 1360, 520, 24, 12, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
// the burner
mid.ink(-1.4, 0, b => { b.push(560, 1350, 1); b.fill([[-210, -56], [210, -56], [226, 0], [-226, 0]], { col: '#5a5d63', L: 40 }); b.poly([[-210, -56], [210, -56], [226, 0], [-226, 0], [-210, -56]], { w: 7 }); b.line(-200, -36, 200, -36, { w: 2.6, prof: 'flat', col: '#9aa0a8' });
  b.disc(-150, -24, 15, { col: '#1d1a18', L: 5 }); b.line(-150, -24, -150, -37, { w: 3, col: 'paper', prof: 'flat' }); b.disc(0, -64, 92, { col: '#2a2a2c', L: 10 }, 12);
  for (const x of [-140, 140]) { b.poly([[x, -56], [x * 0.92, -112], [x * 0.55, -116]], { w: 7 }); } b.pop(); }, { pen: false });
let P; mid.ink(-2.6, 0, b => { P = chatti(b, 560, 1240, 1.08, { burnt: true }); }, { pivot: [560, 1240], fn: t => ({ rot: 0.006 * Math.sin(t * 13) }) });
// the ladle resting in the pot
mid.ink(-1.2, 0, b => { b.curve([[420, 1050], [330, 930], [250, 800]], { w: 11, prof: 'flat', col: '#6f4e2c' }); b.curve([[414, 1046], [326, 928], [246, 798]], { w: 3, prof: 'flat' }); b.disc(246, 792, 12, { col: '#6f4e2c', L: 4 }); }, { pen: false });
// the salt jar, tipped over the pot
let JM; mid.ink(-1.8, 0, b => { b.push(790, 800, 1, 4.05); const j = [[-58, 96], [-62, -50], [-44, -84], [-44, -112], [44, -112], [44, -84], [62, -50], [58, 96]]; b.fill(j, { col: '#e9eef0', a: 0.85, L: 30 }); b.fill([[-56, 92], [-58, 0], [58, -20], [56, 92]], { col: '#ffffff', L: 20 }); b.poly([...j, j[0]], { w: 6 }); b.line(-48, -112, 48, -112, { w: 9 });
  b.curve([[-44, 80], [-48, 10], [-40, -44]], { w: 3, col: 'gray', prof: 'flat' }); for (let i = 0; i < 12; i++) b.disc(-44 + b.R() * 88, 6 + b.R() * 78, 2.6, { col: '#b9c0c4', L: 1 }); JM = b.pt(-30, -116); b.pop(); },
  { pivot: [790, 800], fn: t => ({ rot: 0.05 * Math.sin(t * 9) * cl((t - B1 + 0.3) / 0.3) * (1 - cl((t - B2) / 0.5)) + 0.02 * Math.sin(t * 2) }) });
// one lonely chilli
mid.ink(-1, 0, b => { b.push(250, 1330, 1.1, -0.2); const ch = [[-52, 0], [-30, -13], [20, -12], [56, 2], [22, 10], [-28, 12]]; b.fill(ch, { col: '#b3261e', smooth: true, L: 10 }); b.loop(ch, { w: 4 }); b.curve([[-50, 0], [-70, -6], [-80, -20]], { w: 5, col: LEAF }); b.curve([[-30, -4], [0, -6], [30, -2]], { w: 2.2, col: '#e58a7a', prof: 'flat' }); b.pop(); }, { pen: false });
mid.live((g, t) => {
  // salt: a steady trickle that turns into a pour
  const sa = 0.35 + 0.65 * cl((t - B1 + 0.3) / 0.3) * (1 - 0.7 * cl((t - B2) / 0.6)), [x0, y0] = JM, x1 = 640, y1 = P.rim[1] - 6; g.fillStyle = '#ffffff'; g.strokeStyle = 'rgba(40,36,32,0.45)'; g.lineWidth = 1.5;
  for (let i = 0; i < 46; i++) { const u = (t * 1.5 + i / 46 + (i * 0.37) % 0.1) % 1; if ((i % 10) / 10 > sa) continue; const x = x0 + (x1 - x0) * u + Math.sin(i * 7) * 12 * u, y = y0 + (y1 - y0) * u * u; g.globalAlpha = Math.min(1, u * 10); g.beginPath(); g.arc(x, y, 3.6 + (i % 3), 0, 6.2832); g.fill(); g.stroke(); } g.globalAlpha = 1;
  NBX.steam(g, P.top[0] - 120, P.top[1] + 10, 1.5, t, { n: 3, a: 0.75, h: 170 }); NBX.steam(g, P.top[0] + 40, P.top[1], 1.3, t + 1.1, { n: 2, a: 0.6, h: 150 });
  NBX.steam(g, 330, 1210, 1.0, t + 0.5, { n: 2, a: 0.8, col: '#1d1a18', h: 130 }); NBX.steam(g, 800, 1215, 1.0, t + 1.6, { n: 2, a: 0.8, col: '#1d1a18', h: 130 });
  for (const [fx, k] of [[-80, 1], [-25, 1.15], [30, 1.1], [85, 0.95]]) NBX.flame(g, 560 + fx, 1250, 0.42 * k, t + fx);
  NBX.tag(g, 'ഉപ്പ് കൂടി', 420, 760, cl((t - B1 + 0.05) / 0.3), { size: 54, to: [700, 880], lineCol: 'accent' });
  NBX.tag(g, 'എരിവ് കുറഞ്ഞു', 330, 1412, cl((t - B1 - (B2 - B1) * 0.5) / 0.3), { size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'അടിപൊളി!', 440, 880, t, B2 + 0.4, { size: 76, rot: -0.08 });
  NBX.write(g, '?', 185, 1160, cl((t - B3) / 0.3), { size: 220, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };

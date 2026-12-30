// HOOK · a balance: the heavy golden crown ("you are so clever") outweighs a small watered seedling. Then the beam swings the other way.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
function crown(b, x, y, s, o = {}) { b.push(x, y, s, o.rot ?? 0); const P = [[-150, -44], [-172, -176], [-128, -100], [-86, -206], [-42, -100], [0, -236], [42, -100], [86, -206], [128, -100], [172, -176], [150, -44]];
  b.fill(P, { col: o.col ?? '#d2a03c', L: 60 }); b.poly([...P, P[0]], { w: 7 }); const B = [[-156, -48], [156, -48], [150, 0], [-150, 0]]; b.fill(B, { col: o.band ?? '#a97a2a', L: 30 }); b.poly([...B, B[0]], { w: 7 });
  for (const [px, py] of [[-172, -176], [-86, -206], [0, -236], [86, -206], [172, -176]]) { b.disc(px, py - 8, 13, { col: 'paper', L: 6 }); b.circle(px, py - 8, 13, { w: 4 }); }
  b.fill([[0, -42], [18, -24], [0, -6], [-18, -24]], { col: 'accent', L: 8 }); b.disc(-82, -24, 10, { col: '#5f7f95', L: 5 }); b.disc(82, -24, 10, { col: '#5f7f95', L: 5 });
  b.line(-112, -62, -100, -92, { w: 3, prof: 'flat', col: 'gray' }); b.line(14, -62, 22, -150, { w: 3, prof: 'flat', col: 'gray' }); b.line(104, -62, 116, -96, { w: 3, prof: 'flat', col: 'gray' }); b.pop(); }
function pot(b, x, y, s, h, o = {}) { b.push(x, y, s); const G = o.leaf ?? '#7f9468', sw = o.sway ?? 0, sx = u => 8 * Math.sin(u * 3) + sw * u * u;
  if (h > 0) { const pts = []; for (let i = 0; i <= 6; i++) pts.push([sx(i / 6 * h / 300), -128 - h * i / 6]); b.curve(pts, { w: 7, col: '#4f6b3a' });
    for (let i = 0; i * 72 + 46 < h; i++) { const hh = 46 + i * 72, L = Math.min(1, (h - hh) / 60) * (58 - i * 3), sd = i % 2 ? 1 : -1, x0 = sx(hh / 300), y0 = -128 - hh, lf = [[x0, y0], [x0 + sd * L * .45, y0 - L * .72], [x0 + sd * L * 1.5, y0 - L * .62], [x0 + sd * L * .95, y0 + L * .02]]; b.fill(lf, { col: G, smooth: true, L: 14 }); b.loop(lf, { w: 4 }); b.line(x0, y0, x0 + sd * L * 1.1, y0 - L * .42, { w: 2, prof: 'flat', amp: .4 }); }
    const tx = sx(h / 300), ty = -128 - h, f = o.flower ?? 0; if (f > 0) { for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + .3; b.disc(tx + Math.cos(a) * 30 * f, ty + Math.sin(a) * 30 * f, 21 * f, { col: 'accent', L: 6 }); } b.disc(tx, ty, 15 * f, { col: '#d9a23a', L: 6 }); b.circle(tx, ty, 15 * f, { w: 3 }); }
    else for (const sd of [-1, 1]) { const lf = [[tx, ty + 6], [tx + sd * 12, ty - 22], [tx + sd * 40, ty - 34], [tx + sd * 26, ty - 6]]; b.fill(lf, { col: G, smooth: true, L: 8 }); b.loop(lf, { w: 3.5 }); } }
  const P = [[-70, 0], [70, 0], [88, -110], [-88, -110]]; b.fill(P, { col: '#b5623f', L: 30 }); b.poly([...P, P[0]], { w: 7 }); const Rm = [[-100, -138], [100, -138], [98, -108], [-98, -108]]; b.fill(Rm, { col: '#c67a55', L: 20 }); b.poly([...Rm, Rm[0]], { w: 6 });
  b.line(-52, -84, -44, -22, { w: 3, prof: 'flat', col: 'paper' }); b.pop(); }
const B1 = D * 0.265, B2 = D * 0.704;
const S = NBX.scene({ seed: 421 });
S.cam([[0, 540, 978, 1.0], [D, 546, 984, 1.01]]); S.shake(B2 + 0.45, 12, 0.4);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [260, 980, 240, 240] }, NB.GOLD, 0.34, { t0: -1, dur: 0.6 }); far.wash({ e: [820, 960, 220, 220] }, NB.GREEN, 0.26, { t0: -1, dur: 0.6 });
far.ridge(1210, 60, 'rgba(90,100,90,0.2)', { seed: 8, t0: -1 });
mid.ink(-1.6, -0.1, b => { b.line(540, 836, 540, 1266, { w: 15, prof: 'flat' }); b.fill([[430, 1300], [650, 1300], [606, 1260], [474, 1260]], { L: 40 }); b.line(520, 1040, 560, 1040, { w: 4, col: 'paper', prof: 'flat' }); b.line(520, 1056, 560, 1056, { w: 4, col: 'paper', prof: 'flat' }); }, { pen: false });
mid.ink(-0.7, 0.45, b => NBX.ground(b, -200, 1280, 1302, { tufts: 5, stones: 3 }));
const th = t => { const u = cl((t - B2) / 0.6), e = 1 - Math.pow(1 - u, 3); return 0.2 - 0.38 * e + (u > 0 ? 0.06 * Math.sin((t - B2) * 10) * Math.exp(-(t - B2) * 2.4) : 0.014 * Math.sin(t * 2.4)); };
const L0 = 296, PV = [540, 828], ST = 236;
mid.live((g, t) => { const a = th(t), Lx = PV[0] - L0 * Math.cos(a), Ly = PV[1] + L0 * Math.sin(a), Rx = PV[0] + L0 * Math.cos(a), Ry = PV[1] - L0 * Math.sin(a), h = 62 + 96 * NBX.eio(cl((t - B1) / 1.6));
  NBX.now(g, b => { b.line(Lx, Ly, Rx, Ry, { w: 13 }); b.disc(PV[0], PV[1], 22, { L: 8 }); b.disc(PV[0], PV[1], 8, { col: 'paper', L: 4 });
    for (const [ex, ey] of [[Lx, Ly], [Rx, Ry]]) { b.disc(ex, ey, 10, { L: 4 }); b.line(ex, ey, ex - 124, ey + ST, { w: 3.5, prof: 'flat' }); b.line(ex, ey, ex + 124, ey + ST, { w: 3.5, prof: 'flat' }); b.fill([[ex - 138, ey + ST - 4], [ex + 138, ey + ST - 4], [ex + 86, ey + ST + 32], [ex - 86, ey + ST + 32]], { L: 20 }); }
    crown(b, Lx, Ly + ST - 4, 0.7); pot(b, Rx, Ry + ST - 4, 0.78, h, { sway: 6 * Math.sin(t * 2) }); }, 3);
  const k = cl((t - B1) / 0.3) * (1 - cl((t - B2) / 0.3)); for (let i = 0; i < 3; i++) { const ph = (t * 1.1 + i / 3) % 1, x = Rx - 20 + i * 22, y = Ry - 110 + ph * ph * 190; g.save(); g.globalAlpha = k * Math.min(1, ph * 6, (1 - ph) * 5); g.fillStyle = '#4f7896'; g.beginPath(); g.moveTo(x, y - 20); g.quadraticCurveTo(x + 13, y, x, y + 10); g.quadraticCurveTo(x - 13, y, x, y - 20); g.fill(); g.restore(); } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ബുദ്ധിമാൻ!', 262, 722, cl((t - 0.25) / 0.3), { size: 56 });
  NBX.stamp(g, 'മറ്റൊന്ന്', 740, 1232, t, B2 + 0.5, { size: 66, rot: -0.07 });
  NBX.ticks(g, 0, 6, t);
}); };

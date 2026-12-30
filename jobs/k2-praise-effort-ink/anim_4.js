// Next time: the watering can tips, the words pour out, and the seedling grows and flowers. The crown is left hanging on a nail.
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
const B1 = D * 0.322, B2 = D * 0.585;
const S = NBX.scene({ seed: 425 });
S.cam([[0, 530, 1004, 1.0], [D, 548, 992, 1.01]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [660, 1010, 260, 330] }, NB.GOLD, 0.3, { t0: B1, dur: 1.6 }); far.wash({ e: [600, 1330, 480, 40] }, NB.GREEN, 0.3, { t0: -0.5, dur: 0.6 });
mid.ink(-0.5, 0.5, b => NBX.ground(b, -200, 1280, 1302, { tufts: 6, stones: 3 }), { pen: false });
const CX = 300, CY = 930, phi = t => 0.02 + 0.46 * NBX.eio(cl((t - 0.25) / (B1 - 0.35))) + 0.02 * Math.sin(t * 3);
mid.ink(-0.8, 0.25, b => { b.push(CX, CY, 1); const Bd = [[-92, -14], [92, -14], [78, 134], [-78, 134]], Sp = [[80, 62], [226, -44], [242, -24], [84, 106]];
  b.curve([[-86, 6], [-176, -6], [-184, 96], [-80, 112]], { w: 11 }); b.curve([[-62, -14], [-26, -84], [48, -84], [80, -14]], { w: 8 });
  b.fill(Sp, { col: '#6f8798', L: 30 }); b.poly([...Sp, Sp[0]], { w: 6 }); b.fill([[216, -70], [264, -22], [250, -8], [202, -56]], { L: 10 });
  b.fill(Bd, { col: '#6f8798', L: 60 }); b.poly([...Bd, Bd[0]], { w: 7 }); b.line(-88, 26, 88, 26, { w: 3, col: 'paper', prof: 'flat' }); b.line(-82, 92, 82, 92, { w: 3, col: 'paper', prof: 'flat' }); b.line(-56, 44, -52, 80, { w: 3, col: 'paper', prof: 'flat' }); b.pop(); },
  { pivot: [CX, CY], boil: false, fn: t => ({ rot: phi(t) }) });
const hgt = t => 64 + 262 * NBX.eio(cl((t - B1 + 0.2) / (D - B1 - 0.9)));
mid.live((g, t) => { const a = phi(t), tx = CX + 244 * Math.cos(a) + 40 * Math.sin(a), ty = CY + 244 * Math.sin(a) - 40 * Math.cos(a), k = cl((a - 0.3) / 0.12);
  for (let i = 0; i < 16; i++) { const ph = (t * 1.5 + i / 16) % 1, sp = (i % 4 - 1.5) * 9, x = tx + (650 + sp * 3 - tx) * ph, y = ty + sp + (1166 - ty - sp) * ph * ph - 30 * Math.sin(Math.PI * ph) * 0; g.save(); g.globalAlpha = k * Math.min(1, ph * 8, (1 - ph) * 6); g.fillStyle = '#4f7896'; g.beginPath(); g.ellipse(x, y, 5, 10, -0.5 + ph, 0, 6.3); g.fill(); g.restore(); }
  NBX.now(g, b => pot(b, 660, 1300, 0.95, hgt(t), { sway: 12 * Math.sin(t * 1.8), flower: cl((t - B2 - 0.7) / 0.8) }), 5);
  NBX.bubbles(g, [{ x: 190, y: 650, w: 520, h: 96, t0: B1 - 0.15, side: 'l', text: 'നീ എത്ര നന്നായി ശ്രമിച്ചു!', size: 42, col: '#fbf7ee' }], t); });
mid.ink(B2, B2 + 0.9, b => { b.disc(850, 900, 9, { L: 6 }); b.poly([[806, 972], [850, 902], [894, 972]], { w: 3, prof: 'flat' }); crown(b, 850, 1060, 0.38, { rot: 0.12, col: '#d8c79a', band: '#b9a878' }); }, { ghost: 0, pivot: [850, 900], sway: 0.03, hz: 0.4 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

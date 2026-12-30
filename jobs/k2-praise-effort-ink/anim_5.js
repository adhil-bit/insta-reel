// Closing question chalked on the slate, the flowering plant beside it, comment bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
function pot(b, x, y, s, h, o = {}) { b.push(x, y, s); const G = o.leaf ?? '#7f9468', sw = o.sway ?? 0, sx = u => 8 * Math.sin(u * 3) + sw * u * u;
  if (h > 0) { const pts = []; for (let i = 0; i <= 6; i++) pts.push([sx(i / 6 * h / 300), -128 - h * i / 6]); b.curve(pts, { w: 7, col: '#4f6b3a' });
    for (let i = 0; i * 72 + 46 < h; i++) { const hh = 46 + i * 72, L = Math.min(1, (h - hh) / 60) * (58 - i * 3), sd = i % 2 ? 1 : -1, x0 = sx(hh / 300), y0 = -128 - hh, lf = [[x0, y0], [x0 + sd * L * .45, y0 - L * .72], [x0 + sd * L * 1.5, y0 - L * .62], [x0 + sd * L * .95, y0 + L * .02]]; b.fill(lf, { col: G, smooth: true, L: 14 }); b.loop(lf, { w: 4 }); b.line(x0, y0, x0 + sd * L * 1.1, y0 - L * .42, { w: 2, prof: 'flat', amp: .4 }); }
    const tx = sx(h / 300), ty = -128 - h, f = o.flower ?? 0; if (f > 0) { for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + .3; b.disc(tx + Math.cos(a) * 30 * f, ty + Math.sin(a) * 30 * f, 21 * f, { col: 'accent', L: 6 }); } b.disc(tx, ty, 15 * f, { col: '#d9a23a', L: 6 }); b.circle(tx, ty, 15 * f, { w: 3 }); }
    else for (const sd of [-1, 1]) { const lf = [[tx, ty + 6], [tx + sd * 12, ty - 22], [tx + sd * 40, ty - 34], [tx + sd * 26, ty - 6]]; b.fill(lf, { col: G, smooth: true, L: 8 }); b.loop(lf, { w: 3.5 }); } }
  const P = [[-70, 0], [70, 0], [88, -110], [-88, -110]]; b.fill(P, { col: '#b5623f', L: 30 }); b.poly([...P, P[0]], { w: 7 }); const Rm = [[-100, -138], [100, -138], [98, -108], [-98, -108]]; b.fill(Rm, { col: '#c67a55', L: 20 }); b.poly([...Rm, Rm[0]], { w: 6 });
  b.line(-52, -84, -44, -22, { w: 3, prof: 'flat', col: 'paper' }); b.pop(); }
function slate(b, x, y, w, h, rot = 0) { b.push(x, y, 1, rot); const F = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], I = [[-w / 2 + 34, -h / 2 + 34], [w / 2 - 34, -h / 2 + 34], [w / 2 - 34, h / 2 - 34], [-w / 2 + 34, h / 2 - 34]];
  b.fill(F, { col: '#9a7446', L: 80 }); b.fill(I, { col: '#2b2a28', L: 120 }); b.poly([...F, F[0]], { w: 7 }); b.poly([...I, I[0]], { w: 4 }); for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.line(sx * w / 2, sy * h / 2, sx * (w / 2 - 34), sy * (h / 2 - 34), { w: 3, prof: 'flat' });
  b.line(-w / 2 + 60, -h / 2 + 17, -w / 2 + 180, -h / 2 + 17, { w: 2.5, prof: 'flat', col: '#6f5231' }); b.line(w / 2 - 200, h / 2 - 17, w / 2 - 70, h / 2 - 17, { w: 2.5, prof: 'flat', col: '#6f5231' }); b.pop(); }
const B1 = D * 0.769;
const S = NBX.scene({ seed: 426 });
S.cam([[0, 540, 1030, 1.05], [D, 540, 1000, 0.98]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [830, 1050, 210, 300] }, NB.GOLD, 0.3, { t0: -0.5, dur: 0.6 }); far.wash({ e: [540, 1330, 500, 40] }, NB.GREEN, 0.28, { t0: -0.5, dur: 0.6 });
mid.ink(-0.5, 0.4, b => NBX.ground(b, -200, 1280, 1302, { tufts: 5, stones: 2 }), { pen: false });
mid.ink(-0.9, 0.15, b => { b.line(240, 1300, 320, 900, { w: 9, prof: 'flat' }); b.line(650, 1300, 580, 900, { w: 9, prof: 'flat' }); slate(b, 445, 1050, 560, 370, -0.04); b.fill([[690, 1282], [746, 1276], [748, 1294], [692, 1300]], { col: '#fbf7ee', L: 6 }); b.poly([[690, 1282], [746, 1276], [748, 1294], [692, 1300], [690, 1282]], { w: 3 }); });
mid.live((g, t) => { g.save(); g.translate(445, 1050); g.rotate(-0.04); g.translate(-445, -1050); NBX.write(g, 'വാക്ക് ഏത്?', 445, 1080, cl((t - 0.1) / 0.8), { size: 92, font: 'Baloo, Noto', weight: 800, col: '#f3ecda' }); g.restore();
  NBX.now(g, b => pot(b, 850, 1300, 0.9, 300, { sway: 14 * Math.sin(t * 1.8), flower: 1 }), 5);
  NBX.bubbles(g, [{ x: 560, y: 700, w: 300, h: 96, t0: D * 0.4, side: 'r', text: 'ബുദ്ധിമാൻ!', size: 48 }, { x: 180, y: 720, w: 200, h: 84, t0: B1 - 0.15, typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };

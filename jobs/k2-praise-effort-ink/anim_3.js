// TWIST · two ways up. The crown takes the two low, easy steps and stays there. The seedling takes the steep stairs, slips back one step, and climbs on to the top.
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
const B1 = D * 0.103, B2 = D * 0.236, B3 = D * 0.667;
const S = NBX.scene({ seed: 424, wipeIn: true, wipeDur: 0.13 });
const HOP = 0.33, P0 = B3 - 0.25, SLIP = P0 + 4 * HOP;
S.cam([[0, 530, 1000, 1.0], [B3, 540, 1000, 1.0], [D, 552, 992, 1.01]]); S.shake(SLIP + 0.2, 12, 0.4);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [900, 720, 110, 110] }, NB.GOLD, 0.5, { t0: 0, dur: 1 }); far.wash({ p: [[540, 1300], [1100, 1300], [1100, 780], [900, 780]] }, NB.GREEN, 0.2, { t0: 0.2, dur: 1.2, blur: 24 }); far.wash({ e: [290, 1270, 190, 60] }, NB.GOLD, 0.26, { t0: 0.2, dur: 1 });
far.ridge(1200, 60, 'rgba(90,100,90,0.18)', { seed: 15 });
const sx = k => 540 + 60 * k, sy = k => 1300 - 86 * k;
mid.ink(-0.6, 0.9, b => { const P = [[sx(0), 1300]]; for (let k = 0; k < 6; k++) P.push([sx(k), sy(k + 1)], [sx(k + 1), sy(k + 1)]); P.push([1200, sy(6)]); b.poly(P, { w: 8 }); for (let k = 0; k < 6; k++) b.hatch(sx(k) + 6, sy(k + 1) + 12, 40, 50, 3, { dx: 14, dy: 20, col: 'gray' }); b.line(sx(6) + 6, sy(6) + 10, sx(6) + 6, 1300, { w: 3, col: 'pale', prof: 'flat' }); });
mid.ink(-0.4, 0.7, b => { b.poly([[440, 1300], [420, 1300], [420, 1260], [290, 1260], [290, 1220], [150, 1220], [150, 1300]], { w: 8 }); b.hatch(170, 1236, 220, 50, 5, { dx: 16, dy: 10, col: 'gray' }); NBX.ground(b, -200, 1280, 1302, { tufts: 3, stones: 2 }); }, { pen: false });
const hop = (pts, T0, t) => { const k = cl((t - T0) / HOP, 0, pts.length - 1.0001), i = Math.floor(k), f = NBX.eio(k - i); return [NBX.mix(pts[i][0], pts[i + 1][0], f), NBX.mix(pts[i][1], pts[i + 1][1], f) - 46 * Math.sin(Math.PI * f), i, f]; };
const CP = [[408, 1300], [356, 1260], [356, 1260], [228, 1220]], C0 = B2 + 0.25;
mid.ink(-1, 0, b => crown(b, 408, 1300, 0.42), { pivot: [408, 1300], boil: false, pen: false, fn: t => { const [x, y, i, f] = hop(CP, C0, t); return { dx: x - 408, dy: y - 1300, rot: 0.1 * Math.sin(Math.PI * f) * (i === 1 ? 0 : -1) }; } });
const st = k => [sx(k) + 30, sy(k + 1)], PP = [[502, 1300], st(0), st(1), st(2), st(3), st(2), st(3), st(4), st(5), [sx(6) + 44, sy(6)]];
mid.live((g, t) => { const [x, y, i, f] = hop(PP, P0, t), slip = i === 4 ? Math.sin(Math.PI * f) * 0.5 : 0, top = cl((t - P0 - 9 * HOP) / 0.8);
  g.save(); g.translate(x, y); g.rotate(slip); NBX.now(g, b => pot(b, 0, 0, 0.44, 96 + 110 * top, { sway: 8 * Math.sin(t * 2.4), flower: top > 0.6 ? (top - 0.6) / 0.4 : 0 }), 6); g.restore();
  NBX.burst(g, st(3)[0], st(3)[1] - 60, 110, cl((t - SLIP - 0.15) / 0.4), { n: 8 });
  NBX.tag(g, 'എളുപ്പമുള്ളത്', 330, 1084, cl((t - C0 - 0.9) / 0.3), { size: 46 });
  NBX.tag(g, 'പിടിച്ചുനിന്നു', 560, 850, cl((t - SLIP - 0.6) / 0.3), { size: 54, lineCol: 'accent', rot: 0.02 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1998', 270, 740, cl((t - B1) / 0.9), { size: 112 }); NBX.tag(g, 'പഠനം', 520, 708, cl((t - B1 - 0.6) / 0.3), { size: 50 });
  NBX.birds(g, t, { n: 3, y: 640, speed: 30 });
  NBX.ticks(g, 3, 6, t);
}); };

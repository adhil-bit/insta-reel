// Closing question: the little clay pot, lid lifted on a wisp of steam, and one empty plate with its spoon. Who ate it? A reply starts typing.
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
const B1 = D * 0.478, B2 = D * 0.731, TY = 1330;
const S = NBX.scene({ seed: 606 });
S.cam([[0, 470, 1130, 1.14], [D, 540, 1060, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [340, 1130, 280, 250] }, TERRA, 0.22, { t0: -0.5, dur: 0.8 }); far.wash({ e: [800, 1260, 200, 110] }, OCH, 0.26, { t0: B1 - 0.2, dur: 0.8 });
mid.ink(-0.5, 0.3, b => { b.curve([[-200, TY + 2], [300, TY - 4], [700, TY], [1280, TY - 6]], { w: 6 }); b.hatch(180, TY + 10, 420, 22, 10, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
let P; mid.ink(-0.9, 0.7, b => { P = chatti(b, 340, TY - 4, 0.86, { fish: false }); });
// the lid, lifted and rocking on the steam
mid.ink(-0.5, 0.9, b => { b.push(340, TY - 4 - 196, 0.86); const ld = [[-236, 0], [-150, -52], [0, -70], [150, -52], [236, 0]]; b.fill([...ld, [0, 22]], { col: '#9a5330', smooth: false, L: 30 }); b.curve(ld, { w: 7 }); b.curve([[-236, 0], [0, 24], [236, 0]], { w: 6 }); b.disc(0, -84, 22, { col: '#8f4a2a', L: 6 }, 16); b.circle(0, -84, 22, { w: 5 }, 16); b.curve([[-170, -18], [-100, -44], [-20, -54]], { w: 3, col: '#e2a878', prof: 'flat' }); b.pop(); },
  { pivot: [540, TY - 200], t1: 0, fn: t => ({ rot: -0.16 - 0.03 * Math.sin(t * 3.1), dy: -34 - 8 * Math.sin(t * 3.1) }) });
// an empty plate and its spoon
mid.ink(B1 - 0.6, B1 + 0.2, b => { b.disc(800, TY - 22, 150, { col: '#cfd4d8', L: 40 }, 34); b.arc(800, TY - 22, 150, 0, 6.3, { w: 6.5 }, 34); b.arc(800, TY - 24, 112, 0, 6.3, { w: 2.6, prof: 'flat', col: 'gray' }, 22); b.arc(800, TY - 22, 140, 3.5, 4.4, { w: 3.5, col: '#ffffff', prof: 'flat' }, 30);
  for (let i = 0; i < 3; i++) b.arc(790, TY - 24, 40 + i * 20, 0.4 + i * 0.4, 2.2 + i * 0.5, { w: 3, col: 'rgba(168,54,31,0.3)', prof: 'tip' }, 8 + i * 4);
  b.push(850, TY - 30, 1, 1.25); b.fill([[-14, -60], [0, -74], [14, -60], [14, -30], [0, -18], [-14, -30]], { col: '#e3e7ea', smooth: true, L: 8 }); b.loop([[-14, -60], [0, -74], [14, -60], [14, -30], [0, -18], [-14, -30]], { w: 4 }); b.line(0, -18, 0, 90, { w: 8, prof: 'flat', col: '#b9c0c4' }); b.line(-4, -16, -4, 90, { w: 2.2, prof: 'flat' }); b.line(4, -16, 4, 90, { w: 2.2, prof: 'flat' }); b.pop(); }, { ghost: 0 });
mid.live((g, t) => { NBX.steam(g, 300, TY - 190, 1.5, t, { n: 3, a: 0.8, h: 180 }); NBX.steam(g, 420, TY - 196, 1.2, t + 1, { n: 2, a: 0.6, h: 150 });
  NBX.ring(g, 800, TY - 22, 186, 62, cl((t - B1 - 0.4) / 0.5), { w: 8 });
  NBX.bubbles(g, [{ x: 590, y: 960, w: 230, h: 86, t0: B2, typing: true }, { x: 660, y: 1070, w: 190, h: 76, t0: B2 + 0.5, side: 'r' }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ആര് കഴിച്ചു?', 560, 760, cl((t - B1) / 0.6), { size: 88, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.underline(g, 560 - w / 2, 792, w, cl((t - B1 - 0.5) / 0.4), { col: null, w: 6 });
  NBX.ticks(g, 5, 6, t);
}); };

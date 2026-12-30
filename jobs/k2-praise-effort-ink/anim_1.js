// Two answer papers from above, both ticked in red. A crown lands on one (praised for being clever), a watered seedling on the other (praised for trying).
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
function pencil(b, x, y, len, rot) { b.push(x, y, 1, rot); const a = -len, B = [[a, -12], [-34, -12], [-34, 12], [a, 12]]; b.fill(B, { col: '#d2a03c', L: 20 }); b.poly([...B, B[0]], { w: 5 }); b.fill([[-34, -12], [0, 0], [-34, 12]], { col: '#f1e3c4', L: 8 }); b.poly([[-34, -12], [0, 0], [-34, 12]], { w: 5 }); b.fill([[-11, -4], [0, 0], [-11, 4]], { L: 4 });
  b.box(a - 20, -12, 20, 24, { col: '#c67a55', L: 6 }); b.rect(a - 20, -12, 20, 24, { w: 4 }); b.line(a + 12, 0, -40, 0, { w: 2, prof: 'flat', col: 'gray' }); b.pop(); }
const B1 = D * 0.152, B2 = D * 0.428, B3 = D * 0.69;
const S = NBX.scene({ seed: 422 });
S.cam([[0, 548, 1000, 1.0], [D, 534, 1006, 1.01]]); S.shake(B2 + 0.32, 10, 0.35); S.shake(B3 + 0.32, 8, 0.35);
const far = S.layer(0.7), mid = S.layer(1);
far.wash({ r: [-200, 640, 1500, 760] }, NB.BROWN, 0.2, { t0: -0.5, dur: 0.6, blur: 40 });
function sheet(b, x, y, rot, name) { b.push(x, y, 1, rot); const P = [[-188, -248], [190, -252], [186, 250], [-190, 246]]; b.fill(P.map(p => [p[0] + 12, p[1] + 14]), { col: 'rgba(40,36,32,0.2)', L: 20 }); b.fill(P, { col: '#fbf7ee', L: 70 }); b.poly([...P, P[0]], { w: 5 });
  b.text(name, -150, -172, { size: 58, font: 'Baloo, Noto', weight: '800', align: 'left', L: 40 }); b.line(-160, -146, 164, -150, { w: 3, prof: 'flat' });
  for (let i = 0; i < 5; i++) { b.text(String(i + 1) + '.', -150, -84 + i * 62, { size: 30, font: 'Inter', weight: '700', col: 'gray', L: 8 }); b.scribble(-120, -94 + i * 62, 130 + (i * 53 % 90), { col: 'gray' }); } b.pop(); }
mid.ink(-0.9, 0.2, b => sheet(b, 328, 985, -0.04, 'അപ്പു'), { pen: false }); mid.ink(-0.7, 0.5, b => sheet(b, 752, 985, 0.035, 'മീനു'));
mid.ink(0.3, 1.0, b => pencil(b, 590, 1268, 170, 0.35), { pen: false });
mid.live((g, t) => { for (const [x, y, t0] of [[424, 1146, B1], [852, 1146, B1 + 0.45]]) { const p = cl((t - t0) / 0.35); if (p <= 0) continue; const P = [[x - 44, y - 6], [x - 12, y + 30], [x + 54, y - 56]]; g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 15; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(P[0][0], P[0][1]); const a = cl(p * 2.5), c2 = cl((p - 0.4) / 0.6); g.lineTo(NBX.mix(P[0][0], P[1][0], a), NBX.mix(P[0][1], P[1][1], a)); if (c2 > 0) g.lineTo(NBX.mix(P[1][0], P[2][0], c2), NBX.mix(P[1][1], P[2][1], c2)); g.stroke(); g.restore(); NBX.ring(g, x, y - 10, 92, 78, cl((t - t0 - 0.3) / 0.4), { w: 6 }); } });
const drop = (T, amp) => t => { const u = cl((t - T) / 0.32); return { dy: -(1 - u * u) * 900, rot: (1 - u) * amp, a: t < T ? 0 : 1 }; };
mid.ink(-2, -1, b => crown(b, 446, 836, 0.46, { rot: 0.14 }), { pivot: [446, 836], boil: false, fn: drop(B2, -0.4) });
mid.ink(-2, -1, b => pot(b, 876, 872, 0.54, 96), { pivot: [876, 872], boil: false, fn: drop(B3, 0.3) });
mid.live((g, t) => { const k = cl((t - B3 - 0.5) / 0.3); for (let i = 0; i < 3; i++) { const ph = (t * 1.1 + i / 3) % 1, x = 864 + i * 16, y = 610 + ph * ph * 130; g.save(); g.globalAlpha = k * Math.min(1, ph * 6, (1 - ph) * 5); g.fillStyle = '#4f7896'; g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 11, y, x, y + 9); g.quadraticCurveTo(x - 11, y, x, y - 18); g.fill(); g.restore(); }
  NBX.tag(g, 'നീ ബുദ്ധിമാൻ!', 306, 664, cl((t - B2 - 0.45) / 0.3), { size: 44 }); NBX.tag(g, 'നീ നന്നായി ശ്രമിച്ചു!', 748, 664, cl((t - B3 - 0.45) / 0.3), { size: 40, rot: 0.02 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };

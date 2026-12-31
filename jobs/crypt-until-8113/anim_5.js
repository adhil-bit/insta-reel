// Closing question: an open wooden crate; a brass lamp, a coconut and a folded mundu hop in one by one; one dashed space is left with a red question; chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.812, A1 = D * 0.14, A2 = D * 0.32, A3 = D * 0.5, BR = '#c9963f', GYY = 1392;
const S = NBX.scene({ seed: 416 });
S.cam([[0, 540, 1060, 1.0], [D * 0.6, 540, 1070, 1.03], [D, 540, 1070, 1.05]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1160, 440, 300] }, BR, 0.2, { t0: -1, dur: 0.6, blur: 30 }); far.wash({ e: [540, 1420, 520, 60] }, '#6c8f4e', 0.2, { t0: -1, dur: 0.6 });
mid.ink(-0.8, -0.2, b => NBX.ground(b, -200, 1280, GYY, { tufts: 6, stones: 2 }), { pen: false });
// crate: back and inside first
mid.ink(-2, -1, b => { b.fill([[330, 1150], [400, 1080], [800, 1080], [750, 1150]], { col: '#6b4a2e', L: 30 }); b.fill([[750, 1150], [800, 1080], [800, 1310], [750, GYY]], { col: '#8a6238', L: 30 }); b.poly([[330, 1150], [400, 1080], [800, 1080], [800, 1310], [750, GYY]], { w: 7 }); b.line(400, 1084, 400, 1150, { w: 3, prof: 'flat' }); for (const y of [1160, 1240]) b.line(752, y + 40, 798, y - 30, { w: 2.6, prof: 'flat' }); }, { pen: false });
const hop = (T, x0, y0, x1, y1) => ({ pivot: [x0, y0], t1: 0, pen: false, fn: t => { const u = NBX.eio(cl((t - T) / 0.55)); return { dx: (x1 - x0) * u, dy: (y1 - y0) * u - 300 * Math.sin(PI * u), rot: 0.5 * Math.sin(PI * u) * (x1 > x0 ? 1 : -1) + (u <= 0 ? 0.012 * Math.sin(t * 3 + x0) : 0) }; } });
// brass lamp
mid.ink(-2, -1, b => { b.push(190, GYY); const base = [[-66, 0], [-58, -22], [-24, -34], [-16, -60], [-30, -78], [-14, -100], [-12, -190], [-26, -208], [-12, -226], [-10, -262], [10, -262], [12, -226], [26, -208], [12, -190], [14, -100], [30, -78], [16, -60], [24, -34], [58, -22], [66, 0]];
  b.fill(base, { col: BR, L: 40 }); b.fill([[2, -262], [10, -262], [12, -226], [26, -208], [12, -190], [14, -100], [30, -78], [16, -60], [24, -34], [58, -22], [66, 0], [20, 0]], { col: '#a87a2c', L: 20 }); b.poly([...base, base[0]], { w: 6 });
  const dish = [[-80, -282], [-64, -258], [64, -258], [80, -282]]; b.fill(dish, { col: BR, L: 10 }); b.poly([...dish, dish[0]], { w: 6 }); for (const x of [-80, 80]) b.poly([[x, -282], [x * 1.16, -290]], { w: 5 }); b.poly([[-8, -284], [-10, -322], [0, -344], [10, -322], [8, -284]], { w: 5 }); b.fill([[-8, -284], [-10, -322], [0, -344], [10, -322], [8, -284]], { col: BR, L: 8 });
  for (const y of [-44, -150, -170]) b.line(-12, y, 12, y, { w: 2.6, prof: 'flat' }); b.line(-46, -12, 46, -12, { w: 2.6, prof: 'flat' }); b.pop(); }, hop(A1, 190, GYY, 440, 1384));
// coconut
mid.ink(-2, -1, b => { b.push(300, GYY - 62); const sh = [[-66, 6], [-56, -40], [-20, -66], [22, -68], [58, -40], [68, 8], [46, 50], [0, 64], [-46, 50]]; b.fill(sh, { col: '#8a5a32', smooth: true, L: 30 }); b.fill([[10, -66], [58, -40], [68, 8], [46, 50], [20, 60], [40, 0]], { col: '#6e4424', smooth: true, a: .8, L: 14 }); b.loop(sh, { w: 6 });
  for (let i = 0; i < 9; i++) { const a = -2.4 + i * 0.5; b.curve([[Math.cos(a) * 14 - 8, Math.sin(a) * 14 - 50], [Math.cos(a) * 44 - 4, Math.sin(a) * 40 - 8], [Math.cos(a) * 30, Math.sin(a) * 20 + 40]], { w: 2.4, prof: 'flat', col: '#3d2512', amp: .8 }); } b.curve([[-12, -62], [-4, -82], [10, -78]], { w: 5 }); b.pop(); }, hop(A2, 300, GYY - 62, 590, 1112));
// folded mundu with a gold border
mid.ink(-2, -1, b => { b.push(836, GYY - 36); b.fill([[-100, -30], [96, -36], [104, 26], [-96, 32]], { col: '#fbf7ee', L: 30 }); b.fill([[-100, 6], [102, 0], [104, 26], [-96, 32]], { col: '#efe6d2', L: 20 }); b.fill([[52, -35], [78, -36], [86, 27], [60, 28]], { col: BR, L: 10 }); b.fill([[34, -34], [42, -34], [50, 28], [42, 28]], { col: BR, L: 10 });
  b.poly([[-100, -30], [96, -36], [104, 26], [-96, 32], [-100, -30]], { w: 6 }); b.line(-98, 2, 100, -4, { w: 3, prof: 'flat' }); b.line(-96, 16, 102, 10, { w: 2.4, prof: 'flat', col: 'gray' }); b.pop(); }, hop(A3, 836, GYY - 36, 640, 1150));
// crate front: planks, corner straps, nails
mid.ink(-2, -1, b => { b.box(330, 1150, 420, 242, { col: '#b98a55', L: 60 }); for (const y of [1230, 1310]) { b.line(332, y, 748, y, { w: 4 }); } b.rect(330, 1150, 420, 242, { w: 8 });
  for (const x of [330, 714]) { b.box(x, 1150, 36, 242, { col: '#8a6238', L: 20 }); b.rect(x, 1150, 36, 242, { w: 5 }); for (const y of [1190, 1270, 1350]) b.disc(x + 18, y, 5, { L: 4 }); }
  for (let i = 0; i < 9; i++) { const x = 380 + b.R() * 310, y = 1164 + b.R() * 210; b.line(x, y, x + 40 + b.R() * 40, y + 2, { w: 2, col: '#7a5632', prof: 'flat', amp: .5 }); } }, { pen: false });
mid.live((g, t) => {
  for (const [T, x, y] of [[A1, 440, 1150], [A2, 596, 1150], [A3, 640, 1150]]) { const u = cl((t - T - 0.5) / 0.5); if (u > 0 && u < 1) { g.fillStyle = `rgba(150,120,84,${0.3 * (1 - u)})`; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + s * (40 + 50 * u), y - 20 * u, 24 + 30 * u, 12 + 12 * u, 0, 0, 6.283); g.fill(); } } }
  const qa = cl((t - D * 0.62) / 0.3); if (qa > 0) { g.save(); g.globalAlpha = qa; g.strokeStyle = '#b5281f'; g.lineWidth = 6; g.setLineDash([16, 12]); g.lineCap = 'round'; g.beginPath(); g.ellipse(540, 930, 70, 70, 0, 0, 6.283); g.stroke(); g.setLineDash([]); g.font = '800 104px Baloo, Inter'; g.fillStyle = '#b5281f'; g.textAlign = 'center'; g.fillText('?', 540, 966 + 5 * Math.sin(t * 4)); g.restore(); }
  NBX.bubbles(g, [{ x: 170, y: 950, w: 200, h: 84, t0: T1, side: 'l', typing: true }, { x: 700, y: 920, w: 200, h: 84, t0: T1 + 0.3, side: 'r', typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'കേരളത്തിൽ നിന്ന് എന്ത്?', 540, 760, cl((t - D * 0.08) / 0.8), { size: 58, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 790, w, cl((t - D * 0.08 - 0.7) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };

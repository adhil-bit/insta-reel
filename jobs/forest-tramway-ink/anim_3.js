// TWIST · close on one flat wagon. A ticket is crossed out: no passengers. Then the load drops on, log by log: teak and rosewood.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const INK = '#2b2420', WOOD = '#6a4c2e', SAGE = '#5d7f55', TAU = Math.PI * 2;
function fern(b, x, y, s, flip = 1) { b.push(x, y, s, 0, flip); for (const [ex, ey] of [[-70, -56], [-30, -96], [22, -102], [66, -70], [92, -28]]) { b.curve([[0, 0], [ex * .45, ey * .8], [ex, ey]], { w: 3.6, col: '#3f6a45', prof: 'root', amp: .5 }); const L = Math.hypot(ex, ey), nx = -ey / L, ny = ex / L;
  for (let k = 1; k <= 5; k++) { const u = k / 6, px = ex * u * (.8 + .2 * u), py = ey * u * (1.25 - .25 * u), l = 17 * (1.1 - u * .7); b.line(px, py, px + nx * l + ex / L * 6, py + ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); b.line(px, py, px - nx * l + ex / L * 6, py - ny * l + ey / L * 6, { w: 2.8, col: '#4f7d45', prof: 'tip', amp: .3 }); } } b.pop(); }
function canopy(b, x, y, r, col = SAGE) { b.disc(x, y, r, { col, a: .9, L: 14 }, r * .78); b.disc(x - r * .6, y + r * .25, r * .62, { col, a: .9, L: 8 }, r * .5); b.disc(x + r * .62, y + r * .2, r * .66, { col, a: .9, L: 8 }, r * .52);
  b.arc(x - r * .2, y - r * .1, r * .7, Math.PI * 1.05, Math.PI * 1.75, { w: 3, col: '#2f4a34', prof: 'flat' }, r * .55); b.arc(x + r * .5, y + r * .2, r * .5, Math.PI * 1.2, Math.PI * 1.9, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .4); b.arc(x - r * .6, y + r * .3, r * .44, Math.PI * 1.1, Math.PI * 1.8, { w: 2.6, col: '#2f4a34', prof: 'flat' }, r * .34); }
function trunk(b, x, y0, y1, w, lean = 0) { b.curve([[x, y0], [x + lean * .4 + w * .08, (y0 + y1) / 2], [x + lean, y1]], { w, prof: 'root', col: '#3a2e22', amp: 1 }); b.curve([[x - w * .18, y0 - 20], [x + lean * .4 - w * .1, (y0 + y1) / 2], [x + lean - w * .1, y1 + 30]], { w: Math.max(2, w * .07), prof: 'flat', col: 'pale', amp: 1 }); }
function leaves(g, t, x0, x1, y0, y1, n, a = 1) { for (let i = 0; i < n; i++) { const u = ((t * (0.16 + (i % 3) * 0.03) + i * 0.377) % 1), x = x0 + ((i * 0.618) % 1) * (x1 - x0) + Math.sin(u * 8 + i) * 36, y = y0 + u * (y1 - y0); g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.globalAlpha = a * Math.min(1, u * 6, (1 - u) * 5) * 0.8; g.fillStyle = i % 3 ? '#7d8f52' : '#a9773c'; g.beginPath(); g.ellipse(0, 0, 14, 6.5, 0, 0, TAU); g.fill(); g.restore(); } }
const B1 = D * 0.163, B2 = D * 0.49, B3 = D * 0.827, RY = 1370, BED = 1262;
const S = NBX.scene({ seed: 104, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1080, 1.06], [B2, 540, 1070, 1.04], [B3, 540, 1060, 1.02], [D, 540, 1040, 0.95]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1060, 470, 260] }, '#c9a25e', 0.2, { t0: 0, dur: 1 });
far.ridge(1130, 120, 'rgba(70,100,80,0.3)', { seed: 9, t0: B3 - 0.3, dur: 1, freq: 240 });
far.ink(B3 - 0.1, B3 + 0.9, b => { for (const [x, s] of [[40, .8], [1040, .9]]) NBX.tree(b, x, 1330, s, { col: SAGE }); for (const x of [250, 800]) { b.box(x - 34, 1280, 68, 54, { col: '#8a6a44', L: 8 }); b.rect(x - 34, 1280, 68, 54, { w: 4 }); b.disc(x, 1280, 34, { col: '#e3c890', L: 6 }, 10); b.circle(x, 1280, 34, { w: 3.5 }, 10); b.circle(x, 1280, 16, { w: 2, prof: 'flat' }, 5); } }, { ghost: 0, pen: false });
mid.ink(-0.5, 0.3, b => { NBX.railTrack(b, -300, 1400, RY); }, { pen: false });
const jolt = t => { let d = 0; for (let i = 0; i < 3; i++) { const u = (t - B2 - 0.25 - i * 0.55 - 0.32) / 0.3; if (u > 0 && u < 1) d += Math.sin(u * Math.PI) * 7; } return d; };
mid.ink(-0.7, 0.35, b => { b.box(170, BED, 740, 30, { col: WOOD, L: 30 }); b.rect(170, BED, 740, 30, { w: 6 }); for (let i = 1; i < 9; i++) b.line(170 + i * 82, BED + 3, 170 + i * 82, BED + 27, { w: 2.4, prof: 'flat', col: 'pale' }); b.box(230, BED + 30, 620, 16, { L: 10 });
  for (const wx of [320, 760]) { b.disc(wx, RY - 52, 52, { L: 16 }); b.disc(wx, RY - 52, 34, { col: '#8d8474', L: 8 }); b.disc(wx, RY - 52, 11, { L: 4 }); for (let k = 0; k < 4; k++) b.line(wx - 33 * Math.cos(k * .785), RY - 52 - 33 * Math.sin(k * .785), wx + 33 * Math.cos(k * .785), RY - 52 + 33 * Math.sin(k * .785), { w: 4, prof: 'flat' }); }
  b.line(186, BED, 186, 960, { w: 9, prof: 'flat', col: WOOD }); b.line(894, BED, 894, 960, { w: 9, prof: 'flat', col: WOOD }); b.line(910, BED + 16, 990, BED + 16, { w: 7 }); b.circle(1000, BED + 16, 12, { w: 5 }); b.line(170, BED + 16, 110, BED + 16, { w: 7 }); }, { pivot: [540, RY], t1: 0, fn: t => ({ dy: jolt(t) }) });
mid.ink(0.25, 0.95, b => { b.push(540, 900, 1, -0.06); const tk = [[-150, -70], [150, -70], [150, -18], [134, 0], [150, 18], [150, 70], [-150, 70], [-150, 18], [-134, 0], [-150, -18]]; b.fill(tk, { col: '#f6efdc', L: 30 }); b.poly([...tk, tk[0]], { w: 5 }); b.line(-60, -66, -60, 66, { w: 2.6, prof: 'flat', col: 'gray', dash: [6, 8] }); b.scribble(-36, -30, 150, { h: 5 }); b.scribble(-36, 6, 110, { h: 5 }); b.scribble(-36, 40, 150, { h: 5 }); b.circle(-104, 0, 26, { w: 4 }); b.pop(); }, { pivot: [540, 900], t1: 0, ghost: 0, fn: t => ({ a: 1 - cl((t - B2 + 0.3) / 0.35), dy: -30 * cl((t - B2 + 0.3) / 0.35) }) });
mid.live((g, t) => {
  NBX.cross(g, 540, 900, 76, cl((t - B1 - 0.25) / 0.35) * (t < B2 ? 1 : 0), { w: 14 });
  const LG = [['#b98a48', BED - 44], ['#7a4038', BED - 132], ['#b98a48', BED - 220]];
  LG.forEach(([col, ly], i) => { const u = cl((t - B2 - 0.25 - i * 0.55) / 0.32); if (u <= 0) return; const y = ly + jolt(t) - (1 - u * u) * 520 + (u >= 1 ? -Math.max(0, 10 * Math.sin(Math.min(1, (t - B2 - 0.57 - i * 0.55) / 0.25) * Math.PI)) : 0), x0 = 232 + i * 14, x1 = 842 - (i % 2) * 18;
    g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.roundRect(x0, y - 42, x1 - x0, 84, 16); g.fill(); g.stroke(); g.fillStyle = i === 1 ? '#c99a8a' : '#e9c98a'; g.beginPath(); g.ellipse(x1, y, 20, 42, 0, 0, TAU); g.fill(); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.ellipse(x1, y, 11, 26, 0, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(x1, y, 4, 10, 0, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(43,36,32,0.4)'; g.lineWidth = 3; g.lineCap = 'round'; for (let k = 0; k < 4; k++) { const lx = x0 + 60 + k * 130 + i * 30; g.beginPath(); g.moveTo(lx, y - 14 + (k % 2) * 22); g.lineTo(lx + 70, y - 12 + (k % 2) * 22); g.stroke(); }
    if (u >= 1) { const du = cl((t - B2 - 0.57 - i * 0.55) / 0.5); if (du < 1) { g.fillStyle = 'rgba(120,96,64,0.4)'; for (const dx of [x0 - 10, x1 + 20]) { g.globalAlpha = 1 - du; g.beginPath(); g.arc(dx, y + 34 - du * 20, 14 + du * 26, 0, TAU); g.fill(); } g.globalAlpha = 1; } } });
  leaves(g, t, 100, 980, 700, 1400, 5, cl((t - B3) / 0.4));
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'യാത്രക്കാരില്ല', 540, 740, cl((t - B1 - 0.5) / 0.3) * (1 - cl((t - B2 + 0.2) / 0.3)), { size: 56, lineCol: 'accent' });
  NBX.tag(g, 'തേക്ക്', 250, 790, cl((t - B2 - 0.6) / 0.3), { size: 60 });
  NBX.tag(g, 'ഈട്ടി', 800, 790, cl((t - B2 - 1.15) / 0.3), { size: 60 });
  NBX.stamp(g, 'കാടിന്റെ തടി', 540, 915, t, B3 + 0.15, { size: 60, rot: -0.05 });
  NBX.ticks(g, 3, 6, t);
}); };

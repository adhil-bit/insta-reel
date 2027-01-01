// A meeting table from the side: laptop, cups, a wall clock, one seated silhouette. A round close-up of the pocket: it buzzes, is opened (nothing), the clock moves five minutes, it buzzes again.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.189, B2 = D * 0.37, B3 = D * 0.528, B4 = D * 0.654, GY = 1390, TT = 1200, CXX = 690, CYY = 856, CR = 190, KX = 300, KY = 810;
const SLATE = '#6f8fa6', SLATEL = '#9db3c4', SLATED = '#4c6a80', OCH = '#d9b25a', CREAM = '#f4ecd8', DARK = '#262320', SAGE = '#8fa07a', TER = '#c0704a';
// phone, front view. (x, y) = centre, 250 x 480 at s = 1. o.dash = only a dashed outline (a phone that is not there); o.draw(g) paints the screen in phone coordinates
function phoneG(g, x, y, s = 1, o = {}) { if ((o.a ?? 1) <= 0) return; const ink = NB.style.ink; g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); g.globalAlpha *= o.a ?? 1; g.lineJoin = 'round';
  if (o.dash) { g.strokeStyle = o.col ?? ink; g.lineWidth = Math.min(14, 6 / s); g.setLineDash([20, 15]); g.lineCap = 'round'; g.beginPath(); g.roundRect(-125, -240, 250, 480, 36); g.stroke(); g.setLineDash([]); g.restore(); return; }
  g.fillStyle = 'rgba(40,30,20,0.16)'; g.beginPath(); g.roundRect(-115, -228, 250, 480, 36); g.fill();
  g.fillStyle = o.body ?? DARK; g.beginPath(); g.roundRect(-125, -240, 250, 480, 36); g.fill(); g.strokeStyle = ink; g.lineWidth = Math.min(12, 6 / s); g.stroke();
  g.fillStyle = o.screen ?? '#f1ead9'; g.beginPath(); g.roundRect(-108, -214, 216, 428, 18); g.fill(); g.fillStyle = o.body ?? DARK; g.beginPath(); g.roundRect(-28, -206, 56, 13, 6); g.fill();
  if (o.draw) o.draw(g); g.restore(); }
// vibration marks: red brackets pulsing on both sides of (x, y)
function buzz(g, x, y, r, t, a = 1, o = {}) { if (a <= 0) return; g.save(); g.strokeStyle = o.col ?? NB.style.accent; g.lineCap = 'round'; const sp = o.spread ?? 0.55; for (const d of [-1, 1]) for (let i = 0; i < (o.n ?? 3); i++) { const ph = (t * (o.speed ?? 2.2) + i * 0.33) % 1, rad = r * (1 + 0.16 * i + 0.1 * ph), c0 = d > 0 ? 0 : Math.PI; g.globalAlpha = a * (1 - 0.6 * ph) * (1 - i * 0.24); g.lineWidth = (o.w ?? 10) * (1 - i * 0.22); g.beginPath(); g.arc(x, y, rad, c0 - sp, c0 + sp); g.stroke(); } g.restore(); }
// patch pocket. (x, y) = centre of the top edge. o.cut 0..1 opens a round cutaway showing the inside
function pocket(g, x, y, w, h, o = {}) { const ink = NB.style.ink, k = w / 380; g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.lineJoin = 'round'; g.lineCap = 'round';
  const path = (d = 0) => { g.beginPath(); g.moveTo(-w / 2 + d, d); g.lineTo(w / 2 - d, d); g.lineTo(w / 2 - d, h * 0.8 - d * 0.4); g.lineTo(0, h - d * 1.2); g.lineTo(-w / 2 + d, h * 0.8 - d * 0.4); g.closePath(); };
  g.save(); g.translate(9 * k, 11 * k); g.fillStyle = 'rgba(40,30,20,0.15)'; path(); g.fill(); g.restore();
  g.fillStyle = o.col ?? SLATEL; path(); g.fill(); g.save(); path(); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 2; for (let i = -w; i < w; i += 15 * k) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h * 0.5, h); g.stroke(); } g.fillStyle = 'rgba(40,60,80,0.12)'; g.fillRect(-w / 2, 0, w, h * 0.14); g.restore();
  g.strokeStyle = ink; g.lineWidth = 7 * Math.max(0.6, k); path(); g.stroke(); g.lineWidth = 3.5 * Math.max(0.7, k); g.beginPath(); g.moveTo(-w / 2, h * 0.14); g.lineTo(w / 2, h * 0.14); g.stroke();
  g.strokeStyle = 'rgba(250,246,236,0.95)'; g.lineWidth = 3.2 * Math.max(0.7, k); g.setLineDash([13 * k, 10 * k]); path(17 * k); g.stroke(); g.beginPath(); g.moveTo(-w / 2 + 12 * k, h * 0.075); g.lineTo(w / 2 - 12 * k, h * 0.075); g.stroke(); g.setLineDash([]);
  if (o.button !== false) { g.fillStyle = CREAM; g.strokeStyle = ink; g.lineWidth = 3.5; g.beginPath(); g.arc(0, h * 0.075, 13 * k, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = ink; for (const d of [-4, 4]) { g.beginPath(); g.arc(d * k, h * 0.075, 2.2 * k, 0, 6.3); g.fill(); } }
  const cut = o.cut ?? 0; if (cut > 0) { const r = w * 0.36 * cut, cy = h * 0.52; g.save(); g.beginPath(); g.arc(0, cy, r, 0, 6.3); g.clip(); g.fillStyle = '#e9ecea'; g.fillRect(-w, 0, 2 * w, 2 * h); g.strokeStyle = 'rgba(76,106,128,0.25)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-w / 2, h * 0.2 + i * h * 0.13); g.quadraticCurveTo(0, h * 0.26 + i * h * 0.13, w / 2, h * 0.2 + i * h * 0.13); g.stroke(); } if (o.inside) o.inside(g, cy, r); g.restore(); g.strokeStyle = ink; g.lineWidth = 5; g.setLineDash([16, 12]); g.beginPath(); g.arc(0, cy, r, 0, 6.3); g.stroke(); g.setLineDash([]); }
  g.restore(); }
function envIcon(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 6; g.lineJoin = 'round'; g.strokeRect(-34, -24, 68, 48); g.beginPath(); g.moveTo(-34, -24); g.lineTo(0, 6); g.lineTo(34, -24); g.stroke(); g.restore(); }
function callIcon(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.6); g.strokeStyle = col; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.arc(0, 26, 40, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.lineWidth = 20; g.beginPath(); g.moveTo(-36, -2); g.lineTo(-30, 8); g.moveTo(36, -2); g.lineTo(30, 8); g.stroke(); g.restore(); }
const S = NBX.scene({ seed: 712, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 500, 1090, 1.08], [B1, 540, 1040, 1.02], [D, 545, 1040, 1.03]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [-200, 660, 1500, 560] }, SLATE, 0.14, { t0: -1, dur: 0.5, blur: 40 }); far.wash({ e: [CXX, CYY, 250, 250] }, OCH, 0.24, { t0: B1 - 0.4, dur: 0.8 }); far.wash({ r: [-200, GY - 10, 1500, 80] }, SLATE, 0.2, { t0: -1, dur: 0.5, blur: 18 });
mid.ink(-0.6, 0.1, b => { b.line(-200, GY, 1300, GY, { w: 6 }); b.hatch(100, GY + 12, 860, 22, 12, { dx: 28, dy: 3, col: 'gray' }); }, { pen: false });
// chairs on the far side (backs only), then the table, laptop, cups, papers
mid.ink(-0.5, 0.6, b => { for (const x of [520, 700, 880]) { const ch = [[x - 50, TT], [x - 44, TT - 112], [x + 44, TT - 112], [x + 50, TT]]; b.fill(ch, { col: '#b9c6cf', L: 14 }); b.poly(ch, { w: 5 }); b.line(x - 30, TT - 88, x + 30, TT - 88, { w: 2.6, prof: 'flat', col: 'gray' }); } }, { pen: false });
mid.ink(-0.4, 0.9, b => { b.box(370, TT, 620, 30, { col: '#b08a5e', L: 30 }); b.rect(370, TT, 620, 30, { w: 6 }); b.line(430, TT + 30, 420, GY, { w: 11, prof: 'flat' }); b.line(930, TT + 30, 940, GY, { w: 11, prof: 'flat' }); b.line(426, TT + 110, 934, TT + 110, { w: 4, prof: 'flat' });
  const lid = [[482, TT - 6], [466, TT - 92], [578, TT - 92], [590, TT - 6]]; b.fill(lid, { col: '#3a3632', L: 12 }); b.poly([...lid, lid[0]], { w: 4.5 }); b.box(460, TT - 8, 170, 8, { L: 6 });
  for (const x of [660, 850]) { b.box(x - 20, TT - 40, 40, 40, { col: CREAM, L: 6 }); b.rect(x - 20, TT - 40, 40, 40, { w: 4 }); b.arc(x + 26, TT - 22, 10, -1.4, 1.4, { w: 3.5 }); }
  const pp = [[720, TT - 4], [734, TT - 14], [812, TT - 12], [800, TT - 2]]; b.fill(pp, { col: '#fbf6ea', L: 6 }); b.poly([...pp, pp[0]], { w: 3 }); });
mid.live((g, t) => { NBX.steam(g, 660, TT - 46, 0.5, t, { n: 2, a: 0.8, h: 110 }); NBX.steam(g, 850, TT - 46, 0.5, t + 1.1, { n: 2, a: 0.7, h: 110 }); });
// the one who feels it: a plain seated silhouette
let P; mid.ink(-0.5, 0.7, b => { b.line(196, GY - 150, 196, GY - 330, { w: 8, prof: 'flat' }); b.line(196, GY - 150, 296, GY - 150, { w: 8, prof: 'flat' }); b.line(206, GY - 150, 196, GY, { w: 8, prof: 'flat' }); b.line(292, GY - 150, 302, GY, { w: 8, prof: 'flat' }); P = NBX.person(b, 250, GY - 92, 360, { pose: 'sit', kind: 'woman' }); }, { pivot: [250, GY], fn: t => ({ rot: 0.012 * Math.sin(t * 40) * Math.max(cl(1 - Math.abs(t - B1 - 0.3) / 0.4), cl(1 - Math.abs(t - B4 - 0.75) / 0.4)) }) });
// wall clock
mid.ink(-0.3, 0.8, b => { b.disc(KX, KY, 84, { col: '#fbf6ea', L: 20 }); b.circle(KX, KY, 84, { w: 8 }); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; b.line(KX + Math.cos(a) * 66, KY + Math.sin(a) * 66, KX + Math.cos(a) * 76, KY + Math.sin(a) * 76, { w: i % 3 ? 2.6 : 5, prof: 'flat', amp: .2 }); } }, { pen: false });
mid.live((g, t) => { const ink = NB.style.ink, acc = NB.style.accent; g.lineCap = 'round';
  // clock hands: five minutes go by after the fourth sentence
  const adv = eio(cl((t - B4) / 0.6)), a0 = -PI / 2 + PI * 2 * (10 / 60), a1 = a0 + PI * 2 * (5 / 60) * adv; if (adv > 0) { g.fillStyle = 'rgba(181,40,31,0.3)'; g.beginPath(); g.moveTo(KX, KY); g.arc(KX, KY, 64, a0, a1); g.closePath(); g.fill(); }
  g.strokeStyle = ink; g.lineWidth = 7; g.beginPath(); g.moveTo(KX, KY); g.lineTo(KX + Math.cos(-PI / 2 + 0.3 + adv * 0.04) * 38, KY + Math.sin(-PI / 2 + 0.3 + adv * 0.04) * 38); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(KX, KY); g.lineTo(KX + Math.cos(a1) * 60, KY + Math.sin(a1) * 60); g.stroke(); g.fillStyle = acc; g.beginPath(); g.arc(KX, KY, 7, 0, 6.3); g.fill();
  NBX.tag(g, 'അഞ്ച് മിനിറ്റ്', 350, 676, cl((t - B4 - 0.25) / 0.3), { size: 46 });
  // buzz at the hip, and the round close-up
  const bz = Math.max(cl(1 - Math.abs(t - B1 - 0.35) / 0.5), cl((t - B4 - 0.6) / 0.25)), hx = 278, hy = GY - 176;
  buzz(g, hx, hy, 40, t, bz, { w: 6, n: 2 });
  const ca = eio(cl((t - B1 + 0.35) / 0.45)); if (ca > 0) { g.save(); g.globalAlpha = ca; g.strokeStyle = ink; g.lineWidth = 3.5; g.setLineDash([3, 11]); g.beginPath(); g.moveTo(hx + 26, hy - 20); g.lineTo(CXX - CR * 0.72, CYY + CR * 0.72); g.stroke(); g.setLineDash([]);
    g.translate(CXX, CYY); g.scale(0.6 + 0.4 * ca, 0.6 + 0.4 * ca); g.fillStyle = '#d9e0e2'; g.beginPath(); g.arc(0, 0, CR, 0, 6.3); g.fill(); g.save(); g.beginPath(); g.arc(0, 0, CR, 0, 6.3); g.clip();
    g.strokeStyle = 'rgba(76,106,128,0.3)'; g.lineWidth = 3; for (let i = -6; i < 7; i++) { g.beginPath(); g.moveTo(i * 44 - 80, -CR); g.lineTo(i * 44 + 80, CR); g.stroke(); }
    const jx = bz * 5 * Math.sin(t * 64), cut = eio(cl((t - B2) / 0.6)); pocket(g, jx, -122, 230, 260, { rot: 0.03 + bz * 0.012 * Math.sin(t * 58), col: SLATEL, cut, inside: (g, cy, r) => { phoneG(g, 0, cy, 0.24, { dash: true, col: SLATED, a: 0.8 }); } });
    g.restore(); g.strokeStyle = ink; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, CR, 0, 6.3); g.stroke(); g.restore(); buzz(g, CXX, CYY + 10, 150, t, bz * ca, { w: 10 }); }
  NBX.tag(g, 'ഒന്നുമില്ല', 700, 1086, cl((t - B3) / 0.3) * (1 - cl((t - B4 - 0.5) / 0.25)), { size: 50 });
  NBX.stamp(g, 'വീണ്ടും!', 700, 1084, t, B4 + 0.85, { size: 62, rot: -0.06 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };

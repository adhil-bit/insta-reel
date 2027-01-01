// Cutaway of two rooms: the silhouette with an empty buzzing pocket on the left; through the doorway, the phone standing on a table, on charge, all alone.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.307, B2 = D * 0.733, GY = 1390, WX = 500, FX = 770, FY = 1130;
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
const S = NBX.scene({ seed: 713, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 400, 1060, 1.1], [B1 + 0.6, 560, 1050, 1.02, 'out'], [D, 566, 1046, 1.03]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [96, 690, WX - 106, GY - 690] }, SLATE, 0.26, { t0: -1, dur: 0.5, blur: 26 }); far.wash({ r: [WX + 30, 690, 450, GY - 690] }, OCH, 0.26, { t0: B1 - 0.5, dur: 0.8, blur: 26 });
// the house in section: floor, walls, the doorway between the rooms
mid.ink(-0.8, 0.3, b => { b.line(80, GY, 1008, GY, { w: 7 }); b.line(80, 680, 1008, 680, { w: 6 }); b.line(88, 680, 88, GY, { w: 6 }); b.line(1000, 680, 1000, GY, { w: 6 });
  b.box(WX - 14, 680, 28, 250, { col: '#cfc8b8', L: 12 }); b.rect(WX - 14, 680, 28, 250, { w: 5 }); b.line(WX - 14, 930, WX - 14, GY, { w: 2.5, col: 'gray', dash: [10, 10], prof: 'flat' }); b.line(WX + 14, 930, WX + 14, GY, { w: 2.5, col: 'gray', dash: [10, 10], prof: 'flat' });
  const dr = [[WX + 14, 940], [WX + 120, 980], [WX + 120, GY + 26], [WX + 14, GY]]; b.fill(dr, { col: '#b08a5e', L: 20 }); b.poly([...dr, dr[0]], { w: 5 }); b.disc(WX + 100, 1190, 7, { col: OCH, L: 2 });
  b.hatch(90, GY + 12, 880, 22, 12, { dx: 28, dy: 3, col: 'gray' });
  b.rect(150, 760, 130, 100, { w: 5 }); b.curve([[160, 840], [200, 800], [230, 826], [270, 790]], { w: 3, col: 'gray', prof: 'flat' }); }, { pen: false });
let P; mid.ink(-0.4, 0.7, b => { P = NBX.person(b, 260, GY, 330, { pose: 'think', kind: 'woman' }); });
// the other room: table, the phone on its stand, charger and cable, a hanging lamp
mid.ink(B1 - 0.5, B1 + 0.5, b => { b.box(FX - 150, FY + 112, 300, 22, { col: '#b08a5e', L: 20 }); b.rect(FX - 150, FY + 112, 300, 22, { w: 5.5 }); b.line(FX - 120, FY + 134, FX - 130, GY, { w: 9, prof: 'flat' }); b.line(FX + 120, FY + 134, FX + 130, GY, { w: 9, prof: 'flat' });
  b.box(916, 1010, 52, 64, { col: CREAM, L: 8 }); b.rect(916, 1010, 52, 64, { w: 4.5 }); b.box(924, 1028, 34, 30, { L: 6 }); b.curve([[924, 1044], [892, 1090], [880, 1200], [FX + 40, FY + 116], [FX + 8, FY + 104]], { w: 5 });
  b.line(FX - 10, 680, FX - 10, 790, { w: 3, prof: 'flat' }); const sh = [[FX - 60, 850], [FX - 34, 790], [FX + 14, 790], [FX + 40, 850]]; b.fill(sh, { col: TER, L: 10 }); b.poly([...sh, sh[0]], { w: 5 }); }, { ghost: 0.1 });
mid.live((g, t) => { const ink = NB.style.ink, acc = NB.style.accent, ra = cl((t - B1 + 0.3) / 0.4);
  // lamp light
  const gr = g.createRadialGradient(FX - 10, 860, 10, FX - 10, 1000, 330); gr.addColorStop(0, `rgba(240,200,110,${0.4 * ra})`); gr.addColorStop(1, 'rgba(240,200,110,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(FX - 60, 850); g.lineTo(FX + 40, 850); g.lineTo(FX + 230, FY + 112); g.lineTo(FX - 250, FY + 112); g.closePath(); g.fill();
  // the phone, charging
  phoneG(g, FX, FY, 0.44, { rot: -0.03, a: ra, screen: '#20242a', draw: g => { const lv = 0.35 + 0.5 * ((t * 0.35) % 1); g.strokeStyle = '#e9e4d6'; g.lineWidth = 9; g.lineJoin = 'round'; g.strokeRect(-56, -80, 112, 190); g.fillStyle = '#e9e4d6'; g.fillRect(-20, -98, 40, 18); g.fillStyle = '#9cc27e'; g.fillRect(-44, 98 - 166 * lv, 88, 166 * lv); g.fillStyle = '#20242a'; g.beginPath(); g.moveTo(10, -50); g.lineTo(-26, 18); g.lineTo(-2, 18); g.lineTo(-12, 78); g.lineTo(28, 0); g.lineTo(4, 0); g.closePath(); g.fill(); } });
  for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; g.fillStyle = `rgba(156,194,126,${ra * (1 - u)})`; const q = 1 - u; g.beginPath(); g.arc(mix(FX + 20, 924, q * q), FY + 112 - 60 * Math.sin(PI * q) + 40 * q * 0, 6, 0, 6.3); g.fill(); }
  // on this side: the pocket that buzzed, with nothing in it
  const hx = 262, hy = GY - 150; buzz(g, hx, hy, 44, t, 1 - cl((t - B1) / 0.4), { w: 6, n: 2 });
  const th = cl((t - 0.15) / 0.3); if (th > 0) { g.save(); g.globalAlpha = th; g.fillStyle = '#fbf6ea'; g.strokeStyle = ink; g.lineWidth = 5; for (const [x, y, r] of [[318, 1010, 9], [342, 972, 14]]) { g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.stroke(); } g.beginPath(); g.ellipse(372, 880, 84, 66, 0, 0, 6.3); g.fill(); g.stroke(); g.restore(); phoneG(g, 372, 880, 0.2, { a: th, rot: 0.1 }); g.save(); g.globalAlpha = th; g.font = '800 64px Baloo, Inter'; g.fillStyle = acc; g.textAlign = 'center'; g.fillText('!', 424, 900 + 3 * Math.sin(t * 6)); g.restore(); }
  NBX.arrow(g, [[440, 1000], [560, 930], [690, 1010]], cl((t - B1) / 0.5), { w: 8, head: 28 });
  NBX.ring(g, FX, FY, 110, 150, cl((t - B2) / 0.45), { w: 9 });
  NBX.tag(g, 'അടുത്ത മുറിയിൽ!', 560, 748, cl((t - B2 - 0.2) / 0.3), { size: 44 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };

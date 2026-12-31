// CLOSE · The same four stops on a loop (office, home, phone, sleep); a red dot runs it faster and faster. In the middle a desk calendar jumps from Onam to Christmas.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.194, B2 = D * 0.485, B3 = D * 0.67, OC = '#d6ad68', SG = '#8fa07a', INK = '#1b1b1b', CX = 540, CY = 1030, RR = 288;
const S = NBX.scene({ seed: 603, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1030, 1.0], [B3, 540, 1032, 0.97], [B3 + 0.5, 540, 1036, 1.03, 'out'], [D, 540, 1036, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [CX, CY, 420, 420] }, '#8ea3b3', 0.16, { t0: -1, dur: 0.5, blur: 40 }); far.wash({ e: [CX, CY, 170, 180] }, OC, 0.3, { t0: B3 - 0.2, dur: 0.8, blur: 30 });
mid.ink(-0.9, 0.25, b => { b.arc(CX, CY, RR, -1.2, 5.0, { w: 5, dash: [18, 16], prof: 'flat', col: 'gray' }); });
const ST = [[CX, CY - RR], [CX + RR, CY], [CX, CY + RR], [CX - RR, CY]], sdt = (B2 - B1) / 4, T0 = i => B1 + 0.05 + i * sdt;
const icon = [
  b => { b.fill([[-62, -40], [62, -40], [62, 48], [-62, 48]], { col: '#8a5a2a', L: 20 }); b.rect(-62, -40, 124, 88, { w: 6 }); b.poly([[-24, -40], [-24, -62], [24, -62], [24, -40]], { w: 6 }); b.line(-62, -2, 62, -2, { w: 3, prof: 'flat' }); b.box(-10, -10, 20, 18, { col: OC, L: 4 }); },
  b => { b.fill([[-50, 50], [-50, -10], [50, -10], [50, 50]], { col: '#efe6d2', L: 20 }); b.fill([[-72, -8], [0, -66], [72, -8]], { col: '#b5703a', L: 20 }); b.poly([[-50, -8], [-50, 50], [50, 50], [50, -8]], { w: 6 }); b.poly([[-72, -8], [0, -66], [72, -8], [-72, -8]], { w: 6 }); b.box(-12, 10, 24, 40, { L: 6 }); },
  b => { b.fill([[-36, -64], [36, -64], [36, 64], [-36, 64]], { col: '#2a2a2a', L: 20 }); b.box(-28, -50, 56, 96, { col: '#cfdbe2', L: 10 }); b.rect(-36, -64, 72, 128, { w: 6 }); b.line(-14, -30, 14, -30, { w: 4, prof: 'flat' }); b.line(-14, -12, 6, -12, { w: 4, prof: 'flat' }); b.disc(18, 26, 9, { col: 'accent', L: 4 }); },
  b => { const m = []; for (let i = 0; i <= 14; i++) { const a = 0.9 + i / 14 * 4.5; m.push([Math.cos(a) * 54, Math.sin(a) * 54]); } for (let i = 14; i >= 0; i--) { const a = 1.3 + i / 14 * 3.7; m.push([18 + Math.cos(a) * 44, -6 + Math.sin(a) * 44]); } b.fill(m, { col: '#f1dc9a', L: 20 }); b.poly([...m, m[0]], { w: 5 }); b.poly([[30, -60], [56, -60], [30, -34], [58, -34]], { w: 5 }); b.poly([[64, -24], [80, -24], [64, -8], [82, -8]], { w: 4 }); }];
ST.forEach(([x, y], i) => mid.ink(T0(i) - 0.25, T0(i) + 0.2, b => { b.push(x, y, 0.92); b.disc(0, 0, 96, { col: '#f4ecd9', L: 40 }); b.circle(0, 0, 96, { w: 6 }); icon[i](b); b.pop(); }, { ghost: 0.16, pen: i === 0, pivot: [x, y], t1: 0, fn: t => { const p = cl((t - T0(i)) / 0.25); return { s: 1 + 0.16 * Math.sin(Math.PI * p) + 0.05 * hit(t, i) }; } }));
// the runner: accelerating lap position (in turns), starting at the office (top)
const lap = t => { const u = Math.max(0, t - B1); return t < B2 ? cl((t - B1 - 0.05) / (B2 - B1)) * 0.78 : 0.78 + (t - B2) * 0.55 + (t - B2) * (t - B2) * 0.5; };
function hit(t, i) { const l = lap(t), d = Math.abs(((l - i / 4) % 1 + 1.5) % 1 - 0.5); return t > B2 ? Math.max(0, 1 - d * 14) : 0; }
function page(g, kind, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.lineJoin = 'round'; g.lineCap = 'round';
  if (kind === 0) { for (let r = 3; r >= 1; r--) { g.fillStyle = ['#b5281f', '#e0a53c', '#7f9a5c'][r - 1]; g.beginPath(); for (let i = 0; i <= 48; i++) { const an = i / 48 * 6.283, rr = r * 17 * (1 + 0.16 * Math.cos(an * 8)); i ? g.lineTo(Math.cos(an) * rr, 4 + Math.sin(an) * rr) : g.moveTo(rr, 4); } g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); } g.fillStyle = '#fbf7ee'; g.beginPath(); g.arc(0, 4, 6, 0, 6.3); g.fill(); }
  else if (kind === 1) { g.fillStyle = '#e0a53c'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 10; i++) { const an = -1.5708 + i * 0.6283, rr = i % 2 ? 24 : 58; i ? g.lineTo(Math.cos(an) * rr, 4 + Math.sin(an) * rr) : g.moveTo(Math.cos(an) * rr, 4 + Math.sin(an) * rr); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#b5281f'; g.beginPath(); g.arc(0, 4, 10, 0, 6.3); g.fill(); g.lineWidth = 3; g.beginPath(); g.moveTo(0, -54); g.lineTo(0, -68); g.stroke(); }
  else { g.strokeStyle = 'rgba(40,36,32,0.45)'; g.lineWidth = 6; for (let r = 0; r < 3; r++) { g.beginPath(); g.moveTo(-48, -26 + r * 28); g.lineTo(48 - r * 22, -26 + r * 28); g.stroke(); } }
  g.restore(); }
function cal(g, x, y, kind, s = 1, flip = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(30,30,30,0.22)'; g.fillRect(-92, -106, 200, 236); g.fillStyle = '#fbf7ee'; g.fillRect(-100, -116, 200, 232); g.fillStyle = '#b5281f'; g.fillRect(-100, -116, 200, 50); g.strokeStyle = INK; g.lineWidth = 7; g.lineJoin = 'round'; g.strokeRect(-100, -116, 200, 232);
  g.lineWidth = 6; for (const rx of [-54, 54]) { g.beginPath(); g.ellipse(rx, -116, 10, 20, 0, 2.6, 6.8); g.stroke(); } g.translate(0, 28); page(g, kind, 1); g.restore(); }
mid.live((g, t) => {
  // runner dot with a tail
  if (t > B1) { const l = lap(t); for (let k = 8; k >= 0; k--) { const a = (l - k * 0.012 * (1 + (t > B2 ? (t - B2) * 1.6 : 0))) * 6.2832 - 1.5708; g.fillStyle = `rgba(181,40,31,${k ? 0.5 * (1 - k / 9) : 1})`; g.beginPath(); g.arc(CX + Math.cos(a) * RR, CY + Math.sin(a) * RR, k ? 13 - k : 17, 0, 6.3); g.fill(); } }
  // centre calendar
  const ck = NBX.back(cl((t - B2 - 0.05) / 0.35)); if (ck > 0) { const TC = B3 + (D - B3) * 0.5, whip = cl((t - TC + 0.45) / 0.45), kind = t < B3 ? 2 : t < TC ? 0 : 1, pop = 1 + 0.1 * Math.sin(Math.PI * cl((t - B3) / 0.25)) + 0.12 * Math.sin(Math.PI * cl((t - TC) / 0.25));
    cal(g, CX, CY, whip > 0 && whip < 1 ? 2 : kind, ck * pop);
    for (let i = 0; i < 6; i++) { const u0 = t < B3 ? ((t - B2) * 0.5 + i / 9) % 1 : (whip * 1.6 - i * 0.07), u = cl(u0); if (u <= 0 || u >= 1 || t < B3 || whip <= 0) continue; g.save(); g.globalAlpha = (1 - u); g.translate(CX + 210 * u * (i % 2 ? 1 : -1), CY - 60 - 260 * u + 150 * u * u); g.rotate(u * 4 * (i % 2 ? 1 : -1)); g.fillStyle = '#fbf7ee'; g.strokeStyle = INK; g.lineWidth = 5; g.scale(0.62, 0.62); g.fillRect(-90, -80, 180, 170); g.strokeRect(-90, -80, 180, 170); page(g, 2, 1); g.restore(); }
    NBX.burst(g, CX, CY, 230, cl((t - TC) / 0.4), { n: 14 }); }
  NBX.tag(g, 'നാൽപ്പത്', 270, 700, cl((t - 0.15) / 0.25), { size: 56, rot: -0.03 });
  const TC = B3 + (D - B3) * 0.5;
  NBX.tag(g, 'ഓണം', CX, CY + 163, cl((t - B3 - 0.05) / 0.2) * (1 - cl((t - TC + 0.4) / 0.2)), { size: 46, rot: -0.02 });
  NBX.tag(g, 'ക്രിസ്മസ്', CX, CY + 163, cl((t - TC) / 0.2), { size: 46, rot: 0.02, col: '#b5281f' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };

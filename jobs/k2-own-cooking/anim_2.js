// From above: four steel plates of rice and curry. Three get one spoonful each, the spoons are put down and the water glasses drain; the fourth plate is wiped clean.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const TERRA = '#b5643c', CURRY = '#a8361f', OCH = '#c99a4e', STEEL = '#cfd4d8', SLATE = '#4f7896';
const B1 = D * 0.315, B2 = D * 0.5, B3 = D * 0.694;
const PL = [[310, 890], [750, 860], [300, 1225]], HX = 735, HY = 1195, PR = 132, GL = [[500, 750], [560, 1030], [480, 1355]];
function plate(b, x, y, r) { b.disc(x, y, r, { col: STEEL, L: 60 }); b.circle(x, y, r, { w: 7 }); b.circle(x, y, r - 20, { w: 2.6, prof: 'flat', col: 'gray' }); b.arc(x, y, r - 9, 3.6, 4.6, { w: 4, col: '#ffffff', prof: 'flat' }); }
function food(b, x, y, k = 1) { b.push(x, y, k); const rice = [[-84, -20], [-60, -66], [-10, -80], [34, -60], [40, -14], [10, 30], [-50, 36]]; b.fill(rice, { col: '#fbf7ee', smooth: true, L: 30 }); b.loop(rice, { w: 3, col: 'gray' }); for (let i = 0; i < 26; i++) { const a = b.R() * 6.2832, d = b.R() * 46; b.line(-24 + Math.cos(a) * d, -22 + Math.sin(a) * d * 0.9, -24 + Math.cos(a) * d + 7, -22 + Math.sin(a) * d * 0.9 + 3, { w: 2, prof: 'flat', col: 'gray', amp: .2 }); }
  const cu = [[0, 30], [30, -6], [76, -10], [92, 30], [70, 72], [16, 78], [-20, 56]]; b.fill(cu, { col: CURRY, smooth: true, L: 30 }); b.loop(cu, { w: 3.5 }); b.arc(46, 34, 24, 0.5, 4.6, { w: 2.4, col: '#e0a04a', prof: 'flat' }, 12);
  const st = [[20, 26], [34, 8], [66, 6], [80, 26], [62, 42], [34, 42]]; b.fill(st, { col: '#e6d9bd', smooth: true, L: 8 }); b.loop(st, { w: 3 }); b.line(32, 24, 68, 24, { w: 2, prof: 'flat', col: 'gray' }); b.pop(); }
function spoon(b, x, y, s = 1) { b.push(x, y, s); b.fill([[-16, -64], [0, -80], [16, -64], [16, -30], [0, -16], [-16, -30]], { col: '#e3e7ea', smooth: true, L: 10 }); b.loop([[-16, -64], [0, -80], [16, -64], [16, -30], [0, -16], [-16, -30]], { w: 4 }); b.line(0, -16, 0, 96, { w: 9, prof: 'flat', col: '#b9c0c4' }); b.line(-4, -14, -4, 96, { w: 2.4, prof: 'flat' }); b.line(4, -14, 4, 96, { w: 2.4, prof: 'flat' }); b.pop(); }
const S = NBX.scene({ seed: 603, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 500, 1010, 1.06], [B2, 540, 1040, 1.0], [B3, 560, 1060, 1.02], [D, 555, 1070, 1.03]]);
const mid = S.layer(1);
mid.wash({ e: [540, 1040, 540, 430] }, OCH, 0.22, { t0: -1, dur: 0.5, blur: 30 }); mid.wash({ e: [HX, HY, 210, 200] }, TERRA, 0.2, { t0: B3, dur: 0.8 });
mid.ink(-0.5, 0.2, b => { for (let i = 0; i < 7; i++) b.line(-200, 690 + i * 128, 1280, 684 + i * 128, { w: 2.4, prof: 'flat', col: 'pale' }); }, { pen: false });
PL.forEach(([x, y], i) => { mid.ink(-0.7 + i * 0.1, 0.25 + i * 0.12, b => { plate(b, x, y, PR); food(b, x + 6, y, 0.92); });
  mid.ink(-1, -0.5, b => { b.disc(x - 30, y + 16, 21, { col: STEEL, L: 6 }, 17); b.arc(x - 30, y + 16, 21, 2.6, 5.6, { w: 2.6, prof: 'flat', col: 'gray' }, 17); }, { t1: 0, ghost: 0, pen: false, fn: t => ({ a: cl((t - 0.5 - i * 0.25) / 0.12) }) });   // the one spoonful that went missing
  const sx = x + 118, sy = y + 40; mid.ink(-1, -0.5, b => spoon(b, sx, sy, 0.92), { pivot: [sx, sy], t1: 0, pen: false, boil: false, fn: t => { const u = cl((t - 0.2 - i * 0.25) / 0.6), dip = Math.sin(Math.PI * u), d = NBX.eout(cl((t - B1 - i * 0.12) / 0.4)); return { dx: -120 * dip - 10 * d, dy: -20 * dip + 24 * d, rot: -0.9 * dip + 0.5 + 1.1 * d }; } }); });
mid.ink(-0.4, 0.5, b => plate(b, HX, HY, PR + 14));
mid.ink(-1, -0.5, b => food(b, HX + 6, HY, 1.04), { pivot: [HX, HY], t1: 0, ghost: 0, pen: false, fn: t => { const u = NBX.eio(cl((t - B3) / Math.max(0.9, (D - B3) * 0.45))); return { s: 1 - 0.75 * u, a: 1 - cl((u - 0.6) / 0.4), rot: -1.2 * u } } });
mid.ink(B3 + 0.3, B3 + Math.max(1.0, (D - B3) * 0.5), b => { for (let i = 0; i < 5; i++) b.arc(HX, HY, 40 + i * 17, 0.5 + i * 0.5, 2.9 + i * 0.6, { w: 4, col: 'rgba(168,54,31,0.3)', prof: 'tip' }); }, { ghost: 0, pen: false });
mid.ink(-1, -0.5, b => spoon(b, HX + 30, HY + 20, 1.0), { pivot: [HX, HY], t1: 0, pen: false, boil: false, fn: t => { const a = cl((t - B3 + 0.1) / 0.2), u = cl((t - B3) / Math.max(0.9, (D - B3) * 0.45)); return u < 1 ? { rot: 0.9 + u * 9, a } : { rot: 0.9 + 9 + 0.9, dx: 40 * NBX.eout(cl((t - B3 - Math.max(0.9, (D - B3) * 0.45)) / 0.3)), dy: 30, a }; } });
mid.live((g, t) => {
  GL.forEach(([x, y], i) => { const d = NBX.eio(cl((t - B2 - i * 0.15) / Math.max(0.6, (B3 - B2) * 0.7))); g.fillStyle = '#e3e7ea'; g.strokeStyle = NB.style.ink; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 44, 0, 6.2832); g.fill(); g.stroke(); g.fillStyle = '#b9c0c4'; g.beginPath(); g.arc(x, y, 33, 0, 6.2832); g.fill();
    if (d < 1) { g.globalAlpha = 0.95; g.fillStyle = SLATE; g.beginPath(); g.arc(x, y, 33 * (1 - d * 0.92), 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 18 * (1 - d), 3.6 + t, 4.9 + t); g.stroke(); g.globalAlpha = 1; }
    g.strokeStyle = 'rgba(40,36,32,0.4)'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, 33, 0, 6.2832); g.stroke(); });
  // glances between the three plates
  const la = cl((t - B1) / 0.3) * (1 - cl((t - B2 - 0.2) / 0.4)); if (la > 0) { g.save(); g.globalAlpha = la * 0.8; g.strokeStyle = NB.style.ink; g.lineWidth = 4; g.setLineDash([4, 14]); g.lineCap = 'round'; g.lineDashOffset = -t * 40; g.beginPath(); g.moveTo(450, 886); g.lineTo(610, 868); g.moveTo(306, 1030); g.lineTo(302, 1085); g.moveTo(410, 1135); g.lineTo(650, 960); g.stroke(); g.restore(); }
  const e = Math.max(0.9, (D - B3) * 0.45); NBX.ring(g, HX, HY, 168, 160, cl((t - B3 - e) / 0.45), { w: 9 });
  for (let i = 0; i < 3; i++) { const q = cl((t - B3 - e - 0.2 - i * 0.12) / 0.5); if (q <= 0 || q >= 1) continue; const a = -0.9 + i * 0.7, r = 70 * NBX.eout(q); g.save(); g.translate(HX + Math.cos(a) * 60, HY + Math.sin(a) * 60 - r * 0.2); g.globalAlpha = 1 - q; g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(-16 * (k % 2 ? 0.6 : 1), 0); g.lineTo(16 * (k % 2 ? 0.6 : 1), 0); g.stroke(); } g.restore(); }
  NBX.tag(g, 'ഒരു സ്പൂൺ', 330, 690, cl((t - 0.6) / 0.3), { size: 48 });
  NBX.tag(g, 'രാഹുൽ മാത്രം', 690, 1412, cl((t - B3 - e - 0.2) / 0.3), { size: 50, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };

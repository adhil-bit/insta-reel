// HOOK · one huge stone umbrella on a hilltop, already on the paper; rain comes, a modern umbrella opens beside it and is crossed out; a red question waits under the cap.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const TC = '#b5714c', TC2 = '#98593a', TCD = '#6b3a25', TCL = '#d6a680', SAGE = '#8c9c70';
function domePts(cw, ch, a0, a1, n = 18) { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cw * Math.cos(a), -ch * Math.pow(Math.max(0, -Math.sin(a)), 0.72)]); } return p; }
function legs(b, x, y, s = 1, o = {}) { b.push(x, y, s, 0, o.flip ? -1 : 1); const hb = 94, ht = 58, hh = 150;   // four leaning stones: a cone cut off at the top
  b.fill([[-hb, 0], [-ht, -hh], [ht, -hh], [hb, 0], [hb * .55, 13], [-hb * .55, 13]], { col: TC2, L: 30 }); b.fill([[-hb * .5, 12], [-ht * .45, -hh], [ht * .2, -hh], [10, 15]], { col: TC, L: 20 });
  b.poly([[-ht, -hh], [-hb, 0]], { w: 6 }); b.curve([[-hb, 0], [-hb * .5, 13], [0, 16], [hb * .5, 13], [hb, 0]], { w: 6 }); b.poly([[hb, 0], [ht, -hh]], { w: 6 });
  b.curve([[ht * .2, -hh], [14, -hh * .5], [10, 15]], { w: 4.5 }); b.curve([[-ht * .45, -hh], [-hb * .52, -60], [-hb * .5, 11]], { w: 3, col: TCD, prof: 'flat' }); b.curve([[ht * .72, -hh], [hb * .66, -60], [hb * .68, 9]], { w: 3, col: TCD, prof: 'flat' });
  b.hatch(ht * .3, -hh + 30, 34, hh - 50, 5, { dx: 9, dy: 10, col: TCD, w: 2.4 }); b.pop(); }
function cap(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot ?? 0, o.flip ? -1 : 1); const cw = 180, ch = 116, lh = 30, br = o.broken, a0 = br ? PI * .42 : 0;   // (x, y) = centre of the underside
  const top = domePts(cw, ch, PI, br ? PI * 1.56 : 2 * PI), jag = br ? [[cw * .06, -ch * .7], [cw * .2, -ch * .46], [cw * .1, -ch * .2], [cw * .24, 2]] : [], lip = [], chord = [];
  for (let i = 0; i <= 12; i++) { const a = a0 + (PI - a0) * i / 12; lip.push([cw * Math.cos(a), lh * Math.sin(a)]); chord.push([cw * Math.cos(a), 7 * Math.sin(a)]); }
  b.fill([...top, ...jag, ...lip], { col: o.col ?? TC, L: 60 }); b.fill([...chord.slice().reverse(), ...lip], { col: TCD, a: .62, L: 30 });
  b.fill([[-cw * .72, -ch * .5], [-cw * .5, -ch * .8], [-cw * .12, -ch * .92], [-cw * .3, -ch * .66]], { col: TCL, a: .6, smooth: true, L: 20 });
  b.fill(br ? [[-cw * .1, -ch * .9], [cw * .12, -ch * .96], [cw * .16, 0], [-cw * .2, 6]] : [[cw * .3, -ch * .93], [cw * .72, -ch * .74], [cw * .97, -ch * .3], [cw, 0], [cw * .5, 6], [cw * .55, -ch * .5]], { col: TCD, a: .22, smooth: !br, L: 20 });
  if (o.moss) b.fill([[cw * .1, -ch * .97], [cw * .45, -ch * .88], [cw * .7, -ch * .62], [cw * .42, -ch * .7]], { col: SAGE, a: .7, smooth: true, L: 20 });
  b.poly(top, { w: 6.5 }); if (br) b.poly([top[top.length - 1], ...jag, lip[0]], { w: 5.5 }); b.poly(lip, { w: 5.5 }); b.poly(chord, { w: 2.6, col: TCD, prof: 'flat' });
  for (let i = 0; i < 13; i++) { const px = (b.R() - .5) * 1.7 * cw, py = -ch * (.12 + b.R() * .7), r = 4 + b.R() * 5; if ((br && px > -10) || py < -ch * Math.pow(Math.max(0, 1 - px * px / cw / cw), .36) * .88) continue; b.arc(px, py, r, .3, 3.6, { w: 2.4, col: TCD, prof: 'flat', amp: .4 }, r * .7); }
  if (!br) b.hatch(cw * .34, -ch * .56, cw * .36, ch * .4, 6, { dx: 12, dy: 10, col: TCD, w: 2.6 }); b.pop(); }
function rubble(b, x, y, s = 1) { b.push(x, y, s); for (const [dx, dy, r] of [[0, 0, 26], [48, 6, 17], [-40, 8, 13], [84, 2, 10]]) { const p = [[dx - r, dy], [dx - r * .7, dy - r * .8], [dx + r * .2, dy - r], [dx + r, dy - r * .3], [dx + r * .8, dy]]; b.fill(p, { col: TC2, L: 10 }); b.poly([...p, p[0]], { w: 4 }); } b.pop(); }
function kuda(b, x, y, s = 1, o = {}) { legs(b, x, y, s, o); b.push(x, y, s); b.fill([[-60, -148], [60, -148], [67, -112], [-67, -112]], { col: TCD, a: .5, L: 14 }); b.pop();   // kudakkallu: base centre (x, y)
  if (o.broken === 2) { cap(b, x - 14 * s, y - 140 * s, s, { ...o, broken: 1, rot: -.13 }); rubble(b, x + 128 * s, y + 4 * s, s); } else { cap(b, x, y - 146 * s, s, o); if (o.broken) rubble(b, x + 120 * s, y + 6 * s, s * .8); } }
function umb(g, x, y, s, open, a, rot = 0) { if (a <= 0) return; const ink = NB.style.ink, rx = 18 + 100 * open, ry = 96 - 30 * open; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';   // a modern umbrella; (x, y) = end of the handle
  g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -250); g.lineTo(0, -18); g.arc(-16, -18, 16, 0, PI * .9); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(0, -250 - ry); g.lineTo(0, -270 - ry); g.stroke();
  g.fillStyle = ink; g.beginPath(); g.moveTo(-rx, -250); g.ellipse(0, -250, rx, ry, 0, PI, 2 * PI); for (let i = 0; i < 4; i++) { const x1 = rx - (i + 1) * rx / 2, xm = rx - (i + .5) * rx / 2; g.quadraticCurveTo(xm, -250 - 26 * open - 4, x1, -250); } g.fill();
  g.strokeStyle = 'rgba(243,234,214,0.55)'; g.lineWidth = 2.5; for (const k of [-.5, 0, .5]) { g.beginPath(); g.moveTo(0, -250 - ry); g.quadraticCurveTo(k * rx * .9, -250 - ry * .6, k * rx, -252 - (k ? 0 : 14 * open)); g.stroke(); } g.restore(); }
const B1 = D * 0.541, B2 = D * 0.766, HX = 540, HY = 1290, HS = 1.8, TX = HX, TY = HY - 262 * HS;
const S = NBX.scene({ seed: 811 });
S.cam([[0, 540, 1045, 1.0], [D, 548, 1062, 1.05]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [560, 980, 420, 300] }, '#dba571', 0.28, { t0: -1, dur: .5, blur: 40 });
far.ridge(1150, 90, 'rgba(110,130,90,0.26)', { seed: 9, t0: -1, dur: .5 });
far.ink(-1.4, -0.3, b => NBX.palm(b, 955, 1262, 0.6, { lean: -46 }), { pivot: [955, 1262], sway: .014, pen: false });
mid.wash({ p: [[-300, 1600], [-300, 1356], [150, 1300], [540, 1284], [930, 1304], [1400, 1376], [1400, 1600]] }, SAGE, .36, { t0: -1, dur: .5, blur: 14 });
mid.wash({ e: [HX, HY + 14, 250, 26] }, '#3a3026', .3, { t0: -1, dur: .5, blur: 10 });
mid.ink(-1.3, -0.4, b => b.curve([[-250, 1354], [150, 1302], [540, 1288], [930, 1304], [1350, 1374]], { w: 7 }), { pen: false });
mid.ink(-2.6, -0.05, b => kuda(b, HX, HY, HS, { moss: true }), { pen: false });
mid.ink(0.05, 1.2, b => { kuda(b, 150, 1300, 0.4, {}); for (const [x, y] of [[262, 1296], [800, 1302], [905, 1310], [400, 1296], [700, 1298]]) { const h = 18 + b.R() * 22; for (const d of [-9, 0, 9]) b.curve([[x + d * .4, y + 2], [x + d * .7, y - h * .6], [x + d * 1.5, y - h]], { w: 3, prof: 'tip', amp: .5 }); } for (const [x, y] of [[330, 1340], [760, 1346], [620, 1372], [230, 1380]]) b.arc(x, y, 12, PI, 2 * PI, { w: 3, prof: 'flat' }, 6); });
mid.ink(B2, B2 + 0.45, b => NBX.qmark(b, 296, 1196, 0.6), { ghost: 0, pivot: [296, 1260], fn: t => ({ s: 1 + .05 * Math.sin((t - B2) * 7) }) });
const UX = 850, UY = 1432;
mid.live((g, t) => {
  const ra = cl((t - B1 + 0.15) / 0.4);
  if (ra > 0) { g.save(); g.strokeStyle = 'rgba(60,70,80,0.55)'; g.lineWidth = 3; g.lineCap = 'round';                     // rain bouncing off the stone dome
    for (let i = 0; i < 12; i++) { const ph = (t * 2.3 + i * .37) % 1, u = -0.9 + 1.8 * ((i * .618) % 1), x = TX + u * 324, y = TY + 209 * (1 - Math.pow(Math.max(0, 1 - u * u), .36)) + 4, r = 6 + 16 * ph; g.globalAlpha = ra * (1 - ph); g.beginPath(); g.moveTo(x - r, y - r * .8); g.lineTo(x - r * .4, y); g.moveTo(x + r, y - r * .8); g.lineTo(x + r * .4, y); g.stroke(); }
    for (let i = 0; i < 5; i++) { const ph = (t * 1.6 + i * .2) % 1, x = HX + (i - 2) * 150; g.globalAlpha = ra * .7; g.beginPath(); g.moveTo(x, TY + 270 + ph * 60); g.lineTo(x, TY + 284 + ph * 60); g.stroke(); } g.restore(); }
  const op = NBX.back(cl((t - B1 - 0.05) / 0.4)); umb(g, UX, UY, 0.78, Math.max(0, op), cl((t - B1 + 0.1) / 0.15), 0.06 + 0.02 * Math.sin(t * 3));
  NBX.cross(g, UX - 4, UY - 236, 62, cl((t - B1 - (B2 - B1) * 0.5) / 0.3), { w: 13 });
  NBX.pulse(g, 296, 1200, 110, t, { a: cl((t - B2 - 0.4) / 0.3) * .5, n: 2 });
  NBX.tag(g, 'കൂറ്റൻ കുടകൾ!', 330, 716, cl((t - 0.5) / 0.3), { size: 52, to: [400, 842] });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.rain(g, t, { a: cl((t - B1 + 0.2) / 0.5) * .9, n: 70, seed: 6 }); NBX.ticks(g, 0, 6, t); }); };

// Question: footprints walk up to a stone umbrella, a modern one leans on it; chat replies.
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
function umb(g, x, y, s, rot) { const ink = NB.style.ink; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.strokeStyle = ink; g.fillStyle = ink;   // a closed modern umbrella, tip at (x, y), leaning
  g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -26); g.stroke(); g.beginPath(); g.moveTo(0, -24); g.lineTo(22, -120); g.quadraticCurveTo(14, -250, 6, -268); g.lineTo(-6, -268); g.quadraticCurveTo(-14, -250, -22, -120); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(243,234,214,0.5)'; g.lineWidth = 2.5; for (const k of [-8, 0, 8]) { g.beginPath(); g.moveTo(k * .2, -40); g.lineTo(k, -250); g.stroke(); } g.strokeStyle = NB.style.accent; g.lineWidth = 9; g.beginPath(); g.moveTo(0, -266); g.lineTo(0, -310); g.arc(18, -310, 18, PI, 2 * PI); g.stroke(); g.restore(); }
const B1 = D * 0.7, HX = 690, HY = 1320, HS = 1.32;
const S = NBX.scene({ seed: 816 });
S.cam([[0, 560, 1075, 1.07], [D, 540, 1040, 1.0]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [700, 1010, 330, 260] }, '#dba571', 0.26, { t0: -1, dur: .5, blur: 40 });
far.ridge(1170, 80, 'rgba(110,130,90,0.24)', { seed: 21, t0: -1, dur: .5 });
mid.wash({ p: [[-300, 1600], [-300, 1372], [300, 1334], [700, 1316], [1400, 1350], [1400, 1600]] }, SAGE, .34, { t0: -1, dur: .5, blur: 14 });
mid.wash({ e: [HX, HY + 12, 190, 20] }, '#3a3026', .3, { t0: -1, dur: .5, blur: 10 });
mid.ink(-0.6, 0.3, b => { b.curve([[-250, 1372], [300, 1336], [700, 1318], [1350, 1352]], { w: 7 }); for (const [x, y] of [[200, 1340], [430, 1326], [900, 1326]]) for (const d of [-9, 0, 9]) b.curve([[x + d * .4, y + 2], [x + d * .7, y - 16], [x + d * 1.5, y - 28]], { w: 3, prof: 'tip', amp: .5 }); }, { pen: false });
mid.ink(-0.9, 0.35, b => kuda(b, HX, HY, HS, { moss: true }));
mid.live((g, t) => {
  NBX.footprints(g, [[150, 1420], [270, 1392], [390, 1380], [490, 1362]], cl((t - 0.2) / (B1 * .8)));
  umb(g, 548, 1330, 0.8, 0.3 + 0.01 * Math.sin(t * 2));
  NBX.write(g, 'കണ്ടിട്ടുണ്ടോ?', 450, 790, cl((t - 0.25) / 0.7), { size: 92, weight: 700 }); NBX.underline(g, 210, 820, 480, cl((t - 0.9) / 0.4));
  NBX.tag(g, 'തൃശൂർക്കാരേ,', 370, 680, cl((t - 0.1) / 0.25), { size: 48 });
  NBX.bubbles(g, [{ x: 170, y: 930, w: 120, h: 70, t0: B1, side: 'l', typing: 0.6, text: 'കണ്ടിട്ടുണ്ട്!', size: 38 }, { x: 250, y: 1040, w: 130, h: 70, t0: B1 + 0.35, side: 'l', typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };

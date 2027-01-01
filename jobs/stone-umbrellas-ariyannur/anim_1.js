// Wide: one hill, six umbrella stones brushed in one by one; four get a tick, the two partly broken ones a red ring.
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
const B1 = D * 0.279, B2 = D * 0.45, B3 = D * 0.783;
const K = [[322, 1062, .46, 0], [556, 1040, .48, 0], [786, 1066, .46, 1], [262, 1306, .74, 0], [548, 1326, .8, 0], [818, 1304, .72, 2]], ORD = [2, 3, 4, 1, 0, 5];   // six on one hill: four whole, two partly broken
const S = NBX.scene({ seed: 812 });
S.cam([[0, 520, 1040, 1.02], [D, 556, 1048, 1.03]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [250, 830, 210, 170] }, '#dba571', 0.24, { t0: -1, dur: .5, blur: 40 });
far.ridge(1010, 80, 'rgba(110,130,90,0.24)', { seed: 5, t0: -1, dur: .5, freq: 230 });
far.ink(-1, 0.2, b => { NBX.palm(b, 90, 1130, 0.5, { lean: 40 }); NBX.palm(b, 1010, 1150, 0.42, { lean: -30 }); }, { pen: false, pivot: [90, 1130], sway: .006 });
const HILL = [[-300, 1250], [100, 1118], [330, 1056], [560, 1034], [800, 1060], [1050, 1136], [1400, 1270]];
mid.wash({ p: [[-300, 1600], ...HILL, [1400, 1600]] }, SAGE, .34, { t0: -1, dur: .5, blur: 14 });
mid.ink(-0.8, 0.2, b => { b.curve(HILL, { w: 7 }); b.curve([[-200, 1352], [275, 1312], [560, 1334], [830, 1310], [1300, 1356]], { w: 3.5, col: 'gray' });
  for (const [x, y] of [[180, 1098], [450, 1042], [680, 1044], [930, 1098], [150, 1330], [420, 1326], [690, 1324], [960, 1326]]) { const h = 14 + b.R() * 18; for (const d of [-8, 0, 8]) b.curve([[x + d * .4, y + 2], [x + d * .7, y - h * .6], [x + d * 1.5, y - h]], { w: 3, prof: 'tip', amp: .5 }); } }, { pen: false });
K.forEach(([x, y, s, br], i) => { const t0 = -0.55 + ORD[i] * (B1 - 0.1) / 6; mid.wash({ e: [x, y + 8 * s, 130 * s, 16 * s] }, '#3a3026', .28, { t0: t0 + .3, dur: .4, blur: 8 }); mid.ink(t0, t0 + 0.6, b => kuda(b, x, y, s, { broken: br, moss: i % 2 === 0 }), { ghost: 0.12 }); });
const tick = (g, x, y, p) => { if (p <= 0) return; const e = NBX.back(cl(p)); g.save(); g.translate(x, y); g.scale(e, e); g.strokeStyle = NB.style.accent; g.lineWidth = 11; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-20, 0); g.lineTo(-5, 16); g.lineTo(24, -20); g.stroke(); g.restore(); };
mid.live((g, t) => {
  NBX.tag(g, 'അരിയന്നൂർ', 390, 716, cl((t - 0.25) / 0.3), { size: 54 });
  NBX.roll(g, '6', 560, 868, cl((t - B1) / 0.6), { size: 190, col: 'accent' });
  NBX.tag(g, 'കുടക്കല്ലുകൾ', 770, 826, cl((t - B1 - 0.35) / 0.3), { size: 46, rot: .02 });
  let k = 0; K.forEach(([x, y, s, br]) => { if (!br) tick(g, x, y - 300 * s, (t - B2 - 0.12 * k++) / 0.25); });
  NBX.tag(g, 'നാലെണ്ണം', 360, 1412, cl((t - B2 - 0.3) / 0.3), { size: 50 });
  NBX.ring(g, 800, 1010, 112, 84, cl((t - B3) / 0.4), { w: 8 }); NBX.ring(g, 846, 1226, 158, 112, cl((t - B3 - 0.25) / 0.4), { w: 8 });
  NBX.tag(g, 'രണ്ടെണ്ണം', 770, 1412, cl((t - B3 - 0.4) / 0.3), { size: 50, rot: .02 });
  const da = cl((t - B3) / 0.3); if (da > 0) for (let i = 0; i < 10; i++) { const ph = (t * .8 + i * .1) % 1, bx = i % 2 ? 806 : 862, by = i % 2 ? 990 : 1190; g.fillStyle = `rgba(107,56,34,${da * .6 * (1 - ph)})`; g.beginPath(); g.arc(bx + ((i * 37) % 50) - 10 + ph * 12, by + ph * (i % 2 ? 70 : 110), 3.5 - ph * 2, 0, 6.3); g.fill(); }
  NBX.birds(g, t, { n: 3, y: 700, a: .7 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };

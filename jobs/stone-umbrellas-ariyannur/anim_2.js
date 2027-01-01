// Exploded view: four carved laterite legs slide and lean together, the cap drops on with a thud; no trowel, no nail; only weight presses down.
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
const B1 = D * 0.313, B2 = D * 0.539, B3 = D * 0.765, GY = 1330, CX = 540, CS = 2.05, LAND = B1 + 0.5, eio = NBX.eio;
function stone(b, side, rear) { b.push(CX, GY, 1, 0, side); const f = [[0, 14], [0, -300], [120, -300], [190, 0], [100, 12]];   // one carved leg (clinostat), drawn where it will finally stand
  b.fill(f, { col: rear ? TC2 : side < 0 ? TC : '#ad5f39', L: 40 }); b.fill([[0, -300], [0, -318], [96, -316], [120, -300]], { col: TCL, L: 10 }); b.fill([[0, 14], [0, -300], [22, -300], [26, 13]], { col: TCD, a: .35, L: 10 });
  b.poly([[0, 14], [0, -318], [96, -316], [120, -300], [190, 0]], { w: 7 }); b.curve([[190, 0], [100, 12], [0, 14]], { w: 6 }); b.line(0, -300, 120, -300, { w: 3.5, prof: 'flat' });
  b.hatch(34, -270, 96, 230, 9, { dx: 8, dy: 15, col: TCD, w: 2.6 }); b.curve([[150, -120], [128, -60], [140, -8]], { w: 2.6, col: TCD, prof: 'flat' }); b.pop(); }
const S = NBX.scene({ seed: 813 });
S.cam([[0, 540, 1075, 1.04], [B1, 540, 1050, 1.0], [D, 546, 1040, 1.03]]); S.shake(LAND, 16, .45);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1000, 430, 330] }, '#dba571', 0.24, { t0: -1, dur: .5, blur: 40 });
mid.wash({ r: [-300, GY + 4, 1700, 300] }, SAGE, .3, { t0: -1, dur: .5, blur: 14 });
mid.ink(-0.8, 0.1, b => { NBX.ground(b, -200, 1300, GY + 6, { tufts: 6, stones: 3 }); b.arc(CX, GY + 2, 200, 0, 2 * PI, { w: 3, col: 'gray', dash: [6, 14] }, 40); }, { pen: false });
const J = [.07, .12, .17, .22].map(f => D * f);   // when each leg arrives
const sq = t => { const u = t - LAND; return u < 0 ? 0 : Math.exp(-u * 5) * Math.sin(u * 22); };
[[-1, 1, 0], [1, 1, 1], [-1, 0, 2], [1, 0, 3]].forEach(([side, rear, i]) => mid.ink(-1.6 + i * .3, -0.4 + i * .12, b => stone(b, side, rear), { pen: false, boil: true, pivot: [CX + side * 95, GY],
  fn: t => { const k = 1 - eio(cl((t - J[i]) / 0.38)); return rear ? { dx: side * (8 + 96 * k), dy: -20 - 84 * k, rot: side * .05 * k } : { dx: side * 152 * k, dy: 3 * sq(t), rot: side * .1 * k }; } }));
mid.live((g, t) => { const k = 1 - eio(cl((t - J[0]) / 0.38)); if (k <= 0) return; g.save(); g.globalAlpha = k * .7; g.strokeStyle = 'rgba(40,36,32,0.6)'; g.lineWidth = 3; g.setLineDash([4, 12]); g.lineCap = 'round';   // exploded-view guide lines
  for (const [x, y] of [[300, 1180], [780, 1180], [350, 1060], [730, 1060], [250, 960], [830, 960]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(CX + (x - CX) * .25, y + (1200 - y) * .3 + 40); g.stroke(); } g.restore(); });
mid.ink(-1, -0.5, b => cap(b, CX, GY - 300, CS, { moss: true }), { pen: false, pivot: [CX, GY - 300], fn: t => { const u = cl((t - B1 - 0.1) / (LAND - B1 - 0.1)); return { dy: -150 * (1 - u * u) - 8 * Math.sin(t * 2.2) * (1 - u) + 7 * sq(t) }; } });
mid.ink(B2, B2 + 0.35, b => { b.push(262, 1250, 1, -.5); b.fill([[-14, -70], [14, -70], [10, -10], [-10, -10]], { col: '#6b4a32', L: 8 }); b.poly([[-14, -70], [14, -70], [10, -10], [-10, -10], [-14, -70]], { w: 4 }); b.line(0, -10, 0, 14, { w: 6 }); const bl = [[0, 14], [44, 50], [0, 112], [-44, 50]]; b.fill(bl, { col: '#b9bcc0', L: 12 }); b.poly([...bl, bl[0]], { w: 5 }); b.pop();
  const m = [[196, 1318], [214, 1282], [262, 1270], [312, 1284], [330, 1318]]; b.fill(m, { col: '#9a9a96', smooth: true, L: 14 }); b.curve([[196, 1318], [214, 1282], [262, 1270], [312, 1284], [330, 1318]], { w: 5 }); }, { ghost: 0 });
mid.ink(B2 + (B3 - B2) * .48, B2 + (B3 - B2) * .48 + 0.3, b => { b.push(826, 1216, 1, .5); b.fill([[-34, -96], [34, -96], [34, -80], [-34, -80]], { col: '#6f7479', L: 8 }); b.rect(-34, -96, 68, 16, { w: 4.5 }); b.fill([[-9, -80], [9, -80], [9, 60], [0, 92], [-9, 60]], { col: '#b9bcc0', L: 10 }); b.poly([[-9, -80], [-9, 60], [0, 92], [9, 60], [9, -80]], { w: 4.5 }); b.pop(); }, { ghost: 0 });
mid.live((g, t) => {
  const u = t - LAND; if (u > 0 && u < 1.2) for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const e = NBX.eout(cl(u / 1.1)); g.fillStyle = `rgba(150,110,80,${.34 * (1 - u / 1.2)})`; g.beginPath(); g.arc(CX + sd * (200 + (60 + i * 26) * e), GY - 6 - (i % 3) * 22 * e, 12 + i * 3 + 14 * e, 0, 6.3); g.fill(); }
  NBX.tag(g, 'കാലുകൾ', 540, 1408, cl((t - 0.3) / 0.3), { size: 52 });
  NBX.tag(g, 'തൊപ്പി', 760, 748, cl((t - LAND - 0.15) / 0.3), { size: 52, rot: .03, to: [700, 850] });
  NBX.cross(g, 262, 1216, 70, cl((t - B2 - 0.4) / 0.3), { w: 13 }); NBX.cross(g, 826, 1212, 64, cl((t - B2 - (B3 - B2) * .48 - 0.35) / 0.3), { w: 13 });
  const wa = cl((t - B3 - 0.1) / 0.3); if (wa > 0) { const bob = 10 * Math.sin(t * 6); for (const x of [400, 680]) NBX.arrow(g, [[x, 850 + bob], [x, 930 + bob], [x, 1010 + bob]], wa, { w: 11, head: 34, col: '#2b2420' }); NBX.pulse(g, CX, GY + 6, 330, t, { a: wa * .6, squash: .2, n: 2, speed: 1.1 }); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'ഭാരം മാത്രം', 420, 690, t, B3 + 0.25, { size: 58, rot: -.05 }); NBX.ticks(g, 2, 6, t); }); };

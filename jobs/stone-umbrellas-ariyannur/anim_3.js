// TWIST · Cut-away: the stone above is a marker; under it a chamber with a lidded urn and two small pots (no remains shown).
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
const B1 = D * 0.134, B2 = D * 0.386, B3 = D * 0.72, GY = 950, X = 420;
const CH = [[382, 1082], [458, 1082], [478, 1124], [560, 1172], [588, 1290], [572, 1398], [268, 1398], [252, 1290], [280, 1172], [362, 1124]];
const S = NBX.scene({ seed: 814, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 985, 1.04], [B2, 540, 1000, 1.0], [B2 + (D - B2) * .4, 546, 1060, 1.02], [D, 548, 1068, 1.03]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [430, 800, 330, 200] }, '#dba571', 0.24, { t0: -1, dur: .5, blur: 40 });
far.ridge(880, 60, 'rgba(110,130,90,0.24)', { seed: 12, t0: -1, dur: .5, freq: 220 });
far.ink(-0.8, 0.3, b => NBX.palm(b, 960, GY, 0.5, { lean: -40 }), { pivot: [960, GY], sway: .012, pen: false });
mid.wash({ r: [-300, GY + 6, 1700, 560] }, '#b27446', 0.36, { t0: -1, dur: .5, blur: 16 });
mid.ink(-0.6, 0.9, b => { NBX.ground(b, -200, 1300, GY, { tufts: 7, stones: 0 }); b.curve([[-200, 1030], [200, 1042], [600, 1030], [1300, 1046]], { w: 2.6, col: 'gray', prof: 'flat' }); b.curve([[-200, 1230], [150, 1222], [230, 1236]], { w: 2.6, col: 'gray', prof: 'flat' }); b.curve([[610, 1228], [900, 1216], [1300, 1232]], { w: 2.6, col: 'gray', prof: 'flat' });
  b.hatch(-150, 990, 370, 420, 18, { dx: 14, dy: 5, col: 'gray' }); b.hatch(620, 990, 560, 420, 22, { dx: 14, dy: 5, col: 'gray' }); for (let i = 0; i < 9; i++) { const r = 9 + b.R() * 10; b.arc(i < 3 ? -60 + b.R() * 280 : 640 + b.R() * 500, 1010 + b.R() * 400, r, 0, 6.28, { w: 2.6, col: 'gray', prof: 'flat' }, r * .7); } }, { pen: false });
mid.ink(-1.8, -0.05, b => kuda(b, X, GY, 1.15, { moss: true }), { pen: false });
mid.ink(B2 - 0.1, B2 + 1.0, b => { b.fill(CH, { col: '#f1e6cf', smooth: true, L: 90 }); b.fill([[392, GY + 6], [448, GY + 6], [452, 1086], [388, 1086]], { col: '#d9c5a2', L: 30 }); b.loop(CH, { w: 6.5 });
  b.line(392, GY + 4, 388, 1084, { w: 4, dash: [8, 10] }); b.line(448, GY + 4, 452, 1084, { w: 4, dash: [8, 10] }); b.fill([[370, 1078], [470, 1078], [470, 1096], [370, 1096]], { col: TC2, L: 10 }); b.rect(370, 1078, 100, 18, { w: 4.5 }); b.line(262, 1398, 578, 1398, { w: 6 }); }, { ghost: 0.06 });
mid.wash({ e: [X, 1290, 120, 110] }, '#e2b45a', 0.42, { t0: B3 - 0.2, dur: .8, blur: 26 });
mid.ink(B2 + 0.8, B2 + 1.9, b => { b.push(X, 1394, 1);                                                                   // the burial urn with its lid, two small pots beside it
  const u = [[-62, 0], [-100, -56], [-98, -124], [-58, -168], [-40, -190], [40, -190], [58, -168], [98, -124], [100, -56], [62, 0]]; b.fill(u, { col: '#9a4f2e', smooth: true, L: 50 }); b.fill([[-92, -132], [-58, -168], [-40, -190], [40, -190], [58, -168], [92, -132], [0, -118]], { col: '#2b2420', smooth: true, L: 30 }); b.loop(u, { w: 6 });
  b.curve([[-98, -96], [0, -80], [98, -96]], { w: 3, prof: 'flat' }); for (let i = 0; i < 9; i++) b.line(-80 + i * 20, -74, -74 + i * 20, -52, { w: 2.6, prof: 'flat' });
  const ld = [[-54, -192], [-34, -222], [34, -222], [54, -192]]; b.fill(ld, { col: '#7d3f25', L: 10 }); b.poly([...ld, ld[0]], { w: 5 }); b.disc(0, -230, 10, { L: 6 });
  for (const [dx, k] of [[-128, 1], [130, .8]]) { const p = [[dx - 34 * k, -40 * k], [dx - 30 * k, -12 * k], [dx - 14 * k, 0], [dx + 14 * k, 0], [dx + 30 * k, -12 * k], [dx + 34 * k, -40 * k]]; b.fill(p, { col: '#b5673f', L: 10 }); b.poly(p, { w: 5 }); b.arc(dx, -40 * k, 34 * k, 0, 6.28, { w: 3.5, prof: 'flat' }, 7 * k); } b.pop(); }, { ghost: 0 });
mid.live((g, t) => {
  const p = NBX.eio(cl((t - B1 - 0.3) / 0.6)); if (p > 0) { g.save(); g.strokeStyle = NB.style.accent; g.fillStyle = NB.style.accent; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([2, 20]); const y1 = GY + 14 + 100 * p + 6 * Math.sin(t * 5); g.beginPath(); g.moveTo(X, GY + 14); g.lineTo(X, y1 - 18); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(X - 24, y1 - 26); g.lineTo(X, y1 + 4); g.lineTo(X + 24, y1 - 26); g.stroke(); g.restore(); }
  for (let i = 0; i < 7; i++) { const ph = (t * .12 + i / 7) % 1, a = cl((t - B2 - 1) / 0.5); g.fillStyle = `rgba(90,70,50,${a * .3 * Math.sin(PI * ph)})`; g.beginPath(); g.arc(300 + ((i * 97) % 240) + 10 * Math.sin(t + i), 1380 - ph * 220, 3, 0, 6.3); g.fill(); }
  NBX.tag(g, 'മഹാശിലായുഗം', 752, 1130, cl((t - B2 - 0.5) / 0.3), { size: 46, rot: .02 });
  NBX.tag(g, 'അടക്കിയ സ്ഥലം', 752, 1296, cl((t - B3) / 0.3), { size: 46, to: [536, 1262], lineCol: 'accent' });
  NBX.pulse(g, X, 1290, 150, t, { a: cl((t - B3 - 0.2) / 0.4) * .4, n: 2, col: '#c98a2a', speed: .5 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'അടയാളം', 772, 716, t, B1 + 0.2, { size: 50, rot: .04 }); NBX.ticks(g, 3, 6, t); }); };

// Count: a field fills with 69 small monuments of three kinds; the counter runs up; then the three kinds are named.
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
const B1 = D * 0.664, T0 = 0.15, T1 = B1 * 0.86, W1 = B1, W2 = B1 + (D - B1) * .36, W3 = B1 + (D - B1) * .68, INK = '#2b2420', STN = '#8f887c';
const hsh = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
const ROWS = [9, 10, 11, 12, 13, 14], M = []; ROWS.forEach((n, r) => { for (let i = 0; i < n; i++) { const k = M.length, half = 290 + r * 22; M.push({ x: 540 - half + (i + .5) / n * 2 * half + (hsh(k) - .5) * 26, y: 880 + r * 52 + (hsh(k + 50) - .5) * 14, s: .56 + r * .085, kind: Math.floor(hsh(k + 99) * 3) % 3, key: hsh(k + 7) }); } });
M.slice().sort((a, b) => a.key - b.key).forEach((m, i) => { m.at = T0 + (T1 - T0) * Math.pow(i / 68, 0.85); });       // 69 monuments, appearing one after another
function mon(g, kind, x, y, u, a = 1, dim = 1) { if (a <= 0) return; g.save(); g.translate(x, y); const e = NBX.back(cl(a)); g.scale(e, e); g.globalAlpha *= dim; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = Math.max(2.2, u * .075);
  g.fillStyle = 'rgba(40,30,20,0.16)'; g.beginPath(); g.ellipse(0, 2, u * 1.05, u * .2, 0, 0, 6.3); g.fill();
  if (kind === 0) { g.fillStyle = TC2; g.beginPath(); g.moveTo(-u * .46, 0); g.lineTo(-u * .28, -u * .72); g.lineTo(u * .28, -u * .72); g.lineTo(u * .46, 0); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(u * .04, -u * .7); g.lineTo(u * .06, 0); g.stroke();
    g.fillStyle = TC; g.beginPath(); g.moveTo(-u * .92, -u * .7); g.bezierCurveTo(-u * .86, -u * 1.42, u * .86, -u * 1.42, u * .92, -u * .7); g.quadraticCurveTo(0, -u * .5, -u * .92, -u * .7); g.fill(); g.stroke(); }
  else if (kind === 1) { g.fillStyle = TC; g.beginPath(); g.moveTo(-u * .88, 0); g.bezierCurveTo(-u * .84, -u * .98, u * .84, -u * .98, u * .88, 0); g.quadraticCurveTo(0, u * .2, -u * .88, 0); g.fill(); g.stroke(); g.strokeStyle = TCD; g.lineWidth *= .6; g.beginPath(); g.arc(-u * .2, -u * .36, u * .12, .4, 3.4); g.stroke(); g.beginPath(); g.arc(u * .3, -u * .24, u * .09, .4, 3.4); g.stroke(); }
  else { for (let i = 0; i < 10; i++) { const an = i / 10 * 6.283 + .3, px = Math.cos(an) * u * .95, py = Math.sin(an) * u * .36 - u * .2, r = u * (.17 + .04 * ((i * 7) % 3)) * (1 + .25 * Math.sin(an)); g.fillStyle = i % 3 ? STN : '#a39a8c'; g.beginPath(); g.ellipse(px, py, r, r * .8, 0, 0, 6.3); g.fill(); g.stroke(); } }
  g.restore(); }
const S = NBX.scene({ seed: 815 });
S.cam([[0, 540, 1020, 1.0], [B1, 544, 1040, 1.02], [D, 540, 1050, 1.0]]);
const far = S.layer(0.45), mid = S.layer(1);
far.ridge(800, 60, 'rgba(110,130,90,0.22)', { seed: 15, t0: -1, dur: .5, freq: 240 });
far.ink(-0.8, 0.2, b => { NBX.palm(b, 980, 850, 0.4, { lean: -30 }); NBX.palm(b, 905, 846, 0.32, { lean: 24 }); }, { pen: false, pivot: [980, 850], sway: .008 });
mid.wash({ p: [[190, 836], [890, 836], [1010, 1190], [70, 1190]] }, SAGE, .3, { t0: -1, dur: .5, blur: 18 });
mid.ink(-0.7, 0.3, b => { b.curve([[200, 838], [540, 830], [880, 838]], { w: 5 }); b.curve([[200, 838], [130, 1010], [84, 1186]], { w: 3, col: 'gray' }); b.curve([[880, 838], [950, 1010], [996, 1186]], { w: 3, col: 'gray' }); for (const [x, y] of [[150, 1196], [420, 1200], [700, 1198], [940, 1196]]) for (const d of [-8, 0, 8]) b.curve([[x + d * .4, y + 2], [x + d * .7, y - 12], [x + d * 1.5, y - 22]], { w: 3, prof: 'tip', amp: .5 }); }, { pen: false });
mid.live((g, t) => {
  const word = t >= W3 ? 2 : t >= W2 ? 1 : t >= W1 ? 0 : -1, wt = word === 2 ? W3 : word === 1 ? W2 : W1; let n = 0;
  for (const m of M) { const a = (t - m.at) / 0.22; if (a <= 0) continue; n++; const hop = word === m.kind ? Math.max(0, Math.sin((t - wt) * 9)) * Math.exp(-(t - wt) * 2.2) * 16 * m.s : 0; mon(g, m.kind, m.x, m.y - hop, 29 * m.s, a, word >= 0 && word !== m.kind ? .45 : 1); }
  g.save(); g.font = '800 170px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = NB.style.accent; const pop = n < 69 ? 1 + .05 * Math.sin(t * 40) : 1 + .25 * Math.exp(-(t - T1) * 6); g.translate(232, 790); g.scale(pop, pop); g.fillText(String(n), 0, 0); g.restore();
  NBX.underline(g, 140, 806, 190, cl((t - T1 - 0.1) / 0.4), { w: 8 });
  NBX.tag(g, 'ചെറമനങ്ങാട്', 660, 690, cl((t - 0.3) / 0.3), { size: 50, rot: .02 });
  NBX.tag(g, 'സ്മാരകങ്ങൾ', 520, 786, cl((t - T1 * .55) / 0.3), { size: 46 });
  [[W1, 0, 186, 1296, 352, 'കുടക്കല്ല്'], [W2, 1, 540, 1296, 742, 'തൊപ്പിക്കല്ല്'], [W3, 2, 370, 1410, 560, 'കൽവൃത്തം']].forEach(([w, k, x, y, tx, txt], i) => { mon(g, k, x, y - (k === 2 ? 8 : 0), 46, (t - w) / 0.3); NBX.tag(g, txt, tx, y - 22, cl((t - w - 0.12) / 0.25), { size: 46, rot: i === 1 ? .015 : -.02 }); });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };

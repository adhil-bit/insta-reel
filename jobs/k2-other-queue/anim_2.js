// Close-up, lanes running left to right: our trolley hops from the old lane down to the next one; there the bill printer's roll runs out (red end-stripe, empty core); the old lane now shoots through.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.322, B2 = D * 0.656, SLATE = '#5f7f96', OCH = '#d9a23a', SAGE = '#7f9a6c', RED = '#c2412d', YA = 790, YB = 1040;
function sprite(w, h, fn, seed = 5) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.translate(w / 2, h / 2); const b = NBX.builder(seed); fn(b); NBX.paintAll(x, b.items, 0); return cv; }
const trolley = (col, seed, goods) => sprite(180, 200, b => {
  const bk = [[-36, -64], [36, -64], [48, 44], [-48, 44]];
  b.fill(bk.map(p => [p[0] + 10, p[1] + 10]), { col: 'rgba(30,26,22,0.18)' }); for (const [x, y] of [[-40, -58], [40, -58], [-52, 40], [52, 40]]) b.disc(x, y, 8, { L: 3 });
  b.fill(bk, { col: '#f1ebdd' });
  goods.forEach(([x, y, r, cc, sq]) => { if (sq) { b.box(x - r, y - r * .8, r * 2, r * 1.6, { col: cc, L: 6 }); b.rect(x - r, y - r * .8, r * 2, r * 1.6, { w: 2.6, prof: 'flat' }); } else { b.disc(x, y, r, { col: cc, L: 6 }); b.arc(x, y, r, 0, TAU, { w: 2.6, prof: 'flat' }); } });
  for (const u of [-.5, 0, .5]) b.line(u * 72, -64, u * 96, 44, { w: 2, prof: 'flat', col: 'gray', amp: .4 }); for (const v of [-28, 8]) b.line(-40 - (v + 64) * .11, v, 40 + (v + 64) * .11, v, { w: 2, prof: 'flat', col: 'gray', amp: .4 });
  b.poly([...bk, bk[0]], { w: 6 }); b.line(-44, 44, -50, 68, { w: 5 }); b.line(44, 44, 50, 68, { w: 5 }); b.line(-58, 70, 58, 70, { w: 10, col, prof: 'flat' }); b.line(-58, 76, 58, 76, { w: 2.4, prof: 'flat' });
}, seed);
const G1 = [[-14, -30, 16, OCH, 1], [16, 6, 15, SAGE], [-16, 16, 13, SLATE, 1]], G2 = [[10, -32, 15, SAGE], [-14, 0, 17, '#b5633a', 1], [18, 20, 12, OCH]], G3 = [[-10, -24, 18, SLATE, 1], [14, 12, 14, OCH]];
const TR = [trolley('#3b3b3b', 3, G1), trolley('#3b3b3b', 4, G2), trolley('#3b3b3b', 6, G3)], MINE = trolley(RED, 9, [[-12, -28, 15, OCH], [14, -2, 15, RED, 1], [-14, 20, 12, SAGE]]);
function put(g, cv, x, y, a = 1, s = 1.4, lift = 0, streak = 0) { if (a <= 0) return; g.save(); g.globalAlpha = a;
  if (lift > 0) { g.fillStyle = 'rgba(30,26,22,0.16)'; g.beginPath(); g.ellipse(x + 10, y + 16 + lift * 0.5, 96, 70, 0, 0, TAU); g.fill(); }
  if (streak > 0) { g.strokeStyle = 'rgba(40,36,32,0.5)'; g.lineWidth = 5; g.lineCap = 'round'; for (const dy of [-50, -16, 20, 52]) { g.beginPath(); g.moveTo(x - 120, y + dy); g.lineTo(x - 120 - (90 + Math.abs(dy)) * streak, y + dy); g.stroke(); } }
  g.translate(x, y - lift); g.rotate(PI / 2); g.scale(s, s); g.drawImage(cv, -90, -100); g.restore(); }
const S = NBX.scene({ seed: 423 });
S.cam([[0, 500, 1010, 1.04], [B1, 560, 1060, 1.02], [B2, 560, 1050, 1.02], [D, 540, 1020, 1.0]]);
const far = S.layer(0.7), mid = S.layer(1);
far.wash({ e: [540, 950, 600, 330] }, '#cfc2a8', 0.3, { t0: -1, dur: 0.6, blur: 40 }); far.wash({ e: [860, 1230, 200, 240] }, OCH, 0.18, { t0: -1, dur: 0.6, blur: 30 });
const PX = 810, PY = 1035;                                  // the bill printer
mid.ink(-2, -0.2, b => {
  for (const y of [YA - 104, YA + 104, YB - 104, YB + 104]) b.line(-200, y, 690, y, { w: 3, prof: 'flat', col: 'gray', dash: [18, 14] });
  for (const [y, o] of [[YA, 0], [YB, 1]]) { b.box(700, y - 112, 460, 224, { col: '#d9c7a0', L: 30 }); b.box(684, y - 112, 16, 224, { col: '#a58c62', L: 10 }); b.poly([[1160, y - 112], [700, y - 112], [700, y + 112], [1160, y + 112]], { w: 6 }); b.line(684, y - 112, 684, y + 112, { w: 5 });
    b.box(714, y - 96, 44, 192, { col: '#3b3b3b', L: 12 }); for (let k = 0; k < 7; k++) b.line(718, y - 86 + k * 28, 754, y - 86 + k * 28, { w: 2, col: 'paper', prof: 'flat', amp: .3 }); }
  // counter of the old lane: its card machine, working again
  b.box(800, YA - 60, 90, 120, { col: '#46535e', L: 12 }); b.rect(800, YA - 60, 90, 120, { w: 5 }); b.box(812, YA - 48, 66, 40, { col: '#e6edf0', L: 6 }); for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) b.box(812 + k * 24, YA + 6 + r * 24, 16, 14, { col: '#cfd6da', L: 2 });
  // the printer body
  b.push(PX, PY, 1); const body = [[-90, -70], [90, -70], [100, -50], [100, 74], [-100, 74], [-100, -50]]; b.fill(body.map(p => [p[0] + 10, p[1] + 12]), { col: 'rgba(30,26,22,0.2)' }); b.fill(body, { col: SLATE, L: 30 }); b.poly([...body, body[0]], { w: 7 });
  b.box(-78, 44, 156, 16, { col: '#1f1f1f', L: 6 }); b.line(-84, 20, 84, 20, { w: 3, prof: 'flat' }); b.disc(70, -4, 9, { col: SAGE, L: 3 }); b.disc(44, -4, 9, { col: '#cfd6da', L: 3 }); b.pop();
}, { pen: false });
mid.live((g, t) => {
  // old lane (top): stuck until we leave, then it flies (B2)
  const fly = Math.max(0, t - B2), jit = t < B2 ? 0 : 1;
  for (let i = 0; i < 7; i++) { const x0 = 570 - 205 * i, go = Math.max(0, fly - i * 0.22), x = x0 + (i < 2 ? 0 : 0) + 900 * go * go + 500 * go, vis = i < 2 || t > B2 - 0.3; if (!vis) continue; const xx = i < 2 ? x : Math.min(x, x) ; put(g, TR[i % 3], xx, YA, cl((660 - xx) / 60 + 1) * (i < 2 ? 1 : cl((xx + 260) / 80)), 1.4, 0, cl(go * 3) * jit); }
  // next lane (bottom): one trolley at the counter, going nowhere
  put(g, TR[1], 560, YB);
  // ours: hop from the old lane into the next one
  const u = NBX.eio(cl((t - 0.2) / 0.85)), x = 160 + 195 * u, y = YA + (YB - YA) * u, lift = 90 * Math.sin(PI * u); put(g, MINE, x, y, 1, 1.4 * (1 + 0.12 * Math.sin(PI * u)), lift, 0);
  if (u > 0 && u < 1) { g.strokeStyle = RED; g.lineWidth = 6; g.setLineDash([4, 14]); g.lineCap = 'round'; g.beginPath(); g.moveTo(160, YA + 20); g.quadraticCurveTo(210, YA + 60, x - 30, y - lift + 30); g.stroke(); g.setLineDash([]); }
  if (u >= 1) NBX.burst(g, 355, YB + 40, 150, cl((t - 1.05) / 0.35), { n: 9, col: '#8a8378', w: 4 });
  // the bill: paper feeds out and down, printing, until the red end-stripe shows and it stops (B1)
  const out = cl((t - 0.1) / (B1 - 0.1)), L = 60 + 230 * NBX.eout(out), done = t >= B1, sh = done ? 0 : 2 * Math.sin(t * 40);
  g.save(); g.translate(PX + sh, PY + 52); g.fillStyle = 'rgba(30,26,22,0.16)'; g.fillRect(-52, 6, 124, L); g.fillStyle = '#fbf8f0'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(-62, 0); g.lineTo(62, 0); g.lineTo(62, L - 8);
  for (let k = 0; k <= 8; k++) g.lineTo(62 - k * 15.5, L - (k % 2 ? 0 : 10)); g.closePath(); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.rect(-60, 2, 120, L - 14); g.clip(); g.strokeStyle = 'rgba(40,36,32,0.6)'; g.lineWidth = 4; g.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const yy = L - 30 - k * 24; if (yy < 96 * out) continue; g.beginPath(); g.moveTo(-46, yy); g.lineTo(-46 + 40 + (k * 37 % 50), yy); g.stroke(); g.beginPath(); g.moveTo(34, yy); g.lineTo(48, yy); g.stroke(); }
  g.fillStyle = 'rgba(214,60,60,0.75)'; const sl = 110 * cl((out - 0.55) / 0.45); g.fillRect(-60, 2, 13, sl); g.fillRect(47, 2, 13, sl); g.restore(); g.restore();
  // the roll on top of the printer shrinks to a bare core, which drops out and rolls away
  const r = 46 - 30 * out, pop = cl((t - B1 - 0.1) / 0.9), cx = PX - 20 + 120 * NBX.eout(pop), cy = PY - 96 - 60 * Math.sin(PI * Math.min(1, pop * 1.4)) * (1 - pop) + 20 * pop;
  g.fillStyle = '#fbf8f0'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; if (!done) { g.beginPath(); g.arc(PX - 20, PY - 96, r, 0, TAU); g.fill(); g.stroke(); }
  g.save(); g.translate(done ? cx : PX - 20, done ? cy : PY - 96); g.rotate(done ? pop * 7 : -t * 9); g.fillStyle = '#b58a52'; g.beginPath(); g.arc(0, 0, 16, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#f1ebdd'; g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.moveTo(7, 0); g.lineTo(16, 0); g.stroke(); g.restore();
  if (done) NBX.pulse(g, PX, PY + 60, 70, t, { a: 0.8, n: 2 });
  NBX.tag(g, 'പഴയ വരി', 340, 660, cl((t - B2 - 0.1) / 0.3), { size: 54, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ബിൽ പേപ്പർ', 440, 1215, cl((t - B1 + 0.5) / 0.3), { size: 50 });
  NBX.stamp(g, 'തീർന്നു!', 440, 1310, t, B1 + 0.25, { size: 66, rot: -0.06 });
  NBX.ticks(g, 2, 6, t);
}); };

// TRUTH · the study as two clay pots seen in section: an open one that keeps losing coins, and one locked until the goal line. A year passes; the locked pot is fuller.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 314, wipeIn: true, wipeDur: 0.13 });
const B1 = D * 0.09, B2 = D * 0.233, B3 = D * 0.646;
S.cam([[0, 540, 1010, 0.95], [B3, 540, 1015, 0.97], [D, 540, 1010, 0.99]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [262, 1100, 220, 260] }, '#8fa07a', 0.2, { t0: 0, dur: 0.8 }); far.wash({ e: [800, 1080, 240, 290] }, NB.GOLD, 0.26, { t0: B2, dur: 1.2 });
const LX = 285, RX = 795, BY = 1285;
const pot = (x, k = 1) => [[-74, -400], [-88, -372], [-150, -270], [-166, -170], [-140, -70], [-78, -8], [78, -8], [140, -70], [166, -170], [150, -270], [88, -372], [74, -400]].map(p => [x + p[0] * k * 0.92, BY + p[1]]);
mid.ink(-0.4, 0.3, b => { b.curve([[-200, BY + 6], [300, BY], [700, BY + 4], [1280, BY - 2]], { w: 6 }); b.hatch(80, BY + 14, 300, 20, 7, { dx: 26, dy: 4, col: 'gray' }); b.hatch(680, BY + 14, 300, 20, 7, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
for (const [x, t0] of [[LX, -0.7], [RX, -0.3]]) mid.ink(t0, t0 + 1.2, b => { const P = pot(x), Q = pot(x, 1.11).map(p => [p[0], p[1] + 8]);
  b.fill([...Q, ...P.slice().reverse()], { col: '#b5703a', a: 0.9, L: 90 }); b.curve(Q, { w: 7 }); b.curve(P, { w: 3.5, prof: 'flat' });                    // clay wall in section
  b.fill([[x - 96, BY - 418], [x + 96, BY - 418], [x + 84, BY - 396], [x - 84, BY - 396]], { col: '#8a552c', L: 14 }); b.poly([[x - 96, BY - 418], [x + 96, BY - 418], [x + 84, BY - 396], [x - 84, BY - 396], [x - 96, BY - 418]], { w: 5 });
  b.curve([[x - 176, BY - 240], [x - 184, BY - 170], [x - 168, BY - 100]], { w: 2.4, prof: 'flat', col: 'gray' }); });
// the lock on the right pot: wooden lid with a slot, an iron strap down each side and a padlock
mid.ink(B2 - 0.5, B2 + 0.4, b => { const y = BY - 418;
  b.fill([[RX - 112, y - 30], [RX + 112, y - 30], [RX + 112, y], [RX - 112, y]], { col: '#6b4a2e', L: 20 }); b.rect(RX - 112, y - 30, 224, 30, { w: 6 }); b.box(RX - 34, y - 20, 68, 9, { L: 6 });
  b.curve([[RX - 108, y - 4], [RX - 150, y + 60], [RX - 188, y + 130]], { w: 9, prof: 'flat' }); b.curve([[RX + 108, y - 4], [RX + 150, y + 60], [RX + 188, y + 130]], { w: 9, prof: 'flat' });
  b.box(RX - 20, y - 6, 40, 40, { col: '#3b3b3b', L: 8 }); NBX.padlock(b, RX, y + 92, 0.56); }, { ghost: 0 });
const lvlR = t => 0.06 + 0.76 * NBX.eio(cl((t - B2) / (D - B2 - 0.8))), lvlL = t => 0.06 + 0.3 * cl((t - B2) / (D - B2)) + 0.07 * Math.sin((t - B2) * 2.4) * cl((t - B2) / 1);
const GOAL = 0.7, yOf = f => BY - 14 - f * 350;
function heap(g, x, f, t) { g.save(); g.beginPath(); pot(x).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip();
  const top = yOf(f); g.lineWidth = 3; g.strokeStyle = NB.style.ink;
  for (let r = 0; r < 22; r++) { const y = BY - 16 - r * 17; if (y < top) break; for (let k = -3; k <= 3; k++) { const cx = x + k * 50 + (r % 2 ? 25 : 0) + Math.sin(r * 7.3 + k * 3.1) * 6; g.fillStyle = (r + k) % 4 ? '#d9a23a' : '#e6b755'; g.beginPath(); g.ellipse(cx, y, 27, 9, 0, 0, 6.2832); g.fill(); g.stroke(); } }
  g.restore(); }
mid.live((g, t) => {
  heap(g, LX, lvlL(t), t); heap(g, RX, lvlR(t), t);
  for (let i = 0; i < 26; i++) { const v = (t - B2 - 0.1 - i * 0.24) / 0.5; if (v <= 0 || v >= 1) continue; for (const x of [LX, RX]) NBX.coin(g, x + 10 * Math.sin(i * 3), NB.ease ? 770 + (BY - 440 - 770) * v * v + (x === LX ? 40 * v : 0) : 800, 22, t * 10 + i, { a: Math.min(1, v * 6) }); }   // both get the same coins
  for (let i = 0; i < 9; i++) { const v = (t - B2 - 0.9 - i * 0.62) / 0.8; if (v <= 0 || v >= 1) continue; const s = i % 2 ? 1 : -1; NBX.coin(g, LX + s * (40 + 190 * v), BY - 420 - 150 * Math.sin(Math.PI * v) + 150 * v * v, 22, t * 11 + i, { a: 1 - v * v }); }   // ...but the open pot keeps giving them back
  const ga = cl((t - B2 - 0.5) / 0.4); if (ga > 0) { g.save(); g.globalAlpha = ga; g.strokeStyle = NB.style.accent; g.lineWidth = 5; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(RX - 150, yOf(GOAL)); g.lineTo(RX + 150, yOf(GOAL)); g.stroke(); g.restore(); }
  NBX.tag(g, 'ലക്ഷ്യം', 540, 905, cl((t - B2 - 0.7) / 0.3), { size: 46, to: [RX - 156, yOf(GOAL)], lineCol: 'accent' });
  NBX.ring(g, RX, yOf(lvlR(D)) + 130, 196, 176, cl((t - B3 - 1.5) / 0.5), { w: 9 });
});
// "one year": a tear-off calendar between the pots counts twelve pages
mid.ink(B3 - 0.3, B3 + 0.2, b => { b.push(540, 1140, 0.5); b.box(-130, -150, 260, 300, { col: '#fbf7ee', L: 40 }); b.box(-130, -150, 260, 78, { col: 'accent', L: 30 }); b.rect(-130, -150, 260, 300, { w: 8 }); for (const rx of [-70, 70]) b.arc(rx, -150, 13, 2.8, 6.6, { w: 6 }, 24); b.line(-120, 128, 120, 128, { w: 2.5, prof: 'flat', col: 'gray' }); b.line(-112, 138, 112, 138, { w: 2.5, prof: 'flat', col: 'gray' }); b.pop(); }, { ghost: 0, pen: false });
mid.live((g, t) => { NBX.roll(g, '12', 540, 1200, cl((t - B3) / 1.3), { size: 88, font: 'Baloo, Inter' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഫിലിപ്പീൻസിൽ ഒരു പഠനം', 470, 680, cl((t - B1) / 0.3), { size: 46 });
  NBX.stamp(g, 'കൂടുതൽ', 790, 760, t, B3 + 1.9, { size: 60, rot: -0.06 });
  NBX.ticks(g, 3, 6, t);
}); };

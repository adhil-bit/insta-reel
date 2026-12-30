// The savings jar: coins go in with a promise; a biriyani plate, an offer parcel and a wedding card each take their share; the jar ends empty.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 312 });
const B1 = D * 0.508, B2 = D * 0.773, GAP = (B2 - B1) / 3;
S.cam([[0, 500, 1040, 1.05], [B1, 560, 1040, 1.0], [D, 545, 1040, 1.03]]);
const far = S.layer(0.5), mid = S.layer(1);
const ell = (cx, cy, rx, ry, n = 24) => { const p = []; for (let i = 0; i < n; i++) p.push([cx + Math.cos(i / n * 6.2832) * rx, cy + Math.sin(i / n * 6.2832) * ry]); return p; };
far.wash({ e: [300, 1070, 230, 300] }, NB.GOLD, 0.24, { t0: 0, dur: 0.8 }); far.wash({ e: [800, 1040, 220, 360] }, '#8fa07a', 0.2, { t0: B1 - 0.2, dur: 1 });
mid.ink(-0.5, 0.2, b => { b.curve([[-200, 1332], [300, 1326], [700, 1330], [1280, 1324]], { w: 6 }); b.hatch(120, 1340, 380, 24, 9, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
// glass jar (drawn first; coins are live inside it)
const JX = 300, JB = 1320, JW = 150, JT = 870;
mid.ink(-0.9, 0.5, b => { b.curve([[JX - JW + 30, JT - 60], [JX - JW + 26, JT - 20], [JX - JW, JT + 40], [JX - JW, JB - 40], [JX - JW + 30, JB], [JX + JW - 30, JB], [JX + JW, JB - 40], [JX + JW, JT + 40], [JX + JW - 26, JT - 20], [JX + JW - 30, JT - 60]], { w: 7 });
  b.arc(JX, JT - 60, JW - 30, 0, 6.28, { w: 5 }, 20); b.arc(JX, JT - 34, JW - 26, 0.1, 3.04, { w: 4, prof: 'flat' }, 20); b.curve([[JX - JW + 26, JT + 70], [JX - JW + 20, JT + 200], [JX - JW + 26, JT + 330]], { w: 4, col: 'paper' }); b.curve([[JX + JW - 34, JT + 90], [JX + JW - 26, JT + 180]], { w: 3, prof: 'flat', col: 'gray' }); });
mid.ink(-0.3, 0.6, b => { b.push(540, 1324, 1, 0); b.fill([[-52, -30], [52, -30], [46, 0], [-46, 0]], { col: '#c9a877', L: 14 }); b.poly([[-52, -30], [52, -30], [46, 0], [-46, 0], [-52, -30]], { w: 5 }); b.hatch(-40, -26, 70, 16, 5, { dx: 8, dy: 2, col: 'gray' }); b.pop(); }, { pen: false });
const want = [];                                        // 12 coins in rows of 3: [x, y]
for (let i = 0; i < 12; i++) want.push([JX - 84 + (i % 3) * 84 + ((i / 3 | 0) % 2 ? 22 : -8), JB - 26 - (i / 3 | 0) * 44]);
const items = [[760, 870], [830, 1110], [740, 1330]];   // plate, parcel, card: where the money goes
mid.ink(B1, B1 + 0.5, b => { b.push(790, 850, 1);       // biriyani plate
  b.fill(ell(0, 0, 150, 40), { col: '#fbf7ee', L: 30 }); b.arc(0, 0, 150, 0, 6.28, { w: 6 }, 40); b.arc(0, 4, 104, 0, 6.28, { w: 3, prof: 'flat', col: 'gray' }, 26);
  const heap = [[-96, 0], [-70, -50], [-20, -84], [34, -80], [78, -44], [98, 0], [50, 16], [-50, 16]]; b.fill(heap, { col: '#e0b04a', smooth: true, L: 30 }); b.curve([[-96, 0], [-70, -50], [-20, -84], [34, -80], [78, -44], [98, 0]], { w: 5 });
  for (let i = 0; i < 16; i++) { const x = -70 + b.R() * 140, y = -62 + b.R() * 60; b.line(x, y, x + 9, y + 3, { w: 2.6, prof: 'flat' }); }
  b.fill([[10, -92], [40, -112], [66, -100], [54, -72], [22, -66]], { col: '#8a4a2a', smooth: true, L: 12 }); b.curve([[60, -104], [86, -128], [98, -134]], { w: 6 }); b.disc(-36, -52, 9, { col: 'accent', L: 5 }); b.disc(-58, -22, 7, { col: '#6c8f4e', L: 5 });
  b.pop(); }, { ghost: 0 });
mid.ink(B1 + GAP, B1 + GAP + 0.5, b => { b.push(805, 1130, 1);   // offer parcel with a hanging price tag
  b.fill([[-110, -120], [110, -120], [110, 0], [-110, 0]], { col: '#c9a877', L: 40 }); b.fill([[-110, -120], [-76, -156], [144, -156], [110, -120]], { col: '#dcc096', L: 20 }); b.fill([[110, -120], [144, -156], [144, -36], [110, 0]], { col: '#a98a5c', L: 20 });
  b.poly([[-110, -120], [110, -120], [110, 0], [-110, 0], [-110, -120]], { w: 6 }); b.poly([[-110, -120], [-76, -156], [144, -156], [110, -120]], { w: 5 }); b.poly([[144, -156], [144, -36], [110, 0]], { w: 5 });
  b.box(-16, -120, 32, 120, { col: '#f3ead6', L: 10 }); b.fill([[-16, -120], [18, -156], [50, -156], [16, -120]], { col: '#f3ead6', L: 8 }); b.line(-16, -120, -16, 0, { w: 2.5, prof: 'flat' }); b.line(16, -120, 16, 0, { w: 2.5, prof: 'flat' });
  b.curve([[-110, -120], [-150, -96], [-164, -60]], { w: 3 }); const tg = [[-196, -62], [-150, -74], [-132, -30], [-178, -16]]; b.fill(tg, { col: 'accent', L: 10 }); b.poly([...tg, tg[0]], { w: 4 }); b.text('%', -164, -32, { size: 34, font: 'Inter', weight: '800', col: 'paper', L: 6 });
  b.pop(); }, { ghost: 0 });
mid.ink(B1 + 2 * GAP, B1 + 2 * GAP + 0.5, b => { b.push(770, 1318, 1, -0.06);   // wedding invitation: card half out of its envelope
  b.fill([[-120, -90], [120, -90], [120, 0], [-120, 0]], { col: '#efe6d2', L: 30 }); b.fill([[-86, -170], [86, -170], [86, -40], [-86, -40]], { col: '#fbf7ee', L: 20 }); b.poly([[-86, -90], [-86, -170], [86, -170], [86, -90]], { w: 5 });
  b.rect(-66, -152, 132, 60, { w: 2.5, prof: 'flat', col: 'accent' }); b.curve([[-40, -124], [-14, -140], [0, -120], [14, -140], [40, -124]], { w: 3.5, col: 'accent' }); b.scribble(-40, -104, 80, { col: 'gray' });
  b.fill([[-120, -90], [0, -30], [120, -90], [120, 0], [-120, 0]], { col: '#e6dcc4', L: 20 }); b.poly([[-120, -90], [120, -90], [120, 0], [-120, 0], [-120, -90]], { w: 6 }); b.poly([[-120, -90], [0, -30], [120, -90]], { w: 4 });
  b.pop(); }, { ghost: 0 });
mid.live((g, t) => {
  const targets = [[790, 820], [805, 1040], [770, 1210]];
  for (let i = 0; i < 12; i++) { const [wx, wy] = want[i], tin = 0.15 + i * (B1 - 0.9) / 12, uin = cl((t - tin) / 0.45); if (uin <= 0) continue;
    const k = 2 - (i / 4 | 0), tout = B1 + k * GAP + 0.35 + (i % 4) * 0.1, uo = cl((t - tout) / 0.55);   // top rows leave first
    if (uo >= 1) continue;
    if (uo > 0) { const [tx, ty] = targets[k], e = NBX.eio(uo), x = NBX.mix(wx, tx, e), y = NBX.mix(wy, ty, e) - 190 * Math.sin(Math.PI * e); NBX.coin(g, x, y, 26, t * 9 + i, { a: Math.min(1, (1 - uo) * 5) }); }
    else { const y = uin < 1 ? NBX.mix(JT - 150, wy, uin * uin) : wy; NBX.coin(g, wx, y, 26, uin < 1 ? t * 9 + i : 0.5 + (i % 3) * 0.25, { a: Math.min(1, uin * 5) }); } }
  NBX.steam(g, 800, 760, 1, t, { a: cl((t - B1 - 0.4) / 0.4) * 0.9, h: 110 });
  NBX.tag(g, 'ബിരിയാണി', 640, 715, cl((t - B1 - 0.2) / 0.25), { size: 46 });
  NBX.tag(g, 'ഓഫർ', 600, 1000, cl((t - B1 - GAP - 0.2) / 0.25), { size: 46 });
  NBX.tag(g, 'കല്യാണം', 560, 1190, cl((t - B1 - 2 * GAP - 0.2) / 0.25), { size: 46 });
  NBX.tag(g, 'മാറ്റിവെക്കും', 285, 745, cl((t - D * 0.2) / 0.3), { size: 48 }); const sk = NBX.eio(cl((t - B2 - 0.1) / 0.35)); if (sk > 0) { g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(130, 752); g.lineTo(130 + 310 * sk, 752 - 14 * sk); g.stroke(); g.restore(); }
  const z = cl((t - B2 - 0.25) / 0.5); if (z > 0) { g.save(); g.globalAlpha = z * 0.5; g.strokeStyle = 'rgba(40,36,32,0.6)'; g.lineWidth = 3; g.setLineDash([6, 12]); g.beginPath(); g.moveTo(JX - 110, JB - 26); g.lineTo(JX + 110, JB - 26); g.stroke(); g.restore(); }
  NBX.roll(g, '0', JX, 1215, cl((t - B2 - 0.1) / 0.7), { size: 250, col: 'accent', font: 'Baloo, Inter' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.ticks(g, 1, 6, t);
}); };

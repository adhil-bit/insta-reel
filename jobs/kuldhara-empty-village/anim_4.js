// What historians say: a well in cut-away whose water sinks to nothing, and a tax ledger where the coin stacks keep growing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 115 });
S.cam([[0, 480, 1060, 1.03], [D, 590, 1060, 1.05]]);
const far = S.layer(0.5), mid = S.layer(1);
far.ridge(960, 70, 'rgba(190,150,90,0.4)', { seed: 7, freq: 260 });
far.ink(0.2, 1.2, b => NBX.mudCity(b, 540, 990, 0.42, { wall: '#e3c58f' }), { pen: false });
mid.wash({ r: [-300, 1010, 760, 600] }, NB.BROWN, 0.36, { t0: 0.1, dur: 1, blur: 20 });
mid.ink(-0.4, 1.0, b => { b.line(-200, 1004, 190, 1004, { w: 7 }); b.line(370, 1004, 520, 1004, { w: 7 }); b.poly([[190, 1004], [190, 1420], [370, 1420], [370, 1004]], { w: 7 }); b.box(194, 1008, 172, 408, { col: '#efe7d4', L: 60 });
  b.line(170, 1004, 170, 900, { w: 7, prof: 'flat' }); b.line(390, 1004, 390, 900, { w: 7, prof: 'flat' }); b.line(156, 900, 404, 900, { w: 9, prof: 'flat' }); b.hatch(-140, 1050, 300, 350, 12, { dx: 14, dy: 5, col: 'gray' }); });
mid.live((g, t) => { const d = NBX.eio(cl((t - 0.8) / (D * 0.5))), L = 1090 + 310 * d; g.fillStyle = 'rgba(61,107,140,0.85)'; g.beginPath(); g.moveTo(194, L); for (let i = 0; i <= 8; i++) g.lineTo(194 + 172 * i / 8, L + Math.sin(i * 1.4 + t * 2.4) * 3); g.lineTo(366, 1416); g.lineTo(194, 1416); g.closePath(); if (d < 0.99) g.fill();
  g.strokeStyle = '#2b2420'; g.lineWidth = 3; g.beginPath(); g.moveTo(280, 900); g.lineTo(280, Math.min(L - 30, 1370)); g.stroke(); g.fillStyle = '#7a5a38'; g.fillRect(264, Math.min(L - 30, 1370), 32, 30); g.strokeRect(264, Math.min(L - 30, 1370), 32, 30);
  const ck = cl((t - 0.8 - D * 0.5) / 0.5); if (ck > 0) { g.strokeStyle = `rgba(43,36,32,${ck})`; g.lineWidth = 3.5; g.beginPath(); g.moveTo(210, 1414); g.lineTo(240, 1396); g.lineTo(262, 1412); g.lineTo(300, 1392); g.lineTo(330, 1410); g.lineTo(360, 1398); g.stroke(); }
  NBX.tag(g, 'വെള്ളം ↓', 280, 800, cl((t - 0.9) / 0.3), { size: 50 }); });
const T2 = D * 0.4;
mid.ink(T2, T2 + 0.9, b => { b.push(760, 1180, 1, -0.05); b.box(-190, -130, 380, 260, { col: '#f6efdc', L: 50 }); b.rect(-190, -130, 380, 260, { w: 7 }); b.line(0, -130, 0, 130, { w: 4 }); for (let i = 0; i < 5; i++) { b.scribble(-170, -90 + i * 44, 140, { h: 4 }); b.scribble(24, -90 + i * 44, 90, { h: 4 }); } b.pop(); }, { pivot: [760, 1180], bob: 4, hz: 0.35, ghost: 0.08 });
for (let i = 0; i < 4; i++) mid.ink(T2 + 0.9 + i * 0.45, T2 + 1.3 + i * 0.45, b => NBX.coins(b, 640 + i * 84, 1410, 0.6, { n: 2 + i * 2, sym: '' }), { ghost: 0, pen: false });
mid.live((g, t) => { NBX.arrow(g, [[610, 1260], [760, 1100], [930, 1020]], cl((t - T2 - 1.6) / 0.8), { w: 10 }); NBX.tag(g, 'നികുതി ↑', 780, 800, cl((t - T2 - 0.4) / 0.3), { size: 50, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.kicker(g, 'ചരിത്രകാരന്മാർ', 540, 670, cl((t - 0.3) / 0.4), { size: 36 }); NBX.ticks(g, 4, 6, t); }); };

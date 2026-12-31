// Wide: an old country bus rolls along (luggage on the roof, open barred windows, no one drawn). Notes rise from it; above, in a lilac haze, the brush draws the old house of memory.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.25, T2 = D * 0.647, GYY = 1356, BX = 520, K = 0.88, SAGE = '#8fa27c', OCH = '#c9963f', TER = '#a0492c';
const S = NBX.scene({ seed: 512, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 520, 1110, 1.06], [T1, 535, 1080, 1.02], [T2, 540, 1040, 1.0], [D, 540, 1010, 1.04]]);
const sky = S.layer(0.2), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [520, 800, 360, 170] }, '#8a84a8', 0.34, { t0: T2 - 0.3, dur: 1.2, blur: 34, m: { drift: 14, hz: 0.15 } });
sky.ink(T2, T2 + 1.5, b => { NBX.house(b, 470, 905, 0.6); NBX.palm(b, 250, 905, 0.5, { lean: -30, flip: true }); b.curve([[250, 908], [480, 902], [800, 908]], { w: 3, col: 'gray' }); }, { ghost: 0, pivot: [520, 905], fn: t => ({ a: 0.62 }) });
far.ridge(1190, 70, 'rgba(70,100,80,0.26)', { seed: 9, t0: -1, dur: 0.5, freq: 250 });
far.ink(-2, -1, b => { for (let i = 0; i < 9; i++) NBX.palm(b, 60 + i * 340 + (i % 2) * 60, 1250, 0.42 + (i % 3) * 0.06, { lean: i % 2 ? 30 : -24, flip: i % 2 === 0 }); }, { pen: false, pivot: [540, 1250], t1: 0, fn: t => ({ dx: -t * 70 }) });
mid.wash({ r: [-300, GYY + 4, 1700, 120] }, '#6b635a', 0.24, { t0: -1, dur: 0.5, blur: 12 });
mid.ink(-0.8, -0.2, b => { b.curve([[-200, GYY + 2], [300, GYY - 2], [800, GYY + 2], [1300, GYY]], { w: 7 }); }, { pen: false });
const BM = { pivot: [BX, GYY], t1: 0, pen: false, bob: 4, hz: 2.3 };
mid.ink(-2.6, -1.6, b => { b.push(BX, GYY, K);
  const body = [[-372, -62], [-372, -300], [-350, -332], [326, -332], [360, -300], [374, -190], [374, -62]]; b.fill(body, { col: SAGE, L: 80 }); b.fill([[-372, -160], [374, -160], [374, -62], [-372, -62]], { col: '#e6d7b4', L: 60 }); b.box(-372, -168, 746, 12, { col: TER, L: 40 });
  b.fill([[-372, -300], [-350, -332], [326, -332], [360, -300]], { col: '#6f8261', a: .8, L: 40 }); b.poly([...body, body[0]], { w: 8 });
  for (let i = 0; i < 5; i++) { const x = -340 + i * 100; b.box(x, -292, 84, 104, { col: '#3b3632', L: 20 }); b.fill([[x, -292], [x + 84, -292], [x + 84, -250], [x, -230]], { col: '#57514b', L: 10 }); b.rect(x, -292, 84, 104, { w: 5 }); b.line(x, -232, x + 84, -232, { w: 3.5, col: '#e6d7b4', prof: 'flat' }); b.line(x, -210, x + 84, -210, { w: 3.5, col: '#e6d7b4', prof: 'flat' }); }
  b.box(166, -296, 70, 232, { col: '#2c2622', L: 20 }); b.rect(166, -296, 70, 232, { w: 5 }); b.line(176, -100, 226, -100, { w: 3, col: '#8d857c', prof: 'flat' }); b.line(176, -80, 226, -80, { w: 3, col: '#8d857c', prof: 'flat' });
  b.fill([[254, -296], [330, -296], [354, -200], [254, -200]], { col: '#cfdfe6', L: 14 }); b.poly([[254, -296], [330, -296], [354, -200], [254, -200], [254, -296]], { w: 5 }); b.line(268, -286, 300, -214, { w: 2.4, col: 'paper', prof: 'flat' });
  b.disc(362, -116, 15, { col: OCH, L: 6 }); b.circle(362, -116, 15, { w: 4 }); b.box(340, -76, 50, 18, { L: 8 }); b.box(-388, -80, 22, 18, { L: 8 });
  for (const x of [-220, 230]) b.fill([[x - 70, -62], [x - 62, -104], [x - 30, -128], [x + 30, -128], [x + 62, -104], [x + 70, -62]], { col: '#2c2622', L: 14 });
  // roof rack and luggage
  b.line(-320, -356, 250, -356, { w: 5 }); for (let x = -320; x <= 250; x += 95) b.line(x, -356, x, -334, { w: 4 });
  b.box(-290, -404, 100, 48, { col: TER, L: 14 }); b.rect(-290, -404, 100, 48, { w: 5 }); b.line(-240, -404, -240, -356, { w: 3, prof: 'flat' });
  const sk = [[-160, -356], [-170, -396], [-140, -420], [-90, -416], [-70, -386], [-78, -356]]; b.fill(sk, { col: '#d8c49a', smooth: true, L: 14 }); b.loop(sk, { w: 5 }); b.box(-40, -392, 130, 36, { col: OCH, L: 14 }); b.rect(-40, -392, 130, 36, { w: 5 }); b.box(-20, -424, 80, 32, { col: '#5f7286', L: 10 }); b.rect(-20, -424, 80, 32, { w: 5 });
  b.curve([[-300, -356], [-200, -430], [-60, -436], [80, -428], [200, -356]], { w: 2.6, prof: 'flat' }); b.line(-372, -330, -396, -330, { w: 4 }); b.line(-394, -330, -394, -90, { w: 4 }); for (const y of [-280, -220, -160]) b.line(-394, y, -372, y, { w: 3 });
  b.pop(); }, BM);
mid.live((g, t) => { for (const x of [-220, 230]) { g.save(); g.translate(BX + x * K, GYY - 56 * K); g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(0, 0, 56 * K, 0, 6.283); g.fill(); g.fillStyle = '#b9b0a2'; g.beginPath(); g.arc(0, 0, 26 * K, 0, 6.283); g.fill(); g.rotate(t * 7); g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; for (let k = 0; k < 5; k++) { g.rotate(6.283 / 5); g.beginPath(); g.moveTo(0, 0); g.lineTo(24 * K, 0); g.stroke(); } g.restore(); } }, { pivot: [BX, GYY], t1: 0, bob: 1.5, hz: 2.3 });
mid.live((g, t) => {
  g.strokeStyle = 'rgba(243,234,214,0.8)'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const x = 1300 - ((t * 420 + i * 200) % 1600); g.beginPath(); g.moveTo(x, GYY + 44); g.lineTo(x + 90, GYY + 44); g.stroke(); }
  g.fillStyle = 'rgba(120,104,90,0.25)'; for (let i = 0; i < 5; i++) { const u = (t * 1.3 + i / 5) % 1; g.beginPath(); g.ellipse(BX - 350 - u * 170, GYY - 14 - u * 30, 16 + u * 34, 10 + u * 16, 0, 0, 6.283); g.fill(); }
  g.strokeStyle = 'rgba(40,36,32,0.35)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { const x = 1200 - ((t * 500 + i * 330) % 1500), y = 1020 + i * 50; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 70, y); g.stroke(); }
  const na = cl((t - T1) / 0.4); NBX.musicNotes(g, BX + 250 * K, GYY - 300 * K, t, { a: na, n: 6, s: 0.72, dir: -1, reach: 260, rise: 300, speed: 0.3, col: 'accent' });
  NBX.soundWaves(g, BX + 250 * K, GYY - 300 * K, t, { a: na * 0.8, r: 90, ang: -1.9 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'പഴയ വീട്', 780, 730, cl((t - T2 - 1.0) / 0.3), { size: 50, lineCol: 'accent' });
  NBX.ticks(g, 1, 6, t);
}); };

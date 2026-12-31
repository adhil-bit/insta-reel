// HOOK · An old round-shouldered fridge stands in a village kitchen and glows like treasure (complete at frame 1). Its door swings open, a red stamp lands, then the things "we all have now" get ticked off... and a red question mark is left.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.367, B2 = D * 0.558, B3 = D * 0.653, B4 = D * 0.891, GY = 1385, FX = 370, SAGE = '#a9bfae', SAGE2 = '#8ea694';
const rr = (x, y, w, h, r, n = 5) => { const p = []; for (const [cx, cy, a0] of [[x + w - r, y + r, -PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, PI / 2], [x + r, y + r, PI]]) for (let i = 0; i <= n; i++) { const a = a0 + PI / 2 * i / n; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; };
const S = NBX.scene({ seed: 521 });
S.cam([[0, 520, 1050, 1.0], [B1, 500, 1060, 1.05], [B2 + 0.3, 520, 1050, 1.02, 'out'], [B3 + 0.8, 560, 1045, 1.0], [D, 570, 1040, 1.03]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [FX, 1090, 330, 390] }, NB.GOLD, 0.34, { t0: -1, dur: 0.6, blur: 34, m: { breathe: 0.04, hz: 0.5 } });
far.wash({ e: [800, 930, 150, 150] }, '#7d8f62', 0.3, { t0: -1, dur: 0.6 });
// the kitchen wall: a barred window with a palm frond outside, a hanging ladle rack
far.ink(-1.6, 0.3, b => {
  b.box(690, 800, 230, 250, { col: '#e9efe0', L: 30 }); b.rect(690, 800, 230, 250, { w: 7 }); b.rect(676, 786, 258, 278, { w: 3, prof: 'flat', col: 'gray' });
  for (let i = 1; i < 5; i++) b.line(690 + i * 46, 804, 690 + i * 46, 1046, { w: 6, prof: 'flat', col: '#6b4a2e' });
  for (let k = 0; k < 6; k++) b.curve([[930, 880], [860 - k * 14, 850 + k * 22], [760 - k * 8, 860 + k * 34]], { w: 3, prof: 'tip', col: '#5d7a4c', amp: 0.6 });
  b.line(660, 1066, 950, 1066, { w: 6 });
}, { pen: false });
mid.wash({ r: [-300, GY + 6, 1700, 90] }, '#b98a5a', 0.3, { t0: -1, dur: 0.5, blur: 14 });
mid.ink(-0.6, 0.9, b => { b.curve([[-260, GY + 4], [300, GY], [760, GY + 5], [1340, GY]], { w: 7 }); for (let i = 0; i < 9; i++) b.line(-100 + i * 150, GY + 10, -160 + i * 170, GY + 90, { w: 2.4, col: 'pale', prof: 'flat' }); b.line(-260, GY + 46, 1340, GY + 46, { w: 2.4, col: 'pale', prof: 'flat' }); });
// the fridge body with its inside (shelves, bottles, a small freezer box); the door is drawn live on top so it can swing
mid.ink(-2.4, 0.1, b => { b.push(FX, GY);
  const body = rr(-158, -580, 316, 560, 64); b.fill(body, { col: SAGE2, L: 90 }); b.fill(rr(-132, -548, 264, 496, 44), { col: '#f6f1e2', L: 60 });
  b.box(-116, -530, 232, 96, { col: '#dfe7e4', L: 20 }); b.rect(-116, -530, 232, 96, { w: 4 }); b.line(-116, -482, 116, -482, { w: 2.4, prof: 'flat', col: 'gray' });
  for (const y of [-340, -230, -120]) b.line(-126, y, 126, y, { w: 4, prof: 'flat' });
  for (const [x, y, h, col] of [[-90, -340, 74, '#7d9a84'], [-52, -340, 58, '#c9a25a'], [40, -340, 66, '#b5633a'], [-70, -230, 62, '#c9a25a'], [72, -230, 78, '#7d9a84']]) { b.box(x - 13, y - h + 16, 26, h - 16, { col, L: 8 }); b.box(x - 6, y - h, 12, 18, { col, L: 4 }); b.poly([[x - 13, y], [x - 13, y - h + 18], [x - 6, y - h + 12], [x - 6, y - h], [x + 6, y - h], [x + 6, y - h + 12], [x + 13, y - h + 18], [x + 13, y]], { w: 3, prof: 'flat' }); }
  for (const x of [0, 26, 52]) { b.disc(x, -246, 13, { col: '#fbf7ee', L: 4 }, 16); b.arc(x, -246, 13, 0, 6.3, { w: 2.6, prof: 'flat' }, 16); }
  b.box(-112, -112, 224, 62, { col: '#cfe0c8', a: 0.8, L: 14 }); b.rect(-112, -112, 224, 62, { w: 3, prof: 'flat' }); for (const x of [-70, -20, 40, 84]) b.disc(x, -84, 20, { col: x % 3 ? '#b5633a' : '#7d9a84', a: 0.8, L: 6 }, 16);
  b.loop(body, { w: 9 });
  b.line(-120, -20, -120, 0, { w: 9, prof: 'flat' }); b.line(120, -20, 120, 0, { w: 9, prof: 'flat' }); b.line(-150, 2, 150, 2, { w: 3, col: 'gray', prof: 'flat' });
  // on top: the lace cloth and a steel tumbler with flowers, as every such fridge had
  const cloth = [[-150, -584], [150, -584], [150, -566], [110, -540], [70, -566], [30, -540], [-10, -566], [-50, -540], [-90, -566], [-130, -540], [-150, -566]]; b.fill(cloth, { col: '#fbf7ee', L: 20 }); b.poly([...cloth, cloth[0]], { w: 3.5 });
  b.fill([[40, -584], [46, -650], [94, -650], [100, -584]], { col: '#c9ccd0', L: 10 }); b.poly([[40, -584], [46, -650], [94, -650], [100, -584]], { w: 4.5 });
  for (const [dx, dy, col] of [[-24, -70, '#b5633a'], [4, -96, '#c9a25a'], [34, -66, '#b5633a']]) { b.curve([[70, -650], [70 + dx * 0.5, -650 + dy * 0.5], [70 + dx, -650 + dy]], { w: 3, col: '#5d7a4c', prof: 'flat' }); b.disc(70 + dx, -650 + dy, 15, { col, L: 6 }); b.arc(70 + dx, -650 + dy, 15, 0, 6.3, { w: 2.6, prof: 'flat' }); }
  b.pop(); }, { pen: false });
// a low stool with a steel pot: the brush is still on it at frame 1
mid.ink(-0.3, 1.1, b => { b.push(120, GY); b.box(-64, -96, 128, 16, { col: '#8a6a3a', L: 10 }); b.rect(-64, -96, 128, 16, { w: 5 }); b.line(-50, -80, -62, 0, { w: 7 }); b.line(50, -80, 62, 0, { w: 7 }); b.line(-54, -40, 54, -40, { w: 3.5, prof: 'flat' });
  const pot = [[-44, -98], [-56, -150], [-40, -176], [40, -176], [56, -150], [44, -98]]; b.fill(pot, { col: '#c9ccd0', L: 14 }); b.poly([...pot, pot[0]], { w: 5 }); b.line(-46, -182, 46, -182, { w: 7 }); b.arc(-14, -140, 20, 3.4, 5, { w: 2.4, col: 'gray', prof: 'flat' }); b.pop(); });
const open = t => { const u = cl((t - B1) / 0.7); return NBX.eio(u) * 0.74 + (u >= 1 ? 0.02 * Math.sin((t - B1) * 2) : 0); };
mid.live((g, t) => {
  const o = open(t);
  // treasure rays behind the fridge
  g.save(); g.translate(FX, GY - 300); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + t * 0.1, l0 = 360 + 16 * Math.sin(t * 2 + i), l1 = l0 + 46 + 24 * Math.sin(t * 3 + i * 2); g.strokeStyle = `rgba(201,162,90,${0.5 + 0.3 * Math.sin(t * 2.4 + i)})`; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(Math.cos(a) * l0 * 0.72, Math.sin(a) * l0); g.lineTo(Math.cos(a) * l1 * 0.72, Math.sin(a) * l1); g.stroke(); } g.restore();
  if (o > 0.02) { const gl = g.createRadialGradient(FX + 40, GY - 300, 10, FX + 40, GY - 300, 300); gl.addColorStop(0, `rgba(255,240,190,${0.75 * o})`); gl.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = gl; g.fillRect(FX - 300, GY - 640, 700, 700);
    g.fillStyle = `rgba(255,236,170,${0.4 * o})`; g.beginPath(); g.moveTo(FX - 60, GY - 16); g.lineTo(FX + 150, GY - 16); g.lineTo(FX + 330, GY + 84); g.lineTo(FX - 10, GY + 84); g.fill(); }
  // the door, hinged on the left: it narrows as it swings towards us
  const k = 1 - o, w = 300 * k + 16; g.save(); g.translate(FX - 152, GY);
  const path = () => { const r = Math.min(58, w / 2); g.beginPath(); g.moveTo(0, -30); g.lineTo(0, -574 + 58); g.quadraticCurveTo(0, -574, Math.min(58, w * 0.5), -574); g.lineTo(w - r, -574); g.quadraticCurveTo(w, -574, w, -574 + 58); g.lineTo(w, -30); g.closePath(); };
  if (o > 0.02) { g.fillStyle = 'rgba(40,30,20,0.2)'; g.beginPath(); g.ellipse(w * 0.5, 4, w * 0.6, 12, 0, 0, 6.3); g.fill(); }
  const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#93ac9a'); gr.addColorStop(0.5, SAGE); gr.addColorStop(1, o > 0.05 ? '#c3d3c5' : '#b4c8b8'); g.fillStyle = gr; path(); g.fill(); g.strokeStyle = '#2b2420'; g.lineWidth = 8; g.lineJoin = 'round'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.moveTo(w * 0.14, -540); g.lineTo(w * 0.26, -540); g.lineTo(w * 0.2, -80); g.lineTo(w * 0.1, -80); g.fill();
  g.fillStyle = '#d9dcdf'; g.strokeStyle = '#2b2420'; g.lineWidth = 4; const hx = w - 44 * k - 8; g.beginPath(); g.roundRect(hx, -380, 20 * (0.5 + 0.5 * k), 130, 8); g.fill(); g.stroke();
  g.fillStyle = '#c9a25a'; g.beginPath(); g.ellipse(w * 0.3, -500, 40 * k + 4, 15, 0, 0, 6.3); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(43,36,32,0.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(8, -120); g.lineTo(w - 8, -120); g.stroke(); g.restore();
  for (let i = 0; i < 6; i++) { const u = ((t * 0.3 + i / 6) % 1), s = 14 * Math.sin(PI * u), x = FX - 210 + ((i * 173) % 430), y = GY - 620 + ((i * 97) % 560); g.fillStyle = 'rgba(255,250,225,0.95)'; g.beginPath(); for (let q = 0; q < 8; q++) { const r = q % 2 ? s * 0.25 : s, a = q * PI / 4; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); }
  // "now we all have that": a car and a phone arrive, each ticked in red
  const items = [[B3, 800, GY - 2, b => NBX.car(b, 0, 0, 0.74, { col: '#5f7a8a' }), 900, GY - 150], [B3 + (B4 - B3) * 0.4, 640, GY - 4, b => { b.box(-34, -150, 68, 150, { col: '#2b2420', L: 20 }); b.box(-27, -136, 54, 112, { col: '#dfe7e4', L: 10 }); b.disc(0, -12, 6, { col: '#dfe7e4', L: 3 }); }, 690, GY - 176]];
  for (const [t0, x, y, fn, tx, ty] of items) { const u = cl((t - t0) / 0.35); if (u <= 0) continue; g.save(); g.translate(x, y - (1 - NBX.back(u)) * 60); g.globalAlpha = cl(u * 3); NBX.now(g, fn, 11); g.restore(); const p = cl((t - t0 - 0.3) / 0.25); if (p > 0) { g.strokeStyle = '#c2412d'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(tx - 24, ty); g.lineTo(tx - 24 + 18 * Math.min(1, p * 2), ty + 20 * Math.min(1, p * 2)); if (p > 0.5) g.lineTo(tx - 6 + 40 * (p - 0.5) * 2, ty + 20 - 52 * (p - 0.5) * 2); g.stroke(); } }
  NBX.ring(g, FX, GY - 300, 230, 350, cl((t - B1 + 0.5) / 0.5) * (t < B3 ? 1 : 0), { w: 8 });
});
mid.ink(B4, B4 + 0.5, b => NBX.qmark(b, 800, 1130, 0.5), { ghost: 0, pivot: [800, 1190], fn: t => ({ s: 1 + 0.06 * Math.sin(t * 5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'പണക്കാരൻ!', 735, 742, t, B2, { size: 50, rot: -0.07 });
  NBX.ticks(g, 0, 6, t);
}); };

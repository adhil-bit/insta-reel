// TWIST · Candlelight, two old writing desks, a cold gap. A sealed letter asks; a rare leather book crosses back; the cold wash turns warm and "rival" is struck out.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI, mix = NBX.mix;
const B1 = D * 0.111, B2 = D * 0.497, B3 = D * 0.765, INK = '#1b1b1b', RED = '#b5281f', OC = '#d6ad68', PAPER = '#f8f3e6', TY = 1210, LX = 290, RX = 790;
const S = NBX.scene({ seed: 884, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1030, 0.98], [B2, 540, 1030, 0.99], [B2 + 0.7, 540, 1034, 1.01, 'out'], [D, 540, 1036, 1.0]]); S.shake(B3 + 0.25, 8, 0.3);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1060, 620, 380] }, '#6b5a48', 0.3, { t0: 0, dur: 0.5, blur: 50 });
far.wash({ e: [540, 1010, 150, 330] }, '#4f6378', 0.34, { t0: 0, dur: 0.6, blur: 40, m: { fn: t => ({ a: 1 - cl((t - B3) / 0.8) }) } });
far.wash({ e: [540, 1010, 420, 300] }, '#e0a04a', 0.4, { t0: B3, dur: 0.9, blur: 50 });
function deskB(b, x, f) { b.push(x, TY, 1, 0, f);
  b.fill([[-150, 0], [150, 0], [150, 26], [-150, 26]], { col: '#7a5230', L: 30 }); b.poly([[-150, 0], [150, 0], [150, 26], [-150, 26], [-150, 0]], { w: 6 });
  b.fill([[-130, 0], [-130, -26], [60, -96], [60, 0]], { col: '#8e6238', L: 30 }); b.poly([[-130, 0], [-130, -26], [60, -96], [60, 0]], { w: 5.5 }); b.line(-120, -20, 50, -82, { w: 2.5, col: 'gray', prof: 'flat' });
  for (const lx of [-124, 124]) { b.curve([[lx, 26], [lx - 10, 70], [lx + 10, 120], [lx - 6, 170], [lx, 230]], { w: 11, prof: 'flat' }); b.disc(lx, 90, 13, { L: 6 }); }
  b.line(-124, 150, 124, 150, { w: 5 }); b.box(-150, 26, 300, 34, { col: '#6a4628', L: 20 }); b.rect(-150, 26, 300, 34, { w: 4.5 }); b.disc(0, 43, 7, { col: OC, L: 4 });
  // candle holder + candle
  b.fill([[84, 0], [140, 0], [128, -16], [96, -16]], { col: OC, L: 8 }); b.poly([[84, 0], [140, 0], [128, -16], [96, -16], [84, 0]], { w: 4 }); b.box(101, -140, 22, 124, { col: PAPER, L: 14 }); b.rect(101, -140, 22, 124, { w: 4 }); b.line(112, -140, 112, -154, { w: 3 }); b.curve([[101, -120], [96, -100], [100, -84]], { w: 3 });
  // inkwell and quill
  b.box(-4, -122, 40, 30, { L: 10 }); b.curve([[16, -120], [0, -200], [-40, -262]], { w: 4 }); b.fill([[0, -196], [-40, -262], [-56, -230], [-22, -180]], { col: PAPER, L: 10 }); b.poly([[0, -196], [-40, -262], [-56, -230], [-22, -180], [0, -196]], { w: 3 });
  b.pop(); }
mid.ink(-1.0, 0.5, b => { b.curve([[-200, TY + 232], [300, TY + 228], [800, TY + 234], [1280, TY + 230]], { w: 6 }); deskB(b, LX, 1); });
mid.ink(-0.6, 0.9, b => deskB(b, RX, -1));
function book(g, x, y, rot, s, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK;
  g.fillStyle = 'rgba(30,20,10,0.25)'; g.fillRect(-92, -48, 200, 130); g.fillStyle = '#efe4c8'; g.fillRect(-96, -58, 196, 124); g.lineWidth = 2; g.strokeStyle = 'rgba(27,27,27,0.4)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-90, 44 + i * 4.5); g.lineTo(98, 44 + i * 4.5); g.stroke(); }
  g.strokeStyle = INK; g.fillStyle = '#7b2f24'; g.beginPath(); g.roundRect(-104, -66, 200, 116, 6); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = '#5c2019'; g.fillRect(-104, -66, 34, 116); g.lineWidth = 4; g.strokeRect(-104, -66, 34, 116);
  g.strokeStyle = OC; g.lineWidth = 3.5; g.strokeRect(-56, -50, 138, 84); g.beginPath(); g.moveTo(13, -30); g.lineTo(33, -8); g.lineTo(13, 14); g.lineTo(-7, -8); g.closePath(); g.stroke(); for (const yy of [-44, -8, 28]) { g.beginPath(); g.moveTo(-100, yy); g.lineTo(-74, yy); g.stroke(); }
  g.fillStyle = OC; g.strokeStyle = INK; g.lineWidth = 3.5; g.fillRect(78, -20, 26, 24); g.strokeRect(78, -20, 26, 24); g.fillStyle = RED; g.beginPath(); g.moveTo(-20, 50); g.lineTo(-20, 92); g.lineTo(-10, 80); g.lineTo(0, 92); g.lineTo(0, 50); g.closePath(); g.fill(); g.stroke(); g.restore(); }
mid.live((g, t) => {
  const warm = cl((t - B3) / 0.6);
  NBX.flame(g, LX + 112, TY - 156, 1.25 + 0.3 * warm, t, { glow: 190 + 80 * warm }); NBX.flame(g, RX - 112, TY - 156, 1.25 + 0.3 * warm, t + 0.7, { glow: 190 + 80 * warm });
  // letter with wax seal: left -> right
  const lu = cl((t - B1 - 0.1) / (D * 0.2)); if (lu > 0) { const e = eio(lu), x = mix(LX + 20, RX - 40, e), y = mix(TY - 120, TY - 70, e) - 250 * Math.sin(PI * e), la = 1 - cl((t - B2 + 0.1) / 0.4);
    g.save(); g.strokeStyle = 'rgba(246,240,223,0.8)'; g.lineWidth = 4; g.setLineDash([4, 15]); g.lineCap = 'round'; g.globalAlpha = la; g.beginPath(); for (let k = 0; k <= 24; k++) { const f = e * k / 24; g.lineTo(mix(LX + 20, RX - 40, f), mix(TY - 120, TY - 70, f) - 250 * Math.sin(PI * f)); } g.stroke(); g.setLineDash([]);
    g.translate(x, y); g.rotate(0.3 * Math.sin(PI * e) - 0.1 + 0.05 * Math.sin(t * 6) * (lu < 1 ? 1 : 0)); g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 4.5; g.lineJoin = 'round'; g.fillRect(-62, -40, 124, 80); g.strokeRect(-62, -40, 124, 80); g.beginPath(); g.moveTo(-62, -40); g.lineTo(0, 8); g.lineTo(62, -40); g.stroke(); g.fillStyle = RED; g.beginPath(); g.arc(0, 8, 15, 0, 6.3); g.fill(); g.lineWidth = 3; g.stroke(); g.restore(); }
  // the rare book: right -> left
  const bu = cl((t - B2 - 0.1) / (D * 0.2)), be = eio(bu), bx = mix(RX - 30, LX - 20, be), by = mix(TY - 130, TY - 112, be) - 330 * Math.sin(PI * be) * (1 - 0.25 * be), ba = cl((t - B2 + 0.15) / 0.3);
  if (bu > 0 && bu < 1) NB.glow(g, bx, by, 240, 'rgba(240,180,80,0.8)', 0.5 * Math.sin(PI * bu));
  book(g, bx, by + (bu >= 1 ? 2 * Math.sin(t * 1.5) : 0), -0.32 * (bu <= 0 ? 0.2 : 1) + 0.5 * Math.sin(PI * be) * (be - 0.5), 0.85 + 0.6 * Math.sin(PI * be), ba);
  if (bu > 0 && bu < 1) for (let i = 0; i < 6; i++) { const f = be - 0.05 - i * 0.04; if (f < 0) continue; g.fillStyle = `rgba(214,173,104,${0.6 - i * 0.09})`; g.beginPath(); g.arc(mix(RX - 30, LX + 10, f) + 60, mix(TY - 130, TY - 150, f) - 330 * Math.sin(PI * f) * (1 - 0.25 * f) + 14 * Math.sin(i * 2 + t * 5), 7 - i, 0, 6.3); g.fill(); }
  // thread of friendship between the candles after B3
  if (warm > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); const n = Math.round(40 * eio(warm)); for (let k = 0; k <= n; k++) { const u = k / 40; g.lineTo(mix(LX + 150, RX - 150, u), TY - 14 + 34 * Math.sin(PI * u) + 4 * Math.sin(u * 12 + t * 2)); } g.stroke(); g.restore(); }
  NBX.tag(g, 'ഫ്രാങ്ക്ളിൻ', LX + 20, 856, cl((t - 0.4) / 0.3), { size: 46 });
  const rv = cl((t - B1) / 0.3); NBX.tag(g, 'എതിരാളി', RX - 20, 856, rv * (1 - 0.45 * warm), { size: 46 });
  if (warm > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(RX - 130, 868); g.lineTo(RX - 130 + 220 * eio(cl(warm * 2)), 848); g.stroke(); g.restore(); }
  NBX.stamp(g, 'കൂട്ടുകാർ!', 540, 716, t, B3 + 0.25, { size: 66, rot: -0.06 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };

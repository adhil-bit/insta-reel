// A closed office door with a brass nameplate. Greetings float up to it and die on the wood; a tea, a sweet box and a card pile up on the mat. Nothing comes back.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI;
const B1 = D * 0.165, B2 = D * 0.738, INK = '#1b1b1b', RED = '#b5281f', OC = '#d6ad68', SAGE = '#8fa07a', PAPER = '#f8f3e6', DX = 430, DY = 690, DW = 390, DH = 640, FY = DY + DH;
const S = NBX.scene({ seed: 882, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 535, 1030, 0.98], [D, 545, 1034, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ r: [-200, 640, 1500, 740] }, '#a8b4a0', 0.22, { t0: 0, dur: 0.5, blur: 30 }); far.wash({ e: [670, 1040, 300, 420] }, OC, 0.22, { t0: 0, dur: 0.6, blur: 40 });
mid.ink(-1.2, 0.5, b => {
  b.line(-200, FY, 1280, FY, { w: 6.5 }); b.line(-200, FY - 70, DX - 34, FY - 70, { w: 3, prof: 'flat' }); b.line(DX + DW + 34, FY - 70, 1280, FY - 70, { w: 3, prof: 'flat' });
  b.box(DX - 30, DY - 30, DW + 60, DH + 30, { col: '#5a4632', L: 50 }); b.rect(DX - 30, DY - 30, DW + 60, DH + 30, { w: 7 });
  b.box(DX, DY, DW, DH, { col: '#a9743f', L: 60 }); b.fill([[DX, DY], [DX + 90, DY], [DX + 30, DY + DH], [DX, DY + DH]], { col: '#b98550', a: 0.8, L: 30 }); b.rect(DX, DY, DW, DH, { w: 6 });
  for (const [y, h] of [[DY + 40, 250], [DY + 330, 270]]) { b.box(DX + 44, y, DW - 88, h, { col: '#98652f', L: 30 }); b.rect(DX + 44, y, DW - 88, h, { w: 4 }); b.line(DX + 56, y + h - 10, DX + DW - 56, y + h - 10, { w: 2, col: 'gray', prof: 'flat' }); }
  b.disc(DX + DW - 46, DY + 380, 19, { col: OC, L: 8 }); b.circle(DX + DW - 46, DY + 380, 19, { w: 4 }); b.box(DX + DW - 54, DY + 420, 16, 30, { L: 6 });
  for (const y of [DY + 80, DY + DH - 120]) { b.box(DX - 8, y, 18, 56, { L: 8 }); }
  // nameplate and a wall clock
  b.box(DX + 84, DY + 106, DW - 168, 84, { col: OC, L: 20 }); b.rect(DX + 84, DY + 106, DW - 168, 84, { w: 4.5 }); b.disc(DX + 98, DY + 148, 4, { L: 3 }); b.disc(DX + DW - 98, DY + 148, 4, { L: 3 });
  b.box(DX - 60, FY - 8, DW + 120, 26, { col: '#8a5a3a', L: 20 }); b.rect(DX - 60, FY - 8, DW + 120, 26, { w: 4.5 }); b.hatch(DX - 50, FY - 2, DW + 90, 12, 14, { dx: 4, dy: 10 });
});
function tea(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.fillStyle = '#b5703a'; g.beginPath(); g.moveTo(-30, -100); g.lineTo(-25, -4); g.lineTo(25, -4); g.lineTo(30, -100); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-36, -150); g.lineTo(-26, 0); g.lineTo(26, 0); g.lineTo(36, -150); g.stroke(); g.lineWidth = 3; g.beginPath(); g.ellipse(0, -150, 36, 8, 0, 0, 6.3); g.stroke(); g.restore(); }
mid.live((g, t) => {
  g.font = '800 40px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = INK; g.globalAlpha = cl((t - 0.2) / 0.4); g.fillText('മുരളിസാർ', DX + DW / 2, DY + 162); g.globalAlpha = 1;
  // greetings: bubbles float to the door, flatten against it, fade
  for (let i = 0; i < 3; i++) { const t0 = B1 + i * (B2 - B1) / 3.2, u = cl((t - t0) / ((B2 - B1) / 3.2 * 1.15)); if (u <= 0 || u >= 1) continue; const e = eout(Math.min(1, u / 0.55)), hit = cl((u - 0.55) / 0.12), fade = cl((u - 0.7) / 0.3), x = -260 + (DX - 342 + 260) * e, y = 900 + i * 90 - 30 * Math.sin(PI * e) + fade * 130, w = 310, h = 100;
    g.save(); g.globalAlpha = 1 - fade; g.translate(x + w / 2, y + h / 2); g.rotate(fade * 0.35); g.scale(1 - 0.14 * Math.sin(PI * hit), 1 + 0.1 * Math.sin(PI * hit)); g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 4.5; g.lineJoin = 'round'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 26); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-w / 2 + 30, h / 2 - 3); g.lineTo(-w / 2 + 8, h / 2 + 28); g.lineTo(-w / 2 + 64, h / 2 - 3); g.fill(); g.stroke(); g.fillStyle = PAPER; g.fillRect(-w / 2 + 30, h / 2 - 8, 32, 8);
    g.fillStyle = INK; g.font = '800 36px Baloo, Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ഗുഡ് മോണിംഗ്', 0, 2); g.restore();
    NBX.burst(g, DX - 34, y + h / 2, 44, cl((u - 0.52) / 0.2), { n: 5, w: 5, col: INK }); }
  // silence from the door: three grey dots that never become a reply
  const sa = cl((t - B1 - 0.4) / 0.4) * 0.8; for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(40,36,32,${sa * (0.25 + 0.2 * Math.max(0, Math.sin(t * 2.4 - i * 0.8)))})`; g.beginPath(); g.arc(DX + DW / 2 + (i - 1) * 44, DY + 500, 11, 0, 6.3); g.fill(); }
  // offerings pile up on the mat
  const o1 = eout(cl((t - B2) / 0.35)), o2 = eout(cl((t - B2 - D * 0.07) / 0.35)), o3 = eout(cl((t - B2 - D * 0.14) / 0.35));
  tea(g, DX + 70, FY - 8 - (1 - o1) * 60, 0.8, o1); NBX.steam(g, DX + 70, FY - 136, 0.8, t, { a: o1, h: 110 });
  if (o2 > 0) { g.save(); g.globalAlpha = o2; g.translate(DX + 200, FY - 8 - (1 - o2) * 60); g.fillStyle = OC; g.fillRect(-62, -70, 124, 70); g.fillStyle = '#c0704a'; g.fillRect(-62, -70, 124, 20); g.strokeStyle = INK; g.lineWidth = 4.5; g.lineJoin = 'round'; g.strokeRect(-62, -70, 124, 70); g.beginPath(); g.moveTo(-62, -50); g.lineTo(62, -50); g.stroke(); g.fillStyle = RED; g.fillRect(-7, -70, 14, 70); g.restore(); }
  if (o3 > 0) { g.save(); g.globalAlpha = o3; g.translate(DX + 326, FY - 8 - (1 - o3) * 60); g.rotate(0.12); g.fillStyle = PAPER; g.fillRect(-40, -108, 80, 108); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-40, -108, 80, 108); g.fillStyle = SAGE; g.beginPath(); g.arc(0, -64, 17, 0, 6.3); g.fill(); g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(-22, -26); g.lineTo(22, -26); g.stroke(); g.restore(); }
  NBX.tag(g, 'പലതും ശ്രമിച്ചു', 560, 1396, cl((t - B2 - 0.3) / 0.3), { size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };

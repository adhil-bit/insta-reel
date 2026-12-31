// TRUTH · a three-part wheel on a stand: one slice is yours (red), two belong to the other lanes. It is spun again and again; the tally underneath fills mostly with the others.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.123, B2 = D * 0.674, SLATE = '#5f7f96', OCH = '#d9a23a', RED = '#c2412d', GREY = '#b9b2a4';
const CX = 390, CY = 1000, R = 236;
// spins: [start, length, slice it lands on]  (0 = yours, 1 and 2 = the other lanes)
const T0 = B1 + (B2 - B1) * 0.55, SP = [[T0, 1.0, 1], [B2 - 0.1, 0.95, 2], [B2 + (D - B2) * 0.36, 0.9, 0], [B2 + (D - B2) * 0.66, 0.85, 1]];
const CEN = [-PI / 2, PI / 6, PI * 5 / 6];
const TGT = []; { let th = 0; for (const [, , k] of SP) { let want = -PI / 2 - CEN[k]; while (want < th + TAU * 1.5) want += TAU; TGT.push(want); th = want; } }
const theta = t => { let th = 0; SP.forEach(([s, len], i) => { const u = cl((t - s) / len), prev = i ? TGT[i - 1] : 0; if (u > 0) th = prev + (TGT[i] - prev) * NBX.eout(u); }); return th; };
const S = NBX.scene({ seed: 424, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1030, 1.0], [B2, 535, 1035, 1.01], [D, 530, 1040, 1.02]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [CX, CY, 380, 380] }, OCH, 0.2, { t0: -0.5, dur: 0.8, blur: 36 }); far.wash({ e: [820, 1150, 200, 230] }, SLATE, 0.18, { t0: 0, dur: 0.8, blur: 30 });
// stand, floor, pointer
mid.ink(-1.2, 0.3, b => { b.curve([[-200, 1352], [300, 1346], [760, 1350], [1280, 1344]], { w: 6 }); b.hatch(220, 1360, 380, 22, 9, { dx: 26, dy: 4, col: 'gray' });
  b.fill([[CX - 26, CY], [CX + 26, CY], [CX + 96, 1348], [CX - 96, 1348]], { col: '#8a6a44', L: 40 }); b.poly([[CX - 26, CY], [CX - 96, 1348], [CX + 96, 1348], [CX + 26, CY]], { w: 6 }); b.line(CX - 130, 1348, CX + 130, 1348, { w: 9, prof: 'flat' });
}, { pen: false });
mid.ink(-0.6, 0.4, b => { const p = [[CX - 30, CY - R - 62], [CX + 30, CY - R - 62], [CX, CY - R + 16]]; b.fill(p.map(q => [q[0] + 6, q[1] + 8]), { col: 'rgba(30,26,22,0.2)' }); b.fill(p, { col: '#2b2420' }); b.poly([...p, p[0]], { w: 5 }); b.disc(CX, CY - R - 62, 13, { col: OCH, L: 4 }); b.circle(CX, CY - R - 62, 13, { w: 4 }); }, { pen: false, pivot: [CX, CY - R - 62], t1: 0, fn: t => { let k = 0; SP.forEach(([s, len]) => { const u = (t - s) / len; if (u > 0 && u < 1) k = (1 - u) * Math.sin(theta(t) * 6); }); return { rot: 0.16 * k }; } });
// the wheel itself (cached once, rotated every frame)
function wheelArt(b, col0) { const seg = (a0, a1) => { const p = [[0, 0]]; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20; p.push([Math.cos(a) * R, Math.sin(a) * R]); } return p; };
  [col0, GREY, '#d6d0c2'].forEach((col, k) => b.fill(seg(CEN[k] - PI / 3, CEN[k] + PI / 3), { col, L: 60 }));
  b.circle(0, 0, R, { w: 9 }); b.arc(0, 0, R - 20, 0, TAU, { w: 2.6, prof: 'flat' });
  for (let k = 0; k < 3; k++) { const a = CEN[k] + PI / 3; b.line(0, 0, Math.cos(a) * R, Math.sin(a) * R, { w: 6 }); }
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; b.disc(Math.cos(a) * (R - 10), Math.sin(a) * (R - 10), 5, { L: 2 }); }
  for (let k = 0; k < 3; k++) { const a = CEN[k], x = Math.cos(a) * R * 0.58, y = Math.sin(a) * R * 0.58; b.disc(x, y, 45, { col: '#f4ecd8', L: 8 }); b.circle(x, y, 45, { w: 4 }); }
  b.disc(0, 0, 30, { col: '#2b2420', L: 6 }); b.disc(0, 0, 11, { col: OCH, L: 3 }); }
const spr = (col0, seed) => { const cv = document.createElement('canvas'); cv.width = cv.height = 2 * R + 40; const x = cv.getContext('2d'); x.translate(R + 20, R + 20); const b = NBX.builder(seed); wheelArt(b, col0); NBX.paintAll(x, b.items, 0); return cv; };
const WH0 = spr('#d6d0c2', 31), WH1 = spr(RED, 31);
mid.live((g, t) => {
  const th = theta(t), col = cl((t - B1) / 0.5), a0 = cl((t + 0.3) / 0.5);
  g.save(); g.globalAlpha = a0; g.fillStyle = 'rgba(30,26,22,0.16)'; g.beginPath(); g.ellipse(CX + 14, CY + 18, R, R, 0, 0, TAU); g.fill();
  g.translate(CX, CY); g.rotate(th); g.drawImage(WH0, -R - 20, -R - 20); g.globalAlpha = a0 * col; g.drawImage(WH1, -R - 20, -R - 20); g.globalAlpha = a0;
  g.font = '800 56px Baloo, Inter'; g.textAlign = 'center'; for (let k = 0; k < 3; k++) { const a = CEN[k], x = Math.cos(a) * R * 0.58, y = Math.sin(a) * R * 0.58; g.save(); g.translate(x, y); g.rotate(-th); g.fillStyle = k === 0 && col > 0.5 ? RED : '#2b2420'; g.fillText(String(k + 1), 0, 20); g.restore(); }
  g.restore();
  // the tally of results under the wheel
  SP.forEach(([s, len, k], i) => { const u = cl((t - s - len) / 0.3); if (u <= 0) return; const x = 700 + i * 72, y = 1215, e = NBX.back(u); g.save(); g.translate(x, y); g.scale(e, e); g.fillStyle = k === 0 ? RED : GREY; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4.5; g.beginPath(); g.arc(0, 0, 27, 0, TAU); g.fill(); g.stroke(); g.fillStyle = k === 0 ? '#fff' : '#2b2420'; g.font = '800 34px Baloo, Inter'; g.textAlign = 'center'; g.fillText(String(k + 1), 0, 12); g.restore();
    NBX.burst(g, CX, CY - R - 20, 120, cl((t - s - len) / 0.35), { n: 8, w: 5, col: k === 0 ? RED : '#8a8378' }); });
  NBX.tag(g, 'നിങ്ങളുടേത്', 700, 700, cl((t - B1 - 0.3) / 0.3) * (1 - cl((t - T0 + 0.2) / 0.3)), { to: [CX - 30, CY - R * 0.72], size: 50, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const p = cl((t - B1 - (B2 - B1) * 0.28) / 0.7); NBX.roll(g, '1/3', 810, 1000, p, { size: 130, col: 'accent' });
  NBX.tag(g, 'മൂന്നിൽ ഒന്ന്', 808, 1090, cl((t - B1 - (B2 - B1) * 0.28 - 0.6) / 0.3), { size: 44 });
  NBX.tag(g, 'വേറൊരു വരി', 775, 1305, cl((t - B2 - 0.9) / 0.3), { size: 46 });
  NBX.ticks(g, 3, 6, t);
}); };

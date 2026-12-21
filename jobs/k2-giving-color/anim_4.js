// That evening: two happiness bars. The giver's climbs higher and its face beams. Below, a small note and a big note sit on a level scale: the amount did not matter.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 235, tone: ['#2a2040', 0.25] });
S.cam([[0, 540, 1050, 1.0], [D, 540, 1050, 1.05]]);
const back = S.layer(0.8), mid = S.layer(1), EQ = D * 0.6;
NBX.backdrop(back, '#7f86c4', '#c9a0b8', 1180, { top: 640, bottom: 1470, t0: 0 }); back.wash({ e: [800, 740, 60, 60] }, '#f3e2a8', 0.9, { t0: 0, dur: 0.6 });
mid.ink(-0.3, 0.8, b => { b.rect(250, 780, 120, 380, { w: 7 }); b.rect(560, 780, 120, 380, { w: 7 }); b.line(190, 1160, 740, 1160, { w: 6 }); });
mid.ink(EQ - 0.3, EQ + 0.5, b => { b.line(540, 1420, 540, 1290, { w: 9, prof: 'flat' }); b.line(380, 1290, 700, 1290, { w: 9, prof: 'flat' }); b.fill([[490, 1440], [590, 1440], [570, 1410], [510, 1410]], {}); b.box(340, 1240, 80, 46, { col: '#cfe0c2' }); b.rect(340, 1240, 80, 46, { w: 4 }); b.text('₹', 380, 1276, { size: 34, font: 'Inter', weight: '800' }); b.box(620, 1210, 150, 76, { col: '#cfe0c2' }); b.rect(620, 1210, 150, 76, { w: 5 }); b.text('₹₹₹', 695, 1264, { size: 46, font: 'Inter', weight: '800' }); }, { ghost: 0 });
mid.live((g, t) => { const p = NBX.eio(cl((t - 0.8) / (D * 0.4))), h1 = 372 * 0.45 * p, h2 = 372 * 0.9 * p; g.fillStyle = '#8fa8c8'; g.fillRect(254, 1156 - h1, 112, h1); g.fillStyle = '#f6c85a'; g.fillRect(564, 1156 - h2, 112, h2);
  NBX.face(g, 310, 1156 - h1 - 60, 50, 0.2, t); NBX.face(g, 620, 1156 - h2 - 60, 56, 0.2 + 0.8 * p, t + 1); if (p >= 1) NBX.heart(g, 720, 760, 0.5, t, { bpm: 80 });
  NBX.tag(g, 'തനിക്ക്', 310, 1215, cl((t - 0.5) / 0.3), { size: 40 }); NBX.tag(g, 'മറ്റുള്ളവർക്ക്', 640, 1215, cl((t - 0.7) / 0.3) * (1 - cl((t - EQ + 0.4) / 0.3)), { size: 40, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.tag(g, 'വൈകുന്നേരം', 300, 700, cl((t - 0.3) / 0.3), { size: 48 }); NBX.stamp(g, 'തുക പ്രശ്നമല്ല', 300, 1400, t, EQ + 0.8, { size: 50, rot: -0.05 }); NBX.ticks(g, 4, 6, t); }); };

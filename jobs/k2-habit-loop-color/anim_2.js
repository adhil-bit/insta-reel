// One reel, then one more: cards swipe up the big screen without a pause; each swipe drops a small smile into the jar and the count ticks on.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const RAHUL = { shirt: '#e0863a', bottom: 'pants', bottomCol: '#3d4a6a', hair: 'short' };
const bell = (g, x, y, s, t, ring = 1) => { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 26) * 0.22 * ring); g.scale(s, s); g.fillStyle = '#f6c85a'; g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-50, 30); g.quadraticCurveTo(-40, -60, 0, -64); g.quadraticCurveTo(40, -60, 50, 30); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(0, 40, 14, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = '#c2412d'; g.beginPath(); g.arc(40, -50, 20, 0, 6.283); g.fill(); g.stroke(); g.restore(); };
const reelCard = (g, x, y, w, h, i, a = 1) => { g.save(); g.globalAlpha *= a; g.fillStyle = ['#f7c9bd', '#cfe3f2', '#dcebd0', '#fbe6a8', '#e6d4f0'][((i % 5) + 5) % 5]; g.strokeStyle = '#2b2420'; g.lineWidth = 4; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 12); g.fill(); g.stroke(); g.fillStyle = 'rgba(43,36,32,0.75)'; g.beginPath(); g.moveTo(x - 12, y - 16); g.lineTo(x + 16, y); g.lineTo(x - 12, y + 16); g.fill(); g.restore(); };
const S = NBX.scene({ seed: 243, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [D, 540, 1050, 1.06]]);
const back = S.layer(0.8), mid = S.layer(1), PER = 0.8;
NBX.backdrop(back, '#e6d4f0', '#cfe3f2', 1100, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.5, 0.6, b => NBX.phone(b, 380, 1100, 0.85, { body: '#2b2420' }));
mid.ink(0.3, 1.0, b => { b.poly([[690, 1000], [700, 1380], [880, 1380], [890, 1000]], { w: 7 }); b.line(680, 1000, 900, 1000, { w: 9, prof: 'flat' }); });
mid.live((g, t) => { const k = t / PER, n = Math.floor(k), f = NBX.eio(cl((k - n) / 0.5)); g.save(); g.beginPath(); g.rect(252, 868, 256, 470); g.clip(); for (let j = -1; j <= 1; j++) reelCard(g, 380, 1103 + (j + 1 - f) * 480 - 480, 240, 440, n + j + 1); g.restore();
  const cnt = Math.min(n, 14); for (let i = 0; i < cnt; i++) NBX.face(g, 730 + (i % 3) * 60, 1340 - Math.floor(i / 3) * 62, 26, 0.8, t + i, { col: '#f6c85a' });
  const ph = (k - n); if (n < 15) NBX.face(g, NBX.mix(520, 790, ph), 930 - 160 * Math.sin(Math.PI * ph) + ph * 100, 26, 0.8, t, { col: '#f6c85a', a: Math.sin(Math.PI * ph) });
  NBX.tag(g, 'ചെറിയ സന്തോഷം', 790, 930, cl((t - 1.2) / 0.3), { size: 38 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, String(Math.min(99, Math.floor(t / PER) + 1)), 330, 770, 1, { size: 100, col: 'accent' }); NBX.tag(g, 'റീൽ', 470, 745, 1, { size: 44 }); NBX.stamp(g, 'തീരുമാനിച്ചതല്ല', 560, 1425, t, D * 0.7, { size: 60, rot: -0.04 }); NBX.ticks(g, 2, 6, t); }); };

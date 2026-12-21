// The cue: a bell rings (or boredom yawns), and his arm goes for the phone on the table before he has decided anything.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const RAHUL = { shirt: '#e0863a', bottom: 'pants', bottomCol: '#3d4a6a', hair: 'short' };
const bell = (g, x, y, s, t, ring = 1) => { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 26) * 0.22 * ring); g.scale(s, s); g.fillStyle = '#f6c85a'; g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-50, 30); g.quadraticCurveTo(-40, -60, 0, -64); g.quadraticCurveTo(40, -60, 50, 30); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(0, 40, 14, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = '#c2412d'; g.beginPath(); g.arc(40, -50, 20, 0, 6.283); g.fill(); g.stroke(); g.restore(); };
const reelCard = (g, x, y, w, h, i, a = 1) => { g.save(); g.globalAlpha *= a; g.fillStyle = ['#f7c9bd', '#cfe3f2', '#dcebd0', '#fbe6a8', '#e6d4f0'][((i % 5) + 5) % 5]; g.strokeStyle = '#2b2420'; g.lineWidth = 4; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 12); g.fill(); g.stroke(); g.fillStyle = 'rgba(43,36,32,0.75)'; g.beginPath(); g.moveTo(x - 12, y - 16); g.lineTo(x + 16, y); g.lineTo(x - 12, y + 16); g.fill(); g.restore(); };
const S = NBX.scene({ seed: 242 });
const RING = 0.6, GRAB = D * 0.5; S.cam([[0, 540, 1050, 1.0], [D, 580, 1060, 1.07]]); S.shake(RING, 8, 0.4);
const back = S.layer(0.8), mid = S.layer(1);
NBX.backdrop(back, '#f6d9a0', '#c98f6a', 1370, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.4, 0.6, b => { b.line(-200, 1370, 1280, 1370, { w: 6 }); b.box(560, 1180, 320, 24, { col: '#b5803a' }); b.rect(560, 1180, 320, 24, { w: 6 }); b.box(590, 1204, 18, 166, { col: '#8a5a2e' }); b.rect(590, 1204, 18, 166, { w: 5 }); b.box(832, 1204, 18, 166, { col: '#8a5a2e' }); b.rect(832, 1204, 18, 166, { w: 5 }); });
mid.live((g, t) => { const u = NBX.eio(cl((t - GRAB) / 0.6)); NBX.pal(g, 330, 1370, 330, t, { ...RAHUL, pose: u > 0 ? 'point' : 'down', mood: 0 });
  if (u > 0) { g.strokeStyle = '#2b2420'; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(440, 1110); g.lineTo(440 + 250 * u, 1110 + 40 * u); g.stroke(); g.strokeStyle = '#e0863a'; g.lineWidth = 20; g.stroke(); g.fillStyle = '#e2a878'; g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.beginPath(); g.arc(440 + 250 * u, 1110 + 40 * u, 16, 0, 6.283); g.fill(); g.stroke(); }
  NBX.miniPhone(g, 720, 1160, 1.0, { col: '#2b2420', msg: t > RING ? '#c2412d' : null, rot: 1.57 + (t > RING ? Math.sin(t * 40) * 0.05 * Math.exp(-(t - RING) * 2) : 0) });
  bell(g, 760, 900, 1.2, t, Math.exp(-Math.max(0, t - RING) * 0.9) * (t > RING ? 1 : 0)); NBX.soundWaves(g, 760, 900, t, { r: 170, ang: Math.PI, a: t > RING ? Math.exp(-(t - RING) * 0.8) : 0 });
  NBX.tag(g, 'നോട്ടിഫിക്കേഷൻ', 760, 760, cl((t - RING) / 0.3), { size: 42 }); NBX.tag(g, 'ബോറടി', 300, 880, cl((t - D * 0.3) / 0.3), { size: 44 });
  for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1, a = cl((t - D * 0.3) / 0.3) * (1 - ph) * (1 - u); g.globalAlpha = a; g.fillStyle = '#2b2420'; g.font = '800 ' + (30 + ph * 30) + 'px Baloo'; g.fillText('z', 420 + ph * 60, 980 - ph * 90); } g.globalAlpha = 1; });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'കൈ തനിയെ!', 520, 1425, t, GRAB + 0.6, { size: 70, rot: -0.05 }); NBX.ticks(g, 1, 6, t); }); };

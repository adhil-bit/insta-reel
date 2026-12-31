// Inside, looking at the wall beside the doorway: monsoon rain falls outside; scratched lines of old writing sit by the door (abstract marks only). Then a hand with a rubbing stone works the rough wall to a mirror, and the question is left on it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.562, GY = 1400, TS = D * 0.3, TQ = D * 0.8;
const DOOR = [[170, GY], [188, 930], [382, 930], [400, GY]];
const S = NBX.scene({ seed: 415, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 470, 1060, 1.07], [B1 - 0.2, 500, 1056, 1.03], [B1 + 1.1, 610, 1066, 1.05], [D, 624, 1070, 1.09]]);
const mid = S.layer(1);
mid.ink(-2.4, -0.1, b => {
  b.fill([[-260, 690], [1340, 690], [1340, GY], [-260, GY]], { col: '#8d959d', L: 200 });
  b.fill([[-260, 690], [1340, 690], [1340, 780], [-260, 800]], { col: '#5d6470', a: 0.4, L: 40 }); b.fill([[-260, 1300], [1340, 1300], [1340, GY], [-260, GY]], { col: '#5d6470', a: 0.25, L: 40 });
  b.fill([[-260, GY], [1340, GY], [1340, 1500], [-260, 1500]], { col: '#c9c6ba', a: 0.8, L: 60 });
  b.curve([[-260, 700], [200, 684], [700, 690], [1340, 682]], { w: 6 }); b.line(-260, GY + 2, 172, GY + 2, { w: 8 }); b.line(398, GY + 2, 1340, GY + 2, { w: 8 });
  // rough, unpolished stone: pecked pits and tool lines
  b.hatch(440, 740, 880, 640, 90, { dx: 16, dy: 9, col: 'rgba(40,36,32,0.5)', w: 3 }); b.hatch(440, 740, 880, 640, 60, { dx: 5, dy: 3, col: null, w: 3 }); b.hatch(-200, 740, 350, 640, 30, { dx: 16, dy: 9, col: 'rgba(40,36,32,0.5)', w: 3 });
  for (const [x, y] of [[520, 1150], [900, 860], [980, 1240], [700, 1320]]) b.curve([[x, y], [x + 40, y + 26], [x + 60, y + 70], [x + 110, y + 90]], { w: 2.6, col: 'gray', prof: 'tip' });
  // the doorway: daylight, the depth of the jamb, light spilling on the floor
  b.fill(DOOR, { col: '#efe8d6', L: 60 }); b.fill([[400, GY], [382, 930], [424, 952], [446, GY]], { col: '#6a727c', L: 30 }); b.fill([[188, 930], [382, 930], [424, 952], [206, 952]], { col: '#4f5660', L: 20 });
  b.fill([[170, GY], [446, GY], [560, 1500], [90, 1500]], { col: '#fbf6e6', a: 0.85, L: 40 });
  b.poly([[170, GY], [188, 930], [382, 930], [400, GY]], { w: 8 }); b.poly([[382, 930], [424, 952], [446, GY]], { w: 4.5 }); b.line(206, 952, 424, 952, { w: 3, prof: 'flat' });
}, { pen: false });
// what is outside: a wet plain and a far hill, seen through the door
mid.ink(-1.5, -0.2, b => { b.fill([[176, 1250], [250, 1200], [330, 1215], [396, 1180], [398, 1290], [174, 1290]], { col: '#7d8f62', a: 0.6, L: 20 }); b.curve([[176, 1250], [250, 1200], [330, 1215], [396, 1180]], { w: 3, col: 'gray' }); b.fill([[174, 1290], [398, 1290], [400, GY], [170, GY]], { col: '#b9a06a', a: 0.5, L: 20 }); for (const x of [230, 320]) for (const d of [-8, 0, 8]) b.curve([[x + d * 0.4, 1380], [x + d, 1356], [x + d * 1.8, 1340]], { w: 3, prof: 'tip', amp: 0.5 }); }, { pen: false });
// the old writing: rows of scratches, drawn while the narrator says "inscriptions"
mid.ink(TS, TS + 1.1, b => { for (let r = 0; r < 3; r++) for (let k = 0; k < 8 - r; k++) { const x = 490 + k * 34 + b.R() * 6, y = 790 + r * 46, m = Math.floor(b.R() * 5), o = { w: 3.6, prof: 'tip', amp: 0.6, col: '#2b2420' };
  if (m === 0) { b.line(x, y, x + 3, y + 30, o); b.line(x - 8, y + 6, x + 12, y + 4, o); } else if (m === 1) b.poly([[x - 8, y + 28], [x, y], [x + 10, y + 28]], o); else if (m === 2) { b.line(x - 6, y, x - 6, y + 30, o); b.line(x + 6, y + 4, x + 6, y + 30, o); } else if (m === 3) b.poly([[x - 8, y + 2], [x + 8, y + 2], [x + 2, y + 16], [x + 8, y + 30]], o); else { b.arc(x, y + 10, 8, 2.6, 7, o); b.line(x, y + 18, x, y + 32, o); } } }, { ghost: 0 });
mid.live((g, t) => {
  // rain in the doorway
  g.save(); g.beginPath(); g.moveTo(174, 1380); g.lineTo(190, 934); g.lineTo(380, 934); g.lineTo(396, 1380); g.closePath(); g.clip(); g.strokeStyle = 'rgba(50,60,74,0.6)'; g.lineWidth = 2.6; g.lineCap = 'round';
  for (let i = 0; i < 34; i++) { const v = 0.7 + ((i * 37) % 10) / 16, y = ((i * 131 + t * 900 * v) % 520) + 900, x = 170 + ((i * 59) % 250) - (y - 900) * 0.1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 40 * v); g.stroke(); }
  for (let i = 0; i < 5; i++) { const u = ((t * 1.4 + i / 5) % 1); g.strokeStyle = `rgba(50,60,74,${0.6 * (1 - u)})`; g.beginPath(); g.ellipse(200 + ((i * 83) % 180), 1368 + (i % 2) * 8, 4 + 20 * u, 2 + 5 * u, 0, 0, 6.3); g.stroke(); } g.restore();
  // drip line from the lintel
  for (let i = 0; i < 4; i++) { const u = ((t * 1.1 + i * 0.29) % 1); g.fillStyle = `rgba(50,60,74,${0.7 * (1 - u * 0.5)})`; g.beginPath(); g.ellipse(216 + i * 50, 956 + 430 * u * u, 3.4, 7, 0, 0, 6.3); g.fill(); }
  NBX.ring(g, 605, 852, 170, 92, cl((t - TS - 1.1) / 0.5) * (t < B1 + 0.6 ? 1 : 0), { w: 7 });
  // polishing: the bright, smooth patch spreads from under the stone
  const p = cl((t - B1 - 0.2) / (D - B1 - 0.8)), e = NBX.eout(p);
  if (t > B1 - 0.3) { const hx = 880 + 70 * Math.sin(t * 4.2), hy = 1255 + 30 * Math.sin(t * 8.4 + 1), ha = cl((t - B1 + 0.3) / 0.3);
    if (e > 0) { g.save(); g.beginPath(); g.rect(452, 706, 900, GY - 708); g.clip(); g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = 1 + 0.07 * Math.sin(a * 5 + 1) + 0.04 * Math.sin(a * 9); g.lineTo(850 + Math.cos(a) * (60 + 275 * e) * r, 1190 + Math.sin(a) * (40 + 190 * e) * r); } g.closePath(); g.clip();
      const gr = g.createLinearGradient(500, 760, 1000, 1400); gr.addColorStop(0, '#aab3bb'); gr.addColorStop(0.4, '#dfe3e3'); gr.addColorStop(0.55, '#f4f4ee'); gr.addColorStop(0.7, '#c3cbd1'); gr.addColorStop(1, '#8f99a3'); g.fillStyle = gr; g.fillRect(440, 700, 900, 700);
      for (let i = 0; i < 3; i++) { const u = ((t * 0.2 + i / 3) % 1), x = 420 + u * 800; g.fillStyle = `rgba(255,255,255,${0.5 * Math.sin(PI * u)})`; g.beginPath(); g.moveTo(x, 700); g.lineTo(x + 40, 700); g.lineTo(x - 90, GY); g.lineTo(x - 130, GY); g.fill(); }
      g.fillStyle = 'rgba(251,246,230,0.75)'; g.beginPath(); g.moveTo(590, 980); g.lineTo(650, 980); g.lineTo(664, GY); g.lineTo(580, GY); g.fill();     // the door's light, given back by the wall
      g.restore(); }
    const qk = cl((t - TQ) / 0.35); if (qk > 0) { g.save(); g.translate(700, 1150); const qs = NBX.back(qk) * (1 + 0.05 * Math.sin(t * 5)); g.scale(qs, qs); NBX.now(g, b => NBX.qmark(b, 0, -50, 0.6), 9); g.restore(); }
    g.save(); g.globalAlpha = ha; g.lineCap = 'round'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 62; g.beginPath(); g.moveTo(1300, hy + 250); g.lineTo(hx + 70, hy + 50); g.stroke(); g.strokeStyle = '#f4ecd8'; g.lineWidth = 66; g.lineCap = 'butt'; g.beginPath(); g.moveTo(1300, hy + 250); g.lineTo(hx + 170, hy + 108); g.stroke(); g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.beginPath(); g.moveTo(hx + 190, hy + 78); g.lineTo(hx + 152, hy + 136); g.stroke();
    g.translate(hx, hy); g.rotate(-0.5);
    NBX.now(g, b => { const st = [[-78, 10], [-60, -26], [-10, -40], [48, -30], [72, 4], [50, 34], [-20, 40], [-64, 32]]; b.push(-30, 8, 1.25); b.fill(st, { col: '#b08a52', smooth: true }); b.loop(st, { w: 5 }); b.arc(-10, -6, 30, 3.5, 5.3, { w: 2.4, prof: 'flat' }, 14); }, 8);
    g.fillStyle = '#1b1b1b'; g.strokeStyle = '#1b1b1b'; g.lineCap = 'round'; g.beginPath(); g.ellipse(52, 8, 54, 42, 0.2, 0, 6.3); g.fill(); g.lineWidth = 23; for (const [kx, ky, tx, ty] of [[14, -26, -58, -40], [8, -6, -72, -14], [8, 16, -70, 12], [16, 36, -54, 38]]) { g.beginPath(); g.moveTo(kx, ky); g.quadraticCurveTo((kx + tx) / 2, (ky + ty) / 2 - 12, tx, ty); g.stroke(); } g.lineWidth = 25; g.beginPath(); g.moveTo(60, -22); g.quadraticCurveTo(40, -58, 6, -62); g.stroke(); g.restore();
    for (let i = 0; i < 6; i++) { const u = ((t * 1.3 + i / 6) % 1); g.fillStyle = `rgba(200,196,186,${0.7 * ha * (1 - u)})`; g.beginPath(); g.arc(hx - 60 + ((i * 47) % 120), hy + 40 + 150 * u, 4, 0, 6.3); g.fill(); } }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const f1 = 1 - cl((t - B1 + 0.2) / 0.3);
  NBX.tag(g, 'മഴക്കാലം', 300, 860, cl((t - D * 0.14) / 0.3) * f1, { size: 50 });
  NBX.tag(g, 'അജീവികർ', 700, 1130, cl((t - 0.3) / 0.3) * f1, { size: 60 });
  NBX.tag(g, 'ലിഖിതങ്ങൾ', 790, 990, cl((t - TS - 1.2) / 0.3) * f1, { size: 50, lineCol: 'accent' });
  NBX.tag(g, 'ഇന്നും ചർച്ച', 700, 850, cl((t - TQ - 0.5) / 0.3), { size: 56 });
  NBX.ticks(g, 4, 6, t);
}); };

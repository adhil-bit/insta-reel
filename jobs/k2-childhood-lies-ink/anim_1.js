// Macro: a thick watermelon wedge on a plate with a bite gone. One seed leaves the bite, arcs into the collar of a small shirt (Appu) and drops to its belly. Big brother's verdict slams down; the feared picture appears in a thought cloud: a leaf out of the ear.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
// NBX.scene drives its own parallax camera, so the global push-in is skipped (same switch as CINE.layer scenes).
const S = NBX.scene({ seed: 312 });
const T2 = D * 0.486, T3 = D * 0.739;
S.cam([[0, 500, 1070, 1.05], [T2, 540, 1060, 1.0], [D, 546, 1050, 1.02]]);
const far = S.layer(0.5), mid = S.layer(1);
const FL = '#c8604a', G1 = '#6c8f4e', G2 = '#4f7442';
far.wash({ e: [330, 1040, 300, 230] }, FL, 0.2, { t0: 0, dur: 0.7 }); far.wash({ e: [800, 1080, 190, 210] }, NB.GOLD, 0.2, { t0: 0.3, dur: 0.8 });
mid.ink(-0.3, 0.4, b => { b.curve([[-200, 1262], [300, 1256], [700, 1262], [1300, 1258]], { w: 7 }); b.hatch(40, 1280, 900, 26, 10, { dx: 30, dy: 0, col: 'gray' }); }, { pen: false });
// the wedge
const WG = [[330, 800], [372, 842], [398, 838], [424, 884], [452, 884], [470, 930], [498, 936], [560, 1090], [520, 1166], [420, 1208], [300, 1214], [180, 1180], [116, 1110]];
mid.ink(-0.6, 0.9, b => {
  b.fill([[60, 1236], [200, 1262], [470, 1262], [610, 1236], [470, 1222], [200, 1222]], { col: '#f6efdf', smooth: true, L: 30 }); b.loop([[60, 1238], [200, 1264], [470, 1264], [610, 1238], [470, 1220], [200, 1220]], { w: 5 });   // plate
  b.fill([[116, 1110], [180, 1180], [300, 1214], [420, 1208], [520, 1166], [560, 1090], [548, 1068], [506, 1136], [414, 1176], [300, 1182], [190, 1150], [132, 1090]], { col: G2, L: 40 });       // rind
  b.fill([[132, 1090], [190, 1150], [300, 1182], [414, 1176], [506, 1136], [548, 1068], [540, 1050], [498, 1112], [410, 1150], [300, 1156], [198, 1126], [142, 1072]], { col: '#e9e2c0', L: 30 });
  b.fill([[330, 800], [372, 842], [398, 838], [424, 884], [452, 884], [470, 930], [498, 936], [540, 1050], [498, 1112], [410, 1150], [300, 1156], [198, 1126], [142, 1072]], { col: FL, L: 120 });
  b.poly([[116, 1110], [330, 800], [372, 842]], { w: 6.5 }); b.curve([[372, 842], [384, 826], [398, 838], [408, 866], [424, 884], [440, 870], [452, 884], [456, 912], [470, 930], [486, 920], [498, 936]], { w: 5.5 });   // bitten edge
  b.poly([[498, 936], [560, 1090]], { w: 6.5 }); b.curve([[560, 1090], [520, 1166], [420, 1208], [300, 1214], [180, 1180], [116, 1110]], { w: 7 });
  b.curve([[150, 1076], [200, 1124], [300, 1152], [410, 1146], [496, 1108], [534, 1056]], { w: 2.6, prof: 'flat', col: G2 });
  for (const [x, y, a] of [[300, 900, 0.2], [262, 990, -0.3], [352, 1000, 0.4], [420, 1040, 0.1], [220, 1060, -0.5], [330, 1090, 0.0], [444, 968, 0.5], [386, 928, -0.2]]) { b.push(x, y, 1, a); b.fill([[0, -14], [9, 0], [6, 13], [-6, 13], [-9, 0]], { smooth: true, L: 8 }); b.pop(); }
  b.hatch(170, 880, 300, 220, 9, { dx: 10, dy: 16, col: 'rgba(120,40,30,0.4)' });
}, { pivot: [340, 1230], breathe: 0.004, hz: 0.3 });
// Appu = a small shirt, standing like a paper cut-out
const sx = 800, sy = 900;
mid.ink(0.25, 1.1, b => { b.push(sx, sy, 0.62);
  const B = [[-100, 0], [-188, 36], [-320, 150], [-262, 236], [-180, 180], [-184, 540], [184, 540], [180, 180], [262, 236], [320, 150], [188, 36], [100, 0], [0, 58]];
  b.fill(B, { col: '#f6efdf', L: 60 }); b.poly([...B, B[0]], { w: 6.5 }); b.poly([[-100, 0], [-52, 96], [0, 58], [52, 96], [100, 0]], { w: 5 }); b.line(0, 58, 0, 536, { w: 3, prof: 'flat', col: 'gray' });
  for (const y of [140, 250, 360, 470]) b.circle(14, y, 8, { w: 2.6, prof: 'flat', col: 'gray' }); b.rect(60, 150, 80, 90, { w: 3.5, col: 'gray' }); b.pop();
}, { pivot: [sx, 1240], fn: t => ({ rot: 0.03 * Math.exp(-Math.max(0, t - 2.2) * 3) * Math.sin((t - 2.2) * 22) * (t > 2.2 ? 1 : 0) }) });
const seedAt = t => { const u = cl((t - 1.0) / 0.9), v = cl((t - 1.9) / 0.5); if (u < 1) { const e = NBX.eio(u); return [430 + (sx - 430) * e, 890 + (sy + 20 - 890) * e - 190 * Math.sin(Math.PI * e), e * 9]; } const e = NBX.eout(v); return [sx - 6, sy + 20 + 210 * e, 9 + e * 3]; };
mid.live((g, t) => {
  NBX.tag(g, 'കുരു', 560, 770, cl((t - 0.5) / 0.3) * (1 - cl((t - 1.1) / 0.3)), { size: 52, to: [444, 872], lineCol: 'accent', free: true });
  NBX.ring(g, 430, 890, 34, 34, cl((t - 0.45) / 0.4) * (1 - cl((t - 1.2) / 0.3)), { w: 6 });
  const a = cl((t - 0.4) / 0.2); if (a > 0) { const [x, y, r] = seedAt(t); g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(181,40,31,0.7)'; g.lineWidth = 4; g.setLineDash([4, 12]); g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 20; k++) { const q = seedAt(Math.min(t, 1.0 + k / 20 * 1.4)); k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } if (t > 1.0) g.stroke(); g.setLineDash([]);
    g.translate(x, y); g.rotate(r); g.fillStyle = '#1b1b1b'; g.beginPath(); g.moveTo(0, -19); g.quadraticCurveTo(15, -2, 9, 16); g.quadraticCurveTo(0, 22, -9, 16); g.quadraticCurveTo(-15, -2, 0, -19); g.fill(); g.restore(); }
  if (t > 2.4) NBX.pulse(g, sx - 6, sy + 230, 70 + 30 * cl((t - T3) / 1), t, { n: 2, speed: 0.9, w: 5 });
  if (t > 2.35) NBX.burst(g, sx - 6, sy + 230, 70, cl((t - 2.35) / 0.4), { n: 8, w: 5 });
  for (let i = 0; i < 3; i++) { const u = ((t * 0.5 + i / 3) % 1); g.fillStyle = 'rgba(200,96,74,' + (0.7 * (1 - u)) + ')'; g.beginPath(); g.ellipse(520 + i * 14, 1090 + u * 120, 5, 8, 0, 0, 6.283); g.fill(); }   // juice drips
});
// the feared picture
mid.ink(T3 - 0.1, T3 + 0.5, b => NBX.thought(b, 810, 700, 0.8, { flip: false }), { pivot: [810, 700], bob: 5, hz: 0.4, ghost: 0, pen: false });
mid.ink(T3 + 0.2, T3 + 1.0, b => { b.push(770, 705, 0.9);
  b.curve([[-12, 52], [-34, 20], [-40, -22], [-18, -58], [22, -62], [46, -34], [40, 2], [22, 26], [18, 50], [2, 60]], { w: 7 }); b.curve([[-14, -20], [0, -38], [20, -34], [24, -12], [8, 4], [6, 22]], { w: 4.5 });
  b.curve([[10, -8], [50, -22], [86, -40]], { w: 5, col: G2 }); b.fill([[80, -38], [104, -70], [142, -76], [160, -52], [136, -30], [104, -26]], { col: G1, smooth: true, L: 20 }); b.line(86, -40, 150, -56, { w: 2.4, prof: 'flat', col: G2 });
  b.fill([[60, -26], [70, -2], [92, 6], [104, -8], [88, -24]], { col: G2, smooth: true, L: 14 }); b.pop();
}, { pivot: [810, 700], bob: 5, hz: 0.4, ghost: 0 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'അപ്പു', 850, 1300, cl((t - 0.9) / 0.3), { size: 50 });
  NBX.stamp(g, 'തീർന്നു!', 340, 640, t, T2 + 0.9, { size: 80, rot: -0.08 });
  NBX.tag(g, 'നാളെ ഇല വരും', 310, 1300, cl((t - T3 - 0.9) / 0.3), { size: 46, lineCol: 'accent' });
  NBX.ticks(g, 1, 6, t);
}); };

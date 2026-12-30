// HOOK · a school shirt on a hanger, already on the paper at frame 1: a swallowed seed in its belly has grown a tree that pushes leaves out of the sleeves and collar. Then night falls: moon, stars.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
// NBX.scene drives its own parallax camera, so the global push-in is skipped (same switch as CINE.layer scenes).
const S = NBX.scene({ seed: 311 });
const T2 = D * 0.495;
S.cam([[0, 540, 1000, 1.0], [1.3, 545, 1003, 1.03, 'out'], [D, 550, 1005, 1.05]]);
const far = S.layer(0.5), mid = S.layer(1);
const TR = '#6a4c2e', G1 = '#6c8f4e', G2 = '#4f7442';
const leaf = (b, x, y, a, s, col) => { b.push(x, y, s, a); b.fill([[0, 0], [22, -15], [52, -13], [72, 0], [52, 13], [22, 15]], { col: col ?? G1, smooth: true, L: 14 }); b.line(4, 0, 62, 0, { w: 2.2, prof: 'flat', col: G2, amp: .5 }); b.pop(); };
far.wash({ e: [540, 1010, 330, 330] }, NB.GOLD, 0.26, { t0: -1, dur: 0.6 });
far.wash({ e: [540, 900, 250, 170] }, NB.GREEN, 0.2, { t0: -1, dur: 0.6 });
// the shirt (drawn before t = 0)
const BODY = [[440, 742], [352, 778], [196, 900], [262, 1000], [356, 936], [348, 1300], [732, 1300], [724, 936], [818, 1000], [884, 900], [728, 778], [640, 742], [540, 800]];
mid.ink(-2.4, -0.4, b => { b.push(54, 65, 0.9);
  b.curve([[540, 742], [540, 700], [566, 680], [560, 654], [534, 650], [520, 668]], { w: 5.5 });                     // hanger hook
  b.poly([[330, 800], [540, 720], [750, 800]], { w: 4, col: 'gray', prof: 'flat' });                                 // hanger arms seen through the cloth
  b.fill(BODY, { col: '#f6efdf', L: 80 }); b.poly([...BODY, BODY[0]], { w: 6.5 });
  b.poly([[440, 742], [488, 838], [540, 800], [592, 838], [640, 742]], { w: 5 });                                    // collar
  b.line(540, 800, 540, 1296, { w: 3, prof: 'flat', col: 'gray' });
  for (const y of [870, 980, 1090, 1200]) b.circle(552, y, 7, { w: 2.6, prof: 'flat', col: 'gray' });
  b.rect(610, 900, 84, 92, { w: 3.5, col: 'gray' }); b.line(610, 922, 694, 922, { w: 2.6, prof: 'flat', col: 'gray' });  // pocket
  b.curve([[262, 1000], [300, 960], [356, 936]], { w: 3, col: 'gray', prof: 'flat' }); b.curve([[818, 1000], [780, 960], [724, 936]], { w: 3, col: 'gray', prof: 'flat' });
  b.curve([[352, 1280], [540, 1290], [728, 1280]], { w: 2.6, col: 'gray', prof: 'flat' }); b.pop();
}, { pivot: [540, 660], sway: 0.006, hz: 0.3, pen: false });
// the tree inside it
const tm = { pivot: [540, 660], sway: 0.006, hz: 0.3 };
mid.ink(-1.6, 0.25, b => { b.push(54, 65, 0.9);
  b.curve([[500, 1236], [524, 1160], [520, 1080], [530, 990], [528, 900]], { w: 26, prof: 'root', col: TR });       // trunk up from the seed
  b.curve([[504, 1236], [470, 1262], [436, 1268]], { w: 7, prof: 'tip', col: TR }); b.curve([[506, 1240], [520, 1272], [552, 1284]], { w: 6, prof: 'tip', col: TR }); b.curve([[498, 1240], [488, 1270], [470, 1290]], { w: 4, prof: 'tip', col: TR });
  b.curve([[526, 1010], [450, 950], [380, 930], [300, 950], [226, 958]], { w: 13, prof: 'root', col: TR });         // into the left sleeve
  b.curve([[528, 960], [610, 900], [700, 890], [790, 930], [858, 950]], { w: 13, prof: 'root', col: TR });          // into the right sleeve
  b.curve([[528, 900], [540, 840], [536, 772]], { w: 11, prof: 'tip', col: TR });                                   // up the collar
  b.curve([[522, 1100], [600, 1060], [660, 1066]], { w: 8, prof: 'tip', col: TR }); b.curve([[520, 1150], [450, 1110], [408, 1110]], { w: 8, prof: 'tip', col: TR });
  const L = [[226, 958, 2.7, 1.1], [240, 944, 3.6, 1.0], [232, 972, 2.2, .9], [858, 950, 0.4, 1.1], [850, 936, -0.5, 1.0], [852, 968, 1.0, .9], [536, 772, -1.9, 1.0], [540, 790, -1.0, .95], [532, 790, -2.5, .9],
    [660, 1066, 0.2, .9], [640, 1058, -0.8, .8], [408, 1110, 3.0, .9], [430, 1106, 3.9, .8], [380, 930, 4.2, .7], [700, 890, -1.2, .7], [460, 952, 2.0, .6], [612, 902, 0.9, .6]];
  L.forEach(([x, y, a, s], i) => leaf(b, x, y, a, s, i % 3 === 1 ? G2 : G1)); b.pop();
}, tm);
mid.ink(-1.9, -1.2, b => { b.push(54, 65, 0.9); const sd = [[500, 1218], [520, 1238], [514, 1264], [496, 1270], [482, 1250], [488, 1228]]; b.fill(sd, { smooth: true, L: 30 }); b.curve([[496, 1232], [492, 1250]], { w: 3, col: 'paper', prof: 'flat' }); b.pop(); }, tm);
mid.live((g, t) => { g.translate(54, 65); g.scale(0.9, 0.9);
  NBX.pulse(g, 500, 1246, 74, t, { n: 2, speed: 0.8, w: 5, a: 0.8 });
  for (let i = 0; i < 9; i++) {                                                        // new leaves keep popping; a few let go and drift down
    const p = [[196, 934, 2.9], [880, 928, 0.3], [560, 756, -1.3], [214, 986, 2.3], [872, 980, 0.9], [510, 760, -2.2], [676, 1040, -0.5], [392, 1088, 3.5], [250, 920, 3.8]][i], u = cl((t - 0.25 - i * 0.42) / 0.35);
    if (u > 0) NBX.now(g, b => leaf(b, p[0], p[1], p[2] + 0.08 * Math.sin(t * 3 + i), 0.9 * NBX.back(u), i % 2 ? G2 : G1), 3 + i); }
  for (let i = 0; i < 4; i++) { const u = ((t * 0.28 + i * 0.25) % 1), x = [190, 900, 240, 860][i] + Math.sin(u * 7 + i) * 26, y = 1000 + u * 330; g.globalAlpha = Math.min(1, u * 6, (1 - u) * 4) * 0.85; NBX.now(g, b => leaf(b, x, y, u * 5 + i, 0.55, i % 2 ? G1 : G2), 9 + i); } g.globalAlpha = 1;
}, tm);
// night comes on the second sentence
far.live((g, t) => { const a = NBX.eio(cl((t - T2 + 0.2) / 0.7)); if (a <= 0) return;
  g.save(); NB.glow(g, 860, 730, 300, 'rgba(61,79,110,0.5)', a * 0.7);
  g.globalAlpha = a; g.fillStyle = '#f3e7b8'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.beginPath(); g.arc(880, 720, 58, 0.6, 4.6); g.arc(852, 706, 50, 4.3, 0.9, true); g.closePath(); g.fill(); g.stroke();
  for (const [x, y, s, ph] of [[730, 690, 13, 0], [960, 820, 10, 2], [790, 800, 8, 4]]) { const k = s * (0.7 + 0.3 * Math.sin(t * 5 + ph)); g.beginPath(); g.moveTo(x - k, y); g.lineTo(x + k, y); g.moveTo(x, y - k); g.lineTo(x, y + k); g.lineWidth = 3.5; g.stroke(); }
  g.restore(); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'വയറ്റിൽ മരം!', 290, 1326, t, 0.7, { size: 52, rot: -0.05 });
  NBX.tag(g, 'ഉറങ്ങാതെ?', 800, 1290, cl((t - T2 - 0.3) / 0.3), { size: 50 });
  NBX.ticks(g, 0, 6, t);
}); };

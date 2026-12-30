// Wide night room: a bed under the window, a branch shadow swaying on the wall, the clock racing through the night. Morning: light returns, footprints run to the mirror, the reflection shows no leaf.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
// NBX.scene drives its own parallax camera, so the global push-in is skipped (same switch as CINE.layer scenes).
const S = NBX.scene({ seed: 313 });
const T2 = D * 0.43, T3 = D * 0.74, T4 = D * 0.87;
S.cam([[0, 510, 1010, 1.04], [T2, 540, 1000, 1.0], [D, 556, 1000, 1.025]]);
const far = S.layer(0.6), mid = S.layer(1), fx = S.layer(1);
const night = t => 1 - NBX.eio(cl((t - T2 + 0.25) / 0.7));
far.wash({ r: [-200, 500, 1500, 740] }, '#8a93a8', 0.16, { t0: -1, dur: 0.5, blur: 30 });
// branch shadow on the wall (dreamlike grey-lilac), only at night
far.live((g, t) => { const a = night(t); if (a <= 0) return; g.save(); g.globalAlpha = a * 0.5; g.translate(1120, 700); g.rotate(0.05 * Math.sin(t * 1.6) + 0.02 * Math.sin(t * 3.7)); g.translate(-1120, -700);
  NBX.now(g, b => { const C = '#6f6884'; b.curve([[1130, 720], [980, 700], [860, 640], [740, 650], [640, 600]], { w: 30, prof: 'root', col: C }); b.curve([[900, 660], [840, 760], [760, 800], [700, 870]], { w: 16, prof: 'root', col: C }); b.curve([[800, 646], [760, 570], [700, 540]], { w: 12, prof: 'tip', col: C }); b.curve([[770, 790], [800, 850], [790, 900]], { w: 8, prof: 'tip', col: C });
    for (const [x, y, r] of [[640, 600, 3.3], [660, 590, 4.0], [700, 540, 3.6], [716, 552, 2.6], [700, 870, 2.2], [716, 850, 1.4], [790, 900, 1.7], [740, 650, 4.4], [840, 760, 0.6], [860, 640, 5.0]]) { b.push(x, y, 1, r); b.fill([[0, 0], [22, -15], [52, -13], [72, 0], [52, 13], [22, 15]], { col: C, smooth: true }); b.pop(); } }, 4);
  g.restore(); });
// room: floor, window, bed
mid.ink(-0.8, 0.2, b => { b.curve([[-200, 1232], [400, 1228], [1300, 1232]], { w: 7 }); b.line(-200, 1196, 1300, 1196, { w: 2.6, prof: 'flat', col: 'gray' }); b.hatch(60, 1250, 940, 40, 10, { dx: 40, dy: 0, col: 'gray' }); }, { pen: false });
mid.ink(-1.2, 0.3, b => { b.box(120, 560, 250, 290, { col: '#f6efdf', a: 0.6, L: 40 }); b.rect(120, 560, 250, 290, { w: 7 }); b.line(245, 560, 245, 850, { w: 4, prof: 'flat' }); b.line(120, 700, 370, 700, { w: 4, prof: 'flat' }); b.line(100, 852, 390, 852, { w: 9, prof: 'flat' });
  b.curve([[120, 560], [150, 660], [132, 760], [124, 846]], { w: 3, col: 'gray' }); b.curve([[370, 560], [340, 660], [358, 760], [366, 846]], { w: 3, col: 'gray' }); }, { pen: false });
mid.ink(-1.6, 0.5, b => {
  b.box(104, 960, 26, 272, { L: 30 }); b.box(690, 1080, 22, 152, { L: 20 });                                           // head and foot boards
  b.fill([[130, 1110], [690, 1110], [690, 1170], [130, 1170]], { col: '#f6efdf', L: 40 }); b.rect(130, 1110, 560, 60, { w: 6 }); b.line(150, 1170, 150, 1232, { w: 9, prof: 'flat' }); b.line(670, 1170, 670, 1232, { w: 9, prof: 'flat' });
  const pl = [[140, 1108], [146, 1068], [200, 1056], [270, 1064], [282, 1108]]; b.fill(pl, { col: '#fbf7ee', smooth: true, L: 20 }); b.loop(pl, { w: 4.5 });
});
const up = t => NBX.eio(cl((t - T2 - 0.15) / 0.4));
mid.ink(-1.2, -0.6, b => b.disc(228, 1058, 31, { L: 20 }), { fn: t => ({ a: 1 - up(t) }), pen: false });        // a small dark head on the pillow; gone in the morning
const BL = [[262, 1112], [276, 1060], [340, 1030], [430, 1016], [520, 1040], [590, 1010], [640, 1030], [676, 1090], [688, 1150], [640, 1162], [300, 1162], [258, 1150]];
mid.ink(-1.0, 0.7, b => { b.fill(BL, { col: '#9fb08a', smooth: true, L: 80 }); b.loop(BL, { w: 6 }); b.curve([[300, 1080], [380, 1050], [470, 1052]], { w: 3, col: 'gray' }); b.curve([[540, 1066], [600, 1040], [650, 1060]], { w: 3, col: 'gray' }); b.hatch(300, 1090, 340, 50, 8, { dx: 16, dy: 10, col: 'rgba(60,80,50,0.5)' }); },
  { pivot: [470, 1162], fn: t => ({ s: 1 + 0.012 * Math.sin(t * 5) * night(t), a: 1 - up(t) }) });
const BF = [[420, 1112], [440, 1070], [520, 1050], [600, 1060], [660, 1040], [690, 1100], [700, 1190], [640, 1210], [560, 1180], [440, 1164]];
mid.ink(-1, -0.5, b => { b.fill(BF, { col: '#9fb08a', smooth: true, L: 80 }); b.loop(BF, { w: 6 }); b.curve([[470, 1090], [540, 1072], [600, 1082]], { w: 3, col: 'gray' }); b.curve([[600, 1120], [650, 1150], [660, 1190]], { w: 3, col: 'gray' }); }, { fn: t => ({ a: up(t) }), pen: false });   // thrown-back blanket
// clock on the wall
mid.ink(-0.9, 0.2, b => { b.disc(560, 620, 52, { col: '#fbf7ee', L: 20 }); b.circle(560, 620, 52, { w: 6 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; b.line(560 + Math.cos(a) * 40, 620 + Math.sin(a) * 40, 560 + Math.cos(a) * 46, 620 + Math.sin(a) * 46, { w: 2.6, prof: 'flat' }); } }, { pen: false });
mid.live((g, t) => { const h = 22 + 8 * NBX.eio(cl(t / T2)), ah = (h / 12) * 6.283 - 1.571, am = h * 6.283 - 1.571; g.strokeStyle = '#1b1b1b'; g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(560, 620); g.lineTo(560 + Math.cos(ah) * 24, 620 + Math.sin(ah) * 24); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(560, 620); g.lineTo(560 + Math.cos(am) * 38, 620 + Math.sin(am) * 38); g.stroke();
  const n = night(t);
  if (n > 0) { g.save(); g.globalAlpha = n; g.fillStyle = '#f3e7b8'; g.lineWidth = 4; g.beginPath(); g.arc(300, 640, 34, 0.6, 4.6); g.arc(284, 632, 29, 4.3, 0.9, true); g.closePath(); g.fill(); g.stroke(); g.restore(); NBX.pulse(g, 440, 1062, 60, t, { n: 2, speed: 1.1, w: 5, a: n }); }
  else NB.glow(g, 300, 640, 110, 'rgba(217,162,58,0.9)', 1);
  NB.glow(g, 245, 700, 260, 'rgba(217,162,58,0.55)', (1 - n) * 0.8);
});
// the mirror arrives with the morning
const MX = 860, MY = 900;
mid.ink(T2 - 0.2, T2 + 0.7, b => { b.disc(MX, MY, 118, { col: '#dfe7ea', L: 60 }, 166); b.circle(MX, MY, 118, { w: 9 }, 166); b.circle(MX, MY, 105, { w: 2.6, col: 'gray', prof: 'flat' }, 153); b.line(MX - 70, 1060, MX - 104, 1232, { w: 8, prof: 'flat' }); b.line(MX + 70, 1060, MX + 104, 1232, { w: 8, prof: 'flat' }); b.line(MX - 70, 800, MX - 40, 768, { w: 3, col: 'paper', prof: 'flat' }); b.line(MX - 78, 838, MX - 24, 780, { w: 3, col: 'paper', prof: 'flat' }); }, { ghost: 0 });
mid.ink(T2 + 0.9, T3, b => { b.disc(MX - 26, MY - 10, 44, { L: 20 }, 48); b.fill([[MX - 100, MY + 118], [MX - 90, MY + 66], [MX - 52, MY + 42], [MX, MY + 42], [MX + 38, MY + 66], [MX + 48, MY + 118], [MX + 24, MY + 150], [MX - 76, MY + 150]], { smooth: true, L: 30 }); }, { ghost: 0, pen: false });
mid.live((g, t) => { const a = cl((t - T2 - 1.0) / 0.3) * (1 - cl((t - T3 - 0.05) / 0.25)), LX = MX + 22, LY = MY - 12;      // the leaf he feared: sketched for a moment beside the head, then it pops, nothing there
  if (a > 0) { g.save(); g.globalAlpha = a; g.strokeStyle = '#4f7442'; g.fillStyle = 'rgba(108,143,78,0.45)'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([9, 8]); g.beginPath(); g.moveTo(LX, LY); g.lineTo(LX + 20, LY - 22); g.quadraticCurveTo(LX + 22, LY - 86, LX + 78, LY - 92); g.quadraticCurveTo(LX + 82, LY - 30, LX + 20, LY - 22); g.fill(); g.stroke(); g.restore(); }
  NBX.burst(g, LX + 50, LY - 56, 66, cl((t - T3) / 0.4), { n: 9, w: 5 });
  NBX.tag(g, 'ഇലയില്ല', 830, 600, cl((t - T3 - 0.1) / 0.25), { size: 54, free: true, to: [LX + 50, LY - 60], lineCol: 'accent' }); });
fx.live((g, t) => { const a = night(t); if (a <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = a * 0.78; g.fillStyle = '#7f8fb4'; g.fillRect(-600, -400, 2300, 2900); g.restore(); NBX.beam(g, 300, 640, 0.95, 0.5, 620, a * 0.5, '243,231,184'); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'രാത്രി മുഴുവൻ', 720, 1292, cl((t - 0.5) / 0.3) * (1 - cl((t - T2 + 0.2) / 0.3)), { size: 48 });
  NBX.tag(g, 'രാവിലെ', 250, 1292, cl((t - T2 - 0.2) / 0.3), { size: 48 });
  NBX.stamp(g, 'ആശ്വാസം!', 440, 940, t, T4, { size: 80, rot: -0.06 });
  if (t < T2) NBX.birds(g, t, { n: 0 }); else NBX.birds(g, t - T2, { n: 3, y: 500, speed: 60, a: cl((t - T2) / 0.5) });
  NBX.ticks(g, 2, 6, t);
}); };

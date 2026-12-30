// HOOK · a balance: salary notes on one pan, a small lit lantern (happiness) on the other. A second bundle lands; does the flame double? The beam cannot settle.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 431 });
const B1 = D * 0.511, TD = 0.9;
S.cam([[0, 540, 1010, 0.97], [B1, 540, 1015, 0.99, 'out'], [D, 540, 1015, 1.0]]); S.shake(TD + 0.02, 10, 0.4);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [800, 1040, 240, 260] }, NB.GOLD, 0.3, { t0: -1, dur: 0.6 }); far.wash({ e: [270, 1060, 230, 240] }, '#5f7f96', 0.2, { t0: -1, dur: 0.6 });
const PX = 540, PY = 760, ARM = 262, HANG = 300, BASE = 1320;
// beam angle (radians, + = left side down): level-ish, drops left when the second bundle lands, then keeps rocking: "two camps"
const ang = t => { const d = t - TD; let a = 0.02 * Math.sin(t * 2.2); if (d > 0) a += 0.17 * (1 - Math.exp(-d * 5) * Math.cos(d * 9)); if (t > B1) a += -0.17 * NBX.eio(cl((t - B1) / 0.5)) + 0.13 * Math.sin((t - B1) * 3.4) * cl((t - B1) / 0.4); return a; };
const pan = s => ({ pivot: [PX + s * ARM, PY], t1: -9, boil: false, fn: t => ({ dx: s * ARM * (Math.cos(ang(t)) - 1), dy: -s * ARM * Math.sin(ang(t)), rot: 0.03 * Math.sin(t * 2.2 + s) }) });
mid.ink(-0.6, 0, b => { b.curve([[-200, BASE + 4], [300, BASE - 2], [700, BASE + 2], [1280, BASE - 4]], { w: 6 }); b.hatch(330, BASE + 12, 420, 20, 9, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
mid.ink(-2.2, 0, b => {                                                     // stand: turned post on a stepped base
  b.fill([[PX - 150, BASE], [PX - 130, BASE - 34], [PX + 130, BASE - 34], [PX + 150, BASE]], { col: '#8a552c', L: 30 }); b.poly([[PX - 150, BASE], [PX - 130, BASE - 34], [PX + 130, BASE - 34], [PX + 150, BASE], [PX - 150, BASE]], { w: 7 });
  b.fill([[PX - 80, BASE - 34], [PX - 62, BASE - 66], [PX + 62, BASE - 66], [PX + 80, BASE - 34]], { col: '#b5703a', L: 20 }); b.poly([[PX - 80, BASE - 34], [PX - 62, BASE - 66], [PX + 62, BASE - 66], [PX + 80, BASE - 34]], { w: 6 });
  const post = [[PX - 20, BASE - 66], [PX - 26, BASE - 150], [PX - 12, BASE - 200], [PX - 14, PY + 60], [PX - 22, PY + 30], [PX - 10, PY + 6], [PX + 10, PY + 6], [PX + 22, PY + 30], [PX + 14, PY + 60], [PX + 12, BASE - 200], [PX + 26, BASE - 150], [PX + 20, BASE - 66]];
  b.fill(post, { col: '#b5703a', L: 60 }); b.poly(post, { w: 6 }); b.line(PX - 24, BASE - 150, PX + 24, BASE - 150, { w: 3, prof: 'flat' }); b.line(PX - 13, BASE - 200, PX + 13, BASE - 200, { w: 3, prof: 'flat' }); b.line(PX - 4, BASE - 190, PX - 4, PY + 70, { w: 2.4, prof: 'flat', col: '#f0d48a' });
  b.poly([[PX - 16, PY + 8], [PX, PY - 74], [PX + 16, PY + 8]], { w: 6 }); b.fill([[PX - 16, PY + 8], [PX, PY - 74], [PX + 16, PY + 8]], { L: 8 }); });
mid.ink(-1.8, 0, b => {                                                     // beam
  const bm = [[PX - ARM - 16, PY - 2], [PX - ARM, PY - 14], [PX - 60, PY - 22], [PX, PY - 30], [PX + 60, PY - 22], [PX + ARM, PY - 14], [PX + ARM + 16, PY - 2], [PX + ARM, PY + 8], [PX, PY + 4], [PX - ARM, PY + 8]];
  b.fill(bm, { col: '#3a3d42', L: 50 }); b.poly([...bm, bm[0]], { w: 5 }); b.disc(PX, PY - 8, 15, { col: '#c9973f', L: 6 }); b.circle(PX, PY - 8, 15, { w: 4 }); for (const s of [-1, 1]) b.circle(PX + s * ARM, PY, 12, { w: 5 }); },
  { pivot: [PX, PY - 8], t1: -9, boil: false, fn: t => ({ rot: -ang(t) }) });
const dish = (b, x) => { for (const s of [-1, 0, 1]) b.poly([[x, PY + 10], [x + s * 128, PY + HANG]], { w: 3, prof: 'flat' }); const d = [[x - 150, PY + HANG - 4], [x - 110, PY + HANG + 34], [x - 40, PY + HANG + 48], [x + 40, PY + HANG + 48], [x + 110, PY + HANG + 34], [x + 150, PY + HANG - 4]];
  b.fill(d, { col: '#c9973f', smooth: false, L: 30 }); b.curve(d, { w: 7 }); b.arc(x, PY + HANG - 4, 150, 0, 6.2832, { w: 5 }, 16); b.curve([[x - 96, PY + HANG + 26], [x - 30, PY + HANG + 38], [x + 40, PY + HANG + 38]], { w: 3, prof: 'flat', col: '#f0d48a' }); };
const LXp = PX - ARM, RXp = PX + ARM, PL = pan(-1), PR = pan(1);
mid.ink(-1.4, 0, b => { dish(b, LXp); NBX.notes(b, LXp, PY + HANG - 40, 0.8, { rot: -0.05 }); }, PL);
let LA; mid.ink(-1.2, 0, b => { dish(b, RXp); LA = NBX.lantern(b, RXp, PY + HANG - 2, 1.05); }, PR);
// the second bundle: falls onto the first at TD, then rides the pan
mid.ink(0, 0.05, b => NBX.notes(b, LXp + 14, PY + HANG - 96, 0.8, { rot: 0.07 }), { pivot: [LXp, PY], t1: -9, ghost: 0, pen: false, boil: false, fn: t => { const u = cl((t - TD + 0.45) / 0.45), m = PL.fn(t); return { dx: m.dx, dy: m.dy - 520 * (1 - u * u), rot: m.rot + 0.5 * (1 - u), a: cl((t - TD + 0.45) / 0.1) }; } });
mid.live((g, t) => { const k = 1 + 0.12 * Math.sin(t * 3.1); NBX.flame(g, LA.flame[0], LA.flame[1], 1.25 * k, t, { glow: 230 }); }, PR);
mid.live((g, t) => {
  NBX.tag(g, 'ശമ്പളം', LXp, 1230, cl((t + 0.2) / 0.3), { size: 50 }); NBX.tag(g, 'സന്തോഷം', RXp, 1230, cl((t - 0.3) / 0.3), { size: 50 });
  NBX.burst(g, LXp, PY + HANG - 70, 150, cl((t - TD) / 0.4), { n: 10, w: 6 });
  NBX.write(g, '?', RXp - 150, PY + HANG - 60 - ARM * Math.sin(ang(t)), cl((t - TD - 0.9) / 0.3) * (1 - cl((t - B1 - 0.1) / 0.2)) , { size: 140, font: 'Baloo, Inter', weight: 800, col: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  if (t < B1 + 0.9) NBX.stamp(g, 'ഇരട്ടി', 300, 728, t, TD + 0.25, { size: 64, rot: -0.08 });
  NBX.stamp(g, 'രണ്ട് തട്ടിൽ!', 345, 728, t, B1 + 0.9, { size: 52, rot: -0.05 });
  NBX.ticks(g, 0, 6, t);
}); };

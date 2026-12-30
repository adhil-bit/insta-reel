// The chitty date: a wall calendar with the day ringed in red, the collector's bicycle rolls up to the step and its bell rings; coins stack up beside the box.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 313 });
const B1 = D * 0.328, B2 = D * 0.641, B3 = D * 0.84;
S.cam([[0, 480, 1000, 1.02], [B1 + 0.9, 575, 1000, 0.92], [D, 585, 1000, 0.94]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [260, 900, 230, 250] }, '#8fa07a', 0.22, { t0: 0, dur: 0.8 }); far.wash({ e: [740, 1150, 320, 200] }, NB.GOLD, 0.2, { t0: B1, dur: 1 });
mid.ink(-0.5, 0.2, b => { b.curve([[-200, 1326], [300, 1320], [700, 1324], [1280, 1318]], { w: 6 }); b.hatch(520, 1334, 460, 22, 10, { dx: 26, dy: 4, col: 'gray' }); b.line(-200, 1296, 470, 1292, { w: 2.4, prof: 'flat', col: 'gray' });
  b.curve([[250, 690], [258, 700], [250, 712]], { w: 5 }); b.poly([[250, 700], [190, 748]], { w: 2.6, prof: 'flat' }); b.poly([[250, 700], [310, 748]], { w: 2.6, prof: 'flat' }); }, { pen: false });
let C; mid.ink(-1.0, 0.3, b => { C = NBX.calendar(b, 250, 900, 1.0, { head: 'തീയതി', big: 5, rot: 0.015 }); }, { pivot: [250, 700], sway: 0.006, hz: 0.3, t1: -1 });
// the chitty box under the calendar (same box as the hook), closed
mid.ink(-0.4, 0.7, b => { b.push(180, 1320, 0.62);
  b.fill([[-170, -190], [170, -190], [170, 0], [-170, 0]], { col: '#b5703a', a: 0.88, L: 60 }); b.fill([[-170, -190], [-128, -238], [212, -238], [170, -190]], { col: '#cf955a', L: 30 }); b.fill([[170, -190], [212, -238], [212, -48], [170, 0]], { col: '#8a552c', L: 30 });
  b.poly([[-170, -190], [170, -190], [170, 0], [-170, 0], [-170, -190]], { w: 7 }); b.poly([[-170, -190], [-128, -238], [212, -238], [170, -190]], { w: 6 }); b.poly([[212, -238], [212, -48], [170, 0]], { w: 6 });
  b.line(-166, -126, 166, -126, { w: 3, prof: 'flat' }); b.line(-166, -62, 166, -62, { w: 3, prof: 'flat' });
  for (const x of [-118, 118]) b.box(x - 13, -190, 26, 190, { L: 14 }); b.fill([[-34, -222], [52, -222], [60, -208], [-26, -208]], { L: 8 }); NBX.padlock(b, 0, -86, 0.66); b.pop(); });
// the bicycle: frame is cached ink, wheels are live so the spokes can turn
const R = 118, GY = 1322, roll = t => 560 * (1 - NBX.eout(cl((t - B1) / 1.5))), bm = { pivot: [740, GY], t1: 0, ghost: 0, fn: t => ({ dx: roll(t) - 45, a: cl((t - B1 + 0.05) / 0.1) }) };
mid.live((g, t) => { g.strokeStyle = NB.style.ink; g.lineCap = 'round'; const a = -roll(t) / R;
  for (const cx of [575, 905]) { g.lineWidth = 9; g.beginPath(); g.arc(cx, GY - R, R, 0, 6.2832); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.arc(cx, GY - R, R - 12, 0, 6.2832); g.stroke();
    g.lineWidth = 2; for (let i = 0; i < 14; i++) { const q = a + i / 14 * 6.2832; g.beginPath(); g.moveTo(cx, GY - R); g.lineTo(cx + Math.cos(q) * (R - 12), GY - R + Math.sin(q) * (R - 12)); g.stroke(); } g.fillStyle = NB.style.ink; g.beginPath(); g.arc(cx, GY - R, 11, 0, 6.2832); g.fill(); } }, bm);
mid.ink(B1, B1 + 0.1, b => { const y = GY - R;                        // frame, facing left
  b.poly([[575, y], [640, y - 190]], { w: 8 }); b.poly([[640, y - 190], [818, y - 176], [740, y], [640, y - 190]], { w: 9 }); b.poly([[740, y], [905, y], [818, y - 176]], { w: 7 }); b.poly([[818, y - 176], [826, y - 214]], { w: 8 });
  b.fill([[786, y - 232], [868, y - 228], [874, y - 212], [800, y - 208]], { smooth: true, L: 10 });                                          // saddle
  b.poly([[640, y - 190], [628, y - 252]], { w: 8 }); b.curve([[676, y - 262], [630, y - 256], [590, y - 250], [574, y - 226]], { w: 8 }); b.poly([[676, y - 262], [706, y - 258]], { w: 12 });   // handlebar
  b.disc(610, y - 268, 17, { col: '#c9ccd2', L: 6 }); b.circle(610, y - 268, 17, { w: 4 }); b.disc(610, y - 268, 4, { L: 3 });                    // the bell
  b.disc(740, y, 26, { col: 'paper', L: 6 }); b.circle(740, y, 26, { w: 5 }); b.poly([[740, y], [770, y + 44]], { w: 7 }); b.poly([[756, y + 46], [790, y + 42]], { w: 8 });   // chainwheel and pedal
  b.curve([[560, y - 134], [600, y - 150], [650, y - 120]], { w: 5 }); b.curve([[850, y - 130], [905, y - 142], [960, y - 110]], { w: 5 });                                    // mudguards
  b.poly([[826, y - 176], [960, y - 172]], { w: 6 }); b.poly([[940, y - 172], [905, y]], { w: 4 });                                              // carrier
  b.fill([[846, y - 236], [948, y - 232], [950, y - 178], [848, y - 180]], { col: '#6f8fa6', L: 14 }); b.poly([[846, y - 236], [948, y - 232], [950, y - 178], [848, y - 180], [846, y - 236]], { w: 5 }); b.line(856, y - 222, 940, y - 219, { w: 2.4, prof: 'flat', col: 'paper' }); b.box(880, y - 214, 34, 20, { col: '#fbf7ee', L: 5 });   // the collection ledger
}, bm);
mid.live((g, t) => {
  NBX.ring(g, C.num[0], C.num[1] - 50, 96, 88, cl((t - B1 + 0.15) / 0.4), { w: 9 });
  const ring = cl((t - B1 - 1.3) / 0.2) * (1 - cl((t - B2 - 0.9) / 0.3)); if (ring > 0) { NBX.soundWaves(g, 551, GY - R - 280, t, { a: ring, r: 110, ang: -2.3 }); NBX.soundWaves(g, 551, GY - R - 280, t + 0.4, { a: ring * 0.7, r: 80, ang: -0.6 }); }
  NBX.tag(g, 'ചിട്ടി', 190, 1125, cl((t - 0.5) / 0.3), { size: 50 });
  NBX.tag(g, 'പിരിവുകാരൻ', 730, 790, cl((t - B1 - 1.0) / 0.3), { size: 46, to: [840, 985] });
  const pc = cl((t - B2 - 0.05) / 0.6); if (pc > 0 && pc < 1) { const e = NBX.eio(pc); NBX.coin(g, NBX.mix(300, 850, e), NBX.mix(1190, 1000, e) - 230 * Math.sin(Math.PI * e), 28, t * 9); }   // no excuse: the instalment goes into the ledger
  NBX.burst(g, 852, 996, 70, cl((t - B2 - 0.6) / 0.35), { n: 9, w: 5 });
  const tk = cl((t - B2 - 0.65) / 0.3); if (tk > 0) { g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 13; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(322, 1010); g.lineTo(322 + 24 * Math.min(1, tk * 2.5), 1010 + 26 * Math.min(1, tk * 2.5)); if (tk > 0.4) g.lineTo(346 + 50 * (tk - 0.4) / 0.6, 1036 - 74 * (tk - 0.4) / 0.6); g.stroke(); g.restore(); }
  for (let i = 0; i < 6; i++) { const u = cl((t - B3 - i * 0.12) / 0.45); if (u <= 0) continue; const e = NBX.eout(u); NBX.coin(g, 362, 1296 - i * 17 - 260 * (1 - e), 30, 1.3, { a: Math.min(1, u * 4) }); }   // the stack beside the box grows
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.ticks(g, 2, 6, t);
}); };

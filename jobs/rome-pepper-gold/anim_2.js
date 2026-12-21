// The trade: pepper vine and sacks on the Kerala side, a Roman buyer on the other; a sack slides across, coins fly back.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 73, wipeOut: true, wipeDur: 0.13 });
const TX = D * 0.4; S.cam([[0, 500, 1050, 1.02], [D, 580, 1060, 1.09]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1000, 480, 300] }, NB.GOLD, 0.2, { t0: 0, dur: 1 }); far.ridge(1120, 80, 'rgba(70,100,80,0.26)', { seed: 5 });
mid.ink(-0.4, 0.4, b => NBX.ground(b, -200, 1280, 1342, { tufts: 6 }), { pen: false });
mid.ink(-1.8, 0.5, b => NBX.pepperVine(b, 150, 1340, 1.0, { h: 480 }), { pivot: [150, 1340], sway: 0.008, hz: 0.4 });
mid.ink(-0.6, 0.8, b => { NBX.sack(b, 270, 1340, 0.95, { open: true }); NBX.sack(b, 360, 1342, 0.8); });
mid.ink(0.9, 1.6, b => NBX.person(b, 460, 1340, 300, { pose: 'hold' }), { pivot: [460, 1340], breathe: 0.01, hz: 0.45 });
mid.ink(1.1, 1.9, b => NBX.person(b, 880, 1340, 320, { pose: 'hold', kind: 'toga', flip: true }), { pivot: [880, 1340], breathe: 0.01, hz: 0.4 });
const sl = t => NBX.eio(cl((t - TX) / 1.1));
mid.ink(1.2, 1.9, b => NBX.sack(b, 560, 1340, 0.9, { open: true }), { pivot: [560, 1340], t1: 0, fn: t => ({ dx: 170 * sl(t), rot: 0.05 * Math.sin(sl(t) * 9) }) });
mid.live((g, t) => { for (let i = 0; i < 8; i++) { const u = cl((t - TX - 0.5 - i * 0.16) / 0.9); if (u <= 0 || u >= 1) continue; const x = 800 - 330 * u, y = 1150 - 200 * Math.sin(Math.PI * u) + 60 * u; NBX.coin(g, x, y, 26, t * 7 + i, { sym: '', col: i % 3 === 2 ? '#c9ccd2' : '#d9a23a' }); }
  NBX.tag(g, 'കറുത്ത പൊന്ന്', 330, 1010, cl((t - D * 0.25) / 0.3), { to: [290, 1190], size: 46 });
  NBX.tag(g, 'സ്വർണം · വെള്ളി', 780, 900, cl((t - TX - 0.6) / 0.3), { size: 46, lineCol: 'accent' }); });
mid.ink(TX + 1.6, TX + 2.3, b => { NBX.coins(b, 500, 1425, 0.6, { n: 4, sym: '' }); NBX.coins(b, 580, 1428, 0.6, { n: 3, sym: '', col: '#c9ccd2' }); }, { ghost: 0, pen: false });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };

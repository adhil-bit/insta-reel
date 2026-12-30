// TWIST · the green fades to ink; the boy fades from the page; the girl learns letters; across a river she points to a land of twilight with no sun.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#5f8f58', INK = '#2b2420', B = [0, 0.104, 0.329, 0.53, 0.726].map(x => x * D), GY = 1332;
function kid(b, x, y, h, o = {}) { const sk = o.skin ?? SAGE; b.push(x, y, h / 300, 0, o.flip ? -1 : 1);
  b.line(-16, -80, -18, -4, { w: 15, col: sk, prof: 'flat' }); b.line(16, -80, 19, -4, { w: 15, col: sk, prof: 'flat' }); b.line(-18, -2, -2, -2, { w: 7, col: sk, prof: 'tip' }); b.line(19, -2, 35, -2, { w: 7, col: sk, prof: 'tip' });
  b.curve([[-30, -228], [-44, -172], [-40, -124]], { w: 13, col: sk, prof: 'root', amp: .8 }); b.curve([[30, -228], [44, -172], [40, -124]], { w: 13, col: sk, prof: 'root', amp: .8 });
  const tn = o.girl ? [[-30, -240], [30, -240], [58, -58], [-58, -58]] : [[-32, -240], [32, -240], [42, -92], [-42, -92]]; b.fill(tn, { col: '#f4ecd8', L: 30 }); b.poly([...tn, tn[0]], { w: 4.5 }); b.line(-36, -150, 36, -150, { w: 3, prof: 'flat' });
  if (o.girl) { b.disc(0, -280, 31, { L: 10 }); b.fill([[-31, -282], [31, -282], [37, -206], [-37, -206]], { L: 10 }); } else b.disc(0, -282, 29, { L: 10 }, 23);
  b.disc(0, -266, 25, { col: sk, L: 12 }, 27); b.pop(); }
function bare(b, x, y, s, f = 1) { b.push(x, y, s, 0, f); b.curve([[0, 0], [4, -90], [-4, -180]], { w: 12, prof: 'root', col: '#4a4660' }); for (const [y0, dx, dy] of [[-80, 60, -70], [-110, -56, -60], [-150, 44, -64], [-170, -36, -50]]) { b.curve([[0, y0], [dx * .6, y0 + dy * .4], [dx, y0 + dy]], { w: 6, prof: 'tip', col: '#4a4660' }); b.curve([[dx * .6, y0 + dy * .45], [dx * .9, y0 + dy * .5], [dx * 1.3, y0 + dy * .8]], { w: 3.5, prof: 'tip', col: '#4a4660' }); } b.pop(); }
const S = NBX.scene({ seed: 84, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 440, 1100, 1.32], [B[3] + 0.6, 455, 1090, 1.26], [B[4] + 1.3, 765, 1035, 1.0], [D, 780, 1035, 1.03]]);
const far = S.layer(0.5), mid = S.layer(1);
const fade = t => cl((t - B[1]) / 1.9), boyA = t => 1 - 0.9 * NBX.eio(cl((t - B[2]) / 1.3));
mid.wash({ e: [440, 1120, 250, 280] }, NB.GREEN, 0.36, { t0: -0.5, dur: 0.6, m: { fn: t => ({ a: 1 - fade(t) }) } });
mid.wash({ e: [1080, 1030, 380, 330] }, '#77708f', 0.42, { t0: B[4] - 0.3, dur: 1.4, blur: 26 });
mid.wash({ p: [[712, GY + 14], [838, GY + 14], [880, 1470], [680, 1470]] }, NB.BLUE, 0.42, { t0: 0, dur: 1, blur: 10 });
far.ridge(1150, 90, 'rgba(84,78,112,0.3)', { seed: 15, freq: 210, t0: B[4] - 0.2, dur: 1.2 });
mid.ink(-0.4, 0.3, b => { b.curve([[-300, GY + 2], [300, GY - 2], [690, GY + 2], [712, GY + 26], [720, 1440]], { w: 7 }); b.curve([[838, 1440], [842, GY + 26], [860, GY + 2], [1150, GY - 3], [1500, GY + 3]], { w: 7 }); for (const x of [90, 230, 610]) for (const d of [-9, 0, 9]) b.curve([[x + d * .4, GY], [x + d * .7, GY - 16], [x + d * 1.5, GY - 28]], { w: 3, prof: 'tip', amp: .5 }); }, { pen: false });
mid.live((g, t) => { g.strokeStyle = 'rgba(40,60,80,0.5)'; g.lineCap = 'round'; for (let r = 0; r < 3; r++) { g.lineWidth = 5 - r; g.beginPath(); for (let x = 722; x <= 836; x += 8) { const y = GY + 20 + r * 34 + Math.sin(x / 22 + t * (2.4 - r * .4) + r * 2) * 5; x === 722 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); } });
mid.ink(-0.5, 0.25, b => kid(b, 380, GY, 340, { girl: true }), { pivot: [380, GY], t1: 0, breathe: 0.008, hz: 0.4, fn: t => ({ a: 1 - fade(t) }) });
mid.ink(-2, -1, b => kid(b, 380, GY, 340, { girl: true, skin: INK }), { pivot: [380, GY], t1: 0, ghost: 0, breathe: 0.008, hz: 0.4, fn: t => ({ a: fade(t) }) });
mid.ink(-0.4, 0.3, b => kid(b, 548, GY + 2, 300, {}), { pivot: [548, GY], t1: 0, breathe: 0.008, hz: 0.36, fn: t => ({ a: (1 - fade(t)) * boyA(t) }) });
mid.ink(-2, -1, b => kid(b, 548, GY + 2, 300, { skin: INK }), { pivot: [548, GY], t1: 0, ghost: 0, breathe: 0.008, hz: 0.36, fn: t => ({ a: fade(t) * boyA(t) }) });
mid.ink(B[2] + 0.5, B[2] + 1.5, b => { b.loop([[512, 1330], [504, 1180], [520, 1070], [548, 1036], [576, 1070], [592, 1180], [584, 1330]], { w: 3.5, col: 'gray', dash: [4, 14] }); }, { ghost: 0, pen: false });
mid.ink(B[4] + 0.1, B[4] + 1.2, b => { b.curve([[860, 1250], [960, 1180], [1080, 1210], [1200, 1150], [1400, 1200]], { w: 5, col: '#4a4660' }); b.curve([[900, 1290], [1040, 1262], [1240, 1284], [1420, 1260]], { w: 3.5, col: 'gray' }); bare(b, 960, GY, 0.9); bare(b, 1150, GY, 1.15, -1); bare(b, 1290, GY - 2, 0.75);
  b.arc(1060, 850, 78, -1.7, 4.75, { w: 5, col: 'gray', dash: [10, 14] }); for (const [x, y] of [[900, 760], [1180, 720], [1250, 900], [960, 940]]) { b.line(x - 8, y, x + 8, y, { w: 2.5, prof: 'flat', col: 'gray' }); b.line(x, y - 8, x, y + 8, { w: 2.5, prof: 'flat', col: 'gray' }); } }, { ghost: 0 });
mid.live((g, t) => {
  for (let i = 0; i < 5; i++) { const u = cl((t - B[2] - 0.2 - i * 0.35) / 2.4); if (u <= 0 || u >= 1) continue; const x = 500 + i * 26 + Math.sin(u * 9 + i) * 34, y = 880 + u * 440; g.save(); g.translate(x, y); g.rotate(u * 5 + i); g.globalAlpha = Math.min(1, (1 - u) * 4, u * 6) * 0.8; g.fillStyle = i % 2 ? '#a9773c' : '#8a8f5a'; g.beginPath(); g.ellipse(0, 0, 15, 7, 0, 0, 6.3); g.fill(); g.restore(); }
  const L = [['A', 280, 1020], ['B', 245, 925], ['C', 300, 838]]; g.font = '800 84px Baloo, Inter'; g.textAlign = 'center'; L.forEach(([ch, x, y], i) => { const u = cl((t - B[3] - 0.15 - i * 0.3) / 0.5); if (u <= 0) return; g.save(); g.globalAlpha = u * (1 - cl((t - B[4] - 0.6) / 0.6)); g.fillStyle = i === 1 ? '#c2412d' : INK; g.translate(x, y + (1 - NBX.eout(u)) * 50 + Math.sin(t * 1.6 + i) * 6); g.rotate((i - 1) * 0.12); g.fillText(ch, 0, 0); g.restore(); });
  NBX.arrow(g, [[450, 960], [640, 800], [880, 930]], cl((t - B[4]) / 0.9), { w: 8, head: 32 });
  NBX.cross(g, 1060, 850, 56, cl((t - B[4] - 1.2) / 0.4), { w: 12 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'പച്ച നിറം മാഞ്ഞു', 560, 720, cl((t - B[1] - 0.9) / 0.3) * (1 - cl((t - B[3]) / 0.3)), { size: 50 });
  NBX.tag(g, 'ഇംഗ്ലീഷ്', 640, 720, cl((t - B[3] - 0.5) / 0.3) * (1 - cl((t - B[4]) / 0.3)), { size: 54, lineCol: 'accent' });
  NBX.tag(g, 'സൂര്യനില്ല', 760, 690, cl((t - B[4] - 1.4) / 0.3), { size: 60, lineCol: 'accent' });
  NBX.ticks(g, 3, 6, t);
}); };

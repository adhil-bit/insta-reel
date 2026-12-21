// She scrolls the old chats again and again; each pass makes the storm cloud bigger. Morning: the friend steps off a bus with one line, and the cloud pops.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 223, wipeOut: true, wipeDur: 0.13 });
const AM = D * 0.58; S.cam([[0, 480, 1050, 1.05], [AM, 500, 1050, 1.03], [D, 580, 1050, 1.0]]); S.shake(AM + 0.9, 10, 0.35);
const back = S.layer(0.7), mid = S.layer(1);
NBX.backdrop(back, '#8f9fd0', '#c9b8e0', 1380, { top: 640, bottom: 1470, t0: 0 });
back.wash({ r: [-400, 590, 1900, 800] }, '#f6d9a0', 0.75, { t0: AM, dur: 1.2, blur: 30, flat: true });
mid.ink(-0.3, 0.3, b => b.line(-200, 1380, 1280, 1380, { w: 6 }), { pen: false });
mid.ink(AM, AM + 0.7, b => { b.fill([[690, 1340], [690, 1160], [715, 1135], [980, 1135], [1000, 1170], [1000, 1340]], { col: '#c2412d' }); b.poly([[720, 1340], [720, 1160], [745, 1135], [1010, 1135], [1030, 1170], [1000, 1340], [690, 1340]], { w: 7 }); for (let i = 0; i < 3; i++) { b.box(714 + i * 92, 1166, 70, 66, { col: '#cfe6f2' }); b.rect(714 + i * 92, 1166, 70, 66, { w: 4 }); } for (const wx of [760, 930]) { b.disc(wx, 1348, 34, {}); b.disc(wx, 1348, 12, { col: 'paper' }); } }, { ghost: 0 });
mid.live((g, t) => { const w = cl(t / AM), pop = cl((t - AM - 0.9) / 0.3), P = NBX.pal(g, 300, 1380, 320, t, { pose: pop > 0 ? 'cheer' : 'phone', mood: pop > 0 ? 0.9 : 0.2 - 1.2 * w, shirt: '#b58ad0', sad: true, bottom: 'skirt', bottomCol: '#5a4a9a', hair: 'long' });
  if (pop <= 0) { NBX.miniPhone(g, P.hand[0] + 6, P.hand[1] - 34, 0.8, { col: '#2a9d8f' }); for (let i = 0; i < 4; i++) { const ph = (t * 1.3 + i / 4) % 1; g.fillStyle = i % 2 ? '#dcebd0' : '#ffffff'; g.strokeStyle = '#2b2420'; g.lineWidth = 3; g.globalAlpha = Math.sin(Math.PI * ph); g.beginPath(); g.roundRect(430 + (i % 2) * 30, 1150 - ph * 260, 130, 40, 12); g.fill(); g.stroke(); } g.globalAlpha = 1; }
  const r = (60 + 150 * w) * (1 - pop); if (r > 4) { g.fillStyle = 'rgba(60,62,90,0.85)'; g.strokeStyle = '#2b2420'; g.lineWidth = 6; for (const [dx, dy, k] of [[-0.6, 0.1, 0.6], [0, -0.2, 0.8], [0.6, 0.1, 0.6], [0, 0.25, 0.7]]) { g.beginPath(); g.arc(310 + dx * r, 800 + dy * r + Math.sin(t * 2) * 4, r * k, 0, 6.283); g.fill(); } g.strokeStyle = '#f6d24a'; g.lineWidth = 7; if (Math.sin(t * 9) > 0.6) { g.beginPath(); g.moveTo(320, 830); g.lineTo(296, 880); g.lineTo(326, 880); g.lineTo(304, 930); g.stroke(); } }
  NBX.burst(g, 310, 800, 260, cl((t - AM - 0.9) / 0.45), { n: 16, col: '#d9a23a' });
  NBX.pal(g, 640, 1380, 310, t + 1, { pose: 'wave', mood: 0.8, shirt: '#d9a23a', bottom: 'pants', hair: 'bun', flip: true, a: cl((t - AM - 0.3) / 0.3) });
  NBX.bubbles(g, [{ x: 450, y: 900, w: 430, h: 92, t0: AM + 0.7, side: 'r', text: 'ഞാൻ ബസ്സിൽ ആയിരുന്നു!', size: 34, col: '#dcebd0' }], t);
  NBX.tag(g, 'വീണ്ടും… വീണ്ടും…', 600, 760, cl((t - 0.8) / 0.3) * (1 - cl((t - AM) / 0.3)), { size: 44 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };

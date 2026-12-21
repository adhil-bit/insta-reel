// Closing question: a fresh "1 January" page and an empty note with a blinking pencil line; the year rolls in; chat bubbles reply.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 106 });
S.cam([[0, 540, 1080, 1.1], [D, 540, 1060, 1.0]]);
const back = S.layer(0.5), mid = S.layer(1);
back.wash({ e: [540, 1080, 460, 320] }, NB.GOLD, 0.24, { t0: 0, dur: 1 });
back.live((g, t) => { for (let i = 0; i < 4; i++) { const k = t / 2 + i * 0.3, p = k % 1; NBX.firework(g, 200 + ((i * 251 + Math.floor(k) * 131) % 700), 840 + (i % 2) * 60, 90, p, { rot: i, rise: 160, col: '#d9a23a', col2: '#c2412d' }); } });
mid.ink(-0.6, 0.8, b => NBX.calendar(b, 300, 1130, 1.0, { head: 'ജനുവരി', big: 1, rot: -0.04 }), { pivot: [300, 980], sway: 0.012, hz: 0.4 });
mid.ink(0.4, 1.3, b => { b.box(520, 960, 400, 380, { col: '#fbf7ee', L: 50 }); b.rect(520, 960, 400, 380, { w: 7 }); for (let i = 0; i < 4; i++) b.line(556, 1070 + i * 66, 884, 1070 + i * 66, { w: 2.6, prof: 'flat', col: 'gray' }); }, { pivot: [720, 1150], bob: 4, hz: 0.35 });
mid.live((g, t) => { g.fillStyle = NB.style.accent; if (Math.sin(t * 6) > 0) g.fillRect(560, 1026, 5, 40);
  NBX.bubbles(g, [{ x: 560, y: 1150, w: 300, h: 80, t0: D * 0.5, text: 'ദിവസവും നടക്കും', size: 32 }, { x: 600, y: 1250, w: 220, h: 76, t0: D * 0.66, side: 'r', typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '2027', 720, 1040, cl((t - 0.5) / 1.0), { size: 70, col: 'accent' });
  const w = NBX.write(g, 'നിങ്ങളുടെ റെസല്യൂഷൻ?', 540, 720, cl((t - D * 0.1) / 0.7), { size: 72, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 750, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };

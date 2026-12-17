// recipe "Phone Question": the closing question arrives as a chat. The phone buzzes on every bubble; a crowd waits behind.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 26, wipeIn: true });
S.cam([[0, 540, 1030, 1.1], [D, 540, 1030, 1.0]]);
const back = S.layer(0.5), mid = S.layer(1);
back.wash({ e: [540, 1040, 470, 330] }, NB.GOLD, 0.22, { t0: 0, dur: 1 });
back.ink(0.1, 1.0, b => NBX.crowd(b, -40, 1120, 1440, 8, 250, { col: 'gray' }), { pivot: [540, 1440], bob: 5, hz: 0.5, pen: false });
const T = [0.5, D * 0.3, D * 0.46, D * 0.62];
const m = { pivot: [540, 1070], sway: 0.008, bob: 4, hz: 0.4, t1: 0.9, fn: t => ({ rot: T.reduce((r, t0) => r + (t > t0 ? 0.035 * Math.sin((t - t0) * 55) * Math.exp(-(t - t0) * 9) : 0), 0) }) };
mid.ink(-0.4, 0.8, b => NBX.phone(b, 540, 1070, 1.0), m);
mid.live((g, t) => NBX.bubbles(g, [
  { x: 402, y: 830, w: 240, h: 72, t0: T[0], text: 'ഒരക്കത്തിന് പോയി!', size: 30 },
  { x: 428, y: 932, w: 250, h: 72, t0: T[1], side: 'r', text: 'എനിക്കും!', size: 32 },
  { x: 402, y: 1034, w: 240, h: 72, t0: T[2], text: 'എനിക്കും പറ്റി', size: 30 },
  { x: 428, y: 1140, w: 250, h: 84, t0: T[3], side: 'r', typing: D * 0.14, text: 'നിങ്ങൾക്കോ?', size: 38, col: '#f3c4ba' }], t), m);
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'കമന്റിൽ പറയൂ', 540, 660, cl((t - D * 0.7) / 0.5), { size: 66, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.ticks(g, 5, 6, t);
}); };

// On the quay: crates come off the ship, and out of the open chest float not goods but words, one bubble after another.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 213, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1060, 1.02], [D, 540, 1040, 1.07]]);
const sky = S.layer(0.3), mid = S.layer(1);
NBX.backdrop(sky, '#bfe0ee', '#e9d49a', 1330, { top: 640, bottom: 1470, t0: 0 }); sky.wash({ r: [-300, 1150, 1700, 180] }, '#5fa3c4', 0.8, { t0: 0, dur: 0.6, blur: 14, flat: true });
sky.ink(0.2, 1.2, b => NBX.ship(b, 200, 1250, 0.55), { pivot: [200, 1250], bob: 5, sway: 0.02, hz: 0.4, pen: false });
mid.ink(-0.4, 0.3, b => b.line(-200, 1332, 1280, 1332, { w: 6 }), { pen: false });
mid.ink(0.3, 1.2, b => { for (const [x, y, w] of [[330, 1332, 110], [450, 1332, 90], [380, 1240, 96]]) { b.box(x - w / 2, y - w * 0.85, w, w * 0.85, { col: '#b5803a' }); b.rect(x - w / 2, y - w * 0.85, w, w * 0.85, { w: 6 }); b.line(x - w / 2, y - w * 0.85, x + w / 2, y, { w: 3, prof: 'flat' }); } });
let C; mid.ink(0.8, 1.6, b => { C = NBX.chest(b, 600, 1332, 0.8); }, { pivot: [600, 1332], fn: t => ({ rot: 0.012 * Math.sin(t * 12) }) });
const WORDS = [['mesa', 0], ['janela', 1], ['cadeira', 2], ['chave', 3], ['copo', 4]], T0 = D * 0.3;
mid.live((g, t) => { NBX.pal(g, 860, 1332, 300, t, { pose: 'hold', mood: 0.7, shirt: '#7a3a4a', bottom: 'pants', bottomCol: '#3d4a6a', hair: 'cap', capCol: '#2b2420', flip: true }); NBX.pal(g, 160, 1420, 250, t + 1, { pose: t > T0 ? 'cheer' : 'down', mood: 0.8, shirt: '#d9a23a', bottom: 'mundu' });
  WORDS.forEach(([w, i]) => { const ti = T0 + i * (D * 0.1), u = cl((t - ti) / 1.6); if (u <= 0) return; const x = 600 + (i - 2) * 105 * NBX.eout(u), y = 1150 - 330 * NBX.eout(u) + Math.sin(t * 2 + i) * 8 - (i % 2) * 70 * NBX.eout(u); NBX.bubbles(g, [{ x: x - 90, y: y - 36, w: 180, h: 72, t0: ti, text: w, size: 36, font: 'Baloo, Inter', weight: 800, col: ['#f7c9bd', '#dcebd0', '#fbe6a8', '#cfe3f2', '#e6d4f0'][i] }], t); });
  NBX.burst(g, 600, 1130, 200, cl((t - T0) / 0.5), { n: 14, col: '#d9a23a' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'വാക്കുകളും!', 560, 1425, t, D * 0.78, { size: 84, rot: -0.05 }); NBX.ticks(g, 2, 6, t); }); };

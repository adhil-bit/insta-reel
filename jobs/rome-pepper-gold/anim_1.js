// Postcard Pan: a Roman ship rides the monsoon swell toward a palm shore; rain slants across; the port's name appears.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 72 });
S.cam([[0, 470, 1040, 1.04], [D, 610, 1030, 1.1]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [420, 720, 380, 80] }, '#55595f', 0.4, { t0: 0, dur: 0.8, blur: 24, m: { drift: 30, hz: 0.2 } });
far.ridge(1150, 80, 'rgba(70,100,80,0.32)', { seed: 12, freq: 240 });
far.ink(0.4, 1.4, b => { NBX.palm(b, 900, 1170, 0.5, { lean: 40 }); NBX.palm(b, 990, 1172, 0.58, { lean: 50, flip: true }); NBX.palm(b, 820, 1172, 0.4, { lean: 40 }); NBX.house(b, 1080, 1175, 0.34); }, { pivot: [930, 1172], sway: 0.016, hz: 0.6, pen: false });
far.live((g, t) => NBX.tag(g, 'മുസിരിസ്', 900, 890, cl((t - D * 0.45) / 0.3), { to: [930, 1000], size: 48, lineCol: 'accent' }));
mid.wash({ r: [-300, 1250, 1700, 240] }, NB.BLUE, 0.4, { t0: 0.2, dur: 1.2, blur: 22 });
const sx = t => -240 + 240 * NBX.eout(cl(t / (D * 0.85))), sm = { pivot: [450, 1300], sway: 0.035, bob: 12, hz: 0.5, fn: t => ({ dx: sx(t) }), t1: 0 };
mid.ink(-0.8, 0.9, b => NBX.ship(b, 450, 1300, 1.0), sm);
mid.live((g, t) => { g.strokeStyle = 'rgba(40,60,80,0.55)'; g.lineCap = 'round';                // monsoon swell: three rolling wave lines
  for (let r = 0; r < 3; r++) { g.lineWidth = 6 - r; g.beginPath(); for (let x = -200; x <= 1300; x += 20) { const y = 1300 + r * 52 + Math.sin(x / 70 + t * (2.2 - r * 0.4) + r * 2) * (16 - r * 3); x === -200 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  NBX.water(g, -200, 1300, 1290, 1440, t, { n: 16, a: 0.8 }); NBX.rain(g, t, { a: 0.55, n: 46 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '2000 വർഷം മുമ്പ്', 540, 720, cl((t - 0.3) / 1.2), { size: 80, col: 'accent', font: 'Baloo, Noto' });
  NBX.tag(g, 'മൺസൂൺ കാറ്റ്', 300, 830, cl((t - D * 0.25) / 0.3), { size: 44 });
  NBX.arrow(g, [[440, 830], [560, 800], [680, 840]], cl((t - D * 0.3) / 0.5), { w: 8 });
  NBX.ticks(g, 1, 6, t);
}); };

// Why: familiar things feel safe to the brain (a shield lights up on it), which is why the same poster stands on board after board down the road.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 135 });
const SH = D * 0.3, AD = D * 0.5; S.cam([[0, 420, 1040, 1.08], [AD, 480, 1050, 1.04], [D, 560, 1060, 1.02]]);
const back = S.layer(0.6), mid = S.layer(1);
back.wash({ e: [300, 1000, 260, 230] }, '#e3a59c', 0.36, { t0: 0.2, dur: 1 });
let B; mid.ink(-0.4, 1.2, b => { B = NBX.brain(b, 300, 1010, 0.95); }, { pivot: [300, 1010], breathe: 0.014, hz: 0.5 });
mid.ink(SH, SH + 0.5, b => NBX.shield(b, 290, 990, 0.85), { pivot: [290, 990], ghost: 0, pen: false, fn: t => ({ s: 0.5 + 0.5 * NBX.back(cl((t - SH) / 0.4)) + 0.03 * Math.sin(t * 4) }) });
mid.live((g, t) => { NBX.pulse(g, 290, 990, 230, t, { a: cl((t - SH) / 0.4) * 0.8, col: '#5a8f5a', n: 3, speed: 0.6 }); NBX.tag(g, 'സുരക്ഷിതം', 300, 760, cl((t - SH - 0.3) / 0.3), { size: 52 }); NBX.tag(g, 'പരിചയം', 300, 1290, cl((t - 0.8) / 0.3), { size: 48 }); });
mid.ink(AD - 0.3, AD + 0.4, b => { b.line(520, 1400, 1300, 1400, { w: 6 }); b.line(520, 1436, 1300, 1436, { w: 4, col: 'gray' }); }, { ghost: 0, pen: false });
[0, 1, 2].forEach(i => { const x = 620 + i * 165, sc = 1 - i * 0.14, ti = AD + i * 0.45; mid.ink(-2, -1, b => { b.push(x, 1400, sc); b.line(-60, 0, -60, -250, { w: 9, prof: 'flat' }); b.line(60, 0, 60, -250, { w: 9, prof: 'flat' }); b.box(-100, -470, 200, 230, { col: '#f4d35e' }); b.rect(-100, -470, 200, 230, { w: 7 }); NBX.sign(b, 6, 0, -370, 2.4, { w: 7, col: 'accent' }); b.scribble(-70, -280, 140, { h: 4 }); b.pop(); }, { pivot: [x, 1400], ghost: 0, pen: false, boil: false, fn: t => ({ a: cl((t - ti) / 0.15), s: 0.6 + 0.4 * NBX.back(cl((t - ti) / 0.3)) }) }); });
mid.live((g, t) => { [0, 1, 2].forEach(i => { const ti = AD + i * 0.45; if (t > ti && t < ti + 0.6) NBX.burst(g, 620 + i * 165, 1000, 150, cl((t - ti) / 0.45), { n: 10, col: '#d9a23a' }); });
  NBX.tag(g, 'വീണ്ടും · വീണ്ടും', 780, 850, cl((t - AD - 1.4) / 0.3), { size: 46, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'പരസ്യം', 780, 720, t, AD + 1.0, { size: 70, rot: 0.05 }); NBX.ticks(g, 4, 6, t); }); };

// Meera in the exam hall: rows of desks behind, the blank paper trembling in front, a heart that races and a trace that races with it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 92 });
S.cam([[0, 540, 1080, 1.0], [D, 540, 1050, 1.08]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [100, 880, 880, 300] }, NB.BLUE, 0.14, { t0: 0, dur: 1, blur: 30 });
far.ink(-0.3, 1.2, b => { for (let i = 0; i < 4; i++) { NBX.desk(b, 210 + i * 220, 1130, 0.5); NBX.crowd(b, 150 + i * 220, 270 + i * 220, 1070, 1, 120, { col: 'gray' }); } b.line(-200, 1132, 1280, 1132, { w: 3, col: 'gray', prof: 'flat' }); }, { pen: false });
mid.ink(-0.4, 0.3, b => b.line(-200, 1420, 1280, 1420, { w: 6 }), { pen: false });
let Dk; mid.ink(-0.5, 0.9, b => { Dk = NBX.desk(b, 640, 1420, 1.35, { paper: false }); });
mid.ink(0.1, 1.1, b => NBX.person(b, 400, 1420, 350, { pose: 'sit', kind: 'woman' }), { pivot: [400, 1420], fn: t => ({ dx: Math.sin(t * 31) * 1.6 * cl((t - 1.5) / 1) }) });
mid.ink(0.6, 1.2, b => { b.box(560, 1150, 180, 62, { col: '#fbf7ee' }); b.poly([[560, 1212], [590, 1150], [770, 1150], [740, 1212], [560, 1212]], { w: 4.5 }); }, { pivot: [650, 1200], fn: t => ({ rot: Math.sin(t * 37) * 0.02 * cl((t - 1.5) / 1), dx: Math.sin(t * 29) * 3 * cl((t - 1.5) / 1) }) });
mid.live((g, t) => { const up = cl((t - 1.2) / (D * 0.5)), bpm = 80 + 90 * up; NBX.heart(g, 452, 1150, 0.62, t, { bpm, a: cl((t - 1.0) / 0.3) });
  NBX.pulse(g, 452, 1150, 150, t, { a: 0.5 * up, n: 2, speed: 1.4 }); NBX.ecg(g, 160, 920, 780, t, { bpm, a: cl((t - 1.4) / 0.4), amp: 70, span: 240 });
  NBX.tag(g, 'മീര', 300, 1010, cl((t - 0.8) / 0.3), { size: 50 }); NBX.tag(g, 'കൈ വിറയ്ക്കുന്നു', 760, 1060, cl((t - D * 0.62) / 0.3), { to: [690, 1170], size: 44, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };

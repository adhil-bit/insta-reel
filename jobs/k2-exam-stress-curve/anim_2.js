// Side by side: Meera slumped over a blank sheet, heart pounding; her friend with a small steady heartbeat, lines filling her page.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 93, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 520, 1080, 1.0], [D, 560, 1070, 1.04]]);
const mid = S.layer(1);
mid.wash({ e: [290, 1150, 230, 280] }, '#c9a8a2', 0.28, { t0: 0, dur: 1 }); mid.wash({ e: [790, 1150, 230, 280] }, NB.GREEN, 0.25, { t0: 0.3, dur: 1 });
mid.ink(-0.4, 0.3, b => b.line(-200, 1420, 1280, 1420, { w: 6 }), { pen: false });
mid.ink(-0.4, 0.8, b => { NBX.desk(b, 380, 1420, 1.0, { paper: false }); NBX.person(b, 200, 1420, 300, { pose: 'sit', kind: 'woman' }); b.fill([[330, 1262], [352, 1218], [470, 1218], [448, 1262]], { col: '#fbf7ee' }); b.poly([[330, 1262], [352, 1218], [470, 1218], [448, 1262], [330, 1262]], { w: 4 }); }, { pivot: [300, 1420], fn: t => ({ dx: Math.sin(t * 31) * 1.5 }) });
mid.ink(0.4, 1.4, b => { NBX.desk(b, 880, 1420, 1.0, { paper: false }); NBX.person(b, 700, 1420, 300, { pose: 'sit', kind: 'woman' }); b.fill([[830, 1262], [852, 1218], [970, 1218], [948, 1262]], { col: '#fbf7ee' }); b.poly([[830, 1262], [852, 1218], [970, 1218], [948, 1262], [830, 1262]], { w: 4 }); }, { pivot: [800, 1420], breathe: 0.006, hz: 0.4 });
mid.ink(1.6, D * 0.85, b => { for (let i = 0; i < 4; i++) b.scribble(858 - i * 5, 1228 + i * 9, 96, { h: 2.5, w: 2.4 }); }, { ghost: 0 });
mid.live((g, t) => { NBX.heart(g, 246, 1195, 0.5, t, { bpm: 165, a: cl((t - 0.6) / 0.3) }); NBX.heart(g, 746, 1195, 0.36, t, { bpm: 84, a: cl((t - 1.2) / 0.3), amp: 0.1 });
  NBX.ecg(g, 150, 480, 880, t, { bpm: 165, a: cl((t - 0.8) / 0.4), amp: 60, span: 200 }); NBX.ecg(g, 610, 980, 880, t, { bpm: 84, a: cl((t - 1.4) / 0.4), amp: 30, span: 200, col: '#4c6a44' });
  NBX.tag(g, 'മീര', 290, 760, cl((t - 0.5) / 0.3), { size: 48 }); NBX.tag(g, 'കൂട്ടുകാരി', 790, 760, cl((t - 1.1) / 0.3), { size: 48 });
  NBX.tag(g, 'ചെറിയ പേടി', 800, 1000, cl((t - D * 0.5) / 0.3), { to: [752, 1160], size: 42 }); NBX.cross(g, 400, 1236, 24, cl((t - D * 0.6) / 0.25), { w: 8 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'നന്നായി എഴുതി', 700, 1395, t, D * 0.78, { size: 54, col: '#3f6a3a', rot: -0.04 }); NBX.ticks(g, 2, 6, t); }); };

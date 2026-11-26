// Billion Counter kit B TEST 3 (26 Nov 2026): the owner's pick "mix all except D": layouts A corner, B pop-up, C side tap and
// E walk-on used together in one stretch, the way an episode would cut them, with a plain shot (no host) in between.
// Stand-in lines are shown as subtitles and the host's mouth moves on them (no voice). Helpers: kit_b/host_outside.js (moved into the kit 26 Nov).
//   1 E walk-on  street      he walks in, points at the founder, walks out
//   2 A corner   office      bottom-left corner over the office, points at the desk
//   3 (no host)  office      close-up of the engineer typing (a normal camera-kit shot: the host is not in every shot)
//   4 B pop-up   bank        springs up from the bottom, points at the vault as it opens, sinks out
//   5 C side tap courtroom   on the left (the empty side), taps the reporter's back, she jumps; the door and the gallery stay clear
const VO = {};
const SEQ = [['E', 5.2], ['A', 4.5], ['Acu', 2.4], ['B', 4.4], ['C', 5.2]], SLIDE_BEFORE = { A: 1, B: 1, C: 1 }, SL = 0.24;
const SHOTS = [], ST = {}; { let t = 0; for (const [k, len] of SEQ) { if (SLIDE_BEFORE[k]) { SHOTS.push(['slide_' + k, t, t + SL]); t += SL; } ST[k] = t; SHOTS.push([k, t, t + len]); t += len; } }
const END = SHOTS[SHOTS.length - 1][2], shotOf = k => SHOTS.find(s => s[0] === k);
const SUBS = [['E', 1.1, 2.4, 'Meet the founder.'], ['E', 2.7, 3.9, 'He had one idea.'], ['A', 0.2, 1.6, 'This was his first office.'], ['A', 1.8, 3.4, 'Two people. One desk.'],
  ['Acu', 0.2, 2.0, 'They never stopped typing.'], ['B', 0.6, 2.2, 'Then the bank said yes.'], ['B', 2.5, 3.4, 'Five million.'], ['C', 0.2, 1.2, 'And this reporter?'], ['C', 2.6, 3.9, 'She wanted it all back.']]
  .map(([k, a, b, s]) => [ST[k] + a, ST[k] + b, s]);
const winsOf = k => SUBS.filter(s => s[0] >= ST[k] && s[0] < ST[k] + 6 && k !== 'Acu').map(s => [s[0], s[1]]);

// 1 · E walk-on (street)
const MVE = { a: [1.0, 960, 540], b: [1.035, 930, 540] }, WALK = { from: 2400, to: 1580, inDur: 1.0, outAt: 4.1, outDur: 0.9, H: 1150, face: -1 };
function shotE(c, t) { const a = ST.E, d = t - a, tc = twos(t), s = shotOf('E');
  drawShot(c, MVE, s, t, q => drawPlace(q, 'street', t, placeO({ signs: ['CAFE', 'BANK', 'BOOKS'] }, { signs: [' ', ' ', ' '] }), {
    near: cc => { if (castOn('intern')) castFig(cc, 'intern', { x: 470, y: 915, H: 430, f: 1, ...act([[0, 'excited', 'present']], tc), look: 0.5 }, 61, tc);
      if (castOn('founder')) castFig(cc, 'founder', { x: 760, y: 910, H: 440, f: -1, ...act([[0, 'thinking', 'chin'], [a + 1.6, 'grin', 'wave']], tc), look: 0.5 }, 62, tc); } }));
  const w = walkOn(d, WALK), ho = { x: w.x, y: 1640, H: WALK.H, f: w.f, hop: w.hop, rot: w.rot };
  aimPose('aimE', ho, 'r', toScreen(MVE, s, t, 760, 560));
  hostOver(c, { ...ho, ...act(atT(a, [[0, 'grin', 'hang'], [1.0, 'excited', 'aimE'], [2.6, 'grin', 'present'], [4.0, 'smirk', 'hang']]), tc), look: w.f < 0 ? 0.6 : -0.5 }, t, winsOf('E')); }

// 2 · A corner (office) and 3 · the plain close-up
const MVA = { a: [1.0, 960, 540], b: [1.035, 1000, 540] }, HA = { x: 270, y: 1530, H: 1100, f: 1 };
const office = (q, t, tc) => drawPlace(q, 'office', t, placeO({ door: 'R&D', board: true }, { door: ' ' }), {
  far: cc => castOn('engineer') && castFig(cc, 'engineer', { x: 1265, y: 880, H: 450, f: -1, expr: 'thinking', pose: 'type', look: 0.5, tapL: 0.012 * Math.max(0, Math.sin(tc * 23)), tapR: 0.012 * Math.max(0, Math.sin(tc * 23 + 1.7)) }, 21, tc),
  near: cc => castOn('founder') && castFig(cc, 'founder', { x: 1000, y: 900, H: 460, f: 1, ...act([[0, 'excited', 'present']], tc), look: 0.5 }, 22, tc) });
function shotA(c, t) { const a = ST.A, d = t - a, tc = twos(t), s = shotOf('A');
  drawShot(c, MVA, s, t, q => office(q, t, tc));
  aimPose('aimA', HA, 'r', toScreen(MVA, s, t, 1265, 600));
  hostOver(c, { ...HA, ...act(atT(a, [[0, 'smirk', 'present'], [1.7, 'excited', 'aimA'], [3.5, 'grin', 'pointup']]), tc), rot: 0.04 * E((d - 1.7) / 0.4) * (1 - E((d - 3.5) / 0.4)), look: 0.6 }, t, winsOf('A')); }
const MVcu = MOVE.push(frameOf('office', 'two', [[1000, 900, 460], 'desk1']));   // the two of them, closer
function shotAcu(c, t) { drawShot(c, MVcu, shotOf('Acu'), t, q => office(q, t, twos(t))); }

// 4 · B pop-up (bank)
const MVB = { a: [1.0, 960, 540], b: [1.02, 960, 540], hand: 2 }, HB = { x: 520, y: 1610, H: 900, f: 1 };
function shotB(c, t) { const a = ST.B, d = t - a, tc = twos(t), s = shotOf('B');
  drawShot(c, MVB, s, t, q => drawPlace(q, 'bank', t, placeO({ name: 'FIRST BANK', vault: E((d - 1.0) / 0.8) }, { name: ' ' }), {
    near: cc => castOn('intern') && castFig(cc, 'intern', { x: 1150, y: 915, H: 440, f: 1, ...act([[0, 'thinking', 'chin'], [a + 1.5, 'shocked', 'whoa']], tc), look: 0.6 }, 31, tc) }));
  aimPose('aimB', HB, 'r', toScreen(MVB, s, t, 1590, 430));
  hostOver(c, { ...HB, y: HB.y + (1 - popUp(d, 0.15, 3.7)) * 640, ...act(atT(a, [[0, 'excited', 'hang'], [0.5, 'excited', 'aimB'], [2.4, 'grin', 'bigshow'], [3.5, 'smirk', 'hang']]), tc), look: 0.5 }, t, winsOf('B')); }

// 5 · C side tap (courtroom)
const MVC = { a: [1.025, 930, 540], b: [1.025, 990, 540] }, HC = { x: 300, y: 1640, H: 1200, f: 1 }, TAPC = 1.7;
function shotC(c, t) { const a = ST.C, d = t - a, tc = twos(t), s = shotOf('C'), jolt = d > TAPC ? shake(d - TAPC, 10)[0] : 0;
  drawShot(c, MVC, s, t, q => drawPlace(q, 'courtroom', t, placeO({ seal: 'COURT' }, { seal: ' ', notice: ' ' }), {
    far: cc => castOn('investor') && castFig(cc, 'investor', { x: 960, y: 760, H: 360, f: 1, expr: 'deadpan', pose: 'crossed', look: 0.3 }, 41, tc),
    near: cc => { if (castOn('reporter')) castFig(cc, 'reporter', { x: 700 + jolt, y: 915, H: 440, f: 1, ...act([[0, 'thinking', 'chin'], [a + TAPC + 0.05, 'shocked', 'whoa'], [a + 2.6, 'fedup', 'crossed']], tc), look: 0.5 }, 42, tc);
      if (castOn('banker')) castFig(cc, 'banker', { x: 1240, y: 915, H: 440, f: -1, expr: 'deadpan', pose: 'hang', look: 0.5 }, 43, tc); } }));
  const sh = toScreen(MVC, s, t, 598, 745), dip = d < TAPC ? 0 : 18 * Math.exp(-9 * (d - TAPC)) * Math.sin(20 * (d - TAPC));
  aimPose('tapC', HC, 'r', [sh[0], sh[1] + dip], 'point', 0.29);
  hostOver(c, { ...HC, ...act(atT(a, [[0, 'smirk', 'hips'], [1.1, 'grin', 'tapC'], [2.5, 'laughing', 'chest'], [3.8, 'smirk', 'hips']]), tc), rot: 0.05 * E((d - 1.1) / 0.4) * (1 - E((d - 2.5) / 0.4)), look: 0.6 }, t, winsOf('C'));
  if (R_().host) tapBurst(c, t, a + TAPC, sh[0] + 10, sh[1] - 20); }

// ---------- assembly ----------
const VIEW = { E: shotE, A: shotA, Acu: shotAcu, B: shotB, C: shotC };
function frame(c, t) { const sh = shotAt(SHOTS, t);
  if (VIEW[sh[0]]) return VIEW[sh[0]](c, t);
  const i = SHOTS.indexOf(sh), prev = SHOTS[i - 1], next = SHOTS[i + 1]; pageSlide(c, (t - sh[1]) / SL, q => VIEW[prev[0]](q, prev[2] - 0.001), q => VIEW[next[0]](q, next[1])); }
function draw(t) { drawVideo(X, t, { boil: BOIL_CALM, shots: SHOTS, frame, subs: SUBS, sharp: SHOTS.filter(s => s[0].startsWith('slide')).map(s => s[0]) }); }
function events() { const ev = SHOTS.filter(s => s[0].startsWith('slide')).map(s => [s[1] - 0.02, SND.slide, -8]);
  ev.push(...stepEvents(ST.E, ST.E + 1.0, 820, { stride: 270 }), ...stepEvents(ST.E + 4.1, ST.E + 5.0, 820, { stride: 270 }), [ST.Acu, SND.typing, -18],
    [ST.B + 0.15, 'whoosh-air', -10], [ST.B + 3.7, 'whoosh-air', -14], [ST.C + TAPC, SND.badge, -8]);
  ev.forEach(e => { e[2] -= 3; });   // 3 dB under the first mix (it peaked over 0 dBTP)
  return { events: ev, beds: [['road-traffic', 0, ST.A, -30], ['office-ambience', ST.A, ST.C, -30], ['crowd-talking', ST.C, END, -32]] }; }

function CHECK() { const m = shotCam(MVcu, shotOf('Acu'), ST.Acu), m2 = shotCam(MVcu, shotOf('Acu'), ST.Acu + 2.39); return [frameCuts([m.z, m.fx, m.fy], [[1000, 900, 460], [1265, 880, 450]]), frameCuts([m2.z, m2.fx, m2.fy], [[1000, 900, 460], [1265, 880, 450]]), m.z]; }

// the cover check for every host shot (run: CHECK_COVER() in the page; 0 rows = he hides nothing important)
const COVER = {
  E: { view: shotE, cast: ['intern', 'founder'] },
  A: { view: shotA, cast: ['engineer', 'founder'] },
  B: { view: shotB, cast: ['intern'], mv: MVB, keep: [[1440, 280, 1740, 590, 'the vault']] },
  C: { view: shotC, cast: ['investor', 'reporter', 'banker'], allow: [{ who: 'reporter', from: ST.C + 1.1, to: ST.C + 2.6 }] } };
function CHECK_COVER(only) { const r = {}; for (const k in COVER) if (!only || only === k) r[k] = coverCheck({ ...COVER[k], shot: shotOf(k), step: 0.2 }); return r; }

// Part 2 block A: BRAKE (turn:team_night .. brake), the night office, summer 2022 (script shot a2_brake; the timeline folded the
// script's `tests` and `race_line` cuts into `brake`). Edit ONLY this file for these views. {aim: tension}: no background gag.
// Cause -> effect, every beat on John's voice (T / wd / V0 / V1 only):
//   team_night  the page turn lands on the night office; CLUE 2 · THE BRAKE writes on; Dario, his hand on the cold open's lever, pats it
//               on "brake?"; SUMMER 2022 on "summer"; c1 and c4 type; on "here it comes" c1's screen flares brighter, his free hand
//               flies up, Dario looks over; c4 turns to look; Dario puts his hands on his hips, proud.
//   team_count  the rest of the floor (own drawing: the same night wall, window and lettering, seen deeper): ~50 heads pop up one by one
//               over four rows of desk partitions; ~50 PEOPLE on the wall on "fifty".
//   claude_screen  c1's screen, face on: a question, typing dots, a reply; CLAUDE writes on on its word; c1's and c4's fists pop up
//               (the team's small cheer, in the gap after "Claude.").
//   button      Dario's hand hovers over the lit RELEASE button, inching closer; HEAD START slaps on; his eyes slide to the lever.
//   brake       THE BIG BEAT: he snatches his hand back, turns, grabs the lever, takes the strain (creak), YANKS it on "no." and staggers
//               back (shake); the button's light dies; c1 slumps ("aww" sigh in the gap). He points up at the whiteboard: SAFETY TESTS
//               ticks in row by row (a 4th box stays empty: more testing). On "start" a START line draws across the floor in front
//               of his toes and its flag pops up; he crosses his arms, thinking, and doesn't step over it.
// Block B can keep the room as this block leaves it: brBoard(c, 1e9) draws the finished checklist (office option board: false),
// brStartLine(c, 1e9) the line and its flag on the floor.
const brN0 = V0('team_night'), brTRem = T('a2_brake', 'Remember that brake'), brWBrake = wd('brake', brTRem), brWSummer = wd('summer', brTRem)[1];
const brWHere = wd('here', brWSummer)[1], brWAnth = wd("Anthropic's", brWHere)[1], brWFifty = wd('fifty', T('a2_brake', 'about fifty'));
const brTChat = T('a2_brake', 'first chatbot'), brWClaude = wd('Claude', brTChat), brTRel = T('a2_brake', 'Releasing it'), brWHead = wd('head', brTRel)[1], brWStart1 = wd('start', brTRel);
const brTNo = T('a2_brake', 'Amodei says no'), brWNo = wd('no', brTNo), brWHe = wd('He', brWNo[2])[1], brTSafe = T('a2_brake', 'more safety testing');
const brWSafety = wd('safety', brTSafe)[1], brWTesting = wd('testing', brTSafe), brTRace = T('a2_brake', 'start a race');
const brLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                           // a sound levelled by its measured loudness (p1_open.js opFx)
const BR_OFF = { night: true, view: 'rival', lit: 0, board: false };   // (main chat 27 Nov: 'rival' with no floors lit, so the window matches block B's across the cut)                  // the night room of this block: whiteboard wiped clean (the checklist goes on it)
const BR_C1 = [1265, 880, SEV_H.c1], BR_C4 = [1535, 880, SEV_H.c4];           // c1 at desk 1, c4 at desk 2 (CONTINUITY)

// ---------- the brake: the lever (pats, strain, the yank) and the RELEASE button (lit until the yank) ----------
const brPats = [brWBrake[1] - 0.02, brWBrake[1] + 0.16];                      // two pats on "brake?"
const brTTurn = V0('brake') + 0.12, brTGrab = brTTurn + 0.32, brTYank = brWNo[2] + 0.4, brTOut = brTYank + 0.16;   // the yank lands in the pause after "no." (main chat 27 Nov: the designed hit needs that silence to land; Kai natural: "no." rings on ~0.24 s past its word time, so +0.4)
const brTPoint = Math.max(brWHe - 0.05, brTYank + 0.3);                      // he points up once the recoil has settled
function brAng(t) { let a = 0;
  for (const k of brPats) if (t > k) a += 0.045 * Math.exp(-5 * (t - k)) * Math.sin(24 * (t - k));
  if (t >= brTGrab && t < brTYank) a -= 0.07 * E((t - brTGrab - 0.1) / 0.45) + 0.025 * E((t - brWNo[1]) / 0.18) + 0.006 * Math.sin(t * 47);   // he takes the strain: it creaks and budges, and gives a little more on "no"
  if (t >= brTYank) { const d = t - brTYank; a = -0.095 + (BRK.pulled + 0.095) * E(d / 0.12) + 0.07 * Math.exp(-7 * d) * Math.sin(30 * d) * (d > 0.12 ? 1 : 0); }
  return a; }
const brKnob = t => { const a = brAng(t); return [BRK.lever[0] + Math.sin(a) * BRK.L, BRK.lever[1] - Math.cos(a) * BRK.L]; };
// lit 1 (with a slow pulse) until the yank, then it flickers and dies
function brLit(t) { if (t < brTOut) return 0.86 + 0.14 * Math.sin(t * 5);
  const d = t - brTOut; return d < 0.06 ? 0.25 : d < 0.12 ? 0.7 : d < 0.2 ? 0.1 : 0; }
const brBrake = (c, t) => { const tc = twos(t); releasePedestal(c, ...BRK.button, brLit(tc)); lever(c, ...BRK.lever, brAng(tc), { L: BRK.L }); };

// ---------- Dario: one track for every office view (x, facing, hands, face) ----------
// The pulled knob ends at (761, 657), where he stood (BRK.dario 770): the yank throws him back to 660, the knob clear of his shoulder.
const BR_DX1 = 660;
const brDX = t => t < brTYank ? BRK.dario[0] : lerp(BRK.dario[0], BR_DX1, E((t - brTYank) / 0.15));
const brHover = t => { const k = E((t - brTRel - 0.1) / 1.2), tw = Math.sin(t * 31) * 2.5 * (t < brWStart1[2] ? 1 : 0);
  return [BRK.button[0] + tw, lerp(612, 640, k) - 14 * E((t - brWStart1[2] - 0.05) / 0.3)]; };   // inches down over the dome, then hesitates up
const brDarR = [['raise', brWHere + 0.1, { vox: false }]];
function brDar(t) { const tc = twos(t), x = brDX(tc), base = { x, y: BRK.dario[1], H: BRK.dario[2], look: 0.5 };
  if (tc < V0('button') - 0.3) {                                                 // team_night: by the lever, facing it
    const o = { ...base, f: 1 }, [kx, ky] = brKnob(tc), lift = Math.max(...brPats.map(k => 26 * Math.max(0, 1 - Math.abs(tc - k + 0.08) / 0.08))) * (tc < brPats[1] + 0.1 ? 1 : 0);
    reachPose('brRest', o, 'r', [kx - 2, ky - 26 - lift], 'open');
    return { ...o, look: tc < brWHere ? 0.5 : 0.85, ...act([[0, 'smirk', 'brRest'], [brWHere + 0.5, 'grin', 'brRest'], [brWAnth, 'grin', 'hips']], tc) }; }
  const f = tc < brTTurn ? -1 : 1, o = { ...base, f, ...(tc >= brTTurn ? turnAt(tc, brTTurn, -1, 1) : {}) };
  if (tc < brTTurn) { reachPose('brHov', o, 'r', brHover(tc), 'open');                 // button (and the brake's first beat): the hand over the dome
    return { ...o, look: tc < brWStart1[2] - 0.1 ? 0.55 : -0.8, ...act([[0, 'worried', 'brHov'], [brWHead + 0.1, 'thinking', 'brHov']], tc) }; }
  const strain = tc >= brTGrab && tc < brTYank ? E((tc - brTGrab) / 0.4) : 0, back = tc >= brTYank ? Math.exp(-6 * (tc - brTYank)) * Math.sin(Math.min(Math.PI, (tc - brTYank) * 14)) : 0;
  o.rot = -0.05 * strain - (strain ? 0.02 * E((tc - brWNo[1]) / 0.18) : 0) - 0.06 * back; o.hop = tc >= brTYank && tc < brTYank + 0.2 ? -0.012 * BRK.dario[2] * Math.sin((tc - brTYank) / 0.2 * Math.PI) : 0;
  const [kx, ky] = brKnob(tc); reachPose('brGrab', o, 'r', [kx, ky + 4], 'fist');
  return { ...o, look: 0.5, ...act([[0, 'deadpan', 'hang'], [brTTurn + 0.06, 'deadpan', 'brGrab'], [brTGrab + 0.05, 'cringe', 'brGrab'], [brTYank, 'deadpan', 'brGrab'],
    [brTPoint, 'thinking', 'brPointL'], [brWTesting[2] + 0.2, 'thinking', 'hang'], [brTRace + 0.08, 'thinking', 'crossed']], tc) }; }
const brDarDraw = (c, t) => whoR(c, 'dario', brDar(t), t, brDarR);

// ---------- c1 and c4 at their desks (busy typing), with their reactions ----------
POSE.brPointL = { l: [-0.19, -0.2, 'point'], r: POSE.hang.r };              // Dario points up with his far hand, toward SAFETY TESTS on the board (main chat 27 Nov: with the near hand the finger sat on the pulled knob and read as still gripping it)
POSE.brWhoaL = { l: [-0.21, -0.13, 'open'], r: POSE.type.r };                  // c1's free hand flies up on the far side (c4 sits on his right)
const brC1R = [['surprise', brWHere + 0.05, { vox: false, pose: 'brWhoaL' }], ['flinch', brTYank + 0.04, { vox: false }], ['slump', brWTesting[2] - 0.05, { vox: 'vox-ugh', voxAt: -0.05, expr: 'sympathetic' }], ['raise', brTRace + 0.35, { vox: false }]];
const brC4R = [['raise', brWHere + 0.9, { vox: false }]];
function brC1(t) { const tc = twos(t), [x, y, H] = BR_C1, o = { x, y, H, f: 1, look: 0.6 };
  if (tc >= brWHere && tc < brWAnth + 0.3) return { ...o, ...act([[0, 'excited', 'type'], [0.1, 'excited', 'brWhoaL'], [1.0, 'grin', 'brWhoaL'], [1.3, 'grin', 'type']], tc - brWHere) };   // his screen flares: his free hand flies up
  if (tc >= brTYank + 0.08 && tc < brWTesting[2] + 0.55) return { ...o, pose: 'type', pose2: 'type', pb: 1, expr: 'deadpan', look: -0.5 };   // looks over at the pulled lever (an "ugh" in the pause after "testing,": a sigh was too long for it)
  return { ...o, ...busy('type', tc, 21, H), ...(tc >= brTYank ? { expr: 'deadpan' } : {}), ...(tc >= brTRace + 0.3 && tc < brTRace + 1.1 ? { look: -0.6 } : {}) }; }
function brC4(t) { const tc = twos(t), [x, y, H] = BR_C4, o = { x, y, H, f: 1, look: 0.6 };
  if (tc >= brWHere + 0.8 && tc < V0('team_count')) return { ...o, ...turnAt(tc, brWHere + 0.8, 1, -1, 0.7), pose: 'hang', expr: 'excited' };   // turns to c1's screen
  return { ...o, ...busy('type', tc, 22, H) }; }
const brDesks = (c, t) => { whoR(c, 'c1', brC1(t), t, brC1R); whoR(c, 'c4', brC4(t), t, brC4R); };
// c1's screen glows brighter than the rest; on "here it comes" it flares (drawn over the desk row, under his chin)
function brGlow(c, t) { const tc = twos(t), fl = tc >= brWHere ? Math.exp(-3 * (tc - brWHere)) : 0, a = 0.16 + 0.05 * Math.sin(tc * 6) + 0.38 * fl;
  c.save(); c.globalAlpha = a; c.fillStyle = '#D6FBFF'; c.beginPath(); c.ellipse(1261, 680, 108 + 30 * fl, 40 + 8 * fl, 0, 0, 7); c.fill(); c.restore();
  if (fl > 0.05) { c.save(); c.globalAlpha = fl; c.strokeStyle = '#E6FCFF'; c.lineWidth = 5; c.lineCap = 'round'; for (const a2 of [-2.7, -2.25, -0.9, -0.45]) { const r0 = 96, r1 = 130 + 40 * (1 - fl);
    c.beginPath(); c.moveTo(1261 + Math.cos(a2) * r0, 690 + Math.sin(a2) * r0 * 0.4); c.lineTo(1261 + Math.cos(a2) * r1, 690 + Math.sin(a2) * r1 * 0.4); c.stroke(); } c.restore(); } }

// ---------- the whiteboard checklist and the START line (the script's tests + race_line beats, folded into `brake`) ----------
// rows kept above y 430 on the board's left half: his head (top ~459 at x 680) sits under it
const BR_LIST = { x: 600, y: 258, rows: [[300, brWSafety + 0.02], [342, brWTesting[1] + 0.02], [384, brWTesting[2] - 0.08]], empty: [426, brWTesting[2] + 0.25] };
function brBoard(c, t) { const L = BR_LIST, t0 = brTSafe; if (t < t0) return;
  writeOn(c, t, t0, 'SAFETY TESTS', L.x, L.y, 40, null, { rate: 30, align: 'left', seed: 2811 }); underlineOn(c, t, t0 + 0.35, L.x - 4, L.x + 262, L.y + 12, { col: PB.teal, lw: 5, seed: 2812 });
  const row = (y, tt, i, mark) => { if (t < tt - 0.18) return; popIn(c, t, tt - 0.18, L.x + 16, y - 12, q => mshape(q, p => p.rect(-14, -14, 28, 28), '#FFFFFF', { seed: 2820 + i, dx: 2, dy: 1, lw: 3 }));
    const P = []; for (let k = 0; k <= 14; k++) P.push([L.x + 48 + k * 14, y - 10 + Math.sin(k * 1.9 + i) * 4]); drawOn(c, t, tt - 0.12, P, { dur: 0.22, lw: 4, col: '#6E6A72' });
    if (mark) tick(c, t, tt + 0.08, L.x + 16, y - 14, 36); };
  L.rows.forEach(([y, tt], i) => row(y, tt, i, true)); row(L.empty[0], L.empty[1], 3, false); }
// the START line: a checkered strip across the floor right in front of his toes (feet y 912), and the cold open's flag on a pole at its
// left end with START lettered under the flag (the doodle from the cold open, now real), clear of the front plant and the lever's foot
const BR_LINE = { x0: 250, x1: 828, y: 917, pole: 300 };
function brStartLine(c, t) { const t0 = brTRace, p = E(since(t, t0, 0.32)); if (p <= 0) return; const { x0, x1, y, pole } = BR_LINE, xe = lerp(x0, x1, p);
  c.save(); c.beginPath(); c.rect(x0 - 4, y - 4, xe - x0 + 8, 24); c.clip();
  mshape(c, q => q.rect(x0, y, x1 - x0, 13), '#FFFFFF', { seed: 2830, dx: 2, dy: 1, lw: 2.4 });
  c.fillStyle = PB.ink; for (let x = x0 + 2; x < x1 - 6; x += 13) for (let r = 0; r < 2; r++) if ((Math.round((x - x0) / 13) + r) % 2 === 0) c.fillRect(x, y + 1 + r * 5.5, 13, 5.5);
  c.restore();
  const q = pop(since(t, t0 + 0.06, 0.3)); if (q <= 0) return; c.save(); c.translate(pole, y + 6); c.scale(1, q); c.translate(-pole, -(y + 6));   // the flag pole springs up from the line
  mshape(c, cc => { cc.moveTo(pole, y + 6); cc.lineTo(pole, y - 190); }, null, { seed: 2831, lw: 6 });
  mshape(c, cc => cc.rect(pole + 2, y - 190, 104, 66), '#FFFFFF', { seed: 2832, dx: 1, dy: 1, lw: 3 });
  c.fillStyle = PB.ink; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) c.fillRect(pole + 4 + j * 25, y - 188 + i * 21, 25, 21);
  c.restore(); popIn(c, t, t0 + 0.1, pole + 62, y - 82, q => mshape(q, p => p.rect(-58, -28, 120, 56), '#FFFFFF', { seed: 2834, dx: 2, dy: 1, lw: 3 }));   // a little sign on the pole
  writeOn(c, t, t0 + 0.14, 'START', pole + 14, y - 68, 40, null, { rate: 20, align: 'left', seed: 2833 }); }

// ---------- the office views ----------
const brOffice = (c, t, extra = {}) => officeView(c, t, { far: cc => { brBoard(cc, t); brDesks(cc, t); }, near: cc => { brGlow(cc, t); brBrake(cc, t); brStartLine(cc, t); brDarDraw(cc, t); } }, { ...BR_OFF, ...extra });
const brPpl = t => [P2(brDX(twos(t)), BRK.dario[1], BRK.dario[2], 'dario'), P2(...BR_C1, 'c1'), P2(...BR_C4, 'c4')];

// ---------- team_count: the rest of the floor (own drawing: the same night wall, window and ANTHROPIC lettering, seen deeper) ----------
// Four rows of desk partitions recede to the back wall; ~50 heads pop up one by one over them (background people: drawn only when the
// checks ask for extras); c1 and c4 are in the front row. ~50 PEOPLE goes on the clear wall in the middle.
const BR_WALL = 455;                                                            // the back wall's foot in this deeper view
// rows: [partition foot y, person height H, heads]; a partition is 0.6 H tall, so a popped-up head shows head and shoulders over it
const BR_ROWS = [[545, 110, 18], [650, 150, 13], [775, 200, 11], [925, 265, 8]].map(([y, H, n], i) => ({ y, H, xs: [...Array(n)].map((_, k) => 150 + (1640 / n) * (k + (i % 2 ? 0.75 : 0.25))) }));
const BR_KEYS = ['ex1', 'ex2', 'ex3', 'ex4', 'ex5', 'ex6', 'c2', 'c3', 'c5', 'daniela'];
const BR_HEADS = (() => { const out = [], r = rng(2840); BR_ROWS.forEach((R, ri) => R.xs.forEach(x => out.push({ ri, x, k: BR_KEYS[out.length % BR_KEYS.length], f: r() < 0.5 ? 1 : -1, ex: ['grin', 'smirk', 'excited'][Math.floor(r() * 3)] })));
  const front = out.filter(h => h.ri === 3), near = x => front.slice().sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; near(1265).k = 'c1'; near(1535).k = 'c4';
  const ord = out.map((_, i) => i).sort(() => r() - 0.5), a = V0('team_count') + 0.06, b = brWFifty[2] + 0.3; ord.forEach((i, j) => out[i].tp = a + (b - a) * j / (out.length - 1)); return out; })();
// a row of desks seen from the front: monitor backs glowing over the partition (between the seats), the panel, its top rail and seams
function brPartition(c, R, seed) { const { y, H, xs } = R, top = y - 0.6 * H, mw = 0.24 * H, mh = 0.2 * H;
  xs.slice(0, -1).forEach((x, k) => { const mx = (x + xs[k + 1]) / 2;
    c.save(); c.globalAlpha = 0.35; c.fillStyle = '#D6FBFF'; c.beginPath(); c.ellipse(mx, top - mh * 0.55, mw * 0.85, mh * 0.75, 0, 0, 7); c.fill(); c.restore();
    mshape(c, q => rrect(q, mx - mw / 2, top - mh, mw, mh + 6, 4), '#3E3B48', { seed: seed + 10 + k, dx: 1, dy: 1, lw: 2 }); });
  mshape(c, q => q.rect(110, top, 1700, y - top), nightCol('#B7B0D6', true), { seed, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => q.rect(104, top - 0.04 * H, 1712, 0.05 * H), nightCol(PT.steelDk, true), { seed: seed + 1, dx: 1, dy: 1, lw: 2.2 });
  hair(c, q => xs.slice(0, -1).forEach((x, k) => { const sx = (x + xs[k + 1]) / 2; q.moveTo(sx, top + 6); q.lineTo(sx, y - 6); }), seed + 2);
  if (H >= 200) xs.forEach((x, k) => { if (k % 3 === 1) return; const s2 = 0.09 * H, nx = x + (k % 2 ? -0.28 : 0.22) * H, ny = top + 0.16 * H + (k % 2) * 0.08 * H;   // sticky notes pinned on the near panels
    c.save(); c.translate(nx, ny); c.rotate((k % 2 ? -1 : 1) * 0.08); mshape(c, q => q.rect(-s2 / 2, -s2 / 2, s2, s2), [PB.marigold, PT.blush, PT.sky][k % 3], { seed: seed + 30 + k, dx: 1, dy: 1, lw: 2 }); c.restore(); }); }
function brCountView(c, t) { const tc = twos(t), { x0, x1, top, fl } = ROOM; paperB(c, 2860); spiral(c);
  mshape(c, q => q.rect(x0, top, x1 - x0, BR_WALL - top), nightCol(PT.mint, true), { seed: 2861, dx: 9 });
  mshape(c, q => { q.moveTo(x0, BR_WALL); q.lineTo(x1, BR_WALL); q.lineTo(x1 + 60, fl); q.lineTo(x0 - 60, fl); q.closePath(); }, nightCol(PT.lav, true), { seed: 2862 });
  hair(c, q => { for (let i = -9; i <= 9; i++) { q.moveTo(960 + i * 70, BR_WALL); q.lineTo(960 + i * 128, fl); } }, 2863);
  mshape(c, q => { q.moveTo(x0, BR_WALL); q.lineTo(x1, BR_WALL); }, null, { seed: 2864, lw: 3 });
  PROPS.window(c, 170, 205, 250, 200, { t: tc, view: 'night', dark: true, seed: 2865 }); PROPS.window(c, 1500, 205, 250, 200, { t: tc, view: 'night', dark: true, seed: 2866 });
  PROPS.hangPlant(c, 470, top, { t: tc, seed: 2867, len: 40 }); PROPS.hangPlant(c, 1450, top, { t: tc, seed: 2868, len: 40 });
  writeOn(c, t, -100, 'ANTHROPIC', 1240, 300, 50, hexMix(PB.teal, PB.ink, 0.25), { rate: 22, seed: 1540, lw: 4 });
  BR_ROWS.forEach((R, ri) => { brPartition(c, R, 2870 + ri * 40);                 // the row's monitors and panel first; then its people pop up behind the panel's top
    c.save(); c.beginPath(); c.rect(0, 0, W, R.y - 0.6 * R.H); c.clip();          // a head never shows below its own partition's top
    for (const h of BR_HEADS) { if (h.ri !== ri || !((h.k === 'c1' || h.k === 'c4') ? castOn(h.k) : R_().extras)) continue; const up = pop(since(tc, h.tp, 0.25)); if (up <= 0) continue;
      castFig(c, h.k, { x: h.x, y: R.y + 0.62 * R.H * (1 - up), H: R.H, f: h.f, expr: up > 0.5 ? h.ex : 'deadpan', pose: 'hang', look: 0.4, shadow: [0, 0] }, 2850 + Math.round(h.x), tc); }
    c.restore(); });
  brApproxLabel(c, t, brWFifty[1] + 0.02, 600, 318, '50 PEOPLE', { size: 56, col: PB.marigold, alpha: 0.8, seed: 2890 }); }
// swipeLabel with a drawn "~" in front (Marker Felt's tilde is a tiny high tick that reads as an apostrophe): same box, pop and layout record
function brApproxLabel(c, t, t0, x, y, text, o) { const size = o.size; if (labelsHidden()) return popIn(c, t, t0, x, y, () => {});
  return popIn(c, t, t0, x, y, cc => { cc.save(); cc.font = `${size}px "Marker Felt"`; const w = cc.measureText(text).width; cc.restore(); const tw = size * 0.66, x0 = -14, x1 = tw + w + 14, y0 = -size * 0.92, y1 = size * 0.33;
    layoutRec(cc, 'label', '~' + text, x0, y0, x1, y1, t - t0 > 0.35);
    cc.save(); cc.globalAlpha = o.alpha; cc.fillStyle = o.col; cc.beginPath(); wobble(cc, [[x0 + 4, y0 + 6], [x1 - 6, y0], [x1, y1 - 4], [x0, y1], [x0 + 4, y0 + 6]], 9, 2); cc.fill(); cc.restore();
    const P = []; for (let k = 0; k <= 12; k++) P.push([2 + k * tw * 0.07, -size * 0.36 - Math.sin(k / 12 * Math.PI * 2) * size * 0.09]); strokePart(cc, P, 1, PB.ink, size * 0.1);
    mtext(cc, text, tw + w / 2, 0, size, null, { seed: o.seed }); }); }

// ---------- claude_screen: c1's screen, face on (own drawing: his desk, the mug, the lid, the chat window) ----------
const BR_SCR = { x: 470, y: 190, w: 980, h: 610 };
function brChat(c, t) { const { x, y, w, h } = BR_SCR, a = brTChat;
  mshape(c, q => q.rect(x, y, w, h), '#FFFFFF', { seed: 2901, dx: 3, dy: 2 }); mshape(c, q => q.rect(x, y, w, 64), PB.lavender, { seed: 2902, dx: 2, dy: 1 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.arc(x + 34 + i * 34, y + 32, 9, 0, 7), '#FFFFFF', { seed: 2903 + i, dx: 0, dy: 0, lw: 2 });
  writeOn(c, t, brWClaude[1], 'CLAUDE', x + w / 2, y + 190, 120, PB.coral, { rate: 16, seed: 2906, lw: 5 });   // the name, on its word
  const bub = (bx, by, bw, bh, col, t0, sd, n) => popIn(c, t, t0, bx + bw / 2, by + bh / 2, q => { mshape(q, p => rrect(p, -bw / 2, -bh / 2, bw, bh, 30), col, { seed: sd, dx: 2, dy: 1, lw: 3 });
    for (let k = 0; k < n; k++) { const P = [], L = (bw - 80) * (k === n - 1 ? 0.6 : 1); for (let j = 0; j <= 12; j++) P.push([-bw / 2 + 40 + j * L / 12, -bh / 2 + 34 + k * 26 + Math.sin(j * 2.1 + k) * 3]); strokePart(q, P, 1, '#5B5763', 4); } });
  bub(x + w - 50 - 400, y + 262, 400, 86, PT.sky, a + 0.08, 2910, 2);                                           // a question
  if (t >= a + 0.42 && t < a + 0.72) for (let i = 0; i < 3; i++) mshape(c, q => q.arc(x + 100 + i * 40, y + 410 - 10 * Math.max(0, Math.sin((t - a) * 14 - i)), 12, 0, 7), '#B9AE99', { seed: 2912 + i, dx: 0, dy: 0, lw: 2 });   // typing dots
  bub(x + 50, y + 372, 600, 112, PB.mint, a + 0.72, 2915, 3);                                                      // the reply
  mshape(c, q => rrect(q, x + 40, y + h - 84, w - 80, 56, 18), '#F4EEDD', { seed: 2918, dx: 2, dy: 1, lw: 2.6 });   // the message box, a blinking caret
  if (Math.floor(t * 2.5) % 2 === 0) mshape(c, q => { q.moveTo(x + 76, y + h - 72); q.lineTo(x + 76, y + h - 40); }, null, { seed: 2919, lw: 4 });
  if (t >= brWClaude[2]) for (const [sx, sy, k] of [[x + w / 2 + 280, y + 120, 0], [x + w / 2 - 290, y + 160, 1]]) { const d = since(t, brWClaude[2] + k * 0.08, 0.4), s = Math.sin(d * Math.PI) * 22;
    if (s > 1) mshape(c, q => { for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? s * 0.4 : s; i ? q.lineTo(sx + Math.cos(an) * rr, sy + Math.sin(an) * rr) : q.moveTo(sx + Math.cos(an) * rr, sy + Math.sin(an) * rr); } q.closePath(); }, PB.marigold, { seed: 2920 + k, dx: 1, dy: 1, lw: 2 }); } }
const brTCheer = brWClaude[2] + 0.06;
// a fist that pops up from below the frame and pumps (sleeve colour, skin), k = which way it leans
function brFist(c, t, x, k, sleeve, skin, d0) { const t0 = brTCheer + d0, d = t - t0; if (d < 0) return; const up = snap(t, t0, 0.2), pump = d > 0.2 && d < 1.0 ? 30 * Math.abs(Math.sin((d - 0.2) * 9)) : 0, hy = lerp(1240, 760, up) + pump, hx = x + k * 30 * up;
  mshape(c, q => capsule(q, x - k * 70, 1320, hx, hy + 50, 80, 64), sleeve, { seed: 2930 + d0 * 10, dx: 3, dy: 2, lw: 4 });
  mshape(c, q => q.ellipse(hx, hy, 70, 62, 0, 0, 7), skin, { seed: 2932 + d0 * 10, dx: 2, dy: 1, lw: 4 });
  mshape(c, q => { for (let i = 0; i < 3; i++) { q.moveTo(hx - 34 + i * 30, hy - 48); q.lineTo(hx - 32 + i * 30, hy - 16); } }, null, { seed: 2934 + d0 * 10, lw: 3.4 }); }
function brScreenView(c, t) { const tc = twos(t); paperB(c, 2900); spiral(c);
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), nightCol(PT.mint, true), { seed: 2940, dx: 9 });   // the night wall behind his desk
  PROPS.shelf(c, 1560, 210, 260, 560, { seed: 2941, col: nightCol(PT.wood, true) });
  mshape(c, q => q.rect(ROOM.x0, 860, ROOM.x1 - ROOM.x0, 1120 - 860), PB.marigold, { seed: 2942, dx: 6 });          // his desk top, to the frame's foot (the fists come up from it)
  c.save(); c.globalAlpha = 0.3; c.fillStyle = '#D6FBFF'; c.beginPath(); c.ellipse(960, 500, 640, 420, 0, 0, 7); c.fill(); c.restore();   // the screen's glow in the dark room
  const { x, y, w, h } = BR_SCR; mshape(c, q => rrect(q, x - 36, y - 36, w + 72, h + 72, 18), '#3E3B48', { seed: 2943, dx: 3, dy: 2, lw: 4 });   // the lid
  mshape(c, q => { q.moveTo(x - 60, y + h + 40); q.lineTo(x + w + 60, y + h + 40); q.lineTo(x + w + 130, 900); q.lineTo(x - 130, 900); q.closePath(); }, PT.steel, { seed: 2944, dx: 3, dy: 2, lw: 3.4 });   // the deck
  hair(c, q => { for (let r = 0; r < 3; r++) { const yy = y + h + 52 + r * 13; q.moveTo(x - 30 - r * 20, yy); q.lineTo(x + w + 30 + r * 20, yy); } }, 2945);
  brChat(c, tc); PROPS.mug(c, 250, 900, { s: 2.2, seed: 249 });
  brFist(c, tc, 640, -1, CAST.c1.top, CAST.c1.skin, 0); brFist(c, tc, 1290, 1, CAST.c4.top, CAST.c4.skin, 0.12); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // the page turn lands on the night wide; header + date on the top margin (Part 1's lab did CLUE 1 · THE RULE + 2020 the same way)
  team_night: { mv: MOVE.pan([1.0, 960, 540], { d: 60 }), draw: (c, t) => { brOffice(c, t);
    header(c, t, brN0 + 0.1, 'CLUE 2 · THE BRAKE', { size: 54, x: 168, y: 118, seed: 2801 }); swipeLabel(c, t, brWSummer, 860, 112, 'SUMMER 2022', { size: 54, seed: 2802 }); }, ppl: brPpl },
  team_count: { mv: MOVE.pan([1.06, 960, 545], { d: 70 }), draw: (c, t) => brCountView(c, t) },
  claude_screen: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => brScreenView(c, t) },
  // a close two-element shot: his face and hand over the lit dome, the lever upright at the right (HEAD START on the clean whiteboard above his head)
  button: { mv: MOVE.hand([2.5, 680, 600], { hand: 1.4 }), draw: (c, t) => { brOffice(c, t); cue(c, t, brWHead, 'HEAD START', 742, 436, { size: 30, rot: -0.04, seed: 2950 }); }, ppl: brPpl },
  // full: Dario, button, lever, the whiteboard behind (checklist) and the floor in front (START line); c1 in, c4 just out
  brake: { mv: MOVE.shake([1.38, 716, 588], { hits: [[brTYank + 0.03, 18]] }), draw: (c, t) => brOffice(c, t), ppl: brPpl },
  // the script's `tests` (+ the folded `race_line`), its own view since Kai's voice (main chat 27 Nov; John's pace folded it into `brake`):
  // back out to the whole night office on "more safety testing" (a clear size change from brake's 1.38 and window's 2.1): SAFETY TESTS ticks
  // in on the board, Dario points to it, c1's "ugh", the START line draws across the floor; a slow drift toward the board
  tests: { mv: { a: [1.0, 960, 540], b: [1.06, 910, 545] }, draw: (c, t) => brOffice(c, t), ppl: brPpl } });
BEDS.push(['office-ambience', V0('team_night'), V1('window')]);   // (main chat 27 Nov: one bed across the A -> B hard cut, no dip; block B's own window bed removed)

EVENT_BLOCKS.push((add, ev, S) => {
  // team_night: header, the pats on the lever, SUMMER 2022, typing, the screen flares, c1's hand, Dario looks, c4 turns, hands to hips
  add(brN0 + 0.1, S.write, -12); for (const k of brPats) add(k, 'metal-tap-pin', brLv('metal-tap-pin', -29)); add(brWSummer, S.badge, -14);
  ev.push(...busyEvents('type', brN0, brWHere, 21, { gain: -27 }), ...busyEvents('type', brN0, brWHere + 0.8, 22, { gain: -29 }));
  add(brWHere, 'sparkle-magic', brLv('sparkle-magic', -30)); add(brWHere + 0.15, 'sweep-small', -24); add(brWHere + 0.5, 'quick-swoosh-accent', -28);
  add(brWHere + 0.8, 'quick-swoosh-accent', -24); add(brWAnth, 'sweep-small', -27);
  // team_count: the heads pop up one by one (a ripple of pops), ~50 PEOPLE
  for (let i = 0; i < 9; i++) add(V0('team_count') + 0.06 + i * (brWFifty[2] + 0.24 - V0('team_count')) / 8, S.badge, -17 - i * 0.8);
  add(brWFifty[1] + 0.02, S.pop, -12);
  // claude_screen: question, typing dots, reply, CLAUDE writes on, two fists pop up (the team's small cheer, in the gap after "Claude.")
  add(brTChat + 0.08, 'message-pop', brLv('message-pop', -28)); add(brTChat + 0.42, 'typewriter-soft', -22); add(brTChat + 0.72, 'message-pop', brLv('message-pop', -28));
  add(brWClaude[1], S.write, -10); add(brWClaude[2] + 0.02, 'sparkle-magic', brLv('sparkle-magic', -33));
  add(brTCheer, 'sweep-small', -20); add(brTCheer + 0.04, 'kids-yay', -16);                                 // a small cheer: quieter than Part 1's cash-rain yay (-12)
  // button: the hand reaches in over the dome, inches down, HEAD START, the hand pulls up, eyes to the lever
  add(brTRel + 0.05, 'quick-swoosh-accent', -24); add(brTRel + 0.7, 'sweep-small', -27); ev.push(...cueEvents([{ t: brWHead }])); add(brWStart1[2] + 0.05, 'sweep-small', -25);
  // brake: hand snatched back, turn, grab, the strain (creak), THE YANK (designed moment: anchor safe-lock), the stagger, the light dies, c1's sigh
  add(brTTurn, 'quick-swoosh-accent', -20); add(brTGrab, PROP_SND.grab, brLv(PROP_SND.grab, -30)); add(brTGrab + 0.08, 'creak-door-wind', brLv('creak-door-wind', -30));
  add(brTYank, 'safe-lock', -8); add(brTYank + 0.12, SND.step, -20); add(brTOut + 0.2, 'light-switch', brLv('light-switch', -27));
  ev.push(...voxEvents([brC1R[2]], 'm'));
  // he points up: SAFETY TESTS writes on, three boxes tick, a fourth stays empty
  add(brTPoint, 'sweep-small', -24); add(brTSafe, S.write, -14);
  BR_LIST.rows.forEach(([, tt]) => { add(tt - 0.18, S.badge, -20); add(tt + 0.08, S.write, -16); }); add(BR_LIST.empty[1] - 0.18, S.badge, -20);
  // the START line draws across the floor, its flag springs up, START writes on, he crosses his arms; c1 glances at the line and types on
  add(brTRace, 'marker-line', -14); add(brTRace + 0.06, S.pop, -12); add(brTRace + 0.12, S.write, -16); add(brTRace + 0.1, 'quick-swoosh-accent', -24);
  ev.push(...busyEvents('type', V0('brake'), brTYank, 21, { gain: -29 }), ...busyEvents('type', brWTesting[2] + 0.55, V1('brake'), 21, { gain: -28 }));
});

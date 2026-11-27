// Part 2 block C: EXCHANGE COLLAPSE (slide:screens_red .. pie_crack), script shot a2_ftx ({serious}, {aim: dread}). Edit ONLY this file for these views.
// Part 1's exchange (p2.js exchangeView: the place, no extras), November 2022, empty: no people, no host, no gag, no emotion sounds, no jokes.
// Every change is the place's own state (`red`, `state: 'dark'`, `chair`, and the door's tape + BANKRUPT sign from PROPS.tape) plus Part 1's
// pie screen (p1_exchange.js `slice`: the coral FTX $500M slice on screen 3 of the top row), redrawn here because Part 2 doesn't load Part 1.
//   screens_red  a medium pan across the screen wall (dark_floor, the full wide, is its own view since Kai's voice: main chat 27 Nov). The coin screens go red one by one (from "And it gets worse"), NOVEMBER 2022 on "November",
//                FTX on "FTX"; the screens click off one by one, then the room's lights go out on "collapses". Only the pie screen stays lit,
//                glowing in the dark. A desk chair rolls in from the left and coasts to a stop.          [the script's dark_floor, folded in]
//   tape         the door: two strips of tape slap across it on "bankruptcy"; in the pause after the word the BANKRUPT sign slams on and is
//                stapled (the camera jolts on the first staple: the block's big beat), a second staple at its other corner.
//   pie_crack    the last lit screen: on "cheque" the coral slice cracks down its middle, the halves part and go grey; on "yet" a coral
//                scribble-out; on "just" the screen flickers, on "failed" it goes out. A quiet dark beat, then the page slides to Feb 2023.
const X2A = V0('screens_red'), X2B = V0('tape'), X2C = V0('pie_crack');
const x2w = (w, a) => wd(w, a);                                              // [word, start, end] (timeline.js WORDS)
const X2_AND = x2w('And', X2A - 0.1)[1], X2_WORSE = x2w('worse', X2A), X2_THAT = x2w('That', X2A)[1], X2_NOV = x2w('November', X2A)[1], X2_FTX = x2w('FTX', X2A)[1];
const X2_COLL = T('a2_ftx', 'collapses'), X2_BANK = T('a2_ftx', 'bankruptcy'), X2_BANK_END = x2w('bankruptcy', X2_BANK - 0.05)[2];
const X2_CHEQUE = x2w('cheque', X2C - 0.3)[1], X2_YET = x2w('yet', X2C)[1], X2_JUST = x2w('just', X2C)[1], X2_FAILED = x2w('failed', X2C)[1];

// ---------- screens_red: red one by one, the tags, the screens click off, the lights go out, the chair ----------
// the place turns its screens red in reading order: [time, how many are red] (screen 3 of the top row is under the pie screen)
const EX2_RED = [[X2_AND + 0.1, 1], [X2_WORSE[1] + 0.05, 2], [X2_WORSE[2] + 0.19, 4], [X2_THAT - 0.13, 7], [X2_NOV - 0.01, 10]];
const X2_TAG_D = X2_NOV + 0.03, X2_TAG_F = X2_FTX + 0.02;
// then they click off one by one, in no order, leading into the lights going out on "collapses" (the pie screen, k 2, stays on): [screen k, time]
const X2_OFF0 = X2_COLL - 0.74, EX2_OFF = [[9, 0], [5, 0.15], [0, 0.26], [7, 0.35], [3, 0.43], [8, 0.5], [1, 0.56], [6, 0.61], [4, 0.65]].map(([k, d]) => [k, X2_OFF0 + d]);
const X2_DARK = X2_COLL + 0.02;                                              // the room's lights go out (place state 'dark')
// the chair: rolls in from off the left edge, coasts past its mark a little and settles back (on twos)
const X2_CH0 = X2_COLL + 0.05, X2_CHD = 0.55, X2_CH1 = X2_CH0 + X2_CHD, EX2_CHX = [-130, 442, 430];
const ex2ChairX = tc => tc < X2_CH1 ? lerp(EX2_CHX[0], EX2_CHX[1], 1 - Math.pow(1 - clamp((tc - X2_CH0) / X2_CHD), 3)) : lerp(EX2_CHX[1], EX2_CHX[2], E(clamp((tc - X2_CH1) / 0.12)));

// ---------- tape: the strips, the sign, the staples (PROPS.tape's own geometry and seeds: x 1580, y 340, 190 x 390, seed 1606) ----------
const XD = { x: 1580, y: 340, w: 190, h: 390, sd: 1606 };
// the strips land on "bankruptcy" once the tape view is up (Kai natural, 27 Nov: the word now starts 0.2 s before the cut, so the first
// strip waits for the view), the sign and the staple follow in the pause after the word
// the staple waits out Kai's breath after "bankruptcy." (it runs to ~0.4 s after the word: a staple on it was clamped by the words-first cap)
// and lands 0.2 s before "Anthropic's"; its second click follows 0.18 s later, still before the word
const X2_ANT = wd("Anthropic's", X2_BANK)[1];
const X2_T1 = Math.max(X2_BANK + 0.03, X2B + 0.06), X2_T2 = X2_T1 + 0.17, X2_STAPLE = Math.max(X2_BANK_END + 0.1, X2_T2 + 0.33, X2_ANT - 0.2), X2_STAPLE2 = X2_STAPLE + 0.18, X2_SIGN_IN = X2_STAPLE - 0.08, X2_SIGN_OK = X2_STAPLE + 0.35;
const XD_STRIPS = [[[XD.x, XD.y], [XD.x + XD.w, XD.y + XD.h], X2_T1], [[XD.x + XD.w, XD.y], [XD.x, XD.y + XD.h], X2_T2]];
const XD_SIGN = [XD.x + XD.w / 2, XD.y + XD.h * 0.32 + 33];                  // the sign's centre
// the door's tape: strips pulled across (u 0..1 each), then the sign slams on (from 1.22x in 0.08 s, a small kick) and is stapled.
// Once it has settled it is exactly the place's own PROPS.tape look (taped + sign 'BANKRUPT'), drawn over the door's window (kept, so the
// door matches screens_red: the place's `taped` option would drop the window).
function ex2Tape(c, t) { if (t < X2_T1) return;
  if (t >= X2_SIGN_OK) PROPS.tape(c, XD.x, XD.y, XD.w, XD.h, { sign: 'BANKRUPT', seed: XD.sd });
  else { for (const [a, b, t0] of XD_STRIPS) { const u = E(clamp((t - t0) / 0.12)); if (u <= 0) continue;
      mshape(c, p => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); p.save(); p.translate(a[0], a[1]); p.rotate(ang); p.rect(0, -14, L * u, 28); p.restore(); }, PB.marigold, { seed: XD.sd + a[0], dx: 0, dy: 0, lw: 2 }); }
    if (t >= X2_SIGN_IN) { const d = t - X2_STAPLE, s = d < 0 ? lerp(1.22, 1, Math.pow(clamp((t - X2_SIGN_IN) / 0.08), 2)) : 1 + 0.04 * Math.exp(-14 * d) * Math.cos(26 * d), r = d < 0 ? 0.05 * (-d / 0.08) : 0;
      at(c, XD_SIGN[0], XD_SIGN[1], 1, q => { q.rotate(r); q.scale(s, s); q.translate(-XD_SIGN[0], -XD_SIGN[1]);
        mshape(q, p => p.rect(XD.x + XD.w / 2 - 100, XD.y + XD.h * 0.32, 200, 66), '#FFFFFF', { seed: XD.sd + 3, dx: 3, dy: 2 });
        mtext(q, 'BANKRUPT', XD.x + XD.w / 2, XD.y + XD.h * 0.32 + 46, 34, null, { seed: XD.sd + 4, ink: '#C0392B' }); ex2Staples(q, t); }); } }
  if (t >= X2_SIGN_OK) ex2Staples(c, t); }
// two staples along the sign's top edge (steel bars), each on its own thunk
const ex2Staples = (c, t) => [[XD.x + 13, X2_STAPLE], [XD.x + XD.w - 13, X2_STAPLE2]].forEach(([x, t0], i) => { if (t >= t0) mshape(c, p => p.rect(x - 13, XD.y + XD.h * 0.32 + 7, 26, 6), PT.steel, { seed: 2071 + i, dx: 1, dy: 1, lw: 2 }); });

// ---------- pie_crack: Part 1's pie screen (p1_exchange.js exchangeScreens: same place, size, slices, seeds, labels; no "own money" loop) ----------
const XP = { x: 650, y: 200, w: 220, h: 160, cx: 720, cy: 282, r: 52 }, XA0 = -Math.PI / 2, XA1 = XA0 + Math.PI * 2 * 500 / 580, XAM = (XA0 + XA1) / 2;
const XP0 = [XP.cx + Math.cos(XAM) * 6, XP.cy + Math.sin(XAM) * 6];           // the coral slice juts out 6 px along its middle
// the crack: a zig-zag down the slice's middle, from its point (XZ[0]) to the rim (XZ[6])
const XZ = [0, 1, 2, 3, 4, 5, 6].map(k => { const u = k / 6, a = k === 0 || k === 6 ? 0 : (k % 2 ? 5 : -5); return [XP0[0] + Math.cos(XAM) * XP.r * u - Math.sin(XAM) * a, XP0[1] + Math.sin(XAM) * XP.r * u + Math.cos(XAM) * a]; });
const X2_CRACK = X2_CHEQUE + 0.02, X2_SPLIT = X2_CRACK + 0.14, X2_SCRIB = X2_YET + 0.12, X2_FL1 = X2_JUST + 0.01, X2_FL2 = X2_JUST + 0.13, X2_OUT = X2_FAILED + 0.03;
const EX2_GREY = PT.steelDk;
// how lit the pie screen is: 1, two flicker dips on "just", out on "failed"
const ex2Lit = t => t >= X2_OUT ? 0 : (t >= X2_FL1 && t < X2_FL1 + 0.07) ? 0.3 : (t >= X2_FL2 && t < X2_FL2 + 0.05) ? 0.45 : 1;
function ex2Pie(c, t, dark) { const lit = ex2Lit(t), { x, y, w, h, cx, cy, r } = XP;
  if (lit <= 0) { PROPS.coinScreen(c, x, y, w, h, { state: 'off', seed: 1618 }); return; }           // the place's own off screen (screen k 2)
  if (dark) { c.save(); c.globalAlpha = 0.3 * lit; c.filter = 'blur(16px)'; c.fillStyle = '#FFF6D8'; c.beginPath(); rrect(c, x - 26, y - 22, w + 52, h + 44, 30); c.fill(); c.restore(); }   // the only light in the room
  c.save(); c.fillStyle = '#FFFFFF'; c.fillRect(x + 8, y + 8, w - 16, h - 16); c.restore();
  const split = snap(t, X2_SPLIT, 0.16), col = hexMix(PB.coral, EX2_GREY, 0.78 * E(clamp((t - X2_CRACK - 0.18) / 0.27)));
  if (t < X2_SPLIT) { mshape(c, p => { p.moveTo(XP0[0], XP0[1]); p.arc(XP0[0], XP0[1], r, XA0, XA1); p.closePath(); }, col, { seed: 1611, dx: 2, dy: 1, lw: 3 });
    const k = since(t, X2_CRACK, 0.14); if (k > 0) strokePart(c, densify([...XZ].reverse(), 4), E(k), PB.ink, 3); }   // the crack runs in from the rim
  else for (const [a0, a1, sd] of [[XA0, XAM, 1611], [XAM, XA1, 1612]]) { const dm = (a0 + a1) / 2, sx = Math.cos(dm) * 5 * split, sy = Math.sin(dm) * 5 * split, Q = XZ.map(([px, py]) => [px + sx, py + sy]);
    mshape(c, p => { if (a0 === XA0) { p.moveTo(Q[0][0], Q[0][1]); p.arc(XP0[0] + sx, XP0[1] + sy, r, a0, a1); for (let i = 5; i >= 0; i--) p.lineTo(Q[i][0], Q[i][1]); }
      else { p.moveTo(Q[0][0], Q[0][1]); for (let i = 1; i <= 6; i++) p.lineTo(Q[i][0], Q[i][1]); p.arc(XP0[0] + sx, XP0[1] + sy, r, a0, a1); } p.closePath(); }, col, { seed: sd, dx: 2, dy: 1, lw: 3 }); }
  mshape(c, p => { p.moveTo(cx, cy); p.arc(cx, cy, r, XA1, Math.PI * 1.5); p.closePath(); }, PB.marigold, { seed: 1610, dx: 2, dy: 1, lw: 3 });
  mtext(c, 'FTX', x + 166, y + 74, 26, PB.coral, { seed: 1615 }); mtext(c, '$500M', x + 166, y + 108, 24, PB.coral, { seed: 1616 });
  scribbleOut(c, t, X2_SCRIB, [cx - 34, cy - 24, cx + 50, cy + 58], { lw: 7, seed: 2061 });          // the scribble-out over the slice ("biggest cheque yet")
  if (lit < 1) { c.save(); c.globalAlpha = 0.85 * (1 - lit); c.fillStyle = PT.slate; c.fillRect(x + 8, y + 8, w - 16, h - 16); c.restore(); } }

// ---------- the room at time t: the place's own options, and what this block draws on its back wall ----------
function ex2O(t) { const tc = twos(t), o = { red: EX2_RED.reduce((n, [t0, k]) => t >= t0 ? k : n, 0) / 10 };
  if (t >= X2_DARK) o.state = 'dark';
  if (tc >= X2_CH0) o.chair = ex2ChairX(tc);
  return o; }
function ex2Wall(c, t) { const dark = t >= X2_DARK;
  if (!dark) for (const [k, t0] of EX2_OFF) if (t >= t0) PROPS.coinScreen(c, 150 + (k % 5) * 250, 200 + Math.floor(k / 5) * 190, 220, 160, { state: 'off', seed: 1610 + k * 4 });   // the place's own off screen
  if (R_().words) ex2Pie(c, t, dark); }
// after the door is taped (pie_crack): the place's own taped state (the door is out of frame there)
const ex2Room = (c, t, o = {}) => exchangeView(c, t, { far: cc => { ex2Wall(cc, t); if (!o.taped) ex2Tape(cc, t); } }, { ...ex2O(t), ...o });

const ex2Tags = (c, t) => { swipeLabel(c, t, X2_TAG_D, 190, 118, 'NOVEMBER 2022', { size: 52, seed: 2051 }); swipeLabel(c, t, X2_TAG_F, 660, 118, 'FTX', { size: 52, col: PB.coral, seed: 2052 }); };
Object.assign(B_FOCUS, { tape: [XD.x - 10, XD.y - 10, XD.x + XD.w + 10, XD.y + XD.h + 10, 'the taped door'], pie_crack: [XP.x, XP.y, XP.x + XP.w, XP.y + XP.h, 'the pie screen'] });
Object.assign(VIEWS, {
  // a slow pan left to right with the red cascade (pan clamps to the page: z 1.08, focus x 905 -> 1015); tags on the page margin, top left
  // (main chat 27 Nov, Kai's voice: `dark_floor` is its own view now, so screens_red is a medium pan across the screen wall and the full wide is
  // dark_floor: a clear size change in one room. The tags are drawn in both, at the same place on the wall, so neither pops at the cut.)
  screens_red: { mv: MOVE.pan([1.45, 765, 416], { d: 70 }),   /* x 81..1449: inside the room's walls (ROOM x 80..1840), the door out; Kai natural 27 Nov: NOVEMBER 2022 now writes on late in the view, a 200 px pan had carried it off the left edge, and y 416 keeps its top 24 px clear of the frame */ draw: (c, t) => { ex2Room(c, t); ex2Tags(c, t); } },
  // the script's dark_floor: the whole floor, still; the screens click off, the lights go out, the chair rolls in and stops, the door is taped
  dark_floor: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => { ex2Room(c, t); ex2Tags(c, t); } },
  // medium on the door from a little below (level), a jolt on the first staple
  tape: { mv: LEVEL.low([1.8, 1675, 480], { hits: [[X2_STAPLE, 5]] }), draw: (c, t) => ex2Room(c, t) },
  // close on the pie screen, a slow push
  pie_crack: { mv: MOVE.push([2.8, 760, 295]), draw: (c, t) => ex2Room(c, t, { taped: true, sign: 'BANKRUPT' }) } });

// ---------- sounds: low and sparse, one per visible action (library sounds; levels set by each file's loudness, sound_lufs.js) ----------
// No bed: Part 1's exchange had the crowd-talking bed; here the same room is silent, and that silence is the collapse. The few sounds
// (clicks, the lights' thunk, the chair, the tape, the staple, the crack) sit in it, which also gives the staple room to land.
// Big beat: the BANKRUPT staple at X2_STAPLE (~37.59 s, in the narration's gap after "bankruptcy."), anchor 'stamp-thud' + 'metal-tap-pin'.
EVENT_BLOCKS.push((add, ev, S) => {
  // screens_red: each red step a muted tock, the two tags, the screens clicking off, the lights' thunk, the chair rolling and settling
  EX2_RED.forEach(([t0], i) => add(t0, 'key-single', i < 2 ? -19 : -17));
  add(X2_TAG_D, S.badge, -18); add(X2_TAG_F, S.badge, -18);
  [0, 2, 5, 8].forEach((i, j) => add(EX2_OFF[i][1], 'light-switch', -20 - 2 * j));
  add(X2_DARK, 'safe-lock', -14); add(X2_DARK + 0.02, 'suspense-bass', -16);
  add(X2_CH0 + 0.05, 'heavy-sliding-door', -9); add(X2_CH1, 'stamp-thud', -19);
  // tape: two strips pulled across, the sign slams on with the first staple (the big beat), the second staple
  add(X2_T1, 'tape-switch', -16); add(X2_T2, 'tape-switch', -18);
  add(X2_SIGN_IN, 'paper-flick', -17); add(X2_STAPLE, 'stamp-thud', -3); add(X2_STAPLE, 'metal-tap-pin', -7);
  add(X2_STAPLE2, 'metal-tap-pin', -13); add(X2_STAPLE2, 'stamp-thud', -13);
  // pie_crack: the crack (dry crack + a low body), the scribble, the flicker, the screen going out
  add(X2_CRACK, 'wood-hard-hit', -10); add(X2_CRACK, 'impact-blow', -19);
  add(X2_SCRIB, S.write, -16);
  add(X2_FL1, 'radio-static', -30); add(X2_OUT, 'light-switch', -16);
});

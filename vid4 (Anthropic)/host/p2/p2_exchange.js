// Part 2 block C: EXCHANGE COLLAPSE (slide:screens_red .. pie_crack), script shot a2_ftx ({serious}, {aim: dread}). Edit ONLY this file for these views.
// Part 1's exchange (p2.js exchangeView: the place, no extras), November 2022, empty: no people, no host, no gag, no emotion sounds, no jokes.
// Every change is the place's own state (`red`, `state: 'dark'`, `chair`, and the door's tape + BANKRUPT sign from PROPS.tape) plus Part 1's
// pie screen (p1_exchange.js `slice`: the coral FTX $500M slice on screen 3 of the top row), redrawn here because Part 2 doesn't load Part 1.
//   screens_red  a medium pan across the screen wall (dark_floor, the full wide, is its own view since Kai's voice: main chat 27 Nov). The coin screens go red one by one (from "And it gets worse"), NOVEMBER 2022 on "November",
//                FTX on "FTX"; the screens click off one by one, then the room's lights go out on "collapses". Only the pie screen stays lit,
//                glowing in the dark. A desk chair rolls in from the left and coasts to a stop.          [the script's dark_floor, folded in]
//   tape         the door: two strips of tape slap across it on "bankruptcy"; in the pause after the word the BANKRUPT sign slams on and is
//                stapled (the camera jolts on the first staple: the block's big beat), a second staple at its other corner.
//   empty_vault  (script v2.3) the vault room behind the floor: its round door swings open to its stop, bare shelves, one empty strap   [new]
//   eight_b      (script v2.3) a card slaps across the vault: $8,000,000,000+ MISSING, US REGULATOR ESTIMATE                           [new]
//   to_firm      (script v2.3) a faceless silhouette wheels the cash to the TRADING FIRM door; it slams behind him                       [new]
//                (the three are drawn in their own section below, before the sounds)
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
// and lands 0.5 s after the word ends (47.43, the approved moment); its second click follows 0.18 s later. Script v2.3 (30 Nov): the next word
// is now "Its" (48.08, a 0.45 s pause was added after "bankruptcy."), so the staple no longer waits for "Anthropic's" (now 59.13, two views
// later: anchored there it fired during to_firm); it stays at least 0.2 s before "Its".
const X2_ITS = wd('Its', X2_BANK)[1];
const X2_T1 = Math.max(X2_BANK + 0.03, X2B + 0.06), X2_T2 = X2_T1 + 0.17, X2_STAPLE = Math.min(Math.max(X2_BANK_END + 0.5, X2_T2 + 0.33), X2_ITS - 0.2), X2_STAPLE2 = X2_STAPLE + 0.18, X2_SIGN_IN = X2_STAPLE - 0.08, X2_SIGN_OK = X2_STAPLE + 0.35;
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

// ================= script v2.3 (owner 30 Nov, after the rough act sketches): the vault room, three views between `tape` and `pie_crack` =================
// "Its customers' money is missing: more than eight billion dollars, a US regulator estimates. Prosecutors say those deposits went to pay
// debts at Bankman-Fried's own trading firm." The vault is in a back room of the same dead exchange: its wall, floor and floor gloss at
// night 0.9 (the lights went out on "collapses"). The light is the vault's own bulb, hanging inside it (and in to_firm the trading firm's
// light through its door). Nobody but one generic faceless silhouette (the kit's faceless look, all dark; not Part 1's sbf), under
// PROSECUTORS SAY the whole time he moves the cash. {serious}: no gag, no emotion sounds, no host, no bed.
//   empty_vault  medium, handheld: the round vault door is still swinging open (creak) and thuds to its stop; the bulb inside swings,
//                dust in its light; bare shelves with clean patches where the bundles stood, CUSTOMERS' MONEY points at them; on "missing"
//                an empty paper strap slips off the middle shelf and flutters to the vault's floor.
//   eight_b      insert on the vault: on "eight" a card slaps across its mouth, taped to the ring: $8,000,000,000+ MISSING (camera jolt, the
//                bulb swings); US REGULATOR ESTIMATE swipes onto the card's foot on "US"; in the pause after "estimates." the loose door
//                creaks a little wider.
//   to_firm      medium pan: the silhouette pushes a cart of cash bundles from the vault toward a door (bundles jolt on his steps); the
//                door opens from inside on "Bankman" and light floods out; he heaves the cart up into the doorway, lets go (it rolls on
//                out of sight), walks in after it and stands in the light; TRADING FIRM writes onto the plaque over the door on "trading";
//                in the pause after "firm." the door swings shut and SLAMS (camera jolt, dust off the lintel, the plaque swings, the vault's
//                bulb swings): the new views' big beat.
// the words
const X2V = V0('empty_vault'), X2E = V0('eight_b'), X2F = V0('to_firm');
const X2_MISS = x2w('missing', X2B)[1], X2_EIGHT = x2w('eight', X2B)[1], X2_US = x2w('US', X2_EIGHT)[1], X2_EST1 = x2w('estimates', X2_US)[2];
const X2_BKM = x2w('Bankman', X2F)[1], X2_TRD = x2w('trading', X2F)[1], X2_FIRM1 = x2w('firm', X2_TRD)[2];
// empty_vault: the door is mid-swing at the cut and thuds to its stop; the strap slips on "missing" and lands 0.6 s later
const X2_STOP = X2V + 0.56, X2_STRAP0 = X2_MISS + 0.02, X2_STRAP1 = X2_STRAP0 + 0.6;
// eight_b: the card slaps on "eight", the source on "US", the door creaks wider in the pause after "estimates."
const X2_SLAP = X2_EIGHT, X2_CRK = X2_EST1 + 0.06;
// to_firm: a held beat, the push to the door, the door opens on "Bankman", the heave up into the doorway, he lets go, walks in after it,
// stands in the light, the door swings shut and slams just after "firm." (in the pause before "Anthropic's")
const X2_PUSH = X2F + 0.29, X2_ARR = X2_PUSH + 1.95, X2_DOPEN = X2_BKM - 0.1, X2_DOPEN1 = X2_DOPEN + 0.32, X2_HEAVE = X2_DOPEN + 0.23, X2_REL = X2_HEAVE + 0.5,
  X2_WALK = X2_REL + 0.03, X2_IN = X2_WALK + 0.87, X2_SLAM = X2_FIRM1 + 0.04, X2_CLOSE = X2_SLAM - 0.24;

// ---------- the vault: a round steel door in a ring, open (hinged on its left), a bulb inside, three bare shelves ----------
const XVT = { cx: 640, cy: 480, r: 190, R: 222, T: 62, hx: 418 }, XVT_SHELF = [418, 500, 582];   // mouth centre + radius, ring radius, door thickness, hinge x; shelf tops
const XVT_RING = nightCol(PT.steelDk, 0.6), XVT_FACE = nightCol(PT.steel, 0.55), XVT_EDGE = nightCol(PT.steelDk, 0.9), XVT_IN = '#E2D2AC', XVT_FLOOR = '#C9B387', XVT_LIGHT = '255,238,190';
// the door's open angle in degrees (90 = square to the wall): 73 at the cut and still swinging, its stop at 104 (a small rebound), 109 after the creak
const ex2VaultAng = tc => 40 + 64 * (1 - Math.pow(1 - clamp((tc - X2V + 0.25) / (X2_STOP - X2V + 0.25)), 2)) - (tc > X2_STOP ? 3.5 * Math.exp(-7 * (tc - X2_STOP)) * Math.sin(17 * (tc - X2_STOP)) : 0) + 5 * E(clamp((tc - X2_CRK) / 0.6));
// the bulb swings a little all the time; the door's thud, the card's slap and the slam set it swinging harder (radians)
const X2_KICK = [[X2_STOP, 0.1], [X2_SLAP, 0.12], [X2_SLAM, 0.16]];
const ex2Sway = tc => 0.05 * Math.sin(tc * 2.1) + X2_KICK.reduce((a, [t0, A]) => a + (tc > t0 ? A * Math.exp(-1.1 * (tc - t0)) * Math.sin(5.4 * (tc - t0)) : 0), 0);
// the empty paper strap: on the middle shelf's edge, slips off on "missing", flutters down, lies flat on the vault's floor
function ex2Strap(c, tc) { const u = clamp((tc - X2_STRAP0) / (X2_STRAP1 - X2_STRAP0)), x = lerp(735, 700, u) + 14 * Math.sin(u * 8) * (1 - u), y = lerp(XVT_SHELF[1] - 7, 652, u * u);
  at(c, x, y, 1, q => { q.rotate(u >= 1 ? 0.1 : 0.8 * Math.sin(u * 10) * (1 - 0.6 * u)); q.scale(1, u >= 1 ? 0.5 : 1);
    mshape(q, p => rrect(p, -28, -7, 56, 14, 6), PB.marigold, { seed: 2612, dx: 2, dy: 1, lw: 2.2 }); mshape(q, p => { p.moveTo(-20, 0); p.lineTo(20, 0); }, null, { seed: 2613, lw: 1.6 }); }); }
function ex2Vault(c, t) { const tc = twos(t), { cx, cy, r, R } = XVT, sw = ex2Sway(tc), bx = cx + Math.sin(sw) * 64, by = cy - r + 8 + Math.cos(sw) * 64;
  // its light: a soft halo on the wall round the ring, a pool on the floor in front
  c.save(); let g = c.createRadialGradient(cx, cy, r * 0.8, cx, cy, R + 130); g.addColorStop(0, `rgba(${XVT_LIGHT},0.24)`); g.addColorStop(1, `rgba(${XVT_LIGHT},0)`); c.fillStyle = g; c.fillRect(cx - R - 140, cy - R - 140, 2 * R + 280, 2 * R + 280);
  g = c.createRadialGradient(cx + 20, 800, 10, cx + 20, 800, 330); g.addColorStop(0, `rgba(${XVT_LIGHT},0.3)`); g.addColorStop(1, `rgba(${XVT_LIGHT},0)`); c.fillStyle = g; c.beginPath(); c.ellipse(cx + 20, 800, 330, 72, 0, 0, 7); c.fill(); c.restore();
  // the steel ring and its rivets
  mshape(c, q => q.arc(cx, cy, R, 0, 7), XVT_RING, { seed: 2620 });
  c.save(); c.fillStyle = PB.ink; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + 0.2; c.beginPath(); c.arc(cx + Math.cos(a) * (R - 15), cy + Math.sin(a) * (R - 15), 3.6, 0, 7); c.fill(); } c.restore();
  // inside: the back wall, the floor, three bare shelves with clean patches where the bundles stood, the strap, the bulb's light, dust in it
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip();
  c.fillStyle = XVT_IN; c.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  mshape(c, q => q.rect(cx - r - 10, cy + 128, 2 * r + 20, r), XVT_FLOOR, { seed: 2622, dx: 0, dy: 0 });
  XVT_SHELF.forEach((y, i) => { c.save(); c.fillStyle = 'rgba(255,255,255,0.4)'; for (let k = -1; k <= 1; k++) c.fillRect(cx + k * 82 - 34, y - 46, 68, 46); c.restore();
    mshape(c, q => q.rect(cx - r - 10, y, 2 * r + 20, 12), PT.steel, { seed: 2623 + i, dx: 2, dy: 1, lw: 2.6 }); });
  ex2Strap(c, tc);
  g = c.createRadialGradient(bx, by, 6, bx, by, 240); g.addColorStop(0, `rgba(${XVT_LIGHT},0.62)`); g.addColorStop(1, `rgba(${XVT_LIGHT},0)`); c.fillStyle = g; c.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const rd = rng(2650); for (let i = 0; i < 18; i++) { const ax = rd(), ay = rd(), ph = rd() * 6.28, sp = 6 + rd() * 8, x = cx - 150 + ax * 300 + 9 * Math.sin(tc * 0.8 + ph), y = cy - 150 + (ay * 300 + tc * sp) % 300;
    const a = 0.8 * clamp(1 - Math.hypot(x - bx, y - by) / 230); if (a > 0.04) { c.fillStyle = `rgba(255,250,232,${a.toFixed(3)})`; c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill(); } }
  c.save(); c.strokeStyle = PB.ink; c.lineWidth = 2.6; c.beginPath(); c.moveTo(cx, cy - r); c.lineTo(bx - Math.sin(sw) * 14, by - Math.cos(sw) * 14); c.stroke(); c.restore();
  at(c, bx, by, 1, q => { q.rotate(-sw); mshape(q, p => p.rect(-7, -20, 14, 10), PT.slate, { seed: 2614, dx: 1, dy: 1, lw: 2 });
    q.save(); q.fillStyle = '#FFF7D6'; q.beginPath(); q.arc(0, 0, 12, 0, 7); q.fill(); q.restore(); mshape(q, p => { p.arc(0, 0, 12, 0, 7); p.moveTo(-12, 0); p.lineTo(12, 0); p.moveTo(0, -12); p.lineTo(0, 12); }, null, { seed: 2615, lw: 1.8 }); });
  c.save(); c.strokeStyle = 'rgba(30,30,50,0.3)'; c.lineWidth = 30; c.beginPath(); c.arc(cx, cy, r - 4, 0, 7); c.stroke(); c.restore();   // the vault wall's depth, in shade
  c.restore();
  mshape(c, q => q.arc(cx, cy, r, 0, 7), null, { seed: 2621, lw: 3.6 });
  for (const y of [cy - 130, cy + 96]) mshape(c, q => q.rect(XVT.hx - 14, y, 36, 34), XVT_EDGE, { seed: 2624 + (y > cy ? 1 : 0), dx: 2, dy: 1, lw: 2.6 }); }
// the door, open by deg about its hinge on the ring's left: its thick edge, then the face we see (the outside with its spoked wheel before
// 90 deg, the inside with its bolt work after)
function ex2Leaf(c, deg) { const a = deg * Math.PI / 180, { cy, r, R, T, hx } = XVT, rr = r + 14, co = Math.cos(a), si = Math.sin(a), k = Math.max(0.03, Math.abs(co)), hw = rr * k;
  const Xf = hx + R * co, Xb = Xf + T * si, xl = Math.min(Xf, Xb), xr = Math.max(Xf, Xb), front = co > 0, X0 = front ? Xf : Xb, P = (u, v) => [X0 + u * k, cy + v];
  mshape(c, q => { q.moveTo(xl, cy + rr); q.ellipse(xl, cy, hw, rr, 0, Math.PI / 2, Math.PI * 1.5); q.lineTo(xr, cy - rr); q.ellipse(xr, cy, hw, rr, 0, -Math.PI / 2, Math.PI / 2); q.closePath(); }, XVT_EDGE, { seed: 2630, dx: 3, dy: 2 });
  mshape(c, q => q.ellipse(X0, cy, hw, rr, 0, 0, 7), XVT_FACE, { seed: 2631, dx: 3, dy: 2 });
  if (front) { mshape(c, q => q.ellipse(X0, cy, hw * 0.72, rr * 0.72, 0, 0, 7), null, { seed: 2632, lw: 2.6 });
    mshape(c, q => { for (let i = 0; i < 3; i++) { const b = i / 3 * Math.PI + 0.3, A = P(Math.cos(b) * rr * 0.42, Math.sin(b) * rr * 0.42), B = P(-Math.cos(b) * rr * 0.42, -Math.sin(b) * rr * 0.42); q.moveTo(A[0], A[1]); q.lineTo(B[0], B[1]); } }, null, { seed: 2633, lw: 7 });
    mshape(c, q => q.ellipse(X0, cy, Math.max(3, rr * 0.14 * k), rr * 0.14, 0, 0, 7), PB.marigold, { seed: 2634, dx: 1, dy: 1 }); return; }
  mshape(c, q => q.ellipse(X0, cy, hw * 0.8, rr * 0.8, 0, 0, 7), null, { seed: 2635, lw: 2.2 });
  mshape(c, q => { for (let i = 0; i < 4; i++) { const b = i / 4 * 6.283 + 0.78, B = P(Math.cos(b) * rr * 0.74, Math.sin(b) * rr * 0.74); q.moveTo(X0, cy); q.lineTo(B[0], B[1]); } }, null, { seed: 2636, lw: 5 });
  c.save(); for (let i = 0; i < 10; i++) { const b = i / 10 * 6.283 + 0.31, [x, y] = P(Math.cos(b) * rr * 0.9, Math.sin(b) * rr * 0.9); c.fillStyle = PT.steelDk; c.beginPath(); c.ellipse(x, y, Math.max(2.5, 11 * k), 11, 0, 0, 7); c.fill(); c.strokeStyle = PB.ink; c.lineWidth = 2; c.stroke(); } c.restore();
  mshape(c, q => q.ellipse(X0, cy, Math.max(4, rr * 0.2 * k), rr * 0.2, 0, 0, 7), PT.steelDk, { seed: 2637, dx: 1, dy: 1 }); }

// ---------- the card slapped across the vault's mouth (eight_b on): taped to the ring, the source swiped onto its foot ----------
const XCD = { x: 690, y: 545, w: 430, h: 178, rot: -0.05 };
function ex2Card(c, t) { if (t < X2_SLAP) return; const d = t - X2_SLAP, s = d < 0.09 ? lerp(1.5, 1, E(d / 0.09)) : kick(d - 0.09), { w, h } = XCD;
  at(c, XCD.x, XCD.y, 1, q => { q.rotate(XCD.rot + (d < 0.09 ? 0.06 * (1 - d / 0.09) : 0)); q.scale(s, s);
    mshape(q, p => p.rect(-w / 2, -h / 2, w, h), CHEQUE, { seed: 2640, dx: 4, dy: 3 });
    for (const sx of [-1, 1]) mshape(q, p => { p.save(); p.translate(sx * (w / 2 - 4), -h / 2 + 4); p.rotate(-sx * 0.6); p.rect(-32, -11, 64, 22); p.restore(); }, PB.marigold, { seed: 2641 + (sx > 0 ? 1 : 0), dx: 0, dy: 0, lw: 2 });
    mtext(q, '$8,000,000,000+', 0, -h / 2 + 66, 48, PB.coral, { seed: 2643 });
    mtext(q, 'MISSING', 0, -h / 2 + 118, 42, null, { seed: 2644 });
    swipeLabel(q, t, X2_US, -w / 2 + 34, h / 2 - 16, 'US REGULATOR ESTIMATE', { size: 22, seed: 2645 }); }); }

// ---------- the TRADING FIRM door (back wall, right): opens inward (hinged on its left jamb) onto the trading firm's lit room ----------
const XFD = { x: 1440, y: 370, w: 260, h: 370 }, XFD_LEAF = hexMix('#B4544A', PT.night, 0.4), XFD_PLATE = hexMix('#FFFFFF', PT.night, 0.2), XFD_LIGHT = '255,228,160', XWALL = 748;   // XWALL: the wall's foot; past it, a thing is in the room beyond
// its open angle (deg): shut; opens on "Bankman" (fast, then easing); swings shut, faster and faster, slams; rattles in its frame
const ex2DoorAng = tc => tc < X2_DOPEN ? 0 : tc < X2_CLOSE ? 82 * (1 - Math.pow(1 - clamp((tc - X2_DOPEN) / (X2_DOPEN1 - X2_DOPEN)), 2.2)) : tc < X2_SLAM ? 82 * (1 - Math.pow((tc - X2_CLOSE) / (X2_SLAM - X2_CLOSE), 2)) : 2.5 * Math.exp(-10 * (tc - X2_SLAM)) * Math.abs(Math.sin(34 * (tc - X2_SLAM)));
// the doorway (beyond: what has gone through, drawn only there), the leaf, the frame
function ex2FirmDoor(c, tc, beyond) { const b = ex2DoorAng(tc) * Math.PI / 180, { x, y, w, h } = XFD, open = 1 - Math.cos(b), xf = x + w * Math.cos(b), i = 18 * Math.sin(b);
  if (open > 0.002) { c.save(); c.globalAlpha = Math.min(1, 1.2 * open) * 0.5; c.filter = 'blur(20px)'; c.fillStyle = `rgb(${XFD_LIGHT})`; c.fillRect(x - 34, y - 34, w + 68, h + 34); c.restore(); }   // a halo round the frame
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  if (open > 0.002) { c.fillStyle = '#FFEFC4'; c.fillRect(x, y, w, h); c.fillStyle = '#F3D898'; c.fillRect(x, y + h - 30, w, 30); hair(c, q => { q.moveTo(x, y + h - 30); q.lineTo(x + w, y + h - 30); }, 2681); beyond(c); }
  mshape(c, q => { q.moveTo(x, y); q.lineTo(xf, y + i); q.lineTo(xf, y + h - i); q.lineTo(x, y + h); q.closePath(); }, XFD_LEAF, { seed: 2680, dx: 3, dy: 2 });
  if (Math.cos(b) > 0.25) mshape(c, q => q.arc(x + (w - 26) * Math.cos(b), y + h * 0.55, 8, 0, 7), PB.marigold, { seed: 2683, dx: 1, dy: 1, lw: 2.4 });
  c.restore();
  mshape(c, q => q.rect(x - 10, y - 10, w + 20, h + 10), null, { seed: 2682, lw: 4 }); }
// its light on the floor (a wedge widening toward us), drawn before the things in front of the wall
function ex2FirmLight(c, tc) { const b = ex2DoorAng(tc) * Math.PI / 180, open = Math.min(1, 1.2 * (1 - Math.cos(b))), { x, y, w, h } = XFD, xf = x + w * Math.cos(b); if (open < 0.01) return;
  c.save(); c.globalAlpha = 0.34 * open; c.fillStyle = `rgb(${XFD_LIGHT})`; c.beginPath(); c.moveTo(xf, y + h + 2); c.lineTo(x + w, y + h + 2); c.lineTo(x + w + 190, ROOM.fl); c.lineTo(xf - 70, ROOM.fl); c.closePath(); c.fill(); c.restore(); }
// the plaque over the door: blank until "trading", then TRADING FIRM writes on; it swings on its hook when the door slams
function ex2Plaque(c, t, tc) { const d = tc - X2_SLAM, { x, w } = XFD;
  at(c, x + w / 2, XFD.y - 58, 1, q => { q.rotate(d > 0 ? 0.035 * Math.exp(-6 * d) * Math.sin(30 * d) : 0); mshape(q, p => p.rect(-w / 2 + 10, 0, w - 20, 46), XFD_PLATE, { seed: 2685, dx: 3, dy: 2 });
    writeOn(q, t, X2_TRD, 'TRADING FIRM', 0, 33, 28, null, { rate: 30, seed: 2686 }); }); }
// the slam shakes dust off the lintel: specks fall, two small puffs at its corners
function ex2Dust(c, tc) { const d = tc - X2_SLAM; if (d < 0 || d > 1.6) return; const { x, y, w } = XFD, rd = rng(2690);
  for (let i = 0; i < 14; i++) { const x0 = x + rd() * w, sp = 0.6 + rd() * 0.6, a = 0.7 * (1 - d / 1.6); c.fillStyle = `rgba(225,220,235,${a.toFixed(3)})`; c.beginPath(); c.arc(x0 + 10 * Math.sin(d * 3 + i), y - 8 + 150 * Math.pow(d * sp, 1.5), 2.4, 0, 7); c.fill(); }
  for (const px of [x + 6, x + w - 6]) { const a = 0.32 * (1 - clamp(d / 0.8)); if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = '#DCD6E6'; c.beginPath(); c.arc(px, y - 6, 10 + 34 * E(d / 0.5), 0, 7); c.fill(); c.restore(); } } }

// ---------- the cart and the silhouette (to_firm) ----------
// the cart's path (its centre on the floor): along the floor to the door, up into the doorway (XWALL), on into the room beyond. u = distance along it.
const XQ = [[1250, 870], [1490, 870], [1590, 748], [1610, 724], [1990, 724]], XQL = [0];
for (let i = 1; i < XQ.length; i++) XQL.push(XQL[i - 1] + Math.hypot(XQ[i][0] - XQ[i - 1][0], XQ[i][1] - XQ[i - 1][1]));
const ex2At = u => { if (u <= 0) return [XQ[0][0] + u, XQ[0][1]]; let i = 1; while (i < XQ.length - 1 && u > XQL[i]) i++; const k = clamp((u - XQL[i - 1]) / (XQL[i] - XQL[i - 1])); return [lerp(XQ[i - 1][0], XQ[i][0], k), lerp(XQ[i - 1][1], XQ[i][1], k)]; };
const ex2Sc = y => 1 - (870 - y) * 0.2 / 170;                                  // smaller further back
const XQ_ARR = XQL[1], XQ_THR = XQL[2], XQ_GONE = 700, XQ_LAG = 235;            // at the door; at the doorway's sill; where it rolls to (out of sight); how far behind it he walks
const X2_V = 2 * (XQ_THR - XQ_ARR) / (X2_REL - X2_HEAVE), X2_DEC = X2_V * X2_V / (2 * (XQ_GONE - XQ_THR));   // its speed when he lets go, and how it slows
function ex2CartU(tc) { if (tc < X2_HEAVE) return XQ_ARR * E(clamp((tc - X2_PUSH) / (X2_ARR - X2_PUSH)));
  if (tc < X2_REL) { const k = (tc - X2_HEAVE) / (X2_REL - X2_HEAVE); return XQ_ARR + (XQ_THR - XQ_ARR) * k * k; }
  const d = Math.min(tc - X2_REL, X2_V / X2_DEC); return XQ_THR + X2_V * d - X2_DEC * d * d / 2; }
// his marks along the same path (start, at the door, the heave's lunge, in the doorway) and whole steps between them (both feet down when he stops);
// in the doorway he stops at u 415 (x ~1601, y ~735): his head clear of both jambs, his feet on the lit sill
const XM_U = [-XQ_LAG, XQ_ARR - XQ_LAG, 120, 415], XM_STEPS = [3, 1, 2];
function ex2ManU(tc) { if (tc < X2_HEAVE) return ex2CartU(tc) - XQ_LAG; if (tc < X2_WALK) return lerp(XM_U[1], XM_U[2], E(clamp((tc - X2_HEAVE) / (X2_REL - X2_HEAVE))));
  return lerp(XM_U[2], XM_U[3], E(clamp((tc - X2_WALK) / (X2_IN - X2_WALK)))); }
function ex2Phase(u) { let ph = 0; for (let i = 0; i < 3; i++) { const a = XM_U[i], b = XM_U[i + 1]; ph += clamp((u - a) / (b - a)) * XM_STEPS[i] * Math.PI; if (u < b) break; } return ph; }
// his footfalls (each time the phase passes a whole pi), found once from the path
const X2_FOOT = []; { let k0 = 0; for (let tc = X2F; tc <= X2_IN + 0.05; tc += 1 / 120) { const k = Math.floor(ex2Phase(ex2ManU(tc)) / Math.PI + 1e-6); if (k > k0) { X2_FOOT.push(+tc.toFixed(3)); k0 = k; } } }
// the bundles jolt on his steps while he pushes, when the cart stops at the door, and lurch back when he heaves it
const X2_JOLTS = [...X2_FOOT.filter(f => f <= X2_REL).map(f => [f, 1]), [X2_ARR, 1.6], [X2_HEAVE, -1.8]];
const ex2Jolt = tc => X2_JOLTS.reduce((a, [t0, A]) => { const d = tc - t0; return a + (d >= 0 && d < 0.9 ? A * Math.exp(-8 * d) * Math.sin(20 * d) : 0); }, 0);
const XQ_STEEL = nightCol(PT.steel, 0.5), XQ_CASH = hexMix('#BFE6CF', PT.night, 0.2);
const XQ_BUNDLES = [[-70, -108, 0], [0, -108, 0], [70, -108, 0], [-70, -134, 1], [0, -134, 1], [70, -134, 1], [-35, -160, 2], [35, -160, 2]];
function ex2CartAt(tc) { const u = ex2CartU(tc), [x, y] = ex2At(u), s = ex2Sc(y), j = ex2Jolt(tc), bob = -Math.abs(j) * 2.5;
  return { u, x, y, s, j, bob, grip: [x - 125 * s, y + (bob - 215) * s] }; }
// a flat-bed cart sized to him (bed at his knee, grip at his waist, ~1.1 m long): two wheels (spokes turn as it rolls), the bed on two legs,
// the push handle at the back, 8 bundles of notes (mint, a marigold strap) that jolt and lean
function ex2Cart(c, C) { const { x, y, s, j, bob, u } = C, roll = u / (22 * s);
  at(c, x, y, s, q => { for (const wx of [-80, 80]) { mshape(q, p => p.arc(wx, -22, 22, 0, 7), PT.slate, { seed: 2700 + (wx > 0 ? 1 : 0), dx: 1, dy: 1, lw: 2.6 });
      mshape(q, p => { for (let i = 0; i < 2; i++) { const a = roll + i * Math.PI / 2; p.moveTo(wx - Math.cos(a) * 17, -22 - Math.sin(a) * 17); p.lineTo(wx + Math.cos(a) * 17, -22 + Math.sin(a) * 17); } }, null, { seed: 2702, lw: 2.2, ink: '#C9CED6' }); }
    mshape(q, p => { p.moveTo(-80, -22); p.lineTo(-72, -80 + bob); p.moveTo(80, -22); p.lineTo(72, -80 + bob); }, null, { seed: 2703, lw: 5 });
    q.translate(0, bob);
    mshape(q, p => p.rect(-115, -95, 230, 16), XQ_STEEL, { seed: 2704, dx: 2, dy: 1 });
    mshape(q, p => capsule(p, -110, -88, -122, -208, 6, 6), XQ_STEEL, { seed: 2705, dx: 1, dy: 1, lw: 2.6 });
    mshape(q, p => capsule(p, -140, -215, -110, -215, 8, 8), PT.slate, { seed: 2706, dx: 1, dy: 1, lw: 2.6 });
    XQ_BUNDLES.forEach(([bx, by, row], i) => at(q, bx + j * 3 * (row + 1), by - Math.abs(j) * (2 + 2 * row), 1, b => { b.rotate(j * 0.05 * (i % 2 ? 1 : -1));
      mshape(b, p => p.rect(-33, -13, 66, 26), XQ_CASH, { seed: 2710 + i, dx: 2, dy: 1, lw: 2.4 }); mshape(b, p => p.rect(-7, -13, 14, 26), PB.marigold, { seed: 2720 + i, dx: 0, dy: 0, lw: 1.8 }); })); }); }
// the silhouette: a generic faceless figure, all dark (the kit's faceless look). Both hands on the cart's grip until he lets go.
Object.assign(CAST, { ex2man: { skin: '#2E2B2A', top: '#33313A', legs: '#33313A', shoes: '#232227', shirt: '#33313A' } });
Object.assign(CASTDEF, { ex2man: { outfit: 'suit', faceless: true, tie: false } });
function ex2Pose(o, hands) { const P = {};
  for (const s of ['l', 'r']) { if (hands[s]) { reachPose('EX2_tmp', { ...CASTDEF.ex2man, ...o }, s, hands[s], 'fist'); P[s] = POSE.EX2_tmp[s]; continue; } P[s] = POSE.hang[s]; }
  POSE.EX2_man = P; return { ...o, pose: 'EX2_man', pose2: 'EX2_man', pb: 1 }; }
function ex2ManAt(tc) { const u = ex2ManU(tc), [x, y] = ex2At(u), s = ex2Sc(y), ph = ex2Phase(u);
  const lean = tc < X2_PUSH ? 0.03 + 0.04 * E(clamp((tc - X2_PUSH + 0.2) / 0.2)) : tc < X2_ARR ? 0.07 : tc < X2_HEAVE ? 0.04 : tc < X2_REL ? 0.1 : 0.1 * (1 - E(clamp((tc - X2_REL) / 0.3)));
  const o = { x, y: y - Math.abs(Math.sin(ph)) * 7 * s, H: 420 * s, f: 1, walk: ph, rot: lean + 0.03 * Math.sin(ph), expr: 'deadpan', look: 0.5, shadow: [70 * s, 10 * s] }, hands = {};
  if (tc < X2_REL) { const g = ex2CartAt(tc).grip; hands.r = [g[0] + 5 * s, g[1]]; hands.l = [g[0] - 7 * s, g[1] + 5 * s]; }
  else if (tc < X2_REL + 0.24) { const M0 = ex2ManAt(X2_REL - 0.001), k = E((tc - X2_REL) / 0.24);   // he lets go: the hands keep their place on his body, then drop to his sides
    for (const sd of ['r', 'l']) { const h0 = handOf('ex2man', M0.o, sd), h1 = handOf('ex2man', { ...o, pose: 'hang', pose2: null }, sd), dx = h0[0] - M0.o.x, dy = h0[1] - M0.o.y;
      hands[sd] = [lerp(o.x + dx, h1[0], k), lerp(o.y + dy, h1[1], k)]; } }
  return { o: ex2Pose(o, hands), x, y, s }; }

// ---------- the vault room at time t ----------
function ex2VaultRoom(c, t, o = {}) { const tc = twos(t);
  roomShell(c, { wall: '#E6E0F7', floor: '#F7F4FB', seed: 2600, night: 0.9 });                     // the exchange's own wall and floor, lights out
  c.save(); c.globalAlpha = 0.08; c.fillStyle = '#FFFFFF'; for (const [rx, rw] of [[300, 220], [820, 300], [1300, 180]]) { c.beginPath(); c.moveTo(rx, 760); c.lineTo(rx + rw, 760); c.lineTo(rx + rw * 1.3, 920); c.lineTo(rx + rw * 0.2, 920); c.closePath(); c.fill(); } c.restore();
  ex2Vault(c, t); ex2Card(c, t); ex2Leaf(c, ex2VaultAng(tc));
  const C = o.firm ? ex2CartAt(tc) : null, M = o.firm && tc < X2_SLAM ? ex2ManAt(tc) : null, man = cc => { if (castOn('ex2man')) castFig(cc, 'ex2man', M.o, 2750, tc); };
  ex2FirmDoor(c, tc, cc => { if (C && C.y < XWALL) ex2Cart(cc, C); if (M && M.y < XWALL) man(cc); });
  ex2Plaque(c, t, tc); ex2FirmLight(c, tc);
  if (C && C.y >= XWALL) ex2Cart(c, C); if (M && M.y >= XWALL) man(c);
  ex2Dust(c, tc); }

Object.assign(VIEWS, {
  // medium on the vault, handheld (uneasy); the pointer tag on the wall right of it, its arrow to the middle shelf's clean patch
  empty_vault: { mv: MOVE.hand([1.55, 712, 520], { hand: 1.6 }), draw: (c, t) => { ex2VaultRoom(c, t); arrowTag(c, t, X2V + 0.06, [930, 618], [664, 478], "CUSTOMERS' MONEY", { size: 40, seed: 2660 }); } },
  // insert on the vault's mouth: a jolt on the slap
  eight_b: { mv: MOVE.shake([2.3, 680, 500], { hits: [[X2_SLAP, 7]] }), draw: (c, t) => ex2VaultRoom(c, t) },
  // medium: the vault on the left, the door on the right; a slow pan with the cart, a jolt on the slam. The tag sits on the wall above the
  // vault, inside the part of the wall that stays in frame for the whole pan (x 450..1590); the pan stops at x 1820 (the room's edge is 1840) with the
  // card still wholly in (its source line stays on it); the door's plaque sits below the counter (screen y > 212)
  to_firm: { mv: MOVE.pan([1.373, 1020, 540], { d: 230, hits: [[X2_SLAM, 7]] }), draw: (c, t) => { ex2VaultRoom(c, t, { firm: true }); swipeLabel(c, t, X2F + 0.04, 580, 222, 'PROSECUTORS SAY', { size: 40, seed: 2670 }); },
    ppl: t => { const tc = twos(t); if (tc >= X2_SLAM) return []; const M = ex2ManAt(tc); return [P2(M.o.x, M.y, M.o.H, 'ex2man')]; } } });

// ---------- sounds: low and sparse, one per visible action (library sounds; levels set by each file's loudness, sound_lufs.js) ----------
// No bed: Part 1's exchange had the crowd-talking bed; here the same room is silent, and that silence is the collapse. The few sounds
// (clicks, the lights' thunk, the chair, the tape, the staple, the crack) sit in it, which also gives the staple room to land.
// Big beat: the BANKRUPT staple at X2_STAPLE (47.435 s since script v2.3, in the narration's gap after "bankruptcy."), anchor 'stamp-thud' + 'metal-tap-pin'.
// The vault views' big beat: the TRADING FIRM door's slam at X2_SLAM (58.66 s, in the gap after "firm."), anchor 'door-hard-shut'.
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
// the vault views (script v2.3): heavy, slow, sparse; the door slam is the one loud sound
EVENT_BLOCKS.push((add, ev, S) => {
  // empty_vault: the door's hinge creaks as it swings, the pointer tag (arrow, then the caps), the door thuds to its stop, the strap lands
  add(X2V + 0.01, 'creak-ship-hull', -16); add(X2V + 0.06, S.write, -18); add(X2V + 0.18, S.badge, -18);
  add(X2_STOP, 'gear-metal-lock', -13); add(X2_STRAP1, 'paper-flick', -18);
  // eight_b: the card slaps on (paper on steel, a low weight under it), the source swipes on, the door creaks wider in the pause
  add(X2_SLAP, 'pop-hard', -14); add(X2_SLAP + 0.02, 'paper-flick', -20); add(X2_SLAP, 'drum-impact-subtle', -15);
  add(X2_US, S.badge, -18); add(X2_CRK, 'creak-ship-hull', -20);
  // to_firm: the tag; the cart's wheels as he pushes off; his footsteps; the bundles jolt when it stops; the door opens; the heave (wheels,
  // bundles); TRADING FIRM writes on; the door swings and slams (+ a low body)
  add(X2F + 0.04, S.badge, -18); add(X2_PUSH, 'heavy-sliding-door', -9);
  X2_FOOT.forEach(f => add(f, SND.step, f < X2_WALK ? -24 : -22));
  add(X2_ARR, 'drum-impact-subtle', -20); add(X2_ARR + 0.02, 'papers-moving', -12);
  add(X2_DOPEN, 'creak-door-wind', -12);
  add(X2_HEAVE, 'heavy-sliding-door', -8); add(X2_HEAVE + 0.03, 'papers-moving', -10);
  add(X2_TRD, S.write, -16);
  add(X2_CLOSE + 0.08, 'whoosh-air', -22); add(X2_SLAM, 'door-hard-shut', -10); add(X2_SLAM, 'impact-blow', -17);
});

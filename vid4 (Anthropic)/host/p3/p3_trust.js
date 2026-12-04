// Part 3 block D: TRUST (slide:boardroom .. mission_cu), script shot a3_trust ({aim: tension}: no gag), script v2.3 (30 Nov: two new lines,
// four new views). Edit ONLY this file for these views; every top-level name starts with tr. September 2023, the kit's `boardroom` place
// with its own seven chairs switched off (`chairs: 0`): the same seven chairs are drawn here, at the kit's spots, so the trustees can stand
// BEHIND them (see below).
//   boardroom    the wide (slow pan): an empty boardroom, seven empty chairs behind the long table, the door shut on its hasp (no lock
//                yet), the pendant lamp off. WHO STEERS? slaps on; on "steers" the middle chair swivels round on its own, nobody in it,
//                and creaks to a stop; SEPTEMBER 2023 on "That September"; the lamp clicks on, on "sets up".
//   lock         insert on the inside of the door: a hand (tt5's tan sleeve) holds an open padlock hooked through the hasp's staple;
//                LONG-TERM BENEFIT TRUST points at it; the hand presses and the shackle CLICKS shut in the pause after "Trust." (the
//                block's big beat); the cut to `basics` comes 0.11 s later, on the click (v2.3: no room left for the two tugs).
//   basics       the wide, still empty (the trustees are not in yet): the host leans in from the LEFT (C side tap), finger up on "First",
//                pokes the table's front face twice on "basics"; THE BOARD pops up on the wall over the empty chairs.
//   board_cu     close on the head chair (the end chair, i 6, by the door): a folded name card lying flat on the table in front of it flips
//                up on "oversees", CEO writes onto it on "CEO", the head chair creaks round a little and settles in the gap after.
//   trustees     the wide, lit: five trustees (generic, p3.js tt1-tt5) stand behind the chairs, hands folded on the chair backs. The host
//                pops up LEFT, thinking, presenting them; they look up at us one after another on "Five"; on "no money" each raises
//                one open, empty palm (drawn big enough to read) and NO MONEY slaps on the wall; the hands fold back. (30 Nov: the five stand
//                behind chairs 0-5, x 470-1290, so the head chair with the CEO card stays EMPTY; with tt5 behind it she read as the CEO)
//   chairs_tag   closer, hand-held: tt1 takes a key from his breast pocket and hangs it on the chair in front of him (its tag writes
//                "1"), tt2 hangs hers ("2", on "board"); tt5 nods (in the gap; v2.3: no mm-hmm, it outran the gap); "Over time": the wall clock's hands whirl round.
//   chairs_more  the wide (a jolt on the last key): tt3 takes a key out on "grows" and hangs key 3 on "a", the host pops up LEFT, grin
//                point on "a majority"; tt4 hangs key 4 in the pause after "majority." (4 of the 7 seats keyed: count 1-2-3-4); the host
//                stays up through the cut (v2.3: the next view continues this exact framing).
//   mission      the same wide drifting toward the right wall: on "trust's" a framed card is lowered on two cords from the ceiling onto
//                the wall over tt4 and tt5 (LONG-TERM / BENEFIT OF / HUMANITY, Anthropic's own words), bounces, swings, settles level;
//                the trustees look up at it in a ripple; ANTHROPIC SAYS points at it from the top margin; the host (thinking, hand to
//                chin) points at it on "Anthropic says" and sinks out; tt3 nods in the gap after "says," (no voice: the hmm outran it).
//   mission_cu   closer on the card with the five trustees below it, hand-held: they perk up on "focus" and nod in a ripple (from tt5,
//                under the card, to tt1) on "long-term benefit". The page slide to the studio lifts this frame away.
// Why behind the chairs: the trustees stay in the room in every view after they arrive (no jump), the chair backs (where the keys hang)
// show above the table in every wide, and the people who pick the seats stand behind them: the power behind the board. They never sit.

// ---------- the voice: every time below comes from these words ----------
const trA = 'a3_trust';
const trWho = wd('Who', V0('boardroom')), trSteer = wd('steers', trWho[1]), trTho = wd('though', trSteer[1]);
const trSame = wd('September', trTho[2]), trSets   /* 30 Nov: the line now says "That September" (was "The same month": the trust is Sep 2023, Google's cheque Oct) */ = wd('sets', trSame[1]);
const trLT = T(trA, 'Long-Term Benefit Trust'), trTrust = wd('Trust', trLT);
const trFirst = wd('First', T(trA, 'First, the basics')), trBasics = wd('basics', trFirst[1]);
const trBO = T(trA, 'board oversees'), trOversees = wd('oversees', trBO), trCEOw = wd('CEO', trOversees[1]);
const trFive = T(trA, 'Five trustees'), trNo = T(trA, 'no money in the company'), trCo = wd('company', trNo);
const trPick = T(trA, 'pick part of the board'), trPart = wd('part', trPick), trBoard = wd('board', trPick);
const trOver = wd('Over', trBoard[2]), trTime = wd('time', trOver[1]);
const trThat = wd('that', trTime[2]), trGrows = wd('grows', trThat[1]), trMaj = T(trA, 'a majority'), trMajW = wd('majority', trMaj);
const trJob = T(trA, "The trust's job"), trTrusts = wd("trust's", trJob), trAnth = wd('Anthropic', trJob), trSays = wd('says', trAnth[1]);
const trKeep = T(trA, 'keep the focus'), trFocus = wd('focus', trKeep), trLong = wd('long', trFocus[2]), trHum = wd('humanity', trLong[1]);

// ---------- the room ----------
const trBOpt = { chairs: 0, view: 'city', extras: false };   // the place's own chairs off: ours below, at the same spots
const trCX = i => 520 + i * 880 / 6, trCY = 880, trTOP = 590;   // chair i's x, its floor y (the table hides below 700), its back's top
const trLAMP = [960, 212];                                   // the pendant lamp over the table: cord from the panel top to the shade
const trHASP = { st: [1752, 466], lock: [1752, 482], s: 0.62 };   // the door's hasp staple on the jamb (door leaf 1560-1740), the padlock under it
// the trustees, standing behind the chair row (feet hidden): key, x, H, f, look (toward the middle), expr
// (feet at 760, higher than the chairs' 880: they stand further back; the chair tops come to their hips)
const trTY = 760;
// (30 Nov, main chat: the five stand behind chairs 0-5, each over the chair their key goes on, so the head chair (i 6, the CEO's card) stays
// EMPTY: with tt5 behind it, she read as the CEO)
const trTT = [['tt1', 470, 420, 1, 0.4, 'deadpan'], ['tt2', 665, 400, 1, 0.25, 'smirk'], ['tt3', 862, 400, 1, 0, 'deadpan'],
  ['tt4', 1074, 410, -1, 0.25, 'smirk'], ['tt5', 1290, 410, -1, 0.4, 'deadpan']];
const trPPL = () => trTT.map(([k, x, H]) => P2(x, trTY, H, k));
const trHEAD = 6;                                            // the head chair (the CEO's): the end chair by the door, as the approved rough has it
// the mission card on the right wall, between the clock (to x 1144) and the door (from 1560), over tt5 and the empty head chair
// (y 186-306: tt5's curls top out at ~328, so ~22 px of wall shows under the frame; the top-right corner stays under the counter's corner)
const trMC = { x0: 1165, x1: 1470, y0: 186, y1: 306, cords: [1188, 1447] };

// ---------- the beats ----------
const trB = { spin: trSteer[1] + 0.05, date: trSame[1], lamp: trSets[1] + 0.02 };
trB.stop = trB.spin + 1.25;
// the lock: v2.3 cuts to `basics` 0.11 s after the click (designed hit kept where it was: "Trust." +0.33, in the silence after the
// word's tail at +0.24), so the hand holds the shut lock to the cut (the two tugs and the hand leaving are gone with the room for them)
const trL = { tag: V0('lock') + 0.12, grip: trLT + 0.85, press: trTrust[2] + 0.19, click: trTrust[2] + 0.33 };
// basics: finger up just ahead of "First" (the gesture leads the word), two taps on "basics" (the 2nd in the short pause after it),
// THE BOARD on the first tap; the finger then rests just off the table to the cut. The reach starts 0.4 s before the tap, when the finger-up blend (0.35 s) has finished,
// so the arm's own 0.35 s blend is done and the fingertip is on its mark when it taps.
const trBa = { up: trFirst[1] - 0.15, reach: trBasics[1] - 0.4, tap: trBasics[1], tap2: trBasics[1] + 0.16, tag: trBasics[1] + 0.05 };
// board_cu: the card flips up on "oversees", CEO writes on "CEO", the head chair creaks round and settles in the gap after "CEO."
const trC = { flip: trOversees[1], write: trCEOw[1], settle: trCEOw[2] + 0.08 };
const trF = { look: trFive + 0.06, palms: trNo, down: trCo[1] - 0.05, cue: trNo };   // "Five": they look up in turn; "no money": palms up
// the keys: who hangs it, with which hand side on screen (-1 left, 1 right), on which chair, when the hand goes to the pocket, when it hangs
const trCan = wd('can', trCo[1]);
const trK = [{ who: 'tt1', dir: 1, chair: 0, pocket: trCan[1] - 0.05, hang: trPart[1] + 0.04 },   // tt1 reaches into his pocket on "can" (still in `trustees`)
  { who: 'tt2', dir: -1, chair: 1, pocket: trPart[1] - 0.05, hang: trBoard[1] + 0.02 },
  { who: 'tt3', dir: 1, chair: 3, pocket: trGrows[1] - 0.04, hang: trMaj + 0.02 },   // 3 on "a", 4 in the pause after "majority."
  { who: 'tt4', dir: -1, chair: 4, pocket: trMaj - 0.3, hang: trMajW[2] + 0.06 }];
const trNod = trBoard[2] + 0.12, trClock = [trOver[1], trTime[2] + 0.22];   // tt5's nod in the gap; the clock whirls on "Over time"
// mission: the card is lowered on "trust's", lands, swings level; the row looks up from tt5 (under it) to tt1; ANTHROPIC SAYS on
// "Anthropic"; the host points at the card on "Anthropic says" and sinks out (B pop-up: up 83.86 .. 87.86 in all, 4 s); tt3 nods in the
// gap after "says,". mission_cu: they perk up on "focus" and nod from tt5 to tt1 on "long-term benefit".
const trM = { drop: trTrusts[1] - 0.02, tag: trAnth[1], hmm: trSays[2] + 0.06, perk: trFocus[1], nod: trLong[1] };
trM.land = trM.drop + 0.34; trM.look = trM.land + 0.05; trM.level = trM.land + 0.85; trM.point = trAnth[1] - 0.3; trM.sink = trAnth[1] + 0.46;
const trRip = i => 4 - i;                                    // ripple order: tt5 (i 4) first, tt1 (i 0) last
// where each trustee's eyes go when they look up at the card (signed in the figure's own facing)
const trUpLook = [0.6, 0.6, 0.5, -0.4, 0.3];

// ---------- helpers (p2_google.js's, copied with this block's prefix) ----------
function trPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
const trArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function trPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const L = life(SEED[k], tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => trArmP(q, S)), armStart: 0, feats: [] }, pal, SEED[k]); return; }
  drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !trArmP(q, S)) } : F, pal, SEED[k]); }
// the cold open's padlock (p1_open.js): body centre (x, y), size s, shut 0 (shackle up, one leg out) .. 1 (snapped into the body)
function trPadlock(c, x, y, s, shut) { const up = (1 - shut) * 26 * s;
  mshape(c, q => { q.moveTo(x - 22 * s, y - 10 * s); q.lineTo(x - 22 * s, y - 34 * s - up); q.arc(x, y - 34 * s - up, 22 * s, Math.PI, 0); q.lineTo(x + 22 * s, y - 10 * s - up * 0.4); }, null, { seed: 3420, lw: 9 * s });
  mshape(c, q => rrect(q, x - 36 * s, y - 14 * s, 72 * s, 58 * s, 8 * s), PB.marigold, { seed: 3421, dx: 3, dy: 2 });
  mshape(c, q => { q.arc(x, y + 8 * s, 7 * s, 0, 7); q.moveTo(x, y + 12 * s); q.lineTo(x, y + 28 * s); }, null, { seed: 3422, lw: 4 * s }); }
// an arm seen straight on (p2_google.js ggTopArm, with a size): the hand at (hx, hy), the sleeve running off toward angle ang
function trArm(c, k, hx, hy, ang, shape, seed, side = 1, s = 1) { const P = CAST[k], ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36 * s, wy = hy + uy * 36 * s, L = 1300, w0 = 40 * s, w1 = 54 * s;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 * s + nx * w0, wy + uy * 14 * s + ny * w0); q.lineTo(wx + ux * 14 * s - nx * w0, wy + uy * 14 * s - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });
  const fing = (d, len, i) => { const bx = hx + fx * 22 * s + nx * d * s, by = hy + fy * 22 * s + ny * d * s; mshape(c, q => capsule(q, bx, by, bx + fx * len * s, by + fy * len * s, 8 * s, 7 * s), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  mshape(c, q => q.ellipse(hx, hy, 40 * s, 34 * s, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(hx + nx * 32 * s * side + fx * 6 * s, hy + ny * 32 * s * side + fy * 6 * s, 15 * s, 10 * s, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 });
  if (shape === 'fist') mshape(c, q => { for (const d of [-16, 0, 16]) { const bx = hx + fx * 24 * s + nx * d * s, by = hy + fy * 24 * s + ny * d * s; q.moveTo(bx + ux * 8 * s, by + uy * 8 * s); q.lineTo(bx - ux * 4 * s, by - uy * 4 * s); } }, null, { seed: seed + 4, lw: 2 }); }

// ---------- props of this block ----------
// a chair (the kit's PROPS.chair), its seat and back swivelled by angle a (0 = facing us; the back shows edge-on at a = pi/2)
function trChair(c, x, y, a, o = {}) { const sd = o.seed || 1210, col = o.col || PT.slate, k = Math.cos(a), w = Math.max(0.14, Math.abs(k)), cc = k < 0 ? hexMix(col, PB.ink, 0.25) : col;
  at(c, x, y, 1, q => {
    mshape(q, p => { p.moveTo(0, -60); p.lineTo(-62, -8); p.moveTo(0, -60); p.lineTo(62, -8); p.moveTo(0, -60); p.lineTo(0, -6); }, null, { seed: sd, lw: 5 });
    for (const wx of [-62, 0, 62]) mshape(q, p => p.arc(wx, -8, 8, 0, 7), PB.ink, { seed: sd + wx, dx: 0, dy: 0, lw: 2 });
    mshape(q, p => p.rect(-7, -120, 14, 62), PT.steelDk, { seed: sd + 2, lw: 2.6 });
    q.save(); q.scale(w, 1); mshape(q, p => rrect(p, -70, -146, 140, 28, 12), cc, { seed: sd + 3 }); mshape(q, p => rrect(p, -58, -290, 116, 140, 22), cc, { seed: sd + 4 }); q.restore(); }); }
const trSpinA = t => { const d = t - trB.spin; if (d <= 0) return 0; const D = trB.stop - trB.spin; return Math.PI * 3 * (1 - Math.pow(1 - clamp(d / D), 2.2)); };   // 1.5 turns, slowing to a stop
// the head chair's creak in board_cu: a small swivel round and back, settling (0 before and after)
const trHeadA = t => { const d = t - trC.settle; return d <= 0 || d > 0.9 ? 0 : 0.42 * Math.exp(-4.2 * d) * Math.sin(d * 11); };
function trChairs(c, t, spin) { for (let i = 0; i < 7; i++) trChair(c, trCX(i), trCY, spin && i === 3 ? trSpinA(t) : i === trHEAD ? trHeadA(t) : 0, { seed: 1210 + i * 5 }); }
// a key on a ring with a round tag (the "key tag"): ring at (x, y), hanging, swung by rot; n = the tag's number, written on at tw
function trKey(c, t, x, y, rot, n, tw) { c.save(); c.translate(x, y); c.rotate(rot);
  mshape(c, q => q.arc(0, 0, 9, 0, 7), null, { seed: 3430, lw: 3.4 });
  mshape(c, q => { q.moveTo(4, 7); q.lineTo(20, 24); }, null, { seed: 3431, lw: 2.4 });                                          // the tag's string
  mshape(c, q => q.arc(24, 44, 22, 0, 7), '#FFFFFF', { seed: 3432, dx: 1, dy: 1, lw: 2.6 });                                        // the round tag
  if (n != null && t >= tw) writeOn(c, t, tw, String(n), 24, 56, 34, PB.coral, { rate: 12, seed: 3433 + n });
  mshape(c, q => { q.arc(-6, 26, 14, 0, 7); q.moveTo(-1, 26); q.arc(-6, 26, 5, 0, 7, true); }, PB.marigold, { seed: 3437, dx: 1, dy: 1, lw: 2.6 });   // the bow
  mshape(c, q => { q.rect(-10, 39, 8, 50); q.moveTo(-2, 70); q.lineTo(6, 70); q.lineTo(6, 76); q.lineTo(-2, 76); q.moveTo(-2, 80); q.lineTo(8, 80); q.lineTo(8, 86); q.lineTo(-2, 86); }, PB.marigold, { seed: 3438, dx: 1, dy: 1, lw: 2.4 });
  c.restore(); }
// the pendant lamp over the table: off (grey bulb) until `on`, then a click, a flicker and a warm glow
function trLamp(c, t) { const [x, y] = trLAMP, d = t - trB.lamp, on = d < 0 ? 0 : d < 0.06 ? 1 : d < 0.12 ? 0.25 : 1;
  if (on > 0) { c.save(); c.globalAlpha = 0.3 * on; c.fillStyle = '#FFE9A0'; c.beginPath(); c.arc(x, y + 52, 110, 0, 7); c.fill(); c.restore(); }
  mshape(c, q => { q.moveTo(x, ROOM.top); q.lineTo(x, y); }, null, { seed: 3440, lw: 3 });
  mshape(c, q => q.arc(x, y + 50, 15, 0, 7), on > 0.5 ? '#FFF3B0' : '#D9D4C7', { seed: 3441, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(x - 26, y); q.lineTo(x + 26, y); q.lineTo(x + 64, y + 46); q.lineTo(x - 64, y + 46); q.closePath(); }, PB.teal, { seed: 3442, dx: 2, dy: 1 });
  if (d >= 0 && d < 0.4) shoutLines(c, [[x - 92, y + 70, x - 120, y + 86], [x, y + 92, x, y + 122], [x + 92, y + 70, x + 120, y + 86]], true, { col: PB.marigold, lw: 5 }); }
// the hasp on the door's opening edge: a strap over a staple on the jamb; from the lock view on, the padlock hangs shut in the staple
function trHasp(c, locked) { const [sx, sy] = trHASP.st;
  mshape(c, q => q.rect(1684, sy - 12, 62, 24), PT.steelDk, { seed: 3450, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => q.ellipse(sx, sy, 6, 9, 0, 0, 7), PT.steel, { seed: 3451, dx: 0, dy: 0, lw: 2.4 });
  if (locked) trPadlock(c, trHASP.lock[0], trHASP.lock[1] + 26 * trHASP.s, trHASP.s, 1); }
// the head chair's name card on the table top in front of it: a folded card lying flat (a white sliver on the table edge) until it
// flips up on "oversees" (a tent card, blank face to us); CEO writes onto it on "CEO" and stays. Plain words only: no name, no likeness.
const trNC = { x: trCX(trHEAD), base: 714, w: 128, h: 56 };
function trNameCard(c, t) { const { x, base, w, h } = trNC, p = snapOut(clamp((t - trC.flip) / 0.16));
  if (p <= 0) { mshape(c, q => q.rect(x - w / 2, base - 6, w, 7), '#FFFFFF', { seed: 3500, dx: 1, dy: 0, lw: 2.2 }); return; }
  const hh = lerp(7, h, p);
  mshape(c, q => q.rect(x - w / 2 + 4, base - hh - 5, w - 8, 6), '#E9E4DA', { seed: 3501, dx: 1, dy: 0, lw: 2 });              // the fold along the top
  mshape(c, q => q.rect(x - w / 2, base - hh, w, hh), '#FFFFFF', { seed: 3502, dx: 1, dy: 1, lw: 2.6 });
  if (p >= 0.98) writeOn(c, t, trC.write, 'CEO', x, base - 14, 38, null, { rate: 14, seed: 3503 }); }
// the mission card: a wooden frame round a cream card with Anthropic's own words, lowered from the ceiling on two cords on "trust's",
// bouncing on them and swinging level. Clipped to the room so it comes down out of the ceiling line.
function trMissionCard(c, t) { if (t < trM.drop) return; const { x0, x1, y0, y1, cords } = trMC, d = t - trM.drop, D = trM.land - trM.drop, dd = d - D;
  const off = d < D ? -(y1 - ROOM.top + 30) * (1 - Math.pow(clamp(d / D), 2)) : 12 * Math.exp(-7 * dd) * Math.sin(dd * 17);
  const rot = dd > 0 ? 0.055 * Math.exp(-4.5 * dd) * Math.sin(dd * 9.5) : 0, cx = (x0 + x1) / 2;
  c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.clip();
  const end = k => { const ax = k - cx, ay = 0; return [cx + ax * Math.cos(rot) - ay * Math.sin(rot), y0 + off + ax * Math.sin(rot) + ay * Math.cos(rot)]; };
  for (const k of cords) { const [ex, ey] = end(k); mshape(c, q => { q.moveTo(k, ROOM.top); q.lineTo(ex, ey + 4); }, null, { seed: 3510 + (k > cx), lw: 2.6 }); }
  c.translate(cx, y0 + off); c.rotate(rot); c.translate(-cx, -y0);
  mshape(c, q => q.rect(x0, y0, x1 - x0, y1 - y0), PT.woodDk, { seed: 3512, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => q.rect(x0 + 13, y0 + 13, x1 - x0 - 26, y1 - y0 - 26), '#FFFDF2', { seed: 3513, dx: 2, dy: 1, lw: 2.4 });
  for (const k of cords) mshape(c, q => q.arc(k, y0 + 6, 5, 0, 7), PT.steel, { seed: 3514, dx: 0, dy: 0, lw: 2 });          // the eyelets the cords tie to
  ['LONG-TERM', 'BENEFIT OF', 'HUMANITY'].forEach((s, i) => mtext(c, s, cx, y0 + 43 + i * 30, 28, null, { seed: 3515 + i }));
  c.restore(); }

// ---------- the trustees: hands folded on the chair backs, a look up on "Five", one empty palm each on "no money", the keys, the card ----------
POSE.tr_fold = { l: [0.1, 0.07, 'fist'], r: [-0.1, 0.05, 'fist'] };
EXPR.tr_up = { brows: [[0.12, 0.08], [0.12, -0.08]], eyes: 'up', mouth: 'flat' };   // eyes up at the card on the wall above them
const trShoulderY = (H) => trTY - 0.596 * H;
// hand points for trustee i at time tc: folded on the chair top, up beside the shoulders (palms), the key path
// the folded hands rest ON a chair back (never in the 30 px gap between two): the nearest chair, at most 30 px off the body's middle
const trFoldX = x => { let b = 0; for (let j = 1; j < 7; j++) if (Math.abs(trCX(j) - x) <= Math.abs(trCX(b) - x)) b = j; return clamp(x, trCX(b) - 30, trCX(b) + 30); };
function trHands(i, tc) { const [k, x, H] = trTT[i], ys = trShoulderY(H), fx = trFoldX(x), fold = { l: [fx - 12, trTOP + 2], r: [fx + 12, trTOP - 2] };
  // ONE empty palm each (the screen-right hand, out to the side at shoulder height), the other hand stays folded on the chair back (30 Nov,
  // main chat: the row stands 200 px apart so the head chair stays empty; with both palms up every neighbour's elbows met)
  const dt = i * 0.05, up = { r: [x + 0.2 * H, ys + 0.04 * H] };
  // the palms come down right to left (tt5 first, tt1 last; v2.3)
  const pa = trF.palms + dt, pd = trF.down + (4 - i) * 0.04, path = { l: [[0, fold.l]], r: [[0, fold.r], [pa, up.r, 0.14], [pd, fold.r, 0.22]] };
  const h = { open: tc >= pa + 0.06 && tc < pd + 0.06, key: null };
  for (const K of trK) { if (K.who !== k) continue; const sd = K.dir < 0 ? 'l' : 'r', pk = [x + K.dir * 0.07 * H, ys + 0.07 * H], cx = trCX(K.chair), q = [cx + 4, trTOP + 4];
    // into the breast pocket, out with the key held up over the chair, down onto its back on the word, back to the fold
    path[sd].push([K.pocket, pk, 0.12], [K.pocket + 0.14, [q[0], q[1] - 44], 0.18], [K.hang - 0.12, q, 0.12], [K.hang + 0.1, fold[sd], 0.3]);
    if (tc >= K.pocket + 0.12 && tc < K.hang) h.key = { side: sd }; }
  h.l = trPath(tc, path.l); h.r = trPath(tc, path.r); return h; }
// the performed options of trustee i (whoR-style: reachPose puts both hands on their points)
function trTrustO(i, tc) { const [k, x, H, f, lk, ex] = trTT[i], h = trHands(i, tc), b = { x, y: trTY, H, f, look: lk, build: CASTDEF[k].build };
  const n = 'tr_h' + i; reachPose(n + 'r', b, f > 0 ? 'r' : 'l', h.r, h.open ? 'open' : 'fist', 'hang'); reachPose(n, b, f > 0 ? 'l' : 'r', h.l, 'fist', n + 'r');
  const lookT = trF.look + i * 0.09, upT = trM.look + trRip(i) * 0.08, up = tc >= upT;
  const look = up ? trUpLook[i] : tc < lookT ? lk : 0.05 * f;
  const busy = trK.some(K => K.who === k && tc >= K.pocket && tc < K.hang + 0.3);
  const o = { ...b, look: busy ? (trCX(trK.find(K => K.who === k).chair) < x ? -0.5 : 0.5) * f : look, pose: n, pose2: n, pb: 1, expr: h.open ? 'deadpan' : up ? 'tr_up' : ex };
  const list = [['nod', lookT, { vox: false, expr: ex, D: 0.5 }], ...(k === 'tt5' ? [['nod', trNod, { expr: 'smirk', D: 0.8 }]] : []),
    ...(k === 'tt3' ? [['nod', trM.hmm, { expr: 'tr_up', D: 0.6 }]] : []),                       // tt3's small nod (mission, in the gap after "says,")
    ['raise', trM.perk + trRip(i) * 0.06, { expr: 'tr_up', D: 0.7 }],                            // mission_cu: they perk up on "focus"
    ['nod', trM.nod + trRip(i) * 0.12, { expr: 'tr_up', D: 0.6 }]];                              // and nod from tt5 to tt1 on "long-term benefit"
  return { o, list, h }; }
// an open palm, big enough to read at a wide (fingers up, thumb out to the side): drawn over the rig's small open hand
function trPalm(c, hx, hy, H, k, side) { const P = CAST[k], s = H / 440 * 1.35, sg = side;
  mshape(c, q => q.ellipse(hx + 13 * sg * s, hy + 2 * s, 10 * s, 6 * s, -0.7 * sg, 0, 7), P.skin, { seed: 3460, dx: 1, dy: 1, lw: 2.2 });
  [-9, -3, 3, 9].forEach((d, j) => mshape(c, q => capsule(q, hx + d * s, hy - 6 * s, hx + d * 1.25 * s, hy - (22 + (j === 1 || j === 2 ? 5 : 0)) * s, 3.6 * s, 3.2 * s), P.skin, { seed: 3461 + j, dx: 1, dy: 1, lw: 2.2 }));
  mshape(c, q => q.ellipse(hx, hy, 14 * s, 15 * s, 0, 0, 7), P.skin, { seed: 3466, dx: 1, dy: 1, lw: 2.4 }); }
// the trustees drawn in passes: whole figures (behind the chairs), the chairs, the keys hanging, then their arms again above the chair
// tops (a hand on a chair back sits ON it), the keys in hand, the big palms
function trTrustees(c, t, o = {}) { const tc = twos(t), P = trTT.map((_, i) => { const r = trTrustO(i, tc); return { ...r, p: perform(r.o, r.list, tc) }; });
  P.forEach((r, i) => trPaint(c, trTT[i][0], r.p, tc));
  trChairs(c, t, false); trKeysOn(c, t);
  c.save(); c.beginPath(); c.rect(0, 0, 4000, trTOP + 8); c.clip(); P.forEach((r, i) => trPaint(c, trTT[i][0], r.p, tc, 'arms', ['l', 'r'])); c.restore();
  P.forEach((r, i) => { const k = trTT[i][0]; if (!castOn(k)) return;
    if (r.h.key) { const hp = handOf(k, r.p, r.h.key.side === 'r' ? (r.p.f > 0 ? 'r' : 'l') : (r.p.f > 0 ? 'l' : 'r')); trKey(c, tc, hp[0], hp[1] + 6, 0.08 * Math.sin(tc * 9), null, 99); }
    if (r.h.open) for (const sd of [r.p.f > 0 ? 'r' : 'l']) { const hp = handOf(k, r.p, sd), sg = (sd === 'r' ? 1 : -1) * r.p.f; trPalm(c, hp[0], hp[1], trTT[i][2], k, sg); } }); }
// the keys already hung: each swings after it lands, its tag writes its count
function trKeysOn(c, t) { const tc = twos(t); trK.forEach((K, j) => { if (tc < K.hang) return; const d = tc - K.hang, rot = 0.32 * Math.exp(-4 * d) * Math.sin(10 * d);
  trKey(c, tc, trCX(K.chair), trTOP + 6, rot, j + 1, K.hang + 0.08); }); }

// ---------- the lock insert: the inside of the door, close (its own panel: door leaf left, the jamb, the wall right) ----------
const trLK = { body: [1275, 640], s: 1.7, ring: [1275, 520] };
function trLockPanel(c, t) { const tc = twos(t), { x0, x1, top, fl } = ROOM;
  paperB(c, 6); spiral(c);
  mshape(c, q => q.rect(x0, top, x1 - x0, fl - top), '#E6E0F2', { seed: 3470, dx: 9 });                                   // the wall
  hair(c, q => { for (let x = 1500; x < x1; x += 110) { q.moveTo(x, top + 8); q.lineTo(x, fl - 8); } }, 3471);
  mshape(c, q => q.rect(1190, top - 20, 90, fl - top + 40), '#9A6A3A', { seed: 3472, dx: 3 });                              // the jamb
  mshape(c, q => q.rect(x0 - 20, top - 20, 1210 - x0, fl - top + 40), PT.woodDk, { seed: 3473, dx: 6 });                  // the door leaf
  mshape(c, q => q.arc(1100, 860, 30, 0, 7), PB.marigold, { seed: 3475, dx: 1, dy: 1, lw: 2.6 });                         // the knob
  // the hasp: a hinged strap screwed to the door, across the gap, its slotted end over the staple on the jamb
  mshape(c, q => q.rect(900, 486, 410, 68), PT.steelDk, { seed: 3476, dx: 2, dy: 1, lw: 3 });
  for (const [sx, sy] of [[930, 504], [930, 536], [990, 520]]) mshape(c, q => q.arc(sx, sy, 6, 0, 7), PT.steel, { seed: 3477, dx: 0, dy: 0, lw: 2 });
  mshape(c, q => rrect(q, 1252, 494, 46, 52, 10), '#5A5A66', { seed: 3478, dx: 1, dy: 1, lw: 2.4 });                     // the slot
  arrowTag(c, t, trL.tag, [470, 292], [1236, 478], 'LONG-TERM BENEFIT TRUST', { size: 32, seed: 3404 });
  const [rx, ry] = trLK.ring; mshape(c, q => q.ellipse(rx, ry, 16, 26, 0, 0, 7), null, { seed: 3479, lw: 9, ink: '#B8BEC8' });   // the staple loop
  // the padlock: held open in the hand, pressed, shut at the click (the shackle snaps on the frame of the click sound: a prop, on ones)
  const clicked = t >= trL.click - 1 / 60, shut = clicked ? 1 : 0, push = tc >= trL.press && !clicked ? -10 * E((tc - trL.press) / 0.1) : 0;
  const kk = clicked ? kick(t - trL.click) : 1, [bx, by] = trLK.body, s = trLK.s, cy = by + push;
  // the hand (tt5's tan sleeve) holds the body from below on the right: palm and sleeve behind the lock, fingers wrapped over its front,
  // the thumb on its top; the thumb comes up onto the top (grip) and pushes; the hand still holds the lock at the cut
  const P = CAST.tt5, thumbUp = tc >= trL.grip ? 1 : 0, px = bx + 70, py = cy + 48;
  mshape(c, q => { const ux = Math.cos(0.95), uy = Math.sin(0.95), nx = -uy, ny = ux, wx = px + ux * 30, wy = py + uy * 30; q.moveTo(wx + nx * 50, wy + ny * 50); q.lineTo(wx + ux * 1300 + nx * 66, wy + uy * 1300 + ny * 66); q.lineTo(wx + ux * 1300 - nx * 66, wy + uy * 1300 - ny * 66); q.lineTo(wx - nx * 50, wy - ny * 50); q.closePath(); }, P.top, { seed: 3490, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(px, py, 50, 56, 0.6, 0, 7), P.skin, { seed: 3491, dx: 1, dy: 1, lw: 3 });
  c.save(); c.translate(bx, cy); c.scale(kk, kk); c.translate(-bx, -cy); trPadlock(c, bx, cy, s, shut); c.restore();
  mshape(c, q => q.ellipse(rx, ry, 16, 26, 0, -0.6, 0.6), null, { seed: 3480, lw: 9, ink: '#B8BEC8' });                     // the loop's front, over the shackle
  const fx0 = bx + 64, fy0 = cy;
  [6, 24, 42, 60].forEach((d, j) => { const len = 44 - j * 4; mshape(c, q => capsule(q, fx0, fy0 + d, fx0 - len, fy0 + d + 2, 10, 9), P.skin, { seed: 3492 + j, dx: 1, dy: 1, lw: 2.4 }); });
  const tx = bx + 46, ty = cy - 28 - (1 - thumbUp) * -26 + (tc >= trL.press ? 6 : 0);
  mshape(c, q => capsule(q, bx + 70, cy + 6, tx, ty, 12, 10), P.skin, { seed: 3496, dx: 1, dy: 1, lw: 2.4 });
  tapBurst(c, t, trL.click, bx, cy - 120); }

// ---------- views ----------
function trRoom(c, t, o = {}) {
  drawPlace(c, 'boardroom', t, placeO({ ...trBOpt, time: o.time ?? 10.15 }, {}), {
    far: cc => { if (o.card) trMissionCard(cc, t); trLamp(cc, t); trHasp(cc, o.locked); if (o.people) trTrustees(cc, t); else trChairs(cc, t, o.spin); },
    near: cc => trNameCard(cc, t) }); }
const trClockH = t => 10.15 + 5 * E(clamp((t - trClock[0]) / (trClock[1] - trClock[0])));   // "Over time": the hands whirl five hours round
function trBoardDraw(c, t) { trRoom(c, t, { spin: true });
  cue(c, t, trWho[1], 'WHO STEERS?', 1000, 520, { size: 76, until: trSame[1] - 0.35, seed: 3401 });
  swipeLabel(c, t, trB.date, 1180, 400, 'SEPTEMBER 2023', { size: 40, seed: 3402 }); }
// basics: the host's fingertip pokes the left panel of the table's front face twice (page point). He hovers 24 px back along his arm
// and closes the gap on each tap. aimAt places the HAND; the 'point' finger runs on along the forearm (tip = hand + forearm dir x 2.9 hr)
// and the rig picks the elbow "low and out", so trTapAim solves for the hand from the wanted tip in the figure's own frame (undoing
// the life sway, rot and sy, that hostFig adds) and hands aimAt the point that gives that hand.
const trTAPQ = [560, 800];
const trTapGap = t => 24 * (1 - Math.max(0, ...[trBa.tap, trBa.tap2].map(k => { const u = (t - k + 0.08) / 0.16; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; })));
function trTapAim(t) { const h = HOSTS.basics, H = h.H, tc = twos(t), L = life(1, tc, talkW(tc, VOICED)), hr = BUILD.slim.hr * H, S = [0.112 * H, -0.596 * H];
  const [qx, qy] = toScreen(trBasicsMv, VW('basics'), t, ...trTAPQ), dx = qx - h.x, dy = qy - h.y, cr = Math.cos(-L.rot), sr = Math.sin(-L.rot);
  const q0 = [dx * cr - dy * sr, (dx * sr + dy * cr) / L.sy], dq = Math.hypot(q0[0] - S[0], q0[1] - S[1]), g = trTapGap(t);
  const q = [q0[0] - (q0[0] - S[0]) / dq * g, q0[1] - (q0[1] - S[1]) / dq * g];
  let hd = [q[0] - (q[0] - S[0]) / dq * 2.9 * hr, q[1] - (q[1] - S[1]) / dq * 2.9 * hr];
  for (let i = 0; i < 16; i++) { const E1 = ik2(S[0], S[1], hd[0], hd[1], 0.15 * H, 0.14 * H, 1), E2 = ik2(S[0], S[1], hd[0], hd[1], 0.15 * H, 0.14 * H, -1);
    const sc = e => e[1] + e[0] * 0.6, e = sc(E1) >= sc(E2) ? E1 : E2, a = Math.atan2(hd[1] - e[1], hd[0] - e[0]);
    hd = [q[0] - Math.cos(a) * 2.9 * hr, q[1] - Math.sin(a) * 2.9 * hr]; }
  const [sx, sy] = shoulderOf({ x: h.x, y: h.y, H, f: 1 }, 'r'); return [sx + hd[0] - S[0], sy + hd[1] - S[1]]; }
function trBasicsDraw(c, t) { trRoom(c, t, { spin: true, locked: true });
  swipeLabel(c, t, trBa.tag, 840, 548, 'THE BOARD', { size: 46, seed: 3405 });
  for (const k of [trBa.tap, trBa.tap2]) tapBurst(c, t, k, trTAPQ[0] + 6, trTAPQ[1] - 6); }
function trTrustDraw(c, t) { trRoom(c, t, { locked: true, people: true }); cue(c, t, trF.cue, 'NO MONEY', 1345, 280, { size: 58, until: V1('trustees') - 0.3, seed: 3403 }); }
function trChairsDraw(c, t) { trRoom(c, t, { locked: true, people: true, time: trClockH(t) });
  if (t >= trClock[0] - 0.05 && t < trClock[1] + 0.1) { const u = (t * 14) % 1; shoutLines(c, [[1100 - 62, 300 - 20 - u * 6, 1100 - 78, 300 - 34], [1100 + 62, 300 + 20 + u * 6, 1100 + 78, 300 + 34]], true, { lw: 4 }); } }
function trMissionDraw(c, t) { trRoom(c, t, { locked: true, people: true, card: true, time: trClockH(t) });
  // in the top margin over the card (the label runs right from its anchor, ending well left of the counter), its arrow dropping
  // steeply onto the frame's top (a shallow arrow ran under its own label)
  arrowTag(c, t, trM.tag, [1080, 80], [1250, trMC.y0 - 2], 'ANTHROPIC SAYS', { size: 40, seed: 3406 }); }

// the mission view's camera: starts on chairs_more's exact end framing ([1.02, 960, 540], so the cut is seamless and the host stays up)
// and drifts toward the card on the right wall
const trMissionMv = { a: [1.02, 960, 540], b: [1.1, 1020, 500] };
// where the host points in `mission`: at the keyed chairs (as chairs_more left him) until his hand goes to his chin, then at the card
const trMissionAim = t => t < trM.point ? toScreen(trMissionMv, VW('mission'), t, 760, 640) : toScreen(trMissionMv, VW('mission'), t, (trMC.x0 + trMC.x1) / 2 - 60, trMC.y1 - 10);
const trBasicsMv = MOVE.hand([1.0, 960, 540], { hand: 1.0 });
Object.assign(HOSTS, {
  // C side tap (PIPELINE_HOST §6b) on the LEFT: he leans in from the edge over the empty room, finger up on "First", two pokes on the
  // table's front face on "basics", the finger resting just off it to the cut (an open 'present' hand fell below the frame). (kind 'C' is drawn like an A corner, at a fixed y; tIn/tOut only so
  // chk.js counts the whole view as host time)
  // (x 117, y 1766: his head, r 240 round (117, 806), stays ~40 px left of the table's end at x 400 (no tangent) and under the window)
  basics: { kind: 'C', x: 117, y: 1766, H: 1200, f: 1, tIn: 0, tOut: V1('basics') - V0('basics') - 0.3, aimScreen: trTapAim,
    keys: [[0, 'thinking', 'hang'], [trBa.up - V0('basics'), 'thinking', 'pointup'], [trBa.reach - V0('basics'), 'thinking', 'AIM']],
    keep: [[460, 588, 1460, 700, 'the seven empty chairs']] },
  // B LEFT on "Five trustees": thinking, his open hand reaching toward the row; sinks out before the cut
  trustees: { kind: 'B', x: 150, H: 900, f: 1, tIn: 0.05, tOut: V1('trustees') - V0('trustees') - 0.5, aim: [960, 540],
    keys: [[0, 'thinking', 'present'], [0.25, 'thinking', 'AIM']], keep: [[1140, 230, 1560, 330, 'NO MONEY']] },
  // B LEFT: grin point at the keyed chairs on "a majority"; v2.3: stays up through the cut (mission continues the framing)
  chairs_more: { kind: 'B', x: 150, H: 900, f: 1, tIn: 0.05, tOut: V1('chairs_more') - V0('chairs_more'), aim: [760, 640],
    keys: [[0, 'smirk', 'hang'], [trMaj - V0('chairs_more'), 'grin', 'AIM']], keep: [[460, 590, 1170, 700, 'the keyed chairs']] },
  // B LEFT, already up (continuing chairs_more): thinking, hand to chin as the card comes down, points at it on "Anthropic says", sinks
  mission: { kind: 'B', x: 150, H: 900, f: 1, tIn: -0.6, tOut: trM.sink - V0('mission'), aimScreen: trMissionAim,
    keys: [[0, 'grin', 'AIM'], [0.05, 'thinking', 'chin'], [trM.point - V0('mission'), 'thinking', 'AIM']], keep: [[trMC.x0, trMC.y0, trMC.x1, trMC.y1, 'the mission card']] } });
Object.assign(VIEWS, {
  boardroom: { mv: MOVE.pan([1.12, 960, 545], { d: 90, dir: 1 }), draw: trBoardDraw },
  lock: { mv: MOVE.shake([1.5, 1060, 560], { hits: [[trL.click, 9]] }), draw: trLockPanel },
  basics: { mv: trBasicsMv, draw: trBasicsDraw, host: true },
  // (centre y 585: the padlock sits below the counter's corner, screen y > 200 through the push)
  board_cu: { mv: MOVE.push([2.45, 1420, 585]), draw: (c, t) => trRoom(c, t, { spin: true, locked: true }) },
  trustees: { mv: LEVEL.low([1.0, 960, 540]), draw: trTrustDraw, host: true, ppl: trPPL },
  chairs_tag: { mv: MOVE.hand([1.45, 880, 606], { hand: 1.6 }), draw: trChairsDraw, ppl: trPPL },
  chairs_more: { mv: MOVE.shake([1.0, 960, 540], { hits: [[trK[3].hang, 5]] }), draw: (c, t) => trRoom(c, t, { locked: true, people: true, time: trClockH(t) }), host: true, ppl: trPPL },
  mission: { mv: trMissionMv, draw: trMissionDraw, host: true, ppl: trPPL },
  mission_cu: { mv: MOVE.hand([1.45, 1005, 420], { hand: 1.0 }),   // (centre 1055 -> 1005, 30 Nov: tt1 moved to x 470 so the head chair stays empty)
    draw: (c, t) => trRoom(c, t, { locked: true, people: true, card: true, time: trClockH(t) }), ppl: trPPL } });

BEDS.push(['office-ambience', V0('boardroom'), V1('mission_cu')]);
EVENT_BLOCKS.push((add, ev, S) => {
  // boardroom: WHO STEERS?, the empty chair swivels (squeak) and creaks to a stop, SEPTEMBER 2023, the lamp clicks on
  ev.push(...cueEvents([{ t: trWho[1] }])); add(trB.spin, 'creak-door-wind', -30); add(trB.spin + 0.5, 'sweep-small', -32); add(trB.stop - 0.05, 'creak-door-wind', -34);
  add(trB.date, S.badge, -14); add(trB.lamp, 'light-switch', -16);
  // lock: the tag, the thumb on the metal, the press, CLICK (the designed hit: safe-lock + a dry low thump), cut on it
  add(trL.tag, S.write, -20); add(trL.tag + 0.12, S.badge, -14); add(trL.grip, 'metal-tap-pin', -26); add(trL.press, 'quick-swoosh-accent', -28);
  add(trL.click, 'safe-lock', -6); add(trL.click, 'drum-impact-subtle', -16);
  // basics: finger up, two knocks on the table (a dry wood knock, the 2nd softer), THE BOARD pops up
  add(trBa.up + 0.04, 'sweep-small', -28); add(trBa.reach + 0.05, 'quick-swoosh-accent', -32);
  add(trBa.tap, 'wood-hard-hit', -13); add(trBa.tap2, 'wood-hard-hit', -16); add(trBa.tag, S.badge, -14);
  // board_cu: the name card flips up (paper + a light tap as it stands), CEO writes on, the head chair creaks round and settles
  add(trC.flip, 'paper-flick', -18); add(trC.flip + 0.1, 'drum-impact-subtle', -34); add(trC.write, S.write, -16); add(trC.settle, 'creak-door-wind', -32);
  // trustees: the host pops up and presents, the row looks up in turn, the palms come up (NO MONEY) and fold back, the host sinks out
  add(V0('trustees') + 0.05, 'whoosh-air', -12); add(trF.look, 'sweep-small', -30); add(trF.palms, 'quick-swoosh-accent', -24); ev.push(...cueEvents([{ t: trF.cue }]));
  add(trF.down, 'sweep-small', -28); add(V1('trustees') - 0.5, 'whoosh-air', -20);
  // the keys: out of the pocket (jingle), onto the chair (clink), the count writes on its tag; the last one lands hardest
  trK.forEach((K, j) => { add(K.pocket + 0.06, 'keys-moving', -28); add(K.hang, 'key-single', j === 3 ? -12 : -18); add(K.hang + 0.08, S.write, -20); });
  add(trK[3].hang + 0.02, 'gear-metal-lock', -24);
  // tt5's nod: v2.3's gap after "board." is 0.64 s and the mm-hmm hums for ~0.75 s (it ran ~0.5 s under "Over time"), so a soft rustle
  add(trNod + 0.05, 'sweep-small', -34);
  add(trClock[0], 'rewind-tape-fast', -26); add(trClock[1], 'wall-clock-tick', -12);
  // chairs_more: the host pops up, grin point (he stays up through the cut)
  add(V0('chairs_more') + 0.05, 'whoosh-air', -12); add(trMaj, 'sweep-small', -22);
  // mission: the host's hand to his chin; the card comes down out of the ceiling (a rush of air), its cords snap taut and it bounces
  // (a soft thump + a rope creak), the row looks up, ANTHROPIC SAYS, the host points, the swing settles level, the host sinks, tt3's nod
  add(V0('mission') + 0.08, 'sweep-small', -30); add(trM.drop, 'short-wind-swoosh', -27); add(trM.land, 'drum-impact-subtle', -24); add(trM.land + 0.02, 'creak-ship-hull', -33);
  add(trM.look, 'sweep-small', -30); add(trM.tag, S.write, -20); add(trM.tag + 0.12, S.badge, -14); add(trM.point + 0.05, 'sweep-small', -26);
  add(trM.level, 'creak-door-wind', -36); add(trM.sink, 'whoosh-air', -20);
  // tt3's nod in the 0.48 s gap after "says,": a soft cloth rustle, no voice (vox-hmm sounds for ~1.2 s and would run under "is to keep the focus")
  add(trM.hmm + 0.05, 'sweep-small', -34);
  // mission_cu: they perk up (one soft rustle for the ripple), then nod from tt5 to tt1 (two soft rustles across the ripple)
  add(trM.perk + 0.05, 'sweep-small', -30); add(trM.nod + 0.05, 'sweep-small', -32); add(trM.nod + 0.41, 'sweep-small', -33);
});

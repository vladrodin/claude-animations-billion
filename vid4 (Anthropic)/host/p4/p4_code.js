// Part 4 block E: CODE (slide:programmer .. feet_up), script shot a4_code (Claude Code). Edit ONLY this file for these views; every
// top-level name starts with cd (constants CD_). A customer's own small desk late at night (NOT Anthropic's office: the office place
// drawn by hand from its back layer, night, one desk, no ANTHROPIC on the wall, no lever / button), MAY 2025. One generic programmer cdP.
// Cause -> effect, every beat on Kai's voice (T / wd / V0 / V1 only):
//   programmer   medium on the tired programmer at his laptop (2:10 on the wall clock, a cold coffee, his cat on the desk), pulling back
//                to the wide: he nods off on "gets", jerks awake on "job"; on "writing software" a black window pops open on his laptop
//                and CLAUDE CODE types on (his eyebrows go up); he leans in ("hmm" in the gap); on "Claude Code works" he taps a key and
//                the black window fills the screen, a cursor blinking; on "the plain text window" the host pops up RIGHT (smirk,
//                present) and TERMINAL arrows onto the cursor. (Script views terminal + terminal_wide, folded here by the timeline.)
//   prompt       the same wide (exact framing at the cut, the host still up), pushing in on the laptop: he rolls his shoulders, his hands
//                hover, his fingers wiggle in the gap; on "Tell it what you want" the host sinks out and he types one short line
//                (a scribble, never words), Enter with a flourish. (Script view typing_ask, folded here.)
//   code_types   close on the laptop screen: lines of code type themselves, line after line; a green tick on the title bar in the
//                pause after "program."
//   lean_back    medium: MAY 2025 on "May"; he leans back, hands behind his head, takes the coffee and sips: it is cold (a grimace,
//                a little snowflake, "ugh" in the gap after "everyone."); puts it back by the cat (whose eyes go wide), watches the code.
//   calendar_25  a wall calendar: DECEMBER 2024 flips over to JANUARY 2025; the 1st gets circled on "sales pace", an arrow runs off right.
//   runrate_1    a speedometer dial labelled PER YEAR: on "one" the needle swings up to $1B; ~$1B slaps on.
//   runrate_5    closer on the dial: $1B -> $5B A YEAR writes on; on "five" the needle revs up and up, and SLAMS past $5B into the peg
//                in the pause after "August." (THE BIG BEAT); ANTHROPIC'S FIGURES; on "one recent month" an AUGUST page pops in.
//   stretch      the AUGUST page stretches like elastic across a twelve-month strip on "spreads it over", each month box lights as it
//                passes; WHOLE YEAR on "whole"; it twangs in the pause after "year."
//   cc_slice     close on the dial's start: on "Claude Code" a thin slice glows (CLAUDE CODE points at it), on "alone" the rest of the
//                band greys out, $0.5B+ on "half a billion", the slice pulses in the pause.
//   feet_up      the wide again, hand-held: the host in the RIGHT corner (laughing, clapping) on "Programmers"; the programmer pushes
//                back and swings his feet up on the desk (thunk, thunk), hands behind his head, eyes shut, while the code types itself.
// Background gag (feet_up, {aim: laugh}; owner 27 Nov rules): his cat sits on the desk beside the cold coffee in every desk view; in
// feet_up the feet's thunk rattles the mug, the cat stares at it, paws it twice and knocks it off the front of the desk just after the
// punchline ("type."): it lands on the floor, the cat looks at us. Sounds ~8 dB under the story's.

// ---------- the voice: every time below comes from these words ----------
const cdV0 = V0('programmer'), cdGets = wd('gets', cdV0), cdJob = wd('job', cdGets[1]), cdWriting = wd('writing', cdJob[1]), cdSoft = wd('software', cdWriting[1]);
const cdCCw = T('a4_code', 'Claude Code works'), cdPlain = T('a4_code', 'the plain text window'), cdWindow = wd('window', cdPlain), cdTypeW = wd('type', cdWindow[1]);
const cdCommands = wd('commands', cdTypeW[1]), cdTell = T('a4_code', 'Tell it what you want'), cdWant = wd('want', cdTell), cdAnd = wd('and', cdWant[1]);
const cdWrites = T('a4_code', 'it writes the program'), cdProgram = wd('program', cdWrites), cdMayP = T('a4_code', 'That May'), cdMay = wd('May', cdMayP);
const cdOpens = wd('opens', cdMay[1]), cdEveryone = wd('everyone', cdOpens[1]), cdY25 = wd('2025', cdEveryone[1]), cdSales = T('a4_code', 'sales pace'), cdGoes = wd('goes', cdSales);
const cdAbout1 = T('a4_code', 'about one billion'), cdOne = wd('one', cdAbout1), cdBil1 = wd('billion', cdOne[1]), cdYear1 = wd('year', cdBil1[1]);
const cdOver5 = T('a4_code', 'over five billion'), cdFive = wd('five', cdOver5), cdBil5 = wd('billion', cdFive[1]), cdAug = wd('August', cdBil5[1]);
const cdPace = wd('pace', cdAug[2]), cdOneM = wd('one', cdPace[1]), cdMonth = wd('month', cdOneM[1]), cdSpreads = T('a4_code', 'spreads it over');
const cdWhole = wd('whole', cdSpreads), cdYearW = wd('year', cdWhole[1]), cdCCa = T('a4_code', 'Claude Code alone'), cdAlone = wd('alone', cdCCa);
const cdHalf = wd('half', cdAlone[1]), cdBilH = wd('billion', cdHalf[1]), cdProg = T('a4_code', 'Programmers, it turns out'), cdPay = wd('pay', cdProg);
const cdLot = wd('lot', cdPay[1]), cdNot = wd('not', cdLot[1]), cdTypeE = wd('type', cdNot[1]);
const cdLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                          // a sound levelled by its measured loudness (p3_launch laLv)
const cdGB = -8;                                                              // the background gag sits ~8 dB under the story's sounds

// ---------- the programmer (generic, unnamed; never a likeness): olive hoodie, shaggy hair, a beard ----------
Object.assign(CAST, { cdP: { skin: '#E8B894', hair: '#5A3A28', top: '#7E9C6B', legs: '#3E3A52' } });
Object.assign(CASTDEF, { cdP: { outfit: 'hoodie', hair: 'long', beard: true } });
SEED.cdP = 3801;

// ---------- the night desk (world = page coordinates): the office place's back layer at night, one long desk, his laptop ----------
const CD_O = { night: true, time: 2.17, board: false, view: 'night', extras: false, steam: false };
const CD_DK = { x0: 420, x1: 1440, top: 780, bot: 925 };                       // the desk's front panel
const CD_B = { x: 760, y: 965, H: 440, f: 1 };                                 // his feet (hidden under the desk): seated, facing the laptop
const CD_PIV = [760, 772];                                                     // his hips: he leans back / forward about this point
const CD_LAP = { x: 1130, w: 400 };                                            // the laptop on the desk top (screen 940..1320 x 526..754)
const CD_SCR = { x0: CD_LAP.x - 190, y0: CD_DK.top - 6 - CD_LAP.w * 0.62, w: 380, h: CD_LAP.w * 0.62 - 20 };
const CD_KB = { x0: 828, x1: 990, y: CD_DK.top };                              // his keyboard on the desk top
const CD_MUG = [588, CD_DK.top], CD_CAT = [508, CD_DK.top];                    // the cold coffee and the cat, at the desk's left end
const CD_CUR = [CD_SCR.x0 + 44, CD_SCR.y0 + CD_SCR.h * 0.36];                  // where the cursor blinks once the window is full
const CD_WALL = nightCol(PT.mint, true);
const CD_SKY = '#9BC7F0';

// a point moving through keys [[t0, [x, y], dur], ...] (p3_launch laPath)
function cdPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
// a value moving through keys [[t0, v, dur], ...]
function cdVal(t, keys) { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; v = lerp(v, q, E(clamp((t - k0) / d))); } return v; }
// a world point -> the figure's own (un-leaned) frame, so reachPose lands the hand on it after the lean rotation
const cdUnlean = (pt, a) => { const dx = pt[0] - CD_PIV[0], dy = pt[1] - CD_PIV[1], c = Math.cos(-a), s = Math.sin(-a); return [CD_PIV[0] + dx * c - dy * s, CD_PIV[1] + dx * s + dy * c]; };
const cdLean = (pt, a) => cdUnlean(pt, -a);
// a story person painted in passes (p3_launch laPaint): 'all' minus the arms in S, or 'arms' = only those arms (a prop sits between)
const cdArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function cdPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const L = life(SEED[k], tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink && p.expr !== 'proud' && p.expr !== 'asleep') F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => cdArmP(q, S)), armStart: 0, feats: [] }, pal, SEED[k]); return; }
  drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !cdArmP(q, S)) } : F, pal, SEED[k]); }
// an insert drawn at page scale under a zoomed camera (p3_rent rnIns): the camera's zoom names the framing, the drawing stays page-sized
function cdIns(c, z, fn) { const b0 = BOIL_AMP, s = 1 / z; c.save(); c.translate(960, 540); c.scale(s, s); c.translate(-960, -540); BOIL_AMP = b0 / s; fn(c); BOIL_AMP = b0; c.restore(); }
const cdWallAll = (c, sd) => mshape(c, q => q.rect(-90, -90, 2100, 1260), CD_WALL, { seed: sd, dx: 9 });
// a pointer tag that can leave (marks.js arrowTag + until: the arrow and the label pop out together)
function cdArrowTag(c, t, t0, from, to, text, o = {}) { if (o.until != null && t >= o.until) return;
  const [fx, fy] = from, [tx, ty] = to, a = Math.atan2(ty - fy, tx - fx), L = Math.hypot(tx - fx, ty - fy), r = rng(o.seed || 41);
  const sx = fx + Math.cos(a) * 30, sy = fy + Math.sin(a) * 30, ex = tx - Math.cos(a) * 18, ey = ty - Math.sin(a) * 18, bend = (r() - 0.5) * L * 0.25;
  const P = []; for (let i = 0; i <= 30; i++) { const u = i / 30; P.push([lerp(sx, ex, u) - Math.sin(a) * bend * Math.sin(u * Math.PI), lerp(sy, ey, u) + Math.cos(a) * bend * Math.sin(u * Math.PI)]); }
  const p = drawOn(c, t, t0, P, { dur: 0.2, lw: 5 });
  if (p >= 1) { const ha = Math.atan2(P[30][1] - P[27][1], P[30][0] - P[27][0]);
    strokePart(c, [[ex - Math.cos(ha - 0.5) * 26, ey - Math.sin(ha - 0.5) * 26], [ex, ey], [ex - Math.cos(ha + 0.5) * 26, ey - Math.sin(ha + 0.5) * 26]], 1, PB.ink, 5); }
  swipeLabel(c, t, t0 + 0.12, fx, fy + (o.size || 44) * 0.3, text.toUpperCase(), { size: o.size || 44, col: o.col || PB.marigold, alpha: 0.8, rot: o.rot ?? -0.03, seed: (o.seed || 41) + 1, until: o.until }); }
// "$1B -> $5B A YEAR" written on: the left words, a marker arrow drawing itself, the right words (no arrow glyph: the marker font has none)
function cdWrite2(c, t, t0, a, b, cx, y, size, o = {}) { if (t < t0) return; const wa = textW(c, a, size), wb = textW(c, b, size), aw = size * 1.1, gap = size * 0.3, tw = wa + gap + aw + gap + wb, x0 = cx - tw / 2;
  layoutRec(c, 'label', a + ' -> ' + b, x0 - 10, y - size * 0.85, x0 + tw + 10, y + size * 0.3, t - t0 > 0.9); if (labelsHidden()) return;
  writeOn(c, t, t0, a, x0, y, size, o.fill || PB.teal, { rate: 22, align: 'left', seed: (o.seed || 3870) });
  const t1 = t0 + a.length / 22, ax = x0 + wa + gap, ay = y - size * 0.32;
  drawOn(c, t, t1, densify([[ax, ay], [ax + aw, ay]], 10), { dur: 0.12, lw: size * 0.09 });
  if (t >= t1 + 0.12) strokePart(c, [[ax + aw - size * 0.3, ay - size * 0.24], [ax + aw, ay], [ax + aw - size * 0.3, ay + size * 0.24]], 1, PB.ink, size * 0.09);
  writeOn(c, t, t1 + 0.14, b, ax + aw + gap, y, size, o.fill || PB.teal, { rate: 22, align: 'left', seed: (o.seed || 3870) + 1 }); }

// ---------- the laptop's screen: a tired editor -> the black window (CLAUDE CODE) -> full screen, a cursor -> his line -> code ----------
const cdT = { nod: cdGets[1], jerk: cdJob[1] + 0.02, open: cdWriting[1], lean: cdSoft[2] + 0.06, click: cdCCw + 0.02, full: cdCCw + 0.1,
  roll: V0('prompt') + 0.34, hover: cdTypeW[1], wig: cdCommands[2] + 0.06, type0: cdTell + 0.1, type1: cdWant[2] + 0.02, flour: cdWant[2] + 0.06, enter: cdAnd[1] - 0.12,
  done: cdProgram[2] + 0.08 };
cdT.code0 = cdT.enter + 0.26;                                                 // the first line of code the program types (code_types)
const CD_CODE = (() => { const r = rng(3820), L = [], ind = [0, 1, 2, 2, 1, 2, 3, 3, 2, 1, 0, 1, 2, 2, 1, 0], cols = ['#8FD1B0', CD_SKY, '#F7B32B', '#C9B8F0', '#F26B5B', '#E8E4DE'];
  for (let i = 0; i < 160; i++) L.push({ ind: ind[i % ind.length] + (i % 23 === 7 ? 1 : 0), len: 0.22 + r() * 0.42, col: cols[Math.floor(r() * cols.length)], col2: r() < 0.5 ? cols[Math.floor(r() * cols.length)] : null, gap: r() < 0.12 });
  return L; })();
const CD_LINE = 0.16;                                                         // a new line every 0.16 s while the program writes itself
const cdNLines = t => t < cdT.code0 ? 0 : Math.floor((t - cdT.code0) / CD_LINE) + 1;
function cdSquig(c, x0, y, len, col, lw, seed, p = 1) { if (p <= 0 || len <= 2) return; const P = [], n = Math.max(3, Math.round(len / 9)); for (let i = 0; i <= n; i++) P.push([x0 + i / n * len, y + Math.sin(i * 2.3 + seed) * lw * 0.18]); strokePart(c, P, p, col, lw); }
function cdTerm(c, t, x, y, w, h) { const tc = twos(t), words = R_().words;
  // the tired editor (before the black window): pale page, grey lines, one red error squiggle blinking
  if (tc < cdT.full + 0.2) { c.fillStyle = '#F4F1EA'; c.fillRect(x, y, w, h); c.fillStyle = '#E1DCCF'; c.fillRect(x, y, w * 0.07, h);
    for (let i = 0; i < 9; i++) cdSquig(c, x + w * (0.1 + (i % 3 === 2 ? 0.05 : 0)), y + h * (0.1 + i * 0.095), w * (0.25 + ((i * 37) % 30) / 60), '#9A958C', h * 0.03, i);
    if (Math.floor(tc * 1.5) % 2 === 0) cdSquig(c, x + w * 0.15, y + h * 0.49, w * 0.4, PB.coral, h * 0.022, 9); }
  const po = clamp((tc - cdT.open) / 0.22); if (tc < cdT.open) return;
  // the black window: pops open (70% of the screen), then grows to fill it
  const g = E(clamp((tc - cdT.full) / 0.2)), bw = lerp(w * 0.72, w, g), bh = lerp(h * 0.56, h, g), bx = lerp(x + w * 0.14, x, g), by = lerp(y + h * 0.2, y, g), s = g > 0 ? 1 : pop(po);
  c.save(); c.translate(bx + bw / 2, by + bh / 2); c.scale(s, s); c.translate(-(bx + bw / 2), -(by + bh / 2));
  c.fillStyle = '#1F2128'; c.fillRect(bx, by, bw, bh); c.fillStyle = '#34373F'; c.fillRect(bx, by, bw, bh * (g > 0 ? 0.11 : 0.16));
  for (let i = 0; i < 3; i++) { c.fillStyle = ['#F26B5B', '#F7B32B', '#8FD1B0'][i]; c.beginPath(); c.arc(bx + bh * 0.06 + i * bh * 0.07, by + bh * (g > 0 ? 0.055 : 0.08), bh * 0.022, 0, 7); c.fill(); }
  c.beginPath(); c.rect(bx, by, bw, bh); c.clip();
  const blink = Math.floor(tc * 2.4) % 2 === 0;
  if (g <= 0) { if (words) writeOn(c, t, cdT.open + 0.12, 'CLAUDE CODE', bx + bw / 2, by + bh * 0.66, bh * 0.2, '#8FD1B0', { rate: 16, seed: 3830, lw: 1.6, ink: '#8FD1B0' });
    c.restore(); return; }
  // full screen: CLAUDE CODE small on the title bar, a ">" prompt, the cursor, his line, then the code (scrolling once the screen is full)
  if (words) mtext(c, 'CLAUDE CODE', x + w * 0.2, y + h * 0.085, h * 0.065, '#BFC3CC', { seed: 3831, align: 'left', lw: 1, ink: '#BFC3CC' });
  if (tc >= cdT.done) { const q = pop(clamp((tc - cdT.done) / 0.25)); if (q > 0) { c.save(); c.translate(x + w * 0.93, y + h * 0.055); c.scale(q, q); strokePart(c, densify([[-h * 0.03, 0], [-h * 0.008, h * 0.025], [h * 0.035, -h * 0.03]], 6), 1, '#5BD38A', h * 0.018); c.restore(); } }
  const lh = h * 0.082, top = y + h * 0.16, rows = Math.floor((h * 0.8) / lh), n = cdNLines(tc), scroll = Math.max(0, n + 1 - rows);
  const row = (i, fn) => { const yy = top + (i - scroll) * lh + lh * 0.6; if (yy > top - lh * 0.2 && yy < y + h - lh * 0.3) fn(yy); };
  row(0, yy => { mtext(c, '>', x + w * 0.04, yy + lh * 0.28, lh * 0.9, '#8FD1B0', { seed: 3832, lw: 1, ink: '#8FD1B0' });
    const pl = clamp((tc - cdT.type0) / (cdT.type1 - cdT.type0)), lx = x + w * 0.1;                // his one short line: a scribble, never words
    if (pl > 0) cdSquig(c, lx, yy, w * 0.5 * pl, '#FFFFFF', h * 0.026, 3, 1);
    if (tc < cdT.enter && blink) { c.fillStyle = '#E8E4DE'; c.fillRect(lx + w * 0.5 * pl + w * 0.012, yy - lh * 0.34, w * 0.026, lh * 0.62); } });
  for (let i = 0; i < n; i++) { const L = CD_CODE[i % CD_CODE.length], p = clamp((tc - cdT.code0 - i * CD_LINE) / 0.12);
    if (L.gap) continue; row(i + 1, yy => { const lx = x + w * (0.06 + L.ind * 0.05), ln = w * L.len;
      cdSquig(c, lx, yy, L.col2 ? ln * 0.4 : ln, L.col, h * 0.024, i, p); if (L.col2 && p > 0.4) cdSquig(c, lx + ln * 0.46, yy, ln * 0.54, L.col2, h * 0.024, i + 50, (p - 0.4) / 0.6); }); }
  if (n > 0 && blink) row(n + 1, yy => { c.fillStyle = '#E8E4DE'; c.fillRect(x + w * 0.06, yy - lh * 0.34, w * 0.026, lh * 0.62); });
  c.restore(); }

// ---------- the programmer's acting (one clock across the four desk views) ----------
POSE.cdChin = { l: [-0.03, 0.28, 'fist'], r: [-0.13, -0.02, 'fist'] };        // chin propped on the near fist
POSE.cdBehind = { l: [-0.085, -0.19, 'fist'], r: [0.085, -0.19, 'fist'] };      // both hands behind his head
POSE.cdRoll = { l: [-0.06, 0.12, 'fist'], r: [0.06, 0.12, 'fist'] };
const cdKbL = [866, 773], cdKbR = [930, 773];                                 // where his hands rest on the keyboard
// the mug: on the desk, in his far hand for the sip (lean_back), back on the desk; in feet_up the cat knocks it off the front edge
const cdM = { reach: cdOpens[1] + 0.18, grab: cdOpens[1] + 0.42, lift: cdOpens[1] + 0.5, sip: cdEveryone[1] - 0.05, cold: cdEveryone[2] + 0.04, down: cdEveryone[2] + 0.62, set: cdEveryone[2] + 0.98, back: cdY25[1] + 0.3 };
cdM.watch = cdY25[1] + 0.62;
const cdMouth = [796, 646];
// feet_up: he pushes back, swings his feet up (the two soles land), laces his hands behind his head
const cdF = { push: V0('feet_up') + 0.06, up: V0('feet_up') + 0.12, land1: cdProg + 0.42, land2: cdProg + 0.54, hands: cdProg + 0.82, wig: cdLot[1] };
function cdPose(t) { const tc = twos(t), b = { ...CD_B, look: 0.6 };
  let lean = 0, mug = null, soles = -1, list = [];
  // lean: nods off forward on "gets", jerks awake on "job", leans in on the black window, sits back; leans back in lean_back; slumps back in feet_up
  lean = cdVal(tc, [[0, 0.02], [cdT.nod, 0.09, 0.5], [cdT.jerk, -0.02, 0.1], [cdT.jerk + 0.2, 0.0, 0.3], [cdT.lean, 0.06, 0.3], [cdT.full + 0.1, 0.0, 0.3],
    [cdT.roll, -0.02, 0.15], [cdT.roll + 0.2, 0.02, 0.25], [cdT.type0, 0.04, 0.2], [cdT.enter + 0.2, 0.0, 0.3],
    [V0('lean_back') + 0.1, -0.11, 0.35], [cdM.sip, -0.15, 0.2], [cdM.cold, -0.09, 0.15], [cdM.watch, 0.03, 0.35], [cdF.push, -0.13, 0.3]]);
  const fr = p => cdUnlean(p, lean);
  if (tc < V0('lean_back')) {                                                   // programmer + prompt
    reachPose('cdKbHR', b, 'r', fr(cdKbR), 'fist', 'hang'); reachPose('cdKbH', b, 'l', fr(cdKbL), 'fist', 'cdKbHR');
    reachPose('cdPeck', b, 'l', fr([cdKbL[0], cdKbL[1] - 4]), 'fist', 'cdChin');
    const ho = [[cdKbL[0] + 6, cdKbL[1] - 34], [cdKbR[0] + 6, cdKbR[1] - 40]];          // hovering over the keys
    reachPose('cdHovR', b, 'r', fr(ho[1]), 'open', 'hang'); reachPose('cdHov', b, 'l', fr(ho[0]), 'open', 'cdHovR');
    reachPose('cdTapR', b, 'r', fr([cdKbR[0] + 10, cdKbR[1] - 70]), 'point', 'cdKbH'); POSE.cdTapR.l = POSE.cdKbH.l;          // finger raised for Enter
    reachPose('cdEntR', b, 'r', fr([cdKbR[0] + 14, cdKbR[1]]), 'point', 'cdKbH'); POSE.cdEntR.l = POSE.cdKbH.l;
    const keys = [[0, 'deadpan', 'cdPeck'], [cdT.nod, 'asleep', 'cdChin'], [cdT.jerk, 'shocked', 'cdChin'], [cdT.jerk + 0.3, 'deadpan', 'cdPeck'],
      [cdT.open + 0.05, 'deadpan', 'cdKbH'], [cdT.lean, 'thinking', 'cdKbH'], [cdT.click - 0.12, 'thinking', 'cdTapR'], [cdT.click, 'thinking', 'cdEntR'], [cdT.full + 0.1, 'smirk', 'cdKbH'],
      [cdT.roll, 'smirk', 'cdRoll'], [cdT.hover, 'grin', 'cdHov'], [cdT.type0 - 0.06, 'deadpan', 'cdKbH'], [cdT.flour, 'smirk', 'cdTapR'], [cdT.enter, 'grin', 'cdEntR'], [cdT.enter + 0.3, 'grin', 'cdKbH']];
    const k = act(keys, tc); let o = { ...b, ...k, look: tc < cdT.jerk ? 0.4 : 0.75 };
    const pecking = (tc < cdT.nod) ? 0.014 * Math.max(0, Math.sin(tc * 6.5)) : 0;
    const typing = tc >= cdT.type0 && tc < cdT.type1 ? 1 : 0, wig = tc >= cdT.wig && tc < cdT.type0 - 0.1 ? 1 : 0;
    o.tapL = pecking + typing * 0.012 * Math.max(0, Math.sin(tc * 23)) + wig * 0.01 * Math.sin(tc * 31); o.tapR = typing * 0.012 * Math.max(0, Math.sin(tc * 23 + 1.7)) + wig * 0.01 * Math.sin(tc * 31 + 2);
    if (tc >= cdT.roll && tc < cdT.hover) o.hop = -0.012 * CD_B.H * Math.abs(Math.sin((tc - cdT.roll) * 9));
    list = [['raise', cdT.open + 0.08, { vox: false }]];
    return { o, lean, mug: null, soles, list }; }
  if (tc < V1('lean_back') + 1) {                                               // lean_back
    const mp = cdPath(tc, [[0, [CD_MUG[0] + 6, CD_MUG[1] - 30]], [cdM.lift, cdMouth, 0.3], [cdM.down, [CD_MUG[0] + 6, CD_MUG[1] - 30], 0.32]]);
    reachPose('cdMugL', b, 'l', fr(mp), 'fist', 'cdBehind');
    reachPose('cdReach', b, 'l', fr([CD_MUG[0] + 6, CD_MUG[1] - 30]), 'open', 'cdBehind');
    const held = tc >= cdM.grab && tc < cdM.set;
    POSE.cdWatch2 = { l: POSE.hang.l, r: POSE.cdChin.r }; reachPose('cdWatch2', b, 'l', fr([cdKbL[0] - 10, cdKbL[1]]), 'fist', 'cdWatch2'); POSE.cdWatch2.r = POSE.cdChin.r;
    const keys = [[0, 'grin', 'cdKbH'], [V0('lean_back') + 0.12, 'proud', 'cdBehind'], [cdM.reach, 'grin', 'cdReach'], [cdM.grab, 'grin', 'cdMugL'], [cdM.sip, 'proud', 'cdMugL'],
      [cdM.cold, 'cringe', 'cdMugL'], [cdM.set + 0.1, 'deadpan', 'cdReach'], [cdM.back, 'deadpan', 'cdBehind'], [cdM.watch, 'smirk', 'cdWatch2']];
    reachPose('cdKbHR', b, 'r', fr(cdKbR), 'fist', 'hang'); reachPose('cdKbH', b, 'l', fr(cdKbL), 'fist', 'cdKbHR');
    const k = act(keys, tc), o = { ...b, ...k, look: tc < cdM.reach ? 0.5 : tc < cdM.cold ? -0.4 : tc < cdM.watch ? 0 : 0.75 };
    list = [['shake', cdM.cold + 0.06, { vox: false }]];
    return { o, lean, mug: held ? mp : null, soles, list }; }
  // feet_up (and lean_back's end state carried in): watching, chin on fist -> pushes back, feet up, hands behind his head
  POSE.cdWatch2 = { l: POSE.hang.l, r: POSE.cdChin.r }; reachPose('cdWatch2', b, 'l', fr([cdKbL[0] - 10, cdKbL[1]]), 'fist', 'cdWatch2'); POSE.cdWatch2.r = POSE.cdChin.r;
  soles = tc < cdF.up ? -1 : clamp((tc - cdF.up) / (cdF.land1 - cdF.up));
  const keys = [[0, 'smirk', 'cdWatch2'], [cdF.push, 'grin', 'hang'], [cdF.hands, 'proud', 'cdBehind']];
  const k = act(keys, tc), o = { ...b, ...k, look: tc < cdF.push ? 0.75 : 0 };
  return { o, lean, mug: null, soles, list }; }
const cdPpl = () => [[CD_B.x, CD_B.y, CD_B.H, 'cdP']];

// his chair's back (behind him, leaning with him)
function cdChair(c) { const x = CD_B.x - 14, col = nightCol(PB.legs, 0.3);
  mshape(c, q => rrect(q, x - 112, 590, 224, 250, 34), col, { seed: 3840, dx: 3, dy: 2 });
  mshape(c, q => { q.moveTo(x - 86, 612); q.lineTo(x + 86, 612); }, null, { seed: 3841, lw: 2.2, ink: hexMix(PB.ink, '#FFFFFF', 0.35) }); }
// the soles of his shoes on the desk (feet_up): u 0..1 swinging up from behind the desk top, 1 = resting; wig = the toes rock
function cdSoles(c, t, u) { if (u < 0 || !castOn('cdP')) return; const tc = twos(t), P = CAST.cdP, bob = u >= 1 ? Math.exp(-9 * (tc - cdF.land1)) * Math.sin((tc - cdF.land1) * 30) * 6 : 0;
  c.save(); c.beginPath(); c.rect(0, 0, W, CD_DK.top + 2); c.clip();
  [[672, cdF.land1, -0.2], [858, cdF.land2, 0.2]].forEach(([sx, tl, rot], i) => { const ui = clamp((tc - cdF.up) / (tl - cdF.up)), lift = (1 - E(ui)) * 190, rk = tc > cdF.wig ? 0.06 * Math.sin((tc - cdF.wig) * 7 + i * 2) : 0;
    const yb = CD_DK.top + 2 + lift + (i ? 0 : bob), k = i ? 1 : -1;
    mshape(c, q => capsule(q, sx - k * 10, yb - 90, sx + k * 26, yb - 120, 32, 38), P.legs, { seed: 3850 + i, dx: 2, dy: 1 });                                   // the trouser leg, back up to his knee
    c.save(); c.translate(sx, yb); c.rotate(rot + rk); c.scale(0.76, 0.76);
    mshape(c, q => { q.moveTo(-40, -8); q.quadraticCurveTo(-50, -100, -30, -142); q.quadraticCurveTo(0, -168, 30, -142); q.quadraticCurveTo(50, -100, 40, -8); q.quadraticCurveTo(0, 6, -40, -8); q.closePath(); }, '#3A2E2A', { seed: 3852 + i, dx: 2, dy: 1 });   // the shoe, sole toward us
    mshape(c, q => { q.moveTo(-30, -62); q.quadraticCurveTo(-38, -110, -22, -134); q.quadraticCurveTo(0, -150, 22, -134); q.quadraticCurveTo(38, -110, 30, -62); q.closePath(); }, '#B49A7C', { seed: 3854 + i, dx: 1, dy: 1, lw: 2.4 });   // the sole
    mshape(c, q => rrect(q, -28, -52, 56, 40, 10), '#B49A7C', { seed: 3856 + i, dx: 1, dy: 1, lw: 2.4 });                                                          // the heel
    hair(c, q => { for (let j = 0; j < 4; j++) { q.moveTo(-20, -76 - j * 14); q.lineTo(20, -76 - j * 14); } }, 3858 + i, { lw: 1.8, ink: '#6E5A46' });                 // treads
    c.restore(); });
  c.restore(); }
// the mug: (x, y) = its bottom centre; o.rot tips it, o.s grows it (falling toward us); a little snowflake over it when the coffee turns out cold
function cdMugDraw(c, x, y, o = {}) { at(c, x, y, o.s || 1, q => { if (o.rot) q.rotate(o.rot); PROPS.mug(q, 0, 0, { seed: 3860, col: '#FFFFFF' }); mshape(q, p => p.rect(-12, -40, 24, 7), '#6B4A2E', { seed: 3862, dx: 1, dy: 0, lw: 1.6 }); }); }
function cdFlake(c, t, t0, x, y) { const q = pop(clamp((t - t0) / 0.25)) * (1 - E(clamp((t - t0 - 0.9) / 0.25))); if (q <= 0.02) return; c.save(); c.translate(x, y); c.scale(q, q); c.rotate((t - t0) * 0.8);
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; strokePart(c, [[-Math.cos(a) * 22, -Math.sin(a) * 22], [Math.cos(a) * 22, Math.sin(a) * 22]], 1, '#9BC7F0', 6); } c.restore(); }
// the gag: the cat stares at the mug, paws it twice, knocks it off the front of the desk just after "type."; it lands, the cat looks at us
const cdG = { rattle: cdF.land1 + 0.02, stare: cdF.land2 + 0.3, paw1: cdLot[2] - 0.1, paw2: cdNot[2] + 0.02, push: cdTypeE[2] - 0.06 };
cdG.land = cdG.push + 0.3; cdG.look = cdG.land + 0.06;
function cdMugState(tc) { if (tc < V0('feet_up') - 1) return { x: CD_MUG[0], y: CD_MUG[1], rot: 0, s: 1 };
  const rat = tc > cdG.rattle && tc < cdG.rattle + 0.4 ? 0.06 * Math.sin((tc - cdG.rattle) * 40) * (1 - (tc - cdG.rattle) / 0.4) : 0;
  const x = CD_MUG[0] + (tc > cdG.paw1 ? 6 * E(clamp((tc - cdG.paw1) / 0.1)) : 0) + (tc > cdG.paw2 ? 8 * E(clamp((tc - cdG.paw2) / 0.1)) : 0);
  if (tc < cdG.push) return { x, y: CD_MUG[1], rot: rat + (tc > cdG.paw2 && tc < cdG.paw2 + 0.3 ? 0.08 * Math.sin((tc - cdG.paw2) * 30) * (1 - (tc - cdG.paw2) / 0.3) : 0), s: 1 };
  const u = clamp((tc - cdG.push) / (cdG.land - cdG.push));                     // tips toward us and drops in front of the desk to the floor
  if (tc < cdG.land) return { x: x + 10 * u, y: lerp(CD_MUG[1], 930, u * u), rot: 1.4 * u, s: 1 + 0.15 * u };
  return { x: x + 10, y: 930, rot: 1.57, s: 1.15 }; }
function cdCat(c, t) { const tc = twos(t), pn = (tc > cdG.paw1 && tc < cdG.paw1 + 0.22 ? Math.sin((tc - cdG.paw1) / 0.22 * Math.PI) * 0.5 : 0) + (tc > cdG.paw2 && tc < cdG.paw2 + 0.22 ? Math.sin((tc - cdG.paw2) / 0.22 * Math.PI) * 0.5 : 0) + (tc > cdG.push - 0.08 && tc < cdG.push + 0.2 ? Math.sin(clamp((tc - cdG.push + 0.08) / 0.28) * Math.PI) * 0.7 : 0);
  const look = tc >= cdG.look ? -1 : 1, wide = (tc > cdM.set && tc < cdM.set + 1.2) || (tc > cdG.stare && tc < cdG.look);
  cat(c, tc, CD_CAT[0], CD_CAT[1], { f: look, s: 0.78, col: '#E8A15A', pounce: pn, wide }); }

// ---------- the room ----------
function cdRoom(c, t, o = {}) { const tc = twos(t), P = cdPose(t), a = P.lean, so = perform({ ...P.o }, P.list, tc);
  PLACES.office.back(c, t, CD_O);
  // sticky notes on the whiteboard (a home office), the laptop's glow on the wall behind it
  [[876, 236, PB.marigold, 0.08], [930, 262, PB.mint, -0.06], [882, 300, PB.coral, 0.04]].forEach(([x, y, col, r], i) => { c.save(); c.translate(x, y); c.rotate(r); mshape(c, q => q.rect(-22, -22, 44, 44), col, { seed: 3870 + i, dx: 2, dy: 1, lw: 2.2 }); c.restore(); });
  c.save(); c.globalAlpha = 0.18; c.fillStyle = '#BFF0F2'; c.beginPath(); c.ellipse(CD_LAP.x, CD_SCR.y0 + 80, 330, 210, 0, 0, 7); c.fill(); c.restore();
  // him: chair + body (clipped at the desk top), leaning about his hips
  c.save(); c.beginPath(); c.rect(0, 0, W, CD_DK.top + 3); c.clip();
  c.save(); c.translate(CD_PIV[0], CD_PIV[1]); c.rotate(a); c.translate(-CD_PIV[0], -CD_PIV[1]); cdChair(c); cdPaint(c, 'cdP', so, tc, 'all', ['l', 'r']); c.restore(); c.restore();
  // the desk and what is on it
  PROPS.desk(c, (CD_DK.x0 + CD_DK.x1) / 2, CD_DK.bot, { w: CD_DK.x1 - CD_DK.x0, h: CD_DK.bot - CD_DK.top, col: nightCol(PT.wood, 0.45), seed: 3880 });
  mshape(c, q => { q.moveTo(CD_DK.x0 + 520, CD_DK.top + 60); q.lineTo(CD_DK.x1 - 40, CD_DK.top + 60); }, null, { seed: 3882, lw: 2.2 });   // a drawer line
  PROPS.laptop(c, CD_LAP.x, CD_DK.top, { w: CD_LAP.w, seed: 3884, draw: (q, x, y, w, h) => cdTerm(q, t, x, y, w, h) });
  mshape(c, q => rrect(q, CD_KB.x0, CD_KB.y - 16, CD_KB.x1 - CD_KB.x0, 16, 4), '#5B5E68', { seed: 3886, dx: 1, dy: 1, lw: 2.4 });
  hair(c, q => { for (let i = 1; i < 9; i++) { q.moveTo(CD_KB.x0 + i * 18, CD_KB.y - 13); q.lineTo(CD_KB.x0 + i * 18, CD_KB.y - 4); } }, 3887, { lw: 1.6, ink: '#A9ADB8' });
  const m = cdMugState(tc); if (!P.mug) { if (tc < cdG.push) cdMugDraw(c, m.x, m.y, { rot: m.rot }); }
  cdCat(c, t);
  // his arms (in front of the keyboard), the mug in his hand between his body and his fingers
  c.save(); c.beginPath(); c.rect(0, 0, W, CD_DK.top + 3); c.clip();
  c.save(); c.translate(CD_PIV[0], CD_PIV[1]); c.rotate(a); c.translate(-CD_PIV[0], -CD_PIV[1]);
  if (P.mug && castOn('cdP')) { const hp = cdUnlean(P.mug, a); cdMugDraw(c, hp[0] - 6, hp[1] + 30, { rot: tc > cdM.lift + 0.2 && tc < cdM.down ? -0.5 : 0 }); }
  cdPaint(c, 'cdP', so, tc, 'arms', ['l', 'r']); c.restore(); c.restore();
  cdSoles(c, t, P.soles);
  if (P.mug && castOn('cdP')) cdFlake(c, tc, cdM.cold, cdMouth[0] - 70, cdMouth[1] - 90);
  if (tc >= cdG.land) { const sp = E(clamp((tc - cdG.land) / 0.2)); mshape(c, q => q.ellipse(m.x - 30, 932, 70 * sp, 10 * sp, 0, 0, 7), '#6B4A2E', { seed: 3864, dx: 1, dy: 0, lw: 2 }); }
  if (tc >= cdG.push && tc < V1('feet_up') + 1) cdMugDraw(c, m.x, m.y, { rot: m.rot, s: m.s });   // falling in front of the desk
  PLACES.office.front(c, t, CD_O); }

// ---------- the inserts (on his room's night wall, page scale) ----------
// code_types: the laptop's screen big
function cdBigLaptop(c, t) { cdWallAll(c, 3890); mshape(c, q => q.rect(-90, 1000, 2100, 200), nightCol(PT.wood, 0.45), { seed: 3891 });
  PROPS.laptop(c, 960, 1000, { w: 1120, seed: 3892, draw: (q, x, y, w, h) => cdTerm(q, t, x, y, w, h) }); }
// calendar_25: a wall calendar; DECEMBER 2024 flips over to JANUARY 2025; the 1st circled on "sales pace"; an arrow runs off right on "goes"
const CD_CAL = { x0: 520, x1: 1180, y0: 210, y1: 960, nx: 850, ny: 150 }, cdK = { flip: V0('calendar_25') + 0.1, ring: cdSales + 0.04, arrow: cdGoes[1] };
function cdCalPage(c, x0, y0, w, h, month, start, days, o = {}) { const sd = o.seed || 3900, words = R_().words;
  mshape(c, q => q.rect(x0, y0, w, h), '#FFFFFF', { seed: sd, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.rect(x0, y0, w, h * 0.2), o.band || PB.coral, { seed: sd + 1, dx: 2, dy: 1, lw: 2.6 });
  if (words) mtext(c, month, x0 + w / 2, y0 + h * 0.135, h * 0.085, '#FFFFFF', { seed: sd + 2 });
  hair(c, q => { for (let i = 1; i < 7; i++) { q.moveTo(x0 + i * w / 7, y0 + h * 0.26); q.lineTo(x0 + i * w / 7, y0 + h * 0.97); } for (let j = 0; j < 6; j++) { q.moveTo(x0 + 8, y0 + h * (0.26 + j * 0.142)); q.lineTo(x0 + w - 8, y0 + h * (0.26 + j * 0.142)); } }, sd + 3, { lw: 1.8 });
  if (words && days) for (let d = 1; d <= days; d++) { const k = start + d - 1, cx = x0 + (k % 7 + 0.5) * w / 7, cy = y0 + h * (0.26 + Math.floor(k / 7) * 0.142) + h * 0.05; if (cy > y0 + h * 0.96) continue;
    mtext(c, String(d), cx, cy, h * 0.04, '#6E6A72', { seed: sd + 10 + (d % 7), lw: 1 }); } }
function cdCal(c, t) { cdWallAll(c, 3895); const tc = twos(t), C = CD_CAL, w = C.x1 - C.x0, h = C.y1 - C.y0, d = tc - cdK.flip;
  mshape(c, q => { q.moveTo(C.x0 + 90, C.y0 + 4); q.lineTo(C.nx, C.ny); q.lineTo(C.x1 - 90, C.y0 + 4); }, null, { seed: 3896, lw: 3 });
  const sw = d > 0 ? 0.035 * Math.sin(d * 9) * Math.exp(-3 * d) : 0; c.save(); c.translate(C.nx, C.ny); c.rotate(sw); c.translate(-C.nx, -C.ny);
  mshape(c, q => q.rect(C.x0 + 6, C.y0 + 8, w, h), '#E9E2D3', { seed: 3897, dx: 1, dy: 1, lw: 2 });
  cdCalPage(c, C.x0, C.y0, w, h, 'JANUARY 2025', 3, 31, { seed: 3900 });        // 1 January 2025 was a Wednesday
  // the 1st, circled; then an arrow running off to the right (the year's pace starts here)
  const k = 3, cx = C.x0 + (k + 0.5) * w / 7, cy = C.y0 + h * 0.31;
  circleOn(c, tc, cdK.ring, cx, cy - 8, 42, 36, { seed: 3910, lw: 6 });
  drawOn(c, tc, cdK.arrow, densify([[cx + 50, cy - 8], [C.x1 + 200, cy - 30], [C.x1 + 420, cy - 20]], 10), { dur: 0.35, col: PB.coral, lw: 9 });
  if (tc > cdK.arrow + 0.35) strokePart(c, [[C.x1 + 384, cy - 48], [C.x1 + 420, cy - 20], [C.x1 + 384, cy + 6]], 1, PB.coral, 9);
  // DECEMBER 2024 flips up over the binding
  if (d < 0.28) { const sy = d < 0 ? 1 : Math.cos(clamp(d / 0.28) * Math.PI / 2); if (sy > 0.03) { c.save(); c.translate(0, C.y0); c.scale(1, sy); c.translate(0, -C.y0); cdCalPage(c, C.x0, C.y0, w, h, 'DECEMBER 2024', 0, 31, { seed: 3920, band: PB.teal }); c.restore(); } }
  mshape(c, q => q.rect(C.x0 - 12, C.y0 - 20, w + 24, 34), '#4A4A57', { seed: 3930, dx: 2, dy: 1 });
  c.restore(); mshape(c, q => q.arc(C.nx, C.ny, 9, 0, 7), '#8A8F99', { seed: 3931, dx: 1, dy: 1, lw: 2.4 }); }

// the PER YEAR dial: a speedometer gauge 0..$6B on a panel; v(t) = the needle's value; o.band (0..1 alpha) shades 0..needle,
// o.slice = { glow 0..1, dim 0..1 } for cc_slice (the 0..$0.5B wedge glows, the rest of the band greys)
const cdA = v => Math.PI + clamp(v / 6, -0.02, 1.02) * Math.PI;
const cdR = { swing1: cdOne[1] + 0.02, climb: cdFive[1] + 0.02, slam: cdAug[2] + 0.37, tag: cdAug[2] + 0.62, page: cdOneM[1] };
function cdNeedle(t) { if (t < cdR.swing1) return 0;
  if (t < cdR.climb) { const d = t - cdR.swing1; return 1 * snapOut(clamp(d / 0.5)) + 0.03 * Math.sin(t * 19) * Math.exp(-2 * d); }
  if (t < cdR.slam) { const u = clamp((t - cdR.climb) / (cdR.slam - 0.08 - cdR.climb)); return lerp(1, 4.75, u * u * (3 - 2 * u)) + 0.07 * Math.sin(t * 37) * u; }   // revving up, quivering
  const d = t - cdR.slam; return 5.35 + 0.35 * Math.exp(-7 * d) * Math.cos(24 * d) + 0.02 * Math.sin(t * 31); }                                            // slams past 5 into the peg
function cdDial(c, t, cx, cy, R, o = {}) { const tc = twos(t), words = R_().words, v = o.v ?? cdNeedle(tc);
  mshape(c, q => rrect(q, cx - R - 70, cy - R - 70, 2 * R + 140, R + 70 + R * 0.42, 40), '#F4EFE4', { seed: 3940, dx: 4, dy: 3, lw: 4 });
  // the band from 0 to the needle (marigold), the wedge 0..0.5 (CLAUDE CODE), the dimmed rest
  const band = (v0, v1, col, al) => { if (v1 <= v0) return; c.save(); c.globalAlpha = al; c.fillStyle = col; c.beginPath(); c.arc(cx, cy, R * 0.98, cdA(v0), cdA(v1)); c.arc(cx, cy, R * 0.74, cdA(v1), cdA(v0), true); c.closePath(); c.fill(); c.restore(); };
  const sl = o.slice;
  if (o.band) band(sl ? 0.5 : 0, Math.min(v, 6), sl ? hexMix(PB.marigold, '#B9B4AA', sl.dim) : PB.marigold, o.band);
  if (sl && sl.glow > 0) { c.save(); c.globalAlpha = 0.35 * sl.glow; c.fillStyle = '#C8F7DE'; c.beginPath(); c.arc(cx, cy, R * 1.08, cdA(-0.12), cdA(0.62)); c.arc(cx, cy, R * 0.64, cdA(0.62), cdA(-0.12), true); c.closePath(); c.fill(); c.restore();
    band(0, 0.5, '#41B36E', 0.4 + 0.6 * sl.glow); }
  mshape(c, q => { q.arc(cx, cy, R, Math.PI, 0); }, null, { seed: 3941, lw: 6 }); mshape(c, q => { q.arc(cx, cy, R * 0.74, Math.PI, 0); }, null, { seed: 3942, lw: 3 });
  for (let k = 0; k <= 12; k++) { const a = cdA(k / 2), r0 = k % 2 ? R * 0.9 : R * 0.84; mshape(c, q => { q.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); q.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); }, null, { seed: 3943 + k, lw: k % 2 ? 2.4 : 4.4 }); }
  if (words) for (let k = 0; k <= 6; k++) { const a = cdA(k), r1 = R * 0.62; mtext(c, k ? '$' + k + 'B' : '0', cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 + R * 0.04, R * 0.1, k === 5 && v > 4.9 ? PB.coral : null, { seed: 3960 + k }); }
  if (words) mtext(c, 'PER YEAR', cx, cy + R * 0.3, R * 0.12, PB.teal, { seed: 3968 });
  const a = cdA(v), nx = cx + Math.cos(a) * R * 0.9, ny = cy + Math.sin(a) * R * 0.9, px = -Math.sin(a), py = Math.cos(a);
  mshape(c, q => { q.moveTo(cx + px * R * 0.035, cy + py * R * 0.035); q.lineTo(nx, ny); q.lineTo(cx - px * R * 0.035, cy - py * R * 0.035); q.closePath(); }, PB.coral, { seed: 3970, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => q.arc(cx, cy, R * 0.08, 0, 7), '#4A4A57', { seed: 3971, dx: 2, dy: 1 });
  // the peg just past $5B (the needle bangs into it)
  if (o.peg) { const pa = cdA(5.5), pr = R * 0.93; mshape(c, q => q.arc(cx + Math.cos(pa) * pr, cy + Math.sin(pa) * pr, R * 0.03, 0, 7), '#8A8F99', { seed: 3972, dx: 1, dy: 1, lw: 2.4 }); } }
// the AUGUST page (runrate_5 pops it in; stretch stretches it): a small calendar page
function cdAugPage(c, x0, y0, w, h) { cdCalPage(c, x0, y0, w, h, 'AUGUST', 5, 0, { seed: 3980, band: PB.teal }); }

// stretch: a twelve-month strip; the AUGUST page stretches like elastic across it on "spreads", each box lights as it passes; WHOLE YEAR
const CD_ST = { x0: 300, x1: 1620, y0: 650, y1: 790, px0: 300, pw: 160, py0: 380, ph: 220 }, CD_MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const cdS = { grab: cdSpreads + 0.02, reach: cdYearW[1] + 0.05, twang: cdYearW[2] + 0.04 };
const cdStretchX = t => t < cdS.grab ? CD_ST.px0 + CD_ST.pw : t < cdS.reach ? lerp(CD_ST.px0 + CD_ST.pw, CD_ST.x1, E(clamp((t - cdS.grab) / (cdS.reach - cdS.grab)))) : CD_ST.x1 + (t > cdS.twang ? 18 * Math.exp(-5 * (t - cdS.twang)) * Math.sin((t - cdS.twang) * 26) : 0);
const cdBoxLit = (i, t) => { const bx = CD_ST.x0 + (i + 1) * (CD_ST.x1 - CD_ST.x0) / 12; return t >= cdS.grab && cdStretchX(t) >= bx - 4 ? 1 : 0; };
const cdBoxT = i => { for (let t = cdS.grab; t < cdS.reach + 0.5; t += 1 / 60) if (cdBoxLit(i, t)) return t; return null; };
function cdStretch(c, t) { cdWallAll(c, 3990); const tc = twos(t), S = CD_ST, bw = (S.x1 - S.x0) / 12, words = R_().words, xr = cdStretchX(tc);
  for (let i = 0; i < 12; i++) { const bx = S.x0 + i * bw, lit = cdBoxLit(i, tc); mshape(c, q => q.rect(bx, S.y0, bw, S.y1 - S.y0), lit ? '#CFEBDD' : '#FFFFFF', { seed: 4000 + i, dx: 2, dy: 1, lw: 2.6 });
    if (words) mtext(c, CD_MON[i], bx + bw / 2, S.y1 + 46, 34, i === 7 ? PB.teal : null, { seed: 4020 + i }); }
  // the page: its left edge pinned, its right edge pulled; the stretched part thins like a rubber band (top and bottom pinch in)
  const st = clamp((xr - S.px0 - S.pw) / (S.x1 - S.px0 - S.pw)), pinch = 70 * Math.sin(st * Math.PI * 0.5), top = S.py0, bot = S.py0 + S.ph;
  if (st <= 0.001) cdAugPage(c, S.px0, top, S.pw, S.ph);
  else { const mid = (top + bot) / 2, yT = lerp(top, top + pinch, 1), yB = lerp(bot, bot - pinch, 1);
    mshape(c, q => { q.moveTo(S.px0, top); q.lineTo(S.px0 + S.pw, top); q.quadraticCurveTo((S.px0 + S.pw + xr) / 2, yT + 20, xr, top + pinch * 0.4); q.lineTo(xr, bot - pinch * 0.4); q.quadraticCurveTo((S.px0 + S.pw + xr) / 2, yB - 20, S.px0 + S.pw, bot); q.lineTo(S.px0, bot); q.closePath(); }, '#FFFFFF', { seed: 4040, dx: 2, dy: 1, lw: 2.6 });
    mshape(c, q => { q.moveTo(S.px0, top); q.lineTo(S.px0 + S.pw, top); q.quadraticCurveTo((S.px0 + S.pw + xr) / 2, yT + 20, xr, top + pinch * 0.4); q.lineTo(xr, top + pinch * 0.4 + 40); q.quadraticCurveTo((S.px0 + S.pw + xr) / 2, yT + 60, S.px0 + S.pw, top + 44); q.lineTo(S.px0, top + 44); q.closePath(); }, PB.teal, { seed: 4041, dx: 2, dy: 1, lw: 2.6 });
    if (words) mtext(c, 'AUGUST', S.px0 + S.pw / 2, top + 32, 28, '#FFFFFF', { seed: 4042 });
    hair(c, q => { for (let i = 1; i < 6; i++) { const x = S.px0 + S.pw * i / 6; q.moveTo(x, top + 52); q.lineTo(x, bot - 6); } }, 4043, { lw: 1.6 });
    // the elastic: stretch lines along the pulled part
    hair(c, q => { for (let j = 0; j < 3; j++) { const y = mid - 30 + j * 30; q.moveTo(S.px0 + S.pw + 20, y); q.quadraticCurveTo((S.px0 + S.pw + xr) / 2, y + (j - 1) * 6, xr - 16, mid - 20 + j * 20); } }, 4044, { lw: 2 });
    // the pulled edge: a clip (it is what drags the page)
    mshape(c, q => q.rect(xr - 10, top + pinch * 0.4 - 18, 20, 36), '#8A8F99', { seed: 4045, dx: 1, dy: 1, lw: 2.2 }); }
  mshape(c, q => q.rect(S.px0 - 6, top - 14, 22, 30), '#8A8F99', { seed: 4046, dx: 1, dy: 1, lw: 2.2 });          // the pin holding the left edge
  cue(c, tc, cdWhole[1], 'WHOLE YEAR', 1180, 240, { size: 86, seed: 4050 }); }

// ---------- the host: B RIGHT over the wide in programmer -> prompt (one pop-up across the exact-framing cut), A corner RIGHT in feet_up ----------
const cdHIn = cdPlain - V0('programmer');                                     // he springs up on "the plain text window"
POSE.cdClapO = { l: [0.02, 0.06, 'open'], r: [-0.02, 0.06, 'open'] };        // hands apart between claps
const CD_KEEP = [[CD_SCR.x0, CD_SCR.y0, CD_SCR.x0 + CD_SCR.w, CD_SCR.y0 + CD_SCR.h, 'the laptop screen']];
Object.assign(HOSTS, {
  // RIGHT, clear of the laptop: smirk, presenting toward the black window (the TERMINAL tag points at the cursor); stays up across the cut
  programmer: { kind: 'B', x: 1730, H: 900, f: -1, tIn: cdHIn, tOut: V1('programmer') - V0('programmer') + 0.05, aim: CD_CUR,
    keys: [[0, 'smirk', 'hang'], [cdHIn + 0.12, 'smirk', 'AIM']], lookAt: tc => tc < cdWindow[2] + 0.1 ? 0.7 : 0, keep: CD_KEEP },
  // the same pop-up over prompt's wide (already up at the cut); he sinks out on "Tell it what you want"
  prompt: { kind: 'B', x: 1730, H: 900, f: -1, tIn: -1, tOut: cdTell - V0('prompt'), aim: CD_CUR,
    keys: [[0, 'smirk', 'AIM'], [cdCommands[2] + 0.1 - V0('prompt'), 'grin', 'AIM']], lookAt: tc => tc < cdCommands[1] ? 0 : 0.7, keep: CD_KEEP },
  // RIGHT corner beside the desk: laughing, clapping on "Programmers", then presenting the feet up
  feet_up: { kind: 'A', x: 1690, H: 1080, f: -1, y: 1560, aim: [740, 700],
    keys: [[0, 'laughing', 'clap'], [0.16, 'laughing', 'cdClapO'], [0.3, 'laughing', 'clap'], [0.46, 'laughing', 'cdClapO'], [0.6, 'laughing', 'clap'],
      [cdPay[1] - V0('feet_up'), 'grin', 'present'], [cdTypeE[1] - V0('feet_up'), 'smirk', 'present']],
    lookAt: tc => tc < cdProg + 0.9 ? 0 : 0.7, keep: CD_KEEP } });
const cdClaps = [0.3, 0.6].map(x => V0('feet_up') + x + 0.02);

// ---------- the views ----------
Object.assign(VIEWS, {
  // medium on the tired programmer, pulling back to the wide (the host pops up over it on "the plain text window")
  programmer: { mv: { a: [1.75, 880, 600], b: [1.0, 960, 540] }, host: true, ppl: cdPpl,
    draw: (c, t) => { cdRoom(c, t); cdArrowTag(c, t, cdPlain + 0.1, [628, 336], [CD_CUR[0] - 6, CD_CUR[1] - 4], 'TERMINAL', { size: 44, seed: 3990, until: cdTell + 0.3 }); } },
  // the same wide at the cut (exact framing), pushing in on the laptop as he gets ready and types his line
  prompt: { mv: { a: [1.0, 960, 540], b: [1.5, 1040, 620] }, host: true, ppl: cdPpl,
    draw: (c, t) => { cdRoom(c, t); cdArrowTag(c, t, cdPlain + 0.1, [628, 336], [CD_CUR[0] - 6, CD_CUR[1] - 4], 'TERMINAL', { size: 44, seed: 3990, until: cdTell + 0.3 }); } },
  // close on the screen (page scale), hand-held: the code writes itself
  code_types: { mv: MOVE.hand([2.8, 960, 540], { hand: 1.2 }), draw: (c, t) => cdIns(c, 2.8, q => cdBigLaptop(q, t)) },
  // medium on him, level and rising a little: MAY 2025 on "May", the cold coffee
  lean_back: { mv: LEVEL.low([1.85, 800, 640]), ppl: cdPpl,
    draw: (c, t) => { cdRoom(c, t); swipeLabel(c, t, Math.max(cdMay[1], V0('lean_back')) + 0.02, 360, 590, 'MAY 2025', { size: 40, seed: 3992 }); } },
  calendar_25: { mv: MOVE.push([2.0, 960, 540]), draw: (c, t) => cdIns(c, 2.0, q => cdCal(q, t)) },
  runrate_1: { mv: MOVE.push([2.2, 960, 540]), draw: (c, t) => cdIns(c, 2.2, q => { cdWallAll(q, 4060); cdDial(q, t, 860, 720, 330, { band: 0.55 }); approxCue(q, t, cdBil1[1], '$1B', 1480, 470, { size: 100, seed: 4062 }); }) },
  // closer on the dial (a clear size change), the frame jolts when the needle slams into the peg
  runrate_5: { mv: { a: [2.6, 960, 540], b: [2.66, 960, 546], hits: [[cdR.slam, 8]] }, draw: (c, t) => cdIns(c, 2.6, q => { cdWallAll(q, 4064);
      cdDial(q, t, 800, 820, 460, { band: 0.55, peg: true }); cdWrite2(q, t, Math.max(V0('runrate_5') + 0.06, cdOver5 + 0.1), '$1B', '$5B A YEAR', 800, 190, 66, { seed: 4066 });
      swipeLabel(q, t, cdR.tag, 1400, 930, "ANTHROPIC'S FIGURES", { size: 38, seed: 4068 });
      popIn(q, twos(t), cdR.page, 1560, 560, cc => { cc.rotate(0.05); cdAugPage(cc, -110, -150, 220, 300); }); }) },
  stretch: { mv: MOVE.pan([2.0, 960, 540], { d: 80 }), draw: (c, t) => cdIns(c, 2.0, q => cdStretch(q, t)) },
  // close on the dial's start: the CLAUDE CODE slice
  cc_slice: { mv: MOVE.push([2.4, 960, 540]), draw: (c, t) => cdIns(c, 2.4, q => { const tc = twos(t); cdWallAll(q, 4070);
      const glow = E(clamp((tc - cdCCa) / 0.3)) * (tc > cdBilH[2] + 0.1 ? 0.85 + 0.15 * Math.sin((tc - cdBilH[2]) * 9) : 1), dim = E(clamp((tc - cdAlone[1]) / 0.3));
      cdDial(q, t, 1380, 1060, 760, { band: 0.55, peg: true, v: 5.35 + 0.02 * Math.sin(tc * 31), slice: { glow, dim } });
      cdArrowTag(q, t, cdCCa + 0.04, [110, 330], [700, 955], 'CLAUDE CODE', { size: 50, seed: 4072 });
      cue(q, t, cdHalf[1], '$0.5B+', 290, 640, { size: 110, seed: 4074 });
      if (tc > cdBilH[2] + 0.1 && tc < cdBilH[2] + 0.8) { const d = tc - cdBilH[2] - 0.1; [[760, 780], [640, 960], [880, 930]].forEach(([x, y], i) => { const s = pop(clamp((d - i * 0.08) / 0.2)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) { q.save(); q.translate(x, y); q.scale(s, s); mshape(q, p => { for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + k * Math.PI / 4, rr = k % 2 ? 9 : 26; p[k ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr); } p.closePath(); }, PB.marigold, { seed: 4076 + i, dx: 1, dy: 1, lw: 2.4 }); q.restore(); } }); } }) },
  // the wide, hand-held: feet up, the host in the RIGHT corner
  feet_up: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.2 }), host: true, ppl: cdPpl, draw: (c, t) => cdRoom(c, t) } });

// ---------- sounds ----------
// The night desk's ONE bed (CONTINUITY: office-ambience low-passed at 600 Hz, a quiet hum), across every cut of the block.
BEDS.push(['office-ambience', V0('programmer'), V1('feet_up'), bedGain('office-ambience', -32), { lp: 600 }]);
// Big beat: the PER YEAR needle slamming into the peg past $5B at cdR.slam (~83.47 s, in the pause after "August."), anchor 'gear-metal-lock'
// + 'drum-impact-subtle' (dry low body) + 'metal-tap-pin' (the bite), with the camera jolt; the rev's swell leads into it.
EVENT_BLOCKS.push((add, ev, S) => { const gB = cdGB;
  // programmer: tired pecks, he nods off (swoosh), jerks awake, the black window pops, CLAUDE CODE types on, eyebrows up, "hmm" (gap), Enter,
  // the window fills the screen, the host pops up, TERMINAL draws on
  add(cdV0 + 0.2, 'key-single', cdLv('key-single', -32)); add(cdV0 + 0.68, 'key-single', cdLv('key-single', -33)); add(cdT.nod + 0.05, 'sweep-small', -30);
  add(cdT.jerk, 'quick-swoosh-accent', -24); add(cdT.jerk + 0.02, 'gasp-breath', voxGain('gasp-breath', -30));
  add(cdT.open, 'message-pop', cdLv('message-pop', -27)); add(cdT.open + 0.12, 'keyboard-typing', cdLv('keyboard-typing', -33)); add(cdT.open + 0.1, 'sweep-small', -30);
  add(cdT.lean, 'sweep-small', -30); add(cdT.lean + 0.08, 'vox-hmm', voxGain('vox-hmm'));
  add(cdT.click, 'key-single', cdLv('key-single', -27)); add(cdT.full, 'whoosh-air', -26);
  add(cdPlain, 'whoosh-air', -12); add(cdPlain + 0.1, S.write, -18); add(cdPlain + 0.22, S.badge, -14);
  // prompt: shoulder roll, hands hover, fingers wiggle (gap), the host sinks, his line (typing burst), the Enter flourish, Enter
  add(cdT.roll, 'sweep-small', -28); add(cdT.hover, 'quick-swoosh-accent', -28); add(cdT.wig, 'quick-swoosh-accent', -30);
  add(cdTell, 'whoosh-air', -20); add(cdT.type0, 'keyboard-typing', cdLv('keyboard-typing', -29)); add(cdT.flour, 'quick-swoosh-accent', -26); add(cdT.enter, 'key-single', cdLv('key-single', -24));
  // code_types: the lines typing themselves (soft ticks), the tick on the title bar in the pause after "program."
  for (let k = cdT.code0; k < V1('lean_back'); k += 0.55) add(k, 'typewriter-old', cdLv('typewriter-old', k < V1('code_types') ? -30 : -36));
  add(cdT.done, 'correct-ding', cdLv('correct-ding', -27));
  // lean_back: MAY 2025, the chair creaks back, hands behind his head, the reach, the grab, the sip, "ugh" (gap after "everyone."), the mug down, he turns to the screen
  add(Math.max(cdMay[1] + 0.02, V0('lean_back') + 0.02), S.badge, -14); add(V0('lean_back') + 0.1, 'creak-door-wind', cdLv('creak-door-wind', -31)); add(V0('lean_back') + 0.14, 'sweep-small', -28);
  add(cdM.reach, 'sweep-small', -30); add(cdM.grab, PROP_SND.grab, -26); add(cdM.lift, 'sweep-small', -30);
  add(cdM.cold, 'vox-ugh', voxGain('vox-ugh')); add(cdM.cold + 0.04, S.badge, -24);
  add(cdM.down, 'sweep-small', -30); add(cdM.set, 'wood-hard-hit', cdLv('wood-hard-hit', -31)); add(cdM.watch, 'quick-swoosh-accent', -28);
  // calendar_25: the page flips, the 1st circled, the arrow
  add(cdK.flip, 'paper-flick', -18); add(cdK.ring, S.write, -16); add(cdK.arrow, S.write, -20);
  // runrate_1: the needle swings to $1B (dial + tap), ~$1B
  add(cdR.swing1, 'dial-knob-spin', cdLv('dial-knob-spin', -24)); add(cdR.swing1 + 0.42, 'metal-tap-pin', cdLv('metal-tap-pin', -30));
  ev.push(...cueEvents([{ t: cdBil1[1], kind: 'slap' }]));
  // runrate_5: $1B -> $5B A YEAR writes on, the needle revs up (dial, rattle), THE SLAM (designed), ANTHROPIC'S FIGURES, the AUGUST page
  add(Math.max(V0('runrate_5') + 0.06, cdOver5 + 0.1), S.write, -14); add(cdR.climb, 'dial-knob-spin', cdLv('dial-knob-spin', -22)); add(cdR.climb + 0.7, 'rattle-shaker', cdLv('rattle-shaker', -32));
  add(cdR.slam - 0.06, 'quick-swoosh-accent', -20); add(cdR.slam, 'gear-metal-lock', cdLv('gear-metal-lock', -26)); add(cdR.slam + 0.005, 'drum-impact-subtle', -11); add(cdR.slam + 0.01, 'metal-tap-pin', cdLv('metal-tap-pin', -29));
  add(cdR.tag, S.badge, -16); add(cdR.page, S.pop, -14);
  // stretch: the page is grabbed and stretches (boing), the month boxes light, WHOLE YEAR, the twang (gap after "year.")
  add(cdS.grab, 'boing', cdLv('boing', -30)); add(cdS.grab + 0.02, 'sweep-small', -24);
  for (let i = 8; i < 12; i += 1) { const bt = cdBoxT(i); if (bt != null && i % 2 === 1) add(bt, S.badge, -26); }
  ev.push(...cueEvents([{ t: cdWhole[1], kind: 'slap' }])); add(cdS.twang, 'boing', cdLv('boing', -27));
  // cc_slice: CLAUDE CODE points at the slice as it glows, the rest greys on "alone", $0.5B+, the sparkle in the pause
  add(cdCCa, 'sparkle-magic', cdLv('sparkle-magic', -32)); add(cdCCa + 0.04, S.write, -18); add(cdCCa + 0.16, S.badge, -14);
  add(cdAlone[1], 'light-switch', cdLv('light-switch', -30)); ev.push(...cueEvents([{ t: cdHalf[1], kind: 'slap' }]));
  add(cdBilH[2] + 0.1, 'sparkle-arcade', cdLv('sparkle-arcade', -30));
  // feet_up: the host's claps, he pushes back (creak), the feet swing up and land (thunk, thunk), hands behind his head, the toes rock
  cdClaps.forEach(x => add(x, 'pop-hard', cdLv('pop-hard', -32))); add(cdF.push, 'creak-door-wind', cdLv('creak-door-wind', -31)); add(cdF.up, 'quick-swoosh-accent', -24);
  add(cdF.land1, 'wood-hard-hit', cdLv('wood-hard-hit', -25)); add(cdF.land2, 'wood-hard-hit', cdLv('wood-hard-hit', -27)); add(cdF.hands, 'sweep-small', -28);
  add(cdPay[1] - 0.02, 'sweep-small', -30); add(cdF.wig + 0.2, 'quick-swoosh-accent', -32);
  // the gag, ~8 dB under: the mug rattles at the thunk, the cat's paw taps, the push, the mug hits the floor, the cat's meow (after "type.")
  add(cdG.rattle, 'metal-tap-pin', cdLv('metal-tap-pin', -32 + gB)); add(cdG.paw1 + 0.08, 'metal-tap-pin', cdLv('metal-tap-pin', -31 + gB)); add(cdG.paw2 + 0.08, 'coin-slide', cdLv('coin-slide', -31 + gB));
  add(cdG.push, 'quick-swoosh-accent', -28 + gB); add(cdG.land, 'wood-hard-hit', cdLv('wood-hard-hit', -26 + gB)); add(cdG.look + 0.12, 'cat-meow-cartoon', voxGain('cat-meow-cartoon', -24 + gB));
});

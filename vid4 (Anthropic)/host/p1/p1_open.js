// Part 1 block: OPEN (page_wide .. lab_peek): the host's own page (cold open + title) and the page corner that lifts on the lab.
// Edit ONLY this file for these views. Shared things (cast, T/VW/V0/V1, cheque, clueBox, VIEWS/HOSTS, events assembler) are in p1.js.
function lever(c, x, y, ang, o = {}) { const L = o.L || 330, tx = x + Math.sin(ang) * L, ty = y - Math.cos(ang) * L;
  mshape(c, q => q.rect(x - 95, y - 6, 190, 46), PB.legs, { seed: 1001 });
  mshape(c, q => q.ellipse(x, y, 34, 18, 0, 0, 7), '#8A8A92', { seed: 1002, dx: 2, dy: 1 });
  mshape(c, q => capsule(q, x, y, tx, ty, 13, 11), '#C9CED6', { seed: 1003, dx: 3, dy: 2 });
  mshape(c, q => q.arc(tx, ty, 34, 0, 7), PB.coral, { seed: 1004, dx: 3, dy: 2 }); return [tx, ty]; }
function chatWin(c, x, y, w, h, o = {}) { mshape(c, q => q.rect(x, y, w, h), '#FFFFFF', { seed: 1010 }); mshape(c, q => q.rect(x, y, w, 46), PB.lavender, { seed: 1011, dx: 2, dy: 1 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.arc(x + 24 + i * 26, y + 23, 7, 0, 7), '#FFFFFF', { seed: 1012 + i, dx: 0, dy: 0, lw: 2 });
  const rows = [[x + 24, y + 80, w * 0.55, PB.mint], [x + w - 24 - w * 0.45, y + 128, w * 0.45, PB.sky || '#D9EEF3'], [x + 24, y + 176, w * 0.38, PB.mint]];
  rows.forEach(([bx, by, bw, col], i) => { if (by + 34 < y + h) mshape(c, q => rrect(q, bx, by, bw, 34, 14), col, { seed: 1016 + i, dx: 2, dy: 1, lw: 2.6 }); }); }
function padlock(c, x, y, s, shut) { const up = (1 - shut) * 26 * s;
  mshape(c, q => { q.moveTo(x - 22 * s, y - 10 * s); q.lineTo(x - 22 * s, y - 34 * s - up); q.arc(x, y - 34 * s - up, 22 * s, Math.PI, 0); q.lineTo(x + 22 * s, y - 10 * s - up * 0.4); }, null, { seed: 1020, lw: 9 * s });
  mshape(c, q => rrect(q, x - 36 * s, y - 14 * s, 72 * s, 58 * s, 8 * s), PB.marigold, { seed: 1021, dx: 3, dy: 2 });
  mshape(c, q => { q.arc(x, y + 8 * s, 7 * s, 0, 7); q.moveTo(x, y + 12 * s); q.lineTo(x, y + 28 * s); }, null, { seed: 1022, lw: 4 * s }); }
function startLine(c, x, y, p) { if (p <= 0) return; c.save(); c.globalAlpha = Math.min(1, p * 2);
  mshape(c, q => { q.moveTo(x - 90, y); q.lineTo(x + 90, y); }, null, { seed: 1030, lw: 6 });
  mshape(c, q => { q.moveTo(x - 40, y); q.lineTo(x - 40, y - 230); }, null, { seed: 1031, lw: 6 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) mshape(c, q => q.rect(x - 38 + j * 26, y - 230 + i * 24, 26, 24), PB.ink, { seed: 1032 + i * 4 + j, dx: 0, dy: 0, lw: 1 });
  mshape(c, q => q.rect(x - 38, y - 230, 104, 72), null, { seed: 1045, lw: 3 }); mtext(c, 'START', x + 6, y - 22, 36, null, { seed: 1046 }); c.restore(); }
function calendar(c, x, y, year, flip) { mshape(c, q => q.rect(x, y, 150, 130), '#FFFFFF', { seed: 1050 }); mshape(c, q => q.rect(x, y, 150, 34), PB.coral, { seed: 1051, dx: 2, dy: 1 });
  for (let i = 0; i < 4; i++) mshape(c, q => q.arc(x + 30 + i * 30, y + 2, 6, 0, 7), '#8A8A92', { seed: 1052 + i, dx: 0, dy: 0, lw: 2 });
  mtext(c, year, x + 75, y + 104, 50, null, { seed: 1056 }); if (year === '2022') mtext(c, 'SUMMER', x + 75, y + 28, 24, '#FFFFFF', { seed: 1058 });
  if (flip > 0 && flip < 1) {
    const hgt = 96 * Math.cos(flip * Math.PI); mshape(c, q => q.rect(x, y + 34 - (hgt < 0 ? -hgt : 0), 150, Math.abs(hgt)), '#F4EEDD', { seed: 1057, dx: 1, dy: 1, lw: 2.6 }); } }
function bell(c, x, y, ring) { c.save(); c.translate(x, y - 70); c.rotate(ring); c.translate(0, 70);
  mshape(c, q => { q.moveTo(-74, 40); q.quadraticCurveTo(-70, -60, 0, -70); q.quadraticCurveTo(70, -60, 74, 40); q.lineTo(88, 56); q.lineTo(-88, 56); q.closePath(); }, PB.marigold, { seed: 1060 });
  mshape(c, q => q.arc(0, 66, 16, 0, 7), PB.legs, { seed: 1061, dx: 1, dy: 1 }); mshape(c, q => { q.moveTo(0, -70); q.lineTo(0, -96); }, null, { seed: 1062, lw: 8 }); c.restore(); }
function wobLines(c, x, y, p, seed) { if (p <= 0 || p >= 1) return; const r = rng(seed); c.save(); c.globalAlpha = 1 - p; c.strokeStyle = PB.ink; c.lineWidth = 5; c.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = (i - 1) * 0.45, R = 100 + p * 50 + i * 4; c.beginPath(); c.arc(x, y, R, (s > 0 ? 0 : Math.PI) + a - 0.18 + r() * 0.04, (s > 0 ? 0 : Math.PI) + a + 0.18); c.stroke(); } c.restore(); }
function arrowQ(c, t, t0, P0, P1, ctrl, dur = 0.45) { const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([(1 - u) ** 2 * P0[0] + 2 * u * (1 - u) * ctrl[0] + u * u * P1[0], (1 - u) ** 2 * P0[1] + 2 * u * (1 - u) * ctrl[1] + u * u * P1[1]]); }
  const p = drawOn(c, t, t0, P, { dur, lw: 7, col: PB.coral }); if (p >= 1) { const ha = Math.atan2(P[40][1] - P[37][1], P[40][0] - P[37][0]), [ex, ey] = P[40];
    strokePart(c, [[ex - Math.cos(ha - 0.5) * 34, ey - Math.sin(ha - 0.5) * 34], [ex, ey], [ex - Math.cos(ha + 0.5) * 34, ey - Math.sin(ha + 0.5) * 34]], 1, PB.coral, 7); } return p; }
// a key (tip at x, y, blade along +x after rot); turn 1 -> 0 squashes the bow edge-on (a quarter turn in the lock)
function opKey(c, x, y, rot, turn = 1) { c.save(); c.translate(x, y); c.rotate(rot);
  mshape(c, q => { q.rect(0, -6, 62, 12); q.moveTo(10, 6); q.lineTo(10, 18); q.lineTo(22, 18); q.lineTo(22, 6); q.moveTo(30, 6); q.lineTo(30, 14); q.lineTo(40, 14); q.lineTo(40, 6); }, '#C9CED6', { seed: 1330, dx: 2, dy: 1, lw: 3 });
  c.save(); c.translate(84, 0); c.scale(1, Math.max(0.18, turn)); mshape(c, q => { q.arc(0, 0, 24, 0, 7); q.moveTo(9, 0); q.arc(0, 0, 9, 0, 7, true); }, PB.marigold, { seed: 1331, dx: 2, dy: 1, lw: 3 }); c.restore(); c.restore(); }
// the small AI company: a little office block that pops in on "small", then shoots up on "that same company" (g 0 -> 1, overshoot)
const OP_BLD = { x: 1092, y: 812, w: 64, h0: 100, h1: 260 };   // x 1058-1126: fully in or fully out of every view's frame (clue_boxes ends at x 1046, lock_doodle starts at 1346)
function opCompany(c, t, t0, tg) { if (t < t0) return 0; const q = pop(since(t, t0, 0.3)), g = snapOut(clamp((t - tg) / 0.45)), { x, y: yb, w } = OP_BLD, h = lerp(OP_BLD.h0, OP_BLD.h1, g);
  c.save(); c.translate(x, yb); c.scale(q, q); c.translate(-x, -yb);
  mshape(c, p => { p.moveTo(x - 34, yb); p.lineTo(x + 34, yb); }, null, { seed: 1340, lw: 4 });
  mshape(c, p => p.rect(x - w / 2, yb - h, w, h), '#D9EEF3', { seed: 1341, dx: 3, dy: 2 });
  mshape(c, p => p.rect(x - 10, yb - 32, 20, 32), PB.legs, { seed: 1342, dx: 1, dy: 1, lw: 2.6 });
  for (let r = 0; ; r++) { const wy = yb - 62 - r * 42; if (wy - 4 < yb - h + 8) break;
    for (const dx of [-14, 14]) mshape(c, p => p.rect(x + dx - 8, wy - 8, 16, 16), PB.marigold, { seed: 1344 + r * 2 + (dx > 0), dx: 1, dy: 1, lw: 2.4 }); }
  c.restore(); return h; }
// a curly brace drawn down the left of the five clue boxes ("how they fit")
const OP_BRACE = densify([[100, 262], [78, 284], [78, 512], [58, 534], [78, 556], [78, 784], [100, 806]], 12);

// ---------- the host's own page (cold open + title): one page, the doodles stay as they're drawn ----------
// 27 Nov rework (owner notes 1/6/7): every doodle he draws or points at reacts, his gestures land on his words, word cues where a key
// word has no doodle; the padlock clicks shut IN the narration's pause before "And they lock it away" (open_paradox_2).
const HP = { x: 500, y: 930, H: 640 };                                           // the host on his page
const LEV = { x: 790, y: 885 };
const opW = (line, s) => VO[line] + s;                                             // a fixed time inside a voice line
// a script word inside a voice line (its k-th match from the line's start), punctuation ignored: the actions below follow John's
// words (27 Nov), the fixed opW offsets were tuned to the faster scratch voice and fell between words
const opWd = (line, w, k = 0) => { const n = x => x.replace(/[^A-Za-z0-9$']/g, '').toLowerCase(), hits = WORDS.filter(a => a[1] >= VO[line] - 0.02 && n(a[0]) === n(w)); if (!hits[k]) throw new Error('no word ' + w + ' in ' + line); return hits[k][1]; };
const tLev = T('open_brake', 'See this'), tBrake = T('open_brake', "It's a brake"), tSummer = T('open_brake', 'summer of 2022'), tPull = T('open_brake', 'pulls one'), tHard = T('open_brake', 'Hard');
const tChat = T('open_paradox', 'They have a chatbot'), tLock = T('open_paradox', 'they lock it away'), tRace = T('open_paradox', 'start an AI race'), tFour = T('open_paradox', 'Four years later'), tDebut = T('open_paradox', 'biggest stock market debut');
const tWait = T('open_question', 'Wait'), tHit = T('open_question', 'hit the brake'), tPuzzle = T('open_question', "That's our puzzle"), tFive = T('open_question', 'five clues');
const tWhere = T('title', 'Where does that brake come from'), tLabPeek = T('title', 'a research lab');
// word times (voice/words.json, from each line's start)
const opHey = opWd('open_brake_1', 'Hey'), opWelcome = opWd('open_brake_1', 'welcome'), opBC = opWd('open_brake_1', 'Billion'), opTapLev = opWd('open_brake_1', 'brake') + 0.04;   // "Billion Counter", "brake."
const opGrab = V0('lever_pull') + 0.3, opSmall = opWd('open_brake_2', 'small'), opAnth = opWd('open_brake_2', 'Anthropic'), opCreak = opWd('open_brake_2', 'pulls');  // "small", "Anthropic", "pulls"
const opSnap = VO.open_paradox_2 - 0.42, opLand = opSnap - 0.3, opDrop = opLand - 0.2;   // the padlock: drops onto the chat window, clicks shut in the 0.6 s silence before "And"
const opKeyIn = opWd('open_paradox_2', 'lock') - 0.06, opKeyTurn = opWd('open_paradox_2', 'it') - 0.04, opToss = opWd('open_paradox_2', 'away') + 0.02, opWhy = opWd('open_paradox_2', 'Why');  // "lock", "it", "away", "Why?"
// the bell rings in John's beat after "EVER" (27 Nov): rung on "biggest" it sat under his words and missed its punch (4.4 dB of 5)
const opRing = WORDS.find(w => w[0] === 'ever.' && w[1] >= VO.open_paradox_3)[2] + 0.03;
const opRattle = opWd('open_paradox_2', 'Because') + 0.05, opEver = opWd('open_paradox_3', 'ever');   // the padlock rattles (still shut) on "Because"; "!" by the bell on "EVER" (John's pauses, 27 Nov)
const opReach = tFour - 0.1, opGrow = opWd('open_paradox_3', 'company');                 // he flicks the calendar; "company": the little block shoots up
const opArrow = tHit + 0.04, opArr = opArrow + 1.1, opScratch = opWd('open_question_1', 'stock') - 0.07, opHow = opWd('open_question_1', 'How');   // arrow brake -> bell (rings it), "stock market", "how?"
const opPz = opWd('open_question_2', 'puzzle'), opFiveCh = opWd('open_question_2', 'Five'), opQ = opWd('open_question_2', 'end') - 0.2, opFit = opWd('open_question_2', 'fit');   // "puzzle", "5 chapters", "(by) the end" (John chuckles before it), "fit"
const opTurnL = tPuzzle - 0.3, opTurnR = V0('title_page') - 0.1, opPat = opWd('title_1', 'brake') + 0.02, opWorry = opW('title_2', 0.0), opSF = opWd('title_2', 'San'), opY20 = opWd('title_2', '2020');
const opFrom = opWd('title_1', 'from');                                              // (30 Nov, Kai: a shrug on "come from?" fills the 1.84 s still stretch after the pat)
// the yank (main chat 30 Nov, Kai): whisper gives "Hard." no length (10.64-10.64); the audio has it 10.38-10.88 (= tHard + 0.24). Yanked ON the
// word, its slam sat under Kai's voice (punch 2.8 dB, hero FAIL); now part.json pause_after open_brake_2 is 0.5 (was 0.2) and he yanks just
// after the word, so the slam (opYank + 0.12) lands 0.3 s after "Hard." ends, in the silence (kit rule: hits 0.3-0.6 s after the word end)
const opYank = tHard + 0.42, opStrain = tHard - 0.3;   // opStrain: on "Hard." (heard from 10.38) he grits his teeth and the lever shudders + creaks (fills the 1.88 s CHECK_ALIVE gap the later yank left)
const OP_TAPS = [opTapLev, opPat, opStrain];                                                    // the lever wobbles where his hand lands on it
const leverAng = t => { let a; if (t < opYank) a = 0.1 - 0.07 * E((t - opCreak) / 0.9);   // he takes the strain: it creaks and budges
  else { const d = t - opYank; a = 0.03 - 0.88 * E(d / 0.12) + 0.08 * Math.exp(-7 * d) * Math.sin(30 * d) * (d > 0.12 ? 1 : 0); }
  for (const k of OP_TAPS) if (t > k) a += 0.06 * Math.exp(-5 * (t - k)) * Math.sin(24 * (t - k)); return a; };
const opKnob = (t, f = 1) => [LEV.x + Math.sin(leverAng(t)) * 330 * f, LEV.y - Math.cos(leverAng(t)) * 330 * f];
const HOST_PAGE_KEYS = [[0, 'smirk', 'hips'], [opHey - 0.05, 'excited', 'wave'], [opBC - 0.1, 'grin', 'present'], [tLev - 0.05, 'grin', 'AIMLEV'],
  [opTapLev - 0.3, 'grin', 'TAPLEV'], [opTapLev + 0.25, 'grin', 'AIMLEV'], [V0('lever_pull'), 'grin', 'GRAB'], [opCreak - 0.05, 'cringe', 'GRAB'], [tPull, 'deadpan', 'GRAB'], [opStrain, 'cringe', 'GRAB'], [opYank + 0.2, 'deadpan', 'GRAB'],
  [tChat, 'thinking', 'hang'], [tLock, 'thinking', 'chin'], [tRace, 'thinking', 'whoa'], [opReach, 'smirk', 'FLIPCAL'], [opGrow - 0.4, 'smirk', 'AIMBLD'], [tDebut, 'shocked', 'whoa'],
  [V0('host_close'), 'raised', 'whoa'], [tWait - 0.1, 'raised', 'shrug'], [opScratch - 0.1, 'confused', 'SCRATCH'], [opHow - 0.15, 'confused', 'shrug'], [tPuzzle, 'smirk', 'AIMBOX'], [opFiveCh - 0.1, 'excited', 'FIVE'], [tFive - 0.1, 'smirk', 'AIMBOX'],
  [tWhere - 0.1, 'excited', 'hips'], [opPat - 0.3, 'excited', 'PATLEV'], [opPat + 0.3, 'excited', 'hips'], [opFrom - 0.1, 'confused', 'shrug'], [opWorry - 0.05, 'smirk', 'hips'], [tLabPeek - 0.1, 'smirk', 'hips']];
const OP_REACT = [['raise', tWait - 0.02]];               // the double take on "Wait"
function hostOnPage(c, t) { const tc = twos(t), f = t >= opTurnL && t < opTurnR ? -1 : 1;   // he turns left for the clue boxes, back to us for the title
  const near = V0('host_close') <= t && t < V1('host_close') ? E((t - V0('host_close')) / 0.4) : 0;
  const o = { x: HP.x, y: HP.y, H: HP.H * (1 + 0.06 * near), f };
  const [kx, ky] = opKnob(t), sh = opKnob(t, 0.55);
  POSE.GRAB = { l: POSE.hang.l, r: [...aimAt(o, 'r', kx - 4, ky + 14, 0.44), 'fist'] };
  aimPose('TAPLEV', o, 'r', [kx, ky + 6], 'open', 0.42); aimPose('PATLEV', o, 'r', [sh[0], sh[1] - 4], 'open', 0.42);
  aimPose('AIMBOX', o, 'r', [230, 520], 'point', 0.3); aimPose('AIMLEV', o, 'r', [LEV.x + 40, 600], 'point', 0.36);
  aimPose('FLIPCAL', o, 'r', [688, 420], 'open', 0.42); aimPose('AIMBLD', o, 'r', [OP_BLD.x, OP_BLD.y - OP_BLD.h1], 'point', 0.36);
  POSE.FIVE = { l: [-0.24, -0.06, 'open'], r: POSE.AIMBOX.r };
  POSE.SCRATCH = { l: POSE.hang.l, r: [0.06, -0.33, 'fist'] };                     // scratching the side of his head (headscratch put the hand over his eye at this size)                     // "five chapters": the free hand up, fingers spread
  const k = act(HOST_PAGE_KEYS, tc), p = perform({ ...o, ...k }, OP_REACT, tc); shadowE(c, o.x, o.y + 5, 150, 18, 0.12);
  const F = hostFig({ ...p, look: f > 0 ? 0.55 : 0.6, talk: mouthAt(t, VOICED) }, tc, 1, talkW(tc, VOICED)); if (p.syR) F.T.sy *= p.syR; drawFig(c, F, PB, 5); }
const BOX5 = [0, 1, 2, 3, 4].map(i => [110, 262 + i * 112, 96, 96]);
function hostPage(c, t, o = {}) { paperB(c, 2); spiral(c);
  // two star doodles; they spin and swell on "welcome back"
  [[300, 170, 0.6], [1825, 640, 0.8]].forEach(([sx, sy, s], j) => { const d = since(t, opWelcome + j * 0.12, 0.5), sc = 1 + 0.45 * Math.sin(Math.PI * d);
    c.save(); c.translate(sx, sy); c.rotate(E(d) * Math.PI * 0.8); c.scale(sc, sc); c.translate(-sx, -sy);
    mshape(c, cc => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = (i % 2 ? 14 : 34) * s; i ? cc.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr) : cc.moveTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } cc.closePath(); }, PB.marigold, { seed: sx }); c.restore(); });
  cue(c, t, opBC, 'BILLION COUNTER', 1240, 330, { size: 76, until: V1('page_wide') - 0.25, seed: 1360 });
  // the brake lever: draws itself on "See this", tagged, patted on "brake", creaks as he takes the strain, pulled hard
  const lp = since(t, tLev + 0.1, 0.5); if (lp > 0) { c.save(); c.globalAlpha = Math.min(1, lp * 1.6); lever(c, LEV.x, LEV.y, leverAng(t), { L: 330 * E(lp) }); c.restore(); }
  // the yank's jolt lines, just off his far side (30 Nov watch: at x 420-480 they sat behind his jacket, one coral sliver poked out by his hip)
  if (t >= opYank && t < opYank + 0.6) shoutLines(c, [[355, 600, 315, 570], [345, 660, 295, 660], [355, 720, 315, 750]], true, { col: PB.coral, lw: 5 });
  if (t >= tBrake) writeOn(c, t, tBrake, 'BRAKE', LEV.x, LEV.y + 30, 32, '#FFFFFF', { rate: 24, seed: 1301 });   // lettered on the lever's base
  for (const k of OP_TAPS) { const [px, py] = k === opPat ? opKnob(k, 0.55) : opKnob(k); tapBurst(c, t, k, px, py); }
  // "a small AI company called Anthropic": a little office block pops in, ANTHROPIC slaps on over it (a cue: a lasting tag would be cut by the close-ups' edges); "that same company" -> it shoots up
  opCompany(c, t, opSmall, opGrow); cue(c, t, opAnth, 'ANTHROPIC', OP_BLD.x - 40, OP_BLD.y - OP_BLD.h0 - 52, { size: 44, until: V1('lever_pull') - 0.25, seed: 1309 });
  // the chatbot; a padlock drops onto it and clicks shut in the pause; on "lock it away" a key turns and gets tossed off the page
  const cp = since(t, tChat - 0.1, 0.4); if (cp > 0) { c.save(); c.translate(1290, 625); c.scale(pop(cp), pop(cp)); c.translate(-1290, -625); chatWin(c, 1150, 530, 280, 190); c.restore(); }
  swipeLabel(c, t, tChat + 0.35, 1180, 500, 'CLAUDE', { size: 40, col: PB.mint, seed: 1303 });
  if (t >= opDrop) { const fall = clamp((t - opDrop) / 0.2), dl = t - opLand, y = 575 - 200 * (1 - fall * fall) - (dl > 0 ? 12 * Math.exp(-9 * dl) * Math.abs(Math.sin(dl * 16)) : 0);
    const sp = since(t, opSnap - 0.06, 0.06), k = t >= opSnap ? kick(t - opSnap) : 1, jig = (t > opKeyTurn ? 0.07 * Math.exp(-7 * (t - opKeyTurn)) * Math.sin(30 * (t - opKeyTurn)) : 0) + (t > opRattle ? 0.12 * Math.exp(-6 * (t - opRattle)) * Math.sin(34 * (t - opRattle)) : 0);
    c.save(); c.translate(1420, y); c.rotate(jig); c.scale(k, k); padlock(c, 0, 0, 1.1, sp); c.restore(); tapBurst(c, t, opSnap, 1420, 520); }
  if (t >= opKeyIn && t < opToss + 0.5) { const KA = 0.55, hole = [1420, 584];
    if (t < opToss) { const ins = 420 * (1 - E((t - opKeyIn) / 0.14)); opKey(c, hole[0] + Math.cos(KA) * ins, hole[1] + Math.sin(KA) * ins, KA, 1 - 0.82 * E((t - opKeyTurn) / 0.12)); }
    else { const u = (t - opToss) / 0.5, x = lerp(hole[0], 2150, u), y = lerp(hole[1], 330, u) - Math.sin(u * Math.PI) * 160; opKey(c, x, y, KA + u * 9, 0.18 + 0.8 * Math.abs(Math.cos(u * 12))); } }
  cue(c, t, opWhy, 'WHY?', 1610, 700, { size: 72, until: V1('lock_doodle') - 0.25, seed: 1362 });
  // the race not started: a start line, crossed out
  startLine(c, 1580, 880, since(t, tRace - 0.1, 0.4));
  if (t >= tRace + 0.4) { const sp = since(t, tRace + 0.45, 0.25); if (sp > 0) strokePart(c, [[1490, 640], [1670, 880]], E(sp), PB.coral, 9), strokePart(c, [[1670, 640], [1490, 880]], E(since(t, tRace + 0.6, 0.25)), PB.coral, 9); }
  // four years later: he flicks the calendar by his hand, it flips 2022 -> 2026
  if (t >= tSummer - 0.1) { const q = pop(since(t, tSummer - 0.1, 0.3)), fl = since(t, tFour + 0.35, 0.35); c.save(); c.translate(740, 355); c.scale(q, q); c.translate(-740, -355); calendar(c, 665, 290, fl < 0.5 ? '2022' : '2026', fl); c.restore(); }
  // the record: a stock-market bell pops on at "biggest" and rings twice after "EVER"; the arrow from the brake rings it again when it lands ("win the biggest prize")
  if (t >= tDebut - 0.3) { const q = pop(since(t, tDebut - 0.3, 0.3)); let ring = 0; for (const [k, A] of [[opRing, 0.3], [opRing + 0.3, 0.2], [opArr, 0.2]]) { const d = t - k; if (d > 0) ring += A * Math.exp(-2.2 * d) * Math.sin(d * 16); }
    c.save(); c.translate(1720, 330); c.scale(q, q); c.translate(-1720, -330); bell(c, 1720, 330, ring); c.restore();
    for (const [k, L] of [[opRing, 1.6], [opArr, 1.2]]) { const d = t - k; if (d > 0 && d < L) wobLines(c, 1720, 290, (d % 0.4) / 0.4, 1310); } }
  swipeLabel(c, t, tDebut + 0.25, 1640, 445, 'RECORD', { size: 40, col: PB.marigold, seed: 1304 }); exclaim(c, t, opEver, 1855, 330, '!', { size: 110, rot: 0.12, seed: 1311 });
  // the puzzle: an arrow draws from the brake to the bell, a big "?" slaps on at "how?"
  arrowQ(c, t, opArrow, [850, 520], [1610, 320], [1180, 200], 1.1); exclaim(c, t, opHow, 1180, 285, '?', { size: 150, rot: 0.08, seed: 1305 });
  // five clue boxes down the left edge; a "?" in each on "by the end"; a brace pulls them together on "fit"
  BOX5.forEach(([x, y, w, h], i) => { const q = pop(since(t, tFive + i * 0.14, 0.3)); if (q <= 0) return; c.save(); c.translate(x + w / 2, y + h / 2); c.scale(q, q); c.translate(-x - w / 2, -y - h / 2); clueBox(c, x, y, w, h, i + 1); c.restore();
    exclaim(c, t, opQ + i * 0.12, x + 62, y + 74, '?', { size: 50, rot: 0.1, seed: 1350 + i }); });
  drawOn(c, t, opFit, OP_BRACE, { dur: 0.35, col: PB.coral, lw: 6 });
  cue(c, t, opPz, 'PUZZLE', 870, 600, { style: 'pop', size: 64, until: opFiveCh + 0.6, seed: 1364 });   // x 870 (was 790; 30 Nov watch): his raised fist ("five") reaches x ~700
  // the title writes on across the page (27 Nov owner: "A worry" cut from the narration, its WORRY tag with it)
  banner(c, t, V0('title_page') + 0.1, 120, 'THE ENTIRE HISTORY OF ANTHROPIC', { x0: 420, x1: 1500, size: 66, rate: 70, seed: 1308 });
  if (o.host !== false) hostOnPage(c, t); }
// the page corner lifts on a research lab at night (lab_peek), then the page turns to it
// (the night lab is drawn at 0.6 so it fills the lifted corner to the page edge; 0.5 left a dark strip at the right)
function cornerPeek(c, t) { hostPage(c, t); const p = E(since(t, tLabPeek, 0.8)) + 0.14 * E(since(t, opY20, 0.35)), a = 40 + 560 * p, b = 30 + 430 * p, cx = W, cy = H;
  c.save(); c.beginPath(); c.moveTo(cx - a, cy); c.lineTo(cx, cy - b); c.lineTo(cx, cy); c.closePath(); c.clip(); c.fillStyle = '#1E2233'; c.fillRect(0, 0, W, H);
  // the lab slides with the flap up to the full lift, then stays put while "2020" lifts the corner further (30 Nov watch: sliding on,
  // its right edge pulled 40 px inside the page and a navy strip showed at the right of the close frame)
  c.translate(cx - Math.min(a, 590) * 0.52, cy - Math.min(b, 460) * 0.55); c.scale(0.6, 0.6); c.translate(-1400, -600); drawPlace(c, 'lab', t, LABO, {}); c.restore();
  mshape(c, q => { q.moveTo(cx - a, cy); q.lineTo(cx, cy - b); q.lineTo(cx - a * 0.92, cy - b * 0.92); q.closePath(); }, '#EFE5CF', { seed: 1320, dx: 0, dy: 0, lw: 3 });
  // on the page beside the peek: where and when
  cue(c, t, opSF, 'SAN FRANCISCO', 1430, 800, { style: 'pop', size: 26, seed: 1368 });
  // "in 2020.": the date tag swipes in on the word, on the flap under SAN FRANCISCO (30 Nov watch: the voice said 2020 over a blank flap;
  // the lab header's 2020 follows after the turn)
  swipeLabel(c, t, opY20 + 0.05, 1372, 872, '2020', { size: 26, seed: 1369 }); }

Object.assign(VIEWS, {
  // cold open + title (the host's page)
  page_wide: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => hostPage(c, t) },
  lever_draw: { mv: MOVE.pan([1.5, 760, 610], { d: 60 }), draw: (c, t) => hostPage(c, t) },
  // 30 Nov watch (no jump cuts, STAGING): each cut in this run changes size clearly (>= 1.5x). lever_draw 1.53 -> lever_pull back to the
  // whole page (1.0: the calendar, the little company and its tag arrive round the lever; BRAKE whole) -> lever_hard 1.8 (the calendar
  // top and the company's foot both ~30 px in) -> chat_doodle 2.25 (left edge 18 px past the lever base) -> lock_doodle 3.5 (CLAUDE and
  // the chat's first row stay out at the left, the star whole at the right)
  lever_pull: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => hostPage(c, t) },
  lever_hard: { mv: MOVE.shake([1.8, 710, 547], { hits: [[opYank + 0.08, 16]] }), draw: (c, t) => hostPage(c, t) },
  chat_doodle: { mv: MOVE.shake([2.25, 1330, 640], { hits: [[opSnap, 8]] }), draw: (c, t) => hostPage(c, t) },
  lock_doodle: { mv: MOVE.shake([3.5, 1620, 625], { hits: [[opKeyTurn + 0.1, 5]] }), draw: (c, t) => hostPage(c, t) },
  // race_doodle: his raised fist reaches x 257 and the crossed START line x 1674, so the frame stays <= 1.31 (the pan to x 1020 cut the fist,
  // 30 Nov watch); top y >= 203 keeps the little star at (300, 170) out
  race_doodle: { mv: MOVE.push([1.265, 965, 630]), draw: (c, t) => hostPage(c, t) },
  // page_corner: the whole page (27 Nov round 2): the office block sits 14 px from the chat card, so any close frame cuts one of them
  page_corner: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => hostPage(c, t) },
  bell_doodle: { mv: MOVE.shake([3.2, 1720, 340], { hits: [[opRing + 0.05, 10], [opRing + 0.35, 6]] }), draw: (c, t) => hostPage(c, t) },
  host_close: { mv: MOVE.push([2.1, 560, 500]), draw: (c, t) => hostPage(c, t) },
  arrow_q: { mv: LEVEL.high([1.0, 960, 540]), draw: (c, t) => hostPage(c, t) },
  clue_boxes: { mv: MOVE.pan([1.8, 480, 540], { d: 50, dir: -1 }), draw: (c, t) => hostPage(c, t) },
  title_page: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => hostPage(c, t) },
  lab_peek: { mv: MOVE.push([3.0, 1600, 900]), draw: (c, t) => cornerPeek(c, t) } });

// sounds: one per visible action, at its frame. opFx(file, LUFS) levels a sound by its measured loudness (sound_lufs.js): gestures ~-33,
// doodle props ~-29, like the page's existing pops (-27..-31). No emotion sounds on the host (he talks through the whole block).
const opFx = (f, at) => at - (SFX_LUFS[f] ?? -20);
EVENT_BLOCKS.push((add, ev, S) => {
  // page_wide: the wave, the stars spin, BILLION COUNTER slaps on
  add(opHey, 'sweep-small', opFx('sweep-small', -33)); add(opWelcome, 'sparkle-magic', opFx('sparkle-magic', -32)); ev.push(...cueEvents([{ t: opBC }]));
  // lever_draw: the lever draws itself, BRAKE letters on, his hand pats the knob (clank)
  add(tLev + 0.1, S.write, -12); add(tBrake, S.pop, -10); add(opTapLev, 'metal-tap-pin', opFx('metal-tap-pin', -29));
  // lever_pull: his hand lands on the knob, the calendar pops on, the little opCompany pops in, its tag, the lever creaks under the strain
  add(opGrab, PROP_SND.grab, opFx(PROP_SND.grab, -33)); add(tSummer, S.write, -14); add(opSmall, S.pop, -12); ev.push(...cueEvents([{ t: opAnth }])); add(opCreak, 'creak-door-wind', opFx('creak-door-wind', -30)); add(opStrain, 'creak-door-wind', opFx('creak-door-wind', -32));
  // lever_hard: the yank (designed moment brake_pull, sound/moments.json)
  add(opYank + 0.12, 'safe-lock', -8);
  // chat_doodle: the window pops in, CLAUDE, the padlock lands and CLICKS in the pause (designed moment padlock: its scene is now chat_doodle)
  add(tChat - 0.1, S.pop, -10); add(tChat + 0.35, S.badge, -14); add(opLand, PROP_SND.drop, opFx(PROP_SND.drop, -32)); add(opSnap, 'safe-lock', -6);
  // lock_doodle: the key slides in, turns (click), gets tossed away; WHY? slaps on
  add(opKeyIn, PROP_SND.key, opFx(PROP_SND.key, -29)); add(opKeyTurn + 0.1, 'lock-tap', opFx('lock-tap', -28)); add(opToss, PROP_SND.throw, opFx(PROP_SND.throw, -31)); ev.push(...cueEvents([{ t: opWhy }])); add(opRattle, 'lock-tap', opFx('lock-tap', -27));
  // race_doodle: the start line, he throws his hands up, two crossing strokes, he reaches for the calendar
  add(tRace - 0.1, S.write, -14); add(tRace, 'sweep-small', opFx('sweep-small', -34)); add(tRace + 0.45, S.write, -12); add(tRace + 0.6, S.write, -16); add(opReach, 'quick-swoosh-accent', opFx('quick-swoosh-accent', -33));
  // page_corner: the calendar flips under his hand, the little opCompany shoots up
  add(tFour + 0.35, 'paper-flick', -10); add(opGrow, 'pop-long', opFx('pop-long', -28));
  // bell_doodle: the bell pops on, rings, RECORD
  add(tDebut - 0.3, S.pop, -12); add(opRing, 'service-bell', -12); add(tDebut + 0.25, S.badge, -14); add(opEver, S.pop, -12);   // the bell: a designed moment (sound/moments.json record_bell rings on both shakes)
  // host_close: the double take; the arrow starts from the brake
  add(tWait, 'sweep-small', opFx('sweep-small', -33)); add(opArrow, S.write, -12);
  // arrow_q: the arrow rings the bell, he scratches his head, shrugs, "?" slaps on, he turns to the boxes
  add(opArr, 'service-bell', opFx('service-bell', -31)); add(opScratch + 0.15, 'paper-flick', opFx('paper-flick', -33)); add(opHow - 0.05, 'sweep-small', opFx('sweep-small', -35)); add(opHow, S.pop, -10); add(opTurnL, 'quick-swoosh-accent', opFx('quick-swoosh-accent', -33));
  // clue_boxes: PUZZLE pops, five fingers up, five boxes, a "?" in each, the brace, he turns back
  ev.push(...cueEvents([{ t: opPz, kind: 'pop' }])); add(opFiveCh, 'sweep-small', opFx('sweep-small', -34)); for (let i = 0; i < 5; i++) add(tFive + i * 0.14, S.badge, -18);
  for (let i = 0; i < 5; i++) add(opQ + i * 0.12, S.badge, -20); add(opFit, S.write, -12); add(opTurnR, 'quick-swoosh-accent', opFx('quick-swoosh-accent', -33));
  // title_page: the banner writes on, he pats the brake (clank)
  add(V0('title_page') + 0.1, S.write, -10); add(opPat, 'metal-tap-pin', opFx('metal-tap-pin', -29)); add(opFrom - 0.05, 'sweep-small', opFx('sweep-small', -32));   // ... and shrugs on "from?"
  // lab_peek: the corner lifts, SAN FRANCISCO pops (2020 comes with the lab's header)
  add(tLabPeek, 'paper-flick', -12); ev.push(...cueEvents([{ t: opSF, kind: 'pop' }])); add(opY20, 'paper-flick', -16);   // the corner lifts further
  add(opY20 + 0.05, S.badge, -14);   // ... and the 2020 tag swipes in (as the parts' other date tags: S.badge -14)
});

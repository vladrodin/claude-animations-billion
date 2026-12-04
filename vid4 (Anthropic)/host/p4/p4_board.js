// Part 4 block B: BOARD (slide:leaderboard .. two_below), script shot a4_claude3. Edit ONLY this file for these views; every top-level
// name starts with lb. The day office (Parts 1-3's office, view 'city'), MARCH 2024: the wall screen is a sports-style leaderboard.
// Cause -> effect, every beat on Kai's voice (T / wd / V0 / V1 only):
//   leaderboard  hand-held medium of the office's left half (the screen, c2 with her paper plane, c1, Daniela, Dario at desk 1). The board's
//                two filled slots shuffle (GPT-4 <-> GEMINI) while its third slot sits empty; MARCH 2024 on "March"; c1's eyebrows go
//                up at the shuffle; on "Anthropic" the empty slot pulses, Dario stops typing and looks up, Daniela's eyebrows go up.
//   slide_top    close on the board: CLAUDE 3 writes into the empty slot on "Claude", then slides to the top as the other two drop a
//                row; it lands with a ding and sparkles (THE BIG BEAT, in the gap between "Claude" and "3."); the frame bumps.
//   small_print  the wide: the host pops up RIGHT holding a small tag, flicks it across the room on "By some" and it catches on the
//                top slot's corner on "measures" and swings: BY SOME MEASURES; smirk hold; TIME pointer tag on "TIME" (top margin,
//                arrow to the top slot); c1 scratches his head at the small print, c4 looks up from his laptop; the host sinks out.
//   team_cheer   medium on the team under the board: Dario's hand goes to his chin, c1 clenches his fists, Daniela's eyebrows go up;
//                all four cheer IN SILENCE in the gap after "use." (foley only, no voices); Dario laughs, Daniela nods.
//                Background gag (light shot, owner 27 Nov rules): c2 has held a paper plane since the first view; she throws it up
//                in her cheer, it sticks in the hanging plant above her, the plant swings, she sighs (sounds ~8 dB under).
//   two_below    medium on the board with the team's heads below: on "suddenly" the GPT-4 and GEMINI slots shudder and a coral
//                down-arrow pops beside each; on "front" a green up-arrow pops beside CLAUDE 3; c1 turns to Daniela with a grin,
//                she nods "mm-hmm" in the gap after "front." (END 36.30: block C hard-cuts to the wall screen close).

// ---------- the voice: every time below comes from these words ----------
const lbV0 = V0('leaderboard'), lbMarch = wd('March', lbV0)[1], lbAnth = wd('Anthropic', lbMarch)[1], lbClaude = wd('Claude', lbAnth), lbThree = wd('3', lbClaude[1])[1];
const lbBy = T('a4_claude3', 'by some measures'), lbMeas = wd('measures', lbBy), lbTime = wd('TIME', lbMeas[1])[1], lbMost = T('a4_claude3', 'the most capable AI');
const lbUse = wd('use', lbMost), lbCharts = wd('charts', lbUse[1]), lbLate = wd('late', lbCharts[1])[1], lbSud = T('a4_claude3', 'suddenly in front'), lbFront = wd('front', lbSud);
const lbLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                             // a sound levelled by its measured loudness (p3_launch laLv)
const lbGB = -8;                                                                // the background gag sits ~8 dB under the story's sounds

// ---------- the board's beats ----------
const lbS1 = lbV0 + 0.2, lbS2 = lbMarch + 0.55;                                 // the two shuffles (GPT-4 <-> GEMINI and back)
const lbSl = lbClaude[2] + 0.02, lbLand = lbSl + 0.54;                          // CLAUDE 3 slides up after "Claude", lands in the gap before "3."
const lbDown = [lbSud + 0.03, lbSud + 0.23], lbUp = lbFront[1] + 0.03;    // the down-arrows on "suddenly", the up-arrow on "front"
// the screen (places.js office: PROPS.screen at 560, 205, 440 x 270): a title bar and three slots
const LB_SCR = [560, 205, 440, 270], LB_ROW = i => 205 + 56 + i * 70, LB_RH = 60, LB_SX = 574, LB_SW = 412;
const LB_ITEMS = {
  gpt: { name: 'GPT-4', col: '#E6EAF0', keys: [[0, 0], [lbS1, 1], [lbS2, 0], [lbSl, 1]] },
  gem: { name: 'GEMINI', col: '#E4E2F4', keys: [[0, 1], [lbS1, 0], [lbS2, 1], [lbSl, 2]] },
  cl3: { name: 'CLAUDE 3', col: '#F9D9C2', keys: [[0, 2], [lbSl, 0]] } };
// where a slot sits (row units, eased with a little overshoot) and how far it swings sideways while it passes another one
function lbRowAt(keys, t) { let r = keys[0][1], mv = 0; for (let i = 1; i < keys.length; i++) { const [k0, q] = keys[i], dur = k0 === lbSl ? 0.32 : 0.3; if (t <= k0) break;
    const u = clamp((t - k0) / dur), r0 = r; r = lerp(r0, q, snapOut(u)); mv = u < 1 ? Math.sin(u * Math.PI) * Math.sign(r0 - q) : 0; }
  return [r, mv]; }
function lbStar(c, x, y, r, sd) { mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, PB.marigold, { seed: sd, dx: 2, dy: 1, lw: 2.4 }); }
function lbSparkle(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.8) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.06) / 0.22)) * (1 - E(clamp((d - 0.45) / 0.3))); if (s > 0.02) lbStar(c, x, y, r * s, 4096 + i); }); }
// a rank arrow beside a slot: up (green) or down (coral), popping in at t0
function lbArrow(c, t, t0, x, y, up) { const s = pop(clamp((t - t0) / 0.25)); if (s <= 0.01) return; c.save(); c.translate(x, y); c.scale(s, s);
  mshape(c, q => { if (up) { q.moveTo(0, -18); q.lineTo(17, 12); q.lineTo(-17, 12); } else { q.moveTo(0, 18); q.lineTo(17, -12); q.lineTo(-17, -12); } q.closePath(); }, up ? '#41B36E' : PB.coral, { seed: up ? 4061 : 4062, dx: 2, dy: 1, lw: 2.6 }); c.restore(); }
function lbSlot(c, t, it, key, ry, dx, shake) { const y0 = ry + shake, x0 = LB_SX + dx, cy = y0 + LB_RH / 2, sd = 4010 + Object.keys(LB_ITEMS).indexOf(key) * 10;
  if (key === 'cl3' && t < lbClaude[1]) {                                     // the empty third slot: a dashed outline, three dots, a pulse on "Anthropic"
    const pu = t >= lbAnth ? Math.max(0, Math.sin(clamp((t - lbAnth) / 0.9) * Math.PI)) : 0;
    if (pu > 0.01) { c.save(); c.globalAlpha = 0.35 * pu; c.fillStyle = '#F9D9C2'; c.fillRect(x0, y0, LB_SW, LB_RH); c.restore(); }
    c.save(); c.setLineDash([14, 10]); mshape(c, q => rrect(q, x0, y0, LB_SW, LB_RH, 14), null, { seed: sd, dx: 1, dy: 1, lw: 2.6 }); c.restore();
    mtext(c, '· · ·', x0 + 150, cy + 12, 40, '#9A9AA1', { seed: sd + 1 }); return; }
  mshape(c, q => rrect(q, x0, y0, LB_SW, LB_RH, 14), it.col, { seed: sd, dx: 2, dy: 1, lw: 2.8 });
  if (key === 'cl3' && t < lbClaude[1] + 0.5) writeOn(c, t, lbClaude[1], it.name, x0 + 82, cy + 14, 38, null, { rate: 28, align: 'left', seed: sd + 2 });
  else mtext(c, it.name, x0 + 82, cy + 14, 38, null, { seed: sd + 2, align: 'left' }); }
// the board, drawn into the screen's clip (officeView o.draw)
function lbBoard(t) { return (c, x, y, w, h) => {
  mshape(c, q => q.rect(x, y, w, 44), PB.lavender, { seed: 4001, dx: 2, dy: 1 }); mtext(c, 'LEADERBOARD', x + w / 2, y + 32, 28, '#FFFFFF', { seed: 4002 });
  // the rank badges stay put; the slots move between them
  const RB = [PB.marigold, '#C9CED6', '#D9A27A'];
  const order = Object.keys(LB_ITEMS).map(k => { const [r, mv] = lbRowAt(LB_ITEMS[k].keys, t); return { k, r, mv }; }).sort((a, b) => Math.abs(a.mv) - Math.abs(b.mv));   // the moving ones on top
  for (const o of order) { const it = LB_ITEMS[o.k], ry = lerp(LB_ROW(0), LB_ROW(2), o.r / 2), dx = o.mv * 22;
    const td = o.k === 'gpt' ? lbDown[0] : lbDown[1], sh = o.k !== 'cl3' && t >= td ? 7 * Math.exp(-7 * (t - td)) * Math.sin(30 * (t - td)) : 0;
    lbSlot(c, t, it, o.k, ry, dx, sh); }
  for (let i = 0; i < 3; i++) { const cy = LB_ROW(i) + LB_RH / 2; mshape(c, q => q.arc(LB_SX + 38, cy, 22, 0, 7), RB[i], { seed: 4020 + i, dx: 1, dy: 1, lw: 2.6 }); mtext(c, String(i + 1), LB_SX + 38, cy + 10, 28, null, { seed: 4024 + i }); }
  // the landing: sparkles round the top slot; the rank arrows of two_below
  lbSparkle(c, t, lbLand, [[LB_SX + 60, LB_ROW(0) - 2, 18], [LB_SX + 330, LB_ROW(0) + 4, 22], [LB_SX + 210, LB_ROW(0) + LB_RH + 4, 14], [LB_SX + 390, LB_ROW(0) + 40, 16], [LB_SX + 20, LB_ROW(0) + 50, 14]]);
  lbArrow(c, t, lbDown[0], LB_SX + 300, LB_ROW(1) + LB_RH / 2, false); lbArrow(c, t, lbDown[1], LB_SX + 300, LB_ROW(2) + LB_RH / 2, false); lbArrow(c, t, lbUp, LB_SX + 300, LB_ROW(0) + LB_RH / 2, true); }; }

// ---------- the small print: the host's tag (in his fist, flying, then hanging from the top slot's corner) ----------
const LB_HOOK = [LB_SX + LB_SW - 18, LB_ROW(0) + LB_RH - 4];                    // the top slot's lower right corner
function lbTagCard(c, x, y, rot, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);   // (x, y) = the card's top centre
  mshape(c, q => { q.moveTo(-62, 10); q.lineTo(-48, 0); q.lineTo(48, 0); q.lineTo(62, 10); q.lineTo(62, 62); q.lineTo(-62, 62); q.closePath(); }, '#FFF6D8', { seed: 4031, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.arc(0, 9, 4, 0, 7), null, { seed: 4032, lw: 2 });
  mtext(c, 'BY SOME', 0, 34, 22, PB.coral, { seed: 4033 }); mtext(c, 'MEASURES', 0, 56, 22, PB.coral, { seed: 4034 }); c.restore(); }
const LB_HB = { x: 1770, H: 900, f: -1 };
const lbRel = V0('small_print'), lbThrow = lbRel + 0.32, lbCatch = lbThrow + 0.24;     // he lets go as the flick passes; it catches on "measures"
POSE.lbHold = { l: [-0.03, 0.28, 'fist'], r: [0.12, -0.2, 'fist'] };              // the tag held up beside his head (the B pop-up shows him from the chest up)
const LB_HKEYS = [[0, 'smirk', 'lbHold'], [0.18, 'smirk', 'flick'], [0.62, 'smirk', 'AIM']];
const lbHostY = t => HY + (1 - popUp(t - lbRel, HOSTS.small_print.tIn, HOSTS.small_print.tOut)) * 640;
function lbHostHand(t) { const o = { x: LB_HB.x, y: lbHostY(t), H: LB_HB.H, f: LB_HB.f }, k = act(atT(lbRel, LB_HKEYS.filter(x => x[2] !== 'AIM')), twos(t)); return handPos({ ...o, ...k }, 'r'); }
const lbToPage = (id, t, sx, sy) => { const k = shotCam(VIEWS[id].mv, VW(id), t); return [(sx - W / 2 - k.ox) / k.z + k.fx, (sy - H / 2 - k.oy) / k.z + k.fy]; };
const lbSwing = t => t < lbCatch ? 0 : 0.32 * Math.exp(-3 * (t - lbCatch)) * Math.sin(9 * (t - lbCatch)) + 0.025 * Math.sin(1.7 * t)
  + (t >= lbDown[0] ? 0.08 * Math.exp(-4 * (t - lbDown[0])) * Math.sin(12 * (t - lbDown[0])) : 0);   // the slot below shudders: the tag jiggles
function lbTag(c, t, view) { const tc = twos(t);
  if (tc >= lbCatch) { const a = lbSwing(tc), L = 18, ex = LB_HOOK[0] + Math.sin(a) * L, ey = LB_HOOK[1] + Math.cos(a) * L;
    mshape(c, q => { q.moveTo(LB_HOOK[0], LB_HOOK[1]); q.lineTo(ex, ey); }, null, { seed: 4035, lw: 2.2 }); lbTagCard(c, ex, ey, a, 1); return; }
  if (view !== 'small_print' || tc < lbRel) return;
  const hp = lbToPage('small_print', t, ...lbHostHand(lbThrow)), p0 = [hp[0] - 20, hp[1] - 30];
  if (tc < lbThrow) { const h = lbToPage('small_print', t, ...lbHostHand(t)); lbTagCard(c, h[0] - 20, h[1] - 30, -0.25 + 0.05 * Math.sin(tc * 6), 1); return; }   // in his fist (under his hand)
  const u = clamp((tc - lbThrow) / (lbCatch - lbThrow)), x = lerp(p0[0], LB_HOOK[0], u), y = lerp(p0[1], LB_HOOK[1] + 18, u) - Math.sin(u * Math.PI) * 150;
  lbTagCard(c, x, y, -0.25 - u * 6.28 * 0.9, lerp(1, 1, u)); }                    // it spins once on its way

// ---------- the team (CONTINUITY row B): c2, c1, Daniela near (under the screen), Dario behind desk 1, c4 behind desk 2 (far) ----------
const LB_M = { c2: [195, 915, 400], c1: [420, 915, 440], daniela: [770, 912, 410], dario: [1230, 880, 440], c4: [1512, 880, 430] };
const lbBase = (k, f, look) => ({ x: LB_M[k][0], y: LB_M[k][1], H: LB_M[k][2], f, look, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) });
const lbCheer = lbUse[2] + 0.02;                                                 // the silent cheer, in the gap after "use."
const LB_T = { chin: V0('team_cheer') + 0.15, fists: lbMost + 0.75, scratch: lbCatch + 0.4, c4up: lbCatch + 0.12, dlaugh: lbLate + 0.4, dnod: lbLate + 0.06,
  c1turn: lbFront[1] - 0.4, mmhmm: lbFront[2] + 0.08, dnod2: lbSud + 0.5 };
// c1: eyebrows up at the shuffle, scratches his head at the small print, fists clenched before the news lands, cheers, turns to Daniela
const lbC1O = t => ({ ...lbBase('c1', 1, 0.6), ...act([[0, 'grin', 'hang'], [LB_T.fists, 'excited', 'cringe'], [lbCheer + 1.1, 'excited', 'hang'], [LB_T.c1turn, 'grin', 'hang']], twos(t)) });
const LB_C1R = [['raise', lbS1 + 0.08, { vox: false }], ['scratch', LB_T.scratch, { vox: false }], ['cheer', lbCheer, { vox: false }], ['nod', LB_T.c1turn + 0.1, { vox: false }]];
// Daniela: eyebrows up on "Anthropic", cheers, nods along on "late starters", and a satisfied "mm-hmm" in the gap after "front."
const lbDanO = t => ({ ...lbBase('daniela', 1, 0.2), ...act([[0, 'grin', 'hang'], [LB_T.fists - 0.25, 'excited', 'chest'], [lbCheer + 1.1, 'grin', 'hang']], twos(t)), look: twos(t) >= LB_T.c1turn + 0.1 ? -0.6 : 0.2 });
const LB_DANR = [['raise', lbAnth + 0.05, { vox: false }], ['raise', lbMost + 1.4, { vox: false }], ['cheer', lbCheer + 0.03, { vox: false }], ['nod', LB_T.dnod, { vox: false }], ['nod', LB_T.mmhmm, { vox: 'vox-mmhmm', voice: 'f' }]];
// Dario (behind desk 1): types until "Anthropic", looks up; chin in hand, cheers, laughs, nods
function lbDarO(t) { const tc = twos(t), b = lbBase('dario', -1, 0.5); if (tc < lbAnth + 0.1) return { ...b, ...busy('type', tc, 47, 440) };
  return { ...b, ...act([[0, 'grin', 'hang'], [LB_T.chin, 'thinking', 'chin'], [lbCheer + 1.1, 'grin', 'hang']], tc), look: 0.6 }; }
const LB_DARR = [['raise', lbAnth + 0.1, { vox: false }], ['cheer', lbCheer + 0.05, { vox: false }], ['laugh', LB_T.dlaugh, { vox: false }], ['nod', LB_T.dnod2, { vox: false }]];
// c4 (behind desk 2, seen only in the wide): types, looks up at the board when the tag catches
function lbC4O(t) { const tc = twos(t), b = lbBase('c4', -1, 0.5); if (tc < LB_T.c4up) return { ...b, ...busy('type', tc, 43, 430) }; return { ...b, pose: 'hang', expr: 'raised', look: 0.7 }; }
// c2 (the gag): holds a paper plane from the first view; throws it up in her cheer; it sticks in the hanging plant above her (x 300);
// she looks up at it and sighs
const lbThrowC2 = lbCheer + 0.04 + 0.12, lbStick = lbThrowC2 + 0.42;
const LB_C2R = [['cheer', lbCheer + 0.04, { vox: false }], ['slump', lbCharts[2] + 0.02, { vox: 'vox-sigh', voice: 'f' }]];
const lbC2O = t => ({ ...lbBase('c2', -1, -0.7), ...act([[0, 'grin', 'lbC2Hold'], [lbCheer + 1.1, 'excited', 'hang'], [lbStick + 0.4, 'raised', 'hang']], twos(t)) });
POSE.lbC2Hold = { l: [-0.03, 0.28, 'fist'], r: [0.16, 0.06, 'fist'] };
const lbPlant = t => 0.05 * Math.sin(ptw(t) * 1.9 + 244);                       // the hanging plant's own sway (places.js hangPlant, seed 244)
const LB_STUCK = [300, 287, -1.2];                                               // the plane's centre + angle when stuck (nose in the leaves under the pot)
function lbPlane(c, t) { const tc = twos(t);
  if (tc < lbThrowC2) { const p = perform(lbC2O(t), LB_C2R, tc), h = handOf('c2', p, 'r'); paperPlane(c, h[0] - 6, h[1] - 14, -2.5, 0.75); return; }
  if (tc < lbStick) { const p0 = handOf('c2', perform(lbC2O(lbThrowC2), LB_C2R, lbThrowC2), 'r'), u = (tc - lbThrowC2) / (lbStick - lbThrowC2), a = lbPlant(tc);
    const ex = 300 + (LB_STUCK[0] - 300) * Math.cos(a) - (LB_STUCK[1] - ROOM.top) * Math.sin(a), ey = ROOM.top + (LB_STUCK[0] - 300) * Math.sin(a) + (LB_STUCK[1] - ROOM.top) * Math.cos(a);
    paperPlane(c, lerp(p0[0], ex, u) + Math.sin(u * Math.PI) * 70, lerp(p0[1], ey, E(u)), lerp(-0.4, LB_STUCK[2], u), 0.75); return; }
  const d = tc - lbStick, wob = 0.22 * Math.exp(-5 * d) * Math.sin(16 * d);         // it twangs, then hangs there
  c.save(); c.translate(300, ROOM.top); c.rotate(lbPlant(tc)); c.translate(-300, -ROOM.top); paperPlane(c, LB_STUCK[0], LB_STUCK[1], LB_STUCK[2] + wob, 0.75); c.restore();
  for (let i = 0; i < 2; i++) { const u = clamp((d - i * 0.12) / 0.9); if (u <= 0 || u >= 1) continue;   // two leaves knocked loose flutter down
    const lx = 290 + i * 26 + Math.sin(u * 9 + i) * 18, ly = 270 + u * 330; mshape(c, q => q.ellipse(lx, ly, 7, 17, Math.sin(u * 8 + i) * 0.9, 0, 7), PB.mint, { seed: 4071 + i, dx: 1, dy: 1, lw: 2 }); } }
const lbFar = (c, t) => { whoR(c, 'dario', lbDarO(t), t, LB_DARR); whoR(c, 'c4', lbC4O(t), t, []); };
const lbNear = (c, t) => { const tc = twos(t); releasePedestal(c, ...BRK.button, 0.9 + 0.1 * Math.sin(tc * 5)); lever(c, ...BRK.lever, 0, { L: BRK.L });
  whoR(c, 'c2', lbC2O(t), t, LB_C2R); whoR(c, 'c1', lbC1O(t), t, LB_C1R); whoR(c, 'daniela', lbDanO(t), t, LB_DANR); };
const lbP = k => P2(...LB_M[k], k);
// the office with the board, the team, the plane (over the hanging plant) and the tag (over the screen's frame)
const lbOffice = (c, t, view) => { officeView(c, t, { far: cc => lbFar(cc, t), near: cc => lbNear(cc, t) }, { draw: lbBoard(t), steam: false });
  lbPlane(c, t); lbTag(c, t, view); };
// MARCH 2024 on the top margin (as Part 3's MARCH 2023), seen in the two views that show that margin
const lbDate = (c, t) => swipeLabel(c, t, lbMarch, 120, 112, 'MARCH 2024', { size: 44, seed: 4051 });

// ---------- the host over the wide (B, RIGHT): smirk; flicks the small-print tag onto the board; points at it on "TIME" ----------
Object.assign(HOSTS, {
  small_print: { kind: 'B', x: LB_HB.x, H: LB_HB.H, f: LB_HB.f, tIn: 0.06, tOut: V1('small_print') - V0('small_print') - 0.5, aim: [LB_HOOK[0] - 10, LB_HOOK[1] + 40],
    keys: LB_HKEYS, lookAt: tc => tc < lbTime + 0.4 ? 0.8 : 0,
    keep: [[542, 600, 660, 910, 'the RELEASE button'], [800, 570, 1060, 955, 'the lever'], [546, 191, 1014, 489, 'the board']] } });

// ---------- the views ----------
Object.assign(VIEWS, {
  // hand-held medium of the left half: the board, c2 (plane), c1, Daniela, Dario at desk 1 (c4 just out of frame on the right)
  leaderboard: { mv: MOVE.hand([1.4, 700, 430], { hand: 1.4 }), draw: (c, t) => { lbOffice(c, t, 'leaderboard'); lbDate(c, t); }, ppl: () => ['c2', 'c1', 'daniela', 'dario'].map(lbP) },
  // close on the board's slots (the team's heads just under the frame); the frame bumps when CLAUDE 3 lands
  slide_top: { mv: { a: [3.4, 812, 324], b: [3.45, 812, 322], hits: [[lbLand, 5]] }, draw: (c, t) => lbOffice(c, t, 'slide_top'), ppl: () => [] },
  // the wide (a clear size change from 2.7): the host pops up RIGHT; the frame bumps a little when the tag catches
  small_print: { mv: { a: [1.0, 960, 540], b: [1.0, 960, 540], hits: [[lbCatch, 2.5]] }, draw: (c, t) => { lbOffice(c, t, 'small_print'); lbDate(c, t);
      arrowTag(c, t, lbTime, [700, 112], [LB_SX + 250, LB_ROW(0) - 2], 'TIME', { seed: 4053 }); }, host: true, ppl: () => ['c2', 'c1', 'daniela', 'dario', 'c4'].map(lbP) },
  // medium on the team under the board, hand-held, rising a little (a clear size change from 1.0); c4 just out of frame on the right
  team_cheer: { mv: { a: [1.37, 701, 575], b: [1.41, 701, 560], hand: 1.2 }, draw: (c, t) => lbOffice(c, t, 'team_cheer'), ppl: () => ['c2', 'c1', 'daniela', 'dario'].map(lbP) },
  // medium on the board's lower slots, Daniela's and Dario's heads below it, easing down toward them (1.37 -> 2.4: a clear size change)
  two_below: { mv: { a: [2.4, 950, 470], b: [2.45, 948, 482] }, draw: (c, t) => lbOffice(c, t, 'two_below'), ppl: () => ['daniela', 'dario'].map(lbP) } });
BEDS.push(['office-ambience', V0('leaderboard'), V1('summons')]);             // ONE office bed for blocks B and C (C pushes none): never restarts at the B -> C cut

// ---------- sounds ----------
EVENT_BLOCKS.push((add, ev, S) => { const gB = lbGB;
  // leaderboard: the shuffles (swoosh + a soft pop as each settles), MARCH 2024, c1's eyebrows, the empty slot's pulse, Dario looks up, Daniela's eyebrows
  for (const s of [lbS1, lbS2]) { add(s, 'quick-swoosh-accent', -24); add(s + 0.28, S.badge, -22); }
  add(lbMarch, S.badge, -14); add(lbS1 + 0.12, 'sweep-small', -30); add(lbAnth, S.pop, -22); add(lbAnth + 0.1, 'sweep-small', -28); add(lbAnth + 0.06, 'sweep-small', -30);
  ev.push(...busyEvents('type', lbV0, lbAnth + 0.1, 47, { gain: -28 }));
  // slide_top: CLAUDE 3 writes on; it slides up as the others drop (swoosh); THE LANDING (designed: swell, the ding, a dry body, the sparkle tail)
  add(lbClaude[1], S.write, -14); add(lbSl, 'whoosh-air', -20);
  add(lbLand - 0.05, 'quick-swoosh-accent', -18); add(lbLand, 'correct-ding', lbLv('correct-ding', -22)); add(lbLand + 0.005, 'drum-impact-subtle', -14); add(lbLand + 0.12, 'sparkle-magic', lbLv('sparkle-magic', -30));
  // small_print: the host pops up, the flick, the catch (a pin tap + paper), TIME, c4 looks up, c1's head scratch, the host sinks
  add(lbRel + 0.06, 'whoosh-air', -12); add(lbThrow - 0.04, 'quick-swoosh-accent', -20); add(lbCatch, 'metal-tap-pin', lbLv('metal-tap-pin', -29)); add(lbCatch + 0.02, 'paper-flick', -22);
  add(lbTime, S.write, -18); add(lbTime + 0.12, S.badge, -14); add(LB_T.c4up, 'quick-swoosh-accent', -28); add(LB_T.scratch, 'sweep-small', -28);
  add(lbRel + HOSTS.small_print.tOut, 'whoosh-air', -20); ev.push(...busyEvents('type', lbRel, LB_T.c4up, 43, { gain: -30 }));
  // team_cheer: Dario's chin, the fists, Daniela's eyebrows... THE SILENT CHEER (foley only, owner's script: "cheers in silence"), Dario's laugh, Daniela's nod
  add(LB_T.chin, 'sweep-small', -28); add(lbMost + 1.4, 'sweep-small', -30); add(LB_T.fists, 'sweep-small', -26); add(LB_T.fists - 0.25, 'sweep-small', -30);
  ev.push(...reactEvents([...LB_C1R, ...LB_DANR, ...LB_DARR].filter(r => r[0] === 'cheer')));
  add(LB_T.dlaugh, 'sweep-small', -28); add(LB_T.dnod, 'sweep-small', -30);
  // the gag, ~8 dB under: c2's throw, the plane sticks in the plant (paper + leaves), the plant swings, her sigh (gap after "charts,")
  add(lbThrowC2, 'quick-swoosh-accent', -24 + gB); add(lbStick, 'paper-flick', -20 + gB); add(lbStick + 0.03, 'papers-moving', -26 + gB);
  ev.push(...voxEvents(LB_C2R.slice(1), 'f', -24 + gB));
  // two_below: the two slots shudder + down-arrows pop, c1 turns and nods, the up-arrow, Dario's nod, Daniela's "mm-hmm" (gap after "front.")
  lbDown.forEach((d, i) => { add(d, 'drum-impact-subtle', -26); add(d + 0.02, S.pop, -20 - i); });
  add(LB_T.c1turn + 0.1, 'sweep-small', -28); add(lbUp, S.pop, -16); add(lbUp + 0.02, 'sparkle-arcade', lbLv('sparkle-arcade', -34)); add(LB_T.dnod2, 'sweep-small', -30);
  ev.push(...voxEvents(LB_DANR.slice(4), 'f'));
});

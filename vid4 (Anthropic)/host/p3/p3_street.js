// Part 3 block F: STREET (slide:tv_court .. value_18), script shot a3_18b ({serious}, {aim: intrigue}), script v2.3 / Kai's final voice
// (restaged 30 Nov for the new line "By December, reports say new investors are lining up, led by Menlo Ventures. At their price, Anthropic
// would be worth about eighteen billion. That's more than triple the New York Times' February estimate."). Edit ONLY this file for these
// views; every top-level name starts with ws. The trading floor (kit_b/places.js `trading`), November -> December 2023, and (menlo_queue)
// the line at a door. No host, no background gag, no emotion sound on SBF: he is the faceless silhouette, only inside the TV, never named
// on screen. Traders and investors are generic unnamed people.
// The TV is the place's RIGHT wall TV (tv2, x 1420-1640): framed against the room's right wall, the counter (top right) sits over bare wall
// above the door in every TV view (the left TV's mediums put the counter over the dark split-flap board, where its ink vanishes).
//   tv_court    medium (hand-held) on the TV over the far desk row: the news shows a courthouse, press flashes pop on its steps; F3 stops
//               typing and turns to watch, F4 types on; NOVEMBER 2023 on the wall above the door on "November".
//   verdict     the TV fills the frame: a courtroom; the judge's sleeve brings the gavel down on "convicts" (camera jolt), the news strip
//               slides in with CONVICTED, the faceless silhouette's head drops, "· 7 COUNTS" pops on "seven".
//   ftx_dark    medium on the TV: the news cuts to footage of Part 2's dark FTX floor (state 'dark', taped BANKRUPT door, the chair, the
//               pie screen out), letterboxed; the strip swaps to FTX on "FTX's"; F4 stops typing and looks up, F3 shakes his head.
//   slice_glow  the twist, the TV close again: the footage pushes in on the dead pie screen; on "twist" it flickers back on (Part 2's split
//               grey FTX slice); on "slice" the halves snap back together, on "bought" the coral floods back, on "keeps" it glows and swells.
//   desk_wide   the whole floor (hand-held): on "gaining value" every desk screen flips red -> green in a wave left to right, the left TV's
//               chart turns up; the traders react (brows up, a point at a screen, a nod), one "ahh" in the gap after "value."; DECEMBER 2023
//               on "December"; N1 winds up in the pause after "December," and his newspaper lands on the near desk ON "reports", then he
//               points at it (no tag here: "reports" falls 0.6 s before the cut; REPORTED labels the paper in value_18, as the script has it).
//   menlo_queue the approved sketch's room (still 119.4: a lavender wall of green market screens, a door on the right, the line left of it),
//               drawn as its own room by the door (the kit's trading floor has the far-desk traders standing exactly where the line would
//               stand: every staging there put an investor over a trader's head). Three investors wait with giant cheques; two more step into
//               line on "lining up" (one turns to look back at them); the lead looks back smugly on "led by", MENLO VENTURES points at him on
//               "Menlo"; the newest's shoulders drop with a sigh in the gap after "Ventures."; on "their price" the lead holds his cheque up to
//               the door's window; on "Anthropic" the door opens a crack (warm light), ANTHROPIC points at it, the line looks; on "worth"
//               it swings wider and the lead steps up.
//   value_18    top-down on the near desk: the newspaper N1 tossed (headline ANTHROPIC, REPORTED points at its masthead); ~$18 BILLION slaps
//               on on "eighteen", N1's finger taps it on "bil-lion"; the counter writes $18,000,000,000 (p3.js T18B); in the pause after
//               "billion." the new value is circled with a sparkle (the block's designed hit, a small jolt, kept to the end of Part 3); on
//               "That's" N1 drags Part 2's New York Times in beside it (scribbled masthead, ~$5B on its headline band), ×3 writes between
//               the two figures on "triple", NEW YORK TIMES points at it on "New York Times'", FEB 2023 under it on "February".
// Word times: timeline.js WORDS. Kai's audio was measured (30 Nov) where the stamps drift: "November" is heard ~0.2 s after its stamp,
// "twist" ~0.15 s, "seven" ~0.1 s; "eighteen" is heard 138.03-138.69 and "billion." 138.82-139.28 (stamps 137.77 / 138.19-138.99), then
// silence to "That's" at 139.79. The offsets below put each beat on the word as heard.

// ---------- the voice: every time below comes from these words ----------
const wsA = 'a3_18b';
const wsNov = wd('November', V0('tv_court') - 0.3)[1], wsConv = wd('convicts', V0('verdict') - 0.1), wsSev = wd('seven', wsConv[1])[1];
const wsFtx = wd("FTX's", V0('ftx_dark') - 0.1)[1], wsColl = wd('collapse.', wsFtx);
const wsTw = wd('twist.', V0('slice_glow')), wsSl = wd('slice', wsTw[2])[1], wsBo = wd('bought', wsSl)[1], wsKe = wd('keeps', wsBo)[1];
const wsGain = T(wsA, 'gaining value'), wsVal = wd('value.', wsGain), wsDec = wd('December,', wsVal[2])[1], wsRep = wd('reports', wsDec)[1];
// menlo_queue
const wsNew = T(wsA, 'new investors'), wsLin = wd('lining', wsNew)[1], wsUp = wd('up,', wsLin), wsLed = wd('led', wsUp[1])[1], wsMen = wd('Menlo', wsLed)[1];
const wsVen = wd('Ventures.', wsMen), wsAt = wd('At', wsVen[1])[1], wsPri = wd('price,', wsAt), wsAnt = wd('Anthropic', wsPri[1])[1], wsWor = wd('worth', wsAnt)[1];
// value_18
const wsEig = wd('eighteen', V0('value_18') - 0.1), wsBil = wd('billion.', wsEig[1]), wsThat = wd("That's", wsBil[2])[1], wsTri = wd('triple', wsThat)[1];
const wsNY = wd('New', wsTri)[1], wsFeb = wd('February', wsNY)[1];
// beats (s), all from the words above
const wsK = {
  // tv_court: press flashes on the courthouse steps; F3 stops typing and turns to the TV; his eyebrows go up at the end
  flash: [V0('tv_court') + 0.14, wsNov + 0.62, V1('tv_court') - 0.42], f3tv: V0('tv_court') + 0.3, f3raise: V1('tv_court') - 0.72, nov: wsNov + 0.2,
  // verdict: the gavel winds up, strikes on "convicts", the strip slides in, CONVICTED, the silhouette's head drops, 7 COUNTS
  wind: wsConv[1] - 0.2, strike: wsConv[1] + 0.05, strip: wsConv[1] + 0.2, conv: wsConv[1] + 0.3, slump: wsConv[2] + 0.12, seven: wsSev + 0.1,
  // ftx_dark: F4 stops typing and looks up, FTX replaces the strip's words, F3 shakes his head after "collapse"
  f4up: V0('ftx_dark') + 0.22, ftx: wsFtx + 0.02, shake: wsColl[1] + 0.1,
  // slice_glow: the pie screen flickers back on (twist), mends (slice), colour back (bought), glows (keeps)
  on: wsTw[1] + 0.14, mend: wsSl + 0.04, col: wsBo + 0.02, glow: wsKe + 0.02,
  // desk_wide: the flip wave, reactions, the "ahh" (gap after "value."), the wind-up in the pause after "December,", the paper lands ON
  // "reports" (heard 131.09), his finger comes down on it
  flip: wsGain + 0.07, ooh: wsVal[2] + 0.08, wind2: wsRep - 0.36, rel: wsRep - 0.17, land: wsRep + 0.03, point: wsRep + 0.3,
  // value_18: the cue slaps on the heard "eigh-", two taps on "bil-lion", the designed hit in the pause after "billion." (heard end 139.28),
  // the hand fetches the NYT and drags it in on "That's", lets go, ×3 on "triple", the tags on their words
  slap: wsEig[1] + 0.25, tap: wsBil[2] - 0.14, tap2: wsBil[2] + 0.03, hit: wsBil[2] + 0.33,
  fetch: wsBil[2] + 0.5, drag: wsThat + 0.06, let: wsThat + 0.44, x3: wsTri + 0.06, nyt: wsNY + 0.02, feb: wsFeb + 0.02 };
// ---------- the traders (unnamed, generic; block-local looks) ----------
Object.assign(CAST, {
  wsF1: { skin: '#F2C7A5', hair: '#3B2A20', top: '#5E7A9A', tie: '#F7B32B', legs: '#4A4A57' }, wsF2: { skin: '#8D5A3B', hair: '#1E1717', top: '#E9C58F', legs: '#3E3A52' },
  wsF3: { skin: '#C68A5E', top: '#3C4A6B', tie: '#F26B5B', legs: '#3C4A6B' }, wsF4: { skin: '#F5CBA7', hair: '#D8C08E', top: '#8A3B22', tie: '#FFFFFF', legs: '#4A4A57' },
  wsN1: { skin: '#B87452', hair: '#2B1E1A', top: '#4A4A57', tie: '#8FD1B0', legs: '#4A4A57' } });
Object.assign(CASTDEF, { wsF1: { outfit: 'suit', hair: 'short' }, wsF2: { outfit: 'sweater', hair: 'bun', build: 'petite' }, wsF3: { outfit: 'suit', hair: 'none', beard: true },
  wsF4: { outfit: 'suit', hair: 'long', build: 'petite' }, wsN1: { outfit: 'suit', hair: 'short' } });
const WS_SEED = { wsF1: 471, wsF2: 472, wsF3: 473, wsF4: 474, wsN1: 475, wsI1: 481, wsI2: 482, wsI3: 483, wsI4: 484, wsI5: 485 }, WS_FAR = ['wsF1', 'wsF2', 'wsF3', 'wsF4'];
// marks: the far row stands behind the far desk (y 742, the place's own trader height), N1 on the floor in front of it, right of the near desk.
// They stand in the gaps between the far desk's screens (the place's own trader marks 450 / 750 / 1200 / 1500), so no screen hides a face;
// tv_court (x 1108-1832) holds F3 and F4 wholly, ftx_dark (x 1292-1840) holds F4 and leaves F3 wholly out.
const WS_FH = exH(742), WS_M = { wsF1: [450, 742, WS_FH], wsF2: [750, 742, WS_FH], wsF3: [1200, 742, WS_FH], wsF4: [1500, 742, WS_FH], wsN1: [960, 912, 440] };
const wsP = k => P2(...WS_M[k], k), wsPPL = () => ['wsF1', 'wsF2', 'wsN1', 'wsF3', 'wsF4'].map(wsP);
const wsBase = (k, f) => ({ x: WS_M[k][0], y: WS_M[k][1], H: WS_M[k][2], f, look: 0.5, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) });
const wsTyping = (tc, sd, H) => ({ ...busy('type', tc, sd, H), look: 0.5 });
// a story person in passes (Part 2's ggPaint): 'all' minus the arms in S, or 'arms' = only the arms in S; p = performed options
const wsArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function wsPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const L = life(WS_SEED[k], tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => wsArmP(q, S)), armStart: 0, feats: [] }, pal, WS_SEED[k]); return; }
  if (!WS_FAR.includes(k)) shadowE(c, p.x, p.y + 4, 70, 10, 0.1);   // the far row stands behind the far desk: no floor shadow in front of it
  drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !wsArmP(q, S)) } : F, pal, WS_SEED[k]); }
const wsAct = (c, k, o, list, tc) => { const p = perform(o, list, tc); wsPaint(c, k, p, tc); return p; };

// F1, F2: only seen in desk_wide. Typing, then the wave reaches their screens: eyebrows up; F2 points up at the left TV's line (now green,
// climbing) and goes "ahh" (her hand is raised over the screens, which stand in front of the far row and hide hands at desk height)
const wsF1 = tc => ({ ...wsBase('wsF1', 1), ...(tc < wsK.flip + 0.12 ? wsTyping(tc, 21, WS_FH) : act([[0, 'raised', 'hang'], [0.9, 'smirk', 'chin']], tc - wsK.flip - 0.12)) });
const wsF1R = [['raise', wsK.flip + 0.2, { vox: false }]];
function wsF2(tc) { const b = wsBase('wsF2', -1); reachPose('ws_pt2', b, 'r', [WS_M.wsF2[0] - 110, 498], 'point', 'hang');   // her hand just over her screen's top, clear of her face, pointing left at the left TV's line
  return { ...b, ...(tc < wsK.flip + 0.2 ? wsTyping(tc, 22, WS_FH) : act([[0, 'raised', 'hang'], [0.45, 'excited', 'ws_pt2'], [wsK.ooh - wsK.flip - 0.2, 'excited', 'ws_pt2'], [wsK.ooh - wsK.flip + 0.6, 'thinking', 'chin']], tc - wsK.flip - 0.2)) }; }
const wsF2R = [['raise', wsK.flip + 0.25, { vox: false }]];
// F3: types, stops and turns to the TV (tv_court), eyebrows up; worried through the verdict news, a slow head shake after "collapse";
// on the flip he looks back at his screen, eyebrows up, a nod, then types again
function wsF3(tc) { const b = wsBase('wsF3', 1);
  if (tc < wsK.f3tv) return { ...b, ...wsTyping(tc, 23, WS_FH) };
  if (tc < wsK.flip + 0.35) return { ...b, look: 0.85, ...act([[0, 'thinking', 'type'], [0.01, 'thinking', 'hang'], [V0('ftx_dark') - wsK.f3tv, 'worried', 'crossed']], tc - wsK.f3tv) };
  return { ...b, ...(tc < wsGain + 3.0 ? act([[0, 'raised', 'crossed'], [0.01, 'raised', 'hang'], [1.0, 'smirk', 'hang']], tc - wsK.flip - 0.35) : wsTyping(tc, 23, WS_FH)) }; }
const wsF3R = [['raise', wsK.f3raise, { vox: false }], ['shake', wsK.shake, { D: 0.9 }], ['raise', wsK.flip + 0.4, { vox: false }], ['nod', wsK.ooh + 0.45, { vox: false }]];
// F4 (under the TV): types through tv_court; in ftx_dark stops and turns up to the TV; on the flip turns back to his screen, eyebrows up
function wsF4(tc) { const b = wsBase('wsF4', -1);
  if (tc < wsK.f4up) return { ...b, ...wsTyping(tc, 24, WS_FH) };
  if (tc < wsK.flip + 0.5) return { ...b, ...turnAt(tc, wsK.f4up, -1, 1, 0.8), ...act([[0, 'worried', 'type'], [0.01, 'worried', 'hang']], tc - wsK.f4up) };
  return { ...b, ...turnAt(tc, wsK.flip + 0.5, 1, -1, 0.5), ...(tc < wsGain + 2.6 ? act([[0, 'raised', 'hang'], [1.0, 'grin', 'chin']], tc - wsK.flip - 0.5) : wsTyping(tc, 24, WS_FH)) }; }
const wsF4R = [['raise', wsK.flip + 0.55, { vox: false }]];
// the far row, then the far desk drawn again over them (the place draws its desk in back(), before who.far)
function wsFarRow(c, t) { const tc = twos(t);
  c.save(); c.beginPath(); c.rect(-2000, -2000, 6000, 2000 + 738); c.clip();   // they stand behind the desk: nothing of them (shoes) shows below its bottom edge
  wsAct(c, 'wsF1', wsF1(tc), wsF1R, tc); wsAct(c, 'wsF2', wsF2(tc), wsF2R, tc); wsAct(c, 'wsF3', wsF3(tc), wsF3R, tc); wsAct(c, 'wsF4', wsF4(tc), wsF4R, tc);
  c.restore(); wsDesk(c, t, 'far'); }

// ---------- the desks: the place's own trade desks, drawn again with each screen's own colour (the flip wave in desk_wide) ----------
const WS_GREEN = '#7CC59A', WS_ROWS = { far: [150, 1650, 600, 740, 1310, 0.55], near: [140, 860, 760, 930, 1340, 0.8] };
const wsFlipAt = (row, i) => row === 'far' ? wsK.flip + 0.04 * i : wsK.flip + 0.08 + 0.05 * i;
const wsScreenCol = (t, row, i) => { const f = wsFlipAt(row, i); return t < f ? PB.coral : t < f + 0.07 ? '#FFFFFF' : WS_GREEN; };
function wsDesk(c, t, row) { const [x0, x1, top, bot, sd, s] = WS_ROWS[row], n = Math.max(1, Math.round((x1 - x0) / 150));
  for (let i = 0; i < n; i++) PROPS.monitor(c, x0 + (i + 0.5) * (x1 - x0) / n, top, { seed: sd + i * 3, screen: wsScreenCol(t, row, i), s });
  mshape(c, p => p.rect(x0, top, x1 - x0, bot - top), PT.steel, { seed: sd + 1 }); mshape(c, p => p.rect(x0 - 10, top - 6, x1 - x0 + 20, 16), PT.slate, { seed: sd + 2 }); }
// the left TV: a market line, red and sliding until the wave, then it turns up green
function wsChart(t) { return (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); const up = since(t, wsK.flip, 0.4);
  const P = [0, 1, 2, 3, 4, 5, 6].map(i => [x + 24 + i * (w - 48) / 6, y + h * (0.3 + 0.07 * i) + (i % 2 ? 10 : -6)]);
  if (up < 1) strokePart(c, P, 1, PB.coral, 5);
  if (up > 0) { const Q = [0, 1, 2, 3, 4, 5, 6].map(i => [x + 24 + i * (w - 48) / 6, y + h * (0.78 - 0.1 * i) + (i % 2 ? -8 : 8)]); strokePart(c, Q, E(up), '#2F9E5B', 6);
    if (up >= 1) strokePart(c, [[Q[6][0] - 20, Q[6][1] + 4], Q[6], [Q[6][0] - 4, Q[6][1] + 22]], 1, '#2F9E5B', 6); } }; }

// ---------- the news on the right TV: its picture is drawn on its own 1100 x 700 canvas (5x the screen, so lines read at their normal
// weight in the 5x close-ups) ----------
const WS_TV = [1420, 230, 220, 140], WS_CW = 1100, WS_CH = 700;
const wsTV = t => (c, x, y, w, h) => { c.save(); c.translate(x, y); c.scale(w / WS_CW, h / WS_CH); wsPic(c, t); c.restore(); };
function wsPic(c, t) { if (t < V0('verdict')) wsCourt(c, t); else if (t < V0('ftx_dark')) wsCourtroom(c, t); else if (t < V0('slice_glow')) wsFloor(c, t); else wsSliceFoot(c, t); wsStrip(c, t); }
function wsStar(c, x, y, r, sd, col = PB.marigold) { mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, col, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); }
// the courthouse (a generic classical front: steps, four columns, a door, a pediment with a plain emblem); press flashes from off-picture
function wsCourt(c, t) { c.fillStyle = '#CFE3F1'; c.fillRect(0, 0, WS_CW, WS_CH);
  mshape(c, q => q.rect(-20, 560, WS_CW + 40, 200), '#D8D2C6', { seed: 3401, dx: 0, dy: 0 });
  for (let i = 2; i >= 0; i--) mshape(c, q => q.rect(250 - i * 30, 470 + i * 28, 600 + i * 60, 30), PT.cream, { seed: 3402 + i, dx: 2, dy: 1 });
  mshape(c, q => q.rect(260, 200, 580, 272), '#EFE6D2', { seed: 3406, dx: 3, dy: 2 });
  mshape(c, q => q.rect(505, 330, 90, 140), '#7A6A5A', { seed: 3407, dx: 2, dy: 1 });
  for (const [i, x] of [[0, 290], [1, 395], [2, 650], [3, 755]]) PROPS.column(c, x, 262, 55, 178, { seed: 3410 + i * 4, col: PT.cream });
  mshape(c, q => q.rect(240, 196, 620, 34), PT.cream, { seed: 3430 });
  mshape(c, q => { q.moveTo(225, 200); q.lineTo(550, 88); q.lineTo(875, 200); q.closePath(); }, PT.cream, { seed: 3431 });
  PROPS.seal(c, 550, 158, 28, { seed: 3432 });
  // flashes: a white burst at the picture's edge (photographers off-picture), 0.12 s each
  wsK.flash.forEach((t0, i) => { const d = t - t0; if (d < 0 || d > 0.12) return; const [fx, fy] = [[150, 520], [960, 500], [90, 610]][i], a = 1 - d / 0.12;
    c.save(); c.globalAlpha = 0.8 * a; c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(fx, fy, 190, 0, 7); c.fill(); c.globalAlpha = a; c.beginPath(); c.arc(fx, fy, 60, 0, 7); c.fill(); c.restore();
    wsStar(c, fx, fy, 70 * a + 20, 3435 + i, '#FFFFFF'); }); }
// the courtroom: wood panels, an emblem, the faceless silhouette behind the defence table (left), the judge's bench in front (right) where a
// black sleeve brings the gavel down on its block. The gavel turns about the judge's shoulder, off-picture top right.
const WS_PIV = [1180, 40], WS_BLOCK = [825, 470];
const wsGavelAng = t => { const w = wsK.wind, s = wsK.strike; if (t < w) return 0.42; if (t < s - 0.1) return lerp(0.42, 0.56, E((t - w) / (s - 0.1 - w)));   // the wind-up
  if (t < s) return lerp(0.56, 0, Math.pow((t - (s - 0.1)) / 0.1, 2));                                                                          // the fall (speeding up)
  const d = t - s; return d < 0.2 ? 0.07 * Math.sin(d / 0.2 * Math.PI) : 0; };                                                                 // a small bounce, then rests on the block
function wsCourtroom(c, t) { const tc = twos(t);
  c.fillStyle = '#D7AE7E'; c.fillRect(0, 0, WS_CW, WS_CH); hair(c, q => { for (let x = 75; x < WS_CW; x += 150) { q.moveTo(x, 0); q.lineTo(x, 560); } }, 3440, { ink: '#B88A58', lw: 3 });
  PROPS.seal(c, 550, 118, 70, { seed: 3441 });
  // the silhouette (SBF: faceless, never named); his head drops after "convicts" (no sound from him)
  castFig(c, 'sbf', perform({ x: 270, y: 830, H: 520, f: 1, look: 0.5, pose: 'hang', expr: 'deadpan' }, [['slump', wsK.slump, { D: 1.6 }]], tc), 404, tc);
  mshape(c, q => q.rect(30, 560, 540, 160), PT.woodLt, { seed: 3442 }); mshape(c, q => q.rect(20, 548, 560, 24), PT.wood, { seed: 3443, dx: 2, dy: 1 });
  mshape(c, q => q.rect(600, 505, 520, 220), PT.woodDk, { seed: 3444 }); mshape(c, q => q.rect(590, 495, 540, 26), PT.wood, { seed: 3445, dx: 2, dy: 1 });
  mshape(c, q => q.rect(WS_BLOCK[0] - 80, WS_BLOCK[1], 160, 26), '#8A5A30', { seed: 3446, dx: 2, dy: 1 });   // the sound block
  // the sleeve, the hand and the gavel (handle level, head upright: its end face lands on the block)
  const a = wsGavelAng(t); c.save(); c.translate(WS_PIV[0], WS_PIV[1]); c.rotate(a); c.translate(-WS_PIV[0], -WS_PIV[1]);
  const wr = [965, 418], hd = [WS_BLOCK[0], 418];
  mshape(c, q => { q.moveTo(wr[0] + 20, wr[1]); q.lineTo(hd[0] + 22, hd[1]); }, null, { seed: 3447, lw: 22, ink: PT.woodDk });
  mshape(c, q => { q.moveTo(wr[0] + 20, wr[1]); q.lineTo(hd[0] + 22, hd[1]); }, null, { seed: 3448, lw: 2.6 });
  mshape(c, q => rrect(q, hd[0] - 32, 360, 64, 110, 14), PT.wood, { seed: 3449, dx: 2, dy: 1 });
  mshape(c, q => capsule(q, WS_PIV[0] + 60, WS_PIV[1] - 60, wr[0] + 40, wr[1] - 20, 90, 62), '#2B2B2B', { seed: 3450, dx: 3, dy: 2 });
  mshape(c, q => q.ellipse(wr[0] + 34, wr[1] - 16, 70, 36, -0.9, 0, 7), '#FFFFFF', { seed: 3451, dx: 2, dy: 1, lw: 2.6 });   // the cuff
  mshape(c, q => q.ellipse(wr[0], wr[1], 40, 34, 0, 0, 7), '#E0A27E', { seed: 3452, dx: 2, dy: 1 });
  c.restore();
  // the strike: short ink rays round the contact for 0.3 s
  const d = t - wsK.strike; if (d >= 0 && d < 0.3) { const g = pop(d / 0.15); c.save(); c.strokeStyle = PB.ink; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
    for (const ang of [-2.6, -2.1, -1.0, -0.5]) { const r0 = 90 + 20 * g, r1 = 130 + 40 * g; c.moveTo(WS_BLOCK[0] + Math.cos(ang) * r0, WS_BLOCK[1] + Math.sin(ang) * r0 * 0.6); c.lineTo(WS_BLOCK[0] + Math.cos(ang) * r1, WS_BLOCK[1] + Math.sin(ang) * r1 * 0.6); }
    c.stroke(); c.restore(); } }
// Part 2's exchange at its end (p2_exchange.js): dark, the door taped and BANKRUPT, the chair where it stopped, the pie screen out
const WS_EX = { state: 'dark', taped: true, sign: 'BANKRUPT', chair: 430 };
// the footage of the whole dark floor (the room x 80-1840, y 150-930), letterboxed
function wsFloor(c, t) { c.fillStyle = '#121010'; c.fillRect(0, 0, WS_CW, WS_CH); const s = WS_CW / 1760, y0 = (WS_CH - 780 * s) / 2;
  c.save(); c.beginPath(); c.rect(0, y0, WS_CW, 780 * s); c.clip(); c.translate(0, y0); c.scale(s, s); c.translate(-80, -150);
  exchangeView(c, t, { far: cc => wsPie(cc, t) }, WS_EX); c.restore(); }
// the footage pushing in on the pie screen (Part 2's pie_crack framing), from the cut to slice_glow; it holds its last framing after it
function wsSliceCam(t) { const p = E(clamp((t - V0('slice_glow')) / (V1('slice_glow') - V0('slice_glow')))), Wc = lerp(560, 470, p), Hc = Wc * WS_CH / WS_CW;
  return { Wc, Hc, x0: 760 - Wc / 2, y0: Math.max(150, lerp(318, 300, p) - Hc / 2) }; }
function wsSliceFoot(c, t) { const k = wsSliceCam(t), s = WS_CW / k.Wc; c.save(); c.scale(s, s); c.translate(-k.x0, -k.y0); exchangeView(c, t, { far: cc => wsPie(cc, t) }, WS_EX); c.restore(); }
// the news strip: slides in after the strike; CONVICTED (on "convicts"), · 7 COUNTS (on "seven"); both give way to FTX on "FTX's"
const WS_SY = 566, WS_SH = 84;
function wsStrip(c, t) { if (t < wsK.strip) return; const sl = E(clamp((t - wsK.strip) / 0.18));
  c.save(); c.translate(lerp(-WS_CW, 0, sl), 0); mshape(c, q => q.rect(30, WS_SY, WS_CW - 60, WS_SH), '#FFFFFF', { seed: 3460, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => q.rect(30, WS_SY, 110, WS_SH), PB.coral, { seed: 3461, dx: 2, dy: 1, lw: 3 }); c.restore();
  const by = WS_SY + WS_SH * 0.74, sz = 58, x1 = 170, x2 = x1 + textW(c, 'CONVICTED  ', sz), out = t < wsK.ftx ? 1 : 1 - E((t - wsK.ftx) / 0.12);
  const word = (t0, x, s, sd, col) => popIn(c, t, t0, x, by, q => { q.scale(out, out); mtext(q, s, 0, 0, sz, col, { align: 'left', seed: sd }); }, { dur: 0.25 });
  if (out > 0) { word(wsK.conv, x1, 'CONVICTED', 3462, null); word(wsK.seven, x2, '·  7 COUNTS', 3463, PB.coral); }
  popIn(c, t, wsK.ftx + 0.1, x1, by, q => mtext(q, 'FTX', 0, 0, sz, PB.coral, { align: 'left', seed: 3464 }), { dur: 0.25 }); }
// the pie screen (Part 1-2's: p2_exchange.js ex2Pie geometry, slices and labels). Off until "twist"; it flickers on showing Part 2's last
// look (the coral slice split down its middle and gone grey); on "slice" the halves snap together and the crack fades; on "bought" the coral
// floods back; from "keeps" it glows and swells in slow beats (the slice gaining value). The scribble-out of Part 2 was our marker, not
// the screen's picture, so the relit screen shows no scribble.
const WSP = { x: 650, y: 200, w: 220, h: 160, cx: 720, cy: 282, r: 52 }, WSA0 = -Math.PI / 2, WSA1 = WSA0 + Math.PI * 2 * 500 / 580, WSAM = (WSA0 + WSA1) / 2;
const WSP0 = [WSP.cx + Math.cos(WSAM) * 6, WSP.cy + Math.sin(WSAM) * 6];
const WSZ = [0, 1, 2, 3, 4, 5, 6].map(k => { const u = k / 6, a = k === 0 || k === 6 ? 0 : (k % 2 ? 5 : -5); return [WSP0[0] + Math.cos(WSAM) * WSP.r * u - Math.sin(WSAM) * a, WSP0[1] + Math.sin(WSAM) * WSP.r * u + Math.cos(WSAM) * a]; });
const wsLit = t => { const d = t - wsK.on; return d < 0 ? 0 : d < 0.07 ? 0.4 : d < 0.15 ? 0 : d < 0.22 ? 0.75 : 1; };
const wsBeat = t => { const d = t - wsK.glow; if (d < 0) return 0; const ph = (d % 0.9) / 0.9; return E(clamp(d / 0.3)) * (0.55 + 0.45 * Math.exp(-ph * 5)); };   // a slow heartbeat glow
function wsPie(c, t) { const lit = wsLit(t), { x, y, w, h, cx, cy, r } = WSP; if (lit <= 0) return;   // off: the place's own off screen shows
  const g = wsBeat(t), halo = 0.28 * lit + 0.3 * g;
  c.save(); for (let k = 5; k >= 1; k--) { c.globalAlpha = halo * 0.2; c.fillStyle = k > 2 ? '#FFF6D8' : '#FFD9A8'; c.beginPath(); rrect(c, x - k * 9, y - k * 9, w + k * 18, h + k * 18, 14 + k * 6); c.fill(); } c.restore();
  mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: 1618 });                                                           // the screen's frame (the place's own)
  c.save(); c.fillStyle = '#FFFFFF'; c.fillRect(x + 8, y + 8, w - 16, h - 16); c.restore();
  const split = 1 - snap(t, wsK.mend, 0.16), grey = 0.78 * (1 - E(clamp((t - wsK.col) / 0.45))), col = hexMix(PB.coral, PT.steelDk, grey), sw = 1 + 0.07 * g;
  c.save(); c.translate(WSP0[0], WSP0[1]); c.scale(sw, sw); c.translate(-WSP0[0], -WSP0[1]);
  if (split > 0.01) for (const [a0, a1, sd] of [[WSA0, WSAM, 1611], [WSAM, WSA1, 1612]]) { const dm = (a0 + a1) / 2, sx = Math.cos(dm) * 5 * split, sy = Math.sin(dm) * 5 * split, Q = WSZ.map(([px, py]) => [px + sx, py + sy]);
    mshape(c, p => { if (a0 === WSA0) { p.moveTo(Q[0][0], Q[0][1]); p.arc(WSP0[0] + sx, WSP0[1] + sy, r, a0, a1); for (let i = 5; i >= 0; i--) p.lineTo(Q[i][0], Q[i][1]); }
      else { p.moveTo(Q[0][0], Q[0][1]); for (let i = 1; i <= 6; i++) p.lineTo(Q[i][0], Q[i][1]); p.arc(WSP0[0] + sx, WSP0[1] + sy, r, a0, a1); } p.closePath(); }, col, { seed: sd, dx: 2, dy: 1, lw: 3 }); }
  else { mshape(c, p => { p.moveTo(WSP0[0], WSP0[1]); p.arc(WSP0[0], WSP0[1], r, WSA0, WSA1); p.closePath(); }, col, { seed: 1611, dx: 2, dy: 1, lw: 3 });
    const k = 1 - since(t, wsK.mend + 0.16, 0.3); if (k > 0) { c.save(); c.globalAlpha = k; strokePart(c, WSZ, 1, PB.ink, 3); c.restore(); } }   // the seam fades
  c.restore();
  mshape(c, p => { p.moveTo(cx, cy); p.arc(cx, cy, r, WSA1, Math.PI * 1.5); p.closePath(); }, PB.marigold, { seed: 1610, dx: 2, dy: 1, lw: 3 });
  mtext(c, 'FTX', x + 166, y + 74, 26, PB.coral, { seed: 1615 }); mtext(c, '$500M', x + 166, y + 108, 24, PB.coral, { seed: 1616 });
  if (g > 0) [[cx - 66, cy - 48, 17], [cx + 54, cy - 60, 13], [cx - 60, cy + 54, 13]].forEach(([sx, sy, rr], i) => { const s = clamp(g - 0.4) / 0.6; if (s > 0.05) wsStar(c, sx, sy, rr * s, 3470 + i); });
  if (lit < 1) { c.save(); c.globalAlpha = 0.85 * (1 - lit); c.fillStyle = PT.slate; c.fillRect(x + 8, y + 8, w - 16, h - 16); c.restore(); } }

// ---------- N1 and his newspaper (desk_wide): held folded at his side; he winds up in the pause after "December,", the paper lands on the
// near desk ON "reports" and his finger comes down on it and stays there to the cut ----------
const WS_LAND = [800, 748];   // where the paper lands on the near desk's top (its right end, in front of the last screen's stand)
const wsN1B = () => wsBase('wsN1', -1);
const WS_N1R = handOf('wsN1', { ...wsBase('wsN1', -1), pose: 'hang' }, 'r');
function wsPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
// the wind-up, the throw's follow-through, then his hand goes after the paper and his finger lands on it (the last key)
const wsN1Hand = tc => wsPath(tc, [[0, WS_N1R], [wsK.wind2, [WS_M.wsN1[0] - 30, 600], 0.16], [wsK.rel - 0.07, [WS_M.wsN1[0] - 120, 650], 0.07], [wsK.rel + 0.1, [WS_LAND[0] + 17, WS_LAND[1] - 16], 0.32]]);
function wsN1O(tc) { const b = wsN1B(); reachPose('ws_n1', b, 'r', wsN1Hand(tc), tc >= wsK.point - 0.12 ? 'point' : tc >= wsK.rel ? 'open' : 'fist', 'hang');
  return { ...b, pose: 'ws_n1', pose2: 'ws_n1', pb: 1, look: tc < wsK.wind2 ? 0.2 : 0.65, expr: tc < wsK.flip + 0.3 ? 'thinking' : tc < wsK.wind2 ? 'raised' : 'smirk' }; }
const wsN1R = [['raise', wsK.flip + 0.3, { vox: false }]];
// the folded paper seen face-on (sy 1) or lying flat (sy small): x, y = its centre
function wsFolded(c, x, y, rot, sy) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(1, Math.max(0.12, sy));
  mshape(c, q => q.rect(-56, -40, 112, 80), '#F4F1E8', { seed: 3480, dx: 2, dy: 1, lw: 2.6 });
  if (sy > 0.4) { mshape(c, q => { q.moveTo(-40, -24); for (let i = 1; i <= 10; i++) q.lineTo(-40 + i * 8, -24 + (i % 2 ? -5 : 4)); }, null, { seed: 3481, lw: 3 });
    mshape(c, q => { for (let i = 0; i < 4; i++) { q.moveTo(-42, -2 + i * 12); q.lineTo(42 - (i % 2) * 18, -2 + i * 12); } }, null, { seed: 3482, lw: 1.8, ink: '#B9AE99' }); }
  c.restore(); }
// where the paper is: in his hand (hanging from his fist), flying (from the release to the desk, turning flat), lying on the desk
function wsPaperAt(tc) { if (tc < wsK.rel) { const h = wsN1Hand(tc), k = clamp((tc - wsK.wind2) / 0.2); return { x: h[0] - 6, y: h[1] + 34, rot: -0.15 - 0.4 * k, sy: 1, by: 'n1' }; }
  if (tc < wsK.land) { const h = wsN1Hand(wsK.rel), u = (tc - wsK.rel) / (wsK.land - wsK.rel), x = lerp(h[0] - 6, WS_LAND[0], u), y = lerp(h[1] + 34, WS_LAND[1], u) - Math.sin(u * Math.PI) * 50;
    return { x, y: y - 2 * u, rot: lerp(-0.55, 0, u), sy: lerp(1, 0.2, u * u), by: null }; }
  return { x: WS_LAND[0], y: WS_LAND[1] - 2, rot: 0, sy: 0.2, by: null }; }
function wsNear(c, t) { const tc = twos(t); wsDesk(c, t, 'near'); if (!castOn('wsN1')) return;
  const pp = wsPaperAt(tc), p = perform(wsN1O(tc), wsN1R, tc);
  if (pp.by === 'n1') { wsPaint(c, 'wsN1', p, tc, 'all', ['r']); wsFolded(c, pp.x, pp.y, pp.rot, pp.sy); wsPaint(c, 'wsN1', p, tc, 'arms', ['r']); }
  else { wsFolded(c, pp.x, pp.y, pp.rot, pp.sy); wsPaint(c, 'wsN1', p, tc); } }

// ---------- the room ----------
const WS_O = { traders: [], mail: false, tone: 'red' };   // the place's own traders off (ours act), no mailbox (it sat behind F4)
const wsRoom = (c, t) => drawPlace(c, 'trading', t, { ...WS_O, tvDraw: wsChart(t), tv2Draw: wsTV(t) }, { far: cc => wsFarRow(cc, t), near: cc => wsNear(cc, t) });

// ---------- menlo_queue: the approved sketch's room by the door (still 119.4): a lavender wall of green market screens, the door on the right ----------
const WSQ = { peek: V0('menlo_queue') + 0.15, in4: wsNew + 0.25, at4: wsUp[1] + 0.08, in5: wsLin - 0.25, at5: wsUp[2] + 0.12,
  back3: wsLin + 0.05, fwd3: wsLed - 0.05, smug: wsLed + 0.05, tag: wsMen + 0.03, unsmug: wsVen[2] + 0.12,
  sigh: wsVen[2] + 0.3, raise: wsPri[1] - 0.1, crane: wsPri[1] + 0.15,
  door: wsAnt + 0.03, atag: wsAnt + 0.1, look: wsAnt + 0.2, wide: wsWor + 0.03, step: wsWor + 0.05 };
// the investors (unnamed, generic; no likenesses, no logos: MENLO VENTURES is only a pointer tag on the lead)
Object.assign(CAST, {
  wsI1: { skin: '#C68A5E', hair: '#2B1E1A', top: '#2F4A7A', tie: '#2E8B8B', legs: '#2F4A7A' }, wsI2: { skin: '#F5CBA7', hair: '#D8C08E', top: '#9B8BC4', legs: '#4A4A57' },
  wsI3: { skin: '#8D5A3B', top: '#F7B32B', legs: '#3E3A52' }, wsI4: { skin: '#F2C7A5', hair: '#6B4A2E', top: '#F26B5B', legs: '#4A4A57' },
  wsI5: { skin: '#B87452', hair: '#1E1717', top: '#4A4A57', tie: '#F7B32B', legs: '#4A4A57' } });
Object.assign(CASTDEF, { wsI1: { outfit: 'suit', hair: 'short' }, wsI2: { outfit: 'dress', hair: 'long', build: 'petite' }, wsI3: { outfit: 'sweater', hair: 'none', beard: true },
  wsI4: { outfit: 'sweater', hair: 'short', glasses: true }, wsI5: { outfit: 'suit', hair: 'bun', build: 'petite' } });
// marks: a line receding to the door (the lead nearest it, the newest nearest us), 180 px apart, so no two touch (cheques included)
const WS_Q = { wsI1: [1300, 820, 375], wsI2: [1105, 835, 360], wsI3: [910, 850, 390], wsI4: [715, 865, 385], wsI5: [520, 880, 370] };
const WS_QIN = { wsI4: [250, 'in4', 'at4'], wsI5: [60, 'in5', 'at5'] };   // the two who step into line: from off the left edge
const WS_CHQ = { wsI1: [PB.teal, 3670], wsI2: [PB.lavender, 3675], wsI3: [PB.marigold, 3680], wsI4: [PB.coral, 3685], wsI5: [PB.mint, 3690] };
POSE.ws_chq = { l: [0, 0.22, 'fist'], r: [0, 0.22, 'fist'] };                  // a giant cheque held at the waist, a fist on each end (arms near straight: no elbows out)
const WS_DOOR = { x: 1390, y: 380, w: 180, h: 360 };                          // the door leaf, hinged on its right edge (it swings in)
const WS_WIN = [WS_DOOR.x + 40, 460];                                         // where the lead holds his cheque up: the door's window
// x of a person at time tc (the two newcomers walk in), and their walk
function wsQx(k, tc) { const m = WS_Q[k], w = WS_QIN[k]; if (k === 'wsI1') return m[0] + 25 * E(clamp((tc - WSQ.step) / 0.3));
  if (!w) return m[0]; return walkAt(tc, { x0: w[0], x1: m[0], t0: WSQ[w[1]], t1: WSQ[w[2]], H: m[2], stride: m[2] * 0.42 }).x; }
const wsTip = (tc, t0, D = 0.7) => { const d = tc - t0; return d < 0 || d > D ? 0 : Math.sin(d / D * Math.PI); };   // up on the toes and back
function wsInv(k, tc) { const m = WS_Q[k], H = m[2], o = { x: wsQx(k, tc), y: m[1], H, f: 1, look: 0.7, expr: 'deadpan', ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}), pose: 'ws_chq', pose2: 'ws_chq', pb: 1 };
  const w = WS_QIN[k]; if (w) { const wk = walkAt(tc, { x0: w[0], x1: m[0], t0: WSQ[w[1]], t1: WSQ[w[2]], H, stride: H * 0.42 }); if (wk.moving) Object.assign(o, { hop: wk.bob, rot: wk.rot, walk: wk.ph, expr: 'raised' }); }
  const lookDoor = tc >= WSQ.look ? 1 : null;
  if (k === 'wsI1') { o.expr = 'smirk'; if (tc >= WSQ.smug && tc < WSQ.unsmug) Object.assign(o, { look: -0.8, expr: 'proud', hop: -0.012 * H * snap(tc, WSQ.smug) });   // looks back down the line, pleased to be first
    if (tc >= WSQ.raise) { reachPose('ws_up1', o, 'r', WS_WIN, 'fist', 'hang'); Object.assign(o, { ...act([[0, 'smirk', 'ws_chq'], [0.001, 'thinking', 'ws_up1']], tc - WSQ.raise), look: 1 }); }
    if (tc >= WSQ.step && tc < WSQ.step + 0.3) Object.assign(o, { walk: (o.x - WS_Q.wsI1[0]) / (H * 0.42) * Math.PI, hop: -0.01 * H * Math.sin((tc - WSQ.step) / 0.3 * Math.PI) }); }
  if (k === 'wsI2') { o.expr = 'thinking'; o.hop = -0.035 * H * (wsTip(tc, WSQ.peek, 0.8) + wsTip(tc, WSQ.crane, 0.7)); if (tc >= WSQ.peek && tc < WSQ.peek + 0.8 || tc >= WSQ.crane) o.look = 1; }
  if (k === 'wsI3') { const back = tc >= WSQ.back3 && tc < WSQ.fwd3; Object.assign(o, back ? { ...turnAt(tc, WSQ.back3, 1, -1, 0.6), expr: 'raised' } : tc >= WSQ.fwd3 ? turnAt(tc, WSQ.fwd3, -1, 1, 0.7) : {});
    if (tc >= WSQ.crane) o.hop = -0.02 * H * wsTip(tc, WSQ.crane, 0.6); }
  if (k === 'wsI5' && !o.walk) o.expr = 'thinking';
  if (lookDoor != null && k !== 'wsI1') o.look = lookDoor;
  return o; }
// the newest's shoulders drop with his sigh (the gap after "Ventures."); each looks up at the door as it opens (eyebrows, a small lift), front to back
const WS_QR = { wsI1: [], wsI2: [['raise', WSQ.look, { vox: false }]], wsI3: [['raise', WSQ.look + 0.08, { vox: false }]], wsI4: [['slump', WSQ.sigh, { vox: false }], ['raise', WSQ.look + 0.16, { vox: false }]], wsI5: [['raise', WSQ.look + 0.24, { vox: false }]] };
const WS_QPPL = t => ['wsI1', 'wsI2', 'wsI3', 'wsI4', 'wsI5'].map(k => P2(wsQx(k, twos(t)), WS_Q[k][1], WS_Q[k][2], k));
// the cheque rides the near (right) hand: centred between the fists while held in front, up by its lower corner at the window once raised
const wsChqW = k => { const H = WS_Q[k][2], b = { x: 0, y: 0, H, f: 1, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}), pose: 'ws_chq' }; return Math.abs(handOf(k, b, 'r')[0] - handOf(k, b, 'l')[0]) + 0.12 * H; };   // the fists sit 0.06 H in from its ends
function wsChqAt(k, p, tc) { const R = handOf(k, p, 'r'), w = wsChqW(k), h = 0.16 * p.H, f = p.f || 1, held = [R[0] - f * (w / 2 - 0.06 * p.H), R[1], 0];
  if (k !== 'wsI1' || tc < WSQ.raise) return [...held, w, h]; const u = E(clamp((tc - WSQ.raise) / 0.35));
  return [lerp(held[0], R[0] + w * 0.36, u), lerp(held[1], R[1] - h * 0.28, u), -0.09 * u, w, h]; }
function wsInvDraw(c, k, tc) { if (!castOn(k)) return; const p = perform(wsInv(k, tc), WS_QR[k], tc), [cx, cy, rot, w, h] = wsChqAt(k, p, tc), [band, sd] = WS_CHQ[k];
  wsPaint(c, k, p, tc, 'all', ['l', 'r']);
  c.save(); c.translate(cx, cy); c.rotate(rot); cheque(c, -w / 2, -h / 2, w, h, null, { band, seed: sd, sign: -100 }); c.restore();
  wsPaint(c, k, p, tc, 'arms', ['l', 'r']); }
// the market screens: a green line climbing on a pale screen, a marigold coin dot in the corner (no letters, no logos); the line's tip ticks
function wsMkt(c, x, y, w, h, sd, t) { PROPS.screen(c, x, y, w, h, { seed: sd, bg: '#EEF8F2', draw: (q, X, Y, W2, H2) => { const r = rng(sd), P = [], tick = Math.floor(ptw(t) * 2 + sd) % 3;
  for (let i = 0; i <= 7; i++) P.push([X + 16 + i * (W2 - 32) / 7, Y + H2 * (0.8 - 0.075 * i) + (r() - 0.5) * 16 + (i === 7 ? -3 * tick : 0)]); strokePart(q, P, 1, '#2F9E5B', 4);
    mshape(q, p => p.arc(X + 16, Y + 16, 9, 0, 7), PB.marigold, { seed: sd + 3, dx: 1, dy: 1, lw: 2 }); } }); }
// the door: opens a crack on "Anthropic", wider on "worth"; warm light through the gap and across the floor
const wsOpen = t => t < WSQ.door ? 0 : t < WSQ.wide ? 0.3 * snapOut(clamp((t - WSQ.door) / 0.4)) : lerp(0.3, 0.55, E(clamp((t - WSQ.wide) / 0.45)));
function wsDoor(c, t) { const { x, y, w, h } = WS_DOOR, o = wsOpen(t), lx = x + w * o, lw = w - w * o, LIGHT = '#FFE6A6';
  mshape(c, q => q.rect(x - 10, y - 10, w + 20, h + 10), PT.slate, { seed: 3650, dx: 2, dy: 1 });
  c.save(); c.fillStyle = o > 0 ? LIGHT : '#6A6276'; c.fillRect(x, y, w, h); c.restore();
  if (o > 0) { c.save(); c.globalAlpha = 0.5 * clamp(o / 0.15); c.fillStyle = LIGHT; c.beginPath(); c.moveTo(x, 740); c.lineTo(lx, 740); c.lineTo(lx + 120 * o, 930); c.lineTo(x - 260 * o, 930); c.closePath(); c.fill();
    for (let k = 1; k <= 3; k++) { c.globalAlpha = 0.12 * clamp(o / 0.15); c.beginPath(); c.rect(x - k * 10, y - k * 10, w * o + k * 20, h + k * 10); c.fill(); } c.restore(); }
  mshape(c, q => q.rect(lx, y, lw, h), '#F2E6CF', { seed: 3651 });
  mshape(c, q => q.rect(lx + lw * 0.2, y + 40, lw * 0.6, h * 0.24), PT.glass, { seed: 3652, dx: 2, dy: 1 });
  mshape(c, q => q.arc(lx + Math.min(26, lw * 0.3), y + h * 0.55, 8, 0, 7), PB.marigold, { seed: 3653, dx: 1, dy: 1, lw: 2.4 }); }
function wsLobby(c, t) { const tc = twos(t); roomShell(c, { wall: '#E4DDF1', floor: '#EEEAF5', floorPat: 'tiles', seed: 3600 });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) wsMkt(c, 200 + i * 240, 205 + r * 140, 200, 110, 3610 + (r * 4 + i) * 5, t);
  wsDoor(c, t);
  ['wsI1', 'wsI2', 'wsI3', 'wsI4', 'wsI5'].forEach(k => wsInvDraw(c, k, tc)); }

// ---------- value_18: top-down on the near desk ----------
// an arm seen from above (Part 2's ggTopArm): the hand at (hx, hy), the sleeve running off toward angle ang; shape flat|grip|fist|point
function wsTopArm(c, k, hx, hy, ang, shape, seed, side = 1) { const P = CAST[k], ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1300, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'point') fing(6 * side, 50, 0);
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 });
  if (shape === 'fist' || shape === 'point') mshape(c, q => { for (const d of [-16, 0, 16]) { const bx = hx + fx * 24 + nx * d, by = hy + fy * 24 + ny * d; q.moveTo(bx + ux * 8, by + uy * 8); q.lineTo(bx - ux * 4, by - uy * 4); } }, null, { seed: seed + 4, lw: 2 }); }
// the December paper from above: a scribbled masthead (no letters, no real paper), rules, the headline ANTHROPIC, a blank band where the
// cue lands (local y -25..60), then a photo box and text lines. (x, y) = its centre
const WSN = { x: 700, y: 600, w: 620, h: 430, rot: -0.04 };
const wsNP = (lx, ly) => [WSN.x + lx * Math.cos(WSN.rot) - ly * Math.sin(WSN.rot), WSN.y + lx * Math.sin(WSN.rot) + ly * Math.cos(WSN.rot)];   // a point on the paper -> page
function wsNews(c) { const { w, h } = WSN, x0 = -w / 2, y0 = -h / 2; c.save(); c.translate(WSN.x, WSN.y); c.rotate(WSN.rot);
  mshape(c, q => q.rect(x0, y0, w, h), '#F4F1E8', { seed: 3490, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => { q.moveTo(-160, y0 + 42); for (let i = 1; i <= 32; i++) q.lineTo(-160 + i * 10, y0 + 42 + (i % 2 ? -14 : 12) + Math.sin(i * 1.7) * 3); }, null, { seed: 3491, lw: 5 });
  mshape(c, q => { q.moveTo(x0 + 22, y0 + 72); q.lineTo(-x0 - 22, y0 + 72); q.moveTo(x0 + 22, y0 + 81); q.lineTo(-x0 - 22, y0 + 81); }, null, { seed: 3492, lw: 2.4 });
  mtext(c, 'ANTHROPIC', x0 + 34, y0 + 142, 58, null, { align: 'left', seed: 3493, lw: 3 });
  mshape(c, q => q.rect(-x0 - 200, y0 + 298, 170, 104), '#D9D4C7', { seed: 3494, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(-x0 - 200, y0 + 298); q.lineTo(-x0 - 30, y0 + 402); q.moveTo(-x0 - 30, y0 + 298); q.lineTo(-x0 - 200, y0 + 402); }, null, { seed: 3495, lw: 1.8, ink: '#B9AE99' });
  mshape(c, q => { for (let i = 0; i < 5; i++) { const yy = y0 + 312 + i * 18; q.moveTo(x0 + 34, yy); q.lineTo(-x0 - 226 - (i % 3) * 26, yy); } }, null, { seed: 3496, lw: 2, ink: '#B9AE99' });
  c.restore(); }
// Part 2's New York Times (p2_google.js ggNews: scribbled masthead, no letters; the figure on its headline band), here with its ~$5B
// printed on the band in the look Part 2 gave it (a coral figure on a marigold swipe); 500 x 360 face scaled s, centred on (x, y)
function wsNyt(c, x, y, rot, s) { const w = 500, h = 360, x0 = -w / 2, y0 = -h / 2, col = '#F4F1E8', sd = 3700; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => q.rect(x0, y0, w, h), col, { seed: sd, dx: 3, dy: 2, lw: 3 / s * 0.9 });
  mshape(c, q => { q.moveTo(x0 + 120, y0 + 40); for (let i = 1; i <= 26; i++) q.lineTo(x0 + 120 + i * 10, y0 + 40 + (i % 2 ? -13 : 11) + Math.sin(i * 1.7) * 3); }, null, { seed: sd + 1, lw: 4.5 });
  mshape(c, q => { q.moveTo(x0 + 20, y0 + 64); q.lineTo(x0 + w - 20, y0 + 64); q.moveTo(x0 + 20, y0 + 72); q.lineTo(x0 + w - 20, y0 + 72); }, null, { seed: sd + 2, lw: 2.4 });
  mshape(c, q => q.rect(x0 + w - 190, y0 + 182, 160, 150), hexMix(col, PB.ink, 0.12), { seed: sd + 3, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(x0 + w - 190, y0 + 182); q.lineTo(x0 + w - 30, y0 + 332); q.moveTo(x0 + w - 30, y0 + 182); q.lineTo(x0 + w - 190, y0 + 332); }, null, { seed: sd + 4, lw: 1.8, ink: '#B9AE99' });
  mshape(c, q => { for (let i = 0; i < 8; i++) { const yy = y0 + 190 + i * 18; q.moveTo(x0 + 30, yy); q.lineTo(x0 + w - 214 - (i % 3) * 22, yy); } }, null, { seed: sd + 5, lw: 2, ink: '#B9AE99' });
  wsFig(c, '$5B', 0, 132 - 180, 66, -0.04, sd + 10); c.restore(); }
// a cue's look printed on a paper (part of the prop: it moves with it and is not an overlay): marigold swipe, coral figure, a drawn "~"
function wsFig(c, text, x, y, size, rot, sd) { const sp = '   ' + text, w = textW(c, sp, size), pad = textW(c, '   ', size); c.save(); c.translate(x, y); c.rotate(rot);
  c.save(); c.globalAlpha = 0.85; c.fillStyle = PB.marigold; c.beginPath(); const x0 = -w / 2 - 22, x1 = w / 2 + 22;
  wobble(c, [[x0 + 4, -size * 0.62], [x1 - 6, -size * 0.7], [x1, size * 0.5], [x0, size * 0.56], [x0 + 4, -size * 0.62]], sd + 3, 2.4); c.fill(); c.restore();
  mtext(c, sp, 0, size * 0.33, size, PB.coral, { seed: sd, lw: size * 0.05 }); tildeMark(c, -w / 2 + pad * 0.12, size * 0.33 - size * 0.36, pad * 0.8, size, PB.ink, 1); c.restore(); }
const wsMugTop = (c, x, y) => { mshape(c, q => q.rect(x + 36, y - 11, 30, 22), '#FFFFFF', { seed: 3497, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(x, y, 44, 0, 7), '#FFFFFF', { seed: 3498, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.arc(x, y, 32, 0, 7), '#7A5236', { seed: 3499, dx: 1, dy: 1, lw: 2 }); };
// the two near-desk screens seen from above at the far edge: a dark bar (the screen's top) on a round foot
const wsMonTop = (c, x, sd) => { mshape(c, q => q.arc(x, 232, 30, 0, 7), PT.steelDk, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); mshape(c, q => rrect(q, x - 150, 150, 300, 46, 10), PT.slate, { seed: sd + 1, dx: 2, dy: 1, lw: 3 }); };
const WS_TAPAT = wsNP(66, -96);     // N1's hand just right of the headline: his finger tip (72 px left of the hand) lands just past its last letter (x 66, was 40: main chat 30 Nov, the tip hid the C: 'ANTHROPI-')
// the NYT: lying at the desk's right end (only its left edge in frame) until "That's", when N1's hand drags it in beside the December paper
const WS_NYT0 = [1795, 700], WS_NYT1 = [1400, 690], WS_NYS = 0.78, WS_NYR = 0.03;
const wsNytAt = tc => tc < wsK.drag ? WS_NYT0 : [slideTo(tc, wsK.drag, 0.34, WS_NYT0[0], WS_NYT1[0]), lerp(WS_NYT0[1], WS_NYT1[1], E(clamp((tc - wsK.drag) / 0.34)))];
const wsGrab = p => [p[0] - 150, p[1] + 24];   // his flat hand on the NYT's left half
// N1's hand: [x, y, shape] or null (gone): resting by the headline, two taps on "bil-lion", rests through the hit, then over to the NYT,
// drags it in, lets go and slides back out to the right
function wsTopHand(tc) { const rest = [WS_TAPAT[0] + 30, WS_TAPAT[1] + 4];
  if (tc < wsK.fetch) return [...wsPath(tc, [[0, rest], [wsK.tap - 0.16, WS_TAPAT, 0.14]]), 'point'];
  if (tc < wsK.drag) return [...wsPath(tc, [[0, WS_TAPAT], [wsK.fetch, wsGrab(WS_NYT0), 0.26]]), tc < wsK.fetch + 0.12 ? 'point' : 'flat'];
  if (tc < wsK.let) return [...wsGrab(wsNytAt(tc)), 'flat'];
  const p = wsPath(tc, [[0, wsGrab(WS_NYT1)], [wsK.let, [1990, WS_NYT1[1] + 14], 0.3]]); return p[0] < 1930 ? [...p, 'flat'] : null; }
// ×3: an arrow from the old figure to the new one, ×3 written over it in the gap between the papers
const WS_X3 = [1112, 596], WS_ARR = (() => { const P = []; for (let i = 0; i <= 24; i++) { const u = i / 24; P.push([lerp(1290, 948, u), lerp(662, 640, u) - Math.sin(u * Math.PI) * 12]); } return P; })();
function wsTop(c, t) { const tc = twos(t), ny = wsNytAt(tc);
  deskTop(c, PT.steel, 3500); wsMonTop(c, 290, 3502); wsMonTop(c, 1050, 3505); wsMugTop(c, 290, 860); wsNews(c);
  wsNyt(c, ny[0], ny[1], WS_NYR, WS_NYS);
  arrowTag(c, t, V0('value_18') - 1, [510, 245], [578, 412], 'REPORTED', { size: 40, seed: 3520 });   // above the masthead: the arrow drops into it
  const q = wsNP(0, 22); approxCue(c, t, wsK.slap, '$18 BILLION', q[0], q[1], { size: 62, seed: 3521 });
  // ×3 on "triple" (the arrow draws from the NYT's figure to the new one, then the cue writes over it)
  if (drawOn(c, t, wsK.x3, WS_ARR, { dur: 0.28, lw: 6, col: PB.coral }) >= 1) { const e = WS_ARR[24], b = WS_ARR[21], ha = Math.atan2(e[1] - b[1], e[0] - b[0]);
    strokePart(c, [[e[0] - Math.cos(ha - 0.5) * 26, e[1] - Math.sin(ha - 0.5) * 26], e, [e[0] - Math.cos(ha + 0.5) * 26, e[1] - Math.sin(ha + 0.5) * 26]], 1, PB.coral, 6); }
  cue(c, t, wsK.x3 + 0.1, '×3', WS_X3[0], WS_X3[1], { style: 'write', size: 60, seed: 3725 });
  arrowTag(c, t, wsK.nyt, [1240, 470], [1318, 572], 'NEW YORK TIMES', { size: 32, seed: 3720 });
  swipeLabel(c, t, wsK.feb, 1236, 905, 'FEB 2023', { size: 34, seed: 3722 });
  // N1's hand (his charcoal sleeve from the right): two taps lift it toward the camera and bring the finger down ON the word
  const hp = wsTopHand(tc); if (hp) { const tp = [wsK.tap, wsK.tap2].reduce((s, o) => s + Math.max(0, Math.sin(clamp((tc - (o - 0.12)) / 0.12) * Math.PI)), 0);
    const hx = hp[0] + 12 * tp, hy = hp[1] - 16 * tp, k = 1 + 0.12 * tp; c.save(); c.translate(hx, hy); c.scale(k, k); c.translate(-hx, -hy);
    wsTopArm(c, 'wsN1', hx, hy, 0.02, hp[2], 3510, 1); c.restore(); } }

// ---------- the views ----------
Object.assign(VIEWS, {
  // medium, hand-held, on the TV over the far desk row (x 1108-1836: the room's right wall at the frame's right edge, so the counter sits on
  // bare wall above the door); NOVEMBER 2023 on that wall
  tv_court: { mv: MOVE.hand([2.65, 1470, 406], { hand: 1.2 }), draw: (c, t) => { wsRoom(c, t); swipeLabel(c, t, wsK.nov, 1679, 326, 'NOVEMBER 2023', { size: 16, seed: 3530 }); }   /* x 1679 (was 1668): main chat 30 Nov, its swipe touched the TV's frame */, ppl: () => [wsP('wsF3'), wsP('wsF4')] },
  // the TV fills the frame (its bottom edge stays above F4's hair); a jolt as the gavel lands
  verdict: { mv: MOVE.shake([5.0, 1560, 276], { hits: [[wsK.strike, 6]] }), draw: (c, t) => wsRoom(c, t), ppl: () => [wsP('wsF3'), wsP('wsF4')] },
  // back to tv_court's framing (hand-held): the TV over F3 and F4, who both react (a tighter view would cut F3 or F4's face; a clear size
  // change from verdict and slice_glow either side)
  ftx_dark: { mv: MOVE.hand([2.65, 1470, 406], { hand: 1.2 }), draw: (c, t) => wsRoom(c, t), ppl: () => [wsP('wsF3'), wsP('wsF4')] },
  // the TV close again, a slow push with a little drift toward the screen's centre
  slice_glow: { mv: { a: [4.8, 1572, 274], b: [5.2, 1562, 280] }, draw: (c, t) => wsRoom(c, t), ppl: () => [wsP('wsF3'), wsP('wsF4')] },
  // the whole floor, hand-held; DECEMBER 2023 on the page margin top left (as Part 2's exchange tags)
  desk_wide: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.4 }), draw: (c, t) => { wsRoom(c, t); swipeLabel(c, t, wsDec + 0.02, 190, 118, 'DECEMBER 2023', { size: 52, seed: 3531 }); }, ppl: wsPPL },
  // the line at the door, medium-wide, a slow push drifting toward the door; MENLO VENTURES on the wall over the lead (clear of the screens
  // and the door frame), ANTHROPIC on the wall right of the door (clear of the counter's corner)
  menlo_queue: { mv: { a: [1.30, 1105, 548], b: [1.34, 1110, 545] }, draw: (c, t) => { wsLobby(c, t);
    arrowTag(c, t, WSQ.tag, [1290, 330], [1300, 434], 'MENLO VENTURES', { size: 32, seed: 3660 });   // its top stays 24 px under the counter as the camera pushes in (screen y >= 225)
    arrowTag(c, t, WSQ.atag, [1600, 430], [1515, 560], 'ANTHROPIC', { size: 32, seed: 3662 }); }, ppl: WS_QPPL },
  // top-down on the paper; jolts on the slap and on the designed hit
  value_18: { mv: MOVE.shake([1.25, 920, 560], { hits: [[wsK.slap, 7], [wsK.hit + 0.05, 4]] }), draw: wsTop } });

// ---------- the counter: the designed hit in the pause after "eighteen billion." (the ledger writes $18,000,000,000 itself, p3.js T18B) ----------
// a coral circle round the new value + a sparkle; kept to the end of Part 3 (as Part 2 kept its $5B circle)
function wsSpark(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) wsStar(c, x, y, r * s, 3540 + i); }); }
// centred on p3.js LEDX_18 (the ledger slides to x 1676 for the long value); every mark stays 24 px off the right edge: the circle's points
// reach cx + rx + 8 (+ half the line), so 1676 + 200 + 8 + 3.5 = 1887.5 <= 1896; the right sparkle ends at 1862 + 14 x 1.1 = 1878
LEDGER_FX.push((c, t) => { circleOn(c, t, wsK.hit, LEDX_18, 146, 200, 44, { seed: 3545, lw: 7 }); wsSpark(c, t, wsK.hit + 0.08, [[LEDX_18 - 208, 106, 22], [LEDX_18 + 186, 100, 14], [LEDX_18, 214, 18]]); });

// ---------- sounds: every visible action, nothing else (no emotion sound on SBF; one wordless vox each at most, in the gaps) ----------
// Beds: the trading floor's hushed traders over tv_court .. desk_wide and again over value_18 (on the floor's near desk); menlo_queue is
// another room (the line at the door): its own quiet bed, the office hum low-passed at 600 Hz at the server hall's level.
BEDS.push(['crowd-talking', V0('tv_court'), V1('desk_wide'), bedGain('crowd-talking', -38)]);
BEDS.push(['office-ambience', V0('menlo_queue'), V1('menlo_queue'), bedGain('office-ambience', -32), { lp: 600 }]);
BEDS.push(['crowd-talking', V0('value_18'), V1('value_18'), bedGain('crowd-talking', -38)]);
// Big beat: the circle + sparkle round $18,000,000,000 at wsK.hit (139.32 s, the 0.5 s of silence after "billion." as heard), anchor
// 'gold-coin-prize' with a dry low 'drum-impact-subtle' under it and the marker squeak of the circle; sparkle tail 'sparkle-magic'.
EVENT_BLOCKS.push((add, ev, S) => {
  // tv_court: flashes, F3 stops typing and turns, NOVEMBER 2023, his eyebrows; F4 types on (soft)
  add(wsK.flash[0] - 0.02, 'reporters-flashes', -26); wsK.flash.slice(1).forEach(t0 => add(t0, 'camera-shutter', -26));
  ev.push(...busyEvents('type', V0('tv_court'), wsK.f3tv, 23, { gain: -30 })); add(wsK.f3tv + 0.02, 'quick-swoosh-accent', -28);
  add(wsK.nov, S.badge, -16); add(wsK.f3raise + 0.06, 'sweep-small', -30); ev.push(...busyEvents('type', wsK.f3tv, V1('tv_court'), 24, { gain: -32 }));   // F4's keys only while he is on screen (not under the TV close-ups)
  // verdict: the wind-up, the gavel (dry wood crack + a low body), the strip, CONVICTED, the silhouette's head drops (no voice), 7 COUNTS
  add(wsK.wind, 'quick-swoosh-accent', -26); add(wsK.strike, 'gavel-wood', -4); add(wsK.strike, 'drum-impact-subtle', -16);
  add(wsK.strip, 'sweep-small', -24); add(wsK.conv, S.badge, -16); add(wsK.slump + 0.1, 'sweep-small', -30); add(wsK.seven, S.badge, -16);
  // ftx_dark: F4 stops typing and looks up, FTX on the strip, F3's head shake
  add(wsK.f4up, 'quick-swoosh-accent', -28); add(wsK.ftx + 0.1, S.badge, -16); add(wsK.shake + 0.05, 'sweep-small', -30);
  // slice_glow: the screen flickers back on, the halves snap together, the coral floods back, the glow beats with sparkles
  add(wsK.on, 'light-switch', -18); add(wsK.on, 'radio-static', -32); add(wsK.on + 0.15, 'light-switch', -22);
  add(wsK.mend, 'lock-tap', -14); add(wsK.col, 'sparkle-whoosh', -22); add(wsK.glow, 'sparkle-magic', -22); add(wsK.glow + 0.9, 'magic-glitter', -30);
  // desk_wide: the wave of screens (ticks across it), the left TV's line, reactions, F2's "ahh" (the gap after "value."), DECEMBER 2023,
  // N1's wind-up, throw, the paper landing on the desk on "reports", his finger on it; F3 and F4 back to typing
  [0, 3, 6, 9].forEach((i, j) => add(wsFlipAt('far', i), 'key-single', -20 - j)); add(wsK.flip + 0.02, 'sweep-small', -22); add(wsK.flip, S.write, -26);
  ev.push(...busyEvents('type', wsGain, wsK.flip + 0.2, 21, { gain: -32 }));
  add(wsK.flip + 0.3, 'quick-swoosh-accent', -28); add(wsK.flip + 0.65, 'quick-swoosh-accent', -28);
  add(wsK.ooh, 'vox-ahh', voxGain('vox-ahh', -26));   // its 0.55 s body fits the 0.58 s gap (heard 129.64-130.22); an ooh's 0.8 s ran into "By December"
  add(wsDec + 0.02, S.badge, -14);
  add(wsK.wind2, 'quick-swoosh-accent', -26); add(wsK.rel, PROP_SND.throw, -18); add(wsK.land, PROP_SND.paper, -14); add(wsK.land + 0.02, 'drum-impact-subtle', -26);
  add(wsK.point - 0.05, 'paper-flick', -28);
  ev.push(...busyEvents('type', wsGain + 2.6, V1('desk_wide'), 24, { gain: -32 }), ...busyEvents('type', wsGain + 3.0, V1('desk_wide'), 23, { gain: -32 }));
  // menlo_queue: the lead's neighbour up on her toes, the two newcomers' steps, a look back down the line, the lead's smug look,
  // MENLO VENTURES, the newest's slump + one sigh (the gap after "Ventures."), the cheque up to the window, the latch and the door, ANTHROPIC,
  // the line looking up, the door swinging wider, the lead's step
  add(WSQ.peek, 'sweep-small', -30);
  ev.push(...stepEvents(WSQ.in4, WSQ.at4, 450, { stride: 0.42 * 420, gain: -24 }), ...stepEvents(WSQ.in5, WSQ.at5, 450, { stride: 0.42 * 410, gain: -26 }));
  add(WSQ.back3, 'quick-swoosh-accent', -30); add(WSQ.fwd3, 'quick-swoosh-accent', -32);
  add(WSQ.smug, 'sweep-small', -30); add(WSQ.tag, S.write, -20); add(WSQ.tag + 0.12, S.badge, -14); add(WSQ.unsmug, 'sweep-small', -32);
  add(WSQ.sigh + 0.09, 'vox-sigh', voxGain('vox-sigh', -26));   // the gap after "Ventures." is heard 135.04-135.50
  add(WSQ.raise, 'quick-swoosh-accent', -26); add(WSQ.raise + 0.3, 'paper-flick', -26); add(WSQ.crane, 'sweep-small', -32);
  add(WSQ.door, 'lock-tap', -18); add(WSQ.door + 0.05, 'creak-door-wind', -22); add(WSQ.atag, S.write, -20); add(WSQ.atag + 0.12, S.badge, -14);
  add(WSQ.look, 'sweep-small', -30); add(WSQ.wide, 'creak-door-wind', -28); add(WSQ.step + 0.15, S.step, -24);
  // value_18: the cue slaps on, the two taps, then the designed hit (the ledger's own squeak is p3.js's); the hand over to the NYT, the
  // drag, the let-go, the ×3 arrow, NEW YORK TIMES, FEB 2023
  ev.push(...cueEvents([{ t: wsK.slap }])); add(wsK.tap, 'paper-flick', -24); add(wsK.tap2, 'paper-flick', -26);
  add(wsK.hit, S.write, -14); add(wsK.hit + 0.05, 'gold-coin-prize', -10); add(wsK.hit + 0.05, 'drum-impact-subtle', -14); add(wsK.hit + 0.3, 'sparkle-magic', -24);
  add(wsK.fetch, 'sweep-small', -28); add(wsK.fetch + 0.26, 'paper-flick', -28); add(wsK.drag, S.slide, -16); add(wsK.let, 'sweep-small', -28);
  add(wsK.x3, S.write, -18); add(wsK.nyt, S.write, -20); add(wsK.nyt + 0.12, S.badge, -14); add(wsK.feb, S.badge, -14);
});

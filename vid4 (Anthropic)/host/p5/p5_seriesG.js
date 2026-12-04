// Part 5 block A: Series G (turn:board_g .. ten_towers), script shot a5_seriesG ({aim: awe}, {joke: dry}), script v2.3 / Kai's final voice.
// Edit ONLY this file for these views; every top-level name starts with sg. The trading floor as Part 4 left it (p4_350.js: kit_b `trading`,
// label ANTHROPIC, desk screens green, p5.js traders tf1-4 behind the far desk at TF_M (clipped above y 738, the far desk redrawn over them),
// tfN on the floor; no ticker machine, no receipt, no cheque-planes). FEBRUARY 2026.
//   board_g      the whole floor, hand-held, as the page turn lands: the board reads ~$350B (the drawn ~), CLUE 5 · THE RED LINES writes on the
//                top margin, FEBRUARY 2026 on "February"; tfN looks up at the board with a thumbs-up on "Anthropic", tf4 and tf1 look up on "flying".
//                Background gag (small, right of the desk row): tf3 picks a crumpled paper ball off his desk, lobs it at the bin on the floor, it
//                clinks off the rim and rolls away; he facepalms (a quiet ugh), then goes back to typing.
//   cheque_g2    top-down on a trader's desk (Part 4's desk: two monitors, a mug): a giant cheque PAY ANTHROPIC slides in and lands (a jolt);
//                $30,000,000,000 writes on on "thirty billion"; a coral ring circles it after "billion,"; on "values" the cheque lifts off the desk,
//                up and out of frame (toward the board).
//   value_380    the board close (jolts on the hit): the traders look up; from "hundred" every tile flaps once (the ~ drops off), the value's
//                third tile keeps spinning 5 -> 6 -> 7 -> 8 and lands in the gap after "billion." (the big beat): $380B, a coral ring + sparkle
//                round the counter's new $380,000,000,000 (the counter itself lifts on T380); tf3 gasps, tf2 thumbs-up, tf4 cheers, tfN cheers.
//   tag_compare  the whole floor again (level, a slow rise): a big price tag $380 BILLION drops in on a string in front of the board's left end
//                and swings; 20x slaps on on "twenty"; on "two years earlier" a tiny old tag $18 BILLION drops in beside it. The host pops up
//                RIGHT (B pop-up, shocked whoa on "more than twenty times", then points at the big tag) and sinks before "And Anthropic says";
//                tfN looks up at the tags and goes "ooh" in the gap after "earlier."; tf4 nods on "Anthropic".
//   ten_towers   a row of ten tall towers under a pale sky (a slow pan): ANTHROPIC'S FIGURES on the first beat; on "eight of" eight of them light
//                up one after another (two stay dark); 8 OF 10 on "ten" (it pops out before the bubbles); on "use" a chat bubble pops over each lit tower.
// Word times: timeline.js WORDS (Kai's v2.3 stamps).

// ---------- the voice: every time below comes from these words ----------
const sgFeb = wd('February', V0('board_g') - 0.2), sgAnt = wd('Anthropic', sgFeb[2]), sgFly = wd('flying.', sgAnt[2]);
const sgThirty = wd('thirty', V0('cheque_g2')), sgBil1 = wd('billion,', sgThirty[2]), sgValues = wd('values', sgBil1[2]);
const sgHund = wd('hundred', T380), sgBil2 = wd('billion.', T380);
const sgTwenty = wd('twenty', V0('tag_compare')), sgPrice = wd('price', sgTwenty[2]), sgTwo = wd('two', sgPrice[2]), sgEarlier = wd('earlier.', sgTwo[2]);
const sgAnd = wd('And', sgEarlier[2]), sgAnt2 = wd('Anthropic', sgAnd[2]);
const sgEight = wd('eight', V0('ten_towers') - 0.05), sgTen = wd('ten', sgEight[2]), sgUse = wd('use', sgTen[2]), sgClaude = wd('Claude.', sgUse[2]);
const sgK = {
  // board_g: the header as the turn lands, the date tag on "February"; the gag (grab, throw, rim, facepalm) just after the tag lands;
  // tfN points up at the board on "Anthropic"; tf4 and tf1 look up on "flying"
  head: V0('board_g') + 0.1, feb: sgFeb[1], gGrab: sgFeb[1] + 0.3, gThrow: sgFeb[1] + 0.72, nUp: sgAnt[1], f4Up: sgFly[1], f1Up: sgFly[1] + 0.22,
  // cheque_g2: in, land, the amount on "thirty", the ring after "billion,"; the lift off starts 0.32 s before the cut, so the cut comes as it
  // leaves (preview fix 1 Dec: it used to leave on "values" and the empty desk showed ~0.3 s before the cut)
  cIn: V0('cheque_g2') + 0.02, amt: sgThirty[1] + 0.02, ring: sgBil1[2] - 0.08, cUp: V1('cheque_g2') - 0.32,
  // value_380: the traders look up as the view opens; every tile flaps from "hundred"; the spin; the hit in the gap after "billion."
  look: V0('value_380') + 0.1, fs: sgHund[1] + 0.12, hit: sgBil2[2] + 0.06,
  // tag_compare: the big tag drops in, 20x on "twenty", the tiny tag on "two", tfN's ooh in the gap, tf4's nod on "Anthropic"
  tNew: V0('tag_compare') + 0.06, c20: sgTwenty[1] + 0.02, tOld: sgTwo[1] + 0.02, ooh: sgEarlier[2] + 0.1, nod4: sgAnt2[1] + 0.05,
  // ten_towers: the tag, the lights on "eight of" (one after another), 8 OF 10 on "ten", the bubbles on "use"
  tTag: V0('ten_towers') + 0.12, lit: sgEight[1] + 0.04, c810: sgTen[1] + 0.02, bub: sgUse[1] + 0.02 };
// preview fix 1 Dec: the board lands $380B as the counter finishes writing it (p5.js LED: from T380 + 0.3, n / 28 s), not after it;
// the big beat at hit (the counter's coral ring + sparkle, the jolt, the traders' gasp) stays in the gap after "billion."
sgK.land = T380 + 0.3 + LED.find(e => e.t === T380).v.length / 28 - 0.1;   // (- 0.1: the board draws on twos)
sgK.cLand = sgK.cIn + 0.3; sgK.gRim = sgK.gThrow + 0.42; sgK.gPalm = sgK.gRim + 0.16;

// ---------- the floor's people (p5.js tf1-4 / tfN, Part 4's looks and marks) ----------
const SG_F = { tf1: 1, tf2: -1, tf3: 1, tf4: -1, tfN: -1 };
const sgP = k => P2(...TF_M[k], k);
// the gag's paper ball: on tf3's desk (right of his screen), in his hand, thrown at the bin's rim, then on the floor
const SG_BALL0 = [1290, 596], SG_BIN = [1390, 905];
const sgUp = (b, ex = 'raised') => ({ ...b, look: 0.8, expr: ex, pose: 'hang' });
// what each trader does over the block (one function each: the floor is one place across the block's views)
function sgTO(k, tc) { const K = sgK, b = tfBase(k, SG_F[k]), typing = sd => ({ ...b, ...busy('type', tc, sd, TF_FH), look: 0.5 });
  if (k === 'tf1') { if (tc >= K.tNew + 0.5) return typing(41); if (tc >= K.hit) return { ...b, look: 0.8, ...act([[0, 'raised', 'hang'], [0.15, 'excited', 'thumbs']], tc - K.hit) };
    return tc >= K.f1Up ? sgUp(b) : typing(41); }
  if (k === 'tf2') { if (tc >= K.tNew + 0.7) return typing(42); if (tc >= K.hit) return { ...b, look: 0.3, ...act([[0, 'raised', 'hang'], [0.12, 'excited', 'thumbs']], tc - K.hit) };
    return tc >= K.look ? sgUp(b) : typing(42); }
  if (k === 'tf3') { if (tc >= K.tNew + 0.9) return typing(43); if (tc >= K.hit) return { ...b, look: 0.3, expr: 'shocked', pose: 'hang' }; if (tc >= K.look) return sgUp(b);
    // the gag: reach for the ball, hold it up, lob it (flick), watch it, facepalm, back to typing
    if (tc >= K.gGrab - 0.25 && tc < K.gPalm + 1.3) { if (tc >= K.gPalm) return { ...b, look: 0.5, expr: 'cringe', pose: 'hang' };
      reachPose('sgGrab', b, 'r', SG_BALL0, 'fist');
      return { ...b, look: 0.9, ...act([[0, 'smirk', 'sgGrab'], [K.gGrab + 0.15 - (K.gGrab - 0.25), 'smirk', 'hold'], [K.gThrow - 0.06 - (K.gGrab - 0.25), 'grin', 'flick']], tc - (K.gGrab - 0.25)) }; }
    return typing(43); }
  if (k === 'tf4') { if (tc >= K.tNew + 1.1) return { ...typing(44) }; if (tc >= K.hit) return { ...b, look: 0.6, expr: 'excited', pose: 'hang' };
    return tc >= K.f4Up ? sgUp(b) : typing(44); }
  // tfN (near, in front of the far desk)
  const n = { ...b, look: 0.6, expr: 'thinking' };
  if (tc >= K.tNew) return { ...n, look: 0.8, expr: tc < K.ooh ? 'raised' : 'grin' };
  if (tc >= K.hit) return { ...n, look: 0.8, ...act([[0, 'excited', 'hang'], [1.2, 'excited', 'thumbs']], tc - K.hit) };
  if (tc >= K.look) return { ...n, look: 0.8, expr: 'raised' };
  if (tc >= K.nUp - 0.15) return { ...n, look: 0.8, ...act([[0, 'raised', 'hang'], [0.15, 'excited', 'thumbs'], [1.1, 'grin', 'hang']], tc - K.nUp + 0.15) };
  return n; }
const SG_R = { tf1: [['raise', sgK.f1Up]], tf2: [['raise', sgK.look], ['raise', sgK.hit + 0.04]],
  tf3: [['facepalm', sgK.gPalm], ['raise', sgK.look + 0.06], ['surprise', sgK.hit + 0.08]],
  tf4: [['raise', sgK.f4Up], ['cheer', sgK.hit + 0.12, { vox: false }], ['nod', sgK.nod4, { vox: false }]],
  tfN: [['raise', sgK.nUp - 0.1], ['cheer', sgK.hit + 0.45, { vox: 'vox-ooh' }], ['raise', sgK.tNew + 0.15], ['raise', sgK.ooh, { vox: 'vox-ooh' }]] };
// the far row behind the far desk (clipped above y 738), then the far desk drawn again over them (as p4_350.js tqFar)
function sgFar(c, t) { const tc = twos(t); sgBoard(c, t);
  c.save(); c.beginPath(); c.rect(-2000, -2000, 6000, 2000 + 738); c.clip(); TF_FAR.forEach(k => whoR(c, k, sgTO(k, tc), t, SG_R[k])); c.restore();
  PROPS.tradeDesk(c, 150, 1650, 600, 740, { tone: 'green', seed: 1310, s: 0.55 }); }

// ---------- the gag: the paper ball and the bin (drawn in front of the far desk) ----------
function sgBin(c) { const [x, y] = SG_BIN; mshape(c, q => { q.moveTo(x - 30, y - 62); q.lineTo(x + 30, y - 62); q.lineTo(x + 24, y); q.lineTo(x - 24, y); q.closePath(); }, '#8A8F99', { seed: 5040, dx: 2, dy: 1 });
  mshape(c, q => q.ellipse(x, y - 62, 30, 7, 0, 0, 7), '#5C616B', { seed: 5041, dx: 1, dy: 1, lw: 2.6 }); }
const sgBallDraw = (c, x, y, rot) => at(c, x, y, 1, q => { q.rotate(rot || 0); mshape(q, p => { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = 13 + (i % 2 ? -3 : 2); p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } p.closePath(); }, '#FFFFFF', { seed: 5042, dx: 1, dy: 1, lw: 2.4 });
  mshape(q, p => { p.moveTo(-6, -4); p.lineTo(3, 2); p.moveTo(2, -7); p.lineTo(-2, 6); }, null, { seed: 5043, lw: 1.6, col: '#B9AE99' }); });
const sgHand3 = tc => handOf('tf3', perform(sgTO('tf3', tc), SG_R.tf3, tc), 'r');
function sgBall(c, t) { const tc = twos(t), K = sgK;
  if (tc < K.gGrab) return sgBallDraw(c, ...SG_BALL0, 0);
  if (tc < K.gThrow) { const h = sgHand3(tc); return sgBallDraw(c, h[0], h[1] - 4, 0); }
  const p0 = sgHand3(K.gThrow), th = thrown(tc, K.gThrow, K.gRim - K.gThrow, [p0[0], p0[1] - 4], [SG_BIN[0] - 26, SG_BIN[1] - 70], SG_BIN[1] - 12, { arc: 120 });
  if (th) sgBallDraw(c, th.x, th.y, th.rot); }
function sgNear(c, t) { const tc = twos(t); sgBin(c); sgBall(c, t); whoR(c, 'tfN', sgTO('tfN', tc), t, SG_R.tfN); }

// ---------- the split-flap board: ~$350B (Part 4's end) -> $380B; every tile is drawn here (the kit's board is passed blank) ----------
// flipBoard (places.js): 10 cells at x 572 + i * 77.6, y 232..378. ' $350B' sits in cells 3..7, Part 4's drawn ~ in cell 2.
// From fs each tile flaps once (0.06 s apart; the ~ tile flaps to blank); the value's third tile (cell 5) spins 5 -> 6 -> 7 -> 8 and lands on the hit.
const SG_CELL = (800 - 24) / 10, SG_OLD = '   $350B  ', SG_NEW = '   $380B  ';
const SG_SD = 0.12;   // the spinning tile's flap (quicker than the 0.2 s flap of the others)
const SG_SPIN = (() => { const K = sgK, s0 = K.fs + 5 * 0.06, s2 = K.land - SG_SD; return [[s0, '6'], [(s0 + s2) / 2 + 0.04, '7'], [s2, '8']]; })();
function sgCell(i, tt) { const K = sgK;
  if (i === 5) { let ch = '5', flap = -1; for (const [s, nx] of SG_SPIN) { if (tt >= s + SG_SD) ch = nx; else if (tt >= s) flap = (tt - s) / SG_SD; } return { ch, flap }; }
  const d = tt - K.fs - i * 0.06; return { ch: d < 0.2 ? SG_OLD[i] : SG_NEW[i], flap: d >= 0 && d < 0.2 ? d / 0.2 : -1, tilde: i === 2 && d < 0 }; }
function sgBoard(c, t) { const tt = ptw(t);
  for (let i = 0; i < 10; i++) { const { ch, flap, tilde } = sgCell(i, tt), tx = 572 + i * SG_CELL, ty = 232, th = 146;
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, SG_CELL - 6, th);
    if (flap >= 0) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * flap * 0.5, SG_CELL - 6, th * 0.5 * (1 - flap)); }
    else if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + SG_CELL / 2, ty + th * 0.8); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + SG_CELL - 3, ty + th / 2); c.stroke(); c.restore();
    if (tilde && flap < 0) tildeMark(c, tx + 10, 300, SG_CELL - 20, 112, PB.marigold, 1); } }
// the two TVs as Part 4 left them: the left one's market line up and green, the right one green bars
const sgTV1 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); const Q = [0, 1, 2, 3, 4, 5, 6].map(i => [x + 24 + i * (w - 48) / 6, y + h * (0.78 - 0.1 * i) + (i % 2 ? -8 : 8)]);
  strokePart(c, Q, 1, '#2F9E5B', 6); strokePart(c, [[Q[6][0] - 20, Q[6][1] + 4], Q[6], [Q[6][0] - 4, Q[6][1] + 22]], 1, '#2F9E5B', 6); };
const sgTV2 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); [0.35, 0.5, 0.45, 0.68, 0.82].forEach((v, i) => mshape(c, q => q.rect(x + 22 + i * (w - 44) / 5, y + h - 16 - v * (h - 34), (w - 44) / 5 - 10, v * (h - 34)), '#7CC59A', { seed: 4850 + i, dx: 1, dy: 1, lw: 2 })); };
function sgFloor(c, t) { drawPlace(c, 'trading', t, { traders: [], mail: false, tone: 'green', extras: false, label: 'ANTHROPIC', board: '', tvDraw: sgTV1, tv2Draw: sgTV2 },
  { far: cc => sgFar(cc, t), near: cc => sgNear(cc, t) }); }
// the chapter header (as p4_estate.js esHead) and the date tag
const sgHead = (c, t) => { header(c, t, sgK.head, 'CLUE 5 · THE RED LINES', { size: 44, x: 168, y: 118, seed: 5001 }); swipeLabel(c, t, sgK.feb, 760, 114, 'FEBRUARY 2026', { size: 44, seed: 5002 }); };

// ---------- cheque_g2: top-down on a trader's desk ----------
const sgMonTop = (c, x, sd) => { mshape(c, q => q.arc(x, 232, 30, 0, 7), PT.steelDk, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); mshape(c, q => rrect(q, x - 150, 150, 300, 46, 10), PT.slate, { seed: sd + 1, dx: 2, dy: 1, lw: 3 }); };
const sgMugTop = (c, x, y) => { mshape(c, q => q.rect(x + 36, y - 11, 30, 22), '#FFFFFF', { seed: 4870, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(x, y, 44, 0, 7), '#FFFFFF', { seed: 4871, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.arc(x, y, 32, 0, 7), '#7A5236', { seed: 4872, dx: 1, dy: 1, lw: 2 }); };
const SG_CQ = { x: 540, y: 400, w: 840, h: 360 };
function sgDesk(c, t) { const K = sgK, { x: X1, y: Y1, w, h } = SG_CQ; deskTop(c, PT.steel, 4873); sgMonTop(c, 330, 4874); sgMonTop(c, 1010, 4876); sgMugTop(c, 1700, 880);
  const x = slideTo(t, K.cIn, K.cLand - K.cIn, -900, X1), up = E(clamp((t - K.cUp) / 0.5)), y = Y1 - up * 1100, rot = -0.02 + 0.1 * up;
  if (up >= 1) return;
  shadowE(c, x + w / 2 + 14, Y1 + h + 6 + up * 60, w * 0.5 * (1 - up * 0.4), 14, 0.12 * (1 - up));
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot); c.translate(-w / 2, -h / 2);
  cheque(c, 0, 0, w, h, '$30,000,000,000', { t, at: K.amt, seed: 5050 });
  mtext(c, 'ANTHROPIC', w * 0.42, h * 0.36, h * 0.12, PB.ink, { seed: 5056 });
  circleOn(c, t, K.ring, w / 2, h * 0.56, w * 0.44, h * 0.17, { seed: 5057, lw: 7 }); c.restore(); }

// ---------- tag_compare: the price tags (p5.js priceTag's shape, two lines of words), hung from above the frame ----------
// The big new tag in front of the board's left end, the tiny old one beside it (the old one tiny); each drops in on its string and swings.
const SG_TN = { x: 528, y: 90, s: 2.0, top: ['$380', 'BILLION'], seed: 5060 }, SG_TO = { x: 720, y: 130, s: 0.85, top: ['$18', 'BILLION'], seed: 5066 };
function sgTag(c, t, t0, T) { const d = t - t0; if (d < 0) return; const s = T.s, drop = (1 - springIn(d * 1.15)) * (T.y + 150 * s + 60), hy = T.y + 30 * s - drop, rot = 0.2 * Math.exp(-2.6 * d) * Math.sin(d * 8);
  mshape(c, p => { p.moveTo(T.x, ROOM.top - 10); p.lineTo(T.x, hy); }, null, { seed: T.seed, lw: 2.4 });
  c.save(); c.translate(T.x, hy); c.rotate(rot);
  mshape(c, p => { p.moveTo(-50 * s, 26 * s); p.lineTo(-26 * s, 2 * s); p.lineTo(26 * s, 2 * s); p.lineTo(50 * s, 26 * s); p.lineTo(50 * s, 120 * s); p.lineTo(-50 * s, 120 * s); p.closePath(); }, '#FFF6D8', { seed: T.seed + 1, dx: 2, dy: 1, lw: 2.8 });
  mshape(c, p => p.arc(0, 14 * s, 5 * s, 0, 7), null, { seed: T.seed + 2, lw: 2 });
  mtext(c, T.top[0], 0, 72 * s, 36 * s, PB.coral, { seed: T.seed + 3 }); mtext(c, T.top[1], 0, 104 * s, 21 * s, PB.ink, { seed: T.seed + 4 }); c.restore(); }
// Preview fix 1 Dec: the room is drawn as a smaller picture inset on the page (SG_IN: page = SG_IN.x/y + room * s), left and low, so its top
// border stays clear of the counter (y > 188) and the host stands in the paper margin on its right, never over the floor's props (the bin).
// The tags hang from the room's top border and drop in clipped to the room's box.
const SG_IN = { s: 0.75, x: 42, y: 128 }, sgIn = (x, y) => [SG_IN.x + x * SG_IN.s, SG_IN.y + y * SG_IN.s];
const SG_KEEP = [[SG_TN.x - 50 * SG_TN.s, SG_TN.y + 30 * SG_TN.s, SG_TN.x + 50 * SG_TN.s, SG_TN.y + 150 * SG_TN.s, 'the new tag'],
  [SG_TO.x - 50 * SG_TO.s, SG_TO.y + 30 * SG_TO.s, SG_TO.x + 50 * SG_TO.s, SG_TO.y + 150 * SG_TO.s, 'the old tag']].map(([a, b, c, d, l]) => [...sgIn(a, b), ...sgIn(c, d), l]);
function sgCompare(c, t) { paperB(c, 8); spiral(c);
  c.save(); c.translate(SG_IN.x, SG_IN.y); c.scale(SG_IN.s, SG_IN.s); c.beginPath(); c.rect(ROOM.x0 - 66, ROOM.top - 4, ROOM.x1 - ROOM.x0 + 132, ROOM.fl - ROOM.top + 18); c.clip();
  sgFloor(c, t); sgTag(c, t, sgK.tOld, SG_TO); sgTag(c, t, sgK.tNew, SG_TN); c.restore();
  cue(c, t, sgK.c20, '20x', 760, 150, { size: 60, seed: 5070 }); }

// ---------- ten_towers: ten tall towers in a row; eight light up one after another ----------
const SG_TW = [[190, 118, 430], [355, 126, 520], [520, 112, 470], [690, 130, 600], [860, 118, 540], [1030, 134, 610], [1200, 116, 500], [1370, 128, 580], [1540, 120, 470], [1705, 112, 440]];
const SG_LIT = [0, 1, 2, 4, 5, 6, 8, 9], SG_GND = 900, SG_DH = 90;   // every tower 90 px shorter than listed (room for the bubbles under 8 OF 10)
const sgLitAt = i => { const n = SG_LIT.indexOf(i); return n < 0 ? null : sgK.lit + n * 0.13; };
function sgTowers(c, t) { const K = sgK; paperB(c, 5080); spiral(c);
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, SG_GND - ROOM.top), PT.sky, { seed: 5081, dx: 6 });
  mshape(c, q => q.rect(ROOM.x0, SG_GND, ROOM.x1 - ROOM.x0, ROOM.fl + 60 - SG_GND), '#C9CDB8', { seed: 5082, dx: 6 });
  SG_TW.forEach(([x, w, h], i) => { h -= SG_DH; const L = sgLitAt(i), on = L == null ? 0 : clamp((twos(t) - L) / 0.2), top = SG_GND - h, sd = 5090 + i * 7;
    if (on > 0) { c.save(); c.globalAlpha = 0.22 * on; c.fillStyle = '#FFE39A'; c.beginPath(); c.ellipse(x, top + h * 0.45, w * 0.95, h * 0.62, 0, 0, 7); c.fill(); c.restore(); }
    mshape(c, q => q.rect(x - w / 2, top, w, h), i % 3 === 0 ? '#C9CED6' : i % 3 === 1 ? '#B9C3D3' : '#D4CFE0', { seed: sd, dx: 2, dy: 1 });
    mshape(c, q => q.rect(x - w * 0.18, top - 26, w * 0.36, 26), '#8A8F99', { seed: sd + 1, dx: 1, dy: 1, lw: 2.4 });
    const rows = Math.floor((h - 40) / 46);
    for (let r = 0; r < rows; r++) for (let k = 0; k < 3; k++) { const wl = on > 0 && (rows - 1 - r) / rows < on * 1.05;
      const wx = x - w / 2 + 16 + k * (w - 32) / 3, wy = top + 22 + r * 46;
      c.save(); c.fillStyle = wl ? '#F7D774' : '#7E8FA6'; c.fillRect(wx + 3, wy, (w - 32) / 3 - 8, 28); c.restore(); }
    if (L != null) { const s = pop(clamp((t - K.bub - SG_LIT.indexOf(i) * 0.07) / 0.3)); if (s > 0.02) at(c, x + 6, top - 78, s, q => {
      mshape(q, p => { rrect(p, -46, -30, 92, 52, 16); }, PB.lavender, { seed: sd + 3, dx: 1, dy: 1, lw: 2.6 });
      mshape(q, p => { p.moveTo(-18, 20); p.lineTo(-26, 40); p.lineTo(-2, 21); }, PB.lavender, { seed: sd + 4, dx: 1, dy: 1, lw: 2.4 });
      for (let j = 0; j < 3; j++) mshape(q, p => p.arc(-20 + j * 20, -4, 5, 0, 7), '#FFFFFF', { seed: sd + 5 + j, dx: 0, dy: 0, lw: 1.6 }); }); } });
  swipeLabel(c, t, K.tTag, 150, 232, "ANTHROPIC'S FIGURES", { size: 40, seed: 5150 });
  cue(c, t, K.c810, '8 OF 10', 1060, 236, { size: 72, seed: 5151, until: K.bub - 0.12 }); }

// ---------- the host beside tag_compare's room (B pop-up RIGHT, in the paper margin right of the inset room; facing left, arm toward the big tag) ----------
Object.assign(HOSTS, {
  tag_compare: { kind: 'B', x: 1750, H: 900, f: -1, tIn: 0.02, tOut: sgAnd[1] - V0('tag_compare') - 0.18, aim: sgIn(SG_TN.x + 40, SG_TN.y + 95 * SG_TN.s),
    keys: [[0, 'shocked', 'whoa'], [sgPrice[1] - V0('tag_compare') - 0.1, 'shocked', 'AIM'], [sgEarlier[1] - V0('tag_compare'), 'raised', 'AIM']], keep: SG_KEEP } });

// ---------- the views ----------
Object.assign(VIEWS, {
  // the whole floor, hand-held (all five traders wholly in); the header + date on the top margin
  board_g: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.4 }), draw: (c, t) => { sgFloor(c, t); sgHead(c, t); }, ppl: () => ['tf1', 'tf2', 'tfN', 'tf3', 'tf4'].map(sgP) },
  // top-down on a desk; a small jolt as the cheque lands
  cheque_g2: { mv: MOVE.shake([1.05, 960, 540], { hits: [[sgK.cLand, 4]] }), draw: sgDesk },
  // the board close (a jolt on the hit): tf1 out, tf2-tf4 behind the desk and tfN cut below the chin (as Part 4's value_350)
  value_380: { mv: MOVE.shake([1.8, 1070, 385], { hits: [[sgK.hit, 7]] }), draw: sgFloor, ppl: () => ['tf2', 'tfN', 'tf3', 'tf4'].map(sgP) },
  // the whole floor again, level, a slow rise (a clear size change from the close); the host B pop-up on the right
  // (preview fix 1 Dec: the room an inset picture, so the camera stays at 1.0-1.03: the room's box never reaches the counter or the host's margin)
  tag_compare: { mv: LEVEL.low([1.0, 960, 520]), draw: sgCompare, host: true,
    ppl: () => ['tf1', 'tf2', 'tfN', 'tf3', 'tf4'].map(sgP).map(([x, y, h, n]) => [...sgIn(x, y), h * SG_IN.s, n]) },
  // the towers, a slow pan
  ten_towers: { mv: MOVE.pan([1.0, 960, 540], { d: 60 }), draw: sgTowers } });

// ---------- the counter: a coral ring + sparkle round the new $380,000,000,000 on the hit; faded when T965 lifts the column ----------
const sgStar = (c, x, y, r, sd) => mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, PB.marigold, { seed: sd, dx: 1, dy: 1, lw: 2.4 });
function sgSpark(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) sgStar(c, x, y, r * s, 5160 + i); }); }
LEDGER_FX.push((c, t) => { const f = 1 - clamp((t - T965) / 0.25); if (f <= 0) return; c.save(); c.globalAlpha = f; circleOn(c, t, sgK.hit, LEDX_18, 146, 204, 44, { seed: 5031, lw: 7 }); c.restore();
  sgSpark(c, t, sgK.hit + 0.08, [[LEDX_18 - 212, 106, 22], [LEDX_18 + 186, 100, 14], [LEDX_18, 214, 18]]); });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the trading floor's crowd at -38 (Parts 3-4's level), one bed from the turn's landing through tag_compare (cheque_g2 is a desk on the same
// floor); it ends at the hard cut to the towers (outside).
BEDS.push(['crowd-talking', V0('board_g') - 0.3, V1('tag_compare'), bedGain('crowd-talking', -38)]);
// Big beat: the board's $380B landing at sgK.hit (the spinning tile lands in the gap after "billion."): the tile clatter + a slot-machine spin
// under the spinning tile, then 'gold-coin-prize' with a dry low 'drum-impact-subtle', the camera jolt, the ring's marker squeak and a sparkle tail.
EVENT_BLOCKS.push((add, ev, S) => { const K = sgK;
  // board_g: the header writes, the date tag; typing; the gag 8 dB under (grab, lob, rim clink, the ball drops, tf3's facepalm + a quiet ugh);
  // tfN points up, tf4 and tf1 look up
  add(K.head, S.write, -16); add(K.feb, S.badge, -14);
  ev.push(...busyEvents('type', V0('board_g'), K.f1Up, 41, { gain: -33 }), ...busyEvents('type', V0('board_g'), K.f4Up, 44, { gain: -34 }));
  add(K.gGrab, 'paper-flick', -32); add(K.gThrow, 'quick-swoosh-accent', -32); add(K.gRim, 'metal-tap-pin', -30); add(K.gRim + 0.42, 'paper-flick', -34);
  add(K.gPalm + 0.2, 'paper-flick', -32); ev.push(...voxEvents([['facepalm', K.gPalm]], 'm', -32));
  add(K.nUp - 0.05, 'sweep-small', -26); add(K.nUp + 0.05, 'quick-swoosh-accent', -28); add(K.f4Up + 0.04, 'sweep-small', -30); add(K.f1Up + 0.04, 'sweep-small', -31);
  // cheque_g2: the slide in, the landing, the amount writes, the ring, the lift off
  add(K.cIn, 'paper-slide', -12); add(K.cLand, 'drum-impact-subtle', -26); add(K.cLand + 0.02, 'paper-flick', -18);
  add(K.amt, S.write, -14); add(K.amt + 0.06, 'coins-clink', -22); add(K.ring, S.write, -18); add(K.cUp, 'whoosh-fast', -18); add(K.cUp + 0.04, 'paper-flick', -22);
  // value_380: the traders look up, every tile flaps, the spinning tile + the slot spin, the hit, the ring's squeak + sparkle, the reactions
  add(K.look + 0.02, 'sweep-small', -28); add(K.look + 0.1, 'sweep-small', -30);
  for (let i = 0; i < 10; i++) if (i !== 5) add(K.fs + i * 0.06, 'key-single', -21 - (i % 3));
  SG_SPIN.forEach(([s], i) => add(s, 'key-single', -19 + i)); add(SG_SPIN[0][0], 'slot-machine-wheel', -24); add(K.land, 'key-single', -16);
  add(K.hit, 'gold-coin-prize', -10); add(K.hit, 'drum-impact-subtle', -12); add(K.hit + 0.02, S.write, -18); add(K.hit + 0.3, 'sparkle-magic', -24);
  ev.push(...reactEvents(SG_R.tf3.slice(2)), ...voxEvents(SG_R.tf3.slice(2), 'm'), ...reactEvents(SG_R.tf4.slice(1, 2)), ...reactEvents(SG_R.tfN.slice(1, 2)), ...voxEvents(SG_R.tfN.slice(1, 2), 'm'));
  add(K.hit + 0.12, 'sweep-small', -28); add(K.hit + 0.16, 'sweep-small', -30);
  // tag_compare: the host pops up, the big tag drops and swings, 20x, the tiny tag, tfN looks + ooh, the host sinks, tf4 nods; typing comes back
  add(V0('tag_compare') + 0.04, 'sweep-small', -24); add(K.tNew, 'whoosh-air', -20); add(K.tNew + 0.3, 'paper-flick', -18);
  ev.push(...cueEvents([{ t: K.c20 }])); add(K.tOld, 'quick-swoosh-accent', -24); add(K.tOld + 0.25, 'paper-flick', -26);
  add(K.tNew + 0.15, 'sweep-small', -30); ev.push(...voxEvents([SG_R.tfN[3]], 'm'));
  add(V0('tag_compare') + HOSTS.tag_compare.tOut, 'sweep-small', -28); add(K.nod4 + 0.05, 'sweep-small', -32);
  ev.push(...busyEvents('type', K.tNew + 0.5, V1('tag_compare'), 41, { gain: -33 }), ...busyEvents('type', K.tNew + 0.9, V1('tag_compare'), 43, { gain: -34 }));
  // ten_towers: the tag, each tower's lights, 8 OF 10, the bubbles
  add(K.tTag, S.badge, -14);
  SG_LIT.forEach((i, n) => add(K.lit + n * 0.13, 'light-switch', -20 - (n % 2) * 2));
  ev.push(...cueEvents([{ t: K.c810 }]));
  SG_LIT.forEach((i, n) => { if (n % 2 === 0) add(K.bub + n * 0.07, 'message-pop', -22 - n * 0.5); }); });

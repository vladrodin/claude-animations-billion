// Part 6 block E: Books (slide:prospectus .. analyst_shrug), script shot a6_books ({aim: laugh}, {persona: plain about money}), script v2.3 / Kai's
// final voice. Edit ONLY this file for these views; every top-level name starts with bk (constants BK_). Part 5's trading floor as block A left
// it (p6_filing.js copied under bk: kit_b `trading`, label ANTHROPIC, board $965B, desk screens green, the far row clipped above y 738 with the
// far desk redrawn over it, the grey bin + A's paper ball on the floor; no mailbox). Who is on the floor in E: tf3 (far row, typing), the two
// analysts an1 / an2 (p6.js) standing in front of the near desk; tf1 / tf2 / tf4 / tfN are away (their spots sit under the host's corner or
// the analysts). A flip-chart easel stands on the floor at the right (its SALES page in bar_up, its LOSS page in pencil_far / analyst_shrug).
// OCTOBER 26, 2026. Every close-up / insert is one of the floor's desks seen from above (deskTop, the trading desks' steel grey).
//   prospectus    the desk from above (a jolt on the thud): OCTOBER 26, 2026 on "October"; on "goes" the prospectus (teal cover, ANTHROPIC ·
//                 PROSPECTUS) falls into frame and thuds down on "public"; the pen jumps and rolls, the coffee ripples; the cover lifts a hair on "finally".
//   book_open     closer, hand-held: the cover swings open on "sees"; SALES (left page) and LOSS (right page) write on on "books."; the pages settle.
//   calendar_9    a desk calendar pad (deskCal): nine pages JAN..SEP 2026 tear off and fan out across the desk on "first nine months"; a coral
//                 bracket under them on "2026"; the pad's top page now reads OCT.
//   sales_col     close on the SALES page: $33.24B writes on on "thirty-three", NINE MONTHS on "billion", a teal ring on "dollars", an up arrow on "up".
//   bar_up        a medium of the floor's easel (hand-held): last year's bar is a stub; this year's bar shoots up and towers on "twelve hundred percent"
//                 (cue ~1,200% on the floor at the left); on "loss?" a dashed coral bar outline + "?" appears under the axis.
//   loss_col      close on the LOSS page: coral rows scrawl in on "One hundred four", the total line on "billion."; THE BIG BEAT ~0.45 s after
//                 "billion.": -$104B slams down as a heavy stamp, the page shudders.
//   pencil_far    the easel's LOSS page (a wide of its corner of the floor; host A corner LEFT): the loss bar is a thin coral top and a big pencil part
//                 (grey hatching); the host's thinking chin on "Don't panic", his hand toward the pencil part on "about" -> an eraser smudge, again
//                 on "billion"; ~$94B ON PAPER slaps on the pencil part on "on paper".
//   ious          a desk from above: IOU slips land one by one on a stack, a VALUE meter beside it climbs with every slip ("Some investors hold").
//   iou_turn      closer: the top slip flips over and becomes a share certificate on "turn into shares"; it hops on "When"; the meter climbs on "climbs".
//   ious_up       the stack + meter (a slow pan): the meter ticks on "IOUs", more slips land, it jumps (a ding) on "more".
//   ledger_cost   a ledger sheet (SALES / COST / LOSS), hand-held: the COST line grows on "count", COST is ringed on "cost.", an IOU slip tucks onto it.
//   analyst_shrug the whole floor (level): an1 reads the open prospectus, an2 beside him; host B pop-up RIGHT; all three shrug on "a strange business"
//                 (confused). Background gag: tf3 lobs a paper ball at the bin, it bonks off the rim onto the floor, and tf3 shrugs too. an1 turns a
//                 page on "shows"; an2 scratches her head with a puzzled "hm" after "loss.".
// Word times: timeline.js WORDS (Kai's v2.3 stamps).

// ---------- the voice: every time below comes from these words ----------
const bkOct = wd('October', V0('prospectus') - 0.2), bkGoes = wd('goes', bkOct[2]), bkPublic = wd('public', bkGoes[1]), bkFinally = wd('finally', bkPublic[2]);
const bkSees = wd('sees', V0('book_open') - 0.1), bkBooks = wd('books', bkSees[2]);
const bkFirst = wd('first', V0('calendar_9') - 0.1), bk2026 = wd('2026', bkFirst[2]);
const bkThirty = wd('thirty', V0('sales_col') - 0.1), bkBilS = wd('billion', bkThirty[1]), bkDollars = wd('dollars', bkBilS[2]), bkUp = wd('up', bkDollars[2]);
const bkTwelve = wd('twelve', V0('bar_up') - 0.1), bkPercent = wd('percent', bkTwelve[2]), bkLoss = wd('loss', bkPercent[2]);
const bkOne = wd('One', V0('loss_col') - 0.1), bkBilL = wd('billion', bkOne[1]);
const bkDont = wd("Don't", V0('pencil_far') - 0.1), bkAbout = wd('about', bkDont[2]), bkBil94 = wd('billion', bkAbout[2]), bkOn = wd('on', bkBil94[2]), bkPaper = wd('paper', bkOn[1]);
const bkSome = wd('Some', V0('ious') - 0.1), bkIOUs1 = wd('IOUs', bkSome[2]);
const bkTurn = wd('turn', V0('iou_turn') - 0.1), bkShares = wd('shares', bkTurn[2]), bkWhen = wd('When', bkShares[2]), bkClimbs = wd('climbs', bkWhen[2]);
const bkIOUs2 = wd('IOUs', V0('ious_up') - 0.1), bkMore = wd('more', bkIOUs2[2]);
const bkCount = wd('count', V0('ledger_cost') - 0.1), bkCost = wd('cost', bkCount[2]);
const bkStrange = wd('strange', V0('analyst_shrug') - 0.1), bkBusiness = wd('business', bkStrange[2]), bkShows = wd('shows', bkBusiness[2]), bkLossE = wd('loss', bkShows[2]);
const bkK = {
  // prospectus: the tag, the fall, the thud on "public", the cover lifting a hair on "finally"
  tag: bkOct[1] + 0.02, slide: V0('prospectus') + 0.6, fall: bkPublic[1] - 0.3, land: bkPublic[1] + 0.02, lift: bkFinally[1] - 0.04,
  // book_open: the cover swings on "sees"; SALES / LOSS write on on "books."
  open: bkSees[1] + 0.03, hS: bkBooks[1] + 0.02, hL: bkBooks[2] + 0.06,
  // calendar_9: the nine pages from "first", the bracket on "2026"
  cal0: bkFirst[1] + 0.02, calStep: 0.16, brk: bk2026[1] + 0.03,
  // sales_col: the total, NINE MONTHS, the ring, the arrow
  tot: bkThirty[1] + 0.03, nine: bkBilS[1] + 0.05, ring: bkDollars[1] + 0.02, arrow: bkUp[1] + 0.02,
  // bar_up: this year's bar grows + the cue on "twelve hundred percent"; the "?" bar on "loss?"
  grow: bkTwelve[1] + 0.03, cue: bkTwelve[1] + 0.05, q: bkLoss[1] + 0.06,
  // loss_col: three coral rows on "One hundred four", the total line on "billion.", THE HIT 0.28 s after "billion." (main chat 1 Dec: earlier in the
  // pause so the stamp reads before the cut; pencil_far opens on the same -$104B stamped on the easel's LOSS page)
  r1: bkOne[1] + 0.04, under: bkBilL[1] + 0.05, hit: bkBilL[2] + 0.45,   /* main chat 1 Dec sound pass: +0.3 s pause after a6_books_3 (part.json) so the stamp sits 0.45 s after "billion!" */
  // pencil_far: the host's chin, the two rubs, the tag on "on paper", back to his chin
  chin: V0('pencil_far') + 0.06, rub1: bkAbout[1] + 0.1, rub2: bkBil94[1] + 0.1, ptag: bkOn[1] + 0.02, back: bkPaper[2] + 0.05,
  // ious: ten slips from "Some"
  s0: bkSome[1] + 0.04, sStep: 0.13,
  // iou_turn: the flip on "turn", the certificate on "shares", the hop on "When", the meter on "climbs"
  flip: bkTurn[1] + 0.02, hop: bkWhen[1] + 0.03, climb: bkClimbs[1] + 0.02,
  // ious_up: the tick on "IOUs", six more slips, the jump on "more"
  tick: bkIOUs2[1] + 0.03, u0: bkIOUs2[1] + 0.2, uStep: 0.17, more: bkMore[1] + 0.03,
  // ledger_cost: COST grows on "count" .. "cost", the ring after "cost.", the IOU slip tucks on in the pause
  cGrow: bkCount[1] + 0.02, cEnd: bkCost[1], circ: bkCost[2] + 0.05,
  // analyst_shrug: the shrugs on "business", an1's page on "shows", an2's scratch + "hm" after "loss."
  shrug: bkBusiness[1] + 0.03, page: bkShows[1] + 0.04, scratch: bkLossE[2] - 0.08 };
bkK.slip = bkK.circ + 0.32; bkK.last = bkK.more + 0.55;
// the gag (8 dB under the story): tf3 reaches for a paper ball, lobs it, it bonks off the bin's rim to the floor, he shrugs
bkK.gReach = bkK.shrug + 0.2; bkK.gGrab = bkK.gReach + 0.3; bkK.gThrow = bkK.gGrab + 0.32; bkK.gHit = bkK.gThrow + 0.4; bkK.gLand = bkK.gHit + 0.42; bkK.gShrug = bkK.gLand + 0.12;
const bkCalT = i => bkK.cal0 + i * bkK.calStep;           // page i (0 = JAN) leaves the pad
const bkSlipT = i => i < 10 ? bkK.s0 + i * bkK.sStep : bkK.u0 + (i - 10) * bkK.uStep;   // slip i lands (0..9 in ious, 10..15 in ious_up)

// ---------- the floor (p6_filing.js flFloor / flFar / flBoard / flTV1 / flTV2 / flBin / flBallDraw, copied) ----------
const BK_M = { tf3: TF_M.tf3, an1: [270, 912, 440], an2: [680, 912, 410] };
const bkP = k => P2(...BK_M[k], k);
const BK_PPL = ['tf3', 'an1', 'an2'];
const BK_BALL0 = [1290, 596], BK_BIN = [1390, 905], BK_OLDBALL = [1324, 893, -2.21], BK_BALLEND = [1240, 874];   // the ball bonks off the rim's left side and drops back onto the open floor left of the easel (clear of the host)
const BK_CELL = (800 - 24) / 10, BK_BRD = '   $965B  ';
function bkBoard(c) { for (let i = 0; i < 10; i++) { const ch = BK_BRD[i], tx = 572 + i * BK_CELL, ty = 232, th = 146;
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, BK_CELL - 6, th);
    if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + BK_CELL / 2, ty + th * 0.8); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + BK_CELL - 3, ty + th / 2); c.stroke(); c.restore(); } }
const bkTV1 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore();
  const Q = [0, 1, 2, 3, 4, 5, 6].map(i => [x + 24 + i * (w - 48) / 7, y + h * (0.78 - 0.1 * i) + (i % 2 ? -8 : 8)]), R = [...Q, [x + w - 24, y + h * 0.1]], e = R[R.length - 1];
  strokePart(c, R, 1, '#2F9E5B', 6); strokePart(c, [[e[0] - 20, e[1] + 4], e, [e[0] - 4, e[1] + 22]], 1, '#2F9E5B', 6); };
const bkTV2 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); [0.35, 0.5, 0.45, 0.68, 0.82].forEach((v, i) => mshape(c, q => q.rect(x + 22 + i * (w - 44) / 5, y + h - 16 - v * (h - 34), (w - 44) / 5 - 10, v * (h - 34)), '#7CC59A', { seed: 4850 + i, dx: 1, dy: 1, lw: 2 })); };
function bkBin(c, t) { const [x, y] = BK_BIN, d = twos(t) - bkK.gHit, r = d >= 0 ? 0.07 * Math.exp(-5 * d) * Math.sin(d * 22) : 0;
  c.save(); c.translate(x, y); c.rotate(r); c.translate(-x, -y);
  mshape(c, q => { q.moveTo(x - 30, y - 62); q.lineTo(x + 30, y - 62); q.lineTo(x + 24, y); q.lineTo(x - 24, y); q.closePath(); }, '#8A8F99', { seed: 5040, dx: 2, dy: 1 });
  mshape(c, q => q.ellipse(x, y - 62, 30, 7, 0, 0, 7), '#5C616B', { seed: 5041, dx: 1, dy: 1, lw: 2.6 }); c.restore(); }
const bkBallDraw = (c, x, y, rot, sd = 6030) => at(c, x, y, 1, q => { q.rotate(rot || 0); mshape(q, p => { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = 13 + (i % 2 ? -3 : 2); p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } p.closePath(); }, '#FFFFFF', { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  mshape(q, p => { p.moveTo(-6, -4); p.lineTo(3, 2); p.moveTo(2, -7); p.lineTo(-2, 6); }, null, { seed: sd + 1, lw: 1.6, ink: '#B9AE99' }); });

// ---------- the floor's people ----------
const BK_SEED = { tf3: 63, an1: 81 };
POSE.bkHShrug = { l: [-0.2, -0.06, 'open'], r: [0.21, -0.06, 'open'] };     // the host's shrug, palms a little higher than 'shrug' so both stay off the bottom edge; his screen-left hand lands right of the bin + the gag
POSE.bkShrug1 = { l: [-0.21, 0.02, 'open'], r: [0.2, 0.06, 'fist'] };       // an1's shrug: the back hand opens out, the front hand keeps the book
function bkTO(k, tc) { const K = bkK, [x, y, H] = BK_M[k];
  if (k === 'tf3') { const b = { x, y, H, f: 1, look: 0.5 };
    if (tc >= K.gReach && tc < K.gShrug) { if (tc >= K.gThrow + 0.1) return { ...b, look: 0.95, expr: 'raised', pose: 'hang' };
      reachPose('bkGrab', b, 'r', BK_BALL0, 'fist');
      return { ...b, look: 0.9, ...act([[0, 'smirk', 'bkGrab'], [K.gGrab + 0.1 - K.gReach, 'smirk', 'hold'], [K.gThrow - 0.08 - K.gReach, 'grin', 'flick']], tc - K.gReach) }; }
    if (tc >= K.gShrug) return { ...b, look: 0.95, expr: 'raised', pose: 'hang' };
    return { ...b, ...busy('type', tc, BK_SEED.tf3, H), look: 0.5 }; }
  if (k === 'an1') return { x, y, H, f: 1, ...busy('read', tc, BK_SEED.an1, H), look: 0.55, expr: 'thinking' };
  return { x, y, H, f: -1, build: 'petite', look: 0.6, expr: 'thinking', pose: 'hang' }; }
const BK_R = { an1: [['raise', bkK.shrug + 0.08, { expr: 'confused', pose: 'bkShrug1', D: 2.0 }], ['raise', bkK.page, { D: 0.8 }]],
  an2: [['raise', bkK.shrug + 0.14, { expr: 'confused', pose: 'shrug', D: 2.1 }], ['scratch', bkK.scratch, { vox: 'vox-hmm', voice: 'f' }]],
  tf3: [['raise', bkK.gShrug, { expr: 'raised', pose: 'shrug', D: 1.6 }]] };
const bkHand3 = tc => handOf('tf3', perform(bkTO('tf3', tc), BK_R.tf3, tc), 'r');
function bkBall(c, t) { const tc = twos(t), K = bkK;
  if (tc < K.gGrab) return bkBallDraw(c, ...BK_BALL0, 0.4);
  if (tc < K.gThrow) { const h = bkHand3(tc); return bkBallDraw(c, h[0], h[1] - 4, 0.4); }
  const p0 = bkHand3(K.gThrow), rim = [BK_BIN[0] - 18, BK_BIN[1] - 70];
  if (tc < K.gHit) { const p = (tc - K.gThrow) / (K.gHit - K.gThrow); return bkBallDraw(c, lerp(p0[0], rim[0], p), lerp(p0[1] - 4, rim[1], p) - Math.sin(p * Math.PI) * 150, p * 5); }
  if (tc < K.gLand) { const p = (tc - K.gHit) / (K.gLand - K.gHit); return bkBallDraw(c, lerp(rim[0], BK_BALLEND[0], p), lerp(rim[1], BK_BALLEND[1], p) - Math.sin(p * Math.PI) * 70, 5 + p * 4); }
  bkBallDraw(c, ...BK_BALLEND, 9.2); }
function bkFar(c, t) { const tc = twos(t); bkBoard(c);
  c.save(); c.beginPath(); c.rect(-2000, -2000, 6000, 2000 + 738); c.clip(); whoR(c, 'tf3', bkTO('tf3', tc), t, BK_R.tf3); c.restore();
  PROPS.tradeDesk(c, 150, 1650, 600, 740, { tone: 'green', seed: 1310, s: 0.55 }); }

// the open prospectus in an1's front hand (small, tilted toward him)
function bkSmallBook(c, x, y, pg) { c.save(); c.translate(x, y); c.rotate(-0.12);
  mshape(c, q => q.rect(-8, -52, 124, 78), PB.teal, { seed: 6880, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => { q.rect(-2, -48, 56, 70); q.rect(56, -48, 56, 70); }, '#FFFDF6', { seed: 6881, dx: 1, dy: 1, lw: 2.2 });
  for (let i = 0; i < 4; i++) mshape(c, q => { q.moveTo(6, -36 + i * 14); q.lineTo(46, -36 + i * 14); q.moveTo(64, -36 + i * 14); q.lineTo(104, -36 + i * 14); }, null, { seed: 6882 + i, lw: 1.6, ink: '#B9AE99' });
  if (pg > 0 && pg < 1) mshape(c, q => { const w = 56 * Math.cos(pg * Math.PI); q.rect(Math.min(56, 56 + w), -50, Math.abs(w), 72); }, '#F4EEDD', { seed: 6886, dx: 1, dy: 1, lw: 2 });
  c.restore(); }
function bkAnalysts(c, t) { const tc = twos(t);
  const p1 = whoR(c, 'an1', bkTO('an1', tc), t, BK_R.an1);
  if (castOn('an1')) { const h = handOf('an1', p1, 'r'); bkSmallBook(c, h[0] - 30, h[1] + 6, clamp((tc - bkK.page) / 0.35)); }
  whoR(c, 'an2', bkTO('an2', tc), t, BK_R.an2); }

// ---------- the flip-chart easel on the floor (paper 1300..1800 x 380..800); page 'sales' (bar_up) or 'loss' ----------
const BK_EZ = { x0: 1300, x1: 1800, y0: 380, y1: 800 };
function bkEasel(c, t, pg) { const { x0, x1, y0, y1 } = BK_EZ;
  mshape(c, q => capsule(q, 1550, y1 - 10, 1552, 878, 6, 6), '#B08A5E', { seed: 6800, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { capsule(q, x0 + 40, y0 - 20, x0 + 8, 915, 8, 8); capsule(q, x1 - 40, y0 - 20, x1 - 8, 915, 8, 8); }, WOOD, { seed: 6801, dx: 2, dy: 1 });
  shadowE(c, x0 + 8, 917, 26, 5, 0.18); shadowE(c, x1 - 8, 917, 26, 5, 0.18);
  mshape(c, q => q.rect(x0, y0, x1 - x0, y1 - y0), '#FFFFFF', { seed: 6802, dx: 3, dy: 2 });
  mshape(c, q => q.rect(x0 - 12, y0 - 14, x1 - x0 + 24, 22), PT.slate, { seed: 6803, dx: 1, dy: 1 });
  mshape(c, q => q.rect(x0 - 6, y1, x1 - x0 + 12, 14), WOOD, { seed: 6804, dx: 1, dy: 1 });
  if (pg === 'sales') bkSalesPg(c, t); else bkLossPg(c, t); }
function bkSalesPg(c, t) { const K = bkK, ax = 700, p = clamp((t - K.grow) / 0.75), h = p <= 0 ? 0 : 260 * (1 - Math.exp(-6 * p) * Math.cos(9 * p));
  mtext(c, 'SALES', 1400, 440, 44, PB.mint, { seed: 6810 });
  mshape(c, q => { q.moveTo(1340, ax); q.lineTo(1770, ax); }, null, { seed: 6811, lw: 4 });
  mshape(c, q => q.rect(1430, ax - 20, 90, 20), '#9FD8BD', { seed: 6812, dx: 1, dy: 1, lw: 2.6 });
  if (h > 1) mshape(c, q => q.rect(1600, ax - h, 90, h), PB.teal, { seed: 6813, dx: 2, dy: 1, lw: 3 });
  mtext(c, '2025', 1475, ax + 36, 26, null, { seed: 6814, passes: 1 }); mtext(c, '2026', 1645, ax + 36, 26, null, { seed: 6815, passes: 1 });
  if (t >= K.q) at(c, 1562, ax, pop(clamp((t - K.q) / 0.3)), q => { q.save(); q.setLineDash([10, 8]); q.strokeStyle = PB.coral; q.lineWidth = 4; q.strokeRect(-36, 4, 72, 82); q.restore();
    mtext(q, '?', 0, 62, 46, PB.coral, { seed: 6816 }); }); }
const BK_RUBS = [[bkK.rub1, 1560, 600], [bkK.rub2, 1556, 690]];
function bkLossPg(c, t) { const K = bkK, ax = 470, bx = 1500, bw = 120, solid = 30, bot = 770;
  mtext(c, 'LOSS', 1400, 440, 44, PB.coral, { seed: 6820 });
  mshape(c, q => { q.moveTo(1340, ax); q.lineTo(1770, ax); }, null, { seed: 6821, lw: 4 });
  mshape(c, q => q.rect(bx, ax, bw, solid), PB.coral, { seed: 6822, dx: 2, dy: 1, lw: 3 });
  // the pencil part: a thin grey outline + hatching (drawn lightly, not inked)
  c.save(); c.beginPath(); c.rect(bx, ax + solid, bw, bot - ax - solid); c.clip(); c.strokeStyle = 'rgba(110,110,122,0.55)'; c.lineWidth = 2.2; c.beginPath();
  for (let k = -bw; k < bot - ax; k += 16) { c.moveTo(bx, ax + solid + k); c.lineTo(bx + bw, ax + solid + k + bw * 0.6); } c.stroke(); c.restore();
  c.save(); c.strokeStyle = 'rgba(95,95,108,0.8)'; c.lineWidth = 2.4; c.beginPath(); wobble(c, [[bx, ax + solid], [bx, bot], [bx + bw, bot], [bx + bw, ax + solid]], 6830, 1.6); c.stroke(); c.restore();
  // the -$104B already stamped (loss_col's big beat, the same stamp look) so pencil_far opens on it
  stamp(c, t, -100, 1712, bot - 14, '-$104B', { size: 42, col: PB.coral, rot: -0.06, seed: 6823 });
  // the eraser smudges where the host's hand points (rub1, rub2) + crumbs
  // each rub wipes a pale patch through the hatching (back and forth, ~0.35 s), leaves grey zig-zag rub marks and pink eraser crumbs
  BK_RUBS.forEach(([r, x, y]) => { const a = E((t - r) / 0.35); if (a <= 0) return;
    c.save(); c.globalAlpha = 0.85 * a; c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(x, y, 50, 26, -0.3, 0, 7); c.fill();
    c.globalAlpha = 0.55 * a; c.fillStyle = '#B4B4BE'; c.beginPath(); c.ellipse(x, y, 50, 26, -0.3, 0, 7); c.ellipse(x, y, 34, 15, -0.3, 0, 7); c.fill('evenodd');
    c.globalAlpha = 0.8 * a; c.strokeStyle = '#8E8E9A'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath();
    for (let k = 0; k <= 6; k++) { const xx = x - 36 + k * 12, yy = y + (k % 2 ? -14 : 12) + k * -2; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
    c.globalAlpha = a; c.fillStyle = '#E58C99';
    for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(x + 46 + k * 8, y + 26 + (k % 3) * 7, 4.2, 0, 7); c.fill(); } c.restore(); });
  approxCue(c, t, K.ptag, '$94B ON PAPER', 1556, 648, { size: 40, rot: -0.04, seed: 6824, col: PB.ink, swipe: PB.marigold }); }

function bkNear(c, t, pg) { bkBallDraw(c, BK_OLDBALL[0], BK_OLDBALL[1], BK_OLDBALL[2], 5042); bkBin(c, t); bkEasel(c, t, pg); bkBall(c, t); bkAnalysts(c, t); }
function bkFloor(c, t, pg = 'loss') { drawPlace(c, 'trading', t, { traders: [], mail: false, tone: 'green', extras: false, label: 'ANTHROPIC', board: '', tvDraw: bkTV1, tv2Draw: bkTV2 },
  { far: cc => bkFar(cc, t), near: cc => bkNear(cc, t, pg) }); }

// ---------- the desk from above (the inserts): the prospectus, its pen and coffee ----------
const BK_DESK = '#C9CFD8';
const BK_B = { sx: 960, y0: 240, y1: 870, pw: 460 };
function bkMug(c, x, y, rip) { mshape(c, q => q.arc(x, y, 58, 0, 7), '#FFFFFF', { seed: 6840, dx: 2, dy: 1 }); mshape(c, q => q.arc(x, y, 44, 0, 7), '#6B4A2E', { seed: 6841, dx: 1, dy: 1, lw: 2 });
  mshape(c, q => { q.moveTo(x + 56, y - 14); q.quadraticCurveTo(x + 92, y, x + 56, y + 14); }, null, { seed: 6842, lw: 7 });
  if (rip > 0 && rip < 1) { c.save(); c.globalAlpha = 1 - rip; c.strokeStyle = '#D9B98A'; c.lineWidth = 3; for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(x, y, 12 + (rip * 30 + i * 12) % 40, 0, 7); c.stroke(); } c.restore(); } }
function bkPen(c, t) { const K = bkK, d = t - K.land, j = d > 0 && d < 0.25 ? Math.sin(d / 0.25 * Math.PI) * 16 : 0, roll = d > 0 ? E(d / 0.7) * 70 : 0;
  at(c, 1640 + roll, 720 - j, 1, q => { q.rotate(0.55 + roll / 26); mshape(q, p => capsule(p, -70, 0, 70, 0, 9, 9), PB.lavender, { seed: 6845, dx: 1, dy: 1 }); mshape(q, p => p.rect(46, -11, 26, 22), PB.legs, { seed: 6846, dx: 0, dy: 0, lw: 2 }); }); }
// the fine print: grey rows on a page (x0..x1), from y, n rows
function bkFine(c, x0, x1, y, n, sd) { for (let i = 0; i < n; i++) mshape(c, q => { q.moveTo(x0, y + i * 26); q.lineTo(x1 - ((i * 37) % 70), y + i * 26); }, null, { seed: sd + i, lw: 2, ink: '#B9AE99' }); }
const bkSquig = (x0, y, len, sd) => { const r = rng(sd), P = []; for (let k = 0; k <= 24; k++) P.push([x0 + k / 24 * len, y - Math.abs(Math.sin(k * 1.3 + r() * 2)) * 14]); return P; };
function bkCover(c, x0, w, y0, y1, sd) { mshape(c, q => q.rect(x0, y0, w, y1 - y0), PB.teal, { seed: sd, dx: 3, dy: 2 });
  if (w > 200) { const cx = x0 + w / 2; mshape(c, q => q.rect(cx - 170, y0 + 150, 340, 170), '#FFFFFF', { seed: sd + 1, dx: 2, dy: 1, lw: 2.6 });
    mtext(c, 'ANTHROPIC', cx, y0 + 218, 50, null, { seed: sd + 2 }); mtext(c, 'PROSPECTUS', cx, y0 + 288, 40, PB.teal, { seed: sd + 3 });
    mshape(c, q => { q.moveTo(cx - 120, y0 + 470); q.lineTo(cx + 120, y0 + 470); }, null, { seed: sd + 4, lw: 3, ink: '#FFFFFF' }); } }
function bkLeftPage(c, t) { const K = bkK, x0 = 500, x1 = 952, cx = 726;
  mshape(c, q => q.rect(x0, BK_B.y0, x1 - x0, BK_B.y1 - BK_B.y0), '#FFFDF6', { seed: 6850, dx: 2, dy: 1 }); bkFine(c, x0 + 40, x1 - 40, 360, 4, 6851);
  writeOn(c, t, K.hS, 'SALES', 610, 314, 54, PB.mint, { rate: 26, seed: 6856 });
  writeOn(c, t, K.tot, '$33.24B', cx, 540, 92, PB.mint, { rate: 26, seed: 6857, lw: 5 });
  writeOn(c, t, K.nine, 'NINE MONTHS', cx, 616, 42, null, { rate: 30, seed: 6858 });
  if (t >= K.ring) strokePart(c, circlePts(cx, 512, 200, 64, 6859), since(t, K.ring, 0.38), PB.teal, 7);
  // a bold up arrow: the shaft, then its head right behind it (the head starts before the shaft ends)
  if (t >= K.arrow) { strokePart(c, [[cx - 44, 760], [cx + 46, 664]], since(t, K.arrow, 0.16), PB.teal, 12);
    if (t >= K.arrow + 0.1) strokePart(c, [[cx - 4, 656], [cx + 50, 660], [cx + 48, 714]], since(t, K.arrow + 0.1, 0.1), PB.teal, 12); } }
function bkRightPage(c, t) { const K = bkK, x0 = 968, x1 = 1420, cx = 1194;
  mshape(c, q => q.rect(x0, BK_B.y0, x1 - x0, BK_B.y1 - BK_B.y0), '#FFFDF6', { seed: 6860, dx: 2, dy: 1 }); bkFine(c, x0 + 40, x1 - 40, 360, 4, 6861);
  writeOn(c, t, K.hL, 'LOSS', 1060, 314, 54, PB.coral, { rate: 26, seed: 6866 });
  [0, 1, 2].forEach(i => { const t0 = K.r1 + i * 0.2; if (t >= t0) strokePart(c, bkSquig(x0 + 60, 520 + i * 52, 320 - i * 40, 6867 + i), since(t, t0, 0.18), i === 2 ? PB.coral : '#8A8F99', 4); });
  if (t >= K.under) { strokePart(c, [[x0 + 50, 690], [x1 - 50, 690]], since(t, K.under, 0.2), PB.ink, 5); strokePart(c, [[x0 + 50, 700], [x1 - 50, 700]], since(t, K.under + 0.1, 0.2), PB.ink, 5); }
  stamp(c, t, K.hit - 0.12, cx, 790, '-$104B', { size: 104, col: PB.coral, rot: -0.06, seed: 6870 }); }
// the book: a closed prospectus falls onto the right half and thuds; the cover swings open on the spine (x 960)
function bkBook(c, t) { const K = bkK, { sx, y0, y1, pw } = BK_B;
  if (t < K.slide) return;
  if (t < K.land) { const p = clamp((t - K.fall) / (K.land - K.fall)), s = 1 + 0.45 * (1 - p) * (1 - p), cx = sx + pw / 2 + 1000 * (1 - E(clamp((t - K.slide) / (K.fall - K.slide)))), cy = (y0 + y1) / 2;
    shadowE(c, cx + 20, cy + 30 + 0, pw * 0.5 * (0.6 + 0.4 * p), (y1 - y0) * 0.5 * (0.6 + 0.4 * p), 0.12 + 0.2 * p);
    c.save(); c.translate(cx, cy - 120 * (1 - p)); c.scale(s, s); c.rotate(-0.05 * (1 - p)); c.translate(-(sx + pw / 2), -cy);
    mshape(c, q => q.rect(sx + 8, y0 + 10, pw + 14, y1 - y0 + 12), '#F4EEDD', { seed: 6874, dx: 1, dy: 1 }); bkCover(c, sx, pw, y0, y1, 6875); c.restore(); return; }
  shadowE(c, sx + 30, y1 + 14, pw + 40, 20, 0.16);
  const op = since(t, K.open, 0.4), a = E(op) * Math.PI;
  if (op <= 0) { mshape(c, q => q.rect(sx + 8, y0 + 10, pw + 14, y1 - y0 + 12), '#F4EEDD', { seed: 6874, dx: 1, dy: 1 });
    const lift = t >= K.lift ? Math.sin(clamp((t - K.lift) / 0.35) * Math.PI) * 12 : 0;   // the cover lifts a hair on "finally"
    bkCover(c, sx, pw - lift * 0.6, y0, y1, 6875); return; }
  mshape(c, q => q.rect(sx - pw - 14, y0 - 6, 2 * pw + 28, y1 - y0 + 12), PB.teal, { seed: 6876, dx: 2, dy: 1 });
  bkRightPage(c, t);
  if (a >= Math.PI / 2) bkLeftPage(c, t);
  const w = pw * Math.cos(a);
  if (op < 1) { if (w > 0) bkCover(c, sx, w, y0 - 10 * Math.sin(a), y1 + 10 * Math.sin(a), 6875); else mshape(c, q => q.rect(sx + w, y0 - 10 * Math.sin(a), -w, y1 - y0 + 20 * Math.sin(a)), '#F4EEDD', { seed: 6877, dx: 1, dy: 1 }); }
  mshape(c, q => { q.moveTo(sx, y0 - 4); q.lineTo(sx, y1 + 4); }, null, { seed: 6878, lw: 4 });
  // the ribbon bookmark settles after the swing
  const rb = t - K.open - 0.4, sw = rb > 0 ? 0.25 * Math.exp(-3 * rb) * Math.cos(rb * 9) : 0.25;
  c.save(); c.translate(sx + 4, y1); c.rotate(sw); mshape(c, q => { q.moveTo(-8, 0); q.lineTo(8, 0); q.lineTo(8, 70); q.lineTo(0, 58); q.lineTo(-8, 70); q.closePath(); }, PB.coral, { seed: 6879, dx: 1, dy: 1, lw: 2 }); c.restore(); }
function bkDeskView(c, t) { deskTop(c, BK_DESK, 6890); const d = t - bkK.land;
  bkMug(c, 300, 420, d > 0 ? d / 1.0 : 0); mshape(c, q => q.rect(170, 620, 210, 260), '#FFFFFF', { seed: 6895, dx: 2, dy: 1 }); bkFine(c, 195, 355, 660, 7, 6896);
  bkPen(c, t); bkBook(c, t); }

// ---------- calendar_9: a desk calendar pad (p6.js deskCal); nine pages fan out ----------
const BK_MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'];
const BK_PAD = { x: 120, y: 600, s: 1.0 }, BK_FS = 0.68;
const bkFan = i => [470 + i * 160, 330 + 70 * Math.abs(i - 4) / 4, (i - 4) * 0.05];
function bkCalView(c, t) { const K = bkK; deskTop(c, BK_DESK, 6900);
  const torn = BK_MON.slice(0, 9).filter((m, i) => t >= bkCalT(i)).length, fl = t >= K.brk + 0.95 ? Math.sin(clamp((t - K.brk - 0.95) / 0.3) * Math.PI) : 0;
  shadowE(c, BK_PAD.x + 116, BK_PAD.y + 214, 120, 10, 0.18);
  mshape(c, q => q.rect(BK_PAD.x + 6, BK_PAD.y + 8, 220, 210), '#E9E2CF', { seed: 6901, dx: 1, dy: 1 });
  c.save(); c.translate(0, -fl * 6); deskCal(c, BK_PAD.x, BK_PAD.y, BK_PAD.s, '2026', BK_MON[torn], { seed: 6150, size: 78 }); c.restore();
  for (let i = 0; i < 9; i++) { const t0 = bkCalT(i); if (t < t0) continue; const p = E((t - t0) / 0.28), [fx, fy, fr] = bkFan(i), s = lerp(1, BK_FS, p),
      x = lerp(BK_PAD.x + 110, fx, p), y = lerp(BK_PAD.y + 105, fy, p) - Math.sin(p * Math.PI) * 90;
    c.save(); c.translate(x, y); c.rotate(fr * p + Math.sin(p * Math.PI) * 0.2); shadowE(c, 6, 110 * s, 100 * s, 8, 0.12 * p);
    deskCal(c, -110 * s, -105 * s, s, '2026', BK_MON[i], { seed: 6910 + i, size: 78 }); c.restore(); }
  if (t >= K.brk) { const P = [[400, 560], [400, 590], [1830, 590], [1830, 560]]; strokePart(c, densify(P, 10), since(t, K.brk, 0.4), PB.coral, 8); } }

// ---------- the IOU stack + its VALUE meter (ious, iou_turn, ious_up), the desk from above ----------
const BK_ST = { x: 860, base: 830, w: 300, slab: 14, ch: 120 }, BK_MT = { x: 1300, y0: 340, y1: 800, w: 76 };
const bkSlips = t => { let n = 0; for (let i = 0; i < 16; i++) if (t >= bkSlipT(i) + 0.12) n++; return n; };
// the meter's level 0..1: one notch a slip in ious, a climb on "climbs", a tick on "IOUs", a jump on "more"
function bkLevel(t) { const K = bkK, n = Math.min(10, bkSlips(t)); let v = 0.08 + 0.035 * n;
  v += 0.14 * E((t - K.climb) / 0.4) + 0.08 * snap(t, K.tick, 0.16) + 0.06 * since(t, K.u0, 1.0) + 0.14 * snap(t, K.more, 0.2); return Math.min(v, 0.97); }
function bkMeter(c, t) { const { x, y0, y1, w } = BK_MT, v = bkLevel(t), fy = y1 - 12 - v * (y1 - y0 - 24);
  mtext(c, 'VALUE', x, y0 - 22, 34, null, { seed: 6930 });
  mshape(c, q => rrect(q, x - w / 2, y0, w, y1 - y0, 30), '#FFFFFF', { seed: 6931, dx: 2, dy: 1 });
  c.save(); c.beginPath(); rrect(c, x - w / 2 + 10, y0 + 10, w - 20, y1 - y0 - 20, 22); c.clip(); c.fillStyle = PB.teal; c.fillRect(x - w / 2, fy, w, y1 - fy); c.restore();
  for (let i = 1; i < 10; i++) mshape(c, q => { const yy = y1 - 12 - i / 10 * (y1 - y0 - 24); q.moveTo(x + w / 2 - 4, yy); q.lineTo(x + w / 2 + 16, yy); }, null, { seed: 6932 + i, lw: 2.4 });
  mshape(c, q => { q.moveTo(x - w / 2 - 28, fy); q.lineTo(x - w / 2 - 6, fy - 12); q.lineTo(x - w / 2 - 6, fy + 12); q.closePath(); }, PB.coral, { seed: 6945, dx: 1, dy: 1, lw: 2 }); }
function bkIOU(c, x, y, sd) { mshape(c, q => q.rect(x - BK_ST.w / 2, y - BK_ST.ch, BK_ST.w, BK_ST.ch), '#FFFDF6', { seed: sd, dx: 2, dy: 1, lw: 2.6 });
  mtext(c, 'IOU', x - 50, y - 44, 50, PB.lavender, { seed: sd + 1 }); mshape(c, q => { q.moveTo(x + 10, y - 34); q.lineTo(x + 120, y - 34); }, null, { seed: sd + 2, lw: 2 });
  strokePart(c, bkSquig(x + 20, y - 40, 90, sd + 3), 1, PB.ink, 2.4); }
function bkStack(c, t) { const K = bkK, { x, w, slab } = BK_ST, base = BK_ST.base - 3 * slab, n = bkSlips(t), fp = since(t, K.flip, 0.36);
  shadowE(c, x + 10, BK_ST.base + 6, w * 0.6, 12, 0.18);
  // an old stack of 3 slabs is already on the desk at the first frame (the view must not open bare)
  for (let i = 0; i < 3; i++) mshape(c, q => q.rect(x - w / 2 + ((i * 5) % 7) - 3, BK_ST.base - (i + 1) * slab, w, slab), '#F4EEDD', { seed: 6960 + i, dx: 1, dy: 1, lw: 2 });
  if (n === 0) bkIOU(c, x, base, 6979);
  // the slabs (every item under the top one), the share certificate's edge marigold once a slip lands on it
  for (let i = 0; i < n - 1; i++) mshape(c, q => q.rect(x - w / 2 + ((i * 7) % 9) - 4, base - (i + 1) * slab, w, slab), i === 9 ? '#F7D98A' : '#F4EEDD', { seed: 6950 + i, dx: 1, dy: 1, lw: 2 });
  const topY = base - Math.max(0, n - 1) * slab;
  if (n > 0) { if (n - 1 === 9 && fp > 0) { const sx = Math.cos(fp * Math.PI), hop = t >= K.hop ? Math.sin(clamp((t - K.hop) / 0.3) * Math.PI) * 18 : 0;
      c.save(); c.translate(x, topY - (sx > 0 ? BK_ST.ch / 2 : 100) - hop); c.scale(Math.abs(sx) < 0.02 ? 0.02 : Math.abs(sx), 1);
      if (sx > 0) bkIOU(c, 0, BK_ST.ch / 2, 6970); else shareCert(c, 0, 0, 1, { seed: 6975 }); c.restore();
      if (t >= K.flip + 0.36) { const g = since(t, K.flip + 0.36, 0.5); if (g < 1) { c.save(); c.globalAlpha = 1 - g; c.strokeStyle = PB.marigold; c.lineWidth = 5;
          for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, r0 = 170 + g * 40; c.beginPath(); c.moveTo(x + Math.cos(a) * r0, topY - 100 + Math.sin(a) * r0 * 0.7); c.lineTo(x + Math.cos(a) * (r0 + 30), topY - 100 + Math.sin(a) * (r0 + 30) * 0.7); c.stroke(); } c.restore(); } } }
    else bkIOU(c, x, topY, 6980 + n); }
  // the slip falling in now
  for (let i = 0; i < 16; i++) { const t0 = bkSlipT(i); if (t < t0 || t >= t0 + 0.12) continue; const p = (t - t0) / 0.12, yT = base - i * slab;
    c.save(); c.globalAlpha = 0.5 + 0.5 * p; bkIOU(c, x + (1 - p) * 30, yT - (1 - p) * 160, 6980 + i + 1); c.restore(); } }
function bkIouView(c, t) { deskTop(c, BK_DESK, 6990); bkMeter(c, t); bkStack(c, t); }

// ---------- ledger_cost: a ledger sheet: SALES / COST / LOSS; the COST line grows ----------
function bkLedger(c, t) { const K = bkK; deskTop(c, BK_DESK, 7000);
  mshape(c, q => q.rect(330, 230, 1260, 630), '#EEF6EC', { seed: 7001, dx: 3, dy: 2 });
  for (let i = 0; i < 9; i++) mshape(c, q => { q.moveTo(350, 300 + i * 64); q.lineTo(1570, 300 + i * 64); }, null, { seed: 7002 + i, lw: 1.8, ink: '#9FC6A8' });
  mshape(c, q => { q.moveTo(660, 240); q.lineTo(660, 850); }, null, { seed: 7012, lw: 2.4, ink: PB.coral });
  mtext(c, 'SALES', 500, 400, 52, null, { seed: 7013 }); mtext(c, '$33.24B', 1360, 400, 60, PB.mint, { seed: 7014 });
  mtext(c, 'COST', 500, 560, 52, null, { seed: 7015 });
  const g = clamp((t - K.cGrow) / Math.max(0.3, K.cEnd - K.cGrow)), L = 760 * E(g);
  if (L > 2) { mshape(c, q => q.rect(700, 520, L, 50), '#C9CED6', { seed: 7016, dx: 2, dy: 1, lw: 2.6 });
    c.save(); c.beginPath(); c.rect(700, 520, L, 50); c.clip(); c.strokeStyle = 'rgba(110,110,122,0.5)'; c.lineWidth = 2; c.beginPath(); for (let k = 0; k < 800; k += 16) { c.moveTo(700 + k, 570); c.lineTo(730 + k, 520); } c.stroke(); c.restore(); }
  mtext(c, 'LOSS', 500, 720, 52, null, { seed: 7017 }); mtext(c, '-$104B', 1360, 720, 60, PB.coral, { seed: 7018 });
  if (t >= K.circ) strokePart(c, circlePts(500, 542, 112, 52, 7019), since(t, K.circ, 0.38), PB.coral, 8);
  if (t >= K.slip) { const x = slideTo(t, K.slip, 0.35, 1760, 1430); c.save(); c.translate(x, 545); c.rotate(-0.08); c.scale(0.5, 0.5); bkIOU(c, 0, 60, 7020); c.restore(); } }

// ---------- the host: A corner LEFT over the easel corner (pencil_far), B pop-up RIGHT over the floor (analyst_shrug) ----------
const BK_PAPER = [1556, 640];
Object.assign(HOSTS, {
  pencil_far: { kind: 'A', x: 250, y: 1290, H: 880, f: 1, tOut: V1('pencil_far') - V0('pencil_far') - 0.6, aim: BK_PAPER,
    // his pointing hand goes to each rub spot and wiggles back and forth while the eraser smudge appears (hostOutside aims with 'point': no thumb pose)
    aimScreen: t => { const tc = twos(t), r = tc < bkK.rub2 - 0.1 ? BK_RUBS[0] : BK_RUBS[1], d = tc - r[0], w = d > -0.05 && d < 0.4 ? Math.sin(d * Math.PI * 2 * 5) * 22 : 0;
      return toScreen(VIEWS.pencil_far.mv, VW('pencil_far'), t, r[1] + w, r[2] - w * 0.3); },
    keys: [[0, 'thinking', 'chin'], [bkK.rub1 - 0.18 - V0('pencil_far'), 'thinking', 'AIM'], [bkK.back - V0('pencil_far'), 'thinking', 'chin']],
    keep: [[BK_EZ.x0, BK_EZ.y0, BK_EZ.x1, BK_EZ.y1, 'the loss chart']] } });

// ---------- the views ----------
const BK_FBAR = [1.8, 1387, 600], BK_FPEN = [1.7, 1355, 560];
Object.assign(VIEWS, {
  // the desk from above, the whole book; a jolt on the thud; OCTOBER 26, 2026 on "October"
  prospectus: { mv: MOVE.shake([1.0, 960, 540], { hits: [[bkK.land, 7]] }), draw: (c, t) => { bkDeskView(c, t); swipeLabel(c, t, bkK.tag, 140, 122, 'OCTOBER 26, 2026', { size: 46, seed: 6801 }); } },
  // closer on the book, hand-held
  book_open: { mv: MOVE.hand([1.3, 960, 555], { hand: 1.0 }), draw: bkDeskView },
  // the calendar pad and the fan, a slow pan
  calendar_9: { mv: { a: [1.04, 940, 545], b: [1.04, 985, 545] }, draw: bkCalView },
  // close on the SALES page (framed low enough that the right page's LOSS header stays clear of the counter)
  sales_col: { mv: { a: [1.6, 726, 470], b: [1.66, 728, 474] }, draw: bkDeskView },
  // the easel's SALES page, hand-held; ~1,200% on the floor at the left
  bar_up: { mv: MOVE.hand(BK_FBAR, { hand: 1.0 }), draw: (c, t) => { bkFloor(c, t, 'sales'); approxCue(c, t, bkK.cue, '1,200%', 1450, 560, { size: 52, seed: 6805 }); }, ppl: () => BK_PPL.map(bkP) },
  // close on the LOSS page; the page shudders on the stamp
  loss_col: { mv: MOVE.shake([1.6, 1194, 556], { hits: [[bkK.hit, 10]] }), draw: bkDeskView },
  // the easel's LOSS page with the floor around it; host A corner LEFT; level, a slow rise
  pencil_far: { mv: LEVEL.low(BK_FPEN), draw: (c, t) => bkFloor(c, t, 'loss'), host: true, ppl: () => BK_PPL.map(bkP) },
  // the IOU stack + meter from above, hand-held
  ious: { mv: MOVE.hand([1.0, 960, 560], { hand: 1.0 }), draw: bkIouView },
  // closer on the stack top + meter
  iou_turn: { mv: { a: [2.0, 1070, 600], b: [2.1, 1074, 596] }, draw: bkIouView },
  // the stack + meter, a slow pan
  ious_up: { mv: MOVE.pan([1.2, 1080, 560], { d: 50 }), draw: bkIouView },
  // the ledger sheet, hand-held
  ledger_cost: { mv: MOVE.hand([1.12, 960, 545], { hand: 1.0 }), draw: bkLedger },
  // the whole floor; host B pop-up RIGHT; level, a slow sink
  analyst_shrug: { mv: LEVEL.high([1.0, 960, 540]), draw: (c, t) => bkFloor(c, t, 'loss'), ppl: () => BK_PPL.map(bkP) } });
Object.assign(ALIVE_QUIET, {});
Object.assign(LAYOUT_OK, { pencil_far: { '   $94B ON PAPER': 'the row puts the ~$94B ON PAPER tag ON the pencil part of the loss chart' },
  analyst_shrug: { '   $94B ON PAPER': 'the same tag stays on the easel chart pencil part from pencil_far (props do not pop across cuts)' } });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the trading floor's crowd at -38 (Part 5's level), ONE bed over the whole block (every insert is one of the floor's desks).
BEDS.push(['crowd-talking', V0('prospectus'), V1('analyst_shrug'), bedGain('crowd-talking', -38)]);
// BIG BEAT: -$104B stamps down at bkK.hit (0.45 s after "billion."): a dry 'impact-big' + 'body-fall-heavy' under the 'stamp-thud', the camera shudder.
EVENT_BLOCKS.push((add, ev, S) => { const K = bkK, v = id => V0(id), e = id => V1(id);
  // prospectus: the tag, the fall, the thud, the pen jumps + rolls, the coffee, the cover lifts
  add(K.tag, S.badge, -14); add(K.fall, 'whoosh-air', -22); add(K.land, 'wood-hard-hit', -12); add(K.land, 'drum-impact-subtle', -18);
  add(K.land + 0.04, 'metal-tap-pin', -26); add(K.land + 0.12, 'coin-slide', -32); add(K.land + 0.3, 'liquid-pour', -38); add(K.lift, 'paper-flick', -28);
  // book_open: the cover swings, SALES, LOSS, the ribbon settles
  add(K.open, 'paper-page-big', -14); add(K.hS, S.write, -16); add(K.hL, S.write, -16); add(K.open + 0.45, 'paper-flick', -30);
  // calendar_9: nine tear-offs, the bracket, the pad's page flutters
  for (let i = 0; i < 9; i++) add(bkCalT(i), 'paper-flick', i % 2 ? -24 : -21);
  add(K.brk, S.write, -16); add(K.brk + 0.95, 'paper-flick', -30);
  // sales_col: the total, NINE MONTHS, the ring, the arrow
  add(K.tot, S.write, -14); add(K.nine, S.write, -18); add(K.ring, S.write, -18); add(K.arrow, S.write, -18);
  // bar_up: the bar shoots up, the cue, the "?" bar; tf3 typing behind
  add(K.grow, 'sweep-small', -16); add(K.grow + 0.02, 'pop-long', -22); ev.push(...cueEvents([{ t: K.cue }])); add(K.q, S.pop, -18);
  ev.push(...busyEvents('type', v('bar_up'), e('bar_up'), BK_SEED.tf3, { gain: -36 }));
  // loss_col: the three rows, the double line, THE STAMP
  [0, 1, 2].forEach(i => add(K.r1 + i * 0.2, 'pen-writing', -22 - i * 2)); add(K.under, S.write, -18);
  add(K.hit, 'stamp-thud', -10); add(K.hit, 'impact-big', -14); add(K.hit + 0.02, 'body-fall-heavy', -18);
  // pencil_far: the host's chin, the two rubs (smudge + crumbs), the tag, back to his chin, he sinks; tf3 typing
  add(K.chin, 'sweep-small', -28); add(K.rub1, 'papers-moving', -24); add(K.rub2, 'papers-moving', -26); ev.push(...cueEvents([{ t: K.ptag }]));
  add(K.back, 'sweep-small', -30); add(v('pencil_far') + HOSTS.pencil_far.tOut, 'sweep-small', -28);
  ev.push(...busyEvents('type', v('pencil_far'), e('pencil_far'), BK_SEED.tf3, { gain: -38 }));
  // ious / ious_up: each slip lands, the meter ticks every other slip; iou_turn: the flip, the certificate, its hop, the climb
  for (let i = 0; i < 16; i++) { add(bkSlipT(i) + 0.12, 'paper-flick', i % 2 ? -27 : -25); if (i < 10 && i % 2) add(bkSlipT(i) + 0.16, 'metal-tap-pin', -32); }
  add(K.flip, 'paper-page-big', -16); add(K.flip + 0.18, 'quick-swoosh-accent', -24); add(K.flip + 0.36, S.pop, -16); add(K.flip + 0.38, 'sparkle-magic', -26);
  add(K.hop, 'paper-flick', -26); add(K.climb, 'sweep-small', -20); [0.1, 0.2, 0.3].forEach(d => add(K.climb + d, 'metal-tap-pin', -30));
  add(K.tick, 'metal-tap-pin', -24); add(K.more, 'coin-ding', -20); add(K.more + 0.05, 'sweep-small', -24);
  // ledger_cost: COST grows (a marker drawing it), the ring, the slip slides in
  add(K.cGrow, 'pen-writing', -20); add(K.circ, S.write, -16); add(K.slip, 'paper-slide', -20);
  // analyst_shrug: the host pops up, the three shrugs, an1's page, an2's scratch + "hm"; the gag 8 dB under; the host sinks; an1 reading
  add(K.shrug + 0.1, 'sweep-small', -26); add(K.shrug + 0.16, 'sweep-small', -28);
  add(K.page, 'paper-flick', -24); add(K.scratch + 0.05, 'sweep-small', -30); ev.push(...voxEvents(BK_R.an2.filter(r => r[0] === 'scratch'), 'f'));
  add(K.gGrab, 'paper-flick', -34); add(K.gThrow, 'quick-swoosh-accent', -34); add(K.gHit, 'metal-tap-pin', -32); add(K.gLand, 'paper-flick', -36); add(K.gShrug, 'sweep-small', -34); });

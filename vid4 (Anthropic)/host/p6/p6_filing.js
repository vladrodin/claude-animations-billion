// Part 6 block A: Filing (turn:mailbox .. answer_tag), script shot a6_filing ({aim: intrigue}), script v2.3 / Kai's final voice.
// Edit ONLY this file for these views; every top-level name starts with fl. The trading floor as Part 5 left it (p5_seriesH.js copied under fl:
// kit_b `trading`, label ANTHROPIC, board $965B, desk screens green, tf1-4 behind the far desk (clipped above y 738, the far desk redrawn over
// them), tfN on the floor, the grey bin + A's paper ball on the floor). The floor's desk mailbox is ON (kit spot 1530,600, drawn here at 1.5x so
// the envelope reads). tf4 is away from her desk in this block: her spot (1500) is where the mailbox stands, and one gap left (1350) she touched
// tf3 (contact check). JUNE 2026.
//   mailbox       the floor's mailbox as a panel on the page (hand-held): THE ANSWER writes on the top margin as the turn lands; a courier's hand
//                 pushes a manila envelope marked CONFIDENTIAL down into the slot (it sticks out half way); tf3 turns to it, eyebrows up, "hm?"
//                 in the gap after "market."; JUNE 1, 2026 on "June".
//   envelope_eye  medium close on tfN (left), tf3 behind, the mailbox + envelope right: he turns toward it and raises an eyebrow on "confidential" (anticipation ->
//                 snap -> settle), then squints.
//   sec_label     close on the envelope in the slot: the address label writes on U.S. SECURITIES AND / EXCHANGE COMMISSION / (SEC) on "SEC",
//                 a coral ring round (SEC) on "US", WATCHDOG slaps on (a jolt) on "watchdog"; on "It's" something inside bumps the envelope twice.
//   stock_paper   a medium of the mailbox (the desk corner as a panel on the right of the page): the envelope's flap pops open and a blank
//                 share certificate slides up out of it on "shares"; it glints on "public". Host B pop-up LEFT in the margin, excited present.
//   pie_shares    Part 1's pie (eight slices, the coral one): the slices part on "same"; knife cuts across it on "cut", finer cuts on "small",
//                 it trembles, and in the pause after "small." it bursts into ~200 tiny share certificates (THE BIG BEAT, a jolt).
//   ticker_blank  a stock-ticker board of dashes (a cursor blinking), a phone in a hand below it: NOT YET LISTED on the first beat; the dashes
//                 flicker on "trade"; on "anyone" the thumb taps the phone's BUY button: it presses and shakes (nothing to buy); again on "buy";
//                 a "?" pops after "one.".
//   answer_tag    the whole floor as a panel (left), level, a slow rise; host B pop-up RIGHT in the margin, smirk, pointing at the mailbox with
//                 a tag THE ANSWER IS IN HERE hanging from his hand; he sinks out on "somewhere". Background gag (small, behind the story): tf3
//                 lobs the paper ball off his desk at the bin and it drops IN (the bin wobbles), a quiet fist-pump. tfN looks up on "answer"
//                 and scratches his head on "somewhere".
// Word times: timeline.js WORDS (Kai's v2.3 stamps).

// ---------- the voice: every time below comes from these words ----------
const flMkt = wd('market', V0('mailbox') - 0.7), flJune = wd('June', flMkt[2]), flConf = wd('confidential', V0('envelope_eye') - 0.1);
const flSEC = wd('SEC', V0('sec_label') - 0.1), flUS = wd('US', flSEC[2]), flWatch = wd('watchdog', flUS[2]), flIts = wd('Its', flWatch[2]);
const flShares = wd('shares', V0('stock_paper') - 0.05), flPublic = wd('public', flShares[2]);
const flSame = wd('same', V0('pie_shares') - 0.1), flSlices = wd('slices', flSame[2]), flCut = wd('cut', flSlices[2]), flSmall = wd('small', flCut[2]);
const flTrade = wd('trade', V0('ticker_blank') - 0.05), flAnyone = wd('anyone', flTrade[2]), flBuy = wd('buy', flAnyone[2]), flOne = wd('one', flBuy[2]);
const flLast = wd('Last', V0('answer_tag') - 0.1), flStop = wd('stop', flLast[2]), flAnswer = wd('answer', flStop[2]), flSome = wd('somewhere', flAnswer[2]);
const flK = {
  // mailbox: the header as the turn lands; the envelope + hand in, seated, the hand lets go; tf3 looks, "hm?" in the gap after "market."; the date
  head: V0('mailbox') + 0.08, eIn: V0('mailbox') + 0.28, eLand: V0('mailbox') + 0.86, t4Hm: flMkt[2] + 0.06, june: flJune[1] + 0.02,
  // envelope_eye: tfN turns, raises an eyebrow on "confidential", squints after it
  nTurn: V0('envelope_eye') + 0.2, nRaise: flConf[1] + 0.04, nSquint: flConf[2] + 0.62,
  // sec_label: the label's three lines from "SEC" (the last on "US"), the ring after it, WATCHDOG on "watchdog", the bumps on "It's"
  l1: flSEC[1] - 0.02, dog: flWatch[1] + 0.02, bump1: flIts[1] + 0.05,
  // stock_paper: the flap, the certificate up on "shares", its glint on "public"
  flap: V0('stock_paper') + 0.16, cert: flShares[1], glint: flPublic[1] + 0.08,
  // pie_shares: the slices part, the coral slice nods, the cuts, the tremble, THE HIT ~0.45 s after "small."
  part: flSame[1] + 0.02, nodS: flSlices[1] + 0.05, cut1: flCut[1] + 0.02, cut2: flSmall[1] + 0.02, shk: flSmall[2] + 0.04, hit: flSmall[2] + 0.24,
  // ticker_blank: the tag, the dashes flicker on "trade", the taps on "anyone" and "buy", the "?" after "one."
  tag: V0('ticker_blank') + 0.08, flick: flTrade[1] + 0.02, tap1: flAnyone[1] + 0.02, tap2: flBuy[1] + 0.02, q: flOne[2] + 0.08,
  // answer_tag: the gag (reach, pick, lob, in), tfN looks up on "answer", scratches his head on "somewhere"
  gReach: V0('answer_tag') + 0.02, gGrab: V0('answer_tag') + 0.32, gThrow: flStop[1] + 0.02, nAns: flAnswer[1] + 0.04, scratch: flSome[1] + 0.06 };
flK.hOut = flK.eLand + 0.14; flK.t4Look = flK.eLand + 0.12; flK.t4Back = flK.june + 0.7; flK.l2 = flK.l1 + 0.64; flK.l3 = flK.l2 + 0.64; flK.ring = flK.l3 + 0.24;
flK.bump2 = flK.bump1 + 0.6; flK.gIn = flK.gThrow + 0.4; flK.gYes = flK.gIn + 0.06;

// ---------- the floor's people (p6.js tf1-3 / tfN, Part 5's looks and marks; tf4 away) ----------
const FL_M = TF_M, FL_FAR = ['tf1', 'tf2', 'tf3'];
const FL_F = { tf1: 1, tf2: -1, tf3: 1, tfN: -1 };
const flBase = k => ({ x: FL_M[k][0], y: FL_M[k][1], H: FL_M[k][2], f: FL_F[k], look: 0.5, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) });
const flP = k => P2(...FL_M[k], k);
const FL_PPL = ['tf1', 'tf2', 'tfN', 'tf3'];
const FL_BALL0 = [1290, 596], FL_BIN = [1390, 905], FL_OLDBALL = [1324, 893, -2.21];   // Part 5's ball spot on tf3's desk, the bin, A's ball on the floor
const FL_SEED = { tf1: 61, tf2: 62, tf3: 63 };
function flTO(k, tc) { const K = flK, b = flBase(k), typing = () => ({ ...b, ...busy('type', tc, FL_SEED[k], FL_M[k][2]), look: 0.5 });
  if (k === 'tf3' && tc >= K.t4Look && tc < K.t4Back) return { ...b, look: 0.92, expr: 'thinking', pose: 'hang' };
  if (k === 'tf3' && tc >= K.gReach && tc < K.gYes + 1.3) { if (tc >= K.gThrow + 0.1) return { ...b, look: 0.9, expr: tc >= K.gYes ? 'excited' : 'raised', pose: 'hang' };
    reachPose('flGrab', b, 'r', FL_BALL0, 'fist');
    return { ...b, look: 0.9, ...act([[0, 'smirk', 'flGrab'], [K.gGrab + 0.1 - K.gReach, 'smirk', 'hold'], [K.gThrow - 0.08 - K.gReach, 'grin', 'flick']], tc - K.gReach) }; }
  if (k === 'tfN') { if (tc < K.nTurn) return { ...b, f: -1, look: 0.45, expr: 'thinking' };
    const o = { ...b, ...turnAt(tc, K.nTurn, -1, 1, tc < K.nSquint ? 1 : 0.85), expr: tc >= K.nSquint ? 'thinking' : tc >= K.nRaise ? 'flCock' : 'flLow' };
    if (tc >= K.scratch) return { ...o, ...act([[0, 'confused', 'headscratch']], tc - K.scratch) };
    return o; }
  return typing(); }
// tfN's eyebrow on "confidential": anticipation (flLow: both brows dip, eyes slide right to the envelope) -> snap (REACT.raise hop) to flCock
// (ONE brow cocked high, arched up at its outer end; the other pressed low on the eye) -> held until nSquint, then 'thinking'.
// His kit fringe ('short') comes down to the brow line, so a raised brow vanishes in the dark hair: in envelope_eye only (the close, the
// change sits on the cut) flWhoN swaps his hair part for the same cap with the fringe swept higher, leaving skin for the raise.
EXPR.flLow = { brows: [[-0.12, -0.12], [-0.12, 0.12]], eyes: 'side', mouth: 'flat' };
EXPR.flCock = { brows: [[-0.16, -0.2], [0.16, -0.2]], eyes: 'side', mouth: 'flat' };
const flCapHigh = (r, cy) => c => { c.moveTo(-r * 1.03, cy); c.arc(0, cy, r * 1.03, Math.PI - 0.12, Math.PI * 2 + 0.12); c.lineTo(r * 0.98, cy - r * 0.36);
  c.quadraticCurveTo(r * 0.45, cy - r * 0.9, -r * 0.15, cy - r * 0.76); c.quadraticCurveTo(-r * 0.82, cy - r * 0.6, -r * 1.03, cy); c.closePath(); };
// tfN drawn as actFig does (perform + life + blink + shadow), with the higher fringe in envelope_eye
function flWhoN(c, t) { const k = 'tfN', tc = twos(t), o = { look: 0.5, ...flTO(k, tc) }, p = perform(o, FL_R.tfN, tc); if (!castOn(k)) return p;
  const L = life(SEED[k], tc, 0), [F, pal] = person(k, p); F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot;
  if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (t >= V0('envelope_eye') && t < V1('envelope_eye')) { const r = 0.2 * p.H, cy = -p.H + r + (p.hop || 0);
    F.parts = F.parts.map(q => q.mat === 'hair' ? { ...q, path: flCapHigh(r, cy) } : q);
    // the pupils slide further right (toward the envelope) than the kit's 'side' eyes for the anticipation and the raise
    if (p.expr === 'flLow' || p.expr === 'flCock') F.feats = F.feats.map(ft => ft.kind === 'fill' && ft.mat === 'ink' ? { ...ft, path: q => { q.translate(0.08 * r, 0); ft.path(q); } } : ft); }
  const [rx, ry] = p.shadow || [70, 10]; shadowE(c, p.x, p.y + 4, rx, ry, 0.1); drawFig(c, F, pal, SEED[k]); return p; }
const FL_R = { tfN: [['raise', flK.nRaise, { expr: 'flCock' }], ['raise', flK.nAns]], tf3: [['raise', flK.t4Hm], ['cheer', flK.gYes, { vox: false }]] };
function flFar(c, t) { const tc = twos(t); flBoard(c);
  c.save(); c.beginPath(); c.rect(-2000, -2000, 6000, 2000 + 738); c.clip(); FL_FAR.forEach(k => whoR(c, k, flTO(k, tc), t, FL_R[k] || [])); c.restore();
  PROPS.tradeDesk(c, 150, 1650, 600, 740, { tone: 'green', seed: 1310, s: 0.55 }); flMailbox(c, t); }
// ---------- the gag: the bin + A's ball (kept from Part 5), a new ball lobbed IN (drawn in front of the far desk) ----------
function flBin(c, t) { const [x, y] = FL_BIN, d = twos(t) - flK.gIn, r = d >= 0 ? 0.07 * Math.exp(-5 * d) * Math.sin(d * 22) : 0;
  c.save(); c.translate(x, y); c.rotate(r); c.translate(-x, -y);
  mshape(c, q => { q.moveTo(x - 30, y - 62); q.lineTo(x + 30, y - 62); q.lineTo(x + 24, y); q.lineTo(x - 24, y); q.closePath(); }, '#8A8F99', { seed: 5040, dx: 2, dy: 1 });
  mshape(c, q => q.ellipse(x, y - 62, 30, 7, 0, 0, 7), '#5C616B', { seed: 5041, dx: 1, dy: 1, lw: 2.6 }); c.restore(); }
const flBallDraw = (c, x, y, rot, sd = 6030) => at(c, x, y, 1, q => { q.rotate(rot || 0); mshape(q, p => { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = 13 + (i % 2 ? -3 : 2); p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } p.closePath(); }, '#FFFFFF', { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  mshape(q, p => { p.moveTo(-6, -4); p.lineTo(3, 2); p.moveTo(2, -7); p.lineTo(-2, 6); }, null, { seed: sd + 1, lw: 1.6, ink: '#B9AE99' }); });
const flHand3 = tc => handOf('tf3', perform(flTO('tf3', tc), FL_R.tf3, tc), 'r');
function flBall(c, t) { const tc = twos(t), K = flK;
  if (tc < K.gGrab) return flBallDraw(c, ...FL_BALL0, 0.4);
  if (tc < K.gThrow) { const h = flHand3(tc); return flBallDraw(c, h[0], h[1] - 4, 0.4); }
  if (tc >= K.gIn) return;
  const p0 = flHand3(K.gThrow), p = (tc - K.gThrow) / (K.gIn - K.gThrow), x = lerp(p0[0], FL_BIN[0], p), y = lerp(p0[1] - 4, FL_BIN[1] - 64, p) - Math.sin(p * Math.PI) * 130;
  flBallDraw(c, x, y, p * 5); }
function flNear(c, t) { const tc = twos(t); flBallDraw(c, FL_OLDBALL[0], FL_OLDBALL[1], FL_OLDBALL[2], 5042); flBin(c, t); flBall(c, t); flWhoN(c, t); }

// ---------- the split-flap board as Part 5 left it ($965B), the two TVs as Part 5 left them ----------
const FL_CELL = (800 - 24) / 10, FL_BRD = '   $965B  ';
function flBoard(c) { for (let i = 0; i < 10; i++) { const ch = FL_BRD[i], tx = 572 + i * FL_CELL, ty = 232, th = 146;
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, FL_CELL - 6, th);
    if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + FL_CELL / 2, ty + th * 0.8); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + FL_CELL - 3, ty + th / 2); c.stroke(); c.restore(); } }
const flTV1 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore();
  const Q = [0, 1, 2, 3, 4, 5, 6].map(i => [x + 24 + i * (w - 48) / 7, y + h * (0.78 - 0.1 * i) + (i % 2 ? -8 : 8)]), R = [...Q, [x + w - 24, y + h * 0.1]], e = R[R.length - 1];
  strokePart(c, R, 1, '#2F9E5B', 6); strokePart(c, [[e[0] - 20, e[1] + 4], e, [e[0] - 4, e[1] + 22]], 1, '#2F9E5B', 6); };
const flTV2 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); [0.35, 0.5, 0.45, 0.68, 0.82].forEach((v, i) => mshape(c, q => q.rect(x + 22 + i * (w - 44) / 5, y + h - 16 - v * (h - 34), (w - 44) / 5 - 10, v * (h - 34)), '#7CC59A', { seed: 4850 + i, dx: 1, dy: 1, lw: 2 })); };
function flFloor(c, t) { drawPlace(c, 'trading', t, { traders: [], mail: false, tone: 'green', extras: false, label: 'ANTHROPIC', board: '', tvDraw: flTV1, tv2Draw: flTV2 },
  { far: cc => flFar(cc, t), near: cc => flNear(cc, t) }); }

// ---------- the mailbox and THE envelope ----------
// The kit's desk mailbox (PROPS.mailbox, its look and spot) at 1.5x: box 180 x 165 on the far desk, slot centre y 480. The manila envelope is
// 112 x 84; it rests with its bottom edge 20 px under the slot's middle (bottom centre FL_ENV), so 64 px of it stick out, clipped at the slot.
// One drawing for every view: flEnv(c, t, x, by, S) with S its scale (1 in the room, FL_BIG.S in the sec_label close): CONFIDENTIAL stamped top
// left, the address label lower right (blank until the close writes it), a mint postage stamp top right; flOpen / flCert = the flap and the
// certificate (stock_paper on), flBump = the two bumps from inside (sec_label).
const FL_ENV = { x: 1530, by: 500, slot: 480 };
const flOpen = t => E(clamp((t - flK.flap) / 0.22)), flCert = t => E(clamp((t - flK.cert) / 0.45));
const flBump = t => [flK.bump1, flK.bump2].reduce((s, b) => s - 2.2 * Math.sin(Math.PI * clamp((t - b) / 0.2)), 0);
function flEnv(c, t, x, by, S, o = {}) { const L = (u, v) => [x + u * S, by + v * S], sd = 6010, op = flOpen(t), cr = flCert(t);
  if (op > 0) mshape(c, q => { q.moveTo(...L(-56, -84)); q.lineTo(...L(56, -84)); q.lineTo(...L(0, -84 - 40 * op)); q.closePath(); }, '#D8BC86', { seed: sd, dx: 1, dy: 1 });
  if (cr > 0) shareCert(c, ...L(0, -40 - 66 * cr), 0.34 * S, { rot: 0.04 * Math.sin(Math.max(0, t - flK.cert - 0.45) * 5) * Math.exp(-2 * Math.max(0, t - flK.cert - 0.45)) });
  mshape(c, q => q.rect(...L(-56, -84), 112 * S, 84 * S), '#E9D3A6', { seed: sd + 1, dx: 2, dy: 1 });
  mshape(c, q => q.rect(...L(38, -80), 15 * S, 17 * S), PB.mint, { seed: sd + 2, dx: 1, dy: 1, lw: o.big ? 3 : 1.6 });
  c.save(); c.translate(...L(-16, -67)); c.rotate(-0.07);
  mshape(c, q => q.rect(-45 * S, -9 * S, 90 * S, 18 * S), null, { seed: sd + 3, ink: PB.coral, lw: o.big ? 6 : 1.8 });
  mtext(c, 'CONFIDENTIAL', 0, 4.2 * S, 11 * S, PB.coral, { seed: sd + 4, ink: PB.coral }); c.restore();
  mshape(c, q => q.rect(...L(-8, -50), 60 * S, 32 * S), '#FFFFFF', { seed: sd + 5, dx: 1, dy: 1, lw: o.big ? 3.4 : 1.6 });
  const rows = ['U.S. SECURITIES AND', 'EXCHANGE COMMISSION', '(SEC)'], ts = [flK.l1, flK.l2, flK.l3];
  if (o.big) rows.forEach((s, i) => writeOn(c, t, ts[i], s, ...L(-3, -40 + i * 8.6), 5 * S, null, { rate: 30, align: 'left', seed: sd + 6 + i }));
  else rows.forEach((s, i) => { if (t >= ts[i]) mshape(c, q => { q.moveTo(...L(-3, -42 + i * 8.6)); q.lineTo(...L(i === 2 ? 10 : 46, -42 + i * 8.6)); }, null, { seed: sd + 9 + i, lw: 1.3 }); }); }
// a courier's hand pushes the envelope down into the slot, lets go and goes back up out of the panel (room coords; fingertips at x, y)
function flPushHand(c, x, y, open) { const sk = '#E0A27E';
  mshape(c, q => capsule(q, x + 30, y - 230, x + 10, y - 40, 12, 11), '#5E7A9A', { seed: 6040, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => q.rect(x - 4, y - 46, 28, 12), '#4A5F78', { seed: 6041, dx: 1, dy: 1, lw: 2 });
  mshape(c, q => q.ellipse(x + 8, y - 22, 15, 17, 0.15, 0, 7), sk, { seed: 6042, dx: 1, dy: 1, lw: 2.2 });
  [-6, 3, 12, 20].forEach((dx, i) => mshape(c, q => capsule(q, x + dx, y - 16, x + dx + open * (i - 1.5) * 4, y + 3 - open * 8, 4.2, 3.8), sk, { seed: 6043 + i, dx: 0, dy: 0, lw: 1.8 }));
  mshape(c, q => capsule(q, x - 6, y - 26, x - 14 - open * 6, y - 8 - open * 6, 4.6, 4), sk, { seed: 6047, dx: 0, dy: 0, lw: 1.8 }); }
function flMailbox(c, t) { const K = flK; PROPS.mailbox(c, 1530, 600, { seed: 1305, s: 1.5 });
  if (t < K.eIn) return; const p = clamp((t - K.eIn) / (K.eLand - K.eIn)), by = lerp(250, FL_ENV.by, 1 - Math.pow(1 - p, 3)) + flBump(t);
  c.save(); c.beginPath(); c.rect(-5000, -5000, 10000, 5000 + FL_ENV.slot); c.clip(); flEnv(c, t, FL_ENV.x, by, 1); c.restore();
  if (t < K.hOut + 0.7) { const up = E(clamp((t - K.hOut) / 0.45)); flPushHand(c, FL_ENV.x - 8, by - 84 - up * 330, clamp((t - K.hOut) / 0.12)); } }

// ---------- the floor as a panel on the page (mailbox, stock_paper, answer_tag) ----------
// I = { rx, ry, rw, rh: the room's region; x, y: its top-left on the page; s: scale }. People are drawn inside the clip; flInP maps them for the checks.
const FL_MB = { rx: 1090, ry: 368, rw: 760, rh: 760 * 837 / 1780, x: 70, y: 200, s: 1780 / 760 };
const FL_SP = { rx: 1100, ry: 335, rw: 800, rh: 800 * 660 / 1250, x: 640, y: 300, s: 1250 / 800 };   // starts right of tfN (960): no sliver of him at the panel edge
const FL_AT = { rx: 14, ry: 146, rw: 1892, rh: 802, x: 30 + 14 * 0.72, y: 150 + 146 * 0.72, s: 0.72 };
const flIn = (I, x, y) => [I.x + (x - I.rx) * I.s, I.y + (y - I.ry) * I.s];
// (people wholly outside the panel's region are clipped away, so they are left out of the framing / contact lists)
const flInP = I => () => FL_PPL.filter(k => { const [x, , h] = FL_M[k]; return x + 0.25 * h > I.rx && x - 0.25 * h < I.rx + I.rw; }).map(k => { const [x, y, h] = FL_M[k]; return [...flIn(I, x, y), h * I.s, k]; });
function flInset(c, I, fn, border) { c.save(); c.translate(I.x - I.rx * I.s, I.y - I.ry * I.s); c.scale(I.s, I.s); c.beginPath(); c.rect(I.rx, I.ry, I.rw, I.rh); c.clip(); fn(c); c.restore();
  if (border) mshape(c, q => q.rect(I.x, I.y, I.rw * I.s, I.rh * I.s), null, { seed: border, lw: 5 }); }
function flMailView(c, t) { paperB(c, 6020); spiral(c); flInset(c, FL_MB, q => flFloor(q, t), 6021);
  header(c, t, flK.head, 'THE ANSWER', { size: 44, x: 168, y: 118, seed: 6001 }); swipeLabel(c, t, flK.june, 500, 114, 'JUNE 1, 2026', { size: 44, seed: 6002 }); }
function flPaperView(c, t) { paperB(c, 6022); spiral(c); flInset(c, FL_SP, q => flFloor(q, t), 6023); }
function flAnswerView(c, t) { paperB(c, 6024); spiral(c); flInset(c, FL_AT, q => flFloor(q, t)); }

// ---------- sec_label: the envelope in the slot, close (page scale, the same lines as flEnv at S 8) ----------
const FL_BIG = { S: 8, slot: 760, x: 860 };
function flLabelView(c, t) { const K = flK, S = FL_BIG.S, sl = FL_BIG.slot, by = sl + 20 * S + flBump(t) * S / 2;
  paperB(c, 6050); spiral(c);
  c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.clip();
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), '#DCE4EE', { seed: 6051, dx: 9 });
  const X0 = FL_BIG.x; mshape(c, q => q.rect(X0 - 720, sl - 45 * S, 1440, 700), PT.steel, { seed: 6052, dx: 6, dy: 3 });
  mshape(c, q => q.rect(X0 - 480, sl - 9 * S, 960, 18 * S), PB.ink, { seed: 6053, dx: 0, dy: 0, lw: 3 });
  c.save(); c.beginPath(); c.rect(-5000, -5000, 10000, 5000 + sl); c.clip(); flEnv(c, t, X0, by, S, { big: true }); c.restore();
  c.restore();
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), null, { seed: 6054, lw: 5 });
  c.save(); c.font = `${5 * S}px "Marker Felt"`; const w = c.measureText('(SEC)').width; c.restore();
  circleOn(c, t, K.ring, FL_BIG.x - 3 * S + w / 2, by - 40 * S + 2 * 8.6 * S - 1.6 * S, w / 2 + 30, 34, { seed: 6055, lw: 7 });
  cue(c, t, K.dog, 'WATCHDOG', 1600, 320, { size: 88, seed: 6056 }); }

// ---------- pie_shares: Part 1's pie (p1_office.js: 8 slices, marigold, the coral slice), cut small, then a burst of tiny share certificates ----------
const FL_PIE = { x: 960, y: 560, r: 300 };
const FL_CUTS = (() => { const { x, y, r } = FL_PIE, L = []; const add = (k, set) => { L.push(set === 0 ? [[x + k, y - r - 30], [x + k + 8, y + r + 30]] : [[x - r - 30, y + k], [x + r + 30, y + k - 8]]); };
  const A = [], B = []; [-110, 110].forEach(k => { add(k, 0); A.push(L.pop()); add(k, 1); A.push(L.pop()); });
  [-220, 0, 220, -55, 55, -165, 165].forEach(k => { add(k, 0); B.push(L.pop()); add(k, 1); B.push(L.pop()); }); return { A, B }; })();
const FL_BITS = (() => { const r = rng(6070), out = []; while (out.length < 200) { const u = r() * 2 - 1, v = r() * 2 - 1; if (u * u + v * v > 1) continue;
    out.push({ u, v, a: Math.atan2(v, u) + (r() - 0.5) * 0.7, sp: 650 + r() * 1100, r0: r() * 6, w: (r() - 0.5) * 14, s: 0.1 + r() * 0.06, sd: 6100 + Math.floor(r() * 12) * 7 }); } return out; })();
function flPieDraw(c, cx, cy, out, nod = 0) { const { r } = FL_PIE;
  for (let i = 0; i < 8; i++) { const a0 = -Math.PI / 2 + i / 8 * Math.PI * 2, a1 = a0 + Math.PI / 4, o = out + (i === 1 ? 14 + nod : 0), mx = Math.cos((a0 + a1) / 2) * o, my = Math.sin((a0 + a1) / 2) * o;
    mshape(c, q => { q.moveTo(cx + mx, cy + my); q.arc(cx + mx, cy + my, r, a0, a1); q.closePath(); }, i === 1 ? PB.coral : PB.marigold, { seed: 1510 + i, dx: 7, dy: 4, lw: 6 }); } }
function flPieView(c, t) { const K = flK, tc = twos(t), { x, y, r } = FL_PIE;
  paperB(c, 6060); spiral(c); mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), '#FFFFFF', { seed: 6061, dx: 9 });
  if (t < K.hit) { const out = 14 * snap(tc, K.part, 0.2), tr = 5 * clamp((tc - K.shk) / (K.hit - K.shk)), jx = tr * Math.sin(tc * 61), jy = tr * Math.cos(tc * 47);
    const nod = tc >= K.nodS && tc < K.nodS + 0.4 ? 12 * Math.sin((tc - K.nodS) / 0.4 * Math.PI) : 0;
    flPieDraw(c, x + jx, y + jy, out, nod);
    c.save(); c.beginPath(); c.arc(x + jx, y + jy, r + 30, 0, 7); c.clip(); c.translate(jx, jy);
    FL_CUTS.A.forEach((P, i) => drawOn(c, t, K.cut1 + i * 0.04, densify(P), { dur: 0.12, lw: 5 }));
    FL_CUTS.B.forEach((P, i) => drawOn(c, t, K.cut2 + i * 0.02, densify(P), { dur: 0.1, lw: 4 })); c.restore(); return; }
  const d = t - K.hit;
  if (d < 0.25) { const g = pop(clamp(d / 0.12)); shoutLines(c, [...Array(14)].map((_, i) => { const a = i / 14 * Math.PI * 2, r0 = (r + 20) * g, r1 = r0 + 90 * (1 - d / 0.25); return [x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1]; }), true, { lw: 7 }); }
  FL_BITS.forEach(b => { const k = 3.2, m = (1 - Math.exp(-k * d)) / k, px = x + b.u * r * 0.95 + Math.cos(b.a) * b.sp * m, py = y + b.v * r * 0.95 + Math.sin(b.a) * b.sp * m + 40 * d * d;
    shareCert(c, px, py, b.s * (0.5 + 0.5 * pop(clamp(d / 0.12))), { rot: b.r0 + b.w * m, seed: b.sd }); }); }

// ---------- ticker_blank: a ticker board of dashes; a phone in a hand, its BUY button tapped (nothing to buy) ----------
const FL_TK = { x0: 200, x1: 1720, y0: 220, y1: 420, n: 14, cells: ' ----  --.--  ' };
const FL_PH = { x: 1060, y: 470, w: 340, h: 680 }, FL_BUY = { x: 1110, y: 820, w: 240, h: 90 };
const flTap = (t, t0) => { const d = t - t0; if (d < -0.18 || d > 0.6) return null; return { d, reach: d < 0 ? E(1 + d / 0.18) : d < 0.12 ? 1 : 1 - E((d - 0.12) / 0.3) }; };
function flThumbTip(t) { const rest = [FL_PH.x + FL_PH.w - 8, 980], hit = [FL_BUY.x + FL_BUY.w / 2 + 30, FL_BUY.y + FL_BUY.h / 2 + 4];
  const a = flTap(t, flK.tap1) || flTap(t, flK.tap2), k = a ? a.reach : 0; return [lerp(rest[0], hit[0], k), lerp(rest[1], hit[1], k)]; }
function flTickerView(c, t) { const K = flK, tc = twos(t), T = FL_TK, P = FL_PH, B = FL_BUY;
  paperB(c, 6080); spiral(c); mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), '#DCE4EE', { seed: 6081, dx: 9 });
  mshape(c, q => q.rect(ROOM.x0, 740, ROOM.x1 - ROOM.x0, ROOM.fl - 740), '#D3D6DE', { seed: 6082, dx: 6 });
  // the board: dark cells, marigold dashes, a blinking cursor; every dash flickers once on "trade"
  mshape(c, q => rrect(q, T.x0 - 16, T.y0 - 16, T.x1 - T.x0 + 32, T.y1 - T.y0 + 32, 14), PT.steelDk, { seed: 6084, dx: 3, dy: 2 });
  const cw = (T.x1 - T.x0) / T.n, fl = tc >= K.flick && tc < K.flick + 0.24 && Math.floor((tc - K.flick) / 0.06) % 2 === 0;
  for (let i = 0; i < T.n; i++) { const x = T.x0 + i * cw, ch = T.cells[i];
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(x + 4, T.y0, cw - 8, T.y1 - T.y0); c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 4, (T.y0 + T.y1) / 2); c.lineTo(x + cw - 4, (T.y0 + T.y1) / 2); c.stroke();
    c.fillStyle = fl ? '#7A6A3A' : PB.marigold;
    if (ch === '-') c.fillRect(x + cw * 0.22, (T.y0 + T.y1) / 2 - 9, cw * 0.56, 18);
    if (ch === '.') { c.beginPath(); c.arc(x + cw / 2, T.y1 - 40, 10, 0, 7); c.fill(); }
    if (i === 12 && Math.floor(tc / 0.5) % 2 === 0) c.fillRect(x + cw * 0.3, T.y0 + 30, cw * 0.4, T.y1 - T.y0 - 60);
    c.restore(); }
  swipeLabel(c, t, K.tag, 230, 520, 'NOT YET LISTED', { size: 52, seed: 6085 });
  // the hand behind the phone (palm + sleeve from the bottom right), the phone, the fingers wrapped round its left edge, the thumb in front
  const sk = '#C68A5E';
  mshape(c, q => capsule(q, 1520, 1200, 1330, 1010, 90, 80), '#8FD1B0', { seed: 6086, dx: 3, dy: 2 });
  mshape(c, q => q.ellipse(1250, 1010, 170, 110, -0.35, 0, 7), sk, { seed: 6087, dx: 2, dy: 1 });
  const ap = [flTap(t, K.tap1), flTap(t, K.tap2)].find(a => a && a.d >= 0 && a.d < 0.5), sh = ap && ap.d > 0.1 ? 14 * Math.exp(-7 * (ap.d - 0.1)) * Math.sin((ap.d - 0.1) * 46) : 0;
  at(c, 0, 0, 1, q => { q.translate(sh * 0.25, 0);
    mshape(q, p => rrect(p, P.x, P.y, P.w, P.h, 40), '#2E2E36', { seed: 6088, dx: 3, dy: 2, lw: 4 });
    mshape(q, p => rrect(p, P.x + 20, P.y + 40, P.w - 40, P.h - 80, 18), '#F4FBF8', { seed: 6089, dx: 0, dy: 0, lw: 2.4 });
    [0, 1, 2].forEach(i => mshape(q, p => p.rect(P.x + 70 + i * 74, P.y + 96, 50, 14), PB.ink, { seed: 6090 + i, dx: 0, dy: 0, lw: 1.6 }));
    q.save(); q.setLineDash([16, 14]); q.strokeStyle = '#9AA3AE'; q.lineWidth = 5; q.beginPath(); q.moveTo(P.x + 50, P.y + 250); q.lineTo(P.x + P.w - 50, P.y + 250); q.stroke(); q.setLineDash([]); q.restore();
    const pr = ap && ap.d < 0.12 ? 1 : 0;
    q.save(); q.translate(sh, 0); mshape(q, p => rrect(p, B.x, B.y + pr * 4, B.w, B.h, 22), pr ? '#9AA3AE' : '#B9C3C9', { seed: 6093, dx: 2, dy: 1, lw: 3 });
    mtext(q, 'BUY', B.x + B.w / 2, B.y + B.h * 0.68 + pr * 4, 46, '#FFFFFF', { seed: 6094 }); q.restore(); });
  [[1052, 760], [1048, 830], [1052, 900]].forEach(([fx, fy], i) => mshape(c, q => q.ellipse(fx + sh * 0.25, fy, 22, 30, 0, 0, 7), sk, { seed: 6095 + i, dx: 1, dy: 1, lw: 2.6 }));
  const [tx, ty] = flThumbTip(t); mshape(c, q => capsule(q, 1420, 1030, tx, ty, 40, 33), sk, { seed: 6098, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(tx - 8, ty - 4, 16, 12, -0.6, 0, 7), '#F3D3BE', { seed: 6099, dx: 0, dy: 0, lw: 1.6 });
  exclaim(c, t, K.q, 1560, 600, '?', { size: 96, seed: 6100 }); }

// ---------- the host beside stock_paper (LEFT) and answer_tag (RIGHT), in the paper margin outside the panel ----------
const FL_ENVP = (I, pad) => { const [a, b] = flIn(I, 1474 - pad, 330 - pad), [cx, d] = flIn(I, 1586 + pad, 500 + pad); return [a, b, cx, d]; };
Object.assign(HOSTS, {
  stock_paper: { kind: 'B', x: 330, H: 1120, f: 1, tIn: 0.02, tOut: flPublic[2] + 0.45 - V0('stock_paper'), aim: flIn(FL_SP, 1530, 400),
    keys: [[0, 'excited', 'present'], [flShares[1] + 0.5 - V0('stock_paper'), 'excited', 'AIM']], keep: [[...FL_ENVP(FL_SP, 0), 'the envelope + certificate']] },
  answer_tag: { kind: 'B', x: 1690, H: 1120, f: -1, tIn: 0.02, tOut: flSome[1] + 0.2 - V0('answer_tag'), aim: flIn(FL_AT, 1530, 600),
    keys: [[0, 'smirk', 'AIM']], keep: [[...FL_ENVP(FL_AT, 10), 'the mailbox']] } });
// The tag hangs from his raised pointing hand, drawn OVER him (a sharp overlay, after hostOutside) so his forearm never hides its words;
// the string ends on his fist. hostOutside's maths for that hand.
function flHostHand(t) { const id = 'answer_tag', h = HOSTS[id], a = V0(id), d = t - a, tc = twos(t);
  const o = { x: h.x, y: HY + (1 - popUp(d, h.tIn, h.tOut)) * 640, H: h.H, f: h.f };
  aimPose('FL_HAIM', o, 'r', toScreen(VIEWS[id].mv, VW(id), t, ...h.aim), 'point');
  const k = act(atT(a, h.keys.map(x => x[2] === 'AIM' ? [x[0], x[1], 'FL_HAIM'] : x)), tc); let P = [0, 0];
  // the rig's own hand point (hostParts' prop hook), placed by the figure's transform (setT), exactly as hostOver draws him
  const T = hostFig({ ...o, ...k, look: 0.55, prop: (f, x, y) => { P = [x, y]; } }, tc, 1, talkW(tc, VOICED)).T, X = T.f * P[0], Y = (T.sy || 1) * P[1], r = T.rot || 0;
  return [T.x + X * Math.cos(r) - Y * Math.sin(r), T.y + X * Math.sin(r) + Y * Math.cos(r)]; }
function flTag(c, x, y, rot) { const s = 2.3, sd = 6250; c.save(); c.translate(x, y); c.rotate(rot);
  mshape(c, p => { p.moveTo(0, -14); p.lineTo(0, 30 * s + 14 * s); }, null, { seed: sd, lw: 3 }); c.translate(0, 30 * s);
  mshape(c, p => { p.moveTo(-50 * s, 26 * s); p.lineTo(-26 * s, 2 * s); p.lineTo(26 * s, 2 * s); p.lineTo(50 * s, 26 * s); p.lineTo(50 * s, 120 * s); p.lineTo(-50 * s, 120 * s); p.closePath(); }, '#FFF6D8', { seed: sd + 1, dx: 2, dy: 1, lw: 3 });
  mshape(c, p => p.arc(0, 14 * s, 5 * s, 0, 7), null, { seed: sd + 2, lw: 2.4 });
  mtext(c, 'THE ANSWER', 0, 64 * s, 14 * s, PB.coral, { seed: sd + 3 }); mtext(c, 'IS IN HERE', 0, 96 * s, 14 * s, null, { seed: sd + 4 }); c.restore(); }
function flTagDraw(c, t) { const d = t - V0('answer_tag'); if (d < 0 || t >= V1('answer_tag') || d > HOSTS.answer_tag.tOut + 0.6) return;
  const [hx, hy] = flHostHand(t), rot = 0.16 * Math.exp(-3 * Math.max(0, d - 0.12)) * Math.sin(Math.max(0, d - 0.12) * 7) + 0.025 * Math.sin(t * 2.1);
  c.save(); flTag(c, hx, hy, rot); c.restore(); }
LEDGER_FX.push(flTagDraw);

// ---------- the views ----------
Object.assign(VIEWS, {
  // the mailbox as a panel on the page, hand-held; THE ANSWER + JUNE 1, 2026 on the top margin
  mailbox: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.2 }), draw: flMailView, ppl: flInP(FL_MB) },
  // close on tfN (tf2 typing behind him; tf3 just out of frame right); a slow push
  // a medium close: tfN big in front (left), tf3 typing behind the far desk (middle), the mailbox with THE envelope (right, CONFIDENTIAL
  // readable): his eyes go across to it, the real geography (tf1 / tf2 out left); a slow push
  envelope_eye: { mv: { a: [2.35, 1245, 470], b: [2.42, 1240, 468] }, draw: flFloor, ppl: () => FL_PPL.map(flP) },
  // the envelope in the slot, close; a jolt as WATCHDOG slaps on
  sec_label: { mv: MOVE.shake([1.0, 960, 540], { hits: [[flK.dog + 0.02, 5]] }), draw: flLabelView },
  // the mailbox corner as a panel on the right; the host in the margin left; level, a slow sink
  stock_paper: { mv: LEVEL.high([1.0, 960, 540]), draw: flPaperView, host: true, ppl: flInP(FL_SP) },
  // the pie on a white card; a jolt on the burst
  pie_shares: { mv: MOVE.shake([1.0, 960, 540], { hits: [[flK.hit + 0.02, 8]] }), draw: flPieView },
  // the ticker board and the phone, hand-held
  ticker_blank: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.0 }), draw: flTickerView },
  // the whole floor as a panel on the left; the host in the margin right; level, a slow rise
  answer_tag: { mv: LEVEL.low([1.0, 960, 540]), draw: flAnswerView, host: true, ppl: flInP(FL_AT) } });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the trading floor's crowd at -38 (Part 5's level), ONE bed from the turn's landing to the end of answer_tag (the close sets are on the floor).
BEDS.push(['crowd-talking', V1('turn:mailbox'), V1('answer_tag'), bedGain('crowd-talking', -38)]);
// Big beat: the pie bursts into share certificates at flK.hit (0.45 s after "small."): a dry low 'drum-impact-subtle' under a 'papers-moving'
// burst, a 'paper-page-big' flutter, a 'sparkle-whoosh' tail; the camera jolt.
EVENT_BLOCKS.push((add, ev, S) => { const K = flK, v = id => V0(id), e = id => V1(id);
  // mailbox: the header, the envelope + hand in, seated, the hand lets go; tf3 looks + "hm?"; the date; typing behind
  add(K.head, S.write, -14); add(K.eIn, 'whoosh-air', -24); add(K.eIn + 0.2, 'paper-slide', -16); add(K.eLand, 'paper-flick', -16); add(K.eLand + 0.02, 'metal-tap-pin', -26);
  add(K.hOut + 0.05, 'quick-swoosh-accent', -28); add(K.t4Look + 0.02, 'sweep-small', -30); ev.push(...voxEvents([['raise', K.t4Hm, { vox: 'vox-hmm' }]], 'm'));
  add(K.t4Hm + 0.02, 'sweep-small', -32); add(K.june, S.badge, -14);
  ev.push(...busyEvents('type', v('mailbox'), K.t4Look, FL_SEED.tf3, { gain: -36 }), ...busyEvents('type', K.t4Back, e('mailbox'), FL_SEED.tf3, { gain: -36 }));
  // envelope_eye: tfN turns, the eyebrow, the squint; tf2 typing behind
  add(K.nTurn, 'sweep-small', -28); add(K.nRaise + 0.04, 'sweep-small', -26); add(K.nSquint, 'sweep-small', -34);
  ev.push(...busyEvents('type', v('envelope_eye'), e('envelope_eye'), FL_SEED.tf2, { gain: -36 }));
  // sec_label: the three lines write on, the ring, WATCHDOG (slap), the two bumps
  add(K.l1, S.write, -14); add(K.l2, S.write, -16); add(K.l3, S.write, -16); add(K.ring, S.write, -18); ev.push(...cueEvents([{ t: K.dog }]));
  add(K.bump1, 'paper-flick', -22); add(K.bump2, 'paper-flick', -24);
  // stock_paper: the host pops up, the flap, the certificate slides up, its glint, the host sinks; typing behind
  add(v('stock_paper') + 0.04, 'sweep-small', -24); add(K.flap, 'paper-flick', -16); add(K.cert, 'paper-slide', -14); add(K.glint, 'sparkle-magic', -26);
  add(v('stock_paper') + HOSTS.stock_paper.tOut, 'sweep-small', -28);
  ev.push(...busyEvents('type', v('stock_paper'), e('stock_paper'), FL_SEED.tf3, { gain: -38 }));
  // pie_shares: the slices part, the coral slice nods, the cuts, the tremble, THE BURST
  add(K.part, S.pop, -16); add(K.nodS, 'sweep-small', -26); add(K.cut1, 'knife-fast-hit', -22); add(K.cut1 + 0.02, S.write, -22);
  add(K.cut2, 'knife-fast-hit', -24); add(K.cut2 + 0.08, 'knife-fast-hit', -28); add(K.shk, 'rattle-shaker', -30);
  add(K.hit, 'drum-impact-subtle', -12); add(K.hit, 'papers-moving', -12); add(K.hit + 0.02, 'paper-page-big', -18); add(K.hit + 0.06, 'sparkle-whoosh', -24);
  // ticker_blank: the tag, the flicker, the two taps (press + the refusing shake), the "?"
  add(K.tag, S.badge, -14); add(K.flick, 'key-single', -24); add(K.flick + 0.12, 'key-single', -28);
  [K.tap1, K.tap2].forEach(t0 => { add(t0, 'lock-tap', -18); add(t0 + 0.12, 'metal-tap-pin', -28); }); add(K.q, S.badge, -18);
  // answer_tag: the host + his tag pop up, the gag 8 dB under (grab, lob, into the bin, the wobble, fist-pump), tfN looks up, scratches, the host sinks
  add(v('answer_tag') + 0.04, 'sweep-small', -24); add(v('answer_tag') + 0.1, 'paper-flick', -26);
  add(K.gGrab, 'paper-flick', -34); add(K.gThrow, 'quick-swoosh-accent', -34); add(K.gIn, 'paper-slide', -34); add(K.gIn + 0.02, 'metal-tap-pin', -36); add(K.gYes + 0.08, 'sweep-small', -34);
  add(K.nAns + 0.02, 'sweep-small', -30); add(K.scratch + 0.05, 'sweep-small', -30); add(v('answer_tag') + HOSTS.answer_tag.tOut, 'sweep-small', -28);
  ev.push(...busyEvents('type', v('answer_tag'), e('answer_tag'), FL_SEED.tf1, { gain: -38 }), ...busyEvents('type', v('answer_tag'), e('answer_tag'), FL_SEED.tf2, { gain: -38 })); });

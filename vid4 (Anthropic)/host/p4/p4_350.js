// Part 4 block J: 350 (slide:planes .. value_350), script shot a4_350 ({aim: awe}, {payoff: rent}), script v2.3 / Kai's final voice.
// Edit ONLY this file for these views; every top-level name starts with tq. The trading floor (kit_b/places.js `trading`, Part 3's floor and
// traders: p4.js tf1-4 behind the far desk at TF_M, tfN on the floor), November 2025, as block H left it: the split-flap board reads $183B
// under the ANTHROPIC label (flipBoard o.label), desk screens green, left TV a green rising line. No host (the flip is a close-up), no
// emotion sounds (the narration has no gap long enough on this floor). One light background gag: a cheque-plane clips a trader's head.
//   planes       the whole floor (hand-held): two giant cheques sail in from the left, tumbling; on "two" / "more" each folds into a paper
//                plane (lavender band = the Microsoft cheque, marigold = the Nvidia one) and they glide right over the floor; the traders
//                stop typing and look up as they pass, tfN points up at them on "two"; the lower plane clips tf4's head as it leaves
//                (the gag: she flinches, then rubs her head), and both bank out to the right.
//   planes_close the board close (hand-held): the lavender plane glides past the camera, big, slowing in front of the board; tfN ducks
//                as it passes over him; on "Microsoft" MICROSOFT writes along its band; it dives out of frame toward the desks.
//   planes_land  top-down on a desk: the lavender plane lands and skids, then unfolds flat into its cheque (MICROSOFT on the band); the
//                marigold one swoops in and lands on "Nvidia", unfolds, NVIDIA writes on its band; UP TO $5B / UP TO $10B write on on
//                "up to"; ~$15B slaps on below on "fifteen"; on "between" two marker lines join both cheques to it; on "them." the two
//                cheques nudge together.
//   receipt_wide medium (level, a slow rise) on the floor's right half: the ticker machine by the desks starts chattering on "In return"
//                and a long paper receipt curls out of it, up, over and along the floor, with a loop; tfN turns round to watch it, tf3
//                and tf4 lean to look; ANTHROPIC points at the receipt on "Anthropic".
//   azure        the receipt close (top-down on the floor tiles, a slow pan down it): $30,000,000,000 writes on on "thirty billion
//                dollars", OF COMPUTING under it; MICROSOFT points at its header on "Microsoft's"; on "computing power" the little
//                server icons on its lines light green one by one and a lightning bolt pops; it tears off in the gap after "power."
//   whisper      a quiet corner of the floor (a pillar, the end of a desk row), medium, pushing in: two faceless figures (an unnamed
//                source) whisper by the pillar: one leans in with a hand by his mouth, a scribbled whisper bubble pops between them;
//                the other nods on "deal", jolts on "Anthropic", and both turn to look off left, toward the board.
//   value_350    the board close (jolts on the hit): on "three hundred fifty" the board flips tile by tile from $183B to ~$350B; the
//                counter writes $350,000,000,000 (p4.js T350); the designed hit as the last tile lands (just after "fifty"): a coral
//                circle round the new value + a sparkle (kept to the part's end, as Part 3 kept its $18B circle); the traders react
//                (tf2 thumbs-up, tf3 whoa, tf4 points up, tfN nods with a thumbs-up); REPORTED pops beside the label.
// Word times: timeline.js WORDS (Kai's v2.3 stamps).

// ---------- the voice: every time below comes from these words ----------
const tqA = 'a4_350';
const tqTwo = wd('two', V0('planes')), tqMore = wd('more', tqTwo[2]), tqGiants = wd('giants', tqMore[2]), tqWant = wd('want', tqGiants[2]);
const tqMs = T(tqA, 'Microsoft and Nvidia'), tqNv = wd('Nvidia', tqMs), tqUp = wd('up', tqNv[2]), tqFif = wd('fifteen', tqUp[1]), tqBet = wd('between', tqFif[1]), tqThem = wd('them.', tqBet[1]);
const tqRet = T(tqA, 'In return'), tqAnt = wd('Anthropic', tqRet), tqThirty = T(tqA, 'thirty billion dollars'), tqDol = wd('dollars', tqThirty);
const tqMs2 = wd("Microsoft's", tqThirty), tqComp = wd('computing', tqMs2[1]), tqPow = wd('power.', tqComp[1]);
const tqPers = T(tqA, 'A person close'), tqDeal = wd('deal', tqPers), tqAnt2 = wd('Anthropic', tqDeal[1]), tqThree = wd('three', T350);
const tqK = {
  // planes: the cheques sail in, fold on "two" / "more", bank on "giants"; the low plane clips tf4 on "want" (after the folds land)
  sail: V0('planes') + 0.04, foldA: tqTwo[1], foldB: tqMore[1] + 0.04, bank: tqGiants[1], bonk: tqWant[1] + 0.2, out: V1('planes') - 0.25,
  up1: V0('planes') + 0.5, up2: V0('planes') + 0.8, point: tqTwo[1] + 0.03, up3: tqGiants[1] + 0.04,
  // planes_close: the glide, tfN ducks as it passes over him, MICROSOFT on "Microsoft", the dive out
  glide: V0('planes_close') + 0.05, duck: V0('planes_close') + 0.92, ms: tqMs + 0.02, dive: tqMs + 0.24,
  // planes_land: A lands at the view's start and unfolds, B lands on "Nvidia"; amounts on "up to"; the cue on "fifteen"; the lines on
  // "between"; the nudge on "them."
  landA: V0('planes_land') + 0.2, landB: tqNv[1] + 0.02, amtA: tqUp[1], amtB: tqUp[1] + 0.28, cue: tqFif[1] + 0.04, join: tqBet[1] + 0.02, nudge: tqThem[1] + 0.02,
  // receipt_wide: the machine starts on "In return", tfN turns round, tf3 / tf4 look, ANTHROPIC on "Anthropic"
  print: tqRet + 0.08, nTurn: tqRet + 0.26, f3r: tqRet + 0.5, antTag: tqAnt[1] + 0.02, f4r: tqAnt[1] + 0.14,
  // azure: the total on "thirty", OF COMPUTING on "dollars", MICROSOFT on "Microsoft's", icons on "computing", bolt on "power", the tear
  total: tqThirty + 0.02, ofc: tqDol[1] + 0.06, msTag: tqMs2[1] + 0.02, icons: tqComp[1], bolt: tqPow[1] + 0.06, tear: tqPow[2] + 0.12,
  // whisper: the lean, the bubble, the nod on "deal", the jolt on "Anthropic", both look off left (toward the board)
  lean: V0('whisper') + 0.06, bubble: tqPers + 0.14, nod: tqDeal[1], jolt: tqAnt2[1] + 0.05, wlook: tqAnt2[2] - 0.12,
  // value_350: the flip starts on "three" (tile by tile, 0.05 s apart); the hit as the value's last tile lands; reactions; REPORTED
  flip: tqThree[1] };
tqK.hit = tqK.flip + 0.55; tqK.rep = tqK.hit + 0.36;

// ---------- shared drawing helpers ----------
const tqClamp = (v, a, b) => Math.max(a, Math.min(b, v));
// a smooth path through timed keys [[t, x, y], ...] (Catmull-Rom with time spacing); holds the ends
function tqSpl(t, K) { const n = K.length; if (t <= K[0][0]) return [K[0][1], K[0][2]]; if (t >= K[n - 1][0]) return [K[n - 1][1], K[n - 1][2]];
  let i = 0; while (t > K[i + 1][0]) i++; const p0 = K[Math.max(0, i - 1)], p1 = K[i], p2 = K[i + 1], p3 = K[Math.min(n - 1, i + 2)], h = p2[0] - p1[0], u = (t - p1[0]) / h, u2 = u * u, u3 = u2 * u;
  return [1, 2].map(j => { const m1 = (p2[j] - p0[j]) / (p2[0] - p0[0]) * h, m2 = (p3[j] - p1[j]) / (p3[0] - p1[0]) * h;
    return (2 * u3 - 3 * u2 + 1) * p1[j] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[j] + (u3 - u2) * m2; }); }
const tqDir = (t, K) => { const a = tqSpl(t - 0.02, K), b = tqSpl(t + 0.02, K); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
const tqPoly = P => q => { q.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) q.lineTo(P[i][0], P[i][1]); q.closePath(); };
const tqMix = (A, B, f) => A.map((p, i) => [lerp(p[0], B[i][0], f), lerp(p[1], B[i][1], f)]);
// the cheque-plane: a giant cheque (300 x 130 at s 1) that folds into a paper plane (nose along +x): fold 0 = flat cheque, 1 = plane.
// o: band (colour), word (plain word on the band, writes on at o.wordAt), amount (writes on at o.at), t, seed, lwk (line weight factor),
// shadow ({ dx, dy }: a soft shadow on the desk under it)
const TQ_RECT = [[-150, -65], [150, -65], [150, 65], [-150, 65], [-150, 0]], TQ_PLN = [[-150, -62], [150, -3], [150, 3], [-150, 48], [-100, 0]];
const TQ_BR = [[-150, -65], [150, -65], [150, -44], [-150, -44]], TQ_BP = [[-150, -62], [150, -3], [110, 6], [-150, -34]];
function tqPlane(c, x, y, rot, s, fold, o = {}) { const f = clamp(fold), sd = o.seed || 4840, lk = o.lwk || 1, P = tqMix(TQ_RECT, TQ_PLN, f);
  if (o.shadow) { c.save(); c.translate(x + o.shadow.dx, y + o.shadow.dy); c.rotate(rot); c.scale(s, s); c.globalAlpha = 0.16; c.fillStyle = PB.ink; c.beginPath(); tqPoly(P)(c); c.fill(); c.restore(); }
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, tqPoly(P), CHEQUE, { seed: sd, dx: 2, dy: 1, lw: 2.8 * lk });
  if (f > 0.35) { c.save(); c.globalAlpha = clamp((f - 0.35) / 0.4); mshape(c, tqPoly([P[4], P[2], P[3]]), '#EDE6D6', { seed: sd + 1, dx: 1, dy: 1, lw: 2.4 * lk }); c.restore(); }
  mshape(c, tqPoly(tqMix(TQ_BR, TQ_BP, f)), o.band || PB.lavender, { seed: sd + 2, dx: 1, dy: 1, lw: 2.2 * lk });
  if (f > 0.5) mshape(c, q => { q.moveTo(P[4][0], P[4][1]); q.lineTo(P[1][0] - 4, P[1][1] + 3); }, null, { seed: sd + 3, lw: 2 * lk });   // the centre crease
  if (f < 0.3) { c.save(); c.globalAlpha = 1 - f / 0.3;
    mshape(c, q => { q.moveTo(-138, 46); q.lineTo(-6, 46); q.moveTo(22, 46); q.lineTo(138, 46); }, null, { seed: sd + 4, lw: 2.4 * lk });
    mtext(c, 'PAY', -112, -14, 18, null, { seed: sd + 5 });
    if (o.amount) writeOn(c, o.t, o.at, o.amount, 0, 22, 34, PB.teal, { rate: 30, seed: sd + 6 });
    c.restore(); }
  if (o.word) { c.save(); c.translate(lerp(0, -38, f), lerp(-49, -22, f)); c.rotate(lerp(0, 0.19, f)); writeOn(c, o.t, o.wordAt ?? -100, o.word, 0, 0, 17, null, { rate: 30, seed: sd + 7 }); c.restore(); }
  c.restore(); }
function tqStar(c, x, y, r, sd, col = PB.marigold) { mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, col, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); }
function tqSpark(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) tqStar(c, x, y, r * s, 4890 + i); }); }

// ---------- the floor's people (p4.js tf1-4 / tfN, Part 3's looks and marks) ----------
const tqP = k => P2(...TF_M[k], k);
const tqTyping = (tc, sd) => ({ ...busy('type', tc, sd, TF_FH), look: 0.5 });
const TQ_F = { tf1: 1, tf2: -1, tf3: 1, tf4: -1, tfN: -1 };
// what each trader does over the block (one function each: the floor is one place across the block's views)
function tqTO(k, tc) { const K = tqK, b = tfBase(k, TQ_F[k]);
  if (k === 'tf1') return tc < K.up1 || tc > V1('planes') + 0.6 ? { ...b, ...tqTyping(tc, 31) } : { ...b, look: 0.8, ...act([[0, 'raised', 'hang'], [0.8, 'excited', 'hang']], tc - K.up1) };
  if (k === 'tf2') { if (tc >= K.hit) return { ...b, look: 0.3, ...act([[0, 'raised', 'type'], [0.12, 'excited', 'thumbs']], tc - K.hit) };
    return tc < K.up2 || tc > V1('planes_close') ? { ...b, ...tqTyping(tc, 32) } : { ...b, look: tc < K.glide + 0.7 ? 0.8 : 0.1, ...act([[0, 'raised', 'hang'], [1.0, 'grin', 'hang']], tc - K.up2) }; }
  if (k === 'tf3') { if (tc >= K.hit) return { ...b, look: 0.2, ...act([[0, 'shocked', 'type']], tc - K.hit) };
    if (tc >= K.f3r && tc < V1('receipt_wide') + 0.4) return { ...b, look: 0.9, ...act([[0, 'raised', 'hang'], [0.6, 'thinking', 'chin']], tc - K.f3r) };
    return tc < K.up3 || tc > V1('planes_close') ? { ...b, ...tqTyping(tc, 33) } : { ...b, look: tc < K.glide + 0.9 ? 0.8 : 0.2, ...act([[0, 'raised', 'hang'], [0.9, 'smirk', 'hang']], tc - K.up3) }; }
  if (k === 'tf4') { if (tc >= K.hit + 0.1) return { ...b, look: 0.6, ...act([[0, 'excited', 'pointup']], tc - K.hit - 0.1) };
    if (tc >= K.f4r && tc < V1('receipt_wide') + 0.4) return { ...b, look: 0.9, ...act([[0, 'raised', 'hang']], tc - K.f4r) };
    if (tc >= K.bonk && tc < K.bonk + 1.9) return { ...b, look: 0.3, ...act([[0, 'cringe', 'hang'], [0.5, 'confused', 'headscratch'], [1.5, 'deadpan', 'hang']], tc - K.bonk) };
    return { ...b, ...tqTyping(tc, 34) }; }
  // tfN (near, in front of the far desk): looks up, points at the planes on "two"; ducks as the close plane passes over; turns round to
  // the ticker machine on "In return" and stays facing it; cheers at the board's flip
  const n = { ...b, look: 0.6, expr: 'thinking' };
  if (tc >= K.nTurn) return { ...n, ...turnAt(tc, K.nTurn, -1, 1, 0.5), ...(tc < K.hit + 0.15 ? act([[0, 'raised', 'hang'], [0.9, 'thinking', 'chin'], [V1('receipt_wide') + 1 - K.nTurn, 'grin', 'hang']], tc - K.nTurn) : { expr: 'excited', pose: 'thumbs' }) };
  if (tc >= K.duck - 0.1) return { ...n, look: 0.7, ...act([[0, 'raised', 'hang'], [0.1, 'cringe', 'hang'], [0.7, 'raised', 'hang']], tc - K.duck + 0.1) };
  if (tc >= K.point - 0.15) return { ...n, look: 0.8, ...act([[0, 'raised', 'hang'], [0.15, 'excited', 'pointup'], [1.0, 'grin', 'hang']], tc - K.point + 0.15) };
  return n; }
const TQ_R = { tf1: [['raise', tqK.up1 + 0.04]], tf2: [['raise', tqK.up2 + 0.04], ['raise', tqK.hit + 0.04]], tf3: [['raise', tqK.up3 + 0.04], ['raise', tqK.f3r + 0.04], ['surprise', tqK.hit + 0.08]],
  tf4: [['flinch', tqK.bonk], ['raise', tqK.f4r + 0.04], ['raise', tqK.hit + 0.12]], tfN: [['raise', tqK.point - 0.1], ['flinch', tqK.duck], ['raise', tqK.nTurn + 0.08], ['nod', tqK.hit + 0.2]] };
// the far row behind the far desk (clipped above y 738), then the far desk drawn again over them (as p3_street.js wsFarRow / wsDesk)
function tqFar(c, t) { const tc = twos(t); tqFlip(c, t); tqTilde(c, t);
  c.save(); c.beginPath(); c.rect(-2000, -2000, 6000, 2000 + 738); c.clip(); TF_FAR.forEach(k => whoR(c, k, tqTO(k, tc), t, TQ_R[k])); c.restore();
  PROPS.tradeDesk(c, 150, 1650, 600, 740, { tone: 'green', seed: 1310, s: 0.55 }); }

// ---------- the split-flap board: $183B (block H's end) -> ~$350B on "three"; the "~" is drawn (the marker font's own ~ is a tick) ----------
const tqBoard = t => ({ board: '$183B' });
// flipBoard shows the NEW text on tiles whose flap hasn't fallen yet, so the flip is redrawn here: each tile keeps its old character until
// its flap falls (0.2 s, 0.05 s after the tile before), as flipBoard draws it (x 560, y 220, 800 x 170, 10 cells)
function tqFlip(c, t) { const tt = ptw(t); if (tt < tqK.flip) return; const n = 10, tw = TQ_CELL, OLD = '  $183B   ', NEW = '   $350B  ';
  for (let i = 0; i < n; i++) { const d = tt - tqK.flip - i * 0.05, ch = d < 0 ? OLD[i] : NEW[i], tx = 572 + i * tw, ty = 232, th = 146;
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, tw - 6, th);
    if (d >= 0 && d < 0.2) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * (d / 0.2) * 0.5, tw - 6, th * 0.5 * (1 - d / 0.2)); }
    else if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); } }
const TQ_CELL = (800 - 24) / 10;   // flipBoard (places.js): 10 cells at x 572 + i * 77.6, y 232..378; ' $350B' fills cells 2..7, the ~ goes in cell 2
function tqTilde(c, t) { const d = ptw(t) - tqK.flip - 2 * 0.05 - 0.2; if (d < 0) return; tildeMark(c, 572 + 2 * TQ_CELL + 10, 300, TQ_CELL - 20, 112, PB.marigold, clamp(d / 0.08)); }
// the two TVs: the left one's market line up and green (as Part 3 left it), the right one green bars
const tqTV1 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); const Q = [0, 1, 2, 3, 4, 5, 6].map(i => [x + 24 + i * (w - 48) / 6, y + h * (0.78 - 0.1 * i) + (i % 2 ? -8 : 8)]);
  strokePart(c, Q, 1, '#2F9E5B', 6); strokePart(c, [[Q[6][0] - 20, Q[6][1] + 4], Q[6], [Q[6][0] - 4, Q[6][1] + 22]], 1, '#2F9E5B', 6); };
const tqTV2 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); [0.35, 0.5, 0.45, 0.68, 0.82].forEach((v, i) => mshape(c, q => q.rect(x + 22 + i * (w - 44) / 5, y + h - 16 - v * (h - 34), (w - 44) / 5 - 10, v * (h - 34)), '#7CC59A', { seed: 4850 + i, dx: 1, dy: 1, lw: 2 })); };

// ---------- the ticker machine (on the floor right of tfN) and its receipt ----------
const TQ_TK = [1225, 905];   // the pedestal's foot
function tqTicker(c, t) { const [x, y] = TQ_TK, on = t >= tqK.print && t < V1('receipt_wide') + 0.5, j = on ? Math.sin(ptw(t) * 70) * 2 : 0;
  mshape(c, q => { q.moveTo(x - 50, y); q.lineTo(x + 50, y); q.lineTo(x + 30, y - 16); q.lineTo(x - 30, y - 16); q.closePath(); }, PT.slate, { seed: 4860, dx: 1, dy: 1 });
  mshape(c, q => q.rect(x - 12, y - 96, 24, 82), PT.steelDk, { seed: 4861, dx: 1, dy: 1 });
  mshape(c, q => q.rect(x - 56 + j, y - 128, 112, 34), '#8A6A4A', { seed: 4862, dx: 1, dy: 1 });                         // the wooden base the works sit on
  c.save(); c.globalAlpha = 0.45; mshape(c, q => { q.moveTo(x - 46 + j, y - 128); q.bezierCurveTo(x - 50 + j, y - 210, x + 50 + j, y - 210, x + 46 + j, y - 128); q.closePath(); }, PT.glass, { seed: 4863, dx: 1, dy: 1 }); c.restore();
  mshape(c, q => { q.moveTo(x - 46 + j, y - 128); q.bezierCurveTo(x - 50 + j, y - 210, x + 50 + j, y - 210, x + 46 + j, y - 128); }, null, { seed: 4864, lw: 3 });   // the glass dome
  mshape(c, q => q.arc(x - 8 + j, y - 150, 16, 0, 7), '#C9A15A', { seed: 4865, dx: 1, dy: 1, lw: 2.4 });                   // the brass wheel inside
  mshape(c, q => q.rect(x + 30 + j, y - 122, 26, 10), PB.ink, { seed: 4866, dx: 0, dy: 0, lw: 1 }); }                    // the slot
// the receipt's path out of the slot: up and over, down to the floor, along it with a loop (page coordinates, resampled every 6 px)
const TQ_TP = (() => { const K = [[1268, 787], [1296, 760], [1330, 752], [1360, 772], [1378, 820], [1392, 872], [1430, 902], [1500, 912], [1572, 906], [1618, 884], [1626, 852], [1600, 836], [1574, 854],
    [1584, 890], [1640, 914], [1730, 920], [1830, 916]];
  const S = []; for (let i = 0; i < K.length - 1; i++) { const a = K[Math.max(0, i - 1)], p = K[i], q = K[i + 1], b = K[Math.min(K.length - 1, i + 2)];
    for (let s = 0; s < 8; s++) { const u = s / 8, u2 = u * u, u3 = u2 * u; S.push([0, 1].map(j => 0.5 * ((2 * p[j]) + (-a[j] + q[j]) * u + (2 * a[j] - 5 * p[j] + 4 * q[j] - b[j]) * u2 + (-a[j] + 3 * p[j] - 3 * q[j] + b[j]) * u3))); } }
  S.push(K[K.length - 1]); const L = [0]; for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1])); return { S, L }; })();
const tqTapeLen = t => TQ_TP.L[TQ_TP.L.length - 1] * (t < tqK.print ? 0 : 1 - Math.pow(1 - clamp((t - tqK.print) / 1.55), 1.6));
function tqTape(c, t) { const len = tqTapeLen(t); if (len < 4) return; const { S, L } = TQ_TP, P = []; for (let i = 0; i < S.length && L[i] <= len; i++) P.push(S[i]); if (P.length < 2) return;
  const w = 15, nrm = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const A = P.map((p, i) => { const n = nrm(i); return [p[0] + n[0] * w, p[1] + n[1] * w]; }), B = P.map((p, i) => { const n = nrm(i); return [p[0] - n[0] * w, p[1] - n[1] * w]; }).reverse();
  mshape(c, tqPoly([...A, ...B]), '#FFFFFF', { seed: 4867, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => { for (let i = 6; i < P.length - 2; i += 7) { const n = nrm(i); q.moveTo(P[i][0] - n[0] * 8, P[i][1] - n[1] * 8); q.lineTo(P[i][0] + n[0] * 8, P[i][1] + n[1] * 8); } }, null, { seed: 4868, lw: 2, ink: '#9A9AA1' }); }
// the near layer: tfN, the ticker machine and its receipt (the machine stands on the floor in every view of the floor)
function tqNear(c, t) { const tc = twos(t); tqTicker(c, t); tqTape(c, t); whoR(c, 'tfN', tqTO('tfN', tc), t, TQ_R.tfN); }

// ---------- the cheque-planes over the floor ----------
const TQ_PA = [[V0('planes') - 0.05, -260, 250], [tqK.foldA, 760, 300], [tqK.bank + 0.2, 1330, 262], [V1('planes') + 0.2, 2250, 300]];
const TQ_PB = [[V0('planes') + 0.1, -260, 400], [tqK.foldB, 880, 412], [tqK.bonk, 1500, 390], [V1('planes') + 0.25, 2200, 316]];
const tqTumble = (t, t0) => t < t0 ? 0.35 * Math.sin((t - t0) * 7) : 0.35 * Math.sin(0) * 0;
function tqPlanesWide(c, t) {
  const fa = E(clamp((t - tqK.foldA) / 0.3)), pa = tqSpl(t, TQ_PA), ra = lerp(tqTumble(t, tqK.foldA) + 0.1, tqDir(t, TQ_PA), fa);
  tqPlane(c, pa[0], pa[1], ra, 0.85, fa, { band: PB.lavender, seed: 4840, lwk: 1.3, t });
  const fb = E(clamp((t - tqK.foldB) / 0.3)), d = t - tqK.bonk, up = d > 0 ? -34 * Math.sin(clamp(d / 0.3) * Math.PI / 2) : 0, wob = d > 0 && d < 0.5 ? 0.25 * Math.sin(d * 30) * (1 - d / 0.5) : 0;
  const pb = tqSpl(t, TQ_PB), rb = lerp(tqTumble(t, tqK.foldB) - 0.15, tqDir(t, TQ_PB), fb) + wob;
  tqPlane(c, pb[0], pb[1] + up, rb, 0.75, fb, { band: PB.marigold, seed: 4846, lwk: 1.4, t }); }
const TQ_PC = [[V0('planes_close') - 0.02, 300, 380], [V0('planes_close') + 0.62, 880, 340], [tqK.dive, 1150, 345], [V1('planes_close') + 0.06, 1900, 640]];
function tqPlaneClose(c, t) { const p = tqSpl(t, TQ_PC), r = tqClamp(tqDir(t, TQ_PC), -0.12, 0.45) + 0.04 * Math.sin(t * 5);
  tqPlane(c, p[0], p[1] + 6 * Math.sin(t * 6), r, 1.45, 1, { band: PB.lavender, seed: 4840, word: 'MICROSOFT', wordAt: tqK.ms, t }); }
// the whole floor (all views of the trading floor), with the planes over it in planes / planes_close
function tqFloor(c, t) { drawPlace(c, 'trading', t, { traders: [], mail: false, tone: 'green', extras: false, label: 'ANTHROPIC', ...tqBoard(t), tvDraw: tqTV1, tv2Draw: tqTV2 },
  { far: cc => tqFar(cc, t), near: cc => tqNear(cc, t) });
  if (t < V1('planes')) tqPlanesWide(c, t); else if (t < V1('planes_close')) tqPlaneClose(c, t); }

// ---------- planes_land: top-down on a desk ----------
const tqMonTop = (c, x, sd) => { mshape(c, q => q.arc(x, 232, 30, 0, 7), PT.steelDk, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); mshape(c, q => rrect(q, x - 150, 150, 300, 46, 10), PT.slate, { seed: sd + 1, dx: 2, dy: 1, lw: 3 }); };
const tqMugTop = (c, x, y) => { mshape(c, q => q.rect(x + 36, y - 11, 30, 22), '#FFFFFF', { seed: 4870, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(x, y, 44, 0, 7), '#FFFFFF', { seed: 4871, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.arc(x, y, 32, 0, 7), '#7A5236', { seed: 4872, dx: 1, dy: 1, lw: 2 }); };
// where each cheque comes to rest (centre, rotation) and its flight in [[t, x, y], ...]; s 1.75 = a 525 x 228 cheque
const TQ_CA = [560, 430, -0.04], TQ_CB = [1360, 470, 0.05], TQ_CS = 2.4;
const TQ_LA = [[V0('planes_land') - 0.25, -320, 330], [tqK.landA, TQ_CA[0] - 30, TQ_CA[1] - 10], [tqK.landA + 0.14, TQ_CA[0], TQ_CA[1]]];
const TQ_LB = [[V0('planes_land') - 0.05, -320, 880], [tqK.landB - 0.16, 900, 690], [tqK.landB, TQ_CB[0] - 34, TQ_CB[1] + 10], [tqK.landB + 0.14, TQ_CB[0], TQ_CB[1]]];
function tqLanded(c, t, L, land, rest, o) { const p = tqSpl(t, L), h = clamp((land - t) / 0.35), f = 1 - E(clamp((t - land - 0.04) / 0.28)), nd = 0.06 * (t >= tqK.nudge ? snap(t, tqK.nudge, 0.2) : 0);
  const r = t < land ? tqDir(t, L) : lerp(rest[2], tqDir(land - 0.01, L), f), x = p[0] + (o.dir || 0) * 22 * nd / 0.06;
  tqPlane(c, x, p[1], r, TQ_CS * (1 + 0.22 * h), f, { ...o, t, shadow: { dx: 50 * h + 6, dy: 70 * h + 8 } }); }
// two marker lines from the cheques' lower edges down to the ~$15B cue on "between"
const TQ_J = [[[600, 610], [700, 700], [840, 745]], [[1340, 650], [1230, 715], [1090, 748]]].map(P => densify(P, 10));
function tqDesk(c, t) { deskTop(c, PT.steel, 4873); tqMonTop(c, 330, 4874); tqMonTop(c, 1010, 4876); tqMugTop(c, 1700, 880);
  if (t >= V0('planes_land') - 0.3) tqLanded(c, t, TQ_LA, tqK.landA, TQ_CA, { band: PB.lavender, seed: 4840, word: 'MICROSOFT', wordAt: -100, amount: 'UP TO $5B', at: tqK.amtA, dir: 1 });
  if (t >= V0('planes_land') - 0.1) tqLanded(c, t, TQ_LB, tqK.landB, TQ_CB, { band: PB.marigold, seed: 4846, word: 'NVIDIA', wordAt: tqK.landB + 0.06, amount: 'UP TO $10B', at: tqK.amtB, dir: -1 });
  TQ_J.forEach((P, i) => drawOn(c, t, tqK.join + i * 0.14, P, { dur: 0.24, lw: 6, col: PB.coral }));
  approxCue(c, t, tqK.cue, '$15B', 965, 852, { size: 92, seed: 4878 }); }

// ---------- azure: the receipt close, top-down on the floor tiles ----------
const TQ_RX = [600, 1320];   // the receipt's edges
function tqReceipt(c, t) { paperB(c, 4880); spiral(c); const { x0, x1, top } = ROOM, bot = 1040;
  mshape(c, q => q.rect(x0, top, x1 - x0, bot - top), '#D3D6DE', { seed: 4881, dx: 9 });
  hair(c, q => { for (let x = x0 + 130; x < x1; x += 130) { q.moveTo(x, top + 6); q.lineTo(x, bot - 6); } for (let y = top + 130; y < bot; y += 130) { q.moveTo(x0 + 6, y); q.lineTo(x1 - 6, y); } }, 4882, { ink: '#B5B9C2', lw: 2 });
  // the strip (slightly curled edges), its header, its lines, the total
  const torn = t >= tqK.tear, yEnd = 1000, [L, R] = TQ_RX;
  const edge = (x, s) => { const P = []; for (let y = top - 40; y <= yEnd; y += 40) P.push([x + s * 6 * Math.sin(y / 90), y]); return P; };
  const left = edge(L, 1), right = edge(R, -1).reverse(), zig = []; if (torn) for (let i = 0; i <= 10; i++) zig.push([lerp(R, L, i / 10), yEnd + (i % 2 ? 12 : -6)]);
  const shake = torn ? 4 * Math.exp(-10 * (t - tqK.tear)) * Math.sin((t - tqK.tear) * 50) : 0;
  c.save(); c.translate(0, shake); mshape(c, tqPoly([...left, ...zig, ...right]), '#FFFFFF', { seed: 4883, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(L + 40, 236); for (let i = 1; i <= 16; i++) q.lineTo(L + 40 + i * 14, 236 + (i % 2 ? -8 : 6)); }, null, { seed: 4884, lw: 4 });   // the header (scribbled, no logo)
  mshape(c, q => { q.moveTo(L + 30, 272); q.lineTo(R - 30, 272); }, null, { seed: 4885, lw: 2, ink: '#9A9AA1' });
  for (let i = 0; i < 4; i++) { const y = 324 + i * 56, lit = t >= tqK.icons + i * 0.09;
    mshape(c, q => q.rect(L + 36, y - 30, 30, 36), lit ? '#7CC59A' : '#E4E6EA', { seed: 4886 + i, dx: 1, dy: 1, lw: 2.2 });          // a little server
    mshape(c, q => { q.moveTo(L + 41, y - 19); q.lineTo(L + 61, y - 19); q.moveTo(L + 41, y - 8); q.lineTo(L + 61, y - 8); }, null, { seed: 4890 + i, lw: 1.6 });
    mshape(c, q => { q.moveTo(L + 90, y - 12); for (let k = 1; k <= 9; k++) q.lineTo(L + 90 + k * 22, y - 12 + (k % 2 ? -5 : 4)); q.moveTo(R - 120, y - 12); q.lineTo(R - 40, y - 12); }, null, { seed: 4894 + i, lw: 2.4, ink: '#6E6E75' }); }
  mshape(c, q => { for (let x = L + 30; x < R - 30; x += 26) { q.moveTo(x, 560); q.lineTo(x + 13, 560); } }, null, { seed: 4898, lw: 2.4 });
  writeOn(c, t, tqK.total, '$30,000,000,000', (L + R) / 2, 664, 78, PB.teal, { rate: 34, seed: 4899, lw: 2.4 });
  writeOn(c, t, tqK.ofc, 'OF COMPUTING', (L + R) / 2, 744, 54, null, { rate: 30, seed: 4900 });
  mshape(c, q => { for (let x = L + 30; x < R - 30; x += 26) { q.moveTo(x, 790); q.lineTo(x + 13, 790); } }, null, { seed: 4901, lw: 2.4 });
  for (let i = 0; i < 3; i++) mshape(c, q => { const y = 850 + i * 48; q.moveTo(L + 40, y); for (let k = 1; k <= 12; k++) q.lineTo(L + 40 + k * 30, y + (k % 2 ? -5 : 4)); }, null, { seed: 4902 + i, lw: 2.2, ink: '#9A9AA1' });
  c.restore();
  // the bolt beside the total on "power"
  const q = pop(since(t, tqK.bolt, 0.3)); if (q > 0) { c.save(); c.translate(R + 100, 640); c.scale(q, q); mshape(c, p => { p.moveTo(10, -70); p.lineTo(-26, 6); p.lineTo(0, 6); p.lineTo(-12, 70); p.lineTo(30, -12); p.lineTo(4, -12); p.closePath(); }, PB.marigold, { seed: 4905, dx: 2, dy: 1, lw: 3 }); c.restore(); }
  arrowTag(c, t, tqK.msTag, [190, 210], [L + 30, 236], 'MICROSOFT', { size: 48, seed: 4906 }); }

// ---------- whisper: a quiet corner of the floor (the same wall and floor), a pillar, the end of a desk row ----------
Object.assign(CAST, { tqW1: { skin: '#2E2B2A', top: '#4E5566', legs: '#3A3A44' }, tqW2: { skin: '#2E2B2A', top: '#6E6A72', legs: '#3A3A44' } });
Object.assign(CASTDEF, { tqW1: { outfit: 'suit', faceless: true, tie: false }, tqW2: { outfit: 'suit', faceless: true, tie: false, build: 'wide' } });
Object.assign(SEED, { tqW1: 4911, tqW2: 4912 });
const TQ_WM = { tqW1: [880, 912, 440], tqW2: [1160, 912, 440] };
function tqWO(k, tc) { const K = tqK, [x, y, H] = TQ_WM[k], b = { x, y, H, look: 0.5, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) };
  if (k === 'tqW1') { const lean = tc < K.wlook ? 0.05 * E(clamp((tc - K.lean) / 0.22)) : 0.05 * (1 - E(clamp((tc - K.wlook) / 0.2)));
    return { ...b, rot: lean, ...turnAt(tc, K.wlook, 1, -1, 0.7), ...act([[0, 'deadpan', 'hang'], [K.lean - V0('whisper'), 'deadpan', 'whisper'], [K.wlook - V0('whisper'), 'deadpan', 'hang']], tc - V0('whisper')) }; }
  return { ...b, f: -1, look: tc < K.wlook ? 0.5 : 0.8, ...act([[0, 'deadpan', 'hang'], [K.jolt - V0('whisper') + 0.6, 'deadpan', 'crossed']], tc - V0('whisper')) }; }
const TQ_WR = { tqW1: [], tqW2: [['nod', tqK.nod], ['surprise', tqK.jolt, { pose: 'hang' }]] };   // a jolt, arms down (whoa arms reached W1)
function tqBubble(c, t) { if (t < tqK.bubble || t > tqK.jolt + 0.15) return; const s = pop(since(t, tqK.bubble, 0.3)) * (t > tqK.jolt ? 1 - E((t - tqK.jolt) / 0.15) : 1); if (s <= 0.02) return;
  c.save(); c.translate(1020, 400); c.scale(s, s);
  mshape(c, q => { q.ellipse(0, 0, 78, 40, 0, 0, 7); }, '#FFFFFF', { seed: 4913, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(-30, 34); q.lineTo(-62, 92); q.lineTo(-6, 38); }, '#FFFFFF', { seed: 4914, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => { for (let r = 0; r < 2; r++) { const y = -8 + r * 18; q.moveTo(-48 + r * 10, y); for (let k = 1; k <= 7; k++) q.lineTo(-48 + r * 10 + k * 12, y + (k % 2 ? -4 : 3)); } }, null, { seed: 4915, lw: 2.4, ink: '#9A9AA1' });
  c.restore(); }
function tqCorner(c, t) { const tc = twos(t); roomShell(c, { wall: '#DCE4EE', floor: '#D3D6DE', seed: 1300, floorPat: 'tiles' });
  PROPS.tradeDesk(c, 1300, 1840, 600, 740, { tone: 'green', seed: 4916, s: 0.55 });
  mshape(c, q => q.rect(640, ROOM.top, 130, ROOM.hz - ROOM.top + 150), '#C9CED6', { seed: 4917, dx: 3, dy: 1 });        // the pillar, floor to ceiling
  mshape(c, q => q.rect(626, ROOM.top, 158, 34), '#B5BAC4', { seed: 4918, dx: 2, dy: 1 }); mshape(c, q => q.rect(626, ROOM.hz + 116, 158, 34), '#B5BAC4', { seed: 4919, dx: 2, dy: 1 });
  hair(c, q => { q.moveTo(676, ROOM.top + 40); q.lineTo(676, ROOM.hz + 110); }, 4920, { ink: '#E8EBF0', lw: 6 });
  for (const k of ['tqW1', 'tqW2']) whoR(c, k, tqWO(k, tc), t, TQ_WR[k]);
  tqBubble(c, t); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // the whole floor, hand-held (all five traders wholly in)
  planes: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.4 }), draw: tqFloor, ppl: () => ['tf1', 'tf2', 'tfN', 'tf3', 'tf4'].map(tqP) },
  // the board close, hand-held: tf1 wholly out, tf2-tf4 behind the desk, tfN cut below the shoulders; the counter's corner sits on the wall above
  // the board's right end (never on the dark board)
  planes_close: { mv: MOVE.hand([1.8, 1068, 414], { hand: 1.2 }), draw: tqFloor, ppl: () => ['tf2', 'tfN', 'tf3', 'tf4'].map(tqP) },
  // top-down on a desk; small jolts as the planes land and the cue slaps on
  planes_land: { mv: MOVE.shake([1.05, 960, 540], { hits: [[tqK.landA, 4], [tqK.landB, 4], [tqK.cue, 5]] }), draw: tqDesk },
  // the floor's right half, level, a slow rise (LEVEL.low): tf1 out, tf2-tf4 and tfN wholly in; tf4's head stays under the counter's corner
  receipt_wide: { mv: LEVEL.low([1.6, 1245, 580]), draw: (c, t) => { tqFloor(c, t); arrowTag(c, t, tqK.antTag, [1480, 690], [1640, 865], 'ANTHROPIC', { size: 30, seed: 4907 }); }, ppl: () => ['tf2', 'tfN', 'tf3', 'tf4'].map(tqP) },
  // the receipt close, a slow pan down it
  azure: { mv: { a: [1.1, 960, 500], b: [1.15, 960, 585] }, draw: tqReceipt },
  // the corner, pushing in on the two (cut below the chest)
  whisper: { mv: { a: [1.8, 960, 610], b: [1.95, 960, 596] }, draw: tqCorner, ppl: () => ['tqW1', 'tqW2'].map(k => P2(...TQ_WM[k], k)) },
  // the board close (a jolt on the hit): tf1 out, tf2-tf4 behind the desk and tfN cut below the chin
  value_350: { mv: MOVE.shake([1.8, 1070, 385], { hits: [[tqK.hit, 7]] }), draw: (c, t) => { tqFloor(c, t); swipeLabel(c, t, tqK.rep, 1112, 196, 'REPORTED', { size: 28, seed: 4921 }); }, ppl: () => ['tf2', 'tfN', 'tf3', 'tf4'].map(tqP) } });

// ---------- the counter: the designed hit (the ledger writes $350,000,000,000 itself at T350) ----------
// a coral circle round the new value + a sparkle as the board's last tile lands; kept to the part's end (block K's clue page carries it)
LEDGER_FX.push((c, t) => { circleOn(c, t, tqK.hit, LEDX_18, 146, 204, 44, { seed: 4925, lw: 7 }); tqSpark(c, t, tqK.hit + 0.08, [[LEDX_18 - 212, 106, 22], [LEDX_18 + 186, 100, 14], [LEDX_18, 214, 18]]); });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the trading floor's crowd at -38 (Part 3's level) over the whole block (one place; the corner is the same floor).
BEDS.push(['crowd-talking', V0('planes'), V1('value_350'), bedGain('crowd-talking', -38)]);
// Big beat: the board's ~$350B landing at tqK.hit (the last flap of the value, just after "fifty"): 'gold-coin-prize' with a dry low
// 'drum-impact-subtle' under it, the camera jolt, the circle's marker squeak and a sparkle tail; the flap clatter runs into it.
EVENT_BLOCKS.push((add, ev, S) => { const K = tqK;
  // planes: the cheques sail in, the traders look up, the folds, tfN points, the bank, the gag's clip (8 dB under), tf4's flinch, exit
  add(K.sail, 'whoosh-air', -20); add(K.sail + 0.16, 'whoosh-air', -23);
  ev.push(...busyEvents('type', V0('planes'), K.up1, 31, { gain: -32 }));
  add(K.up1 + 0.04, 'sweep-small', -30); add(K.up2 + 0.04, 'sweep-small', -30);
  add(K.foldA, 'paper-flick', -15); add(K.foldA + 0.12, 'paper-slide', -24); add(K.point, 'quick-swoosh-accent', -28);
  add(K.foldB, 'paper-flick', -16); add(K.foldB + 0.12, 'paper-slide', -25); add(K.bank, 'whoosh-fast', -24); add(K.up3 + 0.04, 'sweep-small', -30);
  add(K.bonk, 'paper-flick', -26); add(K.bonk + 0.01, 'boing', -34); add(K.bonk + 0.05, 'whoosh-air', -32); add(K.bonk + 0.55, 'sweep-small', -34);
  add(K.out, 'whoosh-air', -26);
  // planes_close: the glide past the camera, tfN ducks, MICROSOFT writes along the band, the dive
  add(K.glide, 'whoosh-air', -16); add(K.duck, 'whoosh-air', -24); add(K.duck + 0.05, 'sweep-small', -28); add(K.ms, S.write, -16); add(K.dive, 'whoosh-fast', -20);
  // planes_land: A lands + skids, unfolds; B swoops in, lands on "Nvidia", unfolds, NVIDIA; the amounts; the cue; the lines; the nudge
  add(K.landA - 0.02, 'paper-slide', -12); add(K.landA, 'drum-impact-subtle', -26); add(K.landA + 0.06, 'paper-flick', -16);
  add(K.landB - 0.3, 'whoosh-air', -22); add(K.landB - 0.02, 'paper-slide', -12); add(K.landB, 'drum-impact-subtle', -26); add(K.landB + 0.06, 'paper-flick', -16); add(K.landB + 0.08, S.write, -18);
  add(K.amtA, S.write, -16); add(K.amtB, S.write, -17); ev.push(...cueEvents([{ t: K.cue }]));
  add(K.join, S.write, -18); add(K.join + 0.14, S.write, -19); add(K.nudge, 'paper-slide', -22);
  // receipt_wide: the machine chatters and the receipt feeds out; tfN turns round, tf3 and tf4 look; ANTHROPIC
  add(K.print, 'typewriter-soft', -16); add(K.print + 0.05, 'rewind-tape-fast', -26); add(K.print + 0.8, 'typewriter-click', -22);
  add(K.nTurn, 'quick-swoosh-accent', -28); add(K.f3r + 0.04, 'sweep-small', -30); add(K.antTag, S.write, -20); add(K.antTag + 0.12, S.badge, -14); add(K.f4r + 0.04, 'sweep-small', -30);
  ev.push(...busyEvents('type', V0('receipt_wide'), V1('receipt_wide'), 32, { gain: -32 }));
  // azure: the total, OF COMPUTING, MICROSOFT, the icons light one by one, the bolt, the tear
  add(K.total, S.write, -14); add(K.total + 0.05, 'coins-clink', -22); add(K.ofc, S.write, -18); add(K.msTag, S.write, -20); add(K.msTag + 0.12, S.badge, -14);
  for (let i = 0; i < 4; i++) add(K.icons + i * 0.09, 'key-single', -22 - i); add(K.bolt, 'light-switch', -18); add(K.bolt + 0.02, S.pop, -18);
  add(K.tear, 'paper-flick', -12); add(K.tear + 0.03, 'paper-slide', -22);
  // whisper: the lean, the bubble, the nod, the jolt, both turn to look off left
  add(K.lean, 'sweep-small', -28); add(K.bubble, 'message-pop', -22); add(K.nod + 0.05, 'sweep-small', -30); add(K.jolt + 0.1, 'whoosh-air', -24); add(K.wlook, 'quick-swoosh-accent', -26);
  // value_350: the flap clatter tile by tile, the hit, the circle's sparkle tail, the traders, REPORTED
  for (let i = 0; i < 10; i++) add(K.flip + i * 0.05, 'key-single', -21 - (i % 3));
  add(K.hit, 'gold-coin-prize', -10); add(K.hit, 'drum-impact-subtle', -14); add(K.hit + 0.02, S.write, -18); add(K.hit + 0.3, 'sparkle-magic', -24);
  add(K.hit + 0.08, 'sweep-small', -28); add(K.hit + 0.12, 'sweep-small', -30); add(K.hit + 0.2, 'sweep-small', -28); add(K.hit + 0.3, 'sweep-small', -30);
  add(K.rep, S.badge, -14); });

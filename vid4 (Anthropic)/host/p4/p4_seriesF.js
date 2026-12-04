// Part 4 block H: SERIES F (slide:board_f .. sliver), script shot a4_seriesF ({aim: awe}, {payoff: books}), script v2.3 / Kai's final voice.
// Edit ONLY this file for these views; every top-level name starts with sf. Places: Part 3's trading floor (kit_b/places.js `trading`,
// p4.js traders tf1-4 / tfN at TF_M), SEPTEMBER 2025; a courtroom table seen from above (block F's courtroom: Anthropic's lawyer alw on
// the LEFT, the authors' lawyer aul on the RIGHT); three paper inserts (one book, the rows of books, the filing) and the giant price tag.
// No background gag (awe); no emotion sound (the only narration gap long enough is the designed hit's pause). Traders, lawyers: unnamed.
//   board_f       the whole floor (hand-held, Part 3's desk_wide framing): the board reads ANTHROPIC $61.5B (as block D left it), the
//                 traders type, N glances up at the board; SEPTEMBER 2025 on the page margin top left on "September"; on "jumps" the
//                 board's tiles rattle (the anticipation) and F2 stops typing and turns up to it.
//   value_183     the same wide, continuing (exact framing, no jump): on "one hundred eighty-three" the board flips tile by tile to $183B,
//                 the left TV's line leaps up, the traders' brows go up, N jumps back (whoa); the host pops up RIGHT (B) and writes the
//                 value with his marker as the counter writes $183,000,000,000 (writes-it), then presents the board, excited, on
//                 "billion"; THE BIG BEAT in the 0.4 s pause after "billion." (heard 139.95-141.0): the new value is circled with a
//                 sparkle, the camera jolts, F2 cheers; the host sinks out into the cut.
//   settle_cheque the courtroom table from above: Anthropic's lawyer (cream sleeve, LEFT) slides a blank cheque in; a coral cross on the
//                 TRIAL folder on "trial", his hand sweeps the folder off the table, comes back and slides the cheque across on "settles";
//                 the authors' lawyer (charcoal sleeve, RIGHT) lands his hand on it on "authors".
//   cheque_close  close on the cheque under the charcoal hand: $1,500,000,000 writes itself on "one and a half billion", a coral underline
//                 on "billion", the hand draws the cheque in toward his side in the pause.
//   per_book      one grey (pirated) copy standing on the table; a price tag drops in on its string, ~$3,000 writes on "three thousand",
//                 the book hops on "a book".
//   book_rows     rows of grey copies race back to the horizon on "half a million", ~500,000 BOOKS slaps on "million"; the authors'
//                 lawyer walks in with the filing, AUTHORS' LAWYERS points at him on "lawyers", he holds the filing up on "call it".
//   motion_card   the filing on the table, his hand holding its corner: LARGEST / PUBLICLY / REPORTED / COPYRIGHT / RECOVERY highlight
//                 word by word as heard (the camera pans along them), his finger taps the phrase twice on "history", his hand lifts on "It's".
//   sliver        the giant $183B price tag hanging on its string: a thin sliver snaps off its edge on "less", tumbles and lands on the
//                 floor, <1% points at it on "one percent", the tag swings, the price is underlined on "new price".
// Word times: timeline.js WORDS; Kai's audio was measured 30 Nov: words are heard ~0.15-0.2 s after their stamps in this shot ("settles"
// 143.9, "trial" 142.55, "one and a half" from 145.3, "About" 147.25, "million" 150.2); "billion." ends 139.9 and the next sound is
// "The same week" at 141.0: the designed hit sits at 140.05.

// ---------- the voice: every time below comes from these words ----------
const sfA = 'a4_seriesF', sfHD = 0.15;   // sfHD: the measured stamp -> heard offset in this shot
const sfSep = wd('September,', V0('board_f') - 0.2)[1], sfJump = wd('jumps', sfSep)[1], sfBil = wd('billion.', T183);
const sfTrial = wd('trial,', T(sfA, 'The same week')), sfSettles = wd('settles', sfTrial[1]), sfAuth = wd('authors', sfSettles[1]);
const sfOne = T(sfA, 'one and a half billion'), sfBil2 = wd('billion.', sfOne), sfThree = T(sfA, 'three thousand dollars'), sfBook = wd('book,', sfThree);
const sfHalf = T(sfA, 'half a million'), sfMil = wd('million', sfHalf), sfBooks = wd('books.', sfMil[1]), sfLaw = wd('lawyers', sfBooks[2]), sfCall = wd('call', sfLaw[1]);
const sfHLW = ['largest', 'publicly', 'reported', 'copyright', 'recovery'].reduce((a, w) => [...a, wd(w, a.length ? a[a.length - 1][1] : T(sfA, 'largest publicly reported') - 0.1)], []);
const sfHist = wd('history.', sfHLW[4][1]), sfIts = wd("It's", sfHist[2]);
const sfLess = T(sfA, 'less than one percent'), sfOneP = wd('one', sfLess)[1], sfNew = wd('new', sfOneP)[1];
const sfK = {
  // board_f: N glances up at the board, SEPTEMBER 2025, the tiles rattle on "jumps", F2 stops typing and turns to the board
  glance: V0('board_f') + 0.35, sep: sfSep + sfHD, rattle: sfJump + 0.08, f2up: sfJump + 0.3,
  // value_183: the flip (tile by tile from fl), the host's present on "billion", THE HIT in the pause after "billion." (heard end 139.9)
  fl: T183 + 0.12, pres: T183 + 1.2, hit: sfBil[2] + 0.42,
  // settle_cheque: the cheque slid in, the cross on TRIAL, the hand to the folder, the push off the table, back to the cheque,
  // the slide on "settles", the let-go, the charcoal hand lands on it on "authors"
  cin: V0('settle_cheque') + 0.12, xT: sfTrial[1] + 0.13, toF: sfTrial[2] + 0.06, push: sfTrial[2] + 0.26, back: sfTrial[2] + 0.66,
  slide: sfSettles[1] + 0.2, rel: sfSettles[1] + 0.62, catch: sfAuth[1] + 0.15,
  // cheque_close: the sum writes itself, the underline on "billion", the pull in the pause
  amt: sfOne + 0.2, ul: sfBil2[1] + 0.12, pull: sfBil2[2] + 0.12,
  // per_book: the tag drops in, ~$3,000 on "three thousand", the hop on "book"
  drop: V0('per_book') + 0.1, tag: sfThree + 0.25, hop: sfBook[1] + 0.18,
  // book_rows: the rows race back, the cue, the walk-in (in the silence after "books."), the tag on "lawyers", the filing up on "call"
  rows: sfHalf + 0.05, cue: sfMil[1] + sfHD, walk0: sfBooks[2] + 0.28, walk1: sfBooks[2] + 1.36, law: sfLaw[1] + 0.12, raise: sfCall[1] + sfHD,
  // motion_card: the five highlights as heard, the two taps on "history", the hand lifts on "It's"
  hl: sfHLW.map(w => w[1] + 0.17), tap: sfHist[1] + 0.22, tap2: sfHist[1] + 0.42, lift: sfIts[1] + 0.12,
  // sliver: the snap on "less", the landing, <1% on "one percent", the underline on "new price"
  brk: sfLess + 0.15, pct: sfOneP + 0.2, ul2: sfNew + 0.12 };
sfK.land = sfK.brk + 0.55;

// ---------- the trading floor (Part 3's, p4.js traders at TF_M; the far row clipped above y 738 and the far desk drawn again over them) ----------
// the split-flap board drawn over the place's own (same box, same slate, seed 1301): each tile shows the OLD value until its flap falls
// (the kit board shows the new text on tiles that have not flipped yet); `rattle` = the anticipation shiver on "jumps"
const SF_BD = { x: 560, y: 220, w: 800, h: 170, n: 10 };
function sfBoard(c, t) { const { x, y, w, h, n } = SF_BD, tw = (w - 24) / n, tt = ptw(t), words = R_().words, oldT = '$61.5B', newT = '$183B';
  mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: 1301 }); const pO = (n - oldT.length) >> 1, pN = (n - newT.length) >> 1;
  for (let i = 0; i < n; i++) { const d = tt - sfK.fl - i * 0.05, ch = d < 0 ? (oldT[i - pO] || ' ') : (newT[i - pN] || ' '), tx = x + 12 + i * tw, ty = y + 12, th = h - 24;
    const r = tt - sfK.rattle - i * 0.02, jig = r >= 0 && r < 0.45 ? Math.sin(r * 70 + i * 2) * 5 * (1 - r / 0.45) : 0;
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, tw - 6, th);
    if (d >= 0 && d < 0.2) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * (d / 0.2) * 0.5, tw - 6, th * 0.5 * (1 - d / 0.2)); }
    else if (ch !== ' ' && words) { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8 + jig); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2 + jig * 0.4); c.lineTo(tx + tw - 3, ty + th / 2 + jig * 0.4); c.stroke(); c.restore(); } }
// the left TV: the market line Part 3 turned green, climbing; on the flip it leaps up off its last point
function sfChart(t) { return (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); const up = E(since(t, sfK.fl + 0.1, 0.35));
  const Q = [0, 1, 2, 3, 4, 5].map(i => [x + 24 + i * (w - 48) / 7, y + h * (0.8 - 0.07 * i) + (i % 2 ? -8 : 8)]), L = [x + 24 + 6 * (w - 48) / 7, lerp(y + h * 0.42, y + h * 0.14, up)];
  const P = [...Q, L]; strokePart(c, P, 1, '#2F9E5B', 6); strokePart(c, [[L[0] - 20, L[1] + 4], L, [L[0] - 4, L[1] + 22]], 1, '#2F9E5B', 6); }; }
// the traders: typing, then each looks up at the board as it flips (brows up), F2 cheers on the hit, N jumps back (whoa) and nods
const sfType = (tc, sd) => ({ ...busy('type', tc, sd, TF_FH), look: 0.5 });
const sfF1 = tc => ({ ...tfBase('tf1', 1), ...(tc < sfK.fl + 0.15 ? sfType(tc, 31) : { look: 0.85, ...act([[0, 'raised', 'type'], [0.01, 'raised', 'hang'], [1.0, 'smirk', 'chin']], tc - sfK.fl - 0.15) }) });
const sfF1R = [['raise', sfK.fl + 0.18, { vox: false }]];
function sfF2(tc) { const b = tfBase('tf2', -1); if (tc < sfK.f2up) return { ...b, ...sfType(tc, 32) };
  return { ...b, ...turnAt(tc, sfK.f2up, -1, 1, 0.7), ...act([[0, 'thinking', 'type'], [0.01, 'thinking', 'hang'], [sfK.fl + 0.2 - sfK.f2up, 'raised', 'hang'], [sfK.hit + 1.3 - sfK.f2up, 'grin', 'hang']], tc - sfK.f2up) }; }
const sfF2R = [['raise', sfK.fl + 0.22, { vox: false }], ['cheer', sfK.hit + 0.08, { vox: false }]];
function sfF3(tc) { const b = tfBase('tf3', 1); if (tc < sfK.fl + 0.06) return { ...b, ...sfType(tc, 33) };
  return { ...b, ...turnAt(tc, sfK.fl + 0.06, 1, -1, 0.75), ...act([[0, 'raised', 'type'], [0.01, 'raised', 'hang'], [1.1, 'grin', 'hang']], tc - sfK.fl - 0.06) }; }
const sfF3R = [['raise', sfK.fl + 0.1, { vox: false }], ['nod', sfK.hit + 0.35, { vox: false }]];
const sfF4 = tc => ({ ...tfBase('tf4', -1), ...(tc < sfK.fl + 0.35 ? sfType(tc, 34) : { look: 0.8, ...act([[0, 'raised', 'type'], [0.01, 'raised', 'hang'], [1.0, 'grin', 'hang']], tc - sfK.fl - 0.35) }) });
const sfF4R = [['raise', sfK.fl + 0.38, { vox: false }]];
function sfNo(tc) { const b = tfBase('tfN', -1); return { ...b, look: tc < sfK.glance ? 0.5 : 0.1, expr: tc < sfK.glance ? 'deadpan' : tc < sfK.rattle + 0.1 ? 'thinking' : tc < sfK.hit + 0.2 ? 'raised' : 'grin', pose: 'hang' }; }
// N's whoa keeps both hands in close at his chest (the kit whoa's wide arms touched F2 behind him)
POSE.sf_whoaN = { l: [-0.07, -0.06, 'open'], r: [0.07, -0.06, 'open'] };
const sfNR = [['raise', sfK.rattle + 0.12, { vox: false }], ['surprise', sfK.fl + 0.28, { vox: false, pose: 'sf_whoaN' }], ['nod', sfK.hit + 0.2, { vox: false }]];
function sfFarRow(c, t) { c.save(); c.beginPath(); c.rect(-2000, -2000, 6000, 2000 + 738); c.clip();
  [['tf1', sfF1, sfF1R], ['tf2', sfF2, sfF2R], ['tf3', sfF3, sfF3R], ['tf4', sfF4, sfF4R]].forEach(([k, o, R]) => whoR(c, k, o(twos(t)), t, R));
  c.restore(); PROPS.tradeDesk(c, 150, 1650, 600, 740, { tone: 'green', seed: 1310, s: 0.55 }); }
const SF_O = { traders: [], mail: false, tone: 'green', label: 'ANTHROPIC', board: '$61.5B' };
const sfRoom = (c, t) => drawPlace(c, 'trading', t, placeO({ ...SF_O, tvDraw: sfChart(t) }, { board: ' ', label: '' }),
  { far: cc => { sfBoard(cc, t); sfFarRow(cc, t); }, near: cc => whoR(cc, 'tfN', sfNo(twos(t)), t, sfNR) });
const sfPPL = () => ['tf1', 'tf2', 'tfN', 'tf3', 'tf4'].map(k => P2(...TF_M[k], k));
// the host: B pop-up RIGHT over the wide (the room's right side is bare wall and the door; the far row ends at tf4, x 1500), facing the
// board; writes with his marker while the counter writes (writes-it), then an open-hand present at the board on "billion"
const SF_HO = { x: 1690, H: 900, f: -1 };
aimPose('sf_pres', { ...SF_HO, y: HY }, 'r', [1120, 330], 'open');

// ---------- the courtroom table from above (settle_cheque, cheque_close): alw's cream sleeve from the LEFT edge, aul's charcoal from the RIGHT ----------
// an arm seen from above (Part 2's ggTopArm): the hand at (hx, hy), the sleeve running off toward angle ang; shape flat|grip|fist|point
function sfTopArm(c, k, hx, hy, ang, shape, seed, side = 1) { const P = CAST[k], ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1300, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });   // the cuff
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  if (shape === 'point') fing(6 * side, 50, 0);
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });                                   // the back of the hand
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 });   // the thumb
  if (shape === 'fist' || shape === 'point') mshape(c, q => { for (const d of [-16, 0, 16]) { const bx = hx + fx * 24 + nx * d, by = hy + fy * 24 + ny * d; q.moveTo(bx + ux * 8, by + uy * 8); q.lineTo(bx - ux * 4, by - uy * 4); } }, null, { seed: seed + 4, lw: 2 }); }
function sfPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
const SF_CQ = { w: 420, h: 180, in0: [-260, 640], c0: [560, 640], c1: [1240, 600], seed: 3810 }, SF_FD = { x: 930, y: 380, w: 360, h: 240, out: -240 };
// the cheque's centre: slid in from the left edge, waiting, slid across on "settles", then (cheque_close) drawn in toward aul's side
function sfChqAt(tc) { if (tc < sfK.slide) return [slideTo(tc, sfK.cin, 0.4, SF_CQ.in0[0], SF_CQ.c0[0]), lerp(SF_CQ.in0[1], SF_CQ.c0[1], E(clamp((tc - sfK.cin) / 0.4)))];
  const x = slideTo(tc, sfK.slide, 0.45, SF_CQ.c0[0], SF_CQ.c1[0]), y = lerp(SF_CQ.c0[1], SF_CQ.c1[1], E(clamp((tc - sfK.slide) / 0.45))), p = E(clamp((tc - sfK.pull) / 0.32));
  return [x + 60 * p, y + 14 * p]; }
const sfChq = (c, tc, amount) => { const [x, y] = sfChqAt(tc); cheque(c, x - SF_CQ.w / 2, y - SF_CQ.h / 2, SF_CQ.w, SF_CQ.h, amount ? '$1,500,000,000' : null, { t: tc, at: sfK.amt, seed: SF_CQ.seed, sign: -100 });
  if (amount) drawOn(c, tc, sfK.ul, densify([[x - 150, y + 36], [x - 10, y + 39], [x + 150, y + 35]], 10), { dur: 0.22, col: PB.coral, lw: 6 }); };
// the TRIAL folder (block F's red TRIAL stamp on its cover): a coral cross on "trial", then pushed up off the table
const sfFolderY = tc => tc < sfK.push ? SF_FD.y : lerp(SF_FD.y, SF_FD.out, E(clamp((tc - sfK.push) / 0.36)));
function sfFolder(c, t, tc) { const { x, w, h } = SF_FD, y = sfFolderY(tc), sd = 3820; c.save(); c.translate(x, y); c.rotate(-0.04);
  mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#E9D29A', { seed: sd, dx: 3, dy: 2, lw: 3 }); mshape(c, q => q.rect(-w / 2 + 30, -h / 2 - 18, 110, 22), '#E9D29A', { seed: sd + 1, dx: 2, dy: 1, lw: 2.6 });
  hair(c, q => { for (let i = 0; i < 3; i++) { q.moveTo(-w / 2 + 30, h / 2 - 60 + i * 18); q.lineTo(w / 2 - 60 - i * 30, h / 2 - 60 + i * 18); } }, sd + 2, { lw: 2 });
  c.save(); c.rotate(-0.1); mshape(c, q => q.rect(-120, -64, 240, 84), null, { seed: sd + 3, lw: 6, ink: '#D2382B' }); mtext(c, 'TRIAL', 0, 0, 60, '#D2382B', { seed: sd + 4, lw: 2 }); c.restore();
  cross(c, t, sfK.xT, 0, -22, 190); c.restore(); }
// alw's hand (LEFT, cream sleeve): on the cheque as it slides in; to the folder, pushes it up off the table, back to the cheque, slides it
// across on "settles", lets go and withdraws to the left edge
const sfAlwOn = q => [q[0] - 130, q[1] + 18];
function sfAlwHand(tc) { const q = sfChqAt(tc), on = sfAlwOn(q), fo = [SF_FD.x - 110, sfFolderY(tc) + 60];
  if (tc < sfK.toF) return { p: on, ang: Math.PI - 0.05, shape: 'flat' };
  if (tc < sfK.push) return { p: sfPath(tc, [[0, sfAlwOn(SF_CQ.c0)], [sfK.toF, [SF_FD.x - 110, SF_FD.y + 60], 0.2]]), ang: Math.PI - 0.45, shape: 'flat' };
  if (tc < sfK.back) return { p: [fo[0], Math.max(fo[1], 210)], ang: Math.PI - 0.45, shape: 'flat' };
  if (tc < sfK.slide) return { p: sfPath(tc, [[0, [SF_FD.x - 110, 210]], [sfK.back, sfAlwOn(SF_CQ.c0), 0.34]]), ang: Math.PI - 0.05, shape: 'flat' };
  if (tc < sfK.rel) return { p: on, ang: Math.PI - 0.05, shape: 'flat' };
  return { p: sfPath(tc, [[0, sfAlwOn(sfChqAt(sfK.rel))], [sfK.rel, [-120, 700], 0.36]]), ang: Math.PI - 0.05, shape: 'flat' }; }
// aul's hand (RIGHT, charcoal sleeve): comes in from the right edge and lands flat on the cheque's top-right corner on "authors"; stays
const sfAulOn = q => [q[0] + 222, q[1] - 52];
const sfAulHand = tc => tc < sfK.catch ? sfPath(tc, [[0, [2150, 520]], [sfK.catch - 0.3, sfAulOn(SF_CQ.c1), 0.3]]) : sfAulOn(sfChqAt(tc));
function sfTable(c, t, amount) { const tc = twos(t); deskTop(c, PT.woodDk, 3800);
  mshape(c, q => q.rect(1420, 740, 300, 250), '#FFFDF4', { seed: 3830, dx: 2, dy: 1, lw: 2.6 }); hair(c, q => { for (let i = 0; i < 6; i++) { q.moveTo(1450, 790 + i * 28); q.lineTo(1690 - (i % 3) * 30, 790 + i * 28); } }, 3831, { lw: 1.8 });   // aul's legal pad
  mshape(c, q => q.arc(330, 330, 56, 0, 7), '#E6F4F6', { seed: 3832, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(330, 330, 40, 0, 7), '#CFE7EE', { seed: 3833, dx: 1, dy: 1, lw: 1.8 });   // alw's water glass
  sfFolder(c, t, tc); sfChq(c, tc, amount);
  const a = sfAlwHand(tc); if (a.p[0] > -60) sfTopArm(c, 'alw', a.p[0], a.p[1], a.ang, a.shape, 3840, -1);
  const u = sfAulHand(tc); if (u[0] < 1980) sfTopArm(c, 'aul', u[0], u[1], -0.25, 'flat', 3850, 1); }

// ---------- per_book: one grey (pirated) copy standing on the table, a price tag on its string ----------
// a book seen from the front, standing: (x, y) = bottom-left; the grey of p4.js's greyMountain copies (with its COPY smudge), blank title lines
function sfCover(c, x, y, w, h, sd) { const col = BOOK_GREY[1];
  mshape(c, q => { q.moveTo(x + w, y - h + 8); q.lineTo(x + w + 22, y - h + 20); q.lineTo(x + w + 22, y - 6); q.lineTo(x + w, y); q.closePath(); }, '#F4EFE2', { seed: sd, dx: 1, dy: 1, lw: 2.6 });   // the page block
  mshape(c, q => q.rect(x, y - h, w, h), col, { seed: sd + 1, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.rect(x, y - h, 34, h), '#9A9AA1', { seed: sd + 2, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(x + 70, y - h + 90); for (let i = 1; i <= 12; i++) q.lineTo(x + 70 + i * (w - 120) / 12, y - h + 90 + (i % 2 ? -10 : 8)); }, null, { seed: sd + 3, lw: 4, ink: '#6E6E75' });
  mshape(c, q => { q.moveTo(x + 90, y - h + 140); q.lineTo(x + w - 70, y - h + 140); }, null, { seed: sd + 4, lw: 2.4, ink: '#6E6E75' });
  c.save(); c.globalAlpha = 0.25; c.fillStyle = '#5E5E66'; c.fillRect(x + 60, y - h * 0.42, w * 0.5, h * 0.1); c.restore(); }
// a hanging price tag (p4.js priceTag's shape) whose words are drawn by txt(c, s) in its own frame; string top (x, y), rot about the knot
function sfTag(c, x, y, s, rot, sd, txt, clip) { const hx = x, hy = y + 30 * s;
  mshape(c, p => { p.moveTo(x, y); p.lineTo(hx, hy); }, null, { seed: sd, lw: 2.4 });
  c.save(); c.translate(hx, hy); if (rot) c.rotate(rot); if (clip) { c.beginPath(); clip(c); c.clip(); }
  mshape(c, p => { p.moveTo(-50 * s, 26 * s); p.lineTo(-26 * s, 2 * s); p.lineTo(26 * s, 2 * s); p.lineTo(50 * s, 26 * s); p.lineTo(50 * s, 120 * s); p.lineTo(-50 * s, 120 * s); p.closePath(); }, '#FFF6D8', { seed: sd + 1, dx: 2, dy: 1, lw: 2.8 });
  mshape(c, p => p.arc(0, 14 * s, 5 * s, 0, 7), null, { seed: sd + 2, lw: 2 }); if (txt) txt(c, s); c.restore(); }
const SF_BK = { x: 720, y: 760, w: 290, h: 380 }, SF_PT = [1110, 250];
function sfBookView(c, t) { const tc = twos(t); c.fillStyle = '#F2DDB8'; c.fillRect(0, 0, W, H);
  hair(c, q => { for (let x = 120; x < W; x += 240) { q.moveTo(x, 0); q.lineTo(x, 700); } }, 3860, { lw: 2.4, ink: hexMix('#F2DDB8', PB.ink, 0.18) });   // the courtroom's wall panels
  mshape(c, q => q.rect(-20, 700, W + 40, 420), PT.woodDk, { seed: 3861, dx: 6 }); hair(c, q => { for (let i = 0; i < 4; i++) { q.moveTo(0, 760 + i * 80); q.bezierCurveTo(600, 740 + i * 80, 1300, 790 + i * 80, W, 760 + i * 80); } }, 3862, { lw: 2.2, ink: hexMix(PT.woodDk, PB.ink, 0.25) });
  const dh = tc - sfK.hop, hop = dh > 0 && dh < 0.3 ? -26 * Math.sin(dh / 0.3 * Math.PI) : 0, sq = dh > 0.28 && dh < 0.4 ? 0.97 : 1;
  shadowE(c, SF_BK.x + SF_BK.w / 2 + 10, SF_BK.y + 4, SF_BK.w * 0.62 * (1 + hop / 200), 14, 0.14);
  c.save(); c.translate(SF_BK.x, SF_BK.y + hop); c.scale(1, sq); sfCover(c, 0, 0, SF_BK.w, SF_BK.h, 3870); c.restore();
  // the tag: drops in from above on its string, swings, jiggles when the book hops
  const d = tc - sfK.drop, yo = d < 0 ? -520 : -520 * (1 - snapOut(clamp(d / 0.28))), rot = (d > 0 ? 0.16 * Math.sin(d * 8) * Math.exp(-2.2 * d) : 0) + (dh > 0 ? 0.06 * Math.sin(dh * 14) * Math.exp(-4 * dh) : 0);
  sfTag(c, SF_PT[0], SF_PT[1] + yo, 1.8, rot, 3880, (q, s) => approxWrite(q, t, sfK.tag, '$3,000', 0, 82 * s, 21 * s, PB.coral, { seed: 3885 })); }

// ---------- book_rows: rows of grey copies to the horizon; the authors' lawyer walks in with the filing ----------
const SF_HZ = 330, SF_ROWS = 9, sfRowS = j => 1 / (1 + j * 0.62), sfRowY = j => SF_HZ + (990 - SF_HZ) * sfRowS(j);
const sfRowT = j => sfK.rows + j * 0.09;   // the front row first, then each row behind it a beat later: the wave races to the horizon
function sfRow(c, t, j) { const s = sfRowS(j), y = sfRowY(j), p = E(since(t, sfRowT(j), 0.16)); if (p <= 0) return; const bh = 170 * s * p, sd = 3900 + j * 50;
  if (s > 0.3) { const R = rng(sd); for (let x = -40 + (j % 2) * 30 * s; x < W + 40; ) { const bw = (54 + R() * 22) * s; book(c, x, y, bw, bh * (0.86 + R() * 0.14), BOOK_GREY[Math.floor(R() * 4)], { grey: true, seed: sd + Math.floor(x) % 40, lw: 2 + s }); x += bw + 3 * s; } }
  else { mshape(c, q => q.rect(-20, y - bh, W + 40, bh), BOOK_GREY[j % 4], { seed: sd, dx: 2, dy: 1, lw: 1.6 }); hair(c, q => { for (let x = -10; x < W; x += 44 * s + 6) { q.moveTo(x, y - bh + 2); q.lineTo(x, y - 2); } }, sd + 1, { lw: 1.4, ink: '#7E7E86' }); } }
const SF_AY = 1030, SF_AH = 500, SF_AX1 = 1480;
const sfAulW = tc => walkAt(tc, { x0: 2160, x1: SF_AX1, t0: sfK.walk0, t1: sfK.walk1, H: SF_AH, stride: 0.42 * SF_AH });
function sfAulO(tc) { const w = sfAulW(tc), b = { x: w.x, y: SF_AY, H: SF_AH, f: -1, look: tc < sfK.walk1 ? 0.5 : 0, expr: tc < sfK.raise ? 'deadpan' : 'smirk', ...(w.moving ? { walk: w.ph } : {}), hop: w.bob, rot: w.rot };
  const up = E(since(tc, sfK.raise, 0.22)), hand = [lerp(w.x - 92, w.x - 150, up), lerp(SF_AY - 0.5 * SF_AH, SF_AY - 0.98 * SF_AH, up)];
  reachPose('sf_aul', b, 'r', hand, 'fist', 'hang'); return { ...b, pose: 'sf_aul', pose2: 'sf_aul', pb: 1 }; }
// the filing in his fist (a sheet, its top edge in the fist)
function sfFilingSmall(c, hx, hy, rot) { c.save(); c.translate(hx, hy); c.rotate(rot); mshape(c, q => q.rect(-46, -6, 92, 120), '#FFFFFF', { seed: 3960, dx: 2, dy: 1, lw: 2.6 });
  hair(c, q => { for (let i = 0; i < 5; i++) { q.moveTo(-34, 20 + i * 18); q.lineTo(30 - (i % 2) * 16, 20 + i * 18); } }, 3961, { lw: 1.8 }); c.restore(); }
function sfRowsView(c, t) { const tc = twos(t); c.fillStyle = '#E4F1F6'; c.fillRect(0, 0, W, SF_HZ); c.fillStyle = '#EFE6D2'; c.fillRect(0, SF_HZ, W, H - SF_HZ);
  mshape(c, q => { q.moveTo(-20, SF_HZ); q.lineTo(W + 20, SF_HZ); }, null, { seed: 3950, lw: 2.6 });
  for (let j = SF_ROWS - 1; j >= 0; j--) sfRow(c, t, j);
  approxCue(c, t, sfK.cue, '500,000 BOOKS', 620, 200, { size: 88, seed: 3955 });
  if (tc >= sfK.law - 0.05) { const o = sfAulO(tc); arrowTag(c, t, sfK.law, [1066, 268], [o.x - 40, SF_AY - 0.9 * SF_AH], "AUTHORS' LAWYERS", { size: 38, seed: 3956 }); }
  if (!castOn('aul') || tc < sfK.walk0) return; const o = sfAulO(tc); castFig(c, 'aul', o, SEED.aul, tc);
  const hd = handOf('aul', o, 'r'); sfFilingSmall(c, hd[0], hd[1] - 4, -0.06 + 0.03 * Math.sin(tc * 5)); }

// ---------- motion_card: the filing on the table; the key words highlight as they are heard ----------
const SF_FL = { x: 940, y: 650, w: 1040, h: 620, rot: -0.025 }, SF_Q1 = 'LARGEST PUBLICLY REPORTED', SF_Q2 = 'COPYRIGHT RECOVERY', SF_QS = 62, SF_QX = -450;
const sfFP = (lx, ly) => [SF_FL.x + lx * Math.cos(SF_FL.rot) - ly * Math.sin(SF_FL.rot), SF_FL.y + lx * Math.sin(SF_FL.rot) + ly * Math.cos(SF_FL.rot)];
// each highlighted word's box on the filing (local coords): [x0, x1, baseline y]
function sfWords(c) { const sp = textW(c, ' ', SF_QS), out = []; let x = SF_QX;
  SF_Q1.split(' ').forEach(w => { const ww = textW(c, w, SF_QS); out.push([x, x + ww, -30]); x += ww + sp; }); x = SF_QX;
  SF_Q2.split(' ').forEach(w => { const ww = textW(c, w, SF_QS); out.push([x, x + ww, 60]); x += ww + sp; }); return out; }
function sfFiling(c, t) { const { w, h } = SF_FL, x0 = -w / 2, y0 = -h / 2, B = sfWords(c); c.save(); c.translate(SF_FL.x, SF_FL.y); c.rotate(SF_FL.rot);
  mshape(c, q => q.rect(x0 + 14, y0 + 12, w, h), '#ECE6D6', { seed: 3970, dx: 2, dy: 1, lw: 2.4 }); mshape(c, q => q.rect(x0, y0, w, h), '#FFFFFF', { seed: 3971, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => { q.moveTo(x0 + 60, y0 + 74); for (let i = 1; i <= 16; i++) q.lineTo(x0 + 60 + i * 26, y0 + 74 + (i % 2 ? -10 : 9)); }, null, { seed: 3972, lw: 4 });   // a scribbled heading (no court, no seal)
  mshape(c, q => { q.moveTo(x0 + 60, y0 + 104); q.lineTo(x0 + w - 60, y0 + 104); }, null, { seed: 3973, lw: 2.4 });
  hair(c, q => { [-165, -130, -95].forEach((ly, i) => { q.moveTo(x0 + 60, ly); q.lineTo(x0 + w - 60 - (i % 3) * 70, ly); });
    q.moveTo(B[4][1] + 30, 40); q.lineTo(x0 + w - 60, 40); [130, 170, 210].forEach((ly, i) => { q.moveTo(x0 + 60, ly); q.lineTo(x0 + w - 60 - (i % 2) * 120, ly); }); }, 3974, { lw: 2.6 });
  B.forEach(([a, b, by], i) => { const p = E(since(t, sfK.hl[i], 0.18)); if (p <= 0) return; c.save(); c.globalAlpha = 0.8; c.fillStyle = PB.marigold; c.beginPath();
    const xa = a - 12, xb = lerp(xa, b + 12, p); wobble(c, [[xa + 4, by - SF_QS * 0.78], [xb - 6, by - SF_QS * 0.84], [xb, by + 14], [xa, by + 18], [xa + 4, by - SF_QS * 0.78]], 3975 + i, 2); c.fill(); c.restore(); });
  mtext(c, SF_Q1, SF_QX, -30, SF_QS, null, { seed: 3980, align: 'left' }); mtext(c, SF_Q2, SF_QX, 60, SF_QS, null, { seed: 3981, align: 'left' });
  c.restore(); }
// aul's hand: holding the filing's bottom-right corner (as he held it up in book_rows), two taps under the phrase on "history", back
const SF_HOLD = () => sfFP(470, 236), SF_TAPAT = () => { const B = sfWords(X); return sfFP(B[4][1] - 20, 108); };
function sfCardHand(tc) { const hold = SF_HOLD(), tap = SF_TAPAT(), up = [tap[0] + 22, tap[1] + 26];
  if (tc < sfK.tap - 0.32) return { p: hold, shape: 'grip' };
  if (tc < sfK.lift) { const p = sfPath(tc, [[0, hold], [sfK.tap - 0.32, up, 0.26], [sfK.tap - 0.04, tap, 0.04], [sfK.tap + 0.08, up, 0.08], [sfK.tap2 - 0.04, tap, 0.04], [sfK.tap2 + 0.08, up, 0.1]]); return { p, shape: 'point' }; }
  return { p: sfPath(tc, [[0, up], [sfK.lift, hold, 0.3]]), shape: tc < sfK.lift + 0.26 ? 'point' : 'grip' }; }
function sfCardView(c, t) { const tc = twos(t); deskTop(c, PT.woodDk, 3990); sfFiling(c, t); const h = sfCardHand(tc); sfTopArm(c, 'aul', h.p[0], h.p[1], 0.62, h.shape, 3995, 1); }

// ---------- sliver: the giant $183B price tag on its string; a sliver snaps off its edge ----------
const SF_ST = [800, 20], SF_SS = 3.4, SF_FLOOR = 800, SF_CR = [[44, 26], [42, 44], [46, 62], [43, 82], [46, 100], [44, 120]];   // the crack (tag units); the cut runs straight up from its top (2 Dec: a slanted close clipped the tag's top edge, knot and string tie)
const sfCrack = (q, s, side) => { q.moveTo(SF_CR[0][0] * s, -10 * s); SF_CR.forEach(([x, y]) => q.lineTo(x * s, y * s)); q.lineTo(side * 80 * s, 130 * s); q.lineTo(side * 80 * s, -10 * s); q.closePath(); };
const sfSwing = tc => { const d = tc - sfK.brk; return d > 0 ? 0.075 * Math.sin(d * 5.2) * Math.exp(-1.1 * d) : 0; };
// where the sliver is: on the tag, then tilting out (the snap), falling and turning flat, a small bounce on the floor -> [x, y, rot] of its centre
function sfSliverAt(tc) { const s = SF_SS, hx = SF_ST[0], hy = SF_ST[1] + 30 * s, lc = [47 * s, 73 * s], c0 = [hx + lc[0], hy + lc[1]], d = tc - sfK.brk;
  if (d < 0) return [...c0, 0]; if (d < 0.08) return [c0[0] + 30 * d, c0[1], 0.6 * d];
  const u = clamp((d - 0.08) / (sfK.land - sfK.brk - 0.08)), x = lerp(c0[0] + 2.4, c0[0] + 150, u), y = lerp(c0[1], SF_FLOOR - 11, u * u), rot = lerp(0.05, Math.PI / 2, E(u));
  const b = tc - sfK.land; return [x, y - (b > 0 && b < 0.18 ? 14 * Math.sin(b / 0.18 * Math.PI) : 0), rot]; }
function sfSliverView(c, t) { const tc = twos(t), s = SF_SS, broke = tc >= sfK.brk; paperB(c, 3700); spiral(c);
  mshape(c, q => q.rect(-20, SF_FLOOR, W + 40, H - SF_FLOOR + 20), '#E9E2D2', { seed: 3701, dx: 4, dy: 1 });
  // the main tag (swinging after the snap), its $183B, the underline on "new price"
  const txt = (q, ss) => { mtext(q, '$183B', -3 * ss, 84 * ss, 30 * ss, PB.coral, { seed: 3712 }); drawOn(q, t, sfK.ul2, densify([[-34 * ss, 96 * ss], [-4 * ss, 98 * ss], [30 * ss, 95 * ss]], 10), { dur: 0.22, col: PB.coral, lw: 9 });
    if (broke) mshape(q, p => { p.moveTo(SF_CR[0][0] * ss, 20 * ss); SF_CR.forEach(([x, y]) => p.lineTo(x * ss, y * ss)); }, null, { seed: 3713, lw: 3 }); };
  sfTag(c, SF_ST[0], SF_ST[1], s, sfSwing(tc), 3710, txt, broke ? q => sfCrack(q, s, -1) : null);
  if (!broke) return;
  // the sliver: the tag's own edge strip (drawn as the tag clipped right of the crack), carried by its centre
  const [x, y, r] = sfSliverAt(tc), lc = [47 * s, 73 * s]; c.save(); const gk = 1 + 0.8 * E(clamp((tc - sfK.brk) / 0.35)); c.translate(x, y); c.rotate(r); c.scale(gk, gk); c.translate(-lc[0], -lc[1]); c.beginPath(); sfCrack(c, s, 1); c.clip();
  mshape(c, p => { p.moveTo(-50 * s, 26 * s); p.lineTo(-26 * s, 2 * s); p.lineTo(26 * s, 2 * s); p.lineTo(50 * s, 26 * s); p.lineTo(50 * s, 120 * s); p.lineTo(-50 * s, 120 * s); p.closePath(); }, '#FFF6D8', { seed: 3711, dx: 2, dy: 1, lw: 2.8 });
  mshape(c, p => { p.moveTo(SF_CR[0][0] * s, 20 * s); SF_CR.forEach(([px, py]) => p.lineTo(px * s, py * s)); }, null, { seed: 3714, lw: 3 }); c.restore();
  if (tc >= sfK.land) shadowE(c, x, SF_FLOOR + 4, 190, 8, 0.12);
  arrowTag(c, t, sfK.pct, [1340, 700], [x + 40, SF_FLOOR - 30], '<1%', { size: 52, seed: 3720 }); }

// ---------- the counter: the big beat in the pause after "billion." (the ledger writes $183,000,000,000 itself, p4.js T183) ----------
// a coral circle round the new value + a sparkle (Part 3's value_18 design), kept until the column lifts for $350B (block J)
function sfStar(c, x, y, r, sd, col = PB.marigold) { mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, col, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); }
function sfSpark(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) sfStar(c, x, y, r * s, 3740 + i); }); }
// centred on p4.js LEDX_18 like Part 3's circle (every mark stays 24 px off the right edge: 1676 + 200 + 8 + 3.5 = 1887.5 <= 1896)
LEDGER_FX.push((c, t) => { const f = 1 - clamp((t - T350) / 0.25); if (f <= 0) return; c.save(); c.globalAlpha = f; circleOn(c, t, sfK.hit, LEDX_18, 146, 200, 44, { seed: 3745, lw: 7 }); c.restore();
  sfSpark(c, t, sfK.hit + 0.08, [[LEDX_18 - 208, 106, 22], [LEDX_18 + 186, 100, 14], [LEDX_18, 214, 18]]); });

// ---------- views ----------
Object.assign(VIEWS, {
  // the whole floor, hand-held (Part 3's desk_wide framing); SEPTEMBER 2025 on the page margin top left (Part 3's DECEMBER 2023 spot)
  board_f: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.4 }), draw: (c, t) => { sfRoom(c, t); swipeLabel(c, t, sfK.sep, 190, 118, 'SEPTEMBER 2025', { size: 52, seed: 3750 }); }, ppl: sfPPL },
  // the same wide continuing (its zoom picks up where board_f's ends: no jump at the cut), a jolt on the designed hit; the host pops up RIGHT
  value_183: { mv: { a: [1.015, 960, 540], b: [1.03, 960, 540], hand: 1.4, hits: [[sfK.hit + 0.05, 6]] }, draw: sfRoom, host: true, ppl: sfPPL },
  // the table from above, a slow drift toward aul's side as the cheque crosses
  settle_cheque: { mv: { a: [1.45, 900, 540], b: [1.5, 1000, 530] }, draw: (c, t) => sfTable(c, t, false) },
  // close on the cheque under his hand (a clear size change), drifting with the pull
  cheque_close: { mv: { a: [2.35, 1250, 580], b: [2.45, 1290, 584] }, draw: (c, t) => sfTable(c, t, true) },
  // one book, a slow push with a little rise
  per_book: { mv: { a: [1.55, 980, 520], b: [1.62, 990, 505] }, draw: sfBookView },
  // the rows, panning right to where he walks in
  book_rows: { mv: { a: [1.05, 900, 540], b: [1.1, 1010, 540] }, draw: sfRowsView, ppl: t => [P2(sfAulW(twos(t)).x, SF_AY, SF_AH, 'aul')] },
  // the filing: a pan along the words as they light up
  motion_card: { mv: { a: [1.42, 760, 560], b: [1.52, 1090, 556] }, draw: sfCardView },
  // the tag: a slow drift down after the falling sliver
  sliver: { mv: { a: [1.12, 990, 500], b: [1.18, 1000, 520] }, draw: sfSliverView } });
// the host over value_183: B pop-up RIGHT; he writes with his marker while the counter writes (writes-it: pen + eyes up, kit ledger.js
// counterReaction), then presents the board with an open hand on "billion" (excited), a grin on the hit, sinks out into the cut
Object.assign(HOSTS, {
  value_183: { kind: 'B', ...SF_HO, tIn: 0.04, tOut: sfK.hit + 0.2 - V0('value_183'), aim: [960, 305], look: T183, lookKind: 'writes-it',
    keys: [[0, 'grin', 'write'], [0.7, 'smirk', 'write'], [sfK.pres - V0('value_183'), 'excited', 'sf_pres'], [sfK.hit + 0.05 - V0('value_183'), 'grin', 'sf_pres']],
    lookAt: tc => tc < sfK.pres ? 0.55 : 0.75, keep: [[560, 196, 1360, 392, 'the board']] } });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the trading floor's crowd-talking at Part 3's -38 over board_f + value_183 (one bed across the hard cut); the courtroom table
// hushed (-45, Part 3's courtroom level) over settle_cheque + cheque_close; the paper inserts (per_book .. sliver) none.
BEDS.push(['crowd-talking', V0('board_f'), V1('value_183'), bedGain('crowd-talking', -38)]);
BEDS.push(['crowd-talking', V0('settle_cheque'), V1('cheque_close'), bedGain('crowd-talking', -40)]);
// Big beat: the circle + sparkle round $183,000,000,000 at sfK.hit (140.05 s, the silence after "billion." as heard), anchor
// 'gold-coin-prize' with a dry low 'drum-impact-subtle' under it, the circle's marker squeak and a camera jolt; sparkle tail 'sparkle-magic'.
EVENT_BLOCKS.push((add, ev, S) => {
  // board_f: the typing, N glances up, SEPTEMBER 2025, the tiles rattle, F2 stops and turns, N's brows
  ev.push(...busyEvents('type', V0('board_f'), V1('board_f'), 31, { gain: -32 }), ...busyEvents('type', V0('board_f'), sfK.f2up, 32, { gain: -34 }));
  add(sfK.glance, 'sweep-small', -30); add(sfK.sep, S.badge, -14); add(sfK.rattle, 'rattle-shaker', -24); add(sfK.f2up, 'quick-swoosh-accent', -28); add(sfK.rattle + 0.12, 'sweep-small', -32);
  // value_183: the host pops up, the board flips (the clatter + two clacks), the TV line leaps, the traders' brows, N's whoa, the
  // host's present, THE HIT, F2's cheer, N's nod, the host sinks
  add(V0('value_183') + 0.04, 'whoosh-air', -12); add(sfK.fl, 'slot-machine-wheel', -20); add(sfK.fl + 0.2, 'key-single', -22); add(sfK.fl + 0.45, 'key-single', -24);
  add(sfK.fl + 0.1, 'sweep-small', -28); add(sfK.fl + 0.12, 'quick-swoosh-accent', -30); add(sfK.fl + 0.38, 'sweep-small', -30); ev.push(...reactEvents(sfNR.slice(1, 2)));
  add(sfK.pres, 'quick-swoosh-accent', -24);
  add(sfK.hit, S.write, -14); add(sfK.hit + 0.05, 'gold-coin-prize', -10); add(sfK.hit + 0.05, 'drum-impact-subtle', -14); add(sfK.hit + 0.3, 'sparkle-magic', -24);
  add(sfK.hit + 0.16, 'sweep-small', -28); add(sfK.hit + 0.2, 'whoosh-air', -20);
  // settle_cheque: the cheque slid in, the cross on TRIAL, his hand to the folder, the push off the table, back, the slide on "settles",
  // the let-go, the charcoal hand lands on it
  add(sfK.cin, S.slide, -16); add(sfK.xT, S.write, -18); add(sfK.toF, 'sweep-small', -30); add(sfK.push, S.slide, -18); add(sfK.back, 'sweep-small', -30);
  add(sfK.slide, S.slide, -14); add(sfK.rel, 'sweep-small', -30); add(sfK.catch, PROP_SND.paper, -18);
  // cheque_close: the sum writes itself, the underline, the pull
  add(sfK.amt, S.write, -10); add(sfK.ul, S.write, -20); add(sfK.pull, S.slide, -20);
  // per_book: the tag drops in, ~$3,000, the hop and its landing
  add(sfK.drop, 'quick-swoosh-accent', -26); add(sfK.drop + 0.22, PROP_SND.paper, -22); add(sfK.tag, S.write, -14); add(sfK.hop, 'quick-swoosh-accent', -30); add(sfK.hop + 0.3, 'drum-impact-subtle', -26);
  // book_rows: the rows race back (a paper rush + a pop per near row), the cue, his steps, AUTHORS' LAWYERS, the filing up
  add(sfK.rows, 'papers-moving', -18); [0, 1, 2, 3].forEach(j => add(sfRowT(j), S.badge, -22 - 2 * j)); add(sfRowT(SF_ROWS - 1), 'sparkle-whoosh', -28);
  ev.push(...cueEvents([{ t: sfK.cue }])); ev.push(...stepEvents(sfK.walk0, sfK.walk1, 2160 - SF_AX1, { stride: 0.42 * SF_AH, gain: -24 }));
  add(sfK.law, S.write, -20); add(sfK.law + 0.12, S.badge, -14); add(sfK.raise, PROP_SND.paper, -20); add(sfK.raise + 0.02, 'quick-swoosh-accent', -28);
  // motion_card: one marker squeak per highlighted word, his hand to the phrase, the two taps, the lift
  sfK.hl.forEach(t0 => add(t0, S.write, -20)); add(sfK.tap - 0.32, 'sweep-small', -30); add(sfK.tap, 'paper-flick', -24); add(sfK.tap2, 'paper-flick', -26); add(sfK.lift, 'sweep-small', -30);
  // sliver: the snap, the fall, the landing, <1%, the tag's swing, the underline
  add(sfK.brk, 'lock-tap', -16); add(sfK.brk + 0.02, 'paper-flick', -20); add(sfK.brk + 0.1, 'whoosh-air', -26); add(sfK.land, PROP_SND.paper, -18); add(sfK.land + 0.01, 'drum-impact-subtle', -28);
  add(sfK.pct, S.write, -20); add(sfK.pct + 0.12, S.badge, -14); add(sfK.brk + 0.9, 'creak-door-wind', -34); add(sfK.ul2, S.write, -20);
});

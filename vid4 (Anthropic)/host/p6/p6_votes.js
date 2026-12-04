// Part 6 block F: VOTES (slide:ballot .. other_seats), script shot a6_votes ({aim: intrigue}, {joke: understatement}). Edit ONLY this file for these
// views; every top-level name starts with vo / VO. Part 3's boardroom (p3_trust.js): the kit's `boardroom` with its own chairs off (`chairs: 0`) and
// the same seven chairs drawn here at the same spots (trChair copied as voChair), Part 3's four trust keys still hanging on chairs 0, 1, 3, 4 (trKey
// copied as voKey, numbered 1-4), the pendant lamp (on). New in 2026: a big vote gauge on the left wall over the framed print (needle at 0 until
// `half`), a ballot box on the table in front of chair 2, the founders' gold box (FOUNDER LLC) in front of chair 5, gold FOUNDERS plates on chairs 2, 5, 6.
//   ballot       medium (hand-held): the ballot box drops onto the table on "filing"; the two buyers waiting on the left look up; "?" on "question";
//                chair 5 creaks round on "who"; IN CHARGE? on "charge"
//   buyers       wide (slow pan), host A corner RIGHT (thinking present on "Buyers", points at the box on "not"): the buyers toss their small grey
//                shares into the slot (one on "shares", one on "not"), a third flies in from off-frame left (the queue goes on) over voB2, who ducks
//                (the gag); SHARES ✓ / CONTROL ✗; voB1 peers in and shrugs "hm" in the gap after "control."; the box barely fills
//   small_stack  insert (shake on the hit): the founders' small stack (FOUNDERS), SMALL PART on "small", the huge pile thuds down on "part"
//   gold_share   close (hand-held): the gold box slides in, FOUNDERS on "own"; its lid pops on "special", one gold share rises and flies into the
//                slot after "share."; the box fills gold to half
//   half         medium on the wall gauge, host B pop-up RIGHT (shocked whoa on "fifty", points on "voting"): the needle swings to just under half
//                on "fifty" while 50.1% writes; BIG BEAT ~0.45 s after "power.": the needle slams past the half line, the gold side flashes
//   trust_keys   close (pan) on the chairs: the four trust keys; LONG-TERM BENEFIT TRUST on "trust"; the keys swing on "2023" and again in the gap
//   board_tally  insert: BOARD SEATS card, four ticks on "elects most of the board", MOST PICKED BY THE TRUST, the gold box pops on "votes",
//                gold loops round the other three seats on "decide who fills"
//   other_seats  wide (level rise): gold FOUNDERS plates pop onto chairs 2, 5, 6 on "other seats"; the head chair creaks round; the gold glints

// ---------- the voice: every time below comes from these words ----------
const voA = 'a6_votes';
const voFiling = wd('filing', V0('ballot') - 0.3), voQuestion = wd('question', voFiling[1]), voWho = wd('who', voQuestion[1]), voCharge = wd('charge', voWho[1]);
const voShares = wd('shares', T(voA, 'Buyers get shares')), voNot = wd('not', voShares[1]), voControl = wd('control', voNot[1]), voTrick = wd('trick', voControl[1]);
const voSmall = wd('small', T(voA, 'only a small part')), voPart = wd('part', voSmall[1]), voAnth = wd('Anthropic', voPart[1]);
const voCompany = wd('company', T(voA, 'a company of their own')), voOwn = wd('own', voCompany[1]), voSpecial = wd('special', voOwn[1]), voShare = wd('share', voSpecial[1]);
const voFifty = wd('fifty', T(voA, 'fifty point one')), voVoting = wd('voting', voFifty[1]), voPower = wd('power', voVoting[1]);
const voTrust = wd('trust', T(voA, 'the trust from 2023')), vo2023 = wd('2023', voTrust[1]);
const voElects = wd('elects', T(voA, 'elects most of the board')), voMost = wd('most', voElects[1]), voBoardW = wd('board', voMost[1]);
const voVotes = wd('votes', voBoardW[2]), voDecide = wd('decide', voVotes[1]), voWhoF = wd('who', voDecide[1]), voFills = wd('fills', voWhoF[1]);
const voOther = wd('other', T(voA, 'other seats')), voSeats = wd('seats', voOther[1]), voCertain = wd('certain', voSeats[1]), voMatters = wd('matters', voCertain[1]);

// ballot: the box lands just after "filing" begins; "?" after "question"; chair 5 creaks round on "who"
const VOB = { land: voFiling[1] + 0.05, q: voQuestion[1] + 0.1, sw: voWho[1] + 0.03 };
VOB.drop0 = VOB.land - 0.24;
// buyers: release times (voB1 on "shares" so it drops in during the word; voB2 lands on "control"; a third from off-frame left in the gap after "trick.")
const VO_REL = { voB1: voShares[1] - 0.35, voB2: voNot[1] - 0.25, off: voTrick[2] - 0.45 };
VO_REL.voB3 = VO_REL.voB1 + 0.45; VO_REL.off2 = VO_REL.off + 0.3; VO_REL.off3 = VO_REL.off + 0.6;           // the queue goes on off-frame left: two more shares fly in behind the third
const VO_DUR = { voB1: 0.5, voB2: 0.55, voB3: 0.5, off: 0.6, off2: 0.55, off3: 0.55 };
const VO_ALL = ['voB1', 'voB3', 'voB2', 'off', 'off2', 'off3'];                    // in the order the shares land
const VO_LAND = Object.fromEntries(Object.keys(VO_REL).map(k => [k, VO_REL[k] + VO_DUR[k]]));
const VO_HM = voControl[2] + 0.12;                                 // voB1's shrug "hm" in the gap after "control." (before "Here's")
// small_stack: the tag just after the cut, the pile lands on "part", its top sheet slides off in the gap after "Anthropic."
const VS = { tag: V0('small_stack') + 0.12, land: voPart[1] + 0.05, slide: voAnth[2] + 0.08 };
// gold_share: the gold box slides in, FOUNDERS on "own", the lid on "special", the gold share flies after "share.", lands, the gold fills to half
const VG2 = { slide: V0('gold_share') + 0.05, tag: voOwn[1], lid: voSpecial[1] + 0.02, rise: voSpecial[1] + 0.12, fly: voShare[2] + 0.03 };
VG2.land = VG2.fly + 0.45; VG2.full = VG2.land + 0.5; VG2.shut = VG2.full + 0.3;
// half: the needle swings on "fifty"; THE SLAM ~0.45 s after "power." (no word in the 0.45 s before it: "And" starts after)
const VG = { cx: 790, cy: 470, r: 170, box: [570, 268, 1010, 502], rd: [760, 246], swing: voFifty[1], slam: voPower[2] + 0.45 };
// trust_keys: the tag on "trust", the keys swing on "2023" and again in the gap after it
const VK = { tag: voTrust[1], s1: vo2023[1] + 0.05, s2: vo2023[2] + 0.2 };
// board_tally: ticks across "elects most of the board", the line after "board.", the gold box on "votes", the loops on "decide who fills"
const VT = { title: V0('board_tally') + 0.04, k: [voElects[1] + 0.05, voElects[1] + 0.36, voMost[1] + 0.05, voBoardW[1] + 0.02], line: voBoardW[2] + 0.06,
  chest: voVotes[1] + 0.02, c: [voDecide[1] + 0.02, voWhoF[1], voFills[1] + 0.02] };
// other_seats: plates on chairs 2, 5, 6 across "other seats,"; the head chair creaks round on "certain"; the gold glints on "matters"
const VO6 = { p: [voOther[1] + 0.04, voSeats[1] + 0.04, voSeats[2] + 0.06], sw: voCertain[1] + 0.1, sp: voMatters[1] + 0.1 };
const VO6_CH = [2, 5, 6];

// ---------- the room ----------
const voCX = i => 520 + i * 880 / 6, VO_CY = 880, VO_TOP = 590;    // Part 3's chair spots (trCX), floor y, back top
const VO_KEYS = [0, 1, 3, 4];                                       // Part 3's trust keys (trK: chairs 0, 1, 3, 4, numbered 1-4)
const VB = { x: 813, y: 714, s: 0.92 };                             // the ballot box on the table top, in front of chair 2 (no key)
const VB_SLOT = [VB.x, VB.y - 160 * VB.s];
const VC = { x0: 1500, x: 1250, y: 714, s: 0.85 };                  // the founders' gold box: slides in to the front of chair 5 (no key)
const VO_GREY = '#C9CED6', VO_GOLD = '#F7B32B';

// a chair (the kit's PROPS.chair), its seat and back swivelled by angle a (p3_trust.js trChair)
function voChair(c, x, y, a, o = {}) { const sd = o.seed || 1210, col = o.col || PT.slate, k = Math.cos(a), w = Math.max(0.14, Math.abs(k)), cc = k < 0 ? hexMix(col, PB.ink, 0.25) : col;
  at(c, x, y, o.s || 1, q => {
    mshape(q, p => { p.moveTo(0, -60); p.lineTo(-62, -8); p.moveTo(0, -60); p.lineTo(62, -8); p.moveTo(0, -60); p.lineTo(0, -6); }, null, { seed: sd, lw: 5 });
    for (const wx of [-62, 0, 62]) mshape(q, p => p.arc(wx, -8, 8, 0, 7), PB.ink, { seed: sd + wx, dx: 0, dy: 0, lw: 2 });
    mshape(q, p => p.rect(-7, -120, 14, 62), PT.steelDk, { seed: sd + 2, lw: 2.6 });
    q.save(); q.scale(w, 1); mshape(q, p => rrect(p, -70, -146, 140, 28, 12), cc, { seed: sd + 3 }); mshape(q, p => rrect(p, -58, -290, 116, 140, 22), cc, { seed: sd + 4 }); q.restore(); }); }
// a chair that creaks round on its own and settles (0 before and after)
const voSwing = (t, t0) => { const d = t - t0; return d <= 0 || d > 1.5 ? 0 : 0.95 * Math.exp(-2.6 * d) * Math.sin(d * 7); };
// a key on a ring with a round tag (p3_trust.js trKey): ring at (x, y), swung by rot; n = its number (written long ago)
function voKey(c, x, y, rot, n) { c.save(); c.translate(x, y); c.rotate(rot);
  mshape(c, q => q.arc(0, 0, 9, 0, 7), null, { seed: 3430, lw: 3.4 });
  mshape(c, q => { q.moveTo(4, 7); q.lineTo(20, 24); }, null, { seed: 3431, lw: 2.4 });
  mshape(c, q => q.arc(24, 44, 22, 0, 7), '#FFFFFF', { seed: 3432, dx: 1, dy: 1, lw: 2.6 });
  mtext(c, String(n), 24, 56, 34, PB.coral, { seed: 3433 + n });
  mshape(c, q => { q.arc(-6, 26, 14, 0, 7); q.moveTo(-1, 26); q.arc(-6, 26, 5, 0, 7, true); }, PB.marigold, { seed: 3437, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => { q.rect(-10, 39, 8, 50); q.moveTo(-2, 70); q.lineTo(6, 70); q.lineTo(6, 76); q.lineTo(-2, 76); q.moveTo(-2, 80); q.lineTo(8, 80); q.lineTo(8, 86); q.lineTo(-2, 86); }, PB.marigold, { seed: 3438, dx: 1, dy: 1, lw: 2.4 });
  c.restore(); }
const voKeyRot = (t, j) => { let r = 0; for (const s of [VK.s1, VK.s2]) { const d = t - s - j * 0.07; if (d > 0 && d < 2) r += (s === VK.s1 ? 0.34 : 0.22) * Math.exp(-4 * d) * Math.sin(10 * d); } return r; };
// the pendant lamp over the table (p3_trust.js trLamp), on
function voLamp(c) { const x = 960, y = 212;
  c.save(); c.globalAlpha = 0.3; c.fillStyle = '#FFE9A0'; c.beginPath(); c.arc(x, y + 52, 110, 0, 7); c.fill(); c.restore();
  mshape(c, q => { q.moveTo(x, ROOM.top); q.lineTo(x, y); }, null, { seed: 3440, lw: 3 });
  mshape(c, q => q.arc(x, y + 50, 15, 0, 7), '#FFF3B0', { seed: 3441, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(x - 26, y); q.lineTo(x + 26, y); q.lineTo(x + 64, y + 46); q.lineTo(x - 64, y + 46); q.closePath(); }, PB.teal, { seed: 3442, dx: 2, dy: 1 }); }
// a gold FOUNDERS plate on a short stick, clipped onto a chair back's top (stands above the ballot box / gold box in front)
function voPlate(c, t, i, t0) { popIn(c, t, t0, voCX(i), 536, cc => {
  mshape(cc, p => { p.moveTo(0, 22); p.lineTo(0, 56); }, null, { seed: 6660 + i, lw: 4 });
  mshape(cc, p => rrect(p, -62, -24, 124, 48, 8), VO_GOLD, { seed: 6661 + i, dx: 2, dy: 1, lw: 2.6 });
  mtext(cc, 'FOUNDERS', 0, 8, 21, null, { seed: 6662 + i, passes: 1 }); }); }

// ---------- the ballot box: glass, a thin grey layer per share that drops in, the gold on top (to half) ----------
const voGrey = t => VO_ALL.reduce((s, k) => s + 0.04 * E(clamp((t - VO_LAND[k]) / 0.18)), 0);
const voGoldF = t => 0.26 * E(clamp((t - VG2.land) / 0.5));
function voBox(c, t) { if (t < VOB.drop0) return; const u = clamp((t - VOB.drop0) / 0.24), dy = -480 * (1 - u * u);
  const ks = kick(t - VOB.land) * (t > VG2.land ? kick(t - VG2.land) : 1);
  at(c, VB.x, VB.y + dy, VB.s, q => { q.scale(1 / Math.sqrt(ks), ks);
    q.save(); q.globalAlpha = 0.35; q.fillStyle = PT.glass; q.fillRect(-90, -150, 180, 150); q.restore();
    const g = voGrey(t), au = voGoldF(t);
    // the grey shares lie in the bottom as small certificates (one per share that dropped in): they barely fill it
    VO_ALL.forEach((k, i) => { if (t >= VO_LAND[k]) shareCert(q, [-44, 36, -4, 50, -28, 14][i], -12 - i * 6, 0.26, { col: VO_GREY, rot: [0.12, -0.16, 0.05, -0.1, 0.14, -0.05][i], word: ' ', seed: 6625 + i * 5 }); });
    if (au > 0.002) mshape(q, p => p.rect(-86, -44 - 142 * au, 172, 142 * au), VO_GOLD, { seed: 6621, dx: 0, dy: 0, lw: 1.8 });
    mshape(q, p => p.rect(-90, -150, 180, 150), null, { seed: 6622, lw: 4.5 });
    mshape(q, p => { p.moveTo(-74, -136); p.lineTo(-74, -30); p.moveTo(-60, -136); p.lineTo(-60, -96); }, null, { seed: 6626, lw: 3, col: '#FFFFFF' });   // glass glints
    mshape(q, p => p.rect(-100, -170, 200, 22), PT.slate, { seed: 6623, lw: 3.4 });
    mshape(q, p => rrect(p, -46, -168, 92, 16, 4), PB.marigold, { seed: 6627, dx: 1, dy: 0, lw: 2 });   // the slot plate
    mshape(q, p => p.rect(-34, -163, 68, 6), PB.ink, { seed: 6624, dx: 0, dy: 0, lw: 1 }); }); }
// the founders' gold box: (x, y) = its bottom centre; open 0..1 lifts the lid (hinged on its left end)
function voChest(c, x, y, s, open) { at(c, x, y, s, q => {
  mshape(q, p => p.rect(-65, -78, 130, 78), VO_GOLD, { seed: 6630, dx: 2, dy: 1 });
  mshape(q, p => { p.moveTo(-65, -56); p.lineTo(65, -56); }, null, { seed: 6631, lw: 2.2, col: '#B07A1F' });
  mtext(q, 'FOUNDER LLC', 0, -22, 19, null, { seed: 6632, passes: 1 });
  q.save(); q.translate(-70, -78); q.rotate(-1.05 * open); mshape(q, p => p.rect(0, -18, 140, 18), '#E2A01F', { seed: 6633, dx: 1, dy: 1 }); q.restore(); }); }
const voChestX = t => slideTo(t, VG2.slide, 0.45, VC.x0, VC.x);
const voLidO = t => E(clamp((t - VG2.lid) / 0.2)) * (1 - E(clamp((t - VG2.shut) / 0.18)));   // the lid shuts again after the gold fills
// a quick twinkle: three small four-point stars that grow and fade over 0.8 s
function voSpark(c, t, t0, x, y, sd) { const d = t - t0; if (d < 0 || d > 0.8) return; const r = rng(sd);
  c.save(); c.globalAlpha = 1 - d / 0.8; c.strokeStyle = PB.marigold; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const sx = x + (r() - 0.5) * 110, sy = y + (r() - 0.5) * 80, L = 8 + 14 * Math.sin(Math.min(1, d / 0.4) * Math.PI / 2) * (0.7 + r() * 0.5);
    c.beginPath(); c.moveTo(sx - L, sy); c.lineTo(sx + L, sy); c.moveTo(sx, sy - L); c.lineTo(sx, sy + L); c.stroke(); } c.restore(); }
// the gold share: hidden in the box until the lid, rises out and hovers, then flies into the slot
function voGoldShare(c, t) { if (t < VG2.rise || t > VG2.land) return; let x, y, r = 0, s = 0.22;
  if (t < VG2.fly) { const u = E(clamp((t - VG2.rise) / 0.4)); x = lerp(VC.x, 1130, u); y = lerp(650, 545, u) + Math.sin((t - VG2.rise) * 6) * 5; r = 0.08 * Math.sin((t - VG2.rise) * 4); }
  else { const u = clamp((t - VG2.fly) / 0.45); [x, y, r] = handOver(t, VG2.fly, 0.45, [1130, 545], VB_SLOT, 110); s *= 1 - 0.6 * clamp((u - 0.82) / 0.18); r += u * 3; }
  shareCert(c, x, y, s, { col: VO_GOLD, seal: '#FFF6D8', rot: r, seed: 6640 }); }

// ---------- the vote gauge on the left wall (over the framed print): needle 0 .. 1, half at straight up ----------
const voNeedle = t => { if (t < VG.swing) return 0; const tc = twos(t);
  if (t < VG.slam) { const u = clamp((t - VG.swing) / 0.8); return 0.485 * (1 - Math.pow(1 - u, 3)) + (u >= 1 ? 0.005 * Math.sin((tc - VG.swing) * 38) : 0); }
  const d = t - VG.slam; return d < 0.06 ? lerp(0.485, 0.57, d / 0.06) : 0.515 + 0.055 * Math.exp(-7 * (d - 0.06)) * Math.cos(22 * (d - 0.06)); };
function voGauge(c, t) { const { cx, cy, r } = VG, [x0, y0, x1, y1] = VG.box, band = (a0, a1, col, sd) => mshape(c, q => { q.arc(cx, cy, r, a0, a1); q.arc(cx, cy, r - 40, a1, a0, true); q.closePath(); }, col, { seed: sd, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => rrect(q, x0, y0, x1 - x0, y1 - y0, 18), '#FFFFFF', { seed: 6600, dx: 4, dy: 3 });
  band(Math.PI, Math.PI * 1.5, '#DCDDE2', 6601); band(Math.PI * 1.5, Math.PI * 2, VO_GOLD, 6602);
  const ds = t - VG.slam; if (ds > 0 && ds < 0.9) { c.save(); c.globalAlpha = 0.75 * Math.exp(-3 * ds); c.fillStyle = '#FFF3B0'; c.beginPath(); c.arc(cx, cy, r + 14, Math.PI * 1.5, Math.PI * 2); c.arc(cx, cy, r - 54, Math.PI * 2, Math.PI * 1.5, true); c.closePath(); c.fill(); c.restore(); }
  for (const f of [0, 0.25, 0.75, 1]) { const a = Math.PI + f * Math.PI; mshape(c, q => { q.moveTo(cx + Math.cos(a) * (r - 46), cy + Math.sin(a) * (r - 46)); q.lineTo(cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6)); }, null, { seed: 6603 + f * 8, lw: 3 }); }
  mshape(c, q => { q.moveTo(cx, cy - r - 14); q.lineTo(cx, cy - r + 56); }, null, { seed: 6612, lw: 7, col: PB.coral });   // the half line
  const p = voNeedle(t), a = Math.PI + p * Math.PI, tx = cx + Math.cos(a) * (r - 18), ty = cy + Math.sin(a) * (r - 18);
  mshape(c, q => { q.moveTo(cx, cy); q.lineTo(tx, ty); }, null, { seed: 6613, lw: 8 });
  mshape(c, q => q.arc(cx, cy, 18, 0, 7), PB.legs, { seed: 6614, dx: 1, dy: 1 });
  if (ds > 0 && ds < 0.4) shoutLines(c, [[tx + 20, ty - 26, tx + 34, ty - 46], [tx + 32, ty - 4, tx + 56, ty - 6], [tx - 10, ty - 30, tx - 14, ty - 54]], true, { col: PB.coral, lw: 5 });
  if (t >= VG.swing + 0.05) writeOn(c, t, VG.swing + 0.05, '50.1%', VG.rd[0], VG.rd[1], 52, PB.coral, { rate: 14, seed: 6615 });
  if (t >= VG.slam + 0.08) circleOn(c, t, VG.slam + 0.08, VG.rd[0], VG.rd[1] - 16, 104, 38, { seed: 6616, lw: 6 }); }

// ---------- the buyers (unnamed, generic): voB1 in front, voB2 behind him; each holds a small grey share until he tosses it ----------
Object.assign(CAST, { voB1: { skin: '#C68A5E', hair: '#1E1717', top: '#6E7480', tie: '#F7B32B', legs: '#4A4A57' },
  voB2: { skin: '#F2CDB0', hair: '#B8B2AA', top: '#8FD1B0', legs: '#3E3A52' },
  voB3: { skin: '#8A5A3C', hair: '#2A1E18', top: '#D98A5B', legs: '#4A4A57' } });
Object.assign(CASTDEF, { voB1: { outfit: 'suit', hair: 'short' }, voB2: { outfit: 'sweater', hair: 'bun', build: 'petite' }, voB3: { outfit: 'sweater', hair: 'short' } });
Object.assign(SEED, { voB1: 611, voB2: 612, voB3: 613 });
POSE.voWind = { l: [-0.03, 0.28, 'fist'], r: [-0.02, 0.1, 'fist'] };   // the share drawn back by the hip
POSE.voLob = { l: [-0.03, 0.28, 'fist'], r: [0.06, -0.3, 'open'] };    // an underarm lob up over the man in front (the hand stays clear of his head)
const VO_B = { voB1: { x: 398, H: 310, f: 1 }, voB3: { x: 238, H: 310, f: 1 }, voB2: { x: 100, H: 300, f: 1, build: 'petite' } };   // three in a row (smaller, so the queue fits the strip left of the table)
const VO_K = { voB1: [[-99, 'deadpan', 'hang'], [VO_REL.voB1 - 0.4, 'deadpan', 'voWind'], [VO_REL.voB1 - 0.04, 'grin', 'flick'], [VO_REL.voB1 + 0.55, 'deadpan', 'hang']],
  voB2: [[-99, 'deadpan', 'hang'], [VO_REL.voB2 - 0.4, 'deadpan', 'voWind'], [VO_REL.voB2 - 0.04, 'grin', 'voLob'], [VO_REL.voB2 + 0.6, 'deadpan', 'hang']] };
const VO_R = { voB1: [['raise', VOB.land + 0.05], ['scratch', VO_HM], ['raise', VO6.p[0] + 0.1]],
  voB2: [['raise', VOB.land + 0.12], ['flinch', VO_REL.off + 0.12], ['nod', VO6.p[2] + 0.2]], voB3: [['raise', VOB.land + 0.09], ['nod', VO6.p[1] + 0.2]] };
VO_K.voB3 = [[-99, 'deadpan', 'hang'], [VO_REL.voB3 - 0.4, 'deadpan', 'voWind'], [VO_REL.voB3 - 0.04, 'grin', 'flick'], [VO_REL.voB3 + 0.55, 'deadpan', 'hang']];
const voBO = (k, t) => ({ ...VO_B[k], y: 915, look: 0.5, ...act(VO_K[k], twos(t)) });
const VO_P0 = {};
function voP0(k) { if (!VO_P0[k]) { const tr = VO_REL[k] - 0.01; VO_P0[k] = handPos(perform(voBO(k, tr), VO_R[k], twos(tr)), 'r'); } return VO_P0[k]; }
const voPpl = () => ['voB1', 'voB3', 'voB2'].map(k => P2(VO_B[k].x, VO_B[k].y || 915, VO_B[k].H, k));
function voBuyers(c, t) { for (const k of ['voB2', 'voB3', 'voB1']) { const o = whoR(c, k, voBO(k, t), t, VO_R[k]);
  if (t < VO_REL[k]) { const [hx, hy] = handPos(o, 'r'); shareCert(c, hx, hy, 0.16, { col: VO_GREY, rot: 0.5, seed: k === 'voB1' ? 6650 : 6655 }); } } }
// the grey shares in the air (the third comes in from off-frame left: the queue goes on past the frame)
function voFlights(c, t) { panelClip(c, () => { for (const k of VO_ALL) { const t0 = VO_REL[k], D = VO_DUR[k]; if (t < t0 || t > t0 + D) continue;
  const p0 = k === 'off' ? [40, 600] : k === 'off2' ? [24, 548] : k === 'off3' ? [56, 650] : voP0(k), u = clamp((t - t0) / D), [x, y, r] = handOver(t, t0, D, p0, VB_SLOT, k === 'voB1' ? 150 : k === 'voB3' ? 150 : k === 'off' ? 110 : k === 'off2' ? 90 : k === 'off3' ? 130 : 150);
  shareCert(c, x, y, (k.startsWith('off') ? 0.2 : 0.16) * (1 - 0.6 * clamp((u - 0.82) / 0.18)), { col: VO_GREY, rot: r - 0.4 + u * 4, seed: 6650 + ({ off: 10, voB1: 0, voB2: 5, voB3: 20, off2: 30, off3: 35 })[k] }); } }); }

// the room, with everything in it at time t
function voRoom(c, t, o = {}) {
  drawPlace(c, 'boardroom', t, placeO({ chairs: 0, view: 'city', extras: false }, {}), {
    far: cc => { voLamp(cc); voGauge(cc, t);
      for (let i = 0; i < 7; i++) voChair(cc, voCX(i), VO_CY, i === 5 ? voSwing(t, VOB.sw) : i === 6 ? voSwing(t, VO6.sw) : 0, { seed: 1210 + i * 5 });
      VO_KEYS.forEach((ch, j) => voKey(cc, voCX(ch), VO_TOP + 6, voKeyRot(twos(t), j), j + 1));
      VO6_CH.forEach((ch, j) => voPlate(cc, t, ch, VO6.p[j])); },
    near: cc => { voBox(cc, t); if (t >= VG2.slide) voChest(cc, voChestX(t), VC.y, VC.s, voLidO(t));
      voBuyers(cc, t); voFlights(cc, t); voGoldShare(cc, t);
      voSpark(cc, t, VG2.rise, VC.x - 30, 600, 6670); voSpark(cc, t, VG2.full, VB.x, 640, 6671); voSpark(cc, t, VO6.sp, VB.x, 640, 6672);
      if (o.extra) o.extra(cc); } }); }

// ---------- small_stack: an insert on the boardroom table, side on ----------
const VO_SH = 13;
function voSheets(c, x, base, n, w, sd, from = 0) { for (let i = from; i < n; i++) { const r = rng(sd + i * 7), dx = (r() - 0.5) * 16;
  mshape(c, q => rrect(q, x - w / 2 + dx, base - (i + 1) * VO_SH, w, VO_SH - 1, 3), '#FFF6D8', { seed: sd + i, dx: 1, dy: 1, lw: 2.2 }); } }
function voStackDraw(c, t) { roomShell(c, { wall: '#E6E0F2', floor: '#D8D2C8', seed: 1200, wallPat: 'panels' });
  mshape(c, q => q.rect(140, 770, 1640, 30), PT.woodDk, { seed: 6700 }); mshape(c, q => q.rect(170, 800, 1580, 128), PT.wood, { seed: 6701 });
  const dl = t - VS.land, hop = dl > 0 ? -22 * Math.exp(-8 * dl) * Math.abs(Math.sin(12 * dl)) : 0;
  voSheets(c, 600, 770 + hop, 7, 280, 6710);                                                       // the founders' small stack (7 sheets)
  shareCert(c, 600, 770 + hop - 7 * VO_SH - 62, 0.46, { rot: -0.06, seed: 6715 });                 // its top certificate propped up, face out
  // the huge pile of everyone else's: falls in from above the panel, squashes on landing; its top sheet later slides off
  if (t >= VS.land - 0.2) { const u = clamp((t - (VS.land - 0.2)) / 0.2), dy = -760 * (1 - u * u), sq = dl > 0 ? 1 - 0.07 * Math.exp(-9 * dl) * Math.cos(20 * dl) : 1, N = 30, gone = t >= VS.slide;
    c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.clip();
    c.translate(1200, 770 + dy); c.scale(1 / Math.sqrt(sq), sq); c.translate(-1200, -770); voSheets(c, 1200, 770, gone ? N - 1 : N, 320, 6720); c.restore();
    if (gone) { const d = t - VS.slide, ty0 = 770 - N * VO_SH, a = E(clamp(d / 0.3)), b = clamp((d - 0.3) / 0.45);
      const x = 1200 + 200 * a + 120 * b, y = ty0 + (756 - ty0) * b * b, rot = b < 1 ? 0.25 * Math.sin(b * Math.PI) : 0.04;
      at(c, x, y, 1, q => { q.rotate(rot); mshape(q, p => rrect(p, -160, 0, 320, VO_SH - 1, 3), '#FFF6D8', { seed: 6720 + N - 1, dx: 1, dy: 1, lw: 2.2 }); }); } }
  swipeLabel(c, t, VS.tag, 250, 690, 'FOUNDERS', { size: 44, seed: 6750 });
  cue(c, t, voSmall[1], 'SMALL PART', 600, 470, { size: 84, seed: 6751 }); }

// ---------- board_tally: the tally card (an insert on the page) ----------
const voTX = i => 590 + i * 124;
function voTallyDraw(c, t) { paperB(c, 7); spiral(c);
  mshape(c, q => q.rect(380, 240, 1160, 660), '#FFFFFF', { seed: 6760, dx: 4, dy: 3 });
  writeOn(c, t, VT.title, 'BOARD SEATS', 960, 336, 76, null, { rate: 34, seed: 6761 });
  for (let i = 0; i < 7; i++) voChair(c, voTX(i), 680, 0, { seed: 6770 + i * 5, s: 0.5, col: i < 4 ? PT.slate : '#B9BCC6' });
  VT.k.forEach((k, i) => tick(c, t, k, voTX(i), 470, 58));
  drawOn(c, t, VT.line - 0.2, densify([[556, 700], [556, 716], [996, 716], [996, 700]]), { dur: 0.2, col: PB.teal, lw: 5 });
  writeOn(c, t, VT.line, 'MOST PICKED BY THE TRUST', 776, 784, 40, PB.teal, { rate: 34, seed: 6762 });
  popIn(c, t, VT.chest, 1440, 860, cc => voChest(cc, 0, 0, 0.9, 0));
  VT.c.forEach((k, j) => circleOn(c, t, k, voTX(4 + j), 606, 62, 92, { col: PB.marigold, seed: 6780 + j, lw: 7 })); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // medium on the box, hand-held; the two buyers waiting on the left (wholly in), IN CHARGE? on the wall right of the gauge
  ballot: { mv: MOVE.hand([1.2, 800, 600], { hand: 1.0 }), ppl: voPpl, draw: (c, t) => voRoom(c, t, { extra: cc => {
    exclaim(cc, t, VOB.q, 1075, 545, '?', { size: 72, seed: 6790 });
    cue(cc, t, voCharge[1], 'IN CHARGE?', 1210, 470, { size: 48, seed: 6791 }); } }) },
  // the wide, a slow pan; the host A corner RIGHT; SHARES ✓ / CONTROL ✗ on the right wall between the clock and the door
  buyers: { mv: { a: [1.04, 925, 545], b: [1.04, 940, 545] }, ppl: voPpl, host: true, draw: (c, t) => voRoom(c, t, { extra: cc =>
    checklist(cc, t, 1180, 270, [{ t: voShares[1] + 0.05, text: 'SHARES', mark: 'tick' }, { t: voNot[1], text: 'CONTROL', mark: 'cross' }], { size: 54 }) }) },
  small_stack: { mv: MOVE.shake([1.02, 960, 560], { hits: [[VS.land + 0.01, 10]] }), draw: voStackDraw },
  // close on the box and the gold box, hand-held; FOUNDERS over the gold box
  gold_share: { mv: MOVE.hand([2.4, 1020, 600], { hand: 1.0 }), ppl: voPpl, draw: (c, t) => voRoom(c, t, { extra: cc =>
    swipeLabel(cc, t, VG2.tag, 1150, 775, 'FOUNDERS', { size: 30, col: PB.marigold, seed: 6792 }) }) },
  // medium on the wall gauge (buyers out of frame left), a slow push; the slam jolts the frame; host B pop-up RIGHT
  half: { mv: { a: [1.5, 1150, 470], b: [1.55, 1140, 465], hits: [[VG.slam + 0.01, 10]] }, ppl: voPpl, host: true, draw: (c, t) => voRoom(c, t) },
  // close on the chairs (buyers out of frame left), a slow pan right; the trust's name on the wall between the clock and the door
  trust_keys: { mv: { a: [1.9, 982, 660], b: [1.9, 984, 618] }, ppl: voPpl, draw: (c, t) => voRoom(c, t, { extra: cc =>
    swipeLabel(cc, t, VK.tag, 1025, 530, 'LONG-TERM BENEFIT TRUST', { size: 30, seed: 6793 }) }) },
  board_tally: { mv: MOVE.hand([1.02, 960, 560], { hand: 0.8 }), draw: voTallyDraw },
  // the wide again, a level rise
  other_seats: { mv: LEVEL.low([1.02, 925, 540]), ppl: voPpl, draw: (c, t) => voRoom(c, t) } });

Object.assign(HOSTS, {
  // A corner RIGHT: thinking present on "Buyers", points at the box on "not" (he talks: no emotion sounds)
  buyers: { kind: 'A', x: 1700, y: 1290, H: 880, f: -1, aim: [VB.x, 640], keys: [[0, 'thinking', 'present'], [voNot[1] - V0('buyers'), 'thinking', 'AIM']],
    keep: [[VB.x - 80, VB.y - 150, VB.x + 80, VB.y, 'the ballot box'], [1170, 215, 1495, 380, 'the checklist']] },
  // B pop-up RIGHT: shocked whoa on "fifty" (the view's first word), points at the needle on "voting"; up to the cut (3.56 s)
  half: { kind: 'B', x: 1690, H: 1100, f: -1, tIn: 0.02, tOut: V1('half') - V0('half') + 1, aim: [VG.box[2] - 40, VG.box[1]],
    keys: [[0, 'shocked', 'whoa'], [voVoting[1] - V0('half'), 'shocked', 'AIM']], keep: [[VG.box[0], 190, VG.box[2], VG.box[3], 'the gauge']] } });

// ---------- sounds: every visible action, nothing else ----------
// Bed: Part 3's boardroom room tone (office-ambience at the part's level), ONE bed over all the block's views (the inserts are the same room's table).
BEDS.push(['office-ambience', V0('ballot'), V1('other_seats')]);
// BIG BEAT: the needle slams past the half line at VG.slam (0.45 s after "power.", before "And"): 'gear-metal-lock' + a dry low
// 'drum-impact-subtle' + 'wood-hard-hit', the frame jolt, the gold side flashing.
EVENT_BLOCKS.push((add, ev, S) => {
  // ballot: the box falls and lands, the buyers look up, "?", chair 5 creaks round, IN CHARGE?, voB1 draws his hand back
  add(VOB.drop0, 'whoosh-air', -22); add(VOB.land, 'wood-hard-hit', -16); add(VOB.land + 0.02, 'drum-impact-subtle', -24); add(VOB.land + 0.07, 'sweep-small', -30);
  add(VOB.q, S.badge, -16); add(VOB.sw, 'creak-door-wind', -28);
  ev.push(...cueEvents([{ t: voCharge[1], kind: 'slap' }]));
  add(VO_REL.voB1 - 0.4, 'sweep-small', -32);
  // buyers: toss 1 (lands in the slot), SHARES ✓, voB2 winds + lobs, CONTROL ✗, toss 2 lands, the host points, voB1's "hm" shrug, the third share
  // from off-frame (voB2 ducks: the gag, ~8 dB under), it lands
  for (const k of VO_ALL) { add(VO_REL[k], k.startsWith('off') ? 'whoosh-air' : 'quick-swoosh-accent', k.startsWith('off') ? -30 : -24); add(VO_LAND[k], 'paper-flick', -18); }
  ev.push(...cueEvents([{ kind: 'list', items: [{ t: voShares[1] + 0.05, mark: 'tick' }, { t: voNot[1], mark: 'cross' }] }]));
  add(VO_REL.voB2 - 0.4, 'sweep-small', -32); add(VO_REL.voB3 - 0.4, 'sweep-small', -34); add(voNot[1] + 0.05, 'sweep-small', -32);
  add(VO_HM, 'sweep-small', -30); ev.push(...voxEvents([['scratch', VO_HM]], 'm'));
  add(VO_REL.off + 0.12, 'sweep-small', -34);
  // small_stack: FOUNDERS, SMALL PART, the pile falls + lands (the small stack hops), its top sheet slides off and drops
  add(VS.tag, S.badge, -14); ev.push(...cueEvents([{ t: voSmall[1], kind: 'slap' }]));
  add(VS.land - 0.2, 'whoosh-fast', -22); add(VS.land, 'wood-plank-pile', -14); add(VS.land + 0.01, 'drum-impact-subtle', -16); add(VS.land + 0.04, 'paper-flick', -26);
  add(VS.slide, 'paper-slide', -22); add(VS.slide + 0.75, 'paper-flick', -28);
  // gold_share: the gold box slides in and stops, FOUNDERS, the lid pops + twinkle, the share flies, lands, the gold fills, half
  add(VG2.slide, 'coin-slide', -18); add(VG2.slide + 0.45, 'wood-hard-hit', -26); add(VG2.tag, S.badge, -14);
  add(VG2.lid, S.pop, -14); add(VG2.rise, 'sparkle-magic', -26); add(VG2.fly, 'quick-swoosh-accent', -22);
  add(VG2.land, 'coin-ding', -18); add(VG2.land + 0.05, 'coins-handling', -22); add(VG2.full, 'correct-ding', -24); add(VG2.shut + 0.16, 'wood-hard-hit', -28);
  // half: the host pops up; the needle swings, 50.1% writes, it trembles; the host points; THE SLAM; the circle
  const hv = V0('half'); add(hv + 0.04, 'whoosh-air', -12); add(hv + 0.06, S.pop, -12);
  add(VG.swing + 0.02, 'dial-knob-spin', -20); add(VG.swing + 0.05, S.write, -16); add(VG.swing + 1.35, 'wall-clock-tick', -30);
  add(voVoting[1] + 0.05, 'sweep-small', -30); add(voVoting[1] + 0.45, 'wall-clock-tick', -30);
  add(VG.slam, 'gear-metal-lock', -10); add(VG.slam, 'drum-impact-subtle', -8); add(VG.slam + 0.01, 'wood-hard-hit', -14); add(VG.slam + 0.08, S.write, -18);
  // trust_keys: the tag, the keys swing (twice)
  add(VK.tag, S.badge, -14); add(VK.s1, 'keys-moving', -22); add(VK.s2, 'keys-moving', -26); add(VK.s2 + 0.04, 'key-single', -28);
  // board_tally: the title writes, four ticks, the bracket + line, the gold box pops, three gold loops
  add(VT.title, S.write, -16); ev.push(...cueEvents(VT.k.map(k => ({ t: k, kind: 'tick' }))));
  add(VT.line, S.write, -16); add(VT.chest, S.pop, -12); VT.c.forEach(k => add(k, S.write, -18));
  // other_seats: three plates pop on, voB1 looks up, the head chair creaks round, voB2 nods, the gold glints
  VO6.p.forEach(k => add(k, S.badge, -14)); add(VO6.p[0] + 0.12, 'sweep-small', -30); add(VO6.sw, 'creak-door-wind', -26);
  add(VO6.p[2] + 0.25, 'sweep-small', -32); add(VO6.sp, 'sparkle-magic', -26); });

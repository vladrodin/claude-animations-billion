// Part 6 block H: Open (tower_morning .. value_2t), script shot a6_open ({aim: awe}), Kai's final voice v2.3. Edit ONLY this file for these views;
// every top-level name starts with od. THE tower in the MORNING (p6.js towerView = kit `tower`, time 'morning', extras off), NOVEMBER 19, 2026.
// The seam from G (record, night) is a HARD CUT: same tower, the $83 sticker kept on the glass, board '$83.00', a clear size change (1.03 -> 1.4 low: board 460 -> ~730 px).
// The crowd = G's looks copied under od (p6_ipo.js ipC1 / ipC2 / ipS1 / ipS2, same marks except the suits: 1730 would be cut by this framing, so ipS1 1300 / ipS2 1500, keeping G's order: grey hair left of the bun; main chat 1 Dec seam fix),
// plus odC3 (the sleeper: queued all night) and odW1 (a generic walker in the noon queue).
//   tower_morning  wide, LEVEL.low [1.4, 960, 620] (board display ~730 px vs G's ~460): board '$83.00' + the $83 sticker; NOVEMBER 19, 2026 on "next"; odC2 checks her watch,
//                  points up at the board on "trading"; odC1 photographs it (G's flash gag: daylight now, no flash); the suits wait.
//                  Gag (small, left): odC3 queued all night and sleeps standing up (zzz, a soft snore); after "public." odC1 elbows him awake.
//   clock_noon     close insert at the tower's entrance (own drawing: the tower's glass facade, a clock over glass sliding doors): the minute hand
//                  ticks to 11:50 on "noon", the doors slide open, the queue (the two suits + odW1) pours in, one after another.
//   board_111      close on the wrap board, hits on the beat: the tiles spin from "one"; '$111' lands on "eleven", '.50' lands in the pause
//                  after "fifty.": THE BIG BEAT (OD.hit, 0.45 s after "fifty."): drum + the last flap + sparkles + the crowd (backs of heads
//                  across the bottom of the frame) throws its arms up with an "ahh"; two phones go up on "values" / "Anthropic".
//   value_2t       the whole tower again (wide, hand-held, a jolt on the hit): the host pops up RIGHT on a step-stool (p5_seriesH.js value_965's
//                  stool, copied); the counter has run out of room, so he slaps a new paper strip on under it (H's LEDGER_FX, KEPT to the part's end)
//                  and writes $2,010,000,000,000 as the ledger writes it (T2T), shocked whoa at its length; the designed hit in the gap between
//                  "trillion." and "Two." (the coral circle + sparkle round the value, the stool bounces), excited whoa; 2 TRILLION slaps on "Two.".
// Bed: none of its own (G's road-traffic runs on to V1('value_2t'), across the night -> morning cut).

// ---------- the voice: every time below comes from these words ----------
const odNext = wd('next', V0('tower_morning') - 0.2), odShares = wd('shares', odNext[1]), odTrading = wd('trading', odShares[1]), odPublic = wd('public.', odTrading[1]);
const odNoon = wd('noon,', V0('clock_noon') - 0.2), odFirst = wd('first', odNoon[1]);
const odOne = wd('one', V0('board_111') - 0.05), odEleven = wd('eleven', odOne[1]), odFifty = wd('fifty.', odEleven[1]), odValues = wd('values', odFifty[2]), odAnt = wd('Anthropic', odValues[1]);
const odAbout = wd('about', V0('value_2t') - 0.05), odTril = wd('trillion.', odAbout[1]), odTwo = wd('Two.', odTril[2]), odTril2 = wd('Trillion.', odTwo[1]);
const OD = {
  m0: V0('tower_morning'), watch: V0('tower_morning') + 0.35, photo: odShares[1] + 0.2, snap: odTrading[1] + 0.25, point: odTrading[1], raise: odTrading[1] + 0.1,
  tie: V0('tower_morning') + 0.8, turn: odPublic[1] + 0.05, nudge: odPublic[2] + 0.06, wake: odPublic[2] + 0.1, nod: odPublic[2] + 0.4,
  tick: odNoon[1], door: odNoon[1] + 0.1, go: odNoon[1] + 0.25,
  spin: odOne[1] + 0.12, eleven: odEleven[1] + 0.5, hit: odFifty[2] + 0.45, ph1: odValues[1] + 0.05, ph2: odAnt[1] + 0.25,
  v0: V0('value_2t'), hit2: (odTril[2] + odTwo[1]) / 2, two: odTwo[1], tril2: odTril2[1] };

// ---------- the crowd (G's looks, copied; generic, never likenesses) ----------
Object.assign(CAST, {
  odC1: { skin: '#C68A5E', hair: '#2B1E1A', top: '#F26B5B', legs: '#3E3A52', hat: '#2E8B8B' },
  odC2: { skin: '#F5CBA7', hair: '#7A5236', top: '#9B8BC4', legs: '#4A4A57' },
  odS1: { skin: '#F2C7A5', hair: '#A39A92', top: '#2B2B33', tie: '#F26B5B', legs: '#2B2B33' },
  odS2: { skin: '#8D5A3B', hair: '#1E1717', top: '#3C4A6B', tie: '#F7B32B', legs: '#3C4A6B' },
  odC3: { skin: '#E0A27E', hair: '#6B4A2E', top: '#8FD1B0', legs: '#4A4A57', hat: '#9B8BC4' },
  odW1: { skin: '#B87452', hair: '#1E1717', top: '#F7B32B', legs: '#3C4A6B' },
  odW2: { skin: '#F2C7A5', hair: '#C98A3A', top: '#2E8B8B', legs: '#2B2B33' }, odW3: { skin: '#8D5A3B', hair: '#2B1E1A', top: '#F26B5B', legs: '#4A4A57' } });
Object.assign(CASTDEF, { odC1: { outfit: 'tee', hair: 'cap' }, odC2: { outfit: 'sweater', hair: 'long', build: 'petite' },
  odS1: { outfit: 'suit', hair: 'short', glasses: true }, odS2: { outfit: 'suit', hair: 'bun', build: 'petite' },
  odC3: { outfit: 'hoodie', hair: 'cap' }, odW1: { outfit: 'sweater', hair: 'curly' },
  odW2: { outfit: 'suit', hair: 'short' }, odW3: { outfit: 'hoodie', hair: 'long', build: 'petite' } });
Object.assign(SEED, { odC1: 6311, odC2: 6312, odS1: 6313, odS2: 6314, odC3: 6315, odW1: 6316, odW2: 6317, odW3: 6318 });
POSE.odPhoto = { l: [-0.03, 0.28, 'fist'], r: [0.1, -0.3, 'fist'] };       // phone held up high toward the board
POSE.odWatch = { l: [0.12, 0.0, 'fist'], r: [0.03, 0.28, 'fist'] };        // left wrist up in front: a glance at the watch
POSE.odTie = { l: [0.02, -0.1, 'fist'], r: [0.03, 0.28, 'fist'] };         // left hand at the knot of the tie
// one acting list per person for the whole block (the tower views); value_2t only shows odC3 / odC1 / odC2 (the suits went in at noon)
const OD_P = {
  odC3: { x: 400, y: 908, H: 420, f: 1, keys: [[0, 'asleep', 'hang'], [OD.wake + 1.0, 'grin', 'hang']],
    re: [['nudged', OD.nudge, { dir: -1 }], ['wake', OD.wake], ['cheer', OD.hit2 + 0.06], ['cheer', OD.tril2 + 0.4]] },
  odC1: { x: 640, y: 900, H: 425, f: 1, turn: OD.turn, f1: -1,
    keys: [[0, 'grin', 'hang'], [OD.photo, 'excited', 'odPhoto'], [OD.snap + 0.25, 'grin', 'hang'], [OD.nudge - 0.35, 'smirk', 'odNudge'], [OD.nudge + 0.35, 'grin', 'hang']],
    re: [['raise', OD.v0 + 0.3], ['cheer', OD.hit2 + 0.02], ['cheer', OD.tril2 + 0.5]] },
  odC2: { x: 880, y: 905, H: 430, f: 1,
    keys: [[0, 'smirk', 'hang'], [OD.watch, 'thinking', 'odWatch'], [OD.watch + 1.0, 'smirk', 'hang'], [OD.point, 'excited', 'pointup'], [OD.point + 1.3, 'grin', 'hang']],
    re: [['laugh', OD.wake + 0.2, { D: 0.9 }], ['raise', OD.v0 + 0.2], ['cheer', OD.hit2 + 0.1], ['cheer', OD.tril2 + 0.45]] },
  odS2: { x: 1500, y: 912, H: 425, hand: 'l', f: -1, keys: [[0, 'smirk', 'hang']], re: [['nod', OD.nod]] },
  odS1: { x: 1300, y: 908, H: 420, hand: 'r', f: -1, keys: [[0, 'deadpan', 'hang'], [OD.tie, 'smirk', 'odTie'], [OD.tie + 0.8, 'deadpan', 'hang']], re: [['raise', OD.raise]] } };
// odC1's elbow: his front hand lands on the sleeper's upper arm (odC3 at 400, slumped chest edge ~490)
reachPose('odNudge', { x: 640, y: 900, H: 425, f: -1, ...CASTDEF.odC1 }, 'r', [490, 700], 'fist');
const OD_ALL = ['odC3', 'odC1', 'odC2', 'odS2', 'odS1'], OD_LEFT = ['odC3', 'odC1', 'odC2'];
function odBase(k, t) { const P = OD_P[k], tc = twos(t), a = act(P.keys, tc); let o = { x: P.x, y: P.y, H: P.H, f: P.f, ...a };
  if (P.turn != null) { const tu = turnAt(tc, P.turn, P.f, P.f1); o = { ...o, f: tu.f, ...(tu.syR ? { syR: tu.syR } : {}) }; }
  if (k === 'odC3' && tc < OD.wake) o = { ...o, blink: true, hop: 0.045 * P.H + 0.008 * P.H * Math.sin(tc * 2.2), rot: 0.11 + 0.02 * Math.sin(tc * 2.2), look: 0.2 };   // asleep on his feet: slumped, head down, a slow sway
  return o; }
// odC1's phone (G's ipPhone, copied; no flash in daylight): (x, y) = his fist, the phone stands up out of it
function odPhone(c, x, y, rot) { at(c, x, y, 1, q => { q.rotate(rot); mshape(q, p => rrect(p, -12, -50, 24, 52, 6), PT.slate, { seed: 6320, dx: 1, dy: 1, lw: 2.4 });
  q.save(); q.fillStyle = PB.teal; q.fillRect(-7, -44, 14, 36); q.restore(); }); }
function odCrowd(c, t, list) { const tc = twos(t);
  for (const k of list) { const P = OD_P[k], o = odBase(k, t), p = perform({ look: 0.5, ...o }, P.re, tc);
    if (castOn(k)) { if (k === 'odC1') { const [hx, hy] = handOf(k, p, 'r'); odPhone(c, hx, hy + 6, 0.2 * p.f + (p.rot || 0)); }
      else if (P.hand) { const [hx, hy] = handOf(k, p, P.hand); PROPS.briefcase(c, hx, hy + 44, { s: 0.5, seed: 6330 + OD_ALL.indexOf(k) * 3, col: k === 'odS2' ? '#8A3B22' : PT.wood }); } }
    whoR(c, k, o, t, P.re);
    if (k === 'odC3' && castOn(k) && tc < OD.wake) zzz(c, tc, P.x + 70, P.y - P.H + 40, { size: 58 }); } }
const odPpl = list => () => list.map(k => P2(OD_P[k].x, OD_P[k].y, OD_P[k].H, k));

// ---------- the tower in the morning: '$83.00' until the spin, blank while board_111 draws its own tiles, then '$111.50'; the $83 sticker kept ----------
const odBoardTxt = t => t < OD.spin ? '$83.00' : t < OD.hit + 0.05 ? '        ' : '$111.50';
const odTower = (c, t, near) => towerView(c, t, { near }, { time: 'morning', extras: false, board: odBoardTxt(t), sticker: '$83' });
// overlays in screen pixels (tags on zoomed views keep the channel's size): the view's camera undone (G's ipScr)
const odScr = (c, fn) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); fn(c); c.restore(); };

// ---------- board_111: G's tile spin (p6_ipo.js ipBoardSpin) over the blank kit board: ' $83.00 ' -> '$111.50 ' (the kit centres '$111.50' with pad 0) ----------
const OD_BD = { x: 700, y: 300, w: 520, h: 110, n: 8 }, OD_OLD = ' $83.00 ', OD_NEW = '$111.50 ';
// '$111' and the blank last cell land on "eleven"; '.', '5' land in "fifty."'s tail; the last '0' lands ON the hit
const OD_LAND = [0, 1, 2, 3].map(i => OD.eleven + i * 0.08).concat([OD.hit - 0.36, OD.hit - 0.18, OD.hit, OD.eleven + 0.34]);
function odBoardSpin(c, t) { if (t < OD.spin || t >= OD.hit + 0.05) return; const B = OD_BD, tw = (B.w - 24) / B.n, ty = B.y + 12, th = B.h - 24, tt = ptw(t);
  for (let i = 0; i < B.n; i++) { const tx = B.x + 12 + i * tw, s0 = OD.spin + i * 0.04, l0 = OD_LAND[i], spinning = tt >= s0 && tt < l0;
    const ch = tt < s0 ? OD_OLD[i] : tt >= l0 ? OD_NEW[i] : '0123456789$'[Math.floor(Math.abs(Math.sin(i * 12.9898 + Math.floor(tt * 15) * 78.233) * 43758.5453) % 1 * 11)];
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, tw - 6, th);
    if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
    if (spinning) { const f = (tt * 15 + i * 0.37) % 1; c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * 0.5 * f, tw - 6, th * 0.5 * (1 - f)); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); } }
const odStar = (c, x, y, r, sd, col = PB.marigold) => mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, col, { seed: sd, dx: 1, dy: 1, lw: 2.4 });
function odSpark(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) odStar(c, x, y, r * s, 6360 + i); }); }
// the crowd under the board: backs of heads across the bottom of the frame (screen pixels), arms up on the hit; two phones go up after it
const OD_HEADS = [[150, '#2B1E1A', '#F26B5B', 1], [430, '#7A5236', '#9B8BC4', 0], [720, '#1E1717', '#3C4A6B', 0], [1210, '#A39A92', '#2B2B33', 2], [1490, '#6B4A2E', '#8FD1B0', 0], [1770, '#C98A3A', '#F7B32B', 0]];
function odHeads(c, t) { const tc = twos(t);
  OD_HEADS.forEach(([x, hairC, topC, ph], i) => { const d = tc - OD.hit - i * 0.04, up = d > 0 && d < 1.3 ? Math.sin(clamp(d / 0.25) * Math.PI / 2) * (1 - E(clamp((d - 1.0) / 0.3))) : 0,
      hop = d > 0 && d < 0.9 ? -38 * Math.abs(Math.sin(d / 0.9 * Math.PI * 2)) : 0, bob = 4 * Math.sin(tc * 2.1 + i * 1.7), y = 1010 + hop + bob, sd = 6370 + i * 6;
    // a phone raised on "values" (i = 1) / "Anthropic" (i = 3), held up to the end of the view
    const pt = ph === 1 ? OD.ph1 : ph === 2 ? OD.ph2 : null, pu = pt != null ? E(clamp((tc - pt) / 0.25)) : 0;
    const arm = (sx, ex, ey, skin) => { mshape(c, q => capsule(q, sx, y + 70, ex, ey, 20, 16), topC, { seed: sd + 1 + (sx > x), dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(ex, ey, 17, 0, 7), '#E0A27E', { seed: sd + 3 + (sx > x), dx: 1, dy: 1, lw: 2.4 }); };
    if (up > 0.02) { arm(x - 70, x - 70 - 30 * up, y + 70 - 190 * up); arm(x + 70, x + 70 + 30 * up, y + 70 - 190 * up); }
    else if (pu > 0.02) { const ex = x + 60, ey = y + 70 - 200 * pu; arm(x + 70, ex, ey); at(c, ex, ey - 10, 1.3, q => { mshape(q, p => rrect(p, -14, -56, 28, 58, 6), PT.slate, { seed: sd + 5, dx: 1, dy: 1, lw: 2.4 }); q.save(); q.fillStyle = PB.teal; q.fillRect(-8, -50, 16, 40); q.restore(); });
      const fl = (tc - pt - 0.25) / 0.2; if (fl > 0 && fl < 1) { c.save(); c.globalAlpha = 1 - fl; c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(ex, ey - 80, 14 + 34 * fl, 0, 7); c.fill(); c.restore(); } }
    mshape(c, q => q.ellipse(x, y + 120, 130, 70, 0, 0, 7), topC, { seed: sd, dx: 2, dy: 1, lw: 3 });                           // shoulders
    mshape(c, q => q.arc(x, y, 66, 0, 7), hairC, { seed: sd + 4, dx: 2, dy: 1, lw: 3 }); });                                     // the back of the head
}

// ---------- clock_noon: the tower's entrance (own drawing, the tower's morning glass), a clock over sliding doors, the queue pours in ----------
const OD_GLASS = '#AFC3D1', OD_DOOR = { x0: 760, x1: 1160, top: 420, bot: 880 }, OD_V = 430;
// the queue: lead odS2, then odS1, odW1, then a second wave walking in from the left (odW2, odW3), 230 px apart, all start together on "noon" and walk at OD_V px/s into the doorway (and behind its right wall)
const OD_Q = [['odS2', 630, 425, 'l'], ['odS1', 400, 420, 'r'], ['odW1', 170, 430, null], ['odW2', -60, 415, 'r'], ['odW3', -290, 425, null]];
// a stone column of the facade in the foreground, left: the rest of the queue (odW1..3) waits behind it and walks out from behind it
const OD_COL = { x0: 90, x1: 290 };
function odQ(i, t) { const [k, x0, H] = OD_Q[i], x1 = 1320, wk = walkAt(t, { x0, x1, t0: OD.go, t1: OD.go + (x1 - x0) / OD_V, H, stride: H * 0.45 }), u = clamp((wk.x - 820) / 340);
  return { k, x: wk.x, y: 912 - 44 * u + wk.bob, H: H * (1 - 0.06 * u), ph: wk.ph, rot: wk.rot, moving: wk.moving, shown: wk.x < OD_DOOR.x1 + 70 }; }
const odGone = i => { const [, x0] = OD_Q[i]; return OD.go + (OD_DOOR.x1 + 70 - x0) / OD_V; };
function odFacade(c, x0, x1, sd) { c.save(); c.beginPath(); c.rect(x0, ROOM.top, x1 - x0, OD_DOOR.bot + 4 - ROOM.top); c.clip();
  mshape(c, q => q.rect(x0 - 10, ROOM.top, x1 - x0 + 20, OD_DOOR.bot + 4 - ROOM.top), OD_GLASS, { seed: sd, line: false });
  hair(c, q => { for (let x = 120; x < 1840; x += 160) { q.moveTo(x, 160); q.lineTo(x, OD_DOOR.bot - 6); } q.moveTo(ROOM.x0, 400); q.lineTo(ROOM.x1, 400); }, sd + 1, { ink: 'rgba(255,255,255,0.6)', lw: 2 });
  c.globalAlpha = 0.28; c.fillStyle = '#FBE0C8'; for (const sx of [300, 1380]) { c.beginPath(); c.moveTo(sx, ROOM.top); c.lineTo(sx + 160, ROOM.top); c.lineTo(sx + 40, OD_DOOR.bot); c.lineTo(sx - 120, OD_DOOR.bot); c.closePath(); c.fill(); }   // morning light
  c.restore(); }
function odLeaf(c, x, sd) { mshape(c, q => q.rect(x, OD_DOOR.top + 6, 200, OD_DOOR.bot - OD_DOOR.top - 6), 'rgba(214,236,246,0.55)', { seed: sd, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(x + 20, OD_DOOR.top + 60); q.lineTo(x + 60, OD_DOOR.top + 20); }, null, { seed: sd + 1, lw: 2, col: '#FFFFFF' }); }
function odEntrance(c, t) { const tc = twos(t), D = OD_DOOR, op = E(clamp((t - OD.door) / 0.45));
  paperB(c, 8); spiral(c);
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, D.bot - ROOM.top), OD_GLASS, { seed: 6340 });
  odFacade(c, ROOM.x0, D.x0, 6341);
  mshape(c, q => q.rect(D.x0, D.top, D.x1 - D.x0, D.bot - D.top), '#4A5468', { seed: 6343 });                                  // the lobby, dim
  mshape(c, q => q.rect(D.x0 + 120, D.top + 60, 160, 90), '#FBE0C8', { seed: 6344, dx: 2, dy: 1, lw: 2 });                     // a lit sign-less panel inside
  mshape(c, q => { q.moveTo(D.x0, D.bot - 40); q.lineTo(D.x1, D.bot - 40); }, null, { seed: 6345, lw: 2.4, col: '#2E2E36' });
  odFacade(c, D.x1, ROOM.x1, 6347);
  pavement(c, D.bot, 6346);
  PROPS.clock(c, 960, 240, 145, { time: t < OD.tick ? 11 + 49 / 60 : 11 + 50 / 60, seed: 6350 });
  mshape(c, q => q.rect(D.x0 - 18, D.top - 22, D.x1 - D.x0 + 36, 24), '#6E7480', { seed: 6351, dx: 2, dy: 1 });               // the door header (no words)
  odLeaf(c, lerp(D.x0, D.x0 - 200, op), 6352);                                                                                     // the left leaf slides left
  mshape(c, q => q.rect(D.x0 - 26, D.top - 2, 26, D.bot - D.top + 2), '#6E7480', { seed: 6354, dx: 1, dy: 1 });                  // the left jamb (behind the queue: they walk past it)
  // the queue: drawn in front of the left wall and the doorway, then hidden by the right wall as they go in
  c.save(); c.beginPath(); c.rect(0, 0, D.x1, 1080); c.clip();
  for (let i = OD_Q.length - 1; i >= 0; i--) { const w = odQ(i, tc); if (!w.shown || !castOn(w.k)) continue; const hand = OD_Q[i][3];
    const o = { x: w.x, y: w.y, H: w.H, f: 1, expr: w.moving ? 'excited' : 'smirk', pose: 'hang', look: 0.5, walk: w.ph, rot: w.rot, shadow: [w.H * 0.16, w.H * 0.024] };
    if (hand) { const [hx, hy] = handOf(w.k, o, hand); PROPS.briefcase(c, hx, hy + 44, { s: 0.5, seed: 6330 + i * 3, col: w.k === 'odS2' ? '#8A3B22' : PT.wood }); }
    castFig(c, w.k, o, SEED[w.k], tc); }
  c.restore();
  mshape(c, q => q.rect(OD_COL.x0, ROOM.top - 40, OD_COL.x1 - OD_COL.x0, 1200), '#C9CED6', { seed: 6357, dx: 2, dy: 1, lw: 3 });         // the foreground column
  mshape(c, q => q.rect(OD_COL.x0 + 28, ROOM.top - 40, 30, 1200), '#E4E8EE', { seed: 6358, line: false });
  mshape(c, q => q.rect(D.x1, D.top - 2, 26, D.bot - D.top + 2), '#6E7480', { seed: 6353, dx: 1, dy: 1 });                       // the right jamb
  odLeaf(c, lerp(D.x1 - 200, D.x1 + 26, op), 6356); }                                                                              // the right leaf slides right
const odQPpl = t => OD_Q.map((q, i) => odQ(i, twos(t))).filter(w => w.shown && w.x - 0.24 * w.H >= OD_COL.x1 && w.x + 70 < OD_DOOR.x1).map(w => P2(w.x, w.y, w.H, w.k));

// ---------- value_2t: the host outside the wide on a step-stool, RIGHT (p5_seriesH.js value_965's stool + A-entry trick, copied under od) ----------
// The kit's B pop-up only springs from the bottom edge, so (as p5) the host is an 'A' entry whose x / y follow odHT (the view's time, set by the view's
// drawing just before hostOutside draws him). He springs up with the stool already on its top step (no climb: the strip has to go on before the ledger
// writes at T2T + 0.3), holds the strip's right end while it unrolls left, then his pen follows the ledger's write-on; the stool bounces on the hit
// and on "Trillion.". His head stays under the strip (y >= 200): no hop upward.
let odHT = 0;
const OD_ST = { x0: 1235, x1: 1405, top: 655, low: 800 }, OD_FX = 1320, OD_HH = 600;
const OD_HO = { tIn: 0.02, strip: [0.1, 0.3], wr: [0.3, 0.3 + 18 / 28], whoa: odTril[1] + 0.3 - OD.v0, hit: OD.hit2 - OD.v0, tr: OD.tril2 - OD.v0 };
const odBounce = d => 16 * Math.max(0, Math.sin(clamp((d - OD_HO.hit) / 0.3) * Math.PI)) + 12 * Math.max(0, Math.sin(clamp((d - OD_HO.tr) / 0.3) * Math.PI));
const odRise = d => (1 - springIn(d - OD_HO.tIn)) * 760 + odBounce(d);
const odHostFeet = d => [OD_FX, OD_ST.top + odRise(d)];
// pen on the strip's left end (he holds it while it unrolls right), then it chases the write-on until his arm runs out of reach: the number outruns him
function odAim(d) { if (d < OD_HO.wr[0] + 0.08) return [1470, 168]; const u = clamp((d - OD_HO.wr[0] - 0.08) / (OD_HO.wr[1] - OD_HO.wr[0])); return [lerp(1470, 1880, u), lerp(168, 160, u)]; }
function odStool(c, t) { if (!R_().host) return; const off = odRise(t - OD.v0); if (off > 900) return;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(0, off); const S = OD_ST, W = '#C9A27A';
  mshape(c, q => { q.moveTo(S.x0 + 14, S.top); q.lineTo(S.x0 + 40, S.top); q.lineTo(S.x0 + 40, 1110); q.lineTo(S.x0 + 14, 1110); q.closePath(); }, W, { seed: 5210, dx: 1, dy: 1, lw: 2.8 });
  mshape(c, q => { q.moveTo(S.x1 - 40, S.top); q.lineTo(S.x1 - 14, S.top); q.lineTo(S.x1 + 74, 1110); q.lineTo(S.x1 + 46, 1110); q.closePath(); }, W, { seed: 5211, dx: 1, dy: 1, lw: 2.8 });
  mshape(c, q => rrect(q, S.x0, S.top, S.x1 - S.x0, 22, 5), '#B5885E', { seed: 5212, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => rrect(q, S.x0 + 40, S.low, S.x1 + 44 - S.x0 - 40, 20, 5), '#B5885E', { seed: 5213, dx: 2, dy: 1, lw: 3 }); c.restore(); }
Object.assign(HOSTS, {
  value_2t: { kind: 'A', get x() { return odHostFeet(odHT - OD.v0)[0]; }, get y() { return odHostFeet(odHT - OD.v0)[1]; }, H: OD_HH, f: 1,
    aim: [1470, 168], aimScreen: t => odAim(t - OD.v0), look: OD.v0 + 0.45, lookKind: 'writes-it',
    keys: [[0, 'shocked', 'AIM'], [OD_HO.whoa, 'shocked', 'whoa1'], [OD_HO.hit, 'excited', 'whoa1']],   // one-hand whoa: the back hand stays down, clear of the board's right end
    lookAt: tc => tc < OD.v0 + OD_HO.whoa ? 0.85 : 0.55, keep: [[700, 300, 1220, 410, 'the board'], [1060, 598, 1240, 684, 'the sticker']] } });

// ---------- the counter: H's paper strip under it (KEPT to the part's end) + a coral ring and sparkle round $2,010,000,000,000 (faded at T18T) ----------
// The strip is drawn over the ledger, so the ledger is drawn again on top of it (LAYOUT off for that pass: no second 'counter' box for CHECK_LAYOUT).
const OD_SL = { x0: 1452, x1: 1896, y0: 114, y1: 192 };
function odTab(c, t, t0, x, y, rot, sd) { popIn(c, t, t0, x, y, q => { q.rotate(rot); mshape(q, p => p.rect(-24, -13, 48, 26), 'rgba(205,214,224,0.8)', { seed: sd, dx: 1, dy: 1, lw: 2 }); }, { dur: 0.2 }); }
LEDGER_FX.push((c, t) => { const d = t - OD.v0; if (d < OD_HO.strip[0]) return; const S = OD_SL, u = E(clamp((d - OD_HO.strip[0]) / (OD_HO.strip[1] - OD_HO.strip[0]))), xr = lerp(S.x0 + 40, S.x1, u);
  mshape(c, q => { q.moveTo(S.x0, S.y0); q.lineTo(xr, S.y0 + 2); q.lineTo(xr, S.y1 - 2); q.lineTo(S.x0, S.y1); q.closePath(); }, '#FFF6D8', { seed: 6380, dx: 2, dy: 1, lw: 2.6 });
  odTab(c, t, OD.v0 + 0.12, S.x0 + 12, S.y0 + 10, -0.35, 6381); odTab(c, t, OD.v0 + OD_HO.strip[1], S.x1 - 10, S.y1 - 10, -0.3, 6382);
  const L0 = LAYOUT; LAYOUT = null; try { ledger(c, t, LED, { x: ledX(t) }); } finally { LAYOUT = L0; }
  const f = 1 - clamp((t - T18T) / 0.25); if (f <= 0) return; c.save(); c.globalAlpha = f;
  circleOn(c, t, OD.hit2, LEDX_18, 150, 212, 44, { seed: 6383, lw: 7 }); c.restore();
  odSpark(c, t, OD.hit2 + 0.08, [[LEDX_18 - 226, 104, 22], [LEDX_18 + 190, 98, 14], [LEDX_18 - 40, 214, 18]]); });

// ---------- the views ----------
Object.assign(VIEWS, {
  // the next morning, a low wide that rises (HARD CUT from G's night wide at 1.03: a clear size change); the date on "next"; the sleeper gag on the left
  tower_morning: { mv: LEVEL.low([1.4, 960, 620]), draw: (c, t) => { odTower(c, t, cc => odCrowd(cc, t, OD_ALL));
    odScr(c, q => swipeLabel(q, t, odNext[1], 64, 84, 'NOVEMBER 19, 2026', { size: 52, seed: 6301 })); }, ppl: odPpl(OD_ALL), touch: [['odC1', 'odC3']] },
  // the entrance insert: the clock ticks to 11:50 on "noon", the doors slide open, the queue pours in (a slow pan with them)
  clock_noon: { mv: { a: [1.2, 940, 520], b: [1.2, 990, 520] }, draw: odEntrance, ppl: odQPpl },
  // close on the wrap board: the spin, THE BIG BEAT (a jolt), the crowd's arms up across the bottom of the frame
  board_111: { mv: { a: [2.5, 960, 366], b: [2.56, 960, 368], hits: [[OD.hit + 0.01, 9]] }, draw: (c, t) => { odTower(c, t, cc => { odBoardSpin(cc, t); odSpark(cc, t, OD.hit + 0.04, [[690, 300, 26], [1232, 306, 22], [960, 284, 18], [728, 418, 16], [1196, 414, 20]]); });
    odScr(c, q => odHeads(q, t)); } },
  // the whole tower again, hand-held, a jolt on the hit; the host on his stool RIGHT; 2 TRILLION slaps on "Two." over the sky, left
  value_2t: { mv: { a: [1.0, 960, 540], b: [1.03, 960, 528], hand: 1.4, hits: [[OD.hit2 + 0.01, 6]] }, draw: (c, t) => { odHT = t; odTower(c, t, cc => odCrowd(cc, t, OD_LEFT)); odStool(c, t);
    odScr(c, q => cue(q, t, OD.two, '2 TRILLION', 380, 98, { size: 70, seed: 6302 })); }, host: true, ppl: odPpl(OD_LEFT), touch: [['odC1', 'odC3']] } });
B_FOCUS.clock_noon = [815, 95, 1105, 385, 'the clock'];

// ---------- sounds: every visible action, nothing else (no bed: G's road-traffic runs on to V1('value_2t')) ----------
// Big beat: board_111 OD.hit = "fifty." end + 0.45 (214.82; "That" at 214.97): the last tile lands ('drum-impact-subtle' dry low + 'key-single'),
// sparkles, the crowd's arms go up with an "ahh". value_2t's hit sits in the 0.41 s gap between "trillion." and "Two." (only ~0.2 s after the word).
EVENT_BLOCKS.push((add, ev, S) => {
  // tower_morning: the date tag, the watch, the tie, the photo, the point, the suits; the gag (~8 dB under): snores, the elbow, the wake-up gasp
  add(odNext[1], S.badge, -14); add(OD.watch + 0.02, 'sweep-small', -30); add(OD.tie + 0.03, 'sweep-small', -32);
  add(OD.m0 + 0.45, 'snore-man', voxGain('snore-man', -34)); add(OD.m0 + 1.75, 'snore-man', voxGain('snore-man', -34));
  add(OD.photo + 0.02, 'sweep-small', -32); add(OD.snap, 'camera-shutter', -30); add(OD.point, 'sweep-small', -28); add(OD.raise + 0.04, 'sweep-small', -32);
  add(OD.turn, 'sweep-small', -32); add(OD.nudge, 'quick-swoosh-accent', -30); add(OD.wake, 'sweep-small', -26); add(OD.wake + 0.05, 'gasp-male', voxGain('gasp-male', -32));
  add(OD.wake + 0.2, 'sweep-small', -32); add(OD.nod + 0.05, 'sweep-small', -32);
  // clock_noon: the minute hand ticks, the doors slide, the queue's steps
  add(OD.tick, 'wall-clock-tick', -18); add(OD.door, 'heavy-sliding-door', -26);
  OD_Q.forEach((q, i) => { const t0 = OD.go + Math.max(0, (OD_COL.x1 - 60 - q[1]) / OD_V), t1 = Math.min(odGone(i), V1('clock_noon')), dist = (t1 - t0) * OD_V; if (t1 > t0 + 0.2) ev.push(...stepEvents(t0, t1, dist, { stride: q[2] * 0.45, gain: -30 - i })); });
  // board_111: the tiles spin, '$111' lands on "eleven", '.5' land, THE HIT, the crowd, two phones
  add(OD.spin, 'slot-machine-wheel', -24); OD_LAND.slice(0, 4).forEach(l => add(l - 0.005, 'key-single', -20)); add(OD.eleven + 0.45, 'slot-machine-wheel', -27);
  add(OD_LAND[4] - 0.005, 'key-single', -19); add(OD_LAND[5] - 0.005, 'key-single', -18);
  add(OD.hit, 'drum-impact-subtle', -10); add(OD.hit, 'key-single', -14); add(OD.hit + 0.04, 'sparkle-arcade', -24);
  add(OD.hit + 0.03, 'sweep-small', -20); add(OD.hit + 0.08, 'vox-ahh', voxGain('vox-ahh', -26));
  add(OD.ph1 + 0.02, 'sweep-small', -30); add(OD.ph1 + 0.25, 'camera-shutter', -28); add(OD.ph2 + 0.02, 'sweep-small', -30); add(OD.ph2 + 0.25, 'camera-shutter', -30);
  // value_2t: the host + stool spring up, the strip unrolls and is taped (the ledger's write squeak is p6.js's), the shocked whoa, THE HIT, the cue,
  // the crowd cheers, the stool bounces again on "Trillion."
  const v = OD.v0; add(v + 0.03, 'whoosh-air', -12); add(v + 0.06, 'wood-porch-step', -24); add(v + OD_HO.strip[0], 'paper-slide', -14);
  add(v + 0.12, 'paper-flick', -20); add(v + OD_HO.strip[1], 'paper-flick', -20); add(OD.v0 + 0.22, 'sweep-small', -30);
  add(v + OD_HO.whoa, 'sweep-small', -22);
  add(OD.hit2, 'drum-impact-subtle', -14); add(OD.hit2 + 0.01, S.write, -16); add(OD.hit2 + 0.02, 'wood-porch-step', -22); add(OD.hit2 + 0.1, 'sparkle-magic', -22);
  ev.push(...cueEvents([{ t: OD.two, kind: 'slap' }]));
  ev.push(...reactEvents(OD_LEFT.flatMap(k => OD_P[k].re.filter(r => r[0] === 'cheer'))));
  add(OD.tril2, 'wood-porch-step', -24); });

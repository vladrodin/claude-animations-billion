// kit_b demo: every §5 marker graphic, the 5-row ledger with the host's 4 counter reactions, a page slide and a page turn,
// then the place kit (places.js): each of the 17 places with the host and a cast member standing in it, shot with the camera kit
// (a wide, then a close-up / over-the-shoulder / insert / two-shot with handheld, low/high angle, whip or shake; page slides between);
// an entry's 7th item, anim(d) (d = seconds into the shot), returns options that change over the shot (vault, flip board, truck...).
// Not a video of the channel: a test page for the kit (render stills with kit_b/render.py demo/demo.html --stills ...).
const VO = {};
// the places: [place, options, cast 2 key, its mark, [expr, pose], cast key, its mark, [expr, pose], anim(d), words (options that blank the
// place's words, for the host's cover check)]. The host is NOT inside the places any more (owner, 26 Nov: he presents from outside, big,
// PIPELINE_HOST.md §6b): two cast members stand in each place, and the host is a paper cut-out over 8 of the wides (HOST below).
// anim(d): d = seconds since a 2.4 s wide would have started, so the story moment lands 0.3–0.9 s into the second shot whatever the wide's length.
const PL = [['office', { door: 'R&D', lifeOff: 4.9 }, 'founder', 'board', ['grin', 'hips'], 'engineer', 'desk1', ['thinking', 'type'], null, { door: ' ' }],
  ['street', { lifeOff: 10.6, signs: ['CAFE', 'BANK', 'BOOKS'] }, 'founder', 'left', ['excited', 'present'], 'intern', 'right', ['excited', 'wave']],
  ['stage', { screen: 'DEMO DAY', logo: 'KEYNOTE', crowd: true }, 'investor', 'right', ['smirk', 'crossed'], 'founder', 'podium', ['excited', 'pointup'], null, { screen: ' ', logo: ' ' }],
  ['bank', { name: 'FIRST BANK', lifeOff: 3 }, 'intern', 'customer', ['thinking', 'chin'], 'banker', 'teller2', ['smirk', 'hips'], d => ({ vault: E((d - 2.7) / 0.8) }), { name: ' ' }],
  ['lab', { lifeOff: 3.2 }, 'founder', 'mid', ['excited', 'present'], 'engineer', 'bench1', ['thinking', 'chin']],
  ['courtroom', { seal: 'COURT' }, 'reporter', 'lawyerL', ['thinking', 'chin'], 'investor', 'judge', ['deadpan', 'crossed'], null, { seal: ' ', notice: ' ' }],
  ['newsroom', { lifeOff: 4.8, headline: '$2 TRILLION?', ticker: 'MARKETS UP · CHAIRS STILL AT ZERO' }, 'banker', 'right', ['shocked', 'whoa'], 'reporter', 'anchor1', ['excited', 'present']],
  ['boardroom', { locked: true }, 'founder', 'right', ['thinking', 'chin'], 'investor', 'head', ['deadpan', 'crossed'], d => ({ tags: clamp(Math.floor((d - 2.6) / 0.2), 0, 7) }), {}],
  ['trading', { label: 'VALUE', tv: 'NEWS', door: 'EXIT', traders: [1, 2] }, 'intern', 'door', ['excited', 'present'], 'banker', 'trader1', ['excited', 'cheer'], d => ({ board: d < 2.9 ? '$18B' : '$61.5B', flipAt: PLX(8) + 2.9, tone: d < 2.9 ? 'red' : 'green' })],
  ['govroom', { screen: 'BRIEFING' }, 'engineer', 'footL', ['thinking', 'chin'], 'investor', 'head', ['deadpan', 'hips'], null, { screen: ' ' }],
  ['corridor', { lifeOff: 2.4, labels: { 6: 'ONLINE' } }, 'founder', 'near', ['excited', 'hips'], 'engineer', 'mid', ['thinking', 'chin'], d => ({ off: d > 3.1 ? [6] : [] }), { labels: { 6: ' ' } }],
  ['exchange', { lifeOff: 8.0 }, 'banker', 'left', ['smirk', 'hips'], 'founder', 'tableR', ['shocked', 'whoa'], d => ({ red: clamp((d - 2.6) / 1.4) })],
  ['tower', { time: 'night', ticker: 'MARKETS OPEN', lifeOff: 15.4 }, 'founder', 'left', ['excited', 'present'], 'reporter', 'right', ['excited', 'cheer'], d => ({ board: '$83.00', flipAt: PLX(12) + 0.3, sticker: d > 3.3 ? '$83' : null, stickerPop: d > 3.3 ? 0.3 * clamp(1 - (d - 3.3) / 0.15) : 0 })],
  ['serverhall', { lifeOff: 1.6, sign: 'LOADING', racks: 0.3 }, 'reporter', 'left', ['thinking', 'chin'], 'intern', 'mid', ['excited', 'pointup'], d => ({ door: clamp((d - 2.5) / 0.6), truck: clamp((d - 3.0) / 1.2) })],
  ['studio', {}, 'intern', 'right', ['grin', 'hips'], 'engineer', 'desk', ['grin', 'type'], null, {}],
  ['forum', { title: 'TOP POSTS', rate: 20 }, 'founder', 'left', ['excited', 'present'], 'intern', 'right', ['confused', 'shrug']],
  ['officefront', { lifeOff: 4.0, door: 'OPEN 9-5' }, 'founder', 'crowd2', ['excited', 'present'], 'reporter', 'crowd5', ['excited', 'wave']]];
// timing (owner, 26 Nov: page 2 went by too fast to read): every view holds >= 2 s, each bubble/mark is readable >= 1.2 s before the next
const P1E = 7.0, P2A = P1E + 0.24, P2E = 11.0, P3A = P2E + 0.6;            // page 1 end, page 2 start/end, chapter page start
const B2 = { say: P2A + 0.3, think: P2A + 1.5, ex: P2A + 2.6, label: P2A + 2.9 };   // page 2's bubble, thought, !?, label
// each place: a wide (A, 2.4 s, or longer when the host presents it) then a hard cut to a second framing (B, 2.4 s), with the camera kit's
// moves (stage.js MOVE + places.js frameOf): rules-2d STAGING, >= 40% active moves, never 4+ identical pushes, >= 5 framings. A change of
// place is a page slide, or a whip-pan straight into the wide (WHIP). CAMS[i] = [A move, B move] for place i.
const PL0 = P3A + 2.0, PLB = 2.4, PLS = 0.24, WHIP = [6, 11, 16];               // places start, second-shot length, page slide, places entered by a whip
// the host over the wides (§6b): E walk-on, A corner, B pop-up, C side tap; on the side with room, away from the focus; lines as subtitles
const HOST = {
  0: { kind: 'E', dur: 5.2, walk: { from: -560, to: 290, inDur: 1.0, outAt: 4.1, outDur: 0.9, H: 1150, face: 1 }, y: 1640, aim: [1000, 560],
    keys: [[0, 'grin', 'hang'], [1.0, 'excited', 'AIM'], [2.6, 'grin', 'present'], [4.0, 'smirk', 'hang']], lines: [[1.1, 2.4, 'Welcome to the office.'], [2.6, 4.0, 'Two people. One desk.']] },
  2: { kind: 'A', dur: 4.5, x: 270, y: 1560, H: 1100, f: 1, aim: [1380, 560], keys: [[0, 'smirk', 'present'], [1.6, 'excited', 'AIM'], [3.4, 'grin', 'pointup']],
    lines: [[0.2, 1.5, 'Demo day.'], [1.8, 3.4, 'All eyes on the podium.']], keep: [[560, 230, 1360, 630, 'the screen']] },
  3: { kind: 'B', dur: 4.4, x: 500, y: 1610, H: 900, f: 1, tIn: 0.15, tOut: 3.7, aim: [1590, 430], keys: [[0, 'excited', 'hang'], [0.5, 'excited', 'AIM'], [2.4, 'grin', 'bigshow'], [3.5, 'smirk', 'hang']],
    lines: [[0.6, 2.2, 'Then the bank said yes.'], [2.4, 3.5, 'Five million.']], keep: [[1380, 240, 1760, 620, 'the vault']] },
  5: { kind: 'C', dur: 5.2, x: 300, y: 1640, H: 1200, f: 1, tapAt: 1.7, tap: [598, 745], tapWho: 'reporter',
    keys: [[0, 'smirk', 'hips'], [1.1, 'grin', 'TAP'], [2.5, 'laughing', 'chest'], [3.8, 'smirk', 'hips']], lines: [[0.1, 1.3, 'And this reporter?'], [2.5, 4.0, 'She wanted it all back.', { after: 1.75 }]] },
  7: { kind: 'A', dur: 4.5, x: 270, y: 1560, H: 1100, f: 1, aim: [960, 560], keys: [[0, 'smirk', 'present'], [1.5, 'excited', 'AIM'], [3.3, 'grin', 'hips']],
    lines: [[0.2, 1.6, 'Seven chairs.'], [1.9, 3.5, 'One person holds the keys.']] },
  9: { kind: 'E', dur: 5.2, walk: { from: 2480, to: 1630, inDur: 1.0, outAt: 4.1, outDur: 0.9, H: 1150, face: -1 }, y: 1640, aim: [960, 470],
    keys: [[0, 'grin', 'hang'], [1.0, 'excited', 'AIM'], [2.6, 'smirk', 'present'], [4.0, 'smirk', 'hang']], lines: [[1.1, 2.4, 'Then, a meeting.'], [2.6, 4.1, 'At the head of the table.']] },
  10: { kind: 'B', dur: 4.4, x: 1460, y: 1610, H: 900, f: -1, tIn: 0.15, tOut: 3.7, aim: [700, 470], keys: [[0, 'excited', 'hang'], [0.5, 'thinking', 'AIM'], [3.5, 'smirk', 'hang']],
    lines: [[0.6, 2.2, 'Watch the screens.'], [2.3, 3.8, 'Keep an eye on that one.']], keep: [[100, 200, 700, 640, 'the screens']] },
  14: { kind: 'A', dur: 4.5, x: 270, y: 1560, H: 1100, f: 1, aim: [1000, 560], keys: [[0, 'smirk', 'present'], [1.5, 'excited', 'AIM'], [3.3, 'grin', 'pointup']],
    lines: [[0.2, 1.6, 'Even the studio.'], [1.9, 3.5, 'Recording every word.']] } };
const PA = i => HOST[i] ? HOST[i].dur : 2.4;                                    // the wide's length
const PLX = i => { let a = PL0; for (let k = 0; k < i; k++) a += PA(k) + PLB + (WHIP.includes(k + 1) ? 0 : PLS); return a; };   // start of place i's wide
const F = frameOf;
const CAMS = [
  [MOVE.push(F('office')), MOVE.ots(F('office', 'medium', 'board'), { ots: { key: 'engineer', side: 'r' } })],
  [MOVE.pan(F('street'), { d: 90 }), MOVE.hand(F('street', 'two', ['left', 'right']), { hand: 2 })],
  [MOVE.low(F('stage')), MOVE.push(F('stage', 'two', ['podium', 'right']))],
  [{ a: [1.0, 960, 540], b: [1.02, 960, 540], hand: 2 }, MOVE.push(F('bank', 'insert', 'vault'))],
  [MOVE.high(F('lab')), MOVE.pan(F('lab', 'two', ['mid', 'bench1']), { d: 50, dir: -1 })],
  [{ a: [1.025, 930, 540], b: [1.025, 990, 540] }, MOVE.push(F('courtroom', 'full', 'lawyerL'))],
  [MOVE.whip(F('newsroom')), MOVE.hand([1.6, 700, 470], { hand: 1.5 })],
  [MOVE.pull(F('boardroom')), MOVE.push(F('boardroom', 'insert', 'chairs'))],
  [MOVE.hand(F('trading'), { hand: 2.5 }), MOVE.push(F('trading', 'insert', 'board'))],
  [MOVE.high(F('govroom')), MOVE.push(F('govroom', 'two', ['footL', 'head']))],
  [MOVE.push(F('corridor')), MOVE.pan(F('corridor', 'insert', 'screens'), { d: 60 })],
  [MOVE.whip(F('exchange'), { whip: -1, a: [1.02, 930, 540], b: [1.02, 990, 540] }), MOVE.hand(F('exchange', 'close', 'tableR'), { hand: 3.5 })],
  [MOVE.low(F('tower')), MOVE.shake(F('tower', 'insert', 'sticker'), { hits: [] })],
  [MOVE.push(F('serverhall')), MOVE.push(F('serverhall', 'insert', 'door'), { b: [F('serverhall', 'insert', 'door')[0] * 1.03, 1660, 555] })],
  [MOVE.pan(F('studio'), { d: 80, dir: -1 }), MOVE.hand(F('studio', 'two', ['desk', 'right']), { hand: 2 })],
  [MOVE.high(F('forum')), MOVE.push(F('forum', 'insert', 'posts'))],
  [MOVE.whip(F('officefront')), MOVE.ots(F('officefront', 'medium', 'crowd2'), { ots: { key: 'reporter', side: 'r' } })]];
const SHOTS = [['p1', 0, P1E], ['slide', P1E, P2A], ['p2', P2A, P2E], ['turn', P2E, P3A], ['p3', P3A, PL0]];
PL.forEach((p, i) => { const a = PLX(i); if (i && !WHIP.includes(i)) SHOTS.push(['pslide' + i, a - PLS, a]); SHOTS.push(['plA' + i, a, a + PA(i)], ['plB' + i, a + PA(i), a + PA(i) + PLB]); });
CAMS[12][1].hits = [[PLX(12) + 3.3, 14]];                                    // the sticker slaps on the glass
const END = SHOTS[SHOTS.length - 1][2];
const LED = [{ v: '$0' }, { v: '$40,000', t: 0.6 }, { v: '$5,000,000', t: 1.8 }, { v: '$1.2 BILLION', t: 3.3 }, { v: '$900 MILLION', t: 4.8 }, { v: '$2,010,000,000,000', t: 5.3 }];
const REACT = [counterReaction('look', 0.6, { expr: 'smirk', pose: 'hips' }), counterReaction('double-take', 1.8, { expr: 'smirk', pose: 'hips' }),
  counterReaction('writes-it', 3.3, { expr: 'smirk', pose: 'hips' }), counterReaction('wince', 4.8, { expr: 'smirk', pose: 'hips' })];
const HKEYS = [[0, 'smirk', 'hips'], ...REACT.flatMap(r => r.keys)].sort((a, b) => a[0] - b[0]);
function page1(c, t) { const tc = twos(t); paperB(c, 2); spiral(c);
  header(c, t, 0.2, 'NOV 2021 · SAN FRANCISCO');
  mshape(c, cc => cc.rect(520, 360, 200, 150), PB.mint, { seed: 11 }); mtext(c, 'office', 620, 450, 40, null, { seed: 12 });
  arrowTag(c, t, 0.9, [260, 300], [520, 400], 'the office');
  numberOn(c, t, 1.2, '$5M', 1000, 420, 130, { circle: 0.45 });
  mtext(c, 'IDEA #1', 330, 640, 70, null, { seed: 13 }); scribbleOut(c, t, 2.0, [200, 570, 470, 660]);
  stamp(c, t, 2.6, 960, 680, 'SOLD');
  banner(c, t, 3.6, 900, 'THE BIG BET');
  exclaim(c, t, 4.0, 1260, 300, '?'); exclaim(c, t, 4.2, 1340, 290, '!');
  let o = { x: 1560, y: 1050, H: 560, ...act(HKEYS, tc), look: 0.3 }; for (const r of REACT) o = r.at(tc, o);
  shadowE(c, o.x, 1055, 130, 16, 0.12); drawFig(c, hostFig(o, tc, 1, 0), PB, 5);
}
function page2(c, t) { const tc = twos(t); paperB(c, 4); spiral(c);
  castFig(c, 'founder', { x: 520, y: 930, H: 440, ...act([[0, 'excited', 'present']], tc), look: 0.5 }, 41, tc);
  castFig(c, 'engineer', { x: 1150, y: 930, H: 450, expr: 'thinking', pose: 'chin', look: -0.4 }, 45, tc);
  bubble(c, t, B2.say, 820, 330, 'We need chairs.', [600, 520]);
  bubble(c, t, B2.think, 1430, 300, 'how many?', [1180, 500], { kind: 'think' });
  exclaim(c, t, B2.ex, 1250, 430, '!?');
  swipeLabel(c, t, B2.label, 300, 200, 'CHAIRS: 0', { rot: -0.04 });
}
function page3(c, t) { paperB(c, 6); spiral(c); header(c, t, P3A + 0.05, 'CHAPTER 2 · THE CHAIRS', { size: 72, x: 380, y: 520 }); }
// a place with its two cast members at their marks, facing each other (castOn / placeO let the host's cover check switch parts off)
function placePage(c, i, t, label = true) { const [name, o0, k2, m2, [e2, p2], ck, cm, [ce, cp], anim, noW] = PL[i], P = PLACES[name], tc = twos(t), a = PLX(i), h = HOST[i];
  const o = placeO({ ...o0, ...(anim ? anim(t - a - (PA(i) - 2.4)) : {}) }, noW || {}), [hx, hy, hH, hl] = P.spots[m2], [cx, cy, cH, cl] = P.spots[cm];
  const hf = cx > hx ? 1 : -1, typing = p => p === 'type', tap = (p, s) => typing(p) ? 0.012 * Math.max(0, Math.sin(tc * 23 + s)) : 0;
  let act2 = [[0, e2, p2]], jolt = 0;
  if (h && h.kind === 'C' && h.tapWho === k2) { const d = t - a; act2 = [[0, e2, p2], [a + h.tapAt + 0.05, 'shocked', 'whoa'], [a + h.tapAt + 0.9, 'fedup', 'crossed']]; jolt = d > h.tapAt && d < h.tapAt + 1 ? shake(d - h.tapAt, 10)[0] : 0; }
  const one = cc => castOn(k2) && castFig(cc, k2, { x: hx + jolt, y: hy, H: hH, f: hf, ...act(act2, tc), look: 0.5, tapL: tap(p2, 0), tapR: tap(p2, 1.7) }, 50 + i, tc);
  const two = cc => castOn(ck) && castFig(cc, ck, { x: cx, y: cy, H: cH, f: -hf, expr: ce, pose: cp, look: 0.5, tapL: tap(cp, 0), tapR: tap(cp, 1.7) }, 60 + i, tc);
  drawPlace(c, name, t, o, { far: cc => { if (hl === 'far') one(cc); if (cl === 'far') two(cc); }, near: cc => { if (hl === 'near') one(cc); if (cl === 'near') two(cc); } });
  if (label && R_().words) mtext(c, name.toUpperCase(), 140, 120, 46, null, { seed: 90 + i, align: 'left' }); }
const hostWins = i => HOST[i].lines.map(([x, y]) => [PLX(i) + x, PLX(i) + y]);
// the host over place i's wide (screen coordinates, after the camera)
function hostOn(c, i, t, sh) { const h = HOST[i], a = PLX(i), d = t - a, tc = twos(t), mv = CAMS[i][0], keys = name => atT(a, h.keys.map(k => k[2] === 'AIM' || k[2] === 'TAP' ? [k[0], k[1], name] : k));
  if (h.kind === 'E') { const w = walkOn(d, h.walk), ho = { x: w.x, y: h.y, H: h.walk.H, f: w.f, hop: w.hop, rot: w.rot };
    aimPose('aim' + i, ho, 'r', toScreen(mv, sh, t, ...h.aim)); return hostOver(c, { ...ho, ...act(keys('aim' + i), tc), look: w.f === h.walk.face ? 0.6 : -0.5 }, t, hostWins(i)); }
  if (h.kind === 'A') { const ho = { x: h.x, y: h.y, H: h.H, f: h.f }; aimPose('aim' + i, ho, 'r', toScreen(mv, sh, t, ...h.aim));
    const k1 = h.keys[1][0], k2 = h.keys[2][0]; return hostOver(c, { ...ho, ...act(keys('aim' + i), tc), rot: 0.04 * h.f * E((d - k1) / 0.4) * (1 - E((d - k2) / 0.4)), look: 0.6 }, t, hostWins(i)); }
  if (h.kind === 'B') { const ho = { x: h.x, y: h.y + (1 - popUp(d, h.tIn, h.tOut)) * 640, H: h.H, f: h.f }; aimPose('aim' + i, ho, 'r', toScreen(mv, sh, t, ...h.aim));
    return hostOver(c, { ...ho, ...act(keys('aim' + i), tc), look: 0.5 }, t, hostWins(i)); }
  if (h.kind === 'C') { const ho = { x: h.x, y: h.y, H: h.H, f: h.f }, sp = toScreen(mv, sh, t, ...h.tap), dip = d < h.tapAt ? 0 : 18 * Math.exp(-9 * (d - h.tapAt)) * Math.sin(20 * (d - h.tapAt));
    aimPose('tap' + i, ho, 'r', [sp[0], sp[1] + dip], 'point', 0.29);
    hostOver(c, { ...ho, ...act(keys('tap' + i), tc), rot: 0.05 * E((d - h.keys[1][0]) / 0.4) * (1 - E((d - h.keys[2][0]) / 0.4)), look: 0.6 }, t, hostWins(i));
    if (R_().host) tapBurst(c, t, a + h.tapAt, sp[0] + 10, sp[1] - 20); } }
// one place shot: the camera kit's move, the place, and the host over a wide that has one
function placeShot(c, i, B, sh, t, label = !B) { drawShot(c, CAMS[i][B ? 1 : 0], sh, t, q => placePage(q, i, t, label)); if (!B && HOST[i]) hostOn(c, i, t, sh); }
const PAGES = { p1: page1, p2: page2, p3: page3 };
function frame(c, t) { const sh = shotAt(SHOTS, t);
  if (sh[0] === 'slide') pageSlide(c, (t - P1E) / 0.24, a => page1(a, P1E), b => page2(b, P2A));
  else if (sh[0] === 'turn') pageTurn(c, E((t - P2E) / 0.6), a => page2(a, P2E), b => page3(b, P3A));
  else if (sh[0].startsWith('pslide')) { const i = +sh[0].slice(6), prev = SHOTS[SHOTS.indexOf(sh) - 1], next = SHOTS[SHOTS.indexOf(sh) + 1];   // the B shot slides out, the wide slides in
    pageSlide(c, (t - sh[1]) / PLS, a => placeShot(a, i - 1, true, prev, prev[2] - 0.001, false), b => placeShot(b, i, false, next, next[1])); }
  else if (sh[0].startsWith('pl')) { const i = +sh[0].slice(3), B = sh[0][2] === 'B'; placeShot(c, i, B, sh, t); }
  else { const [dx, dy] = stampShake(t, 2.6); c.save(); c.translate(dx, dy); withCam(c, camAt([[1, 960, 540], [1.03, 960, 540]], sh, t), cc => PAGES[sh[0]](cc, t)); c.restore(); } }
const SUBS = [[0.2, 2, 'Kit demo: every marker graphic'], [P3A + 0.2, PL0 + 1.0, 'Places: the host presents from outside'],
  [PLX(0) + PA(0) + 0.1, PLX(1) + 1.6, 'Camera kit: a wide, then a close-up, over-the-shoulder or insert'],
  ...Object.keys(HOST).flatMap(i => HOST[i].lines.map(([x, y, s]) => [PLX(+i) + x, PLX(+i) + y, s]))].sort((a, b) => a[0] - b[0]);
function draw(t) { drawVideo(X, t, { boil: BOIL_CALM, shots: SHOTS, frame, overlay: (c, tt) => tt < P1E && ledger(c, tt, LED), sharp: ['slide', ...SHOTS.filter(x => x[0].startsWith('pslide')).map(x => x[0])], subs: SUBS }); }
// sounds: the graphics page, slides, whips, the sticker; the host's steps, pop-ups and tap; each place's bed (PLACES[name].bed) under its two shots
function events() { const ev = [...ledgerEvents(LED), [2.72, SND.stamp, -6], [P1E - 0.02, SND.slide, -8], [P2E, SND.turn, -4],
  ...SHOTS.filter(x => x[0].startsWith('pslide')).map(x => [x[1] - 0.02, SND.slide, -8]), ...WHIP.map(i => [PLX(i) - 0.02, SND.swoosh, -8]), [PLX(12) + 3.3, SND.stamp, -10]];
  for (const k in HOST) { const h = HOST[k], a = PLX(+k);
    if (h.kind === 'E') ev.push(...stepEvents(a, a + h.walk.inDur, Math.abs(h.walk.to - h.walk.from), { stride: 270 }), ...stepEvents(a + h.walk.outAt, a + h.walk.outAt + h.walk.outDur, Math.abs(h.walk.to - h.walk.from), { stride: 270 }));
    if (h.kind === 'B') ev.push([a + h.tIn, 'whoosh-air', -12], [a + h.tOut, 'whoosh-air', -16]);
    if (h.kind === 'C') ev.push([a + h.tapAt, SND.badge, -10]); }
  // each bed levelled by its file's measured loudness (sound_lufs.js bedGain), so every room sits at the same quiet level
  const beds = PL.map(([name], i) => [PLACES[name].bed, i ? PLX(i) - (WHIP.includes(i) ? 0 : PLS) : PL0, PLX(i) + PA(i) + PLB, bedGain(PLACES[name].bed)]).filter(b => b[0]);
  return { events: ev, beds }; }

// the host's cover check (§6b): CHECK_COVER() in the page must return 0 rows for every host shot before the demo is shown
const shotOfId = id => SHOTS.find(s => s[0] === id);
const COVER = Object.fromEntries(Object.keys(HOST).map(k => { const i = +k, h = HOST[i], sh = shotOfId('plA' + i);
  return [i, { view: (c, t) => placeShot(c, i, false, sh, t), shot: sh, mv: CAMS[i][0], cast: [PL[i][2], PL[i][5]], keep: h.keep || [],
    allow: h.kind === 'C' ? [{ who: h.tapWho, from: PLX(i) + h.keys[1][0], to: PLX(i) + h.keys[2][0] }] : [] }]; }));
function CHECK_COVER(only) { const r = {}; for (const k in COVER) if (only == null || +only === +k) r[PL[k][0]] = coverCheck({ ...COVER[k], step: 0.2 }); return r; }

// people touching and host lines against the picture (checks.js): CHECK_CONTACT() and CHECK_LINES() must return 0 rows, like CHECK_COVER
// the second shot's focus where it is an insert (page coordinates; a background person must not cross it)
const B_FOCUS = { 3: [1440, 280, 1740, 590, 'the vault'], 7: [520, 560, 1400, 720, 'the chairs'], 8: [600, 290, 1320, 395, 'the board'],
  10: [100, 250, 700, 640, 'the screens'], 12: [880, 520, 1200, 680, 'the sticker'], 13: [1540, 380, 1840, 800, 'the loading door'], 15: [560, 220, 1360, 560, 'the posts'] };
function CHECK_CONTACT(only, step) { const r = {};
  for (const sh of SHOTS.filter(x => /^pl[AB]\d/.test(x[0]))) { const i = +sh[0].slice(3), B = sh[0][2] === 'B'; if (only != null && +only !== i) continue;
    const P = PLACES[PL[i][0]];
    r[sh[0] + ' ' + PL[i][0]] = contactCheck({ view: (c, t) => placeShot(c, i, B, sh, t, false), shot: sh, cast: [PL[i][2], PL[i][5]], step: step || 0.4,
      keep: B && B_FOCUS[i] ? [B_FOCUS[i]] : [], mv: CAMS[i][B ? 1 : 0], size: { [PL[i][2]]: P.spots[PL[i][3]][2], [PL[i][5]]: P.spots[PL[i][6]][2] } }); }
  return r; }
function CHECK_LINES() { const L = [];
  for (const k in HOST) { const i = +k, a = PLX(i); for (const [x, y, s, o] of HOST[i].lines) L.push({ t0: a + x, t1: a + y, text: s, within: [a, a + PA(i)], after: o && o.after != null ? a + o.after : null }); }
  for (const [x, y, s] of SUBS) if (!L.some(l => l.text === s)) L.push({ t0: x, t1: y, text: s });
  return lineCheck(L); }

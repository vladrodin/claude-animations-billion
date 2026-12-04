// Part 4 block D: SERIES E (slide:board_e .. tags_three), script shot a4_seriesE ({aim: awe}), script v2.3 / Kai's final voice:
// "Lawsuit or not, the money doesn't blink. By March 2025, investors value Anthropic at sixty-one and a half billion. That's more than
// triple the last price." Edit ONLY this file for these views; every top-level name starts with se. The trading floor (kit_b/places.js
// `trading`) = Part 3's floor (p3_street.js) with p4.js's traders tf1-4 (far row at TF_M, behind the far desk) and tfN (near, x 960).
// No background gag (awe), no emotion sound (the only gap long enough after the hit is 0.3 s), the host only over the wide tags_three.
//   board_e     the whole floor (hand-held): the board reads ANTHROPIC $18B. On "Lawsuit" a SUED stamp slams onto the news on the right TV;
//               F4 (under it) turns up to look, tfN turns and folds his arms; on "blink." F4 shrugs and tfN waves it off; the news is
//               swiped away by a green up-arrow; F4 types again. MARCH 2025 on "March"; the left TV's green line climbs a step. On
//               "investors" the whole floor looks up at the board, F2 points at it; on "Anthropic" the board's tiles start to rattle.
//   value_61    the board close (its figures fill the frame, no people): every tile spins from the cut; $ 6 1 . 5 lock in on
//               "sixty-one and a half"; the counter writes $61,500,000,000 (p4.js T61). BIG BEAT in the pause after "billion." (heard
//               60.95-61.28): the B and the blanks slam in together, the board jolts, a flash and a glint sweep it, three stars, the new
//               counter value is circled.
//   tags_three  the whole floor again (a push toward the board): the left TV flicks to a price-tag graphic and three $18 BILLION tags
//               drop in and stack up one on "more", "than", "triple", then ×3 writes beside them; the host pops up LEFT (B) under the
//               TV, looks at the board, shocked whoa on "triple", then points up at the tags; F1 and F2 turn to the TV, tfN jumps, F3
//               nods on "last price".
// Reusable floor code for blocks H and J: seFloor(c, t, o) (the place + the board + the traders + both TVs), seBoard (a split-flap
// board with a spin-and-lock flip), seTrader / sePaint (a trader with reactions), the far-row clip. Copy them under your prefix.

// ---------- the voice: every time below comes from these words (Kai's audio measured 30 Nov: "billion." is heard 60.55-60.95,
// silence 60.97-61.28, "That's" 61.30; "blink." heard to 55.05, silence to 55.72) ----------
const seA = 'a4_seriesE', seV0 = V0('board_e');
const seLaw = wd('Lawsuit', seV0 - 0.1), seBlink = wd('blink.', seLaw[1]), seMar = wd('March', seBlink[1])[1], seInv = wd('investors', seMar)[1];
const seAnt = wd('Anthropic', seInv)[1], seSix = T(seA, 'sixty-one and a half'), seHalf = wd('half', seSix)[1], seBil = wd('billion.', seHalf);
const seMore = T(seA, 'more than triple'), seThan = wd('than', seMore)[1], seTri = wd('triple', seThan), seLast = wd('last', seTri[1])[1];
const seK = {
  // board_e: the stamp on the news, F4 and tfN turn to it, the shrug + wave-off, the news swiped away, MARCH 2025, the chart's step,
  // the floor looks up, F2 points, the tiles rattle
  law: seLaw[1] + 0.15, f4up: seLaw[1] + 0.4, nTv: seLaw[1] + 0.65, shrug: seBlink[1] + 0.12, flick: seBlink[2] + 0.12, tvUp: seBlink[2] + 0.5,
  f4back: seBlink[2] + 0.75, nBack: seBlink[2] + 0.85, mar: seMar + 0.02, step: seMar + 0.75, inv: seInv + 0.08, pt2: seInv + 0.6,
  rattle: seAnt + 0.1,
  // value_61: the spin from the cut, the locks on the words, the designed hit in the pause after "billion." (heard end 60.95)
  spin: V0('value_61'), lock: [seSix + 0.17, seSix + 0.32, seSix + 0.55, seHalf + 0.06, seHalf + 0.22], hit: seBil[2] + 0.50,
  // tags_three: the TV flicks over, the three tags, ×3, the host's whoa on "triple", the reactions
  tv1: V0('tags_three') + 0.04, tags: [seMore + 0.06, seThan + 0.1, seTri[1] + 0.12], x3: seTri[2] + 0.05, whoa: seTri[1], last: seLast + 0.05 };

// ---------- the board: a split-flap board (places.js flipBoard's look) whose tiles spin through figures and lock one by one ----------
const SE_BD = { x: 560, y: 220, w: 800, h: 170, n: 10 }, SE_SPIN = '0123456789$.B';
// st(i) -> { ch, flap } for cell i: ch the figure shown, flap 0..1 the falling flap (0 = none)
function seBoard(c, t, st, o = {}) { const { x, y, w, h, n } = SE_BD, tw = (w - 24) / n, ty = y + 12, th = h - 24;
  mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: 1301 });
  for (let i = 0; i < n; i++) { const { ch, flap } = st(i), tx = x + 12 + i * tw;
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, tw - 6, th);
    if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = o.col ? o.col(i) : PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
    if (flap > 0) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * flap * 0.5, tw - 6, th * 0.5 * (1 - flap)); }   // the top flap falling over the figure
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); }
  mtext(c, o.label || 'ANTHROPIC', x + w / 2, y - 18, 40, null, { seed: 1302 }); }
// this block's board: $18B (twitching from the rattle), then every tile spins from the cut and locks on its word; B + blanks lock on the hit
const SE_OLD = '   $18B   ', SE_NEW = '  $61.5B  ', SE_LOCK = i => i >= 2 && i <= 6 ? seK.lock[i - 2] : seK.hit;
function seBoardState(t) { return i => {
  if (t < seK.spin) { if (t < seK.rattle) return { ch: SE_OLD[i], flap: 0 };
    const d = t - seK.rattle, k = Math.floor(d / 0.07), on = (k + i * 3) % 5 === 0, u = (d % 0.07) / 0.07;   // a few tiles twitch half a flap
    return { ch: SE_OLD[i], flap: on ? 0.55 + 0.45 * u : 0 }; }
  const L = SE_LOCK(i);
  if (t < L) { const d = t - seK.spin, k = Math.floor(d / 0.06); return { ch: SE_SPIN[(k * 7 + i * 5) % SE_SPIN.length], flap: (d % 0.06) / 0.06 }; }
  const d = t - L; return { ch: SE_NEW[i], flap: d < 0.1 ? d / 0.1 : 0 }; }; }
function seBoardHit(c, t) { const d = t - seK.hit; if (d < 0 || d > 0.8) return; const { x, y, w, h } = SE_BD;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  if (d < 0.18) { c.globalAlpha = 0.55 * (1 - d / 0.18); c.fillStyle = '#FFFFFF'; c.fillRect(x, y, w, h); c.globalAlpha = 1; }   // the flash as it slams
  const gx = x - 160 + (w + 320) * E(clamp(d / 0.38)); if (d < 0.4) { c.globalAlpha = 0.5; c.fillStyle = '#FFF6D8'; c.beginPath(); c.moveTo(gx, y); c.lineTo(gx + 70, y); c.lineTo(gx - 10, y + h); c.lineTo(gx - 80, y + h); c.closePath(); c.fill(); }   // a glint sweeps it
  c.restore();
  // three stars inside value_61's frame, clear of the counter's corner
  [[752, 196, 17], [1168, 200, 15], [960, 136, 13]].forEach(([sx, sy, r], i) => { const s = pop(clamp((d - 0.05 - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.45) / 0.25))); if (s > 0.02) seStar(c, sx, sy, r * s, 3560 + i); }); }
function seStar(c, x, y, r, sd, col = PB.marigold) { mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, col, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); }

// ---------- the TVs: the left one (big) a green market line, then (tags_three) the price-tag graphic; the right one (over F4) the news ----------
function seChart(t) { return (c, x, y, w, h) => { c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); const st = E(clamp((t - seK.step) / 0.3));
  const P = [0, 1, 2, 3, 4, 5, 6].map(i => [x + 24 + i * (w - 48) / 6, y + h * (0.78 - 0.1 * i) + (i % 2 ? -8 : 8)]);
  strokePart(c, P.slice(0, 6), 1, '#2F9E5B', 6); if (st > 0) strokePart(c, P.slice(5), st, '#2F9E5B', 6);   // one more step up on its beat
  const q = st >= 1 ? P[6] : P[5]; strokePart(c, [[q[0] - 20, q[1] + 4], q, [q[0] - 4, q[1] + 22]], 1, '#2F9E5B', 6); }; }
// a price tag lying sideways (point on the left, a hole): (cx, cy) its centre
function seTag(c, cx, cy, w, h, sd, text = '$18 BILLION') { mshape(c, q => { q.moveTo(cx - w / 2, cy); q.lineTo(cx - w / 2 + h * 0.42, cy - h / 2); q.lineTo(cx + w / 2, cy - h / 2); q.lineTo(cx + w / 2, cy + h / 2); q.lineTo(cx - w / 2 + h * 0.42, cy + h / 2); q.closePath(); }, CHEQUE, { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => q.arc(cx - w / 2 + h * 0.36, cy, 4.5, 0, 7), null, { seed: sd + 1, dx: 0, dy: 0, lw: 1.8 }); mtext(c, text, cx + h * 0.2, cy + 11, 33, PB.coral, { seed: sd + 2, lw: 1.3 }); }
function seTagsPic(t) { return (c, x, y, w, h) => { c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); const tw = 228, th = 54, cx = x + 12 + tw / 2;
  seK.tags.forEach((t0, i) => { if (t < t0) return; const slot = y + h - 10 - th / 2 - i * (th + 6), yy = lerp(y - th, slot, snapOut(clamp((t - t0) / 0.2))); seTag(c, cx, yy, tw, th, 3570 + i * 4); });
  writeOn(c, t, seK.x3, '×3', x + w - 38, y + h * 0.6, 66, PB.coral, { seed: 3590 }); }; }
function seNews(t) { return (c, x, y, w, h) => { if (t >= seK.tvUp) { c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); const u = E(clamp((t - seK.tvUp) / 0.22));
    mshape(c, q => { const cx = x + w / 2, b = y + h - 16, tp = lerp(b, y + 16, u); q.moveTo(cx - 22, b); q.lineTo(cx - 22, tp + 40); q.lineTo(cx - 48, tp + 40); q.lineTo(cx, tp); q.lineTo(cx + 48, tp + 40); q.lineTo(cx + 22, tp + 40); q.lineTo(cx + 22, b); q.closePath(); }, '#7CC59A', { seed: 3595, dx: 1, dy: 1, lw: 2.6 });
    if (t - seK.tvUp < 0.07) { c.fillStyle = '#FFFFFF'; c.fillRect(x, y, w, h); } return; }
  c.fillStyle = '#DCE8F2'; c.fillRect(x, y, w, h); mshape(c, q => q.rect(x + 54, y + 12, w - 108, h - 24), '#FFFFFF', { seed: 3596, dx: 1, dy: 1, lw: 2 });
  for (let i = 0; i < 5; i++) mshape(c, q => { q.moveTo(x + 66, y + 30 + i * 20); q.lineTo(x + w - 66 - (i % 2) * 18, y + 30 + i * 20); }, null, { seed: 3597 + i, lw: 1.6, ink: '#9AA3AE' });
  const d = t - seK.law; if (d < 0) return; const s = d < 0.08 ? lerp(1.8, 1, d / 0.08) : kick(d - 0.08);
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(-0.16); c.scale(s, s); mshape(c, q => q.rect(-62, -26, 124, 52), null, { seed: 3602, dx: 1, dy: 1, lw: 4, ink: PB.coral });
  mtext(c, 'SUED', 0, 14, 40, PB.coral, { seed: 3603, ink: PB.coral, lw: 1.2 }); c.restore(); }; }

// ---------- the traders (p4.js tf1-4 behind the far desk, tfN in front): each a function of the on-twos time + a reaction list ----------
const seTyping = (tc, sd) => ({ ...busy('type', tc, sd, TF_FH), look: 0.5 });
function sePaint(c, k, p, tc) { if (!castOn(k)) return; const L = life(SEED[k], tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (!TF_FAR.includes(k)) shadowE(c, p.x, p.y + 4, 70, 10, 0.1);   // the far row stands behind the far desk: no floor shadow
  drawFig(c, F, pal, SEED[k]); return p; }
const seTrader = (c, k, o, list, tc) => sePaint(c, k, perform(o, list, tc), tc);
// F1 (x 450, faces the board): types; looks up at the board on "investors"; on the first tag turns to the left TV
function seF1(tc) { const b = tfBase('tf1', 1);
  if (tc < seK.inv) return { ...b, ...seTyping(tc, 31) };
  if (tc < seK.tags[0] + 0.1) return { ...b, look: 0.75, ...act([[0, 'raised', 'type'], [0.01, 'raised', 'hang'], [1.0, 'thinking', 'chin']], tc - seK.inv) };
  return { ...b, ...turnAt(tc, seK.tags[0] + 0.1, 1, -1, 0.6), ...act([[0, 'raised', 'hang'], [0.9, 'smirk', 'chin']], tc - seK.tags[0] - 0.1) }; }
const seF1R = [['raise', seK.inv + 0.05, { vox: false }], ['raise', seK.tags[0] + 0.14, { vox: false }]];
// F2 (x 750, petite): types; turns up to the board on "investors" and points at it; cheers on the hit; turns to the TV on the second tag
function seF2(tc) { const b = tfBase('tf2', -1);
  if (tc < seK.inv) return { ...b, ...seTyping(tc, 32) };
  const bb = { ...b, f: 1 }; reachPose('se_pt2', bb, 'r', [868, 446], 'point', 'hang');   // her hand over her screen's top, clear of her face and the board
  if (tc < seK.tags[1] + 0.05) return { ...bb, ...turnAt(tc, seK.inv, -1, 1, 0.6), ...act([[0, 'raised', 'type'], [0.01, 'raised', 'hang'], [seK.pt2 - seK.inv, 'excited', 'se_pt2'], [seK.tags[0] - seK.inv, 'grin', 'hang']], tc - seK.inv) };
  return { ...b, ...turnAt(tc, seK.tags[1] + 0.05, 1, -1, 0.5), ...act([[0, 'grin', 'hang'], [seTri[1] - seK.tags[1], 'shocked', 'hang'], [seTri[1] + 0.9 - seK.tags[1], 'grin', 'chin']], tc - seK.tags[1] - 0.05) }; }
const seF2R = [['raise', seK.inv, { vox: false }], ['raise', seK.tags[1] + 0.1, { vox: false }]];
// F3 (x 1200, bald, beard): types; turns to the board on "investors"; shocked on the hit; a smug nod on "last price"
function seF3(tc) { const b = tfBase('tf3', 1), t0 = seK.inv + 0.15;
  if (tc < t0) return { ...b, ...seTyping(tc, 33) };
  return { ...b, ...turnAt(tc, t0, 1, -1, 0.6), ...act([[0, 'raised', 'type'], [0.01, 'raised', 'hang'], [seK.tags[1] - t0, 'grin', 'hang'], [seK.last - t0, 'smirk', 'chin']], tc - t0) }; }
const seF3R = [['raise', seK.inv + 0.2, { vox: false }], ['nod', seK.last, { vox: false }]];
// F4 (x 1500, under the right TV): types; on "Lawsuit" turns up to the news; shrugs on "blink."; types again; looks to the board
function seF4(tc) { const b = tfBase('tf4', -1);
  if (tc < seK.f4up) return { ...b, ...seTyping(tc, 34) };
  if (tc < seK.f4back) return { ...b, ...turnAt(tc, seK.f4up, -1, 1, 0.25), ...act([[0, 'deadpan', 'type'], [0.01, 'deadpan', 'hang'], [seK.shrug - seK.f4up, 'deadpan', 'shrug'], [seK.shrug + 0.55 - seK.f4up, 'smirk', 'hang']], tc - seK.f4up) };
  if (tc < seK.inv + 0.25) return { ...b, ...turnAt(tc, seK.f4back, 1, -1), ...seTyping(tc, 34) };
  return { ...b, look: 0.7, ...act([[0, 'raised', 'type'], [0.01, 'raised', 'hang'], [1.2, 'grin', 'hang']], tc - seK.inv - 0.25) }; }
const seF4R = [['raise', seK.inv + 0.3, { vox: false }]];
// tfN (near, x 960): hands on hips; turns to the news and folds his arms; waves it off on "blink."; looks up at the board on "investors";
// jumps on "triple" (tags_three; hands down: a two-hand whoa touched F2 behind him)
function seN(tc) { const b = tfBase('tfN', -1);
  if (tc < seK.nTv) return { ...b, ...act([[0, 'smirk', 'hips']], tc) };
  if (tc < seK.nBack) return { ...b, ...turnAt(tc, seK.nTv, -1, 1, 0.6), ...act([[0, 'deadpan', 'hips'], [0.01, 'deadpan', 'crossed'], [seK.flick - seK.nTv, 'smirk', 'flick']], tc - seK.nTv) };
  return { ...b, ...turnAt(tc, seK.nBack, 1, -1, 0.5), ...act([[0, 'smirk', 'flick'], [0.01, 'smirk', 'hips'], [seK.inv + 0.35 - seK.nBack, 'raised', 'hang'], [seK.inv + 1.4 - seK.nBack, 'thinking', 'chin'], [seTri[1] + 1.25 - seK.nBack, 'grin', 'hang']], tc - seK.nBack) }; }
const seNR = [['raise', seK.inv + 0.4, { vox: false }], ['surprise', seTri[1] + 0.02, { vox: false, D: 1.2, pose: 'hang' }]];
const SE_LISTS = { tf1: [seF1, seF1R], tf2: [seF2, seF2R], tf3: [seF3, seF3R], tf4: [seF4, seF4R], tfN: [seN, seNR] };

// ---------- the floor: the place + this block's board, TVs and traders (blocks H and J: copy this with your own state functions) ----------
const SE_O = { traders: [], mail: false, tone: 'green', board: ' ' };   // the place's own traders off (ours act), no mailbox, screens green
function seFarRow(c, t) { const tc = twos(t);
  c.save(); c.beginPath(); c.rect(-2000, -2000, 6000, 2000 + 738); c.clip();   // they stand behind the far desk: nothing of them shows below its edge
  TF_FAR.forEach(k => seTrader(c, k, SE_LISTS[k][0](tc), SE_LISTS[k][1], tc)); c.restore();
  PROPS.tradeDesk(c, 150, 1650, 600, 740, { tone: 'green', seed: 1310, s: 0.55 }); }   // the far desk again, over them
function seFloor(c, t, o = {}) {   // o.people false: no traders (value_61's close: tf2's bun peeked 1-3 px under the board's bottom edge)
  drawPlace(c, 'trading', t, { ...SE_O, tvDraw: t < seK.tv1 ? seChart(t) : seTagsPic(t), tv2Draw: seNews(t) }, {
    far: cc => { seBoard(cc, t, seBoardState(t)); seBoardHit(cc, t); if (o.people !== false) seFarRow(cc, t); else PROPS.tradeDesk(cc, 150, 1650, 600, 740, { tone: 'green', seed: 1310, s: 0.55 }); },
    near: cc => { if (o.people === false) return; const tc = twos(t); seTrader(cc, 'tfN', seN(tc), seNR, tc); } }); }
const seP = k => P2(...TF_M[k], k), sePPL = () => ['tf1', 'tf2', 'tfN', 'tf3', 'tf4'].map(seP);

// ---------- the views ----------
Object.assign(VIEWS, {
  board_e: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.4 }), draw: (c, t) => { seFloor(c, t); swipeLabel(c, t, seK.mar, 190, 118, 'MARCH 2025', { size: 52, seed: 3605 }); }, ppl: sePPL },
  // the board close: the figures fill the frame (x 718-1206 holds $61.5B, cells 2-7 = 727-1193); the frame's bottom is the board's bottom
  // edge, so every trader is wholly out below it (a looser close cut tfN's face at the eyes); the counter's corner sits on the page above
  // the room's top line; a slow 4 px pan + the jolts on the spin and the hit
  value_61: { mv: { a: [4.0, 958, 244], b: [4.0, 962, 244], hits: [[seK.spin + 0.02, 3], [seK.hit, 9]] }, draw: (c, t) => seFloor(c, t, { people: false }) },
  // the wide again (a clear size change from the close), pushing in toward the left TV and the board; the host rises on the left
  tags_three: { mv: { a: [1.0, 960, 540], b: [1.18, 820, 470] }, draw: seFloor, ppl: sePPL, host: true } });
Object.assign(HOSTS, {
  // B pop-up LEFT, over the near desk's left end, under the left TV (the push leaves no room on the right: F4 slides under it): he looks up
  // at the new price on the board, a shocked whoa on "triple" as the third tag lands, then points up at the tags on the TV
  tags_three: { kind: 'B', x: 200, H: 900, f: 1, tIn: 0.04, tOut: V1('tags_three') - V0('tags_three') - 0.5, aim: [300, 330],
    keys: [[0, 'thinking', 'hang'], [seK.whoa - V0('tags_three'), 'shocked', 'whoa'], [seK.whoa + 0.85 - V0('tags_three'), 'excited', 'AIM']],
    lookAt: tc => tc < seK.whoa ? 0.95 : tc < seK.whoa + 0.85 ? 0.6 : 0.3,
    keep: [[560, 170, 1360, 395, 'the board'], [126, 216, 474, 434, 'the left TV (the tags)']] } });
// the new counter value circled on the hit (as Part 3's $18B), faded as the column lifts for $183B (block H)
LEDGER_FX.push((c, t) => { const f = 1 - clamp((t - T183) / 0.25); if (f <= 0) return; c.save(); c.globalAlpha = f; circleOn(c, t, seK.hit + 0.02, LEDX_18, 146, 200, 44, { seed: 3606, lw: 7 }); c.restore(); });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the floor's hushed traders, one bed over the three views (hard cuts inside one place: it never restarts).
BEDS.push(['crowd-talking', seV0, V1('tags_three'), bedGain('crowd-talking', -38)]);
// BIG BEAT: the $61.5B board slams in at seK.hit (61.00 s, the 0.33 s of silence after "billion." as heard): transient gear-metal-lock,
// body drum-impact-subtle, the gold-coin-prize sparkle (Part 3's counter-moment anchor) and the circle's marker line.
EVENT_BLOCKS.push((add, ev, S) => {
  // board_e: typing until each trader stops; the stamp on the news; F4 and tfN turn; the shrug, the wave-off; the arrow; MARCH 2025;
  // the chart's step; the floor looks up; F2's point; the tiles rattle (growing)
  ev.push(...busyEvents('type', seV0, seK.inv, 31, { gain: -32 }), ...busyEvents('type', seV0, seK.inv, 32, { gain: -33 }), ...busyEvents('type', seV0, seK.inv + 0.15, 33, { gain: -33 }));
  ev.push(...busyEvents('type', seV0, seK.f4up, 34, { gain: -32 }), ...busyEvents('type', seK.f4back, seK.inv + 0.25, 34, { gain: -32 }));
  add(seK.law, S.stamp, -20); add(seK.f4up, 'quick-swoosh-accent', -28); add(seK.nTv, 'sweep-small', -28);
  add(seK.shrug, 'sweep-small', -28); add(seK.flick, 'quick-swoosh-accent', -24); add(seK.tvUp, 'sparkle-whoosh', -26); add(seK.tvUp + 0.02, 'light-switch', -26);
  add(seK.mar, S.badge, -14); add(seK.step, S.write, -24);
  add(seK.inv, 'sweep-small', -28); add(seK.inv + 0.2, 'sweep-small', -30); add(seK.inv + 0.4, 'sweep-small', -30); add(seK.pt2, 'quick-swoosh-accent', -28);
  [0, 0.27, 0.5, 0.68].forEach((d, i) => add(seK.rattle + d, 'typewriter-click', -24 + i * 2));
  // value_61: the spin clatter, each lock, the designed hit
  for (let k = seK.spin; k < seK.lock[0] - 0.04; k += 0.075) add(k, 'typewriter-click', -22);
  for (let k = seK.lock[0] + 0.07; k < seK.hit - 0.1; k += 0.11) add(k, 'typewriter-click', -27);   // the blanks + B still spinning, quieter
  seK.lock.forEach((t0, i) => add(t0, 'key-single', -16 - (i % 2)));
  add(seK.hit - 0.03, 'quick-swoosh-accent', -24); add(seK.hit, 'gear-metal-lock', -6); add(seK.hit, 'drum-impact-subtle', -12);
  add(seK.hit + 0.03, 'gold-coin-prize', -10); add(seK.hit + 0.05, S.write, -22); add(seK.hit + 0.3, 'sparkle-magic', -24);
    // tags_three: the TV flicks over, the host rises, the three tags drop in (each a little louder), the whoa, ×3, the reactions, he sinks out
  add(seK.tv1, 'light-switch', -24); add(V0('tags_three') + 0.06, 'sweep-small', -26);
  seK.tags.forEach((t0, i) => { add(t0 + 0.17, S.badge, -17 + i); add(t0 + 0.17, 'paper-flick', -26); });
  add(seK.tags[0] + 0.12, 'sweep-small', -30); add(seK.tags[1] + 0.07, 'sweep-small', -30);
  add(seK.whoa, 'quick-swoosh-accent', -24); add(seTri[1] + 0.04, 'sweep-small', -26);
  add(seK.x3, S.write, -18); add(seK.last, 'sweep-small', -30);
  add(V1('tags_three') - 0.5, 'sweep-small', -30);
});

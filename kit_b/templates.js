// SHOT TEMPLATES (1 Dec 2026, owner: "Yes, build it"; plan + measured reasons: kit_b/TEMPLATES_PLAN.md). Load AFTER acting.js.
// A NEW file: no existing kit drawing changes, so the look test (which does not load it) stays identical (frame_hash.py check).
// Each template is built from approved block code (vid4 Part 6 block K and the blocks the inventory named) and returns a BUNDLE:
//   { draw(c, t), ev(add, ev, S), ppl?(), ...extras }       draw = the view's world (or one element of it), ev = its sounds (EVENT_BLOCKS form)
//   tplUse(id, bundle, mv, extra)                           -> VIEWS[id] = { mv, draw, ppl, ...extra } and its sounds into EVENT_BLOCKS
// Times are plain seconds: the block passes wd() / T() / V0() values, so a re-voice moves everything. kit_b/draft.py writes these calls
// from the CONTINUITY row + script; the block helper then tunes settings and hand-draws only the unique beats (gags) on top.
// Seeds: every template takes o.seed (a block's own range, e.g. 6700-6899 for K) so two uses never boil alike.

// ---------- plumbing ----------
function tplUse(id, b, mv, extra = {}) { VIEWS[id] = { mv, draw: (c, t) => b.draw(c, t), ...(b.ppl ? { ppl: b.ppl } : {}), ...(TPL_B.on && b.sheets ? { sheets: t => b.sheets(t) } : {}), ...extra };
  if (b.ev && !b._evIn) { EVENT_BLOCKS.push(b.ev); b._evIn = true; } return b; }
const tplSeed = k => (typeof SEED !== 'undefined' && SEED[k]) || 7000;
const tplBuild = k => (CASTDEF[k] && CASTDEF[k].build ? { build: CASTDEF[k].build } : {});
// a story person with reactions (Part 6's whoR): drawn only when the cover / contact checks ask for them; returns the performed options
function tplWho(c, k, o, t, list = []) { const tc = twos(t), oo = { look: 0.5, ...tplBuild(k), ...o }; if (castOn(k)) actFig(c, k, oo, tplSeed(k), tc, list); return perform(oo, list, tc); }
const tplP = (x, y, H, k) => [x, y, H, k];
// a word tag that pops on its word: swipeLabel (default) or cue ('cue'), or approxCue (o.approx: a hand-drawn ~ first, needs Part 6's approxCue)
function tplTag(c, t, g) { if (!g) return; const o = { size: g.size || 52, seed: g.seed || 7001 };
  if (g.style === 'cue') return g.approx && typeof approxCue === 'function' ? approxCue(c, t, g.t, g.text, g.x ?? 960, g.y ?? 300, o) : cue(c, t, g.t, g.text, g.x ?? 960, g.y ?? 300, o);
  swipeLabel(c, t, g.t, g.x ?? 150, g.y ?? 210, g.text, o); }
function tplTagEv(g, add, ev, S) { if (!g) return; if (g.style === 'cue') ev.push(...cueEvents([{ t: g.t }])); else add(g.t + (g.style ? 0 : 0.02), S.badge, -14); }

// ---------- a desk top seen from above (Part 6 p6.js deskTop + K's mug and pen): the ground of every insert ----------
function tplDesk(c, o = {}) { const col = o.col || '#D6CDBD', seed = o.seed || 7010; paperB(c, seed); spiral(c);
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), col, { seed, dx: 9 });
  hair(c, q => { for (let i = 0; i < 9; i++) { q.moveTo(ROOM.x0 + 20, ROOM.top + 60 + i * 86); q.bezierCurveTo(600, ROOM.top + 40 + i * 86, 1300, ROOM.top + 90 + i * 86, ROOM.x1 - 20, ROOM.top + 60 + i * 86); } }, seed + 1, { ink: hexMix(col, PB.ink, 0.25), lw: 2.4 });
  if (o.mug !== false) { const [mx, my] = o.mug || [330, 760]; mshape(c, q => q.arc(mx, my, 62, 0, 7), '#FFFFFF', { seed: seed + 5, dx: 2, dy: 1 }); mshape(c, q => q.arc(mx, my, 44, 0, 7), '#7A5236', { seed: seed + 6, dx: 0, dy: 0, lw: 2 }); }
  if (o.pen !== false) { const p = o.pen || [1500, 840, 1660, 800]; mshape(c, q => capsule(q, p[0], p[1], p[2], p[3], 8, 8), PB.teal, { seed: seed + 7, dx: 1, dy: 1, lw: 2.4 }); } }

// ---------- 1. CALENDAR: a tear-off desk calendar flips N pages to the date (K calendar_5; B summer, D pentagon, E books) ----------
// o: t0 (first tear), pages ['19', … '24'] (last = the date), top ('NOV 2026'), x y s (220 x 210 at s 1), step (0.1 s), fd (one tear, 0.16 s),
//    size (big number, 80), tag { text, t, x, y, size } (e.g. NOVEMBER 24, 2026 on "November"), desk {col, mug, pen} | false, seed.
// returns .land = the time the last page lands (a jolt: MOVE.shake([...], { hits: [[b.land, 4]] })).
function tplCal(c, x, y, s, top, big, o = {}) { const sd = o.seed || 6150, w = 220 * s, h = 210 * s;
  mshape(c, q => q.rect(x, y, w, h), '#FFFFFF', { seed: sd }); mshape(c, q => q.rect(x, y, w, 52 * s), PB.coral, { seed: sd + 1, dx: 2, dy: 1 });
  for (let i = 0; i < 4; i++) mshape(c, q => q.arc(x + 40 * s + i * 46 * s, y + 3 * s, 7 * s, 0, 7), '#8A8A92', { seed: sd + 2 + i, dx: 0, dy: 0, lw: 2 });
  mtext(c, top, x + w / 2, y + 38 * s, 30 * s, '#FFFFFF', { seed: sd + 7 }); mtext(c, big, x + w / 2, y + 150 * s, (o.size || 74) * s, null, { seed: sd + 8 }); }
function tplCalendar(o) { const x = o.x ?? 696, y = o.y ?? 262, s = o.s ?? 2.4, P = o.pages, n = P.length - 1, sd = o.seed || 6750, step = o.step ?? 0.1, fd = o.fd ?? 0.16, size = o.size || 80;
  const w = 220 * s, h = 210 * s, ph = h - 52 * s, ft = k => o.t0 + k * step, land = ft(n - 1) + fd;
  function cal(c, t) { let i = 0, fr = 0;
    for (let k = 0; k < n; k++) { const p = (t - ft(k)) / fd; if (p >= 1) i = k + 1; else if (p > 0) { fr = p; break; } }
    tplCal(c, x, y, s, o.top, P[fr > 0 ? i + 1 : i], { seed: sd, size });
    if (fr > 0) { const hg = ph * Math.cos(fr * Math.PI);                                  // the old page lifting up over the binding
      if (hg > 0) { mshape(c, q => q.rect(x, y + 52 * s, w, hg), '#FFFFFF', { seed: sd + 9, dx: 1, dy: 1, lw: 2.6 });
        if (hg > 30) { c.save(); c.translate(0, y + 52 * s); c.scale(1, hg / ph); mtext(c, P[i], x + w / 2, 98 * s, size * s, null, { seed: sd + 8 }); c.restore(); } }
      else mshape(c, q => q.rect(x, y + 52 * s + hg, w, -hg), '#F4EEDD', { seed: sd + 9, dx: 1, dy: 1, lw: 2.6 }); }
    for (let k = 0; k < n; k++) { const d = t - ft(k) - fd; if (d < 0 || d > 1.4) continue;  // the torn pages fly off right and down, tumbling
      const px = x + w / 2 + 40 + 760 * d + k * 30, py = y + 52 * s + ph / 2 - 120 * d + 800 * d * d, rot = 0.4 + d * (3 + k * 0.4);
      at(c, px, py, 0.9, q => { q.rotate(rot); mshape(q, p => p.rect(-w / 2, -ph / 2, w, ph), '#FFFFFF', { seed: sd + 20 + k, dx: 1, dy: 1, lw: 2.6 });
        mtext(q, P[k], 0, 30 * s, size * s, '#B9AE99', { seed: sd + 30 + k }); }); } }
  return { land, cal,
    draw(c, t) { if (o.desk !== false) tplDesk(c, { seed: sd - 10, ...(o.desk || {}) }); cal(c, t); tplTag(c, t, o.tag && { seed: sd + 1, ...o.tag }); },
    sheets: t => [...(o.desk !== false ? [tplDeskSheet(sd - 10, o.desk)] : []), { ...SHEETS.near, draw: q => cal(q, t) }, tplTagSheet(t, o.tag && { seed: sd + 1, ...o.tag })],
    ev(add, ev, S) { for (let k = 0; k < n; k++) add(ft(k) + 0.04, 'paper-flick', -20 - k * 0.6); add(land, 'drum-impact-subtle', -26); tplTagEv(o.tag, add, ev, S); } }; }

// ---------- 2. BOARD: a split-flap price board flips tile by tile, the last tile spins and lands on the hit (K board_82; J's czBoard) ----------
// The kit's flipBoard shows the NEW text before its tiles flip: pass the place's board BLANK ('        ') and draw these tiles over it.
// o: box {x y w h n} (the tower's wrap board: 700 300 520 110 8), old / nw (same length as n, e.g. ' $97.17 ' -> ' $82.78 '), t0 (the flips start),
//    hit (the spinning tile lands: THE beat), step (0.09 s between tiles), spin (index; default the last changed tile), ink (#E9D9A8 unlit grey day),
//    spinChars, sound (true). Draw it in the place's far layer (towerView(c, t, { far: cc => b.draw(cc, t) })).
function tplBoard(o) { const B = o.box || { x: 700, y: 300, w: 520, h: 110, n: 8 }, OLD = o.old, NW = o.nw, step = o.step ?? 0.09, ink = o.ink || '#E9D9A8';
  const diff = [...Array(B.n).keys()].filter(i => OLD[i] !== NW[i]), spin = o.spin ?? diff[diff.length - 1], FL = diff.filter(i => i !== spin), SPC = o.spinChars || '3615920947';
  function draw(c, t) { const tw = (B.w - 24) / B.n, th = B.h - 24, ty = B.y + 12, tt = ptw(t), s0 = o.t0;
    for (let i = 0; i < B.n; i++) { const tx = B.x + 12 + i * tw; let ch = OLD[i], flap = -1;
      if (i === spin) {
        if (tt >= s0 && tt < o.hit) { const k = Math.floor((tt - s0) / 0.1), dd = tt - s0 - k * 0.1; ch = SPC[k % SPC.length]; if (dd < 0.05) flap = dd / 0.05; }
        else if (tt >= o.hit) { const d = tt - o.hit; ch = NW[i]; if (d < 0.1) flap = d / 0.1; } }       // the landing flap is quick: it reads at once
      else { const j = FL.indexOf(i); if (j >= 0) { const d = tt - (s0 + j * step); ch = d < 0 ? OLD[i] : NW[i]; if (d >= 0 && d < 0.2) flap = d / 0.2; } }
      c.save();
      if (flap >= 0) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * flap * 0.5, tw - 6, th * 0.5 * (1 - flap)); }
      else if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = ink; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
      c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); } }
  return { draw, spin, flips: FL,
    ev(add) { if (o.sound === false) return; FL.forEach((i, j) => add(o.t0 + j * step, 'key-single', -21 - j)); add(o.t0 + 0.02, 'slot-machine-wheel', -25);
      add(o.hit, 'key-single', -14); add(o.hit, 'drum-impact-subtle', -10); } }; }

// ---------- 3. DOCS: N documents (slips, cheques, filings, certificates) on a desk, top-down: they fan out like cards (K sell_slip / slip_value) ----------
// o: n (7), t0 (the fan starts), step (0.14 s a slip), layout 'fan' | 'row' (side by side, slid in one by one), pv [960, 1280] + r 700 + spread 0.24 (fan),
//    face { band 'SELL', bandCol PB.coral, big '3,378,378', small 'SHARES', smallCol PB.teal } (any of them may be left out),
//    stickers { t, step 0.15, text '$280M', approx true } (a sticker pops onto each), flutter (time: the slips flutter once), cue { text, t, x, y, size, approx },
//    desk {…} | false, fanSound (true: false on the 2nd view of the same fan), seed.
function tplDocs(o) { const n = o.n || 7, sd = o.seed || 6800, step = o.step ?? 0.14, PV = o.pv || [960, 1280], R = o.r ?? 700, sp = o.spread ?? 0.24, F = o.face || {};
  const fanT = i => o.t0 + 0.1 + i * step, tagT = i => o.stickers.t + 0.03 + i * (o.stickers.step ?? 0.15), ang = i => (i - (n - 1) / 2) * sp;
  function doc(c, t, cx, cy, rot, i) { const s = sd + i * 10; at(c, cx, cy, 1, q => { q.rotate(rot);
      mshape(q, p => p.rect(-110, -150, 220, 300), '#FFFFFF', { seed: s, dx: 3, dy: 2, lw: 2.6 });
      if (F.band != null) { mshape(q, p => p.rect(-110, -150, 220, 56), F.bandCol || PB.coral, { seed: s + 1, dx: 2, dy: 1, lw: 2.4 }); mtext(q, F.band, 0, -108, 38, '#FFFFFF', { seed: s + 2 }); }
      if (F.big) mtext(q, F.big, -22, -40, F.bigSize || 32, null, { seed: s + 3 }); if (F.small) mtext(q, F.small, -22, -4, 26, F.smallCol || PB.teal, { seed: s + 4 });
      [40, 66].forEach((ly, j) => mshape(q, p => { p.moveTo(-90, ly); p.lineTo(j ? 20 : 50, ly); }, null, { seed: s + 5 + j, lw: 2.2, ink: '#B9AE99' }));
      mshape(q, p => { p.moveTo(-10, 122); p.lineTo(90, 122); }, null, { seed: s + 7, lw: 2.4 });
      const G = o.stickers; if (G && G.on !== false) popIn(q, t, tagT(i), -22, 84, cc => { mshape(cc, p => rrect(p, -78, -28, 150, 52, 12), G.col || PB.marigold, { seed: s + 8, dx: 2, dy: 1, lw: 2.4 });
        if (G.approx && typeof tildeMark === 'function') { tildeMark(cc, -66, 0, 22, 30, PB.ink, 1); mtext(cc, G.text, 10, 11, 31, null, { seed: s + 9 }); } else mtext(cc, G.text, 0, 11, 31, null, { seed: s + 9 }); }, { rot: -0.04 }); }); }
  function docs(c, t) { for (let i = 0; i < n; i++) { const d = o.flutter != null ? t - o.flutter : -1, fl = d > 0 ? 0.035 * Math.exp(-3.5 * d) * Math.sin(d * 17 + i * 0.9) : 0, u = snap(t, fanT(i), 0.24);
      if (o.layout === 'row') { const gx = (n - 1) * 250, x = 960 - gx / 2 + i * 250; doc(c, t, lerp(x + 900, x, u), 560, fl - 0.03 + 0.06 * ((i * 37) % 5) / 5, i); }
      else { const a = ang(i) * u + fl; doc(c, t, PV[0] + R * Math.sin(a), PV[1] - R * Math.cos(a), a, i); } } }
  return { docs, fanT, tagT,
    draw(c, t) { if (o.desk !== false) tplDesk(c, { seed: sd - 10, ...(o.desk || {}) }); docs(c, t); if (o.cue) tplTag(c, t, { style: 'cue', size: 64, x: 960, y: 270, seed: sd + 51, ...o.cue }); },
    sheets: t => [...(o.desk !== false ? [tplDeskSheet(sd - 10, o.desk)] : []), { ...SHEETS.near, draw: q => docs(q, t) }, tplTagSheet(t, o.cue && { style: 'cue', size: 64, x: 960, y: 270, seed: sd + 51, ...o.cue })],
    ev(add, ev, S) { if (o.fanSound !== false) { add(o.t0 + 0.02, 'papers-moving', -24); for (let i = 0; i < n; i++) add(fanT(i) + 0.05, 'paper-flick', -24 - (i % 2) * 2); }
      if (o.cue) ev.push(...cueEvents([{ t: o.cue.t }]));
      if (o.stickers) for (let i = 0; i < n; i++) add(tagT(i), S.badge, -22 - i * 0.4); if (o.flutter != null && o.fanSound === false) add(o.flutter, 'paper-flick', -26); } }; }

// ---------- 4. DESK SIGN: people behind a long desk sign one paper each, in turn (K banks; boardroom / court signings) ----------
// o: who [[k, x, f], …] (cast names; CAST/CASTDEF/SEED entries are the block's), t0 (first signature), step (0.33 s), y (910) H (460),
//    room { wall '#DDE3EA', floor PT.lav, wallPat 'panels' }, props (c => …: frames, windows on the wall), desk { x0 260 x1 1660 back 715 front 765 bot 900 },
//    expr { k: 'thinking' } (default deadpan), tag { text, t }, cough { k, t } (one quiet cough into the fist, the others glance), push { k, t } (slides his paper in), seed.
POSE.tplCough = { l: [0.03, -0.17, 'fist'], r: [-0.03, 0.28, 'fist'] };                    // the far hand up at the mouth (a cough into the fist)
function tplDeskSign(o) { const WHO = o.who, K = WHO.map(w => w[0]), D = { x0: 260, x1: 1660, back: 715, front: 765, bot: 900, ...(o.desk || {}) }, sd = o.seed || 6860;
  const y = o.y ?? 910, H = o.H ?? 460, step = o.step ?? 0.33, signT = i => o.t0 + 0.02 + i * step, cgT = o.cough && o.cough.t, puT = o.push && o.push.t;
  const pts = (sx, sy) => [...Array(13)].map((_, j) => [sx - 40 + j * 6.7, sy + 4 - Math.abs(Math.sin(j * 1.9)) * 9]);
  const slip = (k, t) => { const [, x, f] = WHO[K.indexOf(k)], sx0 = x + f * 100; return [o.push && o.push.k === k ? slideTo(t, puT, 0.3, sx0, sx0 + 90 * f) : sx0, D.back + 26]; };
  function pose(k, t) { const [, x, f] = WHO[K.indexOf(k)], tc = twos(t), i = K.indexOf(k), p = clamp((tc - signT(i)) / 0.5), [sx, sy] = slip(k, tc), P = pts(sx, sy);
    const tip = P[Math.round(p * (P.length - 1))], cg = o.cough && o.cough.k === k ? clamp((tc - cgT) / 0.12) * (1 - clamp((tc - cgT - 0.6) / 0.15)) : 0;
    const gl = o.cough && o.cough.k !== k && tc > cgT + 0.15 && tc < cgT + 0.95, oo = { x, y, H, f, expr: (o.expr && o.expr[k]) || 'deadpan', look: gl ? 0.95 : 0.3, prop: penProp, ...tplBuild(k) };
    const pt = o.push && o.push.k === k && tc >= puT ? [sx + 36 * f, sy - 6] : [tip[0], tip[1] - 6];
    oo.pose = reachPose('tplDsA_' + k, oo, 'r', pt, 'fist', 'hang'); if (cg > 0) { oo.pose2 = reachPose('tplDsC_' + k, oo, 'r', pt, 'fist', 'tplCough'); oo.pb = cg; if (cg > 0.5) oo.expr = 'cringe'; }
    return { o: oo, sx, sy, p, P }; }
  function paper(c, k, t) { const { sx, sy, p, P } = pose(k, t), i = K.indexOf(k);
    mshape(c, q => { q.moveTo(sx - 58, sy - 14); q.lineTo(sx + 52, sy - 14); q.lineTo(sx + 60, sy + 16); q.lineTo(sx - 50, sy + 16); q.closePath(); }, '#FFFFFF', { seed: sd + 10 + i, dx: 2, dy: 1, lw: 2.2 });
    mshape(c, q => { q.moveTo(sx - 58, sy - 14); q.lineTo(sx + 52, sy - 14); q.lineTo(sx + 54, sy - 6); q.lineTo(sx - 56, sy - 6); q.closePath(); }, o.band || PB.coral, { seed: sd + 14 + i, dx: 1, dy: 0, lw: 1.6 });
    if (p > 0) strokePart(c, P, p, PB.ink, 2.6); }
  function person(c, k, t) { const { o: oo } = pose(k, t), h = handOf(k, oo, 'r');          // behind the desk: clipped above its back edge, but the writing hand
    c.save(); c.beginPath(); c.rect(0, 0, W, D.back); c.rect(h[0] - 36, D.back - 40, 72, 90); c.clip(); tplWho(c, k, oo, t); c.restore(); }
  function room(c, t) { const R = o.room || {}; roomShell(c, { wall: R.wall || '#DDE3EA', floor: R.floor || PT.lav, wallPat: R.wallPat || 'panels', seed: sd });
      if (o.props) o.props(c, t); else { PROPS.frame(c, 790, 236, 260, 180, { chart: 'up', seed: sd + 1 }); PROPS.window(c, 1300, 300, 300, 260, { view: 'sky', seed: sd + 2 }); } }
  function front(c, t) { mshape(c, q => q.rect(D.x0 + 20, D.front, D.x1 - D.x0 - 40, D.bot - D.front), '#8A5A3B', { seed: sd + 3, dx: 4, dy: 2 });
      mshape(c, q => { q.moveTo(D.x0 + 40, D.back); q.lineTo(D.x1 - 40, D.back); q.lineTo(D.x1, D.front); q.lineTo(D.x0, D.front); q.closePath(); }, PT.wood, { seed: sd + 4, dx: 3, dy: 1 });
      for (const k of K) paper(c, k, t); for (const k of K) person(c, k, t); }
  return { signT,
    draw(c, t) { room(c, t); front(c, t); tplTag(c, t, o.tag && { x: 220, y: 265, seed: sd + 5, ...o.tag }); },
    sheets: t => [{ ...SHEETS.back, draw: q => room(q, t) }, { ...SHEETS.mid, draw: q => front(q, t) }, tplTagSheet(t, o.tag && { x: 220, y: 265, seed: sd + 5, ...o.tag })],
    ppl: () => WHO.map(w => tplP(w[1], y, H, w[0])),
    ev(add, ev, S) { tplTagEv(o.tag, add, ev, S); K.forEach((k, i) => add(signT(i), 'pen-signing', -22));
      if (o.cough) { add(cgT + 0.05, 'throat-clear', -30); add(cgT + 0.15, 'sweep-small', -32); } if (o.push) add(puT, 'paper-slide', -26); } }; }

// ---------- 5. LINE-UP: people standing at marks in a place, reacting; one may lift a card / sign with words (K analyst_signs) ----------
// o: who [[k, x, y, H, f], …], react { k: [[kind, t, opts], …] } (acting.js REACT kinds: nod raise surprise shake …), expr ('deadpan'), look (0.5),
//    card { k, text, raise (t), hit (t: a kick on the word), col PB.teal, up [x, y] (where the fist ends) }, tag { text, t, x, y, size },
//    under (c, t, near) => the place (e.g. (c, t, near) => towerView(c, t, { near }, {…})), seed.
function tplLineup(o) { const WHO = o.who, sd = o.seed || 6880, Cd = o.card;
  const base = w => ({ x: w[1], y: w[2], H: w[3], f: w[4] ?? 1, expr: (o.exprs && o.exprs[w[0]]) || o.expr || 'deadpan', look: o.look ?? 0.5 });
  function card(c, t, hx, hy, u) { const d = Cd.hit != null ? t - Cd.hit : -1, kk = d > 0 && d < 0.6 ? 1 + 0.08 * Math.exp(-8 * d) * Math.cos(20 * d) : 1;
    at(c, hx, hy, kk, q => { q.rotate(lerp(1.5, -0.04, clamp(u))); q.scale(1, lerp(0.16, 1, clamp(u * 1.6)));   // edge-on at the side, it opens as it rises
      mshape(q, p => p.rect(-14, -104, 176, 112), Cd.paper || '#FFFFFF', { seed: sd, dx: 3, dy: 2 });
      if (u > 0.55) mtext(q, Cd.text, 74, -26, Cd.size || 60, Cd.col || PB.teal, { seed: sd + 1 }); }); }
  function people(c, t, noTag) { const tc = twos(t);
    for (const w of WHO) { const k = w[0], oo = base(w), list = (o.react && o.react[k]) || [];
      if (Cd && Cd.k === k) { const u = Math.min(1.05, snap(tc, Cd.raise, 0.22)); oo.pose2 = reachPose('tplLuUp_' + k, oo, 'r', Cd.up || [w[1] + 148 * oo.f, w[2] - 385], 'fist', 'hang'); oo.pb = u;
        if (castOn(k)) { const [hx, hy] = handOf(k, oo, 'r'); card(c, t, hx, hy, u); } }            // card first: the fist holds its corner
      tplWho(c, k, oo, t, list); }
    if (!noTag) tplTag(c, t, o.tag && { x: 100, y: 215, size: 40, seed: sd + 10, ...o.tag }); }
  return { people,
    draw(c, t) { if (o.under) o.under(c, t, cc => people(cc, t)); else people(c, t); },
    // option B: o.underSheets (t, near) => the place's sheets with the people in its near layer (e.g. (t, near) => xxWide.sheets(t, near))
    sheets: t => [...(o.underSheets ? o.underSheets(t, cc => people(cc, t, true)) : [{ ...SHEETS.mid, draw: q => people(q, t, true) }]), tplTagSheet(t, o.tag && { x: 100, y: 215, size: 40, seed: sd + 10, ...o.tag })],
    ppl: () => WHO.map(w => tplP(w[1], w[2], w[3], w[0])),
    ev(add, ev, S) { tplTagEv(o.tag, add, ev, S);
      for (const k in (o.react || {})) for (const r of o.react[k]) { if (r[0] === 'raise') add(r[1], 'sweep-small', -30); else if (r[0] === 'nod') add(r[1], 'sweep-small', -32); }
      if (Cd) { add(Cd.raise, 'quick-swoosh-accent', -22); add(Cd.raise + 0.05, 'paper-flick', -24); if (Cd.hit != null) add(Cd.hit, 'paper-flick', -28); } } }; }

// ---------- 6. WIDE: a place wide with its life; the block's gags go in `near` / `far` (K tower_grey, value_15t; A/E trading floor) ----------
// o: place (c, t, layers) => draws the place, layers = { far, near } (e.g. (c, t, L) => towerView(c, t, L, { time: 'grey' })),
//    far / near (c, t) => the block's own things in front of the far wall / on the floor, ppl () => [...], bed [file, t0, t1, dB?], sounds [[t, file, dB], …].
// option B: o.sheets (t, layers) => the place as sheets (placeSheets(name, t, opts, layers)); without it the wide is ONE sheet (= flat)
function tplWide(o) { const lay = (t, extraNear) => ({ far: cc => o.far && o.far(cc, t), near: cc => { if (o.near) o.near(cc, t); if (extraNear) extraNear(cc); } });
  return { draw(c, t, extraNear) { o.place(c, t, lay(t, extraNear)); },
    sheets(t, extraNear) { return o.sheets ? o.sheets(t, lay(t, extraNear)) : [{ p: 1, draw: q => o.place(q, t, lay(t, extraNear)) }]; },
    ppl: o.ppl, ev(add) { for (const s of (o.sounds || [])) add(...s); } }; }
function tplBed(b) { if (b) BEDS.push(b); }

// ---------- 7. HOST B: the host pops up from the bottom over a wide and reacts as the counter changes (K value_15t; Part 5 H value_965) ----------
// Returns the HOSTS entry (Part 6 p6.js hostOutside draws it) + its sounds. o: id (view), side 'left' | 'right', react { t, kind 'wince' | 'look' |
// 'writes-it' | 'double-take', expr ('cringe') }, expr0 ('sympathetic'), out (s before the view's end to sink, 0.62), aim [x, y] (screen point, the counter),
// keep [[x0, y0, x1, y1, 'what'], …] (what he must not cover), H (1050).
function tplHostB(o) { const a = V0(o.id), b = V1(o.id), left = (o.side || 'left') === 'left', tOut = (b - a) - (o.out ?? 0.62), R = o.react || {};
  const h = { kind: 'B', x: o.x ?? (left ? 230 : 1690), H: o.H || 1050, f: left ? 1 : -1, tIn: 0.02, tOut, aim: o.aim || [1600, 150], aimScreen: () => o.aim || [1600, 150],
    keys: [[0, o.expr0 || 'sympathetic', 'hang']], keep: o.keep || [] };
  if (R.t != null) { h.look = R.t; h.lookKind = R.kind || 'look'; h.lookAt = () => 0.85; h.keys.push([R.t + 0.3 - a, R.expr || 'cringe', R.pose || R.expr || 'cringe']); }
  HOSTS[o.id] = h;
  return { host: h, ev(add) { add(a + 0.03, 'sweep-small', -26); if (R.t != null) add(R.t + 0.3, 'sweep-small', -30); add(a + tOut, 'sweep-small', -28); } }; }

// ---------- 8. DOC: ONE document slides onto a desk, its lines write on, a stamp slams down with a jolt (Part 5 raid review_memo; desk_docs 13 % of views) ----------
// o: t0 (it slides in), from [dx, dy] (where it slides from, [0, 900]), x y w h (its top-left + size: 610 230 700 620), head { text, col } (a coloured band),
//    lines [[t, 'TEXT', size?, col?], …] (written on at t), stamp { t, text, x, y, size, col, rot } (slams at t: pass hits: [[t, 9]] to the camera),
//    tag { text, t, x, y }, cue { text, t, x, y }, desk { col, mug, pen } | false, paper ('#FFFFFF'), seed.
function tplDoc(o) { const sd = o.seed || 7100, x = o.x ?? 610, y = o.y ?? 230, w = o.w ?? 700, h = o.h ?? 620, fr = o.from || [0, 900];
  function doc(c, t) { const u = o.t0 != null ? snap(t, o.t0, 0.3) : 1, ox = (1 - u) * fr[0], oy = (1 - u) * fr[1], rot = (1 - u) * 0.08 - 0.015;
    at(c, x + w / 2 + ox, y + h / 2 + oy, 1, q => { q.rotate(rot); q.translate(-w / 2, -h / 2);
      mshape(q, p => p.rect(0, 0, w, h), o.paper || '#FFFFFF', { seed: sd, dx: 3, dy: 2, lw: 3 });
      if (o.head) { mshape(q, p => p.rect(0, 0, w, 70), o.head.col || PB.teal, { seed: sd + 1, dx: 2, dy: 1, lw: 2.6 }); mtext(q, o.head.text, w / 2, 50, 40, '#FFFFFF', { seed: sd + 2 }); }
      (o.lines || []).forEach(([lt, s, size, col], i) => { const ly = (o.head ? 150 : 90) + i * 78; if (s) writeOn(q, t, lt, s, 50, ly, size || 44, col || null, { rate: 26, align: 'left', seed: sd + 10 + i * 2 });
        else mshape(q, p => { p.moveTo(50, ly - 12); p.lineTo(w - 60 - (i % 3) * 70, ly - 12); }, null, { seed: sd + 10 + i * 2, lw: 2.2, ink: '#B9AE99' }); }); }); }
  return { doc,
    draw(c, t) { if (o.desk !== false) tplDesk(c, { seed: sd - 10, ...(o.desk || {}) }); doc(c, t);
      const S = o.stamp; if (S && t >= S.t) stamp(c, t, S.t - 0.12, S.x ?? x + w / 2, S.y ?? y + h / 2, S.text, { size: S.size || 70, col: S.col || PB.coral, rot: S.rot ?? -0.12, seed: sd + 40 });
      tplTag(c, t, o.tag && { x: 184, y: 250, size: 38, seed: sd + 41, ...o.tag }); if (o.cue) tplTag(c, t, { style: 'cue', size: 64, x: 450, y: 520, seed: sd + 42, ...o.cue }); },
    sheets: t => [...(o.desk !== false ? [tplDeskSheet(sd - 10, o.desk)] : []), { ...SHEETS.near, draw: q => { doc(q, t);
      const S = o.stamp; if (S && t >= S.t) stamp(q, t, S.t - 0.12, S.x ?? x + w / 2, S.y ?? y + h / 2, S.text, { size: S.size || 70, col: S.col || PB.coral, rot: S.rot ?? -0.12, seed: sd + 40 }); } },
      tplTagSheet(t, o.tag && { x: 184, y: 250, size: 38, seed: sd + 41, ...o.tag }, o.cue && { style: 'cue', size: 64, x: 450, y: 520, seed: sd + 42, ...o.cue })],
    ev(add, ev, S) { if (o.t0 != null) add(o.t0, 'paper-slide', -22); (o.lines || []).forEach(l => l[1] && add(l[0], S.write, -22));
      if (o.stamp) { add(o.stamp.t - 0.12, 'quick-swoosh-accent', -22); add(o.stamp.t, 'stamp-thud', -12); add(o.stamp.t, 'drum-impact-subtle', -16); }
      tplTagEv(o.tag, add, ev, S); if (o.cue) ev.push(...cueEvents([{ t: o.cue.t }])); } }; }

// ---------- 9. CARD: a card slides in over the view, its lines write on, one word is underlined, a pin pops (Part 4 reddit reply_card, Part 5 side; 8 % of views) ----------
// o: t0, x y w h (1215 330 375 370), slide (0.35 s) + off (820 px, from the right), band { col PB.teal, dots true } (a window bar) or { text },
//    lines [[t, 'TEXT', size?, col?], …], under { t, line (index), word } (an underline under that word), pin (t), paper ('#FFFDF6'), seed.
//    Draw it OVER the view's world: draw: (c, t) => { world(c, t); card.draw(c, t); }.
function tplCard(o) { const sd = o.seed || 7200, X = o.x ?? 1215, Y = o.y ?? 330, Wd = o.w ?? 375, Hd = o.h ?? 370, SL = o.slide ?? 0.35, OFF = o.off ?? 820, B = o.band || { dots: true };
  const ly = i => 118 + i * 66;
  return {
    draw(c, t) { const d = t - o.t0; if (d < 0) return; const off = (1 - snapOut(clamp(d / SL))) * OFF, rot = 0.03 * (1 - clamp(d / SL));
      c.save(); c.translate(X + Wd / 2 + off, Y + Hd / 2); c.rotate(rot); c.translate(-Wd / 2, -Hd / 2);
      mshape(c, q => q.rect(0, 0, Wd, Hd), o.paper || '#FFFDF6', { seed: sd, dx: 3, dy: 2, lw: 3.4 });
      mshape(c, q => q.rect(0, 0, Wd, 44), B.col || PB.teal, { seed: sd + 1, dx: 2, dy: 1, lw: 3 });
      if (B.text) mtext(c, B.text, Wd / 2, 34, 30, '#FFFFFF', { seed: sd + 2 });
      else if (B.dots !== false) { c.save(); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(26 + i * 24, 22, 6, 0, 7); c.fill(); } c.restore(); }
      (o.lines || []).forEach(([t0, s, size, col], i) => writeOn(c, t, t0, s, 34, ly(i), size || 44, col || null, { rate: 26, align: 'left', seed: sd + 3 + i * 2 }));
      const U = o.under; if (U && t >= U.t) { const L = o.lines[U.line], size = L[2] || 44; c.save(); c.font = `${size}px "Marker Felt"`;
        const pre = U.word ? L[1].slice(0, L[1].indexOf(U.word)) : '', x0 = 34 + c.measureText(pre).width, ww = c.measureText(U.word || L[1]).width; c.restore();
        underlineOn(c, t, U.t, x0 - 4, x0 + ww + 8, ly(U.line) + 16, { col: PB.coral, lw: 7, seed: sd + 30 }); }
      c.restore();
      if (o.pin != null && t >= o.pin) { const k = pop(clamp((t - o.pin) / 0.2)); c.save(); c.translate(X + Wd / 2, Y + 8); c.scale(k, k);
        mshape(c, q => q.arc(0, 0, 14, 0, 7), PB.coral, { seed: sd + 31, dx: 1, dy: 1, lw: 2.6 }); c.restore(); } },
    sheet(t) { return { ...SHEETS.near, lift: 14, draw: q => this.draw(q, t) }; },          // option B: the card as one lifted sheet over the view's sheets
    ev(add, ev, S) { add(o.t0, 'paper-slide', -22); (o.lines || []).forEach(l => add(l[0], S.write, -24)); if (o.under) add(o.under.t, S.write, -20); if (o.pin != null) add(o.pin, S.badge, -20); } }; }

// ---------- 10. CAMERAS: one drawer, many views (the host's clue page, a place drawn once for a block: 10 % of views are camera-only entries) ----------
// tplCams(draw, { view_id: mv, … }, extra) -> every view gets the same draw (and extra: ppl, host …). Alternate sizes so no two cuts match (no jump cuts).
function tplCams(draw, cams, extra = {}) { for (const id in cams) VIEWS[id] = { mv: cams[id], draw, ...extra }; }

// ---------- 11. CHART: a flip-chart easel (or a bare paper panel) with bars that spring up on their words (Part 6 E bkEasel + bkSalesPg; charts 3.5 % of views) ----------
// o: x0 x1 y0 y1 (the paper: 1300 1800 380 800), easel (true: legs + top bar + tray; false: the paper alone, e.g. on a page or a wall),
//    title { text, col } (written on at the top), bars [{ label, h (px at full), col, t (it springs up at t; null = already up) }, …],
//    axis (y of the base line, default y1 - 100), cue { text, t, x, y, approx } (a cue over the view), mark { t, i } (a dashed coral box + ? over bar i), seed.
function tplChart(o) { const x0 = o.x0 ?? 1300, x1 = o.x1 ?? 1800, y0 = o.y0 ?? 380, y1 = o.y1 ?? 800, sd = o.seed || 7300, ax = o.axis ?? y1 - 100, B = o.bars || [];
  const bw = Math.min(90, (x1 - x0 - 120) / Math.max(1, B.length) * 0.6), gap = (x1 - x0 - 80) / Math.max(1, B.length), bx = i => x0 + 40 + gap * (i + 0.5) - bw / 2;
  const hAt = (b, t) => { if (b.t == null) return b.h; const p = clamp((t - b.t) / 0.75); return p <= 0 ? 0 : b.h * (1 - Math.exp(-6 * p) * Math.cos(9 * p)); };
  function draw(c, t) { const tc = twos(t);
    if (o.easel !== false) { mshape(c, q => capsule(q, (x0 + x1) / 2, y1 - 10, (x0 + x1) / 2 + 2, 878, 6, 6), '#B08A5E', { seed: sd, dx: 1, dy: 1, lw: 2.2 });
      mshape(c, q => { capsule(q, x0 + 40, y0 - 20, x0 + 8, 915, 8, 8); capsule(q, x1 - 40, y0 - 20, x1 - 8, 915, 8, 8); }, WOOD, { seed: sd + 1, dx: 2, dy: 1 });
      shadowE(c, x0 + 8, 917, 26, 5, 0.18); shadowE(c, x1 - 8, 917, 26, 5, 0.18); }
    mshape(c, q => q.rect(x0, y0, x1 - x0, y1 - y0), '#FFFFFF', { seed: sd + 2, dx: 3, dy: 2 });
    if (o.easel !== false) { mshape(c, q => q.rect(x0 - 12, y0 - 14, x1 - x0 + 24, 22), PT.slate, { seed: sd + 3, dx: 1, dy: 1 });
      mshape(c, q => q.rect(x0 - 6, y1, x1 - x0 + 12, 14), WOOD, { seed: sd + 4, dx: 1, dy: 1 }); }
    if (o.title) mtext(c, o.title.text, (x0 + x1) / 2, y0 + 60, 44, o.title.col || PB.mint, { seed: sd + 5 });
    mshape(c, q => { q.moveTo(x0 + 40, ax); q.lineTo(x1 - 30, ax); }, null, { seed: sd + 6, lw: 4 });
    B.forEach((b, i) => { const h = hAt(b, tc); if (h > 1) mshape(c, q => q.rect(bx(i), ax - h, bw, h), b.col || PB.teal, { seed: sd + 10 + i * 3, dx: 2, dy: 1, lw: 3 });
      if (b.label) mtext(c, b.label, bx(i) + bw / 2, ax + 36, 26, null, { seed: sd + 11 + i * 3, passes: 1 }); });
    const M = o.mark; if (M && t >= M.t) at(c, bx(M.i) + bw / 2, ax, pop(clamp((t - M.t) / 0.3)), q => { q.save(); q.setLineDash([10, 8]); q.strokeStyle = PB.coral; q.lineWidth = 4;
      q.strokeRect(-36, 4, 72, 82); q.restore(); mtext(q, '?', 0, 62, 46, PB.coral, { seed: sd + 40 }); });
    if (o.cue) tplTag(c, t, { style: 'cue', size: 64, x: 640, y: 300, seed: sd + 41, ...o.cue }); }
  return { draw, sheet: t => ({ ...SHEETS.near, draw: q => draw(q, t) }),      // option B: the chart as one lifted sheet
    ev(add, ev, S) { B.forEach(b => b.t != null && add(b.t, S.badge, -22)); if (o.mark) add(o.mark.t, S.write, -22); if (o.cue) ev.push(...cueEvents([{ t: o.cue.t }])); } }; }

// ---------- OPTION B (vid5+; owner, 7 Dec: "Yes, write the brief with option B"; SCENES_ACT1_BRIEF.md). OPT-IN: nothing below runs and no view
// changes unless the part's own file calls tplOptionB() (vid5 p1.js does; vid4 never does, so its blocks and drafts are unchanged). ----------
//   tplOptionB()              for this page: calm pacing (calm.js calmOn), the bold + punch labels and cues (labels.js labelStyle('bold',
//                             { motion: 'punch' })), and depth sheets per view (tplUse copies a bundle's sheets(t) into VIEWS[id].sheets).
//                             Load order: … acting.js, calm.js, depth.js, labels.js, templates.js (draft.py adds them for option_b parts).
//   tplViewDraw(c, v, sh, t)  the part's viewDraw core: v.sheets -> depth.js drawSheets (flat with window.FLAT), else drawShot as before.
//                             v.dof overrides the softness (default tplDof(v.mv)), v.focus the focus plane (1).
//   tplDof(mv)                DOF by the camera's zoom: < 1.2 wide (2.2), < 2.3 medium (9), else close (8)  (depth.js DOF, the test's values)
//   placeSheets(name, t, o, who)  a kit place as sheets, in drawPlace's order: back (wall, floor, its life; p 0.72) · mid (far people, the
//                             furniture, its mid life, near people; p 1, lift 8) · front (its foreground props; p 1.12, lift 12) if it has one
//   tplDeskSheet(seed, desk)  the top-down desk of the inserts as a back sheet (p 0.9: a desk top moves a little less than what lies on it)
//   tplTagSheet(t, …tags)     the view's tags / cues as the top sheet (p 1, no lift: the bold look has its own ink drop)
//   tplNameTag(c, t, t0, who, text, o)   a name tag ABOVE a person's head, never on it (the B / C tags are opaque: the sketch anchor
//                             x + 0.2H, y - 0.78H covered the top of the head). who = [x, y, H] (feet, height) or tplP(); o: swipeLabel's
//                             options + gap (px between the head top and the tag, default 0.05 H). Centred on the head, kept 40 px inside the page.
const TPL_B = { on: false };
function tplOptionB() { if (TPL_B.on) return;
  if (typeof calmOn !== 'function' || typeof labelStyle !== 'function' || typeof drawSheets !== 'function') throw new Error('option B needs calm.js, depth.js and labels.js loaded before templates.js');
  TPL_B.on = true; calmOn(); labelStyle('bold', { motion: 'punch' }); }
const tplDof = mv => { const z = mv.a ? mv.a[0] : 1; return z < 1.2 ? DOF.wide : z < 2.3 ? DOF.medium : DOF.close; };
function tplViewDraw(c, v, sh, t) { if (TPL_B.on && v.sheets) return drawSheets(c, sh, t, { mv: v.mv, dof: v.dof ?? tplDof(v.mv), focus: v.focus ?? 1, planes: v.sheets(t) });
  drawShot(c, v.mv, sh, t, q => v.draw(q, t)); }
function placeSheets(name, t, o = {}, who = {}) { const P = PLACES[name]; if (!P) throw new Error('no place ' + name);
  const S = [{ ...SHEETS.back, draw: q => { P.back(q, t, o); if (LIFE[name]) panelClip(q, () => LIFE[name](q, t + (o.lifeOff || 0), o)); } },
    { ...SHEETS.mid, draw: q => { if (who.far) who.far(q); if (P.mid) P.mid(q, t, o); if (LIFE_MID[name]) LIFE_MID[name](q, t, o); if (who.near) who.near(q); } }];
  if (P.front) S.push({ p: 1.12, lift: 12, draw: q => P.front(q, t, o) });
  return S; }
const tplDeskSheet = (seed, desk) => ({ p: 0.9, draw: q => tplDesk(q, { seed, ...(desk || {}) }) });
const tplTagSheet = (t, ...tags) => ({ p: 1, draw: q => tags.forEach(g => g && tplTag(q, t, g)) });
function tplNameTag(c, t, t0, who, text, o = {}) { const [x, y, H] = Array.isArray(who) ? who : [who.x, who.y, who.H];
  const size = o.size || 40, g = (typeof LBL !== 'undefined' && LBL.look !== 'marker') ? LBL.grow : 1, s = size * g;
  c.save(); c.font = `${s}px "Marker Felt"`; const w = c.measureText(text).width + 28 + s * 0.17; c.restore();
  const bottom = s * (g > 1 ? 0.41 : 0.33) + 4, gap = o.gap ?? 0.05 * H;                       // the tag's box bottom below its baseline (+ the bold pad)
  const ax = clamp(x - w / 2, 40, W - 40 - w), ay = y - H - gap - bottom;                     // head top ~ y - H (rig: feet at y, height H)
  return swipeLabel(c, t, t0, ax, ay, text, { col: PB.marigold, seed: 160, ...o, size }); }

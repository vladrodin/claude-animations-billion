// Part 1 block: EXCHANGE (slide:exchange_wide .. still_q): the crypto exchange, April 2022. Edit ONLY this file for these views.
// Rework 27 Nov (REWORK_BRIEF.md, owner notes 1/6/7): no background gag here (FTX's customers later lost money), restrained acting,
// every visible action heard. The cheque is one object from start to end:
//   exchange_wide  SBF reaches into his jacket, pulls out the rolled cheque and unrolls it between his hands; holds it up on "cheque";
//                  Dario's eyebrows go up and his hands come off his hips
//   big_cheque     the amount writes on ("580"); SBF lifts it a little on "million"
//   sbf            SBF holds it up in one hand (it tips a touch), takes a pen from his collar, signs ("leads the round") from under the
//                  cheque's bottom edge, puts the pen back. His arms stay BEHIND the cheque (only the hands in front), so $580,000,000 is never covered
//   coins / slice  the coin screen swaps coins (a slide sound each swap), FTX writes on it ("called FTX"); then an insert on screen 3: the
//                  $580M ROUND bar fills 500/580 in FTX's lavender on "Most of it comes", FTX $500M writes on, a marker loop on "itself"
//   startup        both walk to the table; SBF holds the cheque out by one edge, Dario takes it (hand to hand)
//   handshake      Dario lays it flat on the table, they shake (hands land on each other), Dario's eyebrows go up with a small "hmm"
//   still_q        the host pops in (B, right) and crosses his arms (deadpan); they keep shaking; "VALUE?" slaps on at "worth"
// 30 Nov watch fixes (notes_exchange.md): coins -> slice was a jump cut (same two screens at 0.86x) and the coral pie read as "FTX owns most
// of Anthropic": slice is now a 1.5x tighter insert on a different screen with the round as a bar; SBF's pen arm no longer lies across the
// amount; the handshake camera keeps the $ ??? counter on plain wall; the host's fedup steam puff (it read as a floating hand) is gone.
// times below were set against the timeline where exchange_wide started at 111.40 s; X0() moves them with the view (27 Nov round 2: the
// shorter pause before the office moved this block 1.15 s earlier and the fixed times broke the handshake)
// 27 Nov, John's voice: the block's times were tuned to the scratch voice (its exchange_wide at 110.25 s). X_WARP maps that timeline
// to John's, word start to word start and word end to word end (both timelines list the same script words), so every action keeps its
// place against the words (in a pause: the same share of the pause). Regenerate the table if the voice is re-recorded.
// 30 Nov, Kai's voice (script v2.3): the second column remapped John -> Kai word start to word start and word end to word end over
// a1_seriesB_1..a1_clue_1 (a1_seriesB_2 reworded: its shared words anchor it), plus the view starts (main chat).
const X_WARP = [[110.25,134.866],[110.4,134.996],[110.52,135.356],[110.82,135.636],[111.4,136.176],[111.88,136.796],[112.06,137.036],[112.36,137.396],[112.86,137.636],[113.12,138.496],[114.22,139.636],[114.78,140.516],[114.96,140.796],[115.42,141.236],[115.64,141.436],[115.96,141.796],[116.24,142.036],[116.48,142.236],[116.74,142.656],[116.86,142.756],[117.02,142.916],[117.18,143.056],[117.52,143.296],[118.22,144.216],[118.82,144.436],[119.97,145.136],[120.27,145.666],[120.49,145.866],[120.61,146.006],[120.71,146.046],[120.89,146.217],[121.73,146.972],[121.97,147.143],[122.25,147.435],[122.59,147.9],[122.71,147.986],[122.79,148.046],[122.95,148.186],[123.33,148.506],[124.19,149.326],[124.45,149.566],[124.65,149.746],[124.77,149.846],[124.93,150.146],[125.33,150.626],[126.02,151.136],[126.08,151.836],[126.28,152.116],[126.54,152.596],[126.68,152.876],[127.02,153.356],[127.2,153.596],[127.3,153.676],[127.56,154.016],[127.78,154.216],[127.98,154.496],[129.24,155.616],[129.37,156.156],[129.49,156.396],[129.69,156.936],[129.93,157.196],[130.1,157.356],[130.67,157.836],[130.93,157.936],[131.35,158.276],[131.73,158.976],[131.97,159.296],[132.27,159.556],[132.73,160.036],[132.95,160.316],[133.23,160.616],[133.55,161.056],[133.61,161.216],[133.87,161.556],[134.23,162.216],[134.35,162.436],[134.55,162.696],[134.85,163.256],[135.15,163.636],[136.76,165.366]];
const xWarp = tk => { const W = X_WARP, n = W.length; if (tk <= W[0][0]) return W[0][1] + tk - W[0][0]; if (tk >= W[n - 1][0]) return W[n - 1][1] + tk - W[n - 1][0];
  let i = 1; while (W[i][0] < tk) i++; const [a0, b0] = W[i - 1], [a1, b1] = W[i]; return b0 + (b1 - b0) * (tk - a0) / (a1 - a0); };
const X0 = s => xWarp(s - 111.4 + 110.25) + V0('exchange_wide') - X_WARP[0][1];   // + the view's own start, so it still follows a moved block
const t580 = T('a1_seriesB', 'five hundred eighty'), tSBF = T('a1_seriesB', 'Sam Bankman-Fried'), tCrypto = T('a1_seriesB', 'a cryptocurrency exchange'), t500 = T('a1_seriesB', 'Most of it'), tDream = T('a1_seriesB', 'a dream investor'), tAgain = T('a1_seriesB', 'Again, nobody says');
const EXO = { lifeOff: 3, extras: false };
const SB_R = [1340, 912, 440], DA_L = [330, 912, 440], SB_T = [1090, 860, 410], DA_T = [830, 860, 410];
const tStart = V0('startup');
const xact = act;                                                               // (chk.js declares its own `act`: keep a handle on rig.js's)
// word times inside the block (voice/words.json via timeline.js; checked 27 Nov)
const X_NOBODY = WORDS.find(w => w[0] === 'nobody' && w[1] > X0(126.5))[1];   // still_q: a "?" pops beside the $ ??? counter (he looks at it) on "nobody says" (27 Nov)
const X_FTX = X0(119.97), X_OWN = WORDS.find(w => w[0].replace(/[^A-Za-z]/g, '') === 'itself' && w[1] > t500)[1], X_WORTH = X0(128.93), SIGN0 = X0(116.5), SIGN_D = 0.9;
const xseg = (t, a, d) => E(clamp((t - a) / d)), xbump = (t, a, d) => Math.sin(Math.PI * clamp((t - a) / d)), mixP = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ---------- the $580M cheque (300 x 130 at H 440, scaled with the person holding it) ----------
const XS = Hh => Hh / 440, XCY = o => o.y - 0.47 * o.H;                     // its scale, and the height a held cheque's centre sits at
// ch = { x, y (centre), s, rot, sy (1 upright .. 0.28 lying flat on the table), clip: [x0, x1] page range shown while it unrolls }
// SBF's signature (its own path, not cheque()'s o.sign): a short squiggle on the signature line's left part (local x 30..74), under the
// amount, so the signing hand stays under the cheque's bottom edge and never covers $580,000,000 (30 Nov watch fix)
const SIG = { x0: 30, w: 44, y: 41, amp: 10, k: 11 }, sigLocal = u => [SIG.x0 + SIG.w * u, SIG.y - Math.abs(Math.sin(u * SIG.k)) * SIG.amp];
function chq580(c, tc, ch) { c.save(); if (ch.clip) { c.beginPath(); c.rect(ch.clip[0], -1e4, ch.clip[1] - ch.clip[0], 2e4); c.clip(); }
  c.translate(ch.x, ch.y); c.rotate(ch.rot || 0); c.scale(ch.s, ch.s * (ch.sy || 1));
  cheque(c, -150, -65, 300, 130, '$580,000,000', { t: tc, at: t580 + 0.15, seed: 1620, band: PB.lavender });
  const p = since(tc, SIGN0, SIGN_D); if (p > 0) { const P = []; for (let i = 0; i <= 40; i++) P.push(sigLocal(i / 40)); strokePart(c, P, p, PB.ink, 3.4); }
  c.restore(); }
// the rolled-up cheque: a tube at (x, y), len 0..1 (pulled out of the jacket), rad (thins as it unrolls)
function roll580(c, r) { if (!r || r.len <= 0 || r.rad <= 1) return; const h = 132 * r.s * r.len, w = 2 * r.rad * r.s;
  mshape(c, q => q.rect(r.x - w / 2, r.y - h / 2, w, h), CHEQUE, { seed: 1630, dx: 1, dy: 1, lw: 2.4 }); mshape(c, q => q.rect(r.x - w / 2, r.y - h / 2, w, Math.min(h, 21 * r.s)), PB.lavender, { seed: 1631, dx: 1, dy: 1, lw: 2 }); }
// a local cheque point (in its 300 x 130 drawing, centre 0,0) on the page, and a cheque placed so local point lp lands on page point p
const chqPt = (ch, lx, ly) => { const X = lx * ch.s, Y = ly * ch.s * (ch.sy || 1), a = ch.rot || 0; return [ch.x + X * Math.cos(a) - Y * Math.sin(a), ch.y + X * Math.sin(a) + Y * Math.cos(a)]; };
const chqBy = (p, lp, s, rot = 0, sy = 1) => { const q = chqPt({ x: 0, y: 0, s, rot, sy }, lp[0], lp[1]); return { x: p[0] - q[0], y: p[1] - q[1], s, rot, sy }; };
// the signature (SIG above) and where the pen's tip is on it now
const sigPt = (ch, u) => chqPt(ch, ...sigLocal(u));
const sigU = tc => (Math.max(1, Math.floor(41 * since(tc, SIGN0, SIGN_D))) - 1) / 40;
// the pen: a marigold barrel inked round, a dark nib (an all-ink pen vanished against his dark hand: watch 30 Nov)
const pen580 = (c, hand, tip) => { const b = [hand[0] + 0.45 * (hand[0] - tip[0]), hand[1] + 0.45 * (hand[1] - tip[1])], n = mixP(b, tip, 0.82), line = (p0, p1) => q => { q.moveTo(p0[0], p0[1]); q.lineTo(p1[0], p1[1]); };
  mshape(c, line(b, tip), null, { seed: 1640, lw: 10 }); mshape(c, line(b, n), null, { seed: 1640, lw: 5, ink: PB.marigold }); mshape(c, line(n, tip), null, { seed: 1641, lw: 6 }); };

// ---------- people drawn in two passes, so a held prop sits between the body and the hands that hold it ----------
function exFig(k, o, t) { const tc = twos(t), L = life(SEED[k], tc, 0), oo = { look: 0.5, ...o }, [F, pal] = person(k, oo);
  F.T.sy = L.sy * (o.syR || 1); F.T.rot = (oo.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...oo, blink: true }).feats; return [F, pal]; }
// figs: [{ k, o, over: drawn after mid ('l' / 'r' a whole arm, 'hl' / 'hr' just the hand: a sign held from behind), drop: arms not drawn here,
//         only: draw just these arms }]; mid / after: the prop, the pen
function exDraw(c, t, figs, mid, after) { const isArm = (p, S) => S.some(s => p.g === 'hand' + s.slice(-1) || (s.length === 1 && p.g === 'arm' + s));
  const B = figs.filter(f => castOn(f.k)).map(f => [f, ...exFig(f.k, f.o, t)]);
  for (const [f, F, pal] of B) { if (f.only) continue; shadowE(c, f.o.x, f.o.y + 4, 70, 10, 0.1);
    drawFig(c, { ...F, parts: F.parts.filter(p => !isArm(p, [...(f.over || []), ...(f.drop || [])])) }, pal, SEED[f.k]); }
  if (mid) mid(c);
  for (const [f, F, pal] of B) { const S = f.only || f.over; if (S && S.length) drawFig(c, { ...F, parts: F.parts.filter(p => isArm(p, S)), armStart: 0, feats: [] }, pal, SEED[f.k]); }
  if (after) after(c); }
// this frame's pose: each hand in `hands` lands ON its page point (reachPose), the others keep the act()-blended pose
function exPose(k, o, hands) { const P = {};
  for (const s of ['l', 'r']) { if (hands[s]) { reachPose('EX_tmp', { ...CASTDEF[k], ...o }, s, hands[s], hands[s][2] || 'fist'); P[s] = POSE.EX_tmp[s]; continue; }
    const a = POSE[o.pose || 'hang'][s], b = POSE[o.pose2 || o.pose || 'hang'][s], u = o.pb ?? 1; P[s] = [lerp(a[0], b[0], u), lerp(a[1], b[1], u), u > 0.5 ? b[2] : a[2]]; }
  POSE['EX_' + k] = P; return { ...o, pose: 'EX_' + k, pose2: 'EX_' + k, pb: 1 }; }
// a walk from mark a to mark b (eased, with bob and rock, as before the rework); w = { t0, d }
function walkO(tc, a, b, w, f) { const p = clamp((tc - w.t0) / w.d), x = lerp(a[0], b[0], E(p)), moving = p > 0 && p < 1, ph = x / 180 * Math.PI;
  return { x, y: lerp(a[1], b[1], E(p)) - (moving ? Math.abs(Math.sin(ph)) * 9 : 0), H: lerp(a[2], b[2], E(p)), walk: moving ? ph : null, rot: moving ? 0.03 * Math.sin(ph) : 0, p }; }
const S_WALK = { t0: tStart + 0.15, d: 0.95 }, D_WALK = { t0: tStart + 0.05, d: 1.15 };

// ---------- the hand-over and the handshake (fixed page points at the table) ----------
const ST_S = XS(SB_T[2]), ST_CH = { x: SB_T[0] - 15, y: XCY({ y: SB_T[1], H: SB_T[2] }), s: ST_S, rot: 0, sy: 1 };   // SBF holds it out, pushed 15 px toward Dario
const D_GRIP = [-146, -40], A_PT = chqPt(ST_CH, ...D_GRIP), B_PT = [868, 736];       // Dario's grip (left edge, upper); where it is; where he lays it on the table
const SH = [963, 652], pump = tc => tc < X0(126.1) ? 0 : -lerp(8, 4, xseg(tc, X0(126.6), 0.5)) * Math.sin((tc - X0(126.1)) * 12);   // the handshake point and its up-and-down

// SBF (faceless, never talks, no emotion sounds): body, hands, the cheque he holds, the pen
function sbfAt(t) { const tc = twos(t), f = -1, w = walkO(tc, SB_R, SB_T, S_WALK, f), s = XS(w.H);
  let o = { x: w.x, y: w.y, H: w.H, f, walk: w.walk, rot: w.rot, expr: 'deadpan', ...(tc < X0(112.15) ? { pose: 'crossed', pose2: 'crossed', pb: 1 } : { pose: 'crossed', pose2: 'hang', pb: xseg(tc, X0(112.15), 0.3) }) };
  const cx = o.x, cy = XCY(o), lift = -12 * s * (xbump(tc, X0(113.55), 0.35) + xbump(tc, X0(114.9), 0.35)), rest = sd => handOf('sbf', o, sd);
  const gl = sd => f * (sd === 'l' ? -1 : 1) * 146, base = (sh = 0) => ({ x: cx + sh, y: cy + lift, s, rot: 0, sy: 1 }), both = ch => ({ l: chqPt(ch, gl('l'), 0), r: chqPt(ch, gl('r'), 0) });
  const J = [o.x - f * 0.03 * o.H, o.y - 0.55 * o.H];                               // inside the jacket (the roll); the collar (the pen) is K2 below
  let ch = null, roll = null, hands = {}, pen = null, over = [];
  if (tc < X0(112.15)) {}
  else if (tc < X0(112.4)) hands.r = mixP(handOf('sbf', { ...o, pose: 'crossed', pose2: 'crossed', pb: 1 }, 'r'), J, xseg(tc, X0(112.15), 0.25));          // reaches into his jacket
  else if (tc < X0(112.6)) { const u = xseg(tc, X0(112.4), 0.2); hands.r = mixP(J, [cx + f * 8, cy], u); roll = { x: hands.r[0], y: hands.r[1], s, len: u, rad: 13 }; over = ['hr']; }   // pulls out the roll
  else if (tc < X0(112.8)) { hands.r = [cx + f * 8, cy]; hands.l = mixP(rest('l'), [cx - f * 8, cy], xseg(tc, X0(112.6), 0.2)); roll = { x: cx + f * 8, y: cy, s, len: 1, rad: 13 }; over = ['hr', 'hl']; }
  else if (tc < X0(113.25)) { const u = xseg(tc, X0(112.8), 0.45), d = lerp(8, 146 * s, u), free = cx - f * (d + 4 * s); hands.r = [cx + f * d, cy]; hands.l = [cx - f * d, cy];   // unrolls it between his hands
    ch = { x: free + f * 150 * s, y: cy, s, rot: 0, sy: 1, clip: [Math.min(free, hands.r[0]), Math.max(free, hands.r[0])] }; roll = { x: hands.r[0], y: cy, s, len: 1, rad: lerp(13, 2, u) }; over = ['hr', 'hl']; }
  else if (tc < X0(116.05)) { ch = base(); hands = both(ch); over = ['hr', 'hl']; }   // both hands wrap its edges, arms behind it (30 Nov: in the sbf view his
                                                                                   // whole left arm was drawn in front and its elbow lay on the last "00")
  else if (tc < X0(117.9)) {   // one hand holds it up a little (it tips a touch); the other fetches the pen from his collar and signs from under the bottom edge
    // 30 Nov watch fix: the old pen hand came down across the face of the cheque and its arm covered "00" (the rig puts the elbow low, which lands on
    // the amount wherever the hand reaches the lower right in front). Now the arm stays behind the cheque all the time: the hand goes up the right
    // edge to his lapel (in front, above the cheque, just right of his head: at the collar it vanished on his dark head), pulls the pen out, goes
    // down BEHIND the cheque, signs with its fist on the bottom edge and the pen pointing up to the signature, goes back up behind it, puts the pen
    // away at the lapel and slides back down the edge to its grip. The amount is never covered.
    const T1 = X0(116.05), T2 = X0(116.3), T3 = X0(116.5), T4 = X0(117.45), T5 = X0(117.65), env = xseg(tc, T1, 0.25) - xseg(tc, T5, 0.25), b0 = base(), gR0 = chqPt(b0, gl('r'), 0);
    ch = env ? chqBy([gR0[0], gR0[1] - 14 * s * env], [gl('r'), 0], s, 0.025 * -f * env) : b0;
    hands.r = chqPt(ch, gl('r'), 0); const gL = chqPt(ch, gl('l'), 0), u = sigU(tc), tip = sigPt(ch, u), K2 = [o.x - f * 0.25 * o.H, o.y - 0.68 * o.H];   // K2: the lapel
    const fist = u2 => chqPt(ch, sigLocal(u2)[0] + 14, 58);                          // the signing fist on the bottom edge, just right of the pen tip
    // short holds at the lapel (A..B out, C..D back) so the pen is seen coming out and going away (it clicks at T2 / T5); the drops behind the cheque are fast
    const A = T1 + 0.18, B = T2 + 0.04, C = T4 + 0.1, D = T5 + 0.05;
    let front = true;
    if (tc < A) hands.l = mixP(gL, K2, xseg(tc, T1, A - T1));                                                  // up the edge to the lapel
    else if (tc < B) hands.l = K2;                                                                                // pulls the pen out
    else if (tc < T3) { hands.l = mixP(K2, fist(0), xseg(tc, B, T3 - B)); front = false; }                     // down behind the cheque
    else if (tc < T4) hands.l = fist(u);                                                                         // signs
    else if (tc < C) { hands.l = mixP(fist(1), K2, xseg(tc, T4, C - T4)); front = false; }                     // back up behind it
    else if (tc < D) hands.l = K2;                                                                                // puts the pen away
    else hands.l = mixP(K2, gL, xseg(tc, D, T5 + 0.25 - D));                                                     // back down the edge to its grip
    if (tc >= A && tc < D - 0.01) pen = { hand: hands.l, tip: tc >= T3 && tc < T4 ? tip : [hands.l[0] - 12, hands.l[1] - 26], front };
    over = front ? ['hr', 'hl'] : ['hr']; }
  else if (tc < X0(125.0)) { ch = base(); hands = both(ch); over = ['hr', 'hl']; }   // carries it (and on the walk to the table)
  else if (tc < X0(125.35)) { ch = base(f * 15 * xseg(tc, X0(125.0), 0.15)); hands.l = chqPt(ch, gl('l'), 0); if (tc < X0(125.2)) hands.r = mixP(chqPt(ch, gl('r'), 0), rest('r'), xseg(tc, X0(125.0), 0.2)); over = ['hr', 'hl']; }   // holds it out by one edge
  else if (tc < X0(125.55)) { hands.l = mixP(chqPt(ST_CH, gl('l'), 0), rest('l'), xseg(tc, X0(125.35), 0.2)); over = ['hl']; }   // lets go
  if (tc >= X0(125.95)) hands.r = [...mixP(rest('r'), [SH[0] + 6, SH[1] + pump(tc)], xseg(tc, X0(125.95), 0.15)), 'open'];   // the handshake
  return { o: exPose('sbf', o, hands), ch, roll, pen, over, layer: tc < tStart ? 'near' : 'far' }; }

// Dario: watches, raises his eyebrows at the cheque, walks to the table, takes the cheque, lays it down, shakes; one small "hmm"
const D_REACT = [['raise', X0(113.6)], ['raise', X0(126.42)]];
function darioAt(t) { const tc = twos(t), w = walkO(tc, DA_L, DA_T, D_WALK, 1), dip = 1 - 0.035 * (xseg(tc, X0(125.62), 0.25) - xseg(tc, X0(125.95), 0.2));   // a small knee dip to lay the cheque down
  const keys = [[0, 'smirk', 'hips'], [X0(113.75), 'smirk', 'hang'], [tStart, 'grin', 'hang']];
  const o = perform({ x: w.x, y: w.y, H: w.H, f: 1, walk: w.walk, rot: w.rot, syR: dip, ...xact(keys, tc) }, D_REACT, tc), rest = handOf('dario', o, 'r');
  let hands = {}, ch = null, over = [];
  if (tc >= X0(125.1) && tc < X0(125.35)) { hands.r = mixP(rest, A_PT, xseg(tc, X0(125.1), 0.15)); over = ['r']; }                                  // reaches for it
  else if (tc >= X0(125.35) && tc < X0(125.62)) { hands.r = A_PT; ch = chqBy(A_PT, D_GRIP, ST_S, 0.06 * xseg(tc, X0(125.35), 0.2)); over = ['r']; }  // takes it (it sags from his grip)
  else if (tc >= X0(125.62) && tc < X0(125.92)) { const u = xseg(tc, X0(125.62), 0.3); hands.r = mixP(A_PT, B_PT, u); ch = chqBy(hands.r, D_GRIP, ST_S, lerp(0.06, 0, u), lerp(1, 0.28, u)); over = ['r']; }   // lays it on the table
  else if (tc >= X0(125.92)) { ch = chqBy(B_PT, D_GRIP, ST_S, 0, 0.28); hands.r = tc < X0(125.95) ? B_PT : [...mixP(B_PT, [SH[0] - 6, SH[1] + pump(tc)], xseg(tc, X0(125.95), 0.15)), 'open']; over = ['r']; }
  return { o: exPose('dario', o, hands), ch, over, layer: w.p >= 0.5 ? 'far' : 'near' }; }

function exCast(t) { const tc = twos(t), S = sbfAt(t), D = darioAt(t), L = { far: [], near: [] }, M = { far: [], near: [] }, A = { far: [], near: [] };
  if (tc < V0('handshake')) {                                                  // whoever holds the cheque draws it between their body and hands
    L[D.layer].push({ k: 'dario', o: D.o, over: D.over }); L[S.layer].push({ k: 'sbf', o: S.o, over: S.over });
    const pen = c => { if (castOn('sbf')) pen580(c, S.pen.hand, S.pen.tip); };
    if (S.pen && !S.pen.front) M[S.layer].push(pen);                           // a pen in a hand behind the cheque goes under the cheque
    if (S.ch || S.roll) M[S.layer].push(c => { if (S.ch) chq580(c, tc, S.ch); roll580(c, S.roll); });
    if (D.ch) M[D.layer].push(c => chq580(c, tc, D.ch));
    if (S.pen && S.pen.front) A[S.layer].push(pen);
  } else {                                                                     // at the table: the cheque goes down ON the table top, so it and Dario's hand draw in front of it
    L.far.push({ k: 'dario', o: D.o, drop: ['r'] }, { k: 'sbf', o: S.o }); L.near.push({ k: 'dario', o: D.o, only: ['r'] }); M.near.push(c => chq580(c, tc, D.ch)); }
  const go = k => c => exDraw(c, t, L[k], M[k].length ? cc => M[k].forEach(f => f(cc)) : null, A[k].length ? cc => A[k].forEach(f => f(cc)) : null);
  return { far: go('far'), near: go('near') }; }

// ---------- the screens: coins swapping on screen 1 (FTX written on it), the $580M round as a bar on screen 3 ----------
// 30 Nov watch fix: the round was a pie on screen 2 whose big slice turned coral right after the office pie, where coral is the investors'
// slice OF ANTHROPIC, so it read as "FTX owns most of Anthropic". facts.json: FTX put up $500M of the $580M ROUND. Now a bar titled
// $580M ROUND (beige = the whole round) whose FTX part fills 500/580 of it in lavender (FTX's colour: its tag, the cheque's band, FTX on the
// coin screen) on "Most of it comes", FTX writes on at "FTX", $500M under it, the marker loop round FTX's part on "itself". It is on screen 3
// (x 900), so the slice insert is a different picture from the coins insert and clear of the CRYPTO EXCHANGE tag; it is up from t500 - 0.3
// (off frame in coins, unseen before the slice cut, so no sound).
const RD = [900, 200], RD_ON = t500 - 0.3, RD_FILL = t500 + 0.08, RD_FTX = WORDS.find(w => w[0].replace(/[^A-Za-z]/g, '') === 'FTX' && w[1] > t500)[1];
const RD_X0 = 922, RD_X1 = 1098, RD_XF = RD_X0 + (RD_X1 - RD_X0) * 500 / 580, RD_XC = (RD_X0 + RD_XF) / 2;
// the loop round FTX / $500M: circleOn's path (start, overshoot) with a third of its jitter (circleOn's 8 px wobble is 37 px at this insert's 4.6x);
// tall and narrow so it stays inside FTX's lavender part and never takes in the beige rest of the round
const RD_LOOP = (() => { const r = rng(1617), P = []; for (let i = 0; i <= 80; i++) { const a = -2.6 + i / 80 * Math.PI * 2.15; P.push([RD_XC + Math.cos(a) * (66 + r() * 2.6), 295 + Math.sin(a) * (53 + r() * 2)]); } return P; })();
function exchangeScreens(c, t) {
  if (t >= tCrypto - 0.2) { const x = 400, y = 200, w = 220, h = 160, p = ((t - tCrypto) % 1.4) / 1.4, e = E(clamp(p * 1.6));
    c.save(); c.fillStyle = '#FFFFFF'; c.fillRect(x + 8, y + 8, w - 16, h - 16); c.restore();
    for (const [k, sym, col] of [[0, 'B', PB.marigold], [1, '$', '#BFE3C0']]) { const sx = lerp(x + 50, x + w - 50, k ? 1 - e : e), sy = y + 80 - Math.sin(e * Math.PI) * 30 * (k ? -1 : 1);
      mshape(c, q => q.arc(sx, sy, 30, 0, 7), col, { seed: 1601 + k, dx: 2, dy: 1, lw: 3 }); mtext(c, sym, sx, sy + 11, 32, null, { seed: 1603 + k }); }
    mtext(c, '⇄', x + w / 2, y + 140, 30, null, { seed: 1605 }); writeOn(c, t, X_FTX, 'FTX', x + 44, y + 38, 24, PB.lavender, { rate: 20, seed: 1606 }); }
  if (t >= RD_ON) { const [x, y] = RD, u = xseg(t, RD_FILL, 0.45); c.save(); c.fillStyle = '#FFFFFF'; c.fillRect(x + 8, y + 8, 204, 144); c.restore();
    mtext(c, '$580M ROUND', x + 110, y + 32, 24, null, { seed: 1612 });
    mshape(c, q => q.rect(RD_X0, y + 56, RD_X1 - RD_X0, 42), '#E6D9C0', { seed: 1610, dx: 2, dy: 1, lw: 3 });                     // the whole round (beige)
    if (u > 0) mshape(c, q => q.rect(RD_X0, y + 56, (RD_XF - RD_X0) * u, 42), PB.lavender, { seed: 1611, dx: 2, dy: 1, lw: 3 });   // FTX's part
    writeOn(c, t, RD_FTX, 'FTX', RD_XC, y + 89, 30, null, { rate: 20, seed: 1615 }); writeOn(c, t, RD_FTX + 0.16, '$500M', RD_XC, y + 135, 26, null, { rate: 30, seed: 1616 });
    drawOn(c, t, X_OWN, RD_LOOP, { col: PB.coral, lw: 4, dur: 0.38 }); } }   // "FTX itself": the marker loop round FTX / $500M
function exchangeView(c, t, cast) { drawPlace(c, 'exchange', t, placeO(EXO, {}), { far: cc => cast.far && cast.far(cc), near: cc => cast.near && cast.near(cc) });
  if (!R_().words) return; exchangeScreens(c, t); }
const exPpl = t => { const S = sbfAt(t).o, D = darioAt(t).o; return [P2(D.x, D.y, D.H, 'dario'), P2(S.x, S.y, S.H, 'sbf')]; };

Object.assign(HOSTS, {
  // deadpan, not fedup (30 Nov watch: fedup's steam is a still puff of four circles over his head that read as a floating hand)
  still_q: { kind: 'B', x: 1600, H: 900, f: -1, tIn: 0.12, tOut: V1('still_q') - V0('still_q') - 0.55, aim: [960, 560], look: tAgain + 0.2, keys: [[0, 'deadpan', 'hang'], [0.3, 'deadpan', 'crossed']],
    keep: [[860, 725, 1145, 765, 'the cheque on the table'], [930, 610, 1000, 690, 'the handshake']] } });
Object.assign(B_FOCUS, { slice: [900, 200, 1120, 360, 'the round screen'], coins: [400, 200, 620, 360, 'the coin screen'] });
Object.assign(VIEWS, {
  exchange_wide: { mv: MOVE.pan([1.0, 960, 540], { d: 80 }), draw: (c, t) => { exchangeView(c, t, exCast(t)); swipeLabel(c, t, V0('exchange_wide') + 0.3, 140, 118, 'APRIL 2022', { size: 52, seed: 2001 }); }, ppl: exPpl },
  big_cheque: { mv: MOVE.push(F('exchange', 'close', SB_R)), draw: (c, t) => exchangeView(c, t, exCast(t)), ppl: exPpl },
  sbf: { mv: LEVEL.low([2.0, 1250, 640]), draw: (c, t) => { exchangeView(c, t, exCast(t)); swipeLabel(c, t, tSBF + 0.05, 871, 618, 'SAM BANKMAN-FRIED', { size: 30, col: PB.coral, seed: 2002 }); swipeLabel(c, t, tSBF + 0.4, 871, 676, 'FTX', { size: 36, seed: 2003 }); }, ppl: exPpl },
  coins: { mv: MOVE.pan([3.0, 510, 255], { d: 30 }), draw: (c, t) => { exchangeView(c, t, exCast(t)); swipeLabel(c, t, tCrypto + 0.3, 405, 180, 'CRYPTO EXCHANGE', { size: 24, seed: 2004 }); }, ppl: exPpl },
  // 30 Nov: an insert on the round screen, 1.5x the coins insert (3.06 -> 4.6) and on another screen (was 2.6 on both screens: a jump cut);
  // centre y 270 keeps the $ ??? counter on the wall above screen 4, and the CRYPTO EXCHANGE tag (x < 600) is off frame, not gone
  slice: { mv: MOVE.push([4.6, 1010, 270]), draw: (c, t) => exchangeView(c, t, exCast(t)), ppl: exPpl },
  startup: { mv: MOVE.hand([1.25, 960, 560], { hand: 2 }), draw: (c, t) => exchangeView(c, t, exCast(t)), ppl: exPpl },
  // 30 Nov: was F('exchange', 'two', [DA_T, SB_T]) = [2.03, 960, 647], where the $ ??? counter sat on screen 5's chart line. Centre x 1085 puts
  // the counter on the plain wall between screen 5 (ends x 1370) and the door (x 1580); 1.9 is still 1.5x the startup wide (1.25)
  handshake: { mv: MOVE.push([1.9, 1085, 647]), draw: (c, t) => exchangeView(c, t, exCast(t)), touch: [['dario', 'sbf']], ppl: t => [P2(...DA_T, 'dario'), P2(...SB_T, 'sbf')] },
  still_q: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => { exchangeView(c, t, exCast(t)); exclaim(c, t, X_NOBODY, 1490, 92, '?', { size: 64, rot: 0.1, seed: 1891 }); if (R_().words) cue(c, t, X_WORTH, 'VALUE?', 470, 640, { size: 76, rot: -0.06 }); }, host: true, touch: [['dario', 'sbf']], ppl: t => [P2(...DA_T, 'dario'), P2(...SB_T, 'sbf')] } });

// ---------- sounds: one per visible action (background tier: library sounds, no designed moments; no voice on SBF) ----------
EVENT_BLOCKS.push((add, ev, S) => {
  // exchange_wide: the tag, SBF produces the cheque, Dario's hands drop
  add(V0('exchange_wide') + 0.3, S.badge, -14); add(X0(112.2), 'quick-swoosh-accent', -24); add(X0(112.42), 'paper-flick', -18); add(X0(112.65), 'quick-swoosh-accent', -26);
  add(X0(112.8), 'paper-slide', -14); add(X0(113.55), 'paper-flick', -22); add(X0(113.75), 'quick-swoosh-accent', -28);
  // big_cheque: the amount writes on, the lift
  add(t580 + 0.15, S.write, -12); add(t580 + 0.55, 'gold-coin-prize', -16);   // the amount is written: the money jingle (as on the $1B and $124M cheques) add(X0(114.9), 'paper-flick', -22);
  // sbf: the tags, the pen out, the signature, the pen back, the hand back on the cheque
  add(tSBF + 0.05, S.badge, -14); add(tSBF + 0.4, S.badge, -16); add(X0(116.05), 'quick-swoosh-accent', -26); add(X0(116.3), 'light-switch', -20);
  add(SIGN0, 'pen-signing', -10); add(X0(117.65), 'light-switch', -22); add(X0(117.9), 'paper-flick', -24);
  // coins: a slide on each swap seen in the coins view (the third swap is at the slice cut, off frame), the label, FTX written on the screen
  for (let k = 0; k < 2; k++) add(tCrypto - 0.1 + 1.4 * k + (k ? 0.1 : 0), 'coin-slide', k ? -14 : -12);
  add(tCrypto + 0.3, S.badge, -16); add(X_FTX, S.write, -14);
  // slice (30 Nov: the round bar; the old pie pop and the coin swaps are off frame now, so their sounds went): FTX's part fills, FTX, the loop
  add(RD_FILL, 'sweep-small', -18); add(RD_FTX, S.write, -14); add(X_OWN, S.write, -16);
  // startup: the walk, SBF holds it out, Dario grips it, it changes hands
  ev.push(...stepEvents(D_WALK.t0, D_WALK.t0 + D_WALK.d, 500, { stride: 160, gain: -20 }), ...stepEvents(S_WALK.t0, S_WALK.t0 + S_WALK.d, 250, { stride: 125, gain: -21 }));
  add(X0(125.0), 'quick-swoosh-accent', -24); add(X0(125.25), 'paper-flick', -18); add(X0(125.38), 'paper-slide', -18);
  // handshake: laid on the table, hands reach and land, Dario's "hmm" (in the gap after "dream investor")
  add(X0(125.9), 'paper-slide', -16); add(X0(125.97), 'quick-swoosh-accent', -26); add(X0(126.1), 'drum-impact-subtle', -22); ev.push(...voxEvents([['raise', D_REACT[1][1], { vox: 'vox-hmm' }]], 'm'));
  // still_q: the host pops in and crosses his arms; VALUE? slaps on at "worth"
  add(V0('still_q') + 0.12, 'whoosh-air', -12); add(V0('still_q') + 0.32, 'quick-swoosh-accent', -24); add(X_NOBODY, S.badge, -18); ev.push(...cueEvents([{ t: X_WORTH }]));
});

// Part 1 block: EXCHANGE (slide:exchange_wide .. still_q): the crypto exchange, April 2022. Edit ONLY this file for these views.
// Rework 27 Nov (REWORK_BRIEF.md, owner notes 1/6/7): no background gag here (FTX's customers later lost money), restrained acting,
// every visible action heard. The cheque is one object from start to end:
//   exchange_wide  SBF reaches into his jacket, pulls out the rolled cheque and unrolls it between his hands; holds it up on "cheque";
//                  Dario's eyebrows go up and his hands come off his hips
//   big_cheque     the amount writes on ("580"); SBF lifts it a little on "million"
//   sbf            SBF holds it in one hand (it sags), takes a pen from his collar, signs ("leads the round"), puts the pen back
//   coins / slice  the coin screen swaps coins (a slide sound each swap), FTX writes on it ("called FTX"); the pie's big slice turns
//                  coral and juts out, FTX $500M writes on, and on "own money" a marker loop circles it
//   startup        both walk to the table; SBF holds the cheque out by one edge, Dario takes it (hand to hand)
//   handshake      Dario lays it flat on the table, they shake (hands land on each other), Dario's eyebrows go up with a small "hmm"
//   still_q        the host pops in (B, right) and crosses his arms; they keep shaking; "VALUE?" slaps on at "worth"
// times below were set against the timeline where exchange_wide started at 111.40 s; X0() moves them with the view (27 Nov round 2: the
// shorter pause before the office moved this block 1.15 s earlier and the fixed times broke the handshake)
// 27 Nov, John's voice: the block's times were tuned to the scratch voice (its exchange_wide at 110.25 s). X_WARP maps that timeline
// to John's, word start to word start and word end to word end (both timelines list the same script words), so every action keeps its
// place against the words (in a pause: the same share of the pause). Regenerate the table if the voice is re-recorded.
const X_WARP = [[110.25,110.5],[110.4,110.65],[110.52,110.85],[110.82,111.09],[111.4,111.53],[111.88,112.09],[112.06,112.39],[112.36,112.67],[112.86,112.93],[113.12,113.83],[114.22,114.49],[114.78,115.01],[114.96,115.35],[115.42,115.67],[115.64,115.93],[115.96,116.21],[116.24,116.37],[116.48,116.57],[116.74,117.03],[116.86,117.23],[117.02,117.37],[117.18,117.51],[117.52,117.79],[118.22,118.29],[118.82,118.71],[119.97,119.41],[120.27,119.93],[120.49,120.39],[120.61,120.51],[120.71,120.61],[120.89,120.75],[121.73,121.37],[121.97,121.51],[122.25,121.75],[122.59,122.15],[122.71,122.33],[122.79,122.41],[122.95,122.53],[123.33,122.83],[124.19,123.63],[124.45,123.81],[124.65,123.97],[124.77,124.05],[124.93,124.35],[125.33,124.73],[126.02,125.355],[126.08,125.675],[126.28,125.955],[126.54,126.415],[126.68,126.735],[127.02,127.135],[127.2,127.335],[127.3,127.415],[127.56,127.675],[127.78,127.835],[127.98,128.095],[129.24,129.18],[129.37,129.52],[129.49,129.72],[129.69,130.16],[129.93,130.38],[130.1,130.465],[130.67,130.72],[130.93,130.98],[131.35,131.26],[131.73,131.74],[131.97,132],[132.27,132.22],[132.73,132.66],[132.95,132.86],[133.23,133.06],[133.55,133.56],[133.61,133.64],[133.87,133.9],[134.23,134.58],[134.35,134.74],[134.55,134.94],[134.85,135.32],[135.15,135.6],[136.76,137.295]];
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
const X_FTX = X0(119.97), X_OWN = X0(122.88), X_WORTH = X0(128.93), SIGN0 = X0(116.5), SIGN_D = 0.9;
const xseg = (t, a, d) => E(clamp((t - a) / d)), xbump = (t, a, d) => Math.sin(Math.PI * clamp((t - a) / d)), mixP = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ---------- the $580M cheque (300 x 130 at H 440, scaled with the person holding it) ----------
const XS = Hh => Hh / 440, XCY = o => o.y - 0.47 * o.H;                     // its scale, and the height a held cheque's centre sits at
// ch = { x, y (centre), s, rot, sy (1 upright .. 0.28 lying flat on the table), clip: [x0, x1] page range shown while it unrolls }
function chq580(c, tc, ch) { c.save(); if (ch.clip) { c.beginPath(); c.rect(ch.clip[0], -1e4, ch.clip[1] - ch.clip[0], 2e4); c.clip(); }
  c.translate(ch.x, ch.y); c.rotate(ch.rot || 0); c.scale(ch.s, ch.s * (ch.sy || 1));
  cheque(c, -150, -65, 300, 130, '$580,000,000', { t: tc, at: t580 + 0.15, sign: SIGN0, seed: 1620, band: PB.lavender }); c.restore(); }
// the rolled-up cheque: a tube at (x, y), len 0..1 (pulled out of the jacket), rad (thins as it unrolls)
function roll580(c, r) { if (!r || r.len <= 0 || r.rad <= 1) return; const h = 132 * r.s * r.len, w = 2 * r.rad * r.s;
  mshape(c, q => q.rect(r.x - w / 2, r.y - h / 2, w, h), CHEQUE, { seed: 1630, dx: 1, dy: 1, lw: 2.4 }); mshape(c, q => q.rect(r.x - w / 2, r.y - h / 2, w, Math.min(h, 21 * r.s)), PB.lavender, { seed: 1631, dx: 1, dy: 1, lw: 2 }); }
// a local cheque point (in its 300 x 130 drawing, centre 0,0) on the page, and a cheque placed so local point lp lands on page point p
const chqPt = (ch, lx, ly) => { const X = lx * ch.s, Y = ly * ch.s * (ch.sy || 1), a = ch.rot || 0; return [ch.x + X * Math.cos(a) - Y * Math.sin(a), ch.y + X * Math.sin(a) + Y * Math.cos(a)]; };
const chqBy = (p, lp, s, rot = 0, sy = 1) => { const q = chqPt({ x: 0, y: 0, s, rot, sy }, lp[0], lp[1]); return { x: p[0] - q[0], y: p[1] - q[1], s, rot, sy }; };
// the signature line (same path as cheque()'s o.sign) and where the pen's tip is on it now
const sigPt = (ch, u) => chqPt(ch, -150 + 300 * (0.62 + 0.3 * u), -65 + 104 - Math.abs(Math.sin(u * 19)) * 10.4);
const sigU = tc => (Math.max(1, Math.floor(41 * since(tc, SIGN0, SIGN_D))) - 1) / 40;
const pen580 = (c, hand, tip) => mshape(c, q => { q.moveTo(hand[0] + 0.45 * (hand[0] - tip[0]), hand[1] + 0.45 * (hand[1] - tip[1])); q.lineTo(tip[0], tip[1]); }, null, { seed: 1640, lw: 6 });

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
  const J = [o.x - f * 0.03 * o.H, o.y - 0.55 * o.H], K = [o.x + f * 0.03 * o.H, o.y - 0.63 * o.H];   // inside the jacket; the collar (the pen)
  let ch = null, roll = null, hands = {}, pen = null, over = [];
  if (tc < X0(112.15)) {}
  else if (tc < X0(112.4)) hands.r = mixP(handOf('sbf', { ...o, pose: 'crossed', pose2: 'crossed', pb: 1 }, 'r'), J, xseg(tc, X0(112.15), 0.25));          // reaches into his jacket
  else if (tc < X0(112.6)) { const u = xseg(tc, X0(112.4), 0.2); hands.r = mixP(J, [cx + f * 8, cy], u); roll = { x: hands.r[0], y: hands.r[1], s, len: u, rad: 13 }; over = ['hr']; }   // pulls out the roll
  else if (tc < X0(112.8)) { hands.r = [cx + f * 8, cy]; hands.l = mixP(rest('l'), [cx - f * 8, cy], xseg(tc, X0(112.6), 0.2)); roll = { x: cx + f * 8, y: cy, s, len: 1, rad: 13 }; over = ['hr', 'hl']; }
  else if (tc < X0(113.25)) { const u = xseg(tc, X0(112.8), 0.45), d = lerp(8, 146 * s, u), free = cx - f * (d + 4 * s); hands.r = [cx + f * d, cy]; hands.l = [cx - f * d, cy];   // unrolls it between his hands
    ch = { x: free + f * 150 * s, y: cy, s, rot: 0, sy: 1, clip: [Math.min(free, hands.r[0]), Math.max(free, hands.r[0])] }; roll = { x: hands.r[0], y: cy, s, len: 1, rad: lerp(13, 2, u) }; over = ['hr', 'hl']; }
  else if (tc < X0(116.05)) { ch = base(); hands = both(ch); over = tc < V0('sbf') ? ['hr', 'hl'] : ['hr', 'l']; }   // in the sbf view his pen arm is in front of it (it changes on the cut)
  else if (tc < X0(117.9)) {                                                         // one hand holds it (it sags a little), the other signs
    const a = 0.045 * -f * (xseg(tc, X0(116.05), 0.25) - xseg(tc, X0(117.65), 0.25)), b0 = base(); ch = a ? chqBy(chqPt(b0, gl('r'), 0), [gl('r'), 0], s, a) : b0;
    hands.r = chqPt(ch, gl('r'), 0); const gL = chqPt(ch, gl('l'), 0), tip = sigPt(ch, sigU(tc)), th = [tip[0] - f * 18, tip[1] - 34];
    hands.l = tc < X0(116.3) ? mixP(gL, K, xseg(tc, X0(116.05), 0.25)) : tc < X0(116.5) ? mixP(K, th, xseg(tc, X0(116.3), 0.2)) : tc < X0(117.45) ? th : tc < X0(117.65) ? mixP(th, K, xseg(tc, X0(117.45), 0.2)) : mixP(K, gL, xseg(tc, X0(117.65), 0.25));
    if (tc >= X0(116.3) && tc < X0(117.65)) pen = { hand: hands.l, tip: tc >= X0(116.5) && tc < X0(117.45) ? tip : [hands.l[0] + f * 18, hands.l[1] + 34] }; over = ['hr', 'l']; }
  else if (tc < X0(125.0)) { ch = base(); hands = both(ch); over = tc < V0('coins') ? ['hr', 'l'] : ['hr', 'hl']; }   // carries it (and on the walk to the table)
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
    if (S.ch || S.roll) M[S.layer].push(c => { if (S.ch) chq580(c, tc, S.ch); roll580(c, S.roll); });
    if (D.ch) M[D.layer].push(c => chq580(c, tc, D.ch));
    if (S.pen) A[S.layer].push(c => { if (castOn('sbf')) pen580(c, S.pen.hand, S.pen.tip); });
  } else {                                                                     // at the table: the cheque goes down ON the table top, so it and Dario's hand draw in front of it
    L.far.push({ k: 'dario', o: D.o, drop: ['r'] }, { k: 'sbf', o: S.o }); L.near.push({ k: 'dario', o: D.o, only: ['r'] }); M.near.push(c => chq580(c, tc, D.ch)); }
  const go = k => c => exDraw(c, t, L[k], M[k].length ? cc => M[k].forEach(f => f(cc)) : null, A[k].length ? cc => A[k].forEach(f => f(cc)) : null);
  return { far: go('far'), near: go('near') }; }

// ---------- the screens: coins swapping on screen 1 (FTX written on it), the cheque as a pie on screen 2 ----------
function exchangeScreens(c, t) {
  if (t >= tCrypto - 0.2) { const x = 400, y = 200, w = 220, h = 160, p = ((t - tCrypto) % 1.4) / 1.4, e = E(clamp(p * 1.6));
    c.save(); c.fillStyle = '#FFFFFF'; c.fillRect(x + 8, y + 8, w - 16, h - 16); c.restore();
    for (const [k, sym, col] of [[0, 'B', PB.marigold], [1, '$', '#BFE3C0']]) { const sx = lerp(x + 50, x + w - 50, k ? 1 - e : e), sy = y + 80 - Math.sin(e * Math.PI) * 30 * (k ? -1 : 1);
      mshape(c, q => q.arc(sx, sy, 30, 0, 7), col, { seed: 1601 + k, dx: 2, dy: 1, lw: 3 }); mtext(c, sym, sx, sy + 11, 32, null, { seed: 1603 + k }); }
    mtext(c, '⇄', x + w / 2, y + 140, 30, null, { seed: 1605 }); writeOn(c, t, X_FTX, 'FTX', x + 44, y + 38, 24, PB.coral, { rate: 20, seed: 1606 }); }
  if (t >= t500 - 0.3) { const x = 650, y = 200, w = 220, h = 160, q = pop(since(t, t500 - 0.3, 0.3)); c.save(); c.fillStyle = '#FFFFFF'; c.fillRect(x + 8, y + 8, w - 16, h - 16);
    c.translate(x + 70, y + 82); c.scale(q, q); c.translate(-(x + 70), -(y + 82)); const big = t >= t500 + 0.3;
    for (const [a0, a1, col, out] of [[-Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 500 / 580, big ? PB.coral : PB.marigold, big ? 6 : 0], [-Math.PI / 2 + Math.PI * 2 * 500 / 580, Math.PI * 1.5, PB.marigold, 0]]) {
      const mx = Math.cos((a0 + a1) / 2) * out, my = Math.sin((a0 + a1) / 2) * out; mshape(c, p => { p.moveTo(x + 70 + mx, y + 82 + my); p.arc(x + 70 + mx, y + 82 + my, 52, a0, a1); p.closePath(); }, col, { seed: 1610 + (out ? 1 : 0), dx: 2, dy: 1, lw: 3 }); }
    c.restore(); if (t >= t500 + 0.4) writeOn(c, t, t500 + 0.4, 'FTX', x + 166, y + 74, 26, PB.coral, { rate: 30, seed: 1615 }), writeOn(c, t, t500 + 0.55, '$500M', x + 166, y + 108, 24, PB.coral, { rate: 30, seed: 1616 });
    circleOn(c, t, X_OWN, x + 166, y + 86, 46, 40, { lw: 4, seed: 1617 }); } }   // "own money": a marker loop round FTX $500M
function exchangeView(c, t, cast) { drawPlace(c, 'exchange', t, placeO(EXO, {}), { far: cc => cast.far && cast.far(cc), near: cc => cast.near && cast.near(cc) });
  if (!R_().words) return; exchangeScreens(c, t); }
const exPpl = t => { const S = sbfAt(t).o, D = darioAt(t).o; return [P2(D.x, D.y, D.H, 'dario'), P2(S.x, S.y, S.H, 'sbf')]; };

Object.assign(HOSTS, {
  still_q: { kind: 'B', x: 1600, H: 900, f: -1, tIn: 0.12, tOut: V1('still_q') - V0('still_q') - 0.55, aim: [960, 560], look: tAgain + 0.2, keys: [[0, 'fedup', 'hang'], [0.3, 'fedup', 'crossed']],
    keep: [[860, 725, 1145, 765, 'the cheque on the table'], [930, 610, 1000, 690, 'the handshake']] } });
Object.assign(B_FOCUS, { slice: [650, 200, 870, 360, 'the pie screen'], coins: [400, 200, 620, 360, 'the coin screen'] });
Object.assign(VIEWS, {
  exchange_wide: { mv: MOVE.pan([1.0, 960, 540], { d: 80 }), draw: (c, t) => { exchangeView(c, t, exCast(t)); swipeLabel(c, t, V0('exchange_wide') + 0.3, 140, 118, 'APRIL 2022', { size: 52, seed: 2001 }); }, ppl: exPpl },
  big_cheque: { mv: MOVE.push(F('exchange', 'close', SB_R)), draw: (c, t) => exchangeView(c, t, exCast(t)), ppl: exPpl },
  sbf: { mv: LEVEL.low([2.0, 1250, 640]), draw: (c, t) => { exchangeView(c, t, exCast(t)); swipeLabel(c, t, tSBF + 0.05, 871, 618, 'SAM BANKMAN-FRIED', { size: 30, col: PB.coral, seed: 2002 }); swipeLabel(c, t, tSBF + 0.4, 871, 676, 'FTX', { size: 36, seed: 2003 }); }, ppl: exPpl },
  coins: { mv: MOVE.pan([3.0, 510, 255], { d: 30 }), draw: (c, t) => { exchangeView(c, t, exCast(t)); swipeLabel(c, t, tCrypto + 0.3, 405, 180, 'CRYPTO EXCHANGE', { size: 24, seed: 2004 }); }, ppl: exPpl },
  slice: { mv: MOVE.push([2.6, 760, 215]), draw: (c, t) => exchangeView(c, t, exCast(t)), ppl: exPpl },
  startup: { mv: MOVE.hand([1.25, 960, 560], { hand: 2 }), draw: (c, t) => exchangeView(c, t, exCast(t)), ppl: exPpl },
  handshake: { mv: MOVE.push(F('exchange', 'two', [DA_T, SB_T])), draw: (c, t) => exchangeView(c, t, exCast(t)), touch: [['dario', 'sbf']], ppl: t => [P2(...DA_T, 'dario'), P2(...SB_T, 'sbf')] },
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
  // coins: a slide on each swap, the label, FTX written on the screen
  for (let k = 0; k < 3; k++) add(tCrypto - 0.1 + 1.4 * k + (k ? 0.1 : 0), 'coin-slide', k ? -14 : -12);
  add(tCrypto + 0.3, S.badge, -16); add(X_FTX, S.write, -14);
  // slice: the pie pops, the big slice turns coral and juts out, FTX $500M, the loop round it (the coin screen keeps swapping)
  add(t500 - 0.3, S.pop, -12); add(t500 + 0.3, 'sweep-small', -18); add(t500 + 0.4, S.write, -14); add(tCrypto + 1.4 * 3, 'coin-slide', -20); add(X_OWN, S.write, -16);
  // startup: the walk, SBF holds it out, Dario grips it, it changes hands
  ev.push(...stepEvents(D_WALK.t0, D_WALK.t0 + D_WALK.d, 500, { stride: 160, gain: -20 }), ...stepEvents(S_WALK.t0, S_WALK.t0 + S_WALK.d, 250, { stride: 125, gain: -21 }));
  add(X0(125.0), 'quick-swoosh-accent', -24); add(X0(125.25), 'paper-flick', -18); add(X0(125.38), 'paper-slide', -18);
  // handshake: laid on the table, hands reach and land, Dario's "hmm" (in the gap after "dream investor")
  add(X0(125.9), 'paper-slide', -16); add(X0(125.97), 'quick-swoosh-accent', -26); add(X0(126.1), 'drum-impact-subtle', -22); ev.push(...voxEvents([['raise', D_REACT[1][1], { vox: 'vox-hmm' }]], 'm'));
  // still_q: the host pops in and crosses his arms; VALUE? slaps on at "worth"
  add(V0('still_q') + 0.12, 'whoosh-air', -12); add(V0('still_q') + 0.32, 'quick-swoosh-accent', -24); add(X_NOBODY, S.badge, -18); ev.push(...cueEvents([{ t: X_WORTH }]));
});

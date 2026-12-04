// Part 6 block N: TICKER (p6_ticker.js, prefix tk). The page turns BACK to the cold open's page (Part 1 p1_open.js hostPage, every doodle
// settled as Part 1 left it: the lever PULLED at -0.85, the calendar on 2026, the chat + padlock, the crossed START line, the RECORD bell,
// the arrow + "?", the five clue boxes + brace, the title banner). Edit ONLY this file.
//   lever_again  medium (hand): the host at the cold open's mark (500), leaning on the pulled lever (right fist on the knob), a few dust
//                lines on it. "In": thinking chin (left fist + capped marker), his weight creaks the lever, a dust puff; "2022": the calendar
//                flips BACK to SUMMER 2022; "Anthropic": the little company block hops; "pulled": a coral pull arc draws beside the lever;
//                "brake": BRAKE kicks; "race.": the padlock on the chatbot rattles.
//   ticker_ant   close (shake): "Four": he lets go of the knob and flicks the calendar (2022 -> 2026, the cold open's own gag), hand back on the
//                knob; "the race": a small split-flap board doodles itself in over the lever's base; "ticker": deadpan present; the flaps spin
//                and land A ("ticker"), N ("symbol"), T = the BIG BEAT ~0.45 s after "symbol." (wood-hard-hit + drum-impact-subtle, shake).
//                Held to the end: Part 7's OPEN_OLD.
// Copied from p1_open.js (Part 1, never edited): padlock, startLine, calendar, arrowQ, opCompany (+ OP_BLD), OP_BRACE, BOX5, HP, LEV, hostPage's
// settled doodles; from p6_answer.js: the marker (an5Marker / an5Turn / an5RotAbout, here for the LEFT hand).

// ---------- the clock (all from Kai's voice) ----------
const tkV0L = V0('lever_again'), tkV0T = V0('ticker_ant'), tkEnd = V1('ticker_ant');
const tkIn = T('a6_ticker', 'In 2022'), tk2022 = wd('2022', tkIn)[1], tkAnth = wd('Anthropic', tkIn)[1], tkPulled = wd('pulled', tkIn)[1],
  tkBrake = wd('brake', tkIn)[1], tkRace1 = wd('race', tkIn)[1];
const tkFour = T('a6_ticker', 'Four years later'), tkLater = wd('later', tkFour)[1], tkThe = wd('the', tkFour)[1], tkTick = T('a6_ticker', 'ticker symbol'),
  tkSym = wd('symbol', tkTick);
const tkFlip = tkFour + 0.33;                                // his hand lands on the calendar and flicks it (cold open: tFour + 0.35)
const tkRegrip = tkFlip + 0.62;                              // back on the knob
const tkB0 = tkThe;                                          // the ticker board doodles itself in on "the race"
const tkBeat = tkSym[2] + 0.45;                              // BIG BEAT: the last flap (T) lands in the pause after "symbol."
const tkLand = [tkTick + 0.2, tkSym[1] + 0.15, tkBeat], tkSpin = [tkTick, tkTick + 0.12, tkTick + 0.24];

// ---------- the cold open's page (p1_open.js, settled) ----------
const tkHP = { x: 450, y: 930, H: 640 }, tkLEV = { x: 790, y: 885 }, tkTS = 1e4;   // tkTS: a time long after every cold-open doodle settled
const tkBOX5 = [0, 1, 2, 3, 4].map(i => [110, 262 + i * 112, 96, 96]);
const tkBRACE = densify([[100, 262], [78, 284], [78, 512], [58, 534], [78, 556], [78, 784], [100, 806]], 12);
const tkBLD = { x: 1092, y: 812, w: 64, h1: 260 };
function tkPadlock(c, x, y, s) {
  mshape(c, q => { q.moveTo(x - 22 * s, y - 10 * s); q.lineTo(x - 22 * s, y - 34 * s); q.arc(x, y - 34 * s, 22 * s, Math.PI, 0); q.lineTo(x + 22 * s, y - 10 * s); }, null, { seed: 1020, lw: 9 * s });
  mshape(c, q => rrect(q, x - 36 * s, y - 14 * s, 72 * s, 58 * s, 8 * s), PB.marigold, { seed: 1021, dx: 3, dy: 2 });
  mshape(c, q => { q.arc(x, y + 8 * s, 7 * s, 0, 7); q.moveTo(x, y + 12 * s); q.lineTo(x, y + 28 * s); }, null, { seed: 1022, lw: 4 * s }); }
function tkStartLine(c, x, y) {
  mshape(c, q => { q.moveTo(x - 90, y); q.lineTo(x + 90, y); }, null, { seed: 1030, lw: 6 });
  mshape(c, q => { q.moveTo(x - 40, y); q.lineTo(x - 40, y - 230); }, null, { seed: 1031, lw: 6 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) mshape(c, q => q.rect(x - 38 + j * 26, y - 230 + i * 24, 26, 24), PB.ink, { seed: 1032 + i * 4 + j, dx: 0, dy: 0, lw: 1 });
  mshape(c, q => q.rect(x - 38, y - 230, 104, 72), null, { seed: 1045, lw: 3 }); mtext(c, 'START', x + 6, y - 22, 36, null, { seed: 1046 }); }
function tkCalendar(c, x, y, year, flip) { mshape(c, q => q.rect(x, y, 150, 130), '#FFFFFF', { seed: 1050 }); mshape(c, q => q.rect(x, y, 150, 34), PB.coral, { seed: 1051, dx: 2, dy: 1 });
  for (let i = 0; i < 4; i++) mshape(c, q => q.arc(x + 30 + i * 30, y + 2, 6, 0, 7), '#8A8A92', { seed: 1052 + i, dx: 0, dy: 0, lw: 2 });
  mtext(c, year, x + 75, y + 104, 50, null, { seed: 1056 }); if (year === '2022') mtext(c, 'SUMMER', x + 75, y + 28, 24, '#FFFFFF', { seed: 1058 });
  if (flip > 0 && flip < 1) { const hgt = 96 * Math.cos(flip * Math.PI); mshape(c, q => q.rect(x, y + 34 - (hgt < 0 ? -hgt : 0), 150, Math.abs(hgt)), '#F4EEDD', { seed: 1057, dx: 1, dy: 1, lw: 2.6 }); } }
function tkArrowQ(c, P0, P1, ctrl) { const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([(1 - u) ** 2 * P0[0] + 2 * u * (1 - u) * ctrl[0] + u * u * P1[0], (1 - u) ** 2 * P0[1] + 2 * u * (1 - u) * ctrl[1] + u * u * P1[1]]); }
  drawOn(c, tkTS, 0, P, { dur: 1.1, lw: 7, col: PB.coral }); const ha = Math.atan2(P[40][1] - P[37][1], P[40][0] - P[37][0]), [ex, ey] = P[40];
  strokePart(c, [[ex - Math.cos(ha - 0.5) * 34, ey - Math.sin(ha - 0.5) * 34], [ex, ey], [ex - Math.cos(ha + 0.5) * 34, ey - Math.sin(ha + 0.5) * 34]], 1, PB.coral, 7); }
// the little company block, grown (cold open "that same company"); hop = a small jump (px)
function tkCompany(c, hop) { const { x, w, h1: h } = tkBLD, yb = tkBLD.y; c.save(); c.translate(0, -hop);
  mshape(c, p => { p.moveTo(x - 34, yb + hop); p.lineTo(x + 34, yb + hop); }, null, { seed: 1340, lw: 4 });
  mshape(c, p => p.rect(x - w / 2, yb - h, w, h), '#D9EEF3', { seed: 1341, dx: 3, dy: 2 });
  mshape(c, p => p.rect(x - 10, yb - 32, 20, 32), PB.legs, { seed: 1342, dx: 1, dy: 1, lw: 2.6 });
  for (let r = 0; ; r++) { const wy = yb - 62 - r * 42; if (wy - 4 < yb - h + 8) break;
    for (const dx of [-14, 14]) mshape(c, p => p.rect(x + dx - 8, wy - 8, 16, 16), PB.marigold, { seed: 1344 + r * 2 + (dx > 0), dx: 1, dy: 1, lw: 2.4 }); }
  c.restore(); }

// ---------- the lever (pulled, as the cold open left it), its dust, its wobbles ----------
const tkWOB = [[tkIn, 0.04], [tkFour + 0.15, 0.05], [tkRegrip, 0.03], [tkTick - 0.1, 0.04], [tkBeat, 0.05]];
const tkLevAng = t => { let a = -0.85; for (const [k, A] of tkWOB) if (t > k) a += A * Math.exp(-5 * (t - k)) * Math.sin(24 * (t - k)); return a; };
const tkKnob = (t, f = 1) => [tkLEV.x + Math.sin(tkLevAng(t)) * 330 * f, tkLEV.y - Math.cos(tkLevAng(t)) * 330 * f];
function tkDust(c, t) { const a = tkLevAng(t), ux = Math.sin(a), uy = -Math.cos(a), nx = -uy, ny = ux;   // a few grey dust strokes along the shaft + on the base
  const ink = '#A9A196'; c.save(); c.strokeStyle = ink; c.lineWidth = 3; c.lineCap = 'round';
  for (const [s, o, L] of [[0.22, 6, 18], [0.38, -5, 14], [0.52, 7, 20], [0.66, -6, 12], [0.8, 5, 16]]) { const px = tkLEV.x + ux * 330 * s + nx * o, py = tkLEV.y + uy * 330 * s + ny * o;
    c.beginPath(); c.moveTo(px - ux * L / 2, py - uy * L / 2); c.lineTo(px + ux * L / 2, py + uy * L / 2); c.stroke(); }
  for (const [x, w] of [[712, 16], [742, 10], [836, 18], [866, 12]]) { c.beginPath(); c.moveTo(x, tkLEV.y + 2); c.lineTo(x + w, tkLEV.y); c.stroke(); }
  c.restore(); }
// a dust puff off the knob when his weight lands on it ("In") and when the last flap slams (the beat)
function tkPuff(c, t, t0, x, y) { const d = t - t0; if (d < 0 || d > 0.8) return; const p = d / 0.8; c.save(); c.globalAlpha = 0.55 * (1 - p); c.fillStyle = '#B9AE99';
  for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.15 + 0.7 * i / 5), r = 30 + 60 * E(p); c.beginPath(); c.arc(x + Math.cos(a) * r, y + Math.sin(a) * r - 20 * p, 7 + 6 * p, 0, 7); c.fill(); } c.restore(); }

// ---------- the ticker board: a small split-flap board on a post over the lever's base ----------
const tkBRD = { x: 700, y: 560, w: 230, h: 130, post: 905 }, tkABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', tkANT = 'ANT';
function tkBoard(c, t) { if (t < tkB0) return; const { x, y, w, h, post } = tkBRD, tc = twos(t);
  drawOn(c, t, tkB0, [[post, 925], [post, y + h]], { dur: 0.16, lw: 6, col: PB.ink });
  if (since(t, tkB0 + 0.42, 0.3) < 1) drawOn(c, t, tkB0 + 0.12, densify([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], 6), { dur: 0.3, lw: 5, col: PB.ink });   // the doodled outline, gone once the board has popped (its own outline takes over)
  const q = pop(since(t, tkB0 + 0.42, 0.3)); if (q <= 0) return;
  c.save(); c.translate(x + w / 2, y + h / 2); c.scale(q, q); c.translate(-x - w / 2, -y - h / 2);
  mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: 6501 });
  const tw = (w - 24) / 3, ty = y + 14, th = h - 28;
  for (let i = 0; i < 3; i++) { const tx = x + 12 + i * tw, L = tkLand[i], S = tkSpin[i], k = t >= L ? kick(t - L) : 1;
    c.save(); c.translate(tx + tw / 2, ty + th / 2); c.scale(k, k); c.translate(-tx - tw / 2, -ty - th / 2);
    c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, tw - 6, th);
    let ch = null, fall = -1;
    if (t >= L) { ch = tkANT[i]; const d = t - L; if (d < 0.12) fall = d / 0.12; }
    else if (tc >= S) { const st = Math.floor((tc - S) / 0.067); ch = tkABC[(st * 7 + i * 5 + 3) % 26]; fall = ((tc - S) % 0.067) / 0.067; }
    if (ch) { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
    if (fall >= 0 && fall < 1) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * fall * 0.5, tw - 6, th * 0.5 * (1 - fall)); }   // the flap falling
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); }
  c.restore(); }

// ---------- the host on his page (the cold open's mark; Part 5/6's capped marker, here in his LEFT fist) ----------
const tkTurn = (a, b, p) => a + (((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * p;
const tkRotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
const tkPEN = { hang: Math.PI - 1.0, tkLEAN: Math.PI - 1.0, tkFLIP: Math.PI - 1.0, tkPRES: Math.PI - 1.0, tkCHIN: -0.6 };   // M's right-hand angles, mirrored
const tkKEYS = [[0, 'deadpan', 'tkLEAN'], [tkIn - 0.12, 'thinking', 'tkCHIN'], [tkFour - 0.02, 'deadpan', 'tkFLIP'], [tkFlip + 0.27, 'deadpan', 'tkLEAN'],
  [tkTick - 0.15, 'deadpan', 'tkPRES']];
const tkSQ = [tkIn - 0.12, tkFour - 0.02, tkTick - 0.15, tkBeat];
function tkHostState(t) { const tc = twos(t), o = { ...tkHP, f: 1 }, [kx, ky] = tkKnob(t);
  POSE.tkLEAN = { l: POSE.hang.l, r: [...aimAt(o, 'r', kx + 24, ky + 24, 0.44), 'fist'] };           // the cold open's GRAB: his fist on the shaft just under the coral knob (the knob shows)
  POSE.tkCHIN = { l: [0.15, -0.045, 'fist'], r: POSE.tkLEAN.r };                                       // chin on the left fist (marker), still leaning
  aimPose('tkFLIP', o, 'r', [688, 420], 'open', 0.42);                                                 // the cold open's FLIPCAL
  POSE.tkPRES = { l: POSE.hang.l, r: [...aimAt(o, 'r', 648, 658, 0.3), 'open'] };                      // deadpan present: the arm out and down (~41 deg, nearly straight), the open palm beside the board's lower half, clear of its frame (x 700), its letters and the frame bottom
  const k = act(tkKEYS, tc), w = talkW(tc, VOICED), L = life(1, tc, w), sq = tkSQ.reduce((s, ts) => s * (tc >= ts && tc < ts + 0.1 ? 0.96 : 1), 1);
  const pen = tkTurn(tkPEN[k.pose] ?? tkPEN.hang, tkPEN[k.pose2] ?? tkPEN.hang, k.pb ?? 1);
  return { o: { ...o, ...k, look: 0.55 }, full: { ...o, ...k, rot: L.rot, syR: L.sy * sq }, sq, w, pen }; }
function tkMarker(c, S) { const H = tkHP.H, h = handPos(S.full, 'l'), sh = tkRotAbout(S.full, shoulderOf(S.full, 'l'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * 0.037 * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * 0.037 * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], Lp = 0.075 * H, P = s => [cx + u[0] * Lp * s, cy + u[1] * Lp * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.66, 1.22, PB.coral, 0.021 * H, 1744); }                 // capped (M capped it on "answer")
function tkDrawHost(c, t) { const tc = twos(t), S = tkHostState(t), F = hostFig({ ...S.o, talk: mouthAt(t, VOICED) }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, tkHP.x, tkHP.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); tkMarker(c, S); }

// ---------- the page for both views ----------
function tkPage(c, t) { paperB(c, 2); spiral(c);
  // the two stars (spun and settled)
  [[300, 170, 0.6], [1825, 640, 0.8]].forEach(([sx, sy, s]) => { c.save(); c.translate(sx, sy); c.rotate(Math.PI * 0.8); c.translate(-sx, -sy);
    mshape(c, cc => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = (i % 2 ? 14 : 34) * s; i ? cc.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr) : cc.moveTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } cc.closePath(); }, PB.marigold, { seed: sx }); c.restore(); });
  // "pulled": a coral pull arc beside the lever (upright -> pulled), arrowhead at the pulled end
  if (t >= tkPulled && t < tkV0T) { const P = []; for (let i = 0; i <= 24; i++) { const a = -0.45 * i / 24; P.push([tkLEV.x + Math.sin(a) * 150, tkLEV.y - Math.cos(a) * 150]); }
    const p = drawOn(c, t, tkPulled, P, { dur: 0.3, lw: 6, col: PB.coral });
    if (p >= 1) { const [ex, ey] = P[24], ha = Math.atan2(ey - P[21][1], ex - P[21][0]); strokePart(c, [[ex - Math.cos(ha - 0.5) * 26, ey - Math.sin(ha - 0.5) * 26], [ex, ey], [ex - Math.cos(ha + 0.5) * 26, ey - Math.sin(ha + 0.5) * 26]], 1, PB.coral, 6); } }
  lever(c, tkLEV.x, tkLEV.y, tkLevAng(t), { L: 330 }); tkDust(c, t);
  { const k = t >= tkBrake ? kick(t - tkBrake) : 1; c.save(); c.translate(tkLEV.x, tkLEV.y + 18); c.scale(k, k); c.translate(-tkLEV.x, -tkLEV.y - 18);
    writeOn(c, tkTS, 0, 'BRAKE', tkLEV.x, tkLEV.y + 30, 32, '#FFFFFF', { rate: 24, seed: 1301 }); c.restore(); }
  // the company block (hops on "Anthropic"), the chatbot + CLAUDE, the padlock (rattles on "race.")
  const hd = t - tkAnth; tkCompany(c, hd > 0 && hd < 0.4 ? 22 * Math.sin(hd / 0.4 * Math.PI) : 0);
  chatWin(c, 1150, 530, 280, 190); swipeLabel(c, tkTS, 0, 1180, 500, 'CLAUDE', { size: 40, col: PB.mint, seed: 1303 });
  { const d = t - tkRace1, jig = d > 0 ? 0.12 * Math.exp(-6 * d) * Math.sin(34 * d) : 0; c.save(); c.translate(1420, 575); c.rotate(jig); tkPadlock(c, 0, 0, 1.1); c.restore(); }
  // the race not started: the START line, crossed out
  tkStartLine(c, 1580, 880); strokePart(c, [[1490, 640], [1670, 880]], 1, PB.coral, 9); strokePart(c, [[1670, 640], [1490, 880]], 1, PB.coral, 9);
  // the calendar: back to SUMMER 2022 on "2022"; he flicks it on to 2026 on "Four years later"
  { const fb = since(t, tk2022 - 0.05, 0.35), ff = since(t, tkFlip, 0.35), yr = ff > 0 ? (ff < 0.5 ? '2022' : '2026') : (fb < 0.5 ? '2026' : '2022');
    tkCalendar(c, 665, 290, yr, ff > 0 ? ff : fb); }
  // the RECORD bell, its tag and "!"; the arrow brake -> bell and its "?"
  recBell(c, 1720, 330, 0); swipeLabel(c, tkTS, 0, 1640, 445, 'RECORD', { size: 40, col: PB.marigold, seed: 1304 }); exclaim(c, tkTS, 0, 1855, 330, '!', { size: 110, rot: 0.12, seed: 1311 });
  if (t < tkV0T) { tkArrowQ(c, [850, 520], [1610, 320], [1180, 200]); exclaim(c, tkTS, 0, 1180, 285, '?', { size: 150, rot: 0.08, seed: 1305 }); }
  // the five clue boxes, their "?"s and the brace; the title banner
  tkBOX5.forEach(([x, y, w, h], i) => { clueBox(c, x, y, w, h, i + 1); exclaim(c, tkTS, 0, x + 62, y + 74, '?', { size: 50, rot: 0.1, seed: 1350 + i }); });
  drawOn(c, tkTS, 0, tkBRACE, { dur: 0.35, col: PB.coral, lw: 6 });
  banner(c, tkTS, 0, 120, 'THE ENTIRE HISTORY OF ANTHROPIC', { x0: 420, x1: 1320, size: 60, rate: 70, seed: 1308 });
  // the new doodle, the dust puffs, the host
  tkBoard(c, t);
  { const [kx, ky] = tkKnob(t); tkPuff(c, t, tkIn, kx, ky - 30); }
  tkPuff(c, t, tkBeat, tkBRD.x + tkBRD.w / 2, tkBRD.y - 10);
  tkDrawHost(c, t); }
const tkPpl = () => [[tkHP.x, tkHP.y, tkHP.H, 'host']];
Object.assign(VIEWS, {
  lever_again: { mv: MOVE.hand([1.0, 960, 540], { hand: 0.8 }), draw: (c, t) => tkPage(c, t), ppl: tkPpl },            // wide: the cold open's whole page as Part 1 framed it (the counter corner stays clear paper)
  ticker_ant: { mv: MOVE.shake([2.05, 672, 505], { hits: [[tkBeat, 8]] }), draw: (c, t) => tkPage(c, t), ppl: tkPpl } });  // close: the host (to the thighs), the knob, the calendar, the board (clue boxes and company block wholly out)

// ---------- sounds: one per visible action (no emotion sounds: he talks) ----------
const tkFx = (f, at) => at - (SFX_LUFS[f] ?? -20);
EVENT_BLOCKS.push((add, ev, S) => {
  // lever_again
  add(tkIn - 0.12, 'quick-swoosh-accent', -30); add(tkIn, 'creak-door-wind', tkFx('creak-door-wind', -34)); add(tkIn + 0.02, 'sweep-small', tkFx('sweep-small', -36));   // chin; his weight on the lever creaks it, dust puffs
  add(tk2022 - 0.05, 'paper-flick', tkFx('paper-flick', -30));                       // the calendar flips back to 2022
  add(tkAnth, S.badge, -26);                                                         // the company block hops
  add(tkPulled, S.write, -16);                                                       // the pull arc draws
  add(tkBrake, S.pop, -20);                                                          // BRAKE kicks
  add(tkRace1, 'lock-tap', -22);                                                     // the padlock rattles
  // ticker_ant
  add(tkFour - 0.02, 'quick-swoosh-accent', -30); add(tkFour + 0.15, 'metal-tap-pin', tkFx('metal-tap-pin', -34));   // lets go of the knob (it springs), reaches
  add(tkFlip, 'paper-flick', tkFx('paper-flick', -30));                              // flicks the calendar to 2026
  add(tkRegrip, 'metal-tap-pin', tkFx('metal-tap-pin', -34));                        // hand back on the knob
  add(tkB0, S.write, -14); add(tkB0 + 0.42, S.pop, -18);                             // the board doodles itself in, pops
  add(tkTick - 0.15, 'quick-swoosh-accent', -28);                                    // deadpan present
  tkSpin.forEach(t0 => add(t0, 'typewriter-click', -28));                            // each flap starts spinning
  add(tkLand[0], 'typewriter-click', -20); add(tkLand[1], 'typewriter-click', -20);  // A, N land
  add(tkBeat, 'wood-hard-hit', -10); add(tkBeat, 'drum-impact-subtle', -14);         // BIG BEAT: T lands (dry)
});

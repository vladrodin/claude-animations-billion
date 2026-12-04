// Part 7 block A: A End (p7_end.js, prefix en). Polished from the kit_b/draft.py draft (2 Dec): the draft's B pop-up over an undefined wide
// was wrong for host_ask (main chat): the host stands ON his clue page. Edit ONLY this file.
//   OPEN_OLD         Part 6's last frame exactly (p6_ticker.js ticker_ant at Part 6's END 334.66 - 0.001: close [2.05, 672, 505], the lever
//                    PULLED, the ANT board, the host deadpan presenting, calendar 2026, no coral arcs); copied from p6_ticker.js (tk -> enTk),
//                    Part 6's clock hard-coded (read from p6 in node 2 Dec).
//   host_ask         full (hand): the clue page ("THE CLUES", all five boxes as Part 5 left them; copied from p6_answer.js an5OldPage /
//                    an5Box5, an5 -> enA5); the host at his mark CP (840, 930). "Which": thinking, his right arm points down the boxes and a
//                    coral loop rings each title (five, top to bottom, on twos, a squeak each, done before "most?" ends); "Tell me": grin,
//                    he turns to us and presents (the row's 'grin present'; the kit has no point-at-the-lens pose); "comments.": the cue COMMENTS + a doodled down arrow pops on the clear paper left of him.
//   page_close_wide  wide (shake): the whole page (spiral showing), the five loops still drawn; "Keep counting": grin + big wave (on twos,
//                    capped marker still in his left fist); "time.": the sketchbook's COVER swings down from the spiral and lands ~0.35 s
//                    after "time." ends = the BIG BEAT (drum-impact-subtle + body-fall-sand + papers flutter, dust puffs, a small shake); the
//                    closed book holds to the end (ALIVE_QUIET). The counter (p7.js overlay) stays on the closed cover.
// No emotion sounds (he talks). No gag (the ending). Every Part 7 time comes from the voice (T / wd / V0).

// ================= OPEN_OLD: Part 6's ticker page (p6_ticker.js, tk -> enTk) =================
// Part 6's clock (p6 timeline.js, read in node 2 Dec: Kai v2.3); Part 6's END = 334.66
const enTkV0L = 325.49, enTkV0T = 329.97, enTkEnd = 334.66;
const enTkIn = 325.64, enTk2022 = 325.98, enTkAnth = 327.08, enTkPulled = 327.74, enTkBrake = 328.18, enTkRace1 = 329.1;
const enTkFour = 329.97, enTkLater = 330.79, enTkThe = 331.51, enTkTick = 332.29, enTkSym = ['symbol.', 332.63, 332.91];
const enTkFlip = enTkFour + 0.33, enTkRegrip = enTkFlip + 0.62, enTkB0 = enTkThe, enTkBeat = enTkSym[2] + 0.45;
const enTkLand = [enTkTick + 0.2, enTkSym[1] + 0.15, enTkBeat], enTkSpin = [enTkTick, enTkTick + 0.12, enTkTick + 0.24];

// ---------- the cold open's page (p1_open.js, settled) ----------
const enTkHP = { x: 450, y: 930, H: 640 }, enTkLEV = { x: 790, y: 885 }, enTkTS = 1e4;   // enTkTS: a time long after every cold-open doodle settled
const enTkBOX5 = [0, 1, 2, 3, 4].map(i => [110, 262 + i * 112, 96, 96]);
const enTkBRACE = densify([[100, 262], [78, 284], [78, 512], [58, 534], [78, 556], [78, 784], [100, 806]], 12);
const enTkBLD = { x: 1092, y: 812, w: 64, h1: 260 };
function enTkPadlock(c, x, y, s) {
  mshape(c, q => { q.moveTo(x - 22 * s, y - 10 * s); q.lineTo(x - 22 * s, y - 34 * s); q.arc(x, y - 34 * s, 22 * s, Math.PI, 0); q.lineTo(x + 22 * s, y - 10 * s); }, null, { seed: 1020, lw: 9 * s });
  mshape(c, q => rrect(q, x - 36 * s, y - 14 * s, 72 * s, 58 * s, 8 * s), PB.marigold, { seed: 1021, dx: 3, dy: 2 });
  mshape(c, q => { q.arc(x, y + 8 * s, 7 * s, 0, 7); q.moveTo(x, y + 12 * s); q.lineTo(x, y + 28 * s); }, null, { seed: 1022, lw: 4 * s }); }
function enTkStartLine(c, x, y) {
  mshape(c, q => { q.moveTo(x - 90, y); q.lineTo(x + 90, y); }, null, { seed: 1030, lw: 6 });
  mshape(c, q => { q.moveTo(x - 40, y); q.lineTo(x - 40, y - 230); }, null, { seed: 1031, lw: 6 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) mshape(c, q => q.rect(x - 38 + j * 26, y - 230 + i * 24, 26, 24), PB.ink, { seed: 1032 + i * 4 + j, dx: 0, dy: 0, lw: 1 });
  mshape(c, q => q.rect(x - 38, y - 230, 104, 72), null, { seed: 1045, lw: 3 }); mtext(c, 'START', x + 6, y - 22, 36, null, { seed: 1046 }); }
function enTkCalendar(c, x, y, year, flip) { mshape(c, q => q.rect(x, y, 150, 130), '#FFFFFF', { seed: 1050 }); mshape(c, q => q.rect(x, y, 150, 34), PB.coral, { seed: 1051, dx: 2, dy: 1 });
  for (let i = 0; i < 4; i++) mshape(c, q => q.arc(x + 30 + i * 30, y + 2, 6, 0, 7), '#8A8A92', { seed: 1052 + i, dx: 0, dy: 0, lw: 2 });
  mtext(c, year, x + 75, y + 104, 50, null, { seed: 1056 }); if (year === '2022') mtext(c, 'SUMMER', x + 75, y + 28, 24, '#FFFFFF', { seed: 1058 });
  if (flip > 0 && flip < 1) { const hgt = 96 * Math.cos(flip * Math.PI); mshape(c, q => q.rect(x, y + 34 - (hgt < 0 ? -hgt : 0), 150, Math.abs(hgt)), '#F4EEDD', { seed: 1057, dx: 1, dy: 1, lw: 2.6 }); } }
function enTkArrowQ(c, P0, P1, ctrl) { const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([(1 - u) ** 2 * P0[0] + 2 * u * (1 - u) * ctrl[0] + u * u * P1[0], (1 - u) ** 2 * P0[1] + 2 * u * (1 - u) * ctrl[1] + u * u * P1[1]]); }
  drawOn(c, enTkTS, 0, P, { dur: 1.1, lw: 7, col: PB.coral }); const ha = Math.atan2(P[40][1] - P[37][1], P[40][0] - P[37][0]), [ex, ey] = P[40];
  strokePart(c, [[ex - Math.cos(ha - 0.5) * 34, ey - Math.sin(ha - 0.5) * 34], [ex, ey], [ex - Math.cos(ha + 0.5) * 34, ey - Math.sin(ha + 0.5) * 34]], 1, PB.coral, 7); }
// the little company block, grown (cold open "that same company"); hop = a small jump (px)
function enTkCompany(c, hop) { const { x, w, h1: h } = enTkBLD, yb = enTkBLD.y; c.save(); c.translate(0, -hop);
  mshape(c, p => { p.moveTo(x - 34, yb + hop); p.lineTo(x + 34, yb + hop); }, null, { seed: 1340, lw: 4 });
  mshape(c, p => p.rect(x - w / 2, yb - h, w, h), '#D9EEF3', { seed: 1341, dx: 3, dy: 2 });
  mshape(c, p => p.rect(x - 10, yb - 32, 20, 32), PB.legs, { seed: 1342, dx: 1, dy: 1, lw: 2.6 });
  for (let r = 0; ; r++) { const wy = yb - 62 - r * 42; if (wy - 4 < yb - h + 8) break;
    for (const dx of [-14, 14]) mshape(c, p => p.rect(x + dx - 8, wy - 8, 16, 16), PB.marigold, { seed: 1344 + r * 2 + (dx > 0), dx: 1, dy: 1, lw: 2.4 }); }
  c.restore(); }

// ---------- the lever (pulled, as the cold open left it), its dust, its wobbles ----------
const enTkWOB = [[enTkIn, 0.04], [enTkFour + 0.15, 0.05], [enTkRegrip, 0.03], [enTkTick - 0.1, 0.04], [enTkBeat, 0.05]];
const enTkLevAng = t => { let a = -0.85; for (const [k, A] of enTkWOB) if (t > k) a += A * Math.exp(-5 * (t - k)) * Math.sin(24 * (t - k)); return a; };
const enTkKnob = (t, f = 1) => [enTkLEV.x + Math.sin(enTkLevAng(t)) * 330 * f, enTkLEV.y - Math.cos(enTkLevAng(t)) * 330 * f];
function enTkDust(c, t) { const a = enTkLevAng(t), ux = Math.sin(a), uy = -Math.cos(a), nx = -uy, ny = ux;   // a few grey dust strokes along the shaft + on the base
  const ink = '#A9A196'; c.save(); c.strokeStyle = ink; c.lineWidth = 3; c.lineCap = 'round';
  for (const [s, o, L] of [[0.22, 6, 18], [0.38, -5, 14], [0.52, 7, 20], [0.66, -6, 12], [0.8, 5, 16]]) { const px = enTkLEV.x + ux * 330 * s + nx * o, py = enTkLEV.y + uy * 330 * s + ny * o;
    c.beginPath(); c.moveTo(px - ux * L / 2, py - uy * L / 2); c.lineTo(px + ux * L / 2, py + uy * L / 2); c.stroke(); }
  for (const [x, w] of [[712, 16], [742, 10], [836, 18], [866, 12]]) { c.beginPath(); c.moveTo(x, enTkLEV.y + 2); c.lineTo(x + w, enTkLEV.y); c.stroke(); }
  c.restore(); }
// a dust puff off the knob when his weight lands on it ("In") and when the last flap slams (the beat)
function enTkPuff(c, t, t0, x, y) { const d = t - t0; if (d < 0 || d > 0.8) return; const p = d / 0.8; c.save(); c.globalAlpha = 0.55 * (1 - p); c.fillStyle = '#B9AE99';
  for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.15 + 0.7 * i / 5), r = 30 + 60 * E(p); c.beginPath(); c.arc(x + Math.cos(a) * r, y + Math.sin(a) * r - 20 * p, 7 + 6 * p, 0, 7); c.fill(); } c.restore(); }

// ---------- the ticker board: a small split-flap board on a post over the lever's base ----------
const enTkBRD = { x: 700, y: 560, w: 230, h: 130, post: 905 }, enTkABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', enTkANT = 'ANT';
function enTkBoard(c, t) { if (t < enTkB0) return; const { x, y, w, h, post } = enTkBRD, tc = twos(t);
  drawOn(c, t, enTkB0, [[post, 925], [post, y + h]], { dur: 0.16, lw: 6, col: PB.ink });
  if (since(t, enTkB0 + 0.42, 0.3) < 1) drawOn(c, t, enTkB0 + 0.12, densify([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], 6), { dur: 0.3, lw: 5, col: PB.ink });   // the doodled outline, gone once the board has popped (its own outline takes over)
  const q = pop(since(t, enTkB0 + 0.42, 0.3)); if (q <= 0) return;
  c.save(); c.translate(x + w / 2, y + h / 2); c.scale(q, q); c.translate(-x - w / 2, -y - h / 2);
  mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: 6501 });
  const tw = (w - 24) / 3, ty = y + 14, th = h - 28;
  for (let i = 0; i < 3; i++) { const tx = x + 12 + i * tw, L = enTkLand[i], S = enTkSpin[i], k = t >= L ? kick(t - L) : 1;
    c.save(); c.translate(tx + tw / 2, ty + th / 2); c.scale(k, k); c.translate(-tx - tw / 2, -ty - th / 2);
    c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, tw - 6, th);
    let ch = null, fall = -1;
    if (t >= L) { ch = enTkANT[i]; const d = t - L; if (d < 0.12) fall = d / 0.12; }
    else if (tc >= S) { const st = Math.floor((tc - S) / 0.067); ch = enTkABC[(st * 7 + i * 5 + 3) % 26]; fall = ((tc - S) % 0.067) / 0.067; }
    if (ch) { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
    if (fall >= 0 && fall < 1) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * fall * 0.5, tw - 6, th * 0.5 * (1 - fall)); }   // the flap falling
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); }
  c.restore(); }

// ---------- the host on his page (the cold open's mark; Part 5/6's capped marker, here in his LEFT fist) ----------
const enTkTurn = (a, b, p) => a + (((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * p;
const enTkRotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
const enTkPEN = { hang: Math.PI - 1.0, enTkLEAN: Math.PI - 1.0, enTkFLIP: Math.PI - 1.0, enTkPRES: Math.PI - 1.0, enTkCHIN: -0.6 };   // M's right-hand angles, mirrored
const enTkKEYS = [[0, 'deadpan', 'enTkLEAN'], [enTkIn - 0.12, 'thinking', 'enTkCHIN'], [enTkFour - 0.02, 'deadpan', 'enTkFLIP'], [enTkFlip + 0.27, 'deadpan', 'enTkLEAN'],
  [enTkTick - 0.15, 'deadpan', 'enTkPRES']];
const enTkSQ = [enTkIn - 0.12, enTkFour - 0.02, enTkTick - 0.15, enTkBeat];
function enTkHostState(t) { const tc = twos(t), o = { ...enTkHP, f: 1 }, [kx, ky] = enTkKnob(t);
  POSE.enTkLEAN = { l: POSE.hang.l, r: [...aimAt(o, 'r', kx + 24, ky + 24, 0.44), 'fist'] };           // the cold open's GRAB: his fist on the shaft just under the coral knob (the knob shows)
  POSE.enTkCHIN = { l: [0.15, -0.045, 'fist'], r: POSE.enTkLEAN.r };                                       // chin on the left fist (marker), still leaning
  aimPose('enTkFLIP', o, 'r', [688, 420], 'open', 0.42);                                                 // the cold open's FLIPCAL
  POSE.enTkPRES = { l: POSE.hang.l, r: [...aimAt(o, 'r', 648, 658, 0.3), 'open'] };                      // deadpan present: the arm out and down (~41 deg, nearly straight), the open palm beside the board's lower half, clear of its frame (x 700), its letters and the frame bottom
  const k = act(enTkKEYS, tc), w = talkW(tc, VOICED), L = life(1, tc, w), sq = enTkSQ.reduce((s, ts) => s * (tc >= ts && tc < ts + 0.1 ? 0.96 : 1), 1);
  const pen = enTkTurn(enTkPEN[k.pose] ?? enTkPEN.hang, enTkPEN[k.pose2] ?? enTkPEN.hang, k.pb ?? 1);
  return { o: { ...o, ...k, look: 0.55 }, full: { ...o, ...k, rot: L.rot, syR: L.sy * sq }, sq, w, pen }; }
function enTkMarker(c, S) { const H = enTkHP.H, h = handPos(S.full, 'l'), sh = enTkRotAbout(S.full, shoulderOf(S.full, 'l'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * 0.037 * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * 0.037 * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], Lp = 0.075 * H, P = s => [cx + u[0] * Lp * s, cy + u[1] * Lp * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.66, 1.22, PB.coral, 0.021 * H, 1744); }                 // capped (M capped it on "answer")
function enTkDrawHost(c, t) { const tc = twos(t), S = enTkHostState(t), F = hostFig({ ...S.o, talk: mouthAt(t, VOICED) }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, enTkHP.x, enTkHP.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); enTkMarker(c, S); }

// ---------- the page for both views ----------
function enTkPage(c, t) { paperB(c, 2); spiral(c);
  // the two stars (spun and settled)
  [[300, 170, 0.6], [1825, 640, 0.8]].forEach(([sx, sy, s]) => { c.save(); c.translate(sx, sy); c.rotate(Math.PI * 0.8); c.translate(-sx, -sy);
    mshape(c, cc => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = (i % 2 ? 14 : 34) * s; i ? cc.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr) : cc.moveTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } cc.closePath(); }, PB.marigold, { seed: sx }); c.restore(); });
  // "pulled": a coral pull arc beside the lever (upright -> pulled), arrowhead at the pulled end
  if (t >= enTkPulled && t < enTkV0T) { const P = []; for (let i = 0; i <= 24; i++) { const a = -0.45 * i / 24; P.push([enTkLEV.x + Math.sin(a) * 150, enTkLEV.y - Math.cos(a) * 150]); }
    const p = drawOn(c, t, enTkPulled, P, { dur: 0.3, lw: 6, col: PB.coral });
    if (p >= 1) { const [ex, ey] = P[24], ha = Math.atan2(ey - P[21][1], ex - P[21][0]); strokePart(c, [[ex - Math.cos(ha - 0.5) * 26, ey - Math.sin(ha - 0.5) * 26], [ex, ey], [ex - Math.cos(ha + 0.5) * 26, ey - Math.sin(ha + 0.5) * 26]], 1, PB.coral, 6); } }
  lever(c, enTkLEV.x, enTkLEV.y, enTkLevAng(t), { L: 330 }); enTkDust(c, t);
  { const k = t >= enTkBrake ? kick(t - enTkBrake) : 1; c.save(); c.translate(enTkLEV.x, enTkLEV.y + 18); c.scale(k, k); c.translate(-enTkLEV.x, -enTkLEV.y - 18);
    writeOn(c, enTkTS, 0, 'BRAKE', enTkLEV.x, enTkLEV.y + 30, 32, '#FFFFFF', { rate: 24, seed: 1301 }); c.restore(); }
  // the company block (hops on "Anthropic"), the chatbot + CLAUDE, the padlock (rattles on "race.")
  const hd = t - enTkAnth; enTkCompany(c, hd > 0 && hd < 0.4 ? 22 * Math.sin(hd / 0.4 * Math.PI) : 0);
  chatWin(c, 1150, 530, 280, 190); swipeLabel(c, enTkTS, 0, 1180, 500, 'CLAUDE', { size: 40, col: PB.mint, seed: 1303 });
  { const d = t - enTkRace1, jig = d > 0 ? 0.12 * Math.exp(-6 * d) * Math.sin(34 * d) : 0; c.save(); c.translate(1420, 575); c.rotate(jig); enTkPadlock(c, 0, 0, 1.1); c.restore(); }
  // the race not started: the START line, crossed out
  enTkStartLine(c, 1580, 880); strokePart(c, [[1490, 640], [1670, 880]], 1, PB.coral, 9); strokePart(c, [[1670, 640], [1490, 880]], 1, PB.coral, 9);
  // the calendar: back to SUMMER 2022 on "2022"; he flicks it on to 2026 on "Four years later"
  { const fb = since(t, enTk2022 - 0.05, 0.35), ff = since(t, enTkFlip, 0.35), yr = ff > 0 ? (ff < 0.5 ? '2022' : '2026') : (fb < 0.5 ? '2026' : '2022');
    enTkCalendar(c, 665, 290, yr, ff > 0 ? ff : fb); }
  // the RECORD bell, its tag and "!"; the arrow brake -> bell and its "?"
  recBell(c, 1720, 330, 0); swipeLabel(c, enTkTS, 0, 1640, 445, 'RECORD', { size: 40, col: PB.marigold, seed: 1304 }); exclaim(c, enTkTS, 0, 1855, 330, '!', { size: 110, rot: 0.12, seed: 1311 });
  if (t < enTkV0T) { enTkArrowQ(c, [850, 520], [1610, 320], [1180, 200]); exclaim(c, enTkTS, 0, 1180, 285, '?', { size: 150, rot: 0.08, seed: 1305 }); }
  // the five clue boxes, their "?"s and the brace; the title banner
  enTkBOX5.forEach(([x, y, w, h], i) => { clueBox(c, x, y, w, h, i + 1); exclaim(c, enTkTS, 0, x + 62, y + 74, '?', { size: 50, rot: 0.1, seed: 1350 + i }); });
  drawOn(c, enTkTS, 0, enTkBRACE, { dur: 0.35, col: PB.coral, lw: 6 });
  banner(c, enTkTS, 0, 120, 'THE ENTIRE HISTORY OF ANTHROPIC', { x0: 420, x1: 1320, size: 60, rate: 70, seed: 1308 });
  // the new doodle, the dust puffs, the host
  enTkBoard(c, t);
  { const [kx, ky] = enTkKnob(t); enTkPuff(c, t, enTkIn, kx, ky - 30); }
  enTkPuff(c, t, enTkBeat, enTkBRD.x + enTkBRD.w / 2, enTkBRD.y - 10);
  enTkDrawHost(c, t); }
const enTkPpl = () => [[enTkHP.x, enTkHP.y, enTkHP.H, 'host']];
// ---------- copied from p5_clue.js (enA5 -> enA5, enA5CP -> enA5CP = Part 5's mark; Part 5's clock enA5K hard-coded as enA5K) ----------
const enA5CP = { x: 840, y: 930, H: 640 };   // Part 5's mark (the page as Part 5 left it)

// ---------- copied from p4_clue.js (cl4 -> enA5; Part 4's clock cl4CK -> enA5P4K, hard-coded; Part 4's poses CL4* -> ENA5P4*) ----------
const enA5BOX = [0, 1, 2, 3, 4].map(i => [1000, 280 + i * 124, 760, 104]);
const enA5TS = 54, enA5TX = 1060, enA5NIB_D = 195, enA5PEN_L = 0.075, enA5HR = 0.037;   // as Parts 1-3: the host walks enA5NIB_D px left of the nib
const enA5T1 = '1. THE RULE', enA5TY1 = 352, enA5T2 = '2. THE BRAKE', enA5TY2 = 476, enA5T3 = '3. THE RENT', enA5TY3 = 600, enA5T4 = '4. THE CODER', enA5TY4 = 724;
const enA5CIRC = [1612, 320, 112, 60];                                                // Part 1's coral loop round DATA / CHIPS

// prefix widths of a line in its font (measured once in the page; node has no canvas: an estimate there, nothing is drawn in node)
const enA5TW = {};
function enA5TxtW(c, s) { if (enA5TW[s]) return enA5TW[s]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${enA5TS}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * enA5TS * 0.5); if (real) { c.restore(); enA5TW[s] = P; } return P; }

// ---------- the page as Parts 1-2 left it (p3_clue.js cl3Base: same seeds and order, everything settled) ----------
function enA5PriceTag(c, x, y) { const hx = x + 26, hy = y + 16;                                  // the $$$ tag at rest on RULE's E
  mshape(c, p => { p.moveTo(x + 2, y); p.quadraticCurveTo(x + 18, y + 12, hx, hy); }, null, { seed: 1730, lw: 2.4 });
  c.save(); c.translate(hx, hy);
  mshape(c, p => { p.moveTo(-20, 16); p.lineTo(-10, 2); p.lineTo(10, 2); p.lineTo(20, 16); p.lineTo(20, 62); p.lineTo(-20, 62); p.closePath(); }, '#FFF6D8', { seed: 1731, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, p => p.arc(0, 9, 3.5, 0, 7), null, { seed: 1732, lw: 2 }); mtext(c, '$$$', 0, 46, 20, PB.coral, { seed: 1733 }); c.restore(); }
function enA5Base(c) { paperB(c, 6); spiral(c); header(c, 1e3, 0, 'THE CLUES', { size: 56, x: 1030, y: 230, seed: 1701 });
  enA5BOX.forEach(([x, y, w, h], i) => clueBox(c, x, y, w, h, i + 1, { num: true }));
  mtext(c, enA5T1, enA5TX, enA5TY1, enA5TS, null, { seed: 1702, align: 'left' });                    // 1. THE RULE
  enA5PriceTag(c, enA5TX + enA5TxtW(c, enA5T1)[enA5T1.length] + 2, enA5TY1 - 34);
  strokePart(c, densify([[1510, 372], [1700, 372]], 10), 1, PB.ink, 4);                          // the bars' base line
  for (const [x, col, s, lab] of [[1530, PB.teal, 1710, 'DATA'], [1620, PB.coral, 1714, 'CHIPS']]) { mshape(c, q => q.rect(x, 300, 60, 70), col, { seed: s, dx: 2, dy: 1 });
    c.save(); c.translate(x + 30, 352); mtext(c, lab, 0, 0, 17, '#FFFFFF', { seed: s + 3 }); c.restore();
    c.save(); c.translate(x + 30, 323); mtext(c, '$', 0, 0, 25, '#FFFFFF', { seed: s + 2 }); c.restore(); }
  strokePart(c, circlePts(...enA5CIRC, 1720), 1, PB.coral, 9); }

// ---------- box 2 as Part 2 left it (p3_clue.js cl3Box2 with Part 2's clock cl3P2K: long past, settled) ----------
const enA5P2K = { w0: 91.92, w1: 93.0109090909091, lev: 95.7, in1: 95.79, hop1: 96.87, in2: 97.8, hop2: 97.92, land2: 98.5 };   // = p3_clue.js cl3P2K
const enA5LV = [1503, 496], enA5LVL = 34, enA5LVA = -0.75;
const enA5A0 = [1417, 502], enA5AC = [1487, 398], enA5A1 = [1605, 494], enA5A2 = [1655, 502], enA5A3 = [1713, 502], enA5BAG = 0.6, enA5HOP = 0.42, enA5SKIP = 0.16;
const enA5Arc = s => [(1 - s) * (1 - s) * enA5A0[0] + 2 * s * (1 - s) * enA5AC[0] + s * s * enA5A1[0], (1 - s) * (1 - s) * enA5A0[1] + 2 * s * (1 - s) * enA5AC[1] + s * s * enA5A1[1]];
const enA5ARC = [...Array(41)].map((_, i) => enA5Arc(i / 40));
function enA5Lever(c, tc, t0) { if (tc < t0) return; const [x, y] = enA5LV, g = E(since(tc, t0 + 0.08, 0.12)), L = enA5LVL * Math.max(0.05, g), tip = [x + Math.sin(enA5LVA) * L, y - Math.cos(enA5LVA) * L];
  popIn(c, tc, t0, x, y + 2, cc => mshape(cc, q => q.rect(-28, -4, 56, 8), PB.legs, { seed: 1761, dx: 2, dy: 1, lw: 2.6 }), { dur: 0.2 });
  if (g > 0) mshape(c, q => capsule(q, x, y, tip[0], tip[1], 5.5, 4.5), '#C9CED6', { seed: 1762, dx: 1, dy: 1, lw: 2.8 });
  popIn(c, tc, t0 + 0.2, x + Math.sin(enA5LVA) * enA5LVL, y - Math.cos(enA5LVA) * enA5LVL, cc => mshape(cc, q => q.arc(0, 0, 10, 0, 7), PB.coral, { seed: 1763, dx: 1, dy: 1, lw: 2.8 })); }
function enA5BagAt(tc, tIn, tHop, tShove) { if (tc < tIn) return null;
  if (tc < tHop) return { x: enA5A0[0], y: enA5A0[1], rot: 0, sx: 1, sy: 1, q: pop(since(tc, tIn, 0.3)) };
  const d = tc - tHop;
  if (d < enA5HOP) { const s = d / enA5HOP, [x, y] = enA5Arc(s); return { x, y, rot: -0.2 * Math.cos(s * Math.PI), sx: 0.94, sy: 1.08, q: 1 }; }
  if (d < enA5HOP + enA5SKIP) { const u = (d - enA5HOP) / enA5SKIP; return { x: lerp(enA5A1[0], enA5A2[0], u), y: lerp(enA5A1[1], enA5A2[1], u) - Math.sin(u * Math.PI) * 12, rot: 0.2 * (1 - u), sx: 0.96, sy: 1.05, q: 1 }; }
  const dl = d - enA5HOP - enA5SKIP, sy = 1 - 0.2 * Math.exp(-9 * dl) * Math.cos(16 * dl);
  if (tShove == null || tc < tShove) return { x: enA5A2[0], y: enA5A2[1], rot: 0, sx: 2 - sy, sy, q: 1 };
  const ds = tc - tShove; return { x: lerp(enA5A2[0], enA5A3[0], snapOut(clamp(ds / 0.22))), y: enA5A2[1], rot: 0.18 * Math.exp(-7 * ds) * Math.sin(20 * ds), sx: 2 - sy, sy, q: 1 }; }
function enA5MoneyBag(c, s, seed) { c.save(); c.scale(s, s);
  mshape(c, q => { q.moveTo(-8, -40); q.quadraticCurveTo(-24, -51, -11, -55); q.quadraticCurveTo(0, -50, 11, -55); q.quadraticCurveTo(24, -51, 8, -40); q.closePath(); }, '#D9B98A', { seed, dx: 1, dy: 1, lw: 2.6 / s });
  mshape(c, q => { q.moveTo(-24, 0); q.bezierCurveTo(-40, -10, -30, -34, -9, -40); q.lineTo(9, -40); q.bezierCurveTo(30, -34, 40, -10, 24, 0); q.closePath(); }, '#D9B98A', { seed: seed + 1, dx: 2, dy: 1, lw: 2.6 / s });
  mshape(c, q => q.rect(-12, -44, 24, 7), PB.coral, { seed: seed + 2, dx: 1, dy: 1, lw: 2.2 / s });
  mtext(c, '$', 0, -9, 24, null, { seed: seed + 3 }); c.restore(); }
function enA5DrawBag(c, b, seed) { if (!b || b.q <= 0) return; c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.scale(b.q * b.sx, b.q * b.sy); enA5MoneyBag(c, enA5BAG, seed); c.restore(); }
function enA5Box2(c, tc) { const k = enA5P2K;
  writeOn(c, tc, k.w0, enA5T2, enA5TX, enA5TY2, enA5TS, null, { rate: enA5T2.length / (k.w1 - k.w0), seed: 1752, align: 'left' });
  enA5Lever(c, tc, k.lev);
  if (tc >= k.hop1) { const s = clamp((tc - k.hop1) / enA5HOP); strokePart(c, enA5ARC, s, PB.teal, 5);
    if (s >= 1) { const a = Math.atan2(enA5A1[1] - enA5AC[1], enA5A1[0] - enA5AC[0]);
      for (const sg of [-1, 1]) drawOn(c, tc, k.hop1 + enA5HOP, [enA5A1, [enA5A1[0] - 18 * Math.cos(a + sg * 0.55), enA5A1[1] - 18 * Math.sin(a + sg * 0.55)]], { dur: 0.08, col: PB.teal, lw: 5 }); } }
  enA5DrawBag(c, enA5BagAt(tc, k.in1, k.hop1, k.land2), 1770); enA5DrawBag(c, enA5BagAt(tc, k.in2, k.hop2, null), 1775); }

// ---------- box 3 as Part 3 left it (p3_clue.js cl3Doodles3 with Part 3's clock: p3 cl3CK, read from p3 in node 30 Nov, Kai v2.3) ----------
const enA5P3K = { w0: 143.5983333333333, cloud: 144.465, fill: 144.76500000000001, pie: 145.115, sign: 145.445, text: 145.515, coin: 145.775, flip: 145.875,
  land: 146.075, reach: 146.665, grab: 146.815, tuck: 147.015, hop: 147.445, wink: 148.795 };
const enA5RATE3 = 15;                                                                  // Part 3's cl3RATE (box 3's title)
const enA5CS = 1.3, enA5CL = [1585, 584], enA5SG = [1428, 580], enA5PIE = [1716, 588, 30], enA5NS = 8, enA5SL = 6, enA5FOOT = 624;
const enA5CLOUD = (() => { const C = [[-31, 4, 16], [-12, -8, 20], [12, -10, 21], [32, 2, 17]], P = [];
  const inside = (x, y) => y <= 19 && (C.some(([a, b, r]) => (x - a) ** 2 + (y - b) ** 2 <= r * r) || (y >= -2 && Math.abs(x) <= 34));
  for (let i = 0; i <= 120; i++) { const a = Math.PI / 2 + i / 120 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); let d = 0; while (d < 90 && inside(ca * (d + 0.5), 4 + sa * (d + 0.5))) d += 0.5; P.push([ca * d * enA5CS, (4 + sa * d) * enA5CS]); }
  return P; })();
const enA5CloudPts = (x, y) => enA5CLOUD.map(([a, b]) => [x + a, y + b]);
function enA5Wedge(c, x, y, r, i, col, seed) { const a0 = -Math.PI / 2 + i / enA5NS * Math.PI * 2, a1 = a0 + Math.PI * 2 / enA5NS;
  mshape(c, q => { q.moveTo(x, y); q.arc(x, y, r, a0, a1); q.closePath(); }, col, { seed, dx: 2, dy: 1, lw: 2.6 }); }
function enA5Coin(c, sx, sy, seed) { c.save(); c.scale(sx, sy); mshape(c, q => q.arc(0, 0, 11, 0, 7), PB.marigold, { seed, dx: 1, dy: 1, lw: 2.4 }); mtext(c, '$', 0, 5.5, 15, null, { seed: seed + 1 }); c.restore(); }
function enA5Arm(c, s, h, bend, seed, o = {}) { const mx = (s[0] + h[0]) / 2 + bend[0], my = (s[1] + h[1]) / 2 + bend[1];
  mshape(c, q => { q.moveTo(...s); q.quadraticCurveTo(mx, my, ...h); }, null, { seed, lw: o.lw || 3.4 }); mshape(c, q => q.arc(h[0], h[1], o.r || 5.5, 0, 7), o.col || '#FFFFFF', { seed: seed + 1, dx: 1, dy: 1, lw: 2.4 }); }
const enA5QB = (p0, p1, p2, s) => [(1 - s) * (1 - s) * p0[0] + 2 * s * (1 - s) * p1[0] + s * s * p2[0], (1 - s) * (1 - s) * p0[1] + 2 * s * (1 - s) * p1[1] + s * s * p2[1]];
const enA5Lerp2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
function enA5DoodleState3(tc) { const K = enA5P3K, bob = 2 * Math.sin(tc * 2.6), hop = -5 * Math.sin(clamp((tc - K.hop) / 0.3) * Math.PI), dt = tc - K.tuck;
  const sy = dt >= 0 && dt < 0.5 ? 1 - 0.1 * Math.exp(-9 * dt) * Math.cos(15 * dt) : 1, cx = enA5CL[0], cy = enA5CL[1] + bob + hop;
  const SL = [cx - 59, cy + 12], SR = [cx + 59, cy + 12];
  const rL = [cx - 74, cy + 22], upL = [cx - 80, cy - 8], flL = [cx - 88, cy - 18];
  const hL = tc < K.coin ? rL : tc < K.flip ? enA5Lerp2(rL, upL, E((tc - K.coin) / 0.12)) : tc < K.land ? enA5Lerp2(upL, flL, E((tc - K.flip) / 0.08)) : enA5Lerp2(flL, rL, E((tc - K.land - 0.04) / 0.2));
  const land = [enA5SG[0], enA5SG[1] - 31]; let coin = null;
  if (tc >= K.coin && tc < K.flip) { const q = pop(since(tc, K.coin, 0.25)); coin = { x: hL[0], y: hL[1] - 13, sx: q, sy: q, rot: 0 }; }
  else if (tc >= K.flip && tc < K.land) { const s = (tc - K.flip) / (K.land - K.flip), p0 = [flL[0], flL[1] - 13], [x, y] = enA5QB(p0, [(p0[0] + land[0]) / 2, Math.min(p0[1], land[1]) - 10], land, s); coin = { x, y, sx: Math.abs(Math.cos(s * Math.PI * 1.5)) * 0.8 + 0.2, sy: 1, rot: 0 }; }
  else if (tc >= K.land && tc < K.land + 0.1) { const s = (tc - K.land) / 0.1; coin = { x: land[0], y: land[1] + 10 * s, sx: 1, sy: 1 - s, rot: 0 }; }
  const rR = [cx + 74, cy + 22], [px, py, pr] = enA5PIE, am = -Math.PI / 2 + (enA5SL + 0.5) / enA5NS * Math.PI * 2, grabPt = [px + Math.cos(am) * pr * 0.85, py + Math.sin(am) * pr * 0.85];
  const tuckTip = [cx + 66, cy + 16], tuckRot = Math.PI - am;
  let wedge = null, hR = rR;
  if (tc >= K.reach && tc < K.grab) hR = enA5Lerp2(rR, grabPt, E((tc - K.reach) / (K.grab - K.reach)));
  if (tc >= K.grab) { const s = E((tc - K.grab) / (K.tuck - K.grab)), tip = enA5QB([px, py], [(px + tuckTip[0]) / 2, Math.min(py, tuckTip[1]) - 22], tuckTip, s), rot = tuckRot * s;
    wedge = { tip, rot }; const crust = [tip[0] + Math.cos(am + rot) * pr * 0.85, tip[1] + Math.sin(am + rot) * pr * 0.85];
    hR = s < 1 ? crust : [cx + 44, cy + 32]; }
  const eye = tc < K.coin ? 0 : tc < K.land + 0.3 ? -3 : tc < K.tuck ? 3 : 0;
  const happy = tc >= K.tuck + 0.05 && tc < K.hop + 0.55, wink = tc >= K.wink && tc < K.wink + 0.28;
  const jig = tc >= K.land ? 0.12 * Math.exp(-7 * (tc - K.land)) * Math.sin(28 * (tc - K.land)) : 0;
  return { cx, cy, sy, SL, SR, hL, hR, coin, wedge, eye, happy, wink, jig }; }
function enA5Doodles3(c, tc) { const K = enA5P3K; if (tc < K.cloud) return; const D = enA5DoodleState3(tc), sw = textW(c, 'RENT DUE', 22);
  const qs = pop(since(tc, K.sign, 0.3));
  if (qs > 0) { const [x, y] = enA5SG, by = y - enA5FOOT; c.save(); c.translate(x, enA5FOOT); c.rotate(D.jig); c.scale(qs, qs);
    mshape(c, q => q.rect(-3.5, by + 18, 7, -by - 18), PB.legs, { seed: 1781, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-17, -4, 34, 7), PB.legs, { seed: 1782, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-58, by - 18, 116, 36), '#FFFFFF', { seed: 1783, dx: 2, dy: 1, lw: 2.6 });
    mshape(c, q => q.rect(-13, by - 21, 26, 6), PB.ink, { seed: 1784, dx: 0, dy: 0, lw: 1.6 });
    writeOn(c, tc, K.text, 'RENT DUE', -sw / 2, by + 8, 22, null, { rate: 28, seed: 1785, align: 'left' }); c.restore(); }
  const qp = pop(since(tc, K.pie, 0.3)), [px, py, pr] = enA5PIE;
  if (qp > 0) { c.save(); c.translate(px, py); c.scale(qp, qp); for (let i = 0; i < enA5NS; i++) if (!(i === enA5SL && tc >= K.grab)) enA5Wedge(c, 0, 0, pr, i, i === enA5SL ? PB.marigold : PT.cream, 1790 + i); c.restore(); }
  if (D.coin) { c.save(); c.translate(D.coin.x, D.coin.y); enA5Coin(c, D.coin.sx, D.coin.sy, 1786); c.restore(); }
  const pc = since(tc, K.cloud, K.fill - K.cloud);
  if (pc < 1) { strokePart(c, enA5CloudPts(D.cx, D.cy), E(pc), PB.ink, 3.4); return; }
  const qa = pop(since(tc, K.fill, 0.25));
  enA5Arm(c, D.SL, enA5Lerp2(D.SL, D.hL, qa), [-3, -6], 1800);
  if (!D.wedge) enA5Arm(c, D.SR, enA5Lerp2(D.SR, D.hR, qa), [3, -6], 1810);
  const fy = D.cy + 25; c.save(); c.translate(D.cx, fy); c.scale(1 / D.sy, D.sy); c.translate(-D.cx, -fy);
  mshape(c, q => { const P = enA5CloudPts(D.cx, D.cy); q.moveTo(...P[0]); for (const p of P) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1802, dx: 2, dy: 1, lw: 3 });
  popIn(c, tc, K.fill, D.cx, D.cy + 2, cc => { for (const s of [-1, 1]) { const x0 = s * 13 + D.eye;
    if (D.happy) mshape(cc, q => { q.moveTo(x0 - 6.5, 2.5); q.quadraticCurveTo(x0, -7, x0 + 6.5, 2.5); }, null, { seed: 1804 + s, lw: 3 });
    else if (D.wink && s < 0) mshape(cc, q => { q.moveTo(x0 - 6.5, 0); q.lineTo(x0 + 6.5, 0); }, null, { seed: 1806, lw: 3 });
    else mshape(cc, q => q.arc(x0, 0, 4.2, 0, 7), PB.ink, { seed: 1807 + s, dx: 0, dy: 0, lw: 1.8 }); } }, { dur: 0.2 });
  c.restore();
  if (D.wedge) { c.save(); c.translate(...D.wedge.tip); c.rotate(D.wedge.rot); enA5Wedge(c, 0, 0, pr, enA5SL, PB.marigold, 1796); c.restore();
    enA5Arm(c, D.SR, D.hR, tc < K.tuck ? [0, -8] : [16, -2], 1810); } }
function enA5Box3(c, tc) { writeOn(c, tc, enA5P3K.w0, enA5T3, enA5TX, enA5TY3, enA5TS, null, { rate: enA5RATE3, seed: 1753, align: 'left' }); enA5Doodles3(c, tc); }

// ---------- the host and his marker (Parts 1-3's rig use: the marker drawn on the page so its nib is exactly where the ink is) ----------
// pen angles per pose: chin (thinking), ENA5P4WRITE / ENA5P4TAP (nib on the ink / on the register key: box 4 sits low, so the marker points
// down-right, nib below the fist, and he stays flat-footed with a little bend; Parts 1-3's boxes were high enough for nib-up on his toes), hang, ENA5P4AIM (the grin point at the
// register's display: hanging from the pinky side of the fist, as Parts 2-3's points), ENA5P4P3AIMC (Part 3's end point at the cloud).
const enA5PEN = { chin: -2.5, ENA5P4WRITE: 0.35, ENA5P4TAP: 0.35, hang: 1.0, crossed: -2.3, pointup: -1.3, ENA5P4AIM: 1.72, ENA5P4P3AIMC: 2.8 };
const enA5Turn = (a, b, p) => a + (((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * p;
const enA5RotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
function enA5Marker(c, S) { const H = enA5CP.H, h = handPos(S.full, 'r'), sh = enA5RotAbout(S.full, shoulderOf(S.full, 'r'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * enA5HR * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * enA5HR * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], L = enA5PEN_L * H, P = s => [cx + u[0] * L * s, cy + u[1] * L * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.78, 1.0, PB.coral, 0.018 * H, 1742); seg(1.0, 1.17, PB.ink, 0.008 * H, 1743); return P(1.17); }
function enA5DrawHost(c, S, tc) { const F = hostFig({ ...S.o, talk: S.talk || 0 }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, S.o.x, S.o.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); enA5Marker(c, S); }
// a fist pose that puts the marker's nib on N (page px) with the pen at angle pa (p3 cl3HostState's CL3WRITE, any target)
function enA5NibPose(name, full, N, pa) { const H = enA5CP.H, pu = [Math.cos(pa), Math.sin(pa)], pl = enA5PEN_L * H * 1.17, cc = [N[0] - pu[0] * pl, N[1] - pu[1] * pl];
  const sh = enA5RotAbout(full, shoulderOf(full, 'r'), full.rot), dd = Math.hypot(cc[0] - sh[0], cc[1] - sh[1]) || 1;
  reachPose(name, full, 'r', [cc[0] - (cc[0] - sh[0]) / dd * enA5HR * H * 0.5, cc[1] - (cc[1] - sh[1]) / dd * enA5HR * H * 0.5], 'fist', 'hang'); }

const enA5KEY = [1427, 705], enA5TAPX = enA5KEY[0] - enA5NIB_D, enA5DISP = [1456, 676];   // the register key he taps (nib point), where he stands, its display
const enA5P4K = {glance:  204.365,  st0:  204.594118,  st1:  204.794118,  w0:  204.814118,  w1:  205.52,  b0:  205.56,  b1:  206.06,  turn:  206.09,  draw0:  206.105,  fill:  206.405,  type0:  206.485,  reg:  206.715,  lean:  207.005,  feet:  207.205,  ping:  207.405,  smile:  207.655,  tag:  207.995,  g0:  208.055,  g1:  208.655,  reach:  208.985,  tap:  209.435,  point:  210.165,  arrow:  210.265,  five:  211.085,  toUs:  207.805,  lookUs:  210.715,  r0:  211.245,  r1:  211.745,  cut:  211.795,  slide:  211.945,  code:  212.065,  loop:  212.725,  beam:  213.385,  coin:  214.15};   // Part 4's clock (read from p4 in node, 30 Nov: p4 enA5P4K)
const enA5RATE = 17;
function enA5P4NibAt(c, tc) { const P = enA5TxtW(c, enA5T4), n = enA5T4.length, k = enA5P4K, u = clamp((tc - k.w0) / (k.w1 - k.w0)) * n, i = Math.min(n - 1, Math.floor(u)), fr = u - Math.floor(u);
  if (u >= n) { const q = E((tc - k.w1) / 0.12); return [enA5TX + P[n] + 12 * q, enA5TY4 - 22 - 26 * q]; }
  return [enA5TX + lerp(P[i], P[i + 1], fr), enA5TY4 - 19 - 16 * Math.cos(fr * Math.PI * 2)]; }
// the nib on the register: hovers over the key, taps it (down 0.12 s), lifts
function enA5TapNib(tc) { const K = enA5P4K, up = [enA5KEY[0] + 6, enA5KEY[1] - 16];
  if (tc < K.tap) return up; if (tc < K.tap + 0.12) return enA5Lerp2(up, enA5KEY, E((tc - K.tap) / 0.05)); return enA5Lerp2(enA5KEY, up, E((tc - K.tap - 0.12) / 0.15)); }
const enA5P4XW0 = enA5TX - enA5NIB_D, enA5P4XW1 = c => enA5TX + enA5TxtW(c, enA5T4)[enA5T4.length] - enA5NIB_D;
function enA5P4HostX(c, tc) { const a = enA5P4K, x1 = enA5P4XW1(c);
  if (tc < a.st0) return enA5CP.x; if (tc < a.st1) return lerp(enA5CP.x, enA5P4XW0, E((tc - a.st0) / (a.st1 - a.st0))); if (tc < a.w0) return enA5P4XW0;
  if (tc < a.w1) return lerp(enA5P4XW0, x1, (tc - a.w0) / (a.w1 - a.w0)); if (tc < a.b0) return x1;
  if (tc < a.g0) return lerp(x1, enA5CP.x, E((tc - a.b0) / (a.b1 - a.b0)));
  if (tc < a.r0) return lerp(enA5CP.x, enA5TAPX, E((tc - a.g0) / (a.g1 - a.g0)));
  return lerp(enA5TAPX, enA5CP.x, E((tc - a.r0) / (a.r1 - a.r0))); }
const enA5P4Moving = tc => { const K = enA5P4K; return [[K.st0, K.st1], [K.w0, K.w1], [K.b0, K.b1], [K.g0, K.g1], [K.r0, K.r1]].some(([a, b]) => tc > a && tc < b); };
const enA5Squash = (tc, ts) => tc >= ts && tc < ts + 0.1 ? 0.96 : 1;
function enA5P4HostState(c, tc) { const H = enA5CP.H, K = enA5P4K, x = enA5P4HostX(c, tc), mv = enA5P4Moving(tc), ph = (x - enA5CP.x) / (180 * H / 400) * Math.PI;
  // box 4 is low: a little bend (shoulders down 0.02H) while he writes it and taps the register; up on his toes for the grin point
  const bend = E((tc - (K.st1 - 0.12)) / 0.15) * (1 - E((tc - K.b0) / 0.2)) + E((tc - (K.reach - 0.1)) / 0.15) * (1 - E((tc - (K.point - 0.04)) / 0.15));
  const tip = E((tc - (K.point - 0.04)) / 0.15) * (1 - E((tc - K.r0) / 0.2));
  const sq = [K.glance, K.ping + 0.06, K.toUs, K.tap, K.point, K.lookUs, K.cut, K.beam].reduce((s, ts) => s * enA5Squash(tc, ts), 1), w = 0, L = life(1, tc, w);   // Part 4's voice had ended by 215.049 (talkW 0 there; Part 5's VOICED is another voice)
  const o = { x, y: enA5CP.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) - 0.045 * H * tip + 0.02 * H * bend };
  const full = { ...o, rot: (o.rot || 0) + L.rot, syR: L.sy * sq };
  enA5NibPose('ENA5P4WRITE', full, enA5P4NibAt(c, tc), enA5PEN.ENA5P4WRITE); enA5NibPose('ENA5P4TAP', full, enA5TapNib(tc), enA5PEN.ENA5P4TAP);
  aimPose('ENA5P4AIM', full, 'r', enA5DISP, 'point', 0.27);
  const k = act([[0, 'thinking', 'chin'], [K.st0 - 0.05, 'thinking', 'ENA5P4WRITE'], [K.w1 + 0.04, 'thinking', 'hang'], [K.turn - 0.05, 'smirk', 'hang'],
    [K.ping + 0.06, 'raised', 'hang'], [K.smile, 'grin', 'hang'], [K.reach, 'smirk', 'ENA5P4TAP'], [K.tap + 0.1, 'grin', 'ENA5P4TAP'], [K.point, 'grin', 'ENA5P4AIM'], [K.r0 - 0.05, 'grin', 'hang']], tc);
  if (tc >= K.point && tc < K.point + 0.35) k.pb = snap(tc, K.point, 0.2);              // the point snaps (a little overshoot), not the 0.35 s blend
  const look = tc < K.glance ? 0.15 : tc < K.toUs ? 0.85 : tc < K.g0 ? 0.15 : tc < K.lookUs ? 0.85 : tc < K.cut ? 0.15 : tc < K.beam ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: enA5Turn(enA5PEN[k.pose] ?? 0, enA5PEN[k.pose2] ?? 0, k.pb) }; }

// ---------- box 4's doodles: a programmer at a desk (laptop), who puts his feet up while the laptop codes; a cash register beside him ----------
// box 4 is 652-756 high and its title ends near x 1390, so the doodles fill 1404-1744: register | chair + programmer | desk + laptop.
// Nothing rises within 6 px of the box line (the register's display top is 662, the programmer's head top 662).
const enA5RG = { l: 1404, r: 1508, top: 700, bot: 736, keyY: 705, strip: 717 }, enA5DR = [1408, 737, 96, 11];   // register body; drawer x, y, w, h
const enA5BodyX = y => [1412 - (y - enA5RG.top) * 8 / 36, 1500 + (y - enA5RG.top) * 8 / 36];                    // the body's sloped sides
const enA5CH = [1606, 742], enA5DESK = [1628, 1744, 708];                                                      // chair base, desk x0 x1 top
const enA5LAP = [[1652, 707], [1692, 707], [1696, 677], [1656, 677]];                                         // laptop screen (on the desk)
function enA5CodeLines(tc) { const K = enA5P4K; if (tc < K.type0) return 0; const a = Math.min(tc, K.lean) - K.type0, b = Math.max(0, tc - K.lean); return Math.min(7, Math.floor(a / 0.13 + b / 0.2)); }
function enA5Desk(c, tc) { const [x0, x1, y] = enA5DESK;
  mshape(c, q => q.rect(x0, y, x1 - x0, 6), WOOD, { seed: 1820, dx: 1, dy: 1, lw: 2.4 });
  for (const x of [x0 + 8, x1 - 8]) mshape(c, q => { q.moveTo(x, y + 6); q.lineTo(x, 749); }, null, { seed: 1821 + (x > 1700), lw: 3 });
  mshape(c, q => { q.moveTo(1648, 707.5); q.lineTo(1700, 707.5); }, null, { seed: 1823, lw: 3.4 });            // the laptop's base
  mshape(c, q => { q.moveTo(...enA5LAP[0]); for (const p of enA5LAP.slice(1)) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1824, dx: 1, dy: 1, lw: 2.4 });
  const n = enA5CodeLines(tc), R = rng(1825);                                                                  // code lines run up the screen
  const L = [...Array(7)].map(() => [R() < 0.4 ? 6 : 0, 10 + R() * 16]);
  for (let i = Math.max(0, n - 4), j = 0; i < n; i++, j++) { const [ind, len] = L[i], yy = 684 + j * 5.5, xx = 1660 + ind - (yy - 684) * 0.13;
    mshape(c, q => { q.moveTo(xx, yy); q.lineTo(xx + len, yy); }, null, { seed: 1826 + i, lw: 2, ink: i % 3 === 1 ? PB.teal : PB.ink }); } }
function enA5Chair(c, lean) { const [x, y] = enA5CH; c.save(); c.translate(x, y - 16); c.rotate(-0.28 * lean); c.translate(-x, -(y - 16));
  mshape(c, q => q.rect(x - 22, y - 18, 42, 5), PB.legs, { seed: 1830, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(x - 20, y - 16); q.lineTo(x - 25, y - 50); }, null, { seed: 1831, lw: 4.2 }); c.restore();
  mshape(c, q => { q.moveTo(x, y - 14); q.lineTo(x, y + 2); q.moveTo(x - 15, y + 3); q.lineTo(x + 15, y + 3); }, null, { seed: 1832, lw: 3 });
  for (const s of [-1, 1]) mshape(c, q => q.arc(x + s * 14, y + 6, 2.6, 0, 7), PB.ink, { seed: 1833 + s, dx: 0, dy: 0, lw: 1.4 }); }
// the programmer (a stick doodle like the cloud's arms): sits typing, then leans back, hands behind his head, feet up on the desk
function enA5CoderState(tc) { const K = enA5P4K, p = E(since(tc, K.lean, 0.2)), bob = tc < K.lean ? Math.abs(Math.sin(tc * 22)) * 1.5 : 0;
  const wig = [K.smile, K.beam].reduce((s, t0) => s + (tc >= t0 && tc < t0 + 0.36 ? 3 * Math.sin((tc - t0) / 0.36 * Math.PI * 3) : 0), 0);
  const hip = enA5Lerp2([1606, 722], [1602, 722], p), sh = enA5Lerp2([1606, 692], [1586, 696], p), head = enA5Lerp2([1608, 676], [1578, 682], p);
  const hands = tc < K.lean ? [[1655 + bob, 703 - bob], [1667 - bob, 703]] : [enA5Lerp2([1655, 703], [1564, 676], p), enA5Lerp2([1667, 703], [1572, 670], p)];
  const elbows = tc < K.lean ? [[1626, 706], [1634, 708]] : [enA5Lerp2([1626, 706], [1562, 694], p), enA5Lerp2([1634, 708], [1590, 680], p)];
  const knee = enA5Lerp2([1628, 724], [1622, 712], p), foot = enA5Lerp2([1630, 748], [1644, 703 + wig * 0.3], p);
  return { p, hip, sh, head, hands, elbows, knee, foot, wig, happy: tc >= K.smile }; }
function enA5Coder(c, tc) { const D = enA5CoderState(tc), lim = (a, b, s) => mshape(c, q => { q.moveTo(...a); q.lineTo(...b); }, null, { seed: s, lw: 3.4 });
  enA5Chair(c, D.p);
  lim(D.hip, D.knee, 1840); lim(D.knee, D.foot, 1841);                                                                    // the leg
  mshape(c, q => q.ellipse(D.foot[0] + 4, D.foot[1] - (D.p > 0.5 ? 2 : 0), 6, 3, D.p > 0.5 ? -1.2 : 0, 0, 7), PB.ink, { seed: 1842, dx: 0, dy: 0, lw: 1.4 });
  mshape(c, q => { q.moveTo(...D.sh); q.lineTo(...D.hip); }, null, { seed: 1843, lw: 9, ink: PB.teal });                  // the hoodie body
  for (let i = 0; i < 2; i++) { lim(D.sh, D.elbows[i], 1844 + i * 2); lim(D.elbows[i], D.hands[i], 1845 + i * 2); }
  mshape(c, q => q.arc(D.head[0], D.head[1], 12, 0, 7), '#E0A27E', { seed: 1850, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => { q.arc(D.head[0], D.head[1] - 2, 12.5, Math.PI * 1.05, Math.PI * 1.95); }, null, { seed: 1851, lw: 4.4 });   // hair
  const ex = D.p > 0.5 ? 3 : 5;                                                                                           // eyes: on the screen, then up to us
  for (const s of [-1, 1]) { const x0 = D.head[0] + ex + s * 4.5, y0 = D.head[1] + 1;
    if (D.happy) mshape(c, q => { q.moveTo(x0 - 2.5, y0 + 1); q.quadraticCurveTo(x0, y0 - 3, x0 + 2.5, y0 + 1); }, null, { seed: 1852 + s, lw: 1.8 });
    else mshape(c, q => q.arc(x0, y0, 1.6, 0, 7), PB.ink, { seed: 1854 + s, dx: 0, dy: 0, lw: 1 }); }
  mshape(c, q => { q.moveTo(D.head[0] + ex - 4, D.head[1] + 6); q.quadraticCurveTo(D.head[0] + ex, D.head[1] + (D.happy ? 10 : 8), D.head[0] + ex + 4, D.head[1] + 6); }, null, { seed: 1856, lw: 1.8 }); }
// the cash register: body (marigold, three keys), a thin strip under the keys (the CODE slice), a drawer, a display on a post
function enA5Register(c, tc) { const K = enA5P4K, { l, r, top, bot, strip } = enA5RG;
  const jig = [K.ping, K.tap].reduce((s, t0) => s + (tc >= t0 ? 0.05 * Math.exp(-8 * (tc - t0)) * Math.sin(30 * (tc - t0)) : 0), 0);
  const dOpen = tc < K.ping ? 0 : snapOut(clamp((tc - K.ping) / 0.14)) * 18 - (tc >= K.tap ? 7 * Math.sin(clamp((tc - K.tap) / 0.22) * Math.PI) : 0);
  const sl = tc < K.slide ? 0 : snapOut(clamp((tc - K.slide) / 0.2)), sx = 16 * sl, sy = -3 * Math.sin(clamp((tc - K.slide) / 0.2) * Math.PI);
  c.save(); c.translate((l + r) / 2, bot + 12); c.rotate(jig); c.translate(-(l + r) / 2, -(bot + 12));
  const [dx, dy, dw, dh] = enA5DR; mshape(c, q => q.rect(dx + dOpen, dy, dw, dh), '#D9B98A', { seed: 1860, dx: 1, dy: 1, lw: 2.4 });   // the drawer
  if (dOpen > 4) for (let i = 0; i < 3; i++) mshape(c, q => q.ellipse(dx + dw + dOpen - 14 - i * 11, dy + 1, 5, 2, 0, 0, 7), PB.marigold, { seed: 1861 + i, dx: 0, dy: 0, lw: 1.4 });
  mshape(c, q => q.rect(1452, 688, 8, top - 688), PB.legs, { seed: 1864, dx: 1, dy: 1, lw: 2 });                          // the display's post
  mshape(c, q => q.rect(l, 662, r - l, 27), '#FFFFFF', { seed: 1865, dx: 1, dy: 1, lw: 2.4 });                             // the display
  const cutY = tc >= K.slide ? strip : bot, [a0, a1] = enA5BodyX(cutY);
  mshape(c, q => { q.moveTo(1412, top); q.lineTo(1500, top); q.lineTo(a1, cutY); q.lineTo(a0, cutY); q.closePath(); }, PB.marigold, { seed: 1866, dx: 2, dy: 1, lw: 2.6 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.rect(1420 + i * 29, enA5RG.keyY, 14, 7), '#FFFFFF', { seed: 1867 + i, dx: 0, dy: 0, lw: 1.8 });
  if (tc >= K.slide) { const [b0, b1] = enA5BodyX(bot); c.save(); c.translate(sx, sy);                                     // the CODE slice, out on its own
    mshape(c, q => { q.moveTo(a0, strip); q.lineTo(a1, strip); q.lineTo(b1, bot); q.lineTo(b0, bot); q.closePath(); }, PB.marigold, { seed: 1870, dx: 1, dy: 1, lw: 2.6 });
    writeOn(c, tc, K.code, 'CODE', (l + r) / 2, bot - 3, 16, PB.ink, { rate: 22, seed: 1871 }); c.restore(); }
  else if (tc >= K.cut) { const p = since(tc, K.cut, 0.22), [x0, x1] = enA5BodyX(strip);                                    // the dashed cut line
    for (let i = 0; i < 8; i++) { const u0 = i / 8, u1 = u0 + 0.07; if (p < u1) break; mshape(c, q => { q.moveTo(lerp(x0 - 6, x1 + 6, u0), strip); q.lineTo(lerp(x0 - 6, x1 + 6, u1), strip); }, null, { seed: 1872 + i, lw: 2.4, ink: PB.coral }); } }
  // the display: $1B on the tap, an arrow on "more than", $5B on "fivefold"
  writeOn(c, tc, K.tap + 0.06, '$1B', 1427, 683, 18, null, { rate: 20, seed: 1880 });
  const pa = since(tc, K.arrow, 0.15); if (pa > 0) { strokePart(c, [[1443, 676], [1465, 676]], E(pa), PB.ink, 2.6);
    if (pa >= 1) strokePart(c, [[1458, 671], [1466, 676], [1458, 681]], 1, PB.ink, 2.6); }
  writeOn(c, tc, K.five, '$5B', 1487, 683, 18, PB.teal, { rate: 20, seed: 1881 });
  c.restore();
  // two coins hop out of the drawer on the ping and drop back in; on the last beat one hops onto the CODE slice and stays
  for (let i = 0; i < 2; i++) { const d = tc - K.ping - 0.04 - i * 0.08; if (d < 0 || d > 0.45) continue; const s = d / 0.45, x0 = dx + dw + 4 - i * 14;
    c.save(); c.translate(x0 + 10 * s, dy - 4 - 40 * Math.sin(s * Math.PI)); enA5Coin(c, Math.abs(Math.cos(s * 9)) * 0.55 + 0.15, 0.7, 1882 + i * 2); c.restore(); }
  if (tc >= K.coin) { const s = clamp((tc - K.coin) / 0.4), p0 = [dx + dw + dOpen - 10, dy - 2], p1 = [r + 8, strip - 8];   // onto the slice's end, where it sticks out past the body
    const [x, y] = enA5QB(p0, [lerp(p0[0], p1[0], 0.5), 672], p1, s), b = s >= 1 ? 1 - 0.15 * Math.exp(-9 * (tc - K.coin - 0.4)) * Math.cos(16 * (tc - K.coin - 0.4)) : 1;
    c.save(); c.translate(x, y); enA5Coin(c, (s < 1 ? Math.abs(Math.cos(s * 8)) * 0.55 + 0.15 : 0.7) * (2 - b), 0.7 * b, 1886); c.restore(); }
  if (tc >= K.loop) strokePart(c, circlePts((l + r) / 2 + 16, 727, 72, 19, 1890), E(since(tc, K.loop, 0.32)), PB.coral, 4.5); }
function enA5Box4(c, tc) { const K = enA5P4K;
  writeOn(c, tc, K.w0, enA5T4, enA5TX, enA5TY4, enA5TS, null, { rate: enA5RATE, seed: 1754, align: 'left' });   // on twos, like his hand
  if (tc < K.draw0) return;
  const pd = since(tc, K.draw0, K.fill - K.draw0);
  if (pd < 1) { const [x0, x1, y] = enA5DESK; strokePart(c, [[x0, y], [x1, y], [x1, y + 6], [x0, y + 6], [x0, y]], E(pd), PB.ink, 2.6);   // the desk + laptop draw on
    strokePart(c, [...enA5LAP, enA5LAP[0]], E(pd), PB.ink, 2.4); strokePart(c, [[enA5CH[0] - 22, enA5CH[1] - 16], [enA5CH[0] + 20, enA5CH[1] - 16], [enA5CH[0] + 20, enA5CH[1] - 12]], E(pd), PB.ink, 2.6); }
  else enA5Desk(c, tc);
  if (tc >= K.reg) popIn(c, tc, K.reg, 1456, 748, cc => { cc.translate(-1456, -748); enA5Register(cc, tc); });
  if (tc >= K.fill) popIn(c, tc, K.fill, 1606, 748, cc => { cc.translate(-1606, -748); enA5Coder(cc, tc); }, { dur: 0.25 }); }

// ---------- the page for all four views ----------
// ---------- the page as Part 4 left it (p4 cl4cluePage at Part 4's end, every box settled) ----------
function enA5OldPage(c, tc) { enA5Base(c); enA5Box2(c, tc); enA5Box3(c, tc); enA5Box4(c, tc); }

// ================= Part 5: clue five =================
// box 5 (1000-1760 x 776-880) is low, at his shins from his mark: he steps forward and down-left (feet y 930 -> 1000, ENA5DY; x 840 -> XW) and bends a
// little (shoulders down 0.04H), a step clear of the boxes so his head, elbow and marker hand never cover their left ends (fix round 2, 1 Dec):
// from there he aims his marker at box 5's corner on "five." and the whole title writes itself on in his ink (his nib can't reach it from there).
const enA5T5 = '5. THE RED LINES', enA5TY5 = 848, enA5RATE5 = 21, enA5DY = 70, enA5XW = 660;   // XW: where he stands (left of the boxes: head 532-788)
// the doodle sits a little lower than first built (1 Dec): the $965B loop keeps clear of box 5's top line and of red line B
const enA5LA = [[1600, 852], [1708, 852]], enA5LB = [[1708, 830], [1600, 830]];                       // the two red lines (B is drawn back, right to left)
const enA5AR = [[1606, 868], [1626, 856], [1638, 862], [1654, 840], [1664, 846], [1676, 818], [1684, 824], [1694, 810]];   // the price arrow (a zigzag climb)
const enA5LO = [1518, 866, 28], enA5HI = [1586, 812, 26];                                          // $380B at the bottom (left of the tail), $965B at the top
const enA5TAP = [1654, 841];                                                              // where he points (from his mark, arm out): between the two red lines
const enA5V380 = '$380B', enA5V965 = '$965B', enA5RATEN = 14;
// where the arrow crosses each red line (x on the line) and how far along the arrow that is (0..1 of its length)
const enA5ArLen = (() => { const L = [0]; for (let i = 1; i < enA5AR.length; i++) L.push(L[i - 1] + Math.hypot(enA5AR[i][0] - enA5AR[i - 1][0], enA5AR[i][1] - enA5AR[i - 1][1])); return L; })();
const enA5Cross = y => { for (let i = 1; i < enA5AR.length; i++) { const [a, b] = [enA5AR[i - 1], enA5AR[i]]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1] && b[1] < a[1]) { const f = (a[1] - y) / (a[1] - b[1]);
  return { x: lerp(a[0], b[0], f), u: (enA5ArLen[i - 1] + f * (enA5ArLen[i] - enA5ArLen[i - 1])) / enA5ArLen[enA5ArLen.length - 1] }; } } return null; };
const enA5XA = enA5Cross(enA5LA[0][1]), enA5XB = enA5Cross(enA5LB[0][1]);
const enA5ArAt = u => { const s = clamp(u) * enA5ArLen[enA5ArLen.length - 1]; let i = 1; while (i < enA5AR.length - 1 && enA5ArLen[i] < s) i++; const f = (s - enA5ArLen[i - 1]) / ((enA5ArLen[i] - enA5ArLen[i - 1]) || 1);
  return [lerp(enA5AR[i - 1][0], enA5AR[i][0], f), lerp(enA5AR[i - 1][1], enA5AR[i][1], f)]; };
const enA5HEAD = (() => { const a = enA5AR[enA5AR.length - 2], b = enA5AR[enA5AR.length - 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], L = 16;
  const rot = (v, g) => [v[0] * Math.cos(g) - v[1] * Math.sin(g), v[0] * Math.sin(g) + v[1] * Math.cos(g)], l = rot(u, 0.55), r = rot(u, -0.55);
  return [[b[0] - l[0] * L, b[1] - l[1] * L], b, [b[0] - r[0] * L, b[1] - r[1] * L]]; })();
// a text's prefix widths at a size (measured once in the page; node: an estimate, nothing is drawn there)
const enA5MW = {};
function enA5MeasW(c, s, size) { const k = s + '|' + size; if (enA5MW[k]) return enA5MW[k]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${size}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * size * 0.5); if (real) { c.restore(); enA5MW[k] = P; } return P; }

// ---------- Part 5's clock (p5 enA5K, read from p5 in node 1 Dec: Kai v2.3) ----------
const enA5K = {"glance":  230.61999999999998, "st0":  230.79999999999998, "st1":  231.01999999999998, "w0":  231.04, "w1":  231.80190476190475, "b0":  231.82190476190476, "b1":  232.31, "a1":  232.48, "la1":  232.67999999999998, "lb0":  232.76, "lb1":  232.95999999999998, "pt":  233.1, "ptEnd":  234.81714285714287, "up0":  234.81714285714287, "up1":  235.2671428571429, "n1":  234.36, "n1e":  234.71714285714287, "ar0":  234.7971428571429, "ar1":  235.96513562635963, "brkA":  235.42293673639884, "brkB":  235.73, "hd0":  236.00513562635962, "hd1":  236.12513562635962, "m0":  235.98, "m1":  236.33714285714285, "toUs":  235.95, "toBox":  235.82999999999998, "itW":  236.92, "loop":  237.22, "dbl":  237.78, "glint":  238.63};
// ---------- the host: where he stands (x, feet y), his walk, his poses ----------
// he never walks along box 5 (preview fix 1 Dec): one step forward and down-left (clear of the boxes), one step back up onto his mark after the point
const enA5Spans = K => [[K.st0, K.st1], [K.up0, K.up1]];
function enA5Place(c, tc) { const K = enA5K, pu = E(clamp((tc - K.up0) / (K.up1 - K.up0)));
  const y = 930 + enA5DY * E(clamp((tc - K.st0) / (K.st1 - K.st0))) * (1 - E(clamp((tc - K.up0) / (K.up1 - K.up0))));   // stays stepped down (beside box 5) for the point, steps up after it
  let x;
  if (tc < K.st0) x = enA5CP.x; else if (tc < K.st1) x = lerp(enA5CP.x, enA5XW, E((tc - K.st0) / (K.st1 - K.st0))); else x = lerp(enA5XW, enA5CP.x, pu);
  return { x, y }; }
const enA5PEN5 = { chin: -2.5, ENA5FL: 0.5, hang: 1.0, crossed: -2.3, ENA5PT: 0.25 };
// an arm straight out (full reach) from the stepped-down spot, the marker in line with it, aimed at a page point: ENA5FL at box 5's top-left corner
// (the title writes itself on), ENA5PT at the climbing arrow between the red lines (the deadpan point). Fist and nib stay left of the boxes (x < 1000).
const enA5FLT = [1000, 790];
function enA5AimPose(name, full, tgt) { reachPose(name, full, 'r', tgt, 'fist', 'hang'); const h = handPos({ ...full, pose: name, pose2: null }, 'r');
  enA5PEN5[name] = Math.atan2(tgt[1] - h[1], tgt[0] - h[0]); }
function enA5HostState(c, tc) { const H = enA5CP.H, K = enA5K, P = enA5Place(c, tc), mv = enA5Spans(K).some(([a, b]) => tc > a && tc < b), ph = (P.x - enA5CP.x + (P.y - 930)) / (180 * H / 400) * Math.PI;
  // a little bend while his marker is on box 5 (shoulders down 0.04H), straight for the walk home
  const bend = E((tc - (K.st0 + 0.05)) / 0.2) * (1 - E((tc - K.up0) / 0.2));
  const sq = [K.glance, K.pt, K.brkB, K.toUs, K.itW].reduce((s, ts) => s * enA5Squash(tc, ts), 1), w = 0   /* Part 5's voice had ended by 239.944 (talkW 0 there) */, L = life(1, tc, w);
  const o = { x: P.x, y: P.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) + 0.04 * H * bend };
  const full = { ...o, rot: L.rot, syR: L.sy * sq };
  enA5AimPose('ENA5FL', full, enA5FLT); enA5AimPose('ENA5PT', full, enA5TAP);
  const k = act([[0, 'thinking', 'chin'], [K.w0 - 0.14, 'thinking', 'ENA5FL'], [K.b0, 'thinking', 'hang'], [K.pt - 0.1, 'deadpan', 'ENA5PT'],
    [K.ptEnd, 'deadpan', 'crossed'], [K.brkB + 0.02, 'smirk', 'crossed'], [K.itW, 'smirk', 'crossed']], tc);
  for (const t0 of [K.w0 - 0.14, K.pt - 0.1]) if (tc >= t0 && tc < t0 + 0.35) k.pb = snap(tc, t0, 0.2);   // the aim and the point snap out (a little overshoot)
  const look = tc < K.glance ? 0.15 : tc < K.pt - 0.05 ? 0.85 : tc < K.n1 ? 0.15 : tc < K.toUs ? 0.85 : tc < K.toBox ? 0.15 : tc < K.itW ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: enA5Turn(enA5PEN5[k.pose] ?? 0, enA5PEN5[k.pose2] ?? 0, k.pb) }; }

// ---------- box 5: title, two red lines, the price arrow through them, $380B -> $965B ----------
function enA5RedLine(c, P, p, tc, tBrk, xB, seed) { const D = densify(P, 14), q = clamp(p); if (q <= 0) return;
  if (tc < tBrk) { strokePart(c, D, q, PB.coral, 6); return; }
  // broken where the arrow went through: a gap opens (6 -> 9 px each side), two chips fly off and settle below the line
  const g = 6 + 3 * E(clamp((tc - tBrk) / 0.12)), y = P[0][1], lo = Math.min(P[0][0], P[1][0]), hi = Math.max(P[0][0], P[1][0]);
  strokePart(c, densify([[lo, y], [xB - g, y]], 10), 1, PB.coral, 6); strokePart(c, densify([[xB + g, y], [hi, y]], 10), 1, PB.coral, 6);
  const f = E(clamp((tc - tBrk) / 0.3)), R = rng(seed);
  for (const s of [-1, 1]) { const dx = s * (7 + 9 * f + R() * 2), dy = -10 * Math.sin(f * Math.PI) + 7 * f, x0 = xB + dx, y0 = y + dy;
    strokePart(c, [[x0 - 3, y0 - s * 1.5], [x0 + 3, y0 + s * 1.5]], 1, PB.coral, 4); } }
function enA5Box5(c, tc) { const K = enA5K;
  writeOn(c, tc, K.w0, enA5T5, enA5TX, enA5TY5, enA5TS, null, { rate: enA5RATE5, seed: 1755, align: 'left' });     // on twos, like his hand
  if (tc >= K.a1) enA5RedLine(c, enA5LA, (tc - K.a1) / (K.la1 - K.a1), tc, K.brkA, enA5XA.x, 1771);
  if (tc >= K.lb0) enA5RedLine(c, enA5LB, (tc - K.lb0) / (K.lb1 - K.lb0), tc, K.brkB, enA5XB.x, 1772);
  writeOn(c, tc, K.n1, enA5V380, enA5LO[0], enA5LO[1], enA5LO[2], null, { rate: enA5RATEN, seed: 1773, align: 'left' });
  if (tc >= K.ar0) { const p = Math.pow(clamp((tc - K.ar0) / (K.ar1 - K.ar0)), 1.6), D = []; for (let i = 0; i <= 60; i++) D.push(enA5ArAt(i / 60)); strokePart(c, D, p, PB.ink, 5); }
  if (tc >= K.hd0) strokePart(c, densify(enA5HEAD, 6), clamp((tc - K.hd0) / (K.hd1 - K.hd0)), PB.ink, 5);
  writeOn(c, tc, K.m0, enA5V965, enA5HI[0], enA5HI[1], enA5HI[2], null, { rate: enA5RATEN, seed: 1774, align: 'left' });
  if (tc >= K.loop) { const W5 = enA5MeasW(c, enA5V965, enA5HI[2])[enA5V965.length]; strokePart(c, circlePts(enA5HI[0] + W5 / 2, enA5HI[1] - 9, W5 / 2 + 11, 14, 1775), E(clamp((tc - K.loop) / 0.3)), PB.coral, 5); }
  if (tc >= K.glint && tc < K.glint + 0.45) { const W5 = enA5MeasW(c, enA5V965, enA5HI[2])[enA5V965.length], q = Math.sin(clamp((tc - K.glint) / 0.45) * Math.PI), gx = enA5HI[0] + W5 + 6, gy = enA5HI[1] - 22;
    c.save(); c.translate(gx, gy); c.scale(q, q); mshape(c, p => { p.moveTo(0, -9); p.lineTo(2.2, -2.2); p.lineTo(9, 0); p.lineTo(2.2, 2.2); p.lineTo(0, 9); p.lineTo(-2.2, 2.2); p.lineTo(-9, 0); p.lineTo(-2.2, -2.2); p.closePath(); }, PB.marigold, { seed: 1776, dx: 1, dy: 1, lw: 2 }); c.restore(); } }


const enP6 = { mv: MOVE.shake([2.05, 672, 505], { hits: [[enTkBeat, 8]] }), sh: ['ticker_ant', enTkV0T, enTkEnd], t: enTkEnd - 0.001 };
OPEN_OLD = c => drawShot(c, enP6.mv, enP6.sh, enP6.t, q => enTkPage(q, enP6.t));

// ================= the clue page as Part 5 left it (p6_answer.js's copy of p5_clue.js, an5 -> enA5) =================
const enTC5 = twos(239.944);                                     // Part 5's last frame: every mark on the page settled

// ================= Part 7 =================
// ---------- the clock (seconds, all from Kai's voice) ----------
const enWhich = T('end_question', 'Which of the five clues'), enFive = wd('five', enWhich)[1], enMost = wd('most', enWhich),
  enTell = T('end_question', 'Tell me'), enComm = wd('comments', enTell)[1],
  enKeep = T('end_signoff', 'Keep counting'), enSee = wd('See', enKeep)[1], enTime = wd('time', enKeep);
const enLoops = [0, 1, 2, 3, 4].map(i => enFive + i * 0.27), enLOOP_D = 0.24;   // five coral loops on twos, from "five"; the last done before "most?" ends
const enSwing0 = enTime[1];                                      // the cover starts to fall on "time."
const enBeat = enTime[2] + 0.35;                                 // BIG BEAT: the cover lands in the tail after "time." (~0.6 s after the word starts)

// ---------- the host on his clue page (Part 5's mark; Part 6's capped marker in his LEFT fist, enTkMarker) ----------
const CP = { x: 750, y: 940, H: 640 };   // the clue-page mark. Unprefixed on purpose: chk.js reads CP for views whose drawing calls *cluePage*
const enTITLE = [[enA5T1, enA5TY1], [enA5T2, enA5TY2], [enA5T3, enA5TY3], [enA5T4, enA5TY4], [enA5T5, enA5TY5]];
const enKEYS = [[0, 'thinking', 'ENCHIN'], ...enLoops.map((t0, i) => [t0 - 0.1, 'thinking', 'ENB' + i]), [enMost[2] + 0.05, 'thinking', 'hang'],
  [enTell - 0.1, 'grin', 'ENPRES'], [enKeep - 0.12, 'grin', 'wave']];
const enSNAP = [enLoops[0] - 0.1, enTell - 0.1];
const enPEN = { hang: Math.PI - 1.0, ENCHIN: 0.5 };              // the capped marker's angle in his left fist (Part 6's tkPEN)
function enHostState(t) { const tc = twos(t), o = { ...CP, f: 1 }, w = talkW(tc, VOICED), L = life(1, tc, w);
  POSE.ENCHIN = { l: [0.15, -0.045, 'fist'], r: POSE.hang.r };                                  // thinking: chin on the left fist (the capped marker)
  for (const n of ['ENB0', 'ENB1', 'ENB2', 'ENB3', 'ENB4', 'ENPRES']) POSE[n] = POSE.hang;          // timing keys only: the right arm is drawn by enRArm
  const k = act(enKEYS, tc); for (const t0 of [...enLoops.map(x => x - 0.1), enTell - 0.1]) if (tc >= t0 && tc < t0 + 0.35) k.pb = snap(tc, t0, 0.2);   // every point snaps into place (0.2 s), so each fingertip lands before the next
  const sq = enSNAP.concat([enKeep - 0.12]).reduce((s, ts) => s * (tc >= ts && tc < ts + 0.1 ? 0.96 : 1), 1);
  const look = tc < enTell - 0.15 ? 0.85 : 0.15;                                               // at the boxes, then at us
  const pen = enTkTurn(enPEN[k.pose] ?? enPEN.hang, enPEN[k.pose2] ?? enPEN.hang, k.pb ?? 1);
  return { o: { ...o, ...k, look }, full: { ...o, ...k, rot: L.rot, syR: L.sy * sq }, sq, w, pen }; }
// ---------- the host's RIGHT ARM, drawn here (the kit's ik puts the elbow 80 px out over box 3's border when the hand is near the shoulder; its 'open' hand is a ring) ----------
// each right-arm pose = [upper-arm angle, forearm angle, finger angle (deg, canvas: 0 right, 90 down), shape]; ENB0-4 point (fingertip 14-30 px left of the boxes' frame, x 1000), ENPRES = raised open palm, wave = palm up
const enRD = d => d * Math.PI / 180, enU = a => [Math.cos(a), Math.sin(a)];
const enRDEF = { ENPRES: [41, -73, -80, 'palm'] };
function enToW(F, l) { const X = (F.f || 1) * l[0], Y = l[1] * (F.syR || 1), a = F.rot || 0; return [F.x + X * Math.cos(a) - Y * Math.sin(a), F.y + X * Math.sin(a) + Y * Math.cos(a)]; }
function enToL(F, w) { const dx = w[0] - F.x, dy = w[1] - F.y, a = F.rot || 0; return [(dx * Math.cos(a) + dy * Math.sin(a)) / (F.f || 1), (-dx * Math.sin(a) + dy * Math.cos(a)) / (F.syR || 1)]; }
const enKSA = [1.2, 0.95, 0.9, 1.05, 1.25];
const enKS = name => { if (!/^ENB[\d.]+$/.test(name)) return 1; const i = +name.slice(3), i0 = Math.floor(i), i1 = Math.min(4, i0 + 1); return lerp(enKSA[i0], enKSA[i1], i - i0); };   // per-box arm length: the far boxes need a long reach, the near ones a shorter, bent arm     // the pointing arm is a little longer so it reaches the far boxes
function enRPose(name, Fu, tc) {       // -> { e, h, g, shape } in world coords for a pose
  const H = Fu.H, ua = 0.15 * H, fa = 0.14 * H, S = enToW(Fu, [0.112 * H, -0.596 * H]);
  if (/^ENB[\d.]+$/.test(name)) { const i = +name.slice(3), i0 = Math.floor(i), i1 = Math.min(4, i0 + 1), ty = lerp(enTITLE[i0][1] - (i0 === 4 ? 36 : 22), enTITLE[i1][1] - (i1 === 4 ? 36 : 22), i - i0), k = enKS(name), l1 = ua * k, l2 = fa * k, T = [985, ty], dx = T[0] - S[0], dy = T[1] - S[1], th = Math.atan2(dy, dx), tip = 2.4 * 0.037 * H;
    const hx = T[0] - Math.cos(th) * tip, hy = T[1] - Math.sin(th) * tip, D = Math.min(Math.hypot(hx - S[0], hy - S[1]), (l1 + l2) * 0.995), ag = Math.acos(clamp((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1)), ph = Math.atan2(hy - S[1], hx - S[0]) + ag;   // elbow below the line
    return { e: [S[0] + l1 * Math.cos(ph), S[1] + l1 * Math.sin(ph)], h: [hx, hy], g: th, shape: 'point' }; }
  if (enRDEF[name]) { const [a1, a2, g, shape] = enRDEF[name], e = [S[0] + ua * Math.cos(enRD(a1)), S[1] + ua * Math.sin(enRD(a1))]; return { e, h: [e[0] + fa * Math.cos(enRD(a2)), e[1] + fa * Math.sin(enRD(a2))], g: enRD(g), shape }; }
  let h, g = Math.PI / 2, shape = 'fist';
  if (name === 'wave') { h = [930 + 22 * Math.sin(tc * 11), 380]; g = enRD(-80); shape = 'palm'; } else h = handPos({ ...Fu, pose: name, pose2: null, pb: 1 }, 'r');
  const E1 = ik2(S[0], S[1], h[0], h[1], ua, fa, 1), E2 = ik2(S[0], S[1], h[0], h[1], ua, fa, -1), e = (E1[1] + 0.6 * E1[0] >= E2[1] + 0.6 * E2[0]) ? E1 : E2;
  return { e, h, g, shape }; }
function enRArm(F, S, tc) {          // replaces the kit's right arm + hand in the figure F (parts in the figure's own coordinates)
  const Fu = S.full, H = Fu.H, hr = 0.037 * H, p1 = Fu.pose || 'hang', p2 = Fu.pose2 || p1, b = Fu.pose2 ? (Fu.pb ?? 1) : 1;
  const bb = /^ENB\d$/.test(p1) && /^ENB\d$/.test(p2) && b < 1, nm = bb ? 'ENB' + lerp(+p1[3], +p2[3], b) : p1, A = enRPose(nm, Fu, tc), B = bb ? A : enRPose(p2, Fu, tc), S0 = enToW(Fu, [0.112 * H, -0.596 * H]), ks = bb ? enKS(nm) : lerp(enKS(p1), enKS(p2), b), ua = 0.15 * H * ks, fa = 0.14 * H * ks;
  let e = [lerp(A.e[0], B.e[0], b), lerp(A.e[1], B.e[1], b)], h = [lerp(A.h[0], B.h[0], b), lerp(A.h[1], B.h[1], b)], g = lerp(A.g, B.g, b); const shape = b > 0.5 ? B.shape : A.shape;
  let v = [e[0] - S0[0], e[1] - S0[1]], d = Math.hypot(v[0], v[1]) || 1; e = [S0[0] + v[0] / d * ua, S0[1] + v[1] / d * ua];
  v = [h[0] - e[0], h[1] - e[1]]; d = Math.hypot(v[0], v[1]) || 1; h = [e[0] + v[0] / d * fa, e[1] + v[1] / d * fa];
  const fu = enU(Math.atan2(v[1], v[0])), cw = [h[0] + fu[0] * hr * 0.5, h[1] + fu[1] * hr * 0.5], L = w => enToL(Fu, w), ga = g - (Fu.rot || 0);
  F.parts = F.parts.filter(p => p.g !== 'armr' && p.g !== 'handr'); const aw = 0.022 * H, sL = L(S0), eL = L(e), hL = L(h), cL = L(cw); let n = 0;
  const push = (mat, path, g2) => F.parts.push({ mat, path, g: g2 || ('handr' + (n++)) });
  push('suit', c => capsule(c, sL[0], sL[1], eL[0], eL[1], aw, aw * 0.92), 'armr'); push('suit', c => capsule(c, eL[0], eL[1], hL[0], hL[1], aw * 0.92, aw * 0.85), 'armr');
  const q = (d0, s0, u) => [cL[0] + Math.cos(u) * d0 - Math.sin(u) * s0, cL[1] + Math.sin(u) * d0 + Math.cos(u) * s0];
  if (shape === 'palm') { const R = hr * 1.3, thumb = q(R * 0.5, -R * 0.95, ga), fin = (an, len, off) => { const b0 = q(R * 0.9, off, ga), tg = ga + an; push('hand', c => capsule(c, b0[0], b0[1], b0[0] + Math.cos(tg) * len, b0[1] + Math.sin(tg) * len, R * 0.27, R * 0.24)); };
    push('hand', c => capsule(c, thumb[0], thumb[1], thumb[0] + Math.cos(ga - 1.1) * R * 0.7, thumb[1] + Math.sin(ga - 1.1) * R * 0.7, R * 0.33, R * 0.29));   // thumb (toward his body)
    fin(-0.38, R * 1.3, -R * 0.6); fin(-0.12, R * 1.7, -R * 0.2); fin(0.12, R * 1.6, R * 0.2); fin(0.36, R * 1.2, R * 0.6);
    const pc = q(R * 0.5, 0, ga); push('hand', c => { c.moveTo(pc[0] + R, pc[1]); c.ellipse(pc[0], pc[1], R * 1.0, R * 1.05, ga, 0, 7); }); }
  else { push('hand', c => { c.moveTo(cL[0] + hr * 1.1, cL[1]); c.ellipse(cL[0], cL[1], hr * 1.1, hr * 0.95, ga, 0, 7); });
    if (shape === 'point') { const a0 = q(hr * 0.6, 0, ga), a1 = q(hr * 1.9, 0, ga); push('hand', c => capsule(c, a0[0], a0[1], a1[0], a1[1], hr * 0.34, hr * 0.3)); } } }
function enDrawHost(c, t) { const tc = twos(t), S = enHostState(t), F = hostFig({ ...S.o, talk: mouthAt(t, VOICED) }, tc, 1, S.w); F.T.sy *= S.sq; enRArm(F, S, tc);
  shadowE(c, CP.x, CP.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); enTkMarker(c, S); }

// ---------- the page for both views ----------
function enCluePage(c, t) { const tc = twos(t);
  enA5OldPage(c, enTC5); enA5Box5(c, enTC5);                                                    // boxes 1-5 exactly as Part 5 left them
  mtext(c, 'MORE THAN DOUBLED', 1650, 916, 30, PB.coral, { seed: 1778 });                         // Part 5's last cue, settled on the page under box 5
  enTITLE.forEach(([s, y], i) => { if (tc < enLoops[i]) return; const w = enA5TxtW(c, s)[s.length];   // the five loops (stay drawn)
    strokePart(c, circlePts(enA5TX + w / 2, y - 18, w / 2 + 26, 34, 6801 + i), E(clamp((tc - enLoops[i]) / enLOOP_D)), PB.coral, 6); });
  enDrawHost(c, t); }
function enComments(c, t) { cue(c, t, enComm, 'COMMENTS', 540, 560, { size: 30, seed: 6811 });
  if (t >= enComm + 0.1) drawOn(c, twos(t), enComm + 0.1, [[540, 590], [538, 640], [540, 690]], { dur: 0.2, lw: 6, col: PB.coral });
  if (t >= enComm + 0.3) strokePart(c, [[518, 664], [540, 692], [562, 664]], E(clamp((t - enComm - 0.3) / 0.1)), PB.coral, 6); }

// ---------- the sketchbook's cover: swings down from the spiral (the top) and lands over the page ----------
const enCOVER = '#E3CFA4';
function enCoverFace(c) { c.fillStyle = enCOVER; c.fillRect(0, 0, W, H); grain(c, 9000, 'rgba(120,90,50,0.07)', 77, 1.4);
  strokePart(c, densify([[70, 70], [W - 70, 70], [W - 70, H - 70], [70, H - 70], [70, 70]], 14), 1, PB.ink, 5);
  mtext(c, 'KEEP COUNTING', W / 2, 560, 96, PB.ink, { seed: 6821 });
  strokePart(c, densify([[640, 600], [1280, 604]], 12), 1, PB.coral, 8);
  for (let i = 0; i < 4; i++) strokePart(c, [[900 + i * 30, 660], [904 + i * 30, 760]], 1, PB.ink, 7);   // a tally of five (counting)
  strokePart(c, [[880, 742], [1010, 676]], 1, PB.coral, 7); }
function enCover(c, t) { const u = clamp((t - enSwing0) / (enBeat - enSwing0)); if (u <= 0) return; const p = u * u, yb = H * Math.sin(p * Math.PI / 2), k = 140 * (1 - p);
  const sh = 1 - p, g = c.createLinearGradient(0, yb, 0, yb + 70 * sh + 12);                   // its shadow on the page under the falling edge
  g.addColorStop(0, `rgba(60,40,20,${0.3 * (1 - p * 0.6)})`); g.addColorStop(1, 'rgba(60,40,20,0)'); c.fillStyle = g; c.fillRect(0, yb, W, 70 * sh + 12);
  const L = layer(), q = L.getContext('2d'); enCoverFace(q);
  c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W + k, yb); c.lineTo(-k, yb); c.closePath(); c.clip();
  c.fillStyle = enCOVER; c.fillRect(-k, 0, W + 2 * k, yb); c.drawImage(L, -k, 0, W + 2 * k, yb);
  c.fillStyle = `rgba(60,40,20,${0.28 * sh})`; c.fillRect(-k, 0, W + 2 * k, yb); c.restore();   // darker while it is tilted
  spiral(c);                                                                                      // the binding stays on top
  for (const [x, y] of [[140, 1060], [960, 1075], [1780, 1060]]) enTkPuff(c, t, enBeat, x, y); }  // dust puffs as it lands

// ---------- the views ----------
const enPpl = () => [[CP.x, CP.y, CP.H, 'host']];
Object.assign(VIEWS, {
  host_ask: { mv: MOVE.hand([1.25, 1150, 520], { hand: 0.8 }), draw: (c, t) => { enCluePage(c, t); enComments(c, t); }, ppl: enPpl },   // full: the host whole beside the five boxes
  page_close_wide: { mv: MOVE.shake([1.0, 960, 540], { hits: [[enBeat, 6]] }), draw: (c, t) => { enCluePage(c, t); enCover(c, t); }, ppl: enPpl } });   // wide: the whole page, then the cover
Object.assign(ALIVE_QUIET, { page_close_wide: 'the film\'s end hold: the sketchbook has closed (the cover landed after "time."), the closed book holds still to the last frame' });

// ---------- sounds: one per visible action (no emotion sounds: he talks) ----------
const enFx = (f, at) => at - (SFX_LUFS[f] ?? -20);
EVENT_BLOCKS.push((add, ev, S) => {
  add(enLoops[0] - 0.1, 'quick-swoosh-accent', -32);                                    // his arm snaps out to box 1
  enLoops.forEach(t0 => add(t0, S.write, -18));                                         // a marker squeak per loop (five)
  add(enTell - 0.1, 'quick-swoosh-accent', -28);                                        // he points at the lens
  add(enComm, S.pop, -22);                                                              // COMMENTS pops
  add(enKeep - 0.12, 'short-wind-swoosh', enFx('short-wind-swoosh', -36));              // the wave starts (soft cloth whoosh)
  add(enSee - 0.05, 'short-wind-swoosh', enFx('short-wind-swoosh', -38));               // still waving
  add(enSwing0, 'whoosh-air', enFx('whoosh-air', -34)); add(enSwing0 + 0.08, 'paper-page-big', -28);   // the cover swings down
  add(enBeat, 'drum-impact-subtle', -14); add(enBeat, 'body-fall-sand', enFx('body-fall-sand', -26));  // BIG BEAT: the book thumps shut (dry)
  add(enBeat + 0.03, 'papers-moving', enFx('papers-moving', -36));                      // paper flutter
});

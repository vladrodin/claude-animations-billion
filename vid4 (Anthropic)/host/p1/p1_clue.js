// Part 1 block: CLUE (turn:clue_page .. clue_host): the host's clue page. Edit ONLY this file for these views.
// Rework 27 Nov (REWORK_BRIEF.md, owner notes 1/6/7): the host ACTS the clue out, cause -> effect, a sound on every stroke:
//   clue_page   "Clue" he looks to box 1, steps over, rises on his toes and WRITES "1. THE RULE" (the marker's nib rides the ink head,
//               he shuffles along as the line grows), then steps back to his mark and, on "the rule,", turns to us and folds his arms
//   rule_doodle (close on box 1, the host off frame) "takes": a $$$ price tag swings on from the end of RULE; "More data": the DATA
//               bar rises, "more chips": the CHIPS bar rises, a $ pops on each
//   clue_host   "more money": he points at the bars and loops the marker in the air, the coral circle draws round them; then index
//               finger up, a look to camera (the end frame of Part 1: x 840, H 640, marker in hand, finger up)
// Box 1 is at his head height and his arm is 0.285 H long, so he cannot write the line from his mark: he walks along it (his head
// hides the letters just behind the nib, as at a real board) and steps back to reveal it. No emotion sounds (he is talking).
const clCBOX = [0, 1, 2, 3, 4].map(i => [1000, 280 + i * 124, 760, 104]);
const clWAT = (w, from) => { const k = WORDS.find(x => x[1] >= from - 1e-6 && x[0].toLowerCase().replace(/[^a-z0-9]/g, '') === w); if (!k) throw new Error('no word ' + w); return k[1]; };
const clClue1 = T('a1_clue', 'Clue one'), clChips = T('a1_clue', 'more data, more chips'), clMoney = T('a1_clue', 'more money');
// he turns to us and folds his arms once he has stepped back: on "the rule," in the old line; the reworded line (27 Nov round 2) says
// "rule" while he is still writing, so the turn waits for the step back (writing ends at clue + 1.17, the step back takes 0.6 s)
const clRuleW = Math.max(clWAT('rule', clClue1), clClue1 + 1.21 + 0.6), clExp = clWAT('takes', clClue1), clMore2 = clWAT('more', clChips + 0.3);   // the $$$ tag swings on "Better AI TAKES" (owner 27 Nov: the old 'expensive' line read oddly; reworded) / "more chips"
const CP = { x: 840, y: 930, H: 640 };
// the host's clock (seconds): look to the box, step over, write, step back, arms folded on "the rule,", point + circle, finger up
const clCK = { look: clClue1, st0: clClue1 + 0.04, st1: clClue1 + 0.27, w0: clClue1 + 0.29, w1: clClue1 + 1.17, b0: clClue1 + 1.21, b1: clRuleW - 0.03,
  aim: clMoney - 0.03, circ: clMoney + 0.2, up: clMoney + 0.8, brow: clMoney + 1.3, bob: clMoney + 1.62 };   // bob (30 Nov, Kai): a second little hop on his toes, finger still up, so the last 1.9 s are not still; settled by +0.35
const clTXT = '1. THE RULE', clTX = 1060, clTY = 352, clTS = 54, clNIB_D = 195;              // the line in box 1; the host walks clNIB_D px left of the nib (his fist just clears his head)
const clXW0 = 870, clPEN_L = 0.075, clHR = 0.037;                                         // where he starts writing; pen length, hand radius (x H)
const clCIRC = [1612, 320, 112, 60];                                                  // the coral loop round the two bars
// prefix widths of the line in its font (measured once; node has no canvas: an estimate there, nothing is drawn in node)
let clTXT_W = null;
function clTxtW(c) { if (clTXT_W) return clTXT_W; const m = c && c.measureText ? (c.save(), c.font = `${clTS}px "Marker Felt"`, s => c.measureText(s).width) : s => s.length * clTS * 0.5;
  const P = [...Array(clTXT.length + 1)].map((_, i) => m(clTXT.slice(0, i))); if (c && c.measureText) c.restore(); if (c && c.measureText) clTXT_W = P; return P; }
// the nib on the page while he writes: it crosses each letter (the letter appears when it is finished, as writeOn shows it), up and down
function clNibAt(c, tc) { const P = clTxtW(c), n = clTXT.length, u = clamp((tc - clCK.w0) / (clCK.w1 - clCK.w0)) * n, i = Math.min(n - 1, Math.floor(u)), fr = u - Math.floor(u);
  if (u >= n) { const k = E((tc - clCK.w1) / 0.12); return [clTX + P[n] + 12 * k, clTY - 22 - 26 * k]; }   // done: the nib lifts off with a flick
  return [clTX + lerp(P[i], P[i + 1], fr), clTY - 19 - 16 * Math.cos(fr * Math.PI * 2)]; }
const clXW1 = c => clTX + clTxtW(c)[clTXT.length] - clNIB_D;
function clHostX(c, tc) { const a = clCK, x1 = clXW1(c);
  if (tc < a.st0) return CP.x; if (tc < a.st1) return lerp(CP.x, clXW0, E((tc - a.st0) / (a.st1 - a.st0))); if (tc < a.w0) return clXW0;
  if (tc < a.w1) return lerp(clXW0, x1, (tc - a.w0) / (a.w1 - a.w0)); if (tc < a.b0) return x1; return lerp(x1, CP.x, E((tc - a.b0) / (a.b1 - a.b0))); }
const clMoving = tc => (tc > clCK.st0 && tc < clCK.st1) || (tc > clCK.w0 && tc < clCK.w1) || (tc > clCK.b0 && tc < clCK.b1);
// the pen's angle per pose (it sits in the fist; blended with the arm), drawn on the page so its nib is exactly where the ink is
const clPEN_ANG = { chin: -2.5, WRITE1: -1.05, hang: 1.0, crossed: -2.3, AIMC: -0.85, pointup: -1.3 };
const clSquash = (tc, ts) => tc >= ts && tc < ts + 0.1 ? 0.96 : 1;                 // a 0.1 s squash sells a head snap
const clRotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
function clHostState(c, tc) { const H = CP.H, x = clHostX(c, tc), mv = clMoving(tc), ph = (x - CP.x) / (180 * H / 400) * Math.PI;
  const tip = E((tc - (clCK.st1 - 0.12)) / 0.15) * (1 - E((tc - clCK.b0) / 0.2));     // up on his toes while he writes
  const sq = clSquash(tc, clCK.look) * clSquash(tc, clRuleW) * clSquash(tc, clCK.up), w = talkW(tc, VOICED), L = life(1, tc, w);
  const bounce = [clCK.up, clCK.bob].reduce((s, b) => s + (tc >= b && tc < b + 0.35 ? -0.02 * H * Math.sin((tc - b) / 0.35 * Math.PI) : 0), 0);
  const o = { x, y: CP.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) - 0.045 * H * tip + bounce };
  const full = { ...o, rot: (o.rot || 0) + L.rot, syR: L.sy * sq };                       // what the rig will draw (hostFig adds life's sway and breath)
  // WRITE1: the fist placed so the pen's nib lands on the ink head
  const N = clNibAt(c, tc), pa = clPEN_ANG.WRITE1, pu = [Math.cos(pa), Math.sin(pa)], pl = clPEN_L * H * 1.17, cc = [N[0] - pu[0] * pl, N[1] - pu[1] * pl];
  const sh = clRotAbout(full, shoulderOf(full, 'r'), full.rot), dd = Math.hypot(cc[0] - sh[0], cc[1] - sh[1]) || 1;
  reachPose('WRITE1', full, 'r', [cc[0] - (cc[0] - sh[0]) / dd * clHR * H * 0.5, cc[1] - (cc[1] - sh[1]) / dd * clHR * H * 0.5], 'fist', 'hang');
  // AIMC: pointing at the bars; the hand loops once in the air while the circle draws (cause -> effect)
  aimPose('AIMC', full, 'r', [clCIRC[0], clCIRC[1]], 'point', 0.27); const lp = clamp((tc - clCK.circ) / 0.45);
  if (lp > 0 && lp < 1) { const a0 = -2.6, a = a0 + lp * Math.PI * 2, R = 0.035; POSE.AIMC.r = [POSE.AIMC.r[0] + R * (Math.cos(a) - Math.cos(a0)), POSE.AIMC.r[1] + R * (Math.sin(a) - Math.sin(a0)), 'point']; }
  const k = act([[0, 'thinking', 'chin'], [clCK.look - 0.1, 'thinking', 'WRITE1'], [clCK.w1 + 0.04, 'thinking', 'hang'], [clRuleW - 0.08, 'smirk', 'crossed'],
    [clCK.aim, 'smirk', 'AIMC'], [clCK.up, 'smirk', 'pointup'], [clCK.brow, 'raised', 'pointup'], [clCK.brow + 0.45, 'smirk', 'pointup']], tc);
  const look = tc < clCK.look ? 0.45 : tc < clRuleW ? 0.85 : tc < clCK.aim ? 0.15 : tc < clCK.up ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: lerp(clPEN_ANG[k.pose] ?? 0, clPEN_ANG[k.pose2] ?? 0, k.pb) }; }
// the marker in his fist (page coordinates, on top of the figure like the kit's penProp: ink body, coral collar, dark felt nib)
function clueMarker(c, S) { const H = CP.H, h = handPos(S.full, 'r'), sh = clRotAbout(S.full, shoulderOf(S.full, 'r'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * clHR * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * clHR * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], L = clPEN_L * H, P = s => [cx + u[0] * L * s, cy + u[1] * L * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.78, 1.0, PB.coral, 0.018 * H, 1742); seg(1.0, 1.17, PB.ink, 0.008 * H, 1743); return P(1.17); }
// a $$$ price tag hung from the end of RULE on "takes": pops on and swings to rest
function clPriceTag(c, t, t0, x, y) { const d = t - t0; if (d < 0) return; const q = pop(clamp(d / 0.3)), ang = 0.35 * Math.exp(-3.2 * d) * Math.sin(9 * d), hx = x + 26, hy = y + 16;
  mshape(c, p => { p.moveTo(x + 2, y); p.quadraticCurveTo(x + 18, y + 2 + 10 * q, hx, hy); }, null, { seed: 1730, lw: 2.4 });
  c.save(); c.translate(hx, hy); c.rotate(ang); c.scale(q, q);
  mshape(c, p => { p.moveTo(-20, 16); p.lineTo(-10, 2); p.lineTo(10, 2); p.lineTo(20, 16); p.lineTo(20, 62); p.lineTo(-20, 62); p.closePath(); }, '#FFF6D8', { seed: 1731, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, p => p.arc(0, 9, 3.5, 0, 7), null, { seed: 1732, lw: 2 }); mtext(c, '$$$', 0, 46, 20, PB.coral, { seed: 1733 }); c.restore(); }
function cluePage(c, t) { const tc = twos(t); paperB(c, 6); spiral(c); header(c, t, V0('clue_page') + 0.05, 'THE CLUES', { size: 56, x: 1030, y: 230, seed: 1701 });
  clCBOX.forEach(([x, y, w, h], i) => clueBox(c, x, y, w, h, i + 1, { num: true }));
  writeOn(c, tc, clCK.w0, clTXT, clTX, clTY, clTS, null, { rate: clTXT.length / (clCK.w1 - clCK.w0), seed: 1702, align: 'left' });   // on twos, like his hand
  clPriceTag(c, tc, clExp, clTX + clTxtW(c)[clTXT.length] + 2, clTY - 34);
  if (tc >= clChips) drawOn(c, tc, clChips, densify([[1510, 372], [1700, 372]], 10), { dur: 0.15, lw: 4 });
  for (const [x, col, s, t0, lab] of [[1530, PB.teal, 1710, clChips, 'DATA'], [1620, PB.coral, 1714, clMore2, 'CHIPS']]) { if (tc < t0) continue;
    const hh = 70 * E(since(tc, t0, 0.4)); mshape(c, q => q.rect(x, 370 - hh, 60, hh), col, { seed: s, dx: 2, dy: 1 });
    popIn(c, tc, t0 + 0.42, x + 30, 352, cc => mtext(cc, lab, 0, 0, 17, '#FFFFFF', { seed: s + 3 }));
    popIn(c, tc, t0 + 0.42, x + 30, 323, cc => mtext(cc, '$', 0, 0, 25, '#FFFFFF', { seed: s + 2 })); }   // inside the bar: above it would sit on the box's top line
  circleOn(c, tc, clCK.circ, ...clCIRC, { seed: 1720, dur: 0.45 });
  const S = clHostState(c, tc), F = hostFig({ ...S.o, talk: mouthAt(t, VOICED) }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, S.o.x, S.o.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); clueMarker(c, S); }
Object.assign(VIEWS, {
  clue_page: { mv: MOVE.push([1.25, 1100, 520]), draw: (c, t) => cluePage(c, t) },
  rule_doodle: { mv: MOVE.hand([2.25, 1430, 340], { hand: 1.2 }), draw: (c, t) => cluePage(c, t) },
  clue_host: { mv: MOVE.pan([1.35, 1085, 500], { d: 60 }), draw: (c, t) => cluePage(c, t) } });   // centre 1085 (was 1050): the circle's right edge stays in frame

EVENT_BLOCKS.push((add, ev, S) => {
  add(V0('clue_page') + 0.05, S.write, -14);                                          // THE CLUES writes on
  add(clCK.look + 0.01, 'quick-swoosh-accent', -24); add(clCK.st1, S.step, -26);         // he looks to box 1, steps over onto his toes
  add(clCK.w0, 'pen-writing', -11); add(clCK.w0 + 0.78, S.step, -28);                    // writes "1. THE RULE", shuffling along (the foot lands at 0.78)
  add(clCK.b0 + 0.12, S.step, -22); add(clCK.b1, S.step, -22); add(clRuleW, 'quick-swoosh-accent', -22);   // steps back to his mark (feet land), turns to us, folds his arms
  add(clExp, S.pop, -14); add(clExp + 0.05, 'paper-flick', -24); add(clExp + 0.08, 'coins-clink', -18);                       // the $$$ tag pops on and swings
  add(clChips, S.write, -14); add(clChips + 0.42, 'coin-ding', -14); add(clMore2, S.write, -14); add(clMore2 + 0.42, 'coin-ding', -14);   // DATA / CHIPS bars, $ + label
  add(clCK.aim + 0.05, 'quick-swoosh-accent', -22); add(clCK.circ, S.write, -12); add(clCK.up, 'sweep-small', -20); add(clCK.bob + 0.33, S.step, -28);   // points, the circle, finger up; the bob lands
});

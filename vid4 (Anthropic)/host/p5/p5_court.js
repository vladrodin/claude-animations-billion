// p5_court.js · Part 5 block H "Court" (script shot a5_court, script.txt 924-944): court_again, judge_lin, stamp_blocked, quote_lin,
// calendar_week, gov_lectern, stamp_unlawful. Aim: relief, even-handed. No host, no gag.
// The courtroom = Part 4's composed room (p4_ruling.js `ru`, copied here under `ct`): Judge Rita Lin (p5.js `lin`, silent, generic) on the
// bench where Alsup sat (the ruling sheaf in her left fist, the gavel in her right); Anthropic's lawyer `alw` (Parts 3-4's look) at the left
// table; the government's lawyer `gl1` at a lectern in the well, BACK TO US (no face), never talks; the right table gave way to his lectern.
// THE file (p5.js anthFile) lies on G's grey desk with a desk calendar beside it (MARCH 2026; the 26th circled on "ruling"; a week ticked off).
// Big beats (both in narration pauses): BLOCKED slams after "label." (CT_S1 ~177.94, anchor stamp-thud) and UNLAWFUL after "retaliation."
// (CT_S2 ~194.81, anchor stamp-thud), each driven by Lin's dark-robed arm. Every name starts with `ct`. Timing only from the voice.

// ---------- times (all from the voice) ----------
const ctA = V0('court_again'), ctB = V0('judge_lin'), ctC = V0('stamp_blocked'), ctD = V0('quote_lin'), ctE = V0('calendar_week'), ctF = V0('gov_lectern'), ctG = V0('stamp_unlawful');
const ctWSues = wd('sues', ctA - 0.2), ctWMarch = wd('March', ctA), ctWWins = wd('wins', ctA), ctWRound1 = wd('round', ctWWins[1]);
const ctWJudge = wd('Judge', ctB - 0.1), ctWRita = wd('Rita', ctWJudge[1]), ctWBlocks = wd('blocks', ctWRita[1]), ctWLabel = wd('label', ctWBlocks[1]);
const ctWRuling = wd('ruling', ctWLabel[2]), ctWIdea = wd('idea', ctWRuling[1]);
const ctWOrw = wd('Orwellian', ctD - 0.1), ctWOnly = wd('only', ctWOrw[1]), ctWRound2 = wd('round', ctWOnly[1]);
const ctWWeek = wd('week', ctE - 0.6);
const ctWArg = wd('argues', ctF), ctWCrit = wd('criticism', ctWArg[1]), ctWMakes = wd('makes', ctWCrit[1]), ctWUntr = wd('untrustworthy', ctWMakes[1]);
const ctWAug = wd('August', ctG - 0.1), ctWLin2 = wd('Lin', ctWAug[1]), ctWIll = wd('illegal', ctWLin2[1]), ctWRet = wd('retaliation', ctWIll[1]);
// court_again: she turns a page as the view opens; SUES; MARCH 26, 2026; she looks up; he squares his clippings; the gavel on "wins"; alw's nod
const CT_FLIP = ctA + 0.16, CT_SUES = ctWSues[1], CT_DATE = ctWMarch[1] + 0.02, CT_UP1 = ctWMarch[1] + 0.32, CT_SHUF = ctWSues[2] + 0.3;
const CT_K1 = ctWWins[1] + 0.06, CT_ALW1 = ctWWins[2] + 0.12;
// judge_lin: eyes up on "Judge"; RITA LIN; the gavel lifts on "blocks" and comes down at its end
const CT_UP2 = ctWJudge[1], CT_TAG = ctWRita[1] + 0.02, CT_LIFT2 = ctWBlocks[1] - 0.1, CT_K2 = ctWBlocks[2] - 0.08;
// stamp_blocked (G's stamp_risk framing): the stamp's shadow grows, BIG BEAT BLOCKED in the 0.6 s pause after "label.", it lifts away;
// her pen hand comes in, circles the 26th on "ruling", taps the SUPPLY CHAIN RISK print on "idea", slides out
const CT_S1 = ctWLabel[2] + 0.45, CT_DROP = 0.12, CT_SH1 = ctC + 0.1, CT_OFF1 = CT_S1 + 0.2, CT_GONE1 = CT_OFF1 + 0.25;
const CT_C26 = Math.max(ctWRuling[1], CT_GONE1), CT_PIN = CT_C26 - 0.3, CT_PTAP = ctWIdea[1], CT_POUT = ctWIdea[1] + 0.75;
// quote_lin: the card slides in from the left, ORWELLIAN on its word, NOTION, the pin, the source, alw's nod; her eyebrows on "only", two
// taps of the sheaf on "round", eyes back down
const CT_CARD = ctD + 0.02, CT_QL1 = ctWOrw[1] + 0.04, CT_QL2 = ctWOrw[2] - 0.15, CT_QPIN = CT_CARD + 0.3, CT_QSRC = ctWOrw[2] + 0.12;
const CT_ALW2 = ctWOrw[2] + 0.05, CT_UP3 = ctWOnly[1], CT_QUND = ctWOnly[1] - 0.25, CT_TAP = ctWRound2[1], CT_DOWN3 = ctWRound2[1] + 0.9;
// calendar_week: her pen hand comes in, seven days ticked off one by one (27th ... April 2nd), 1 WEEK on "week"
const CT_HIN = ctE + 0.02, CT_TK = [0, 1, 2, 3, 4, 5, 6].map(i => ctE + 0.2 + i * 0.235), CT_WEEK = ctWWeek[1];
// gov_lectern: his left hand opens out on "argues", taps the clippings on "criticism", the file on "makes", a big ? doodles over it,
// its dot; Lin's eyebrow + a quiet hmm in the pause after "untrustworthy."
const CT_ARG = ctWArg[1] + 0.05, CT_TAPC = ctWCrit[1] + 0.02, CT_TAPF = ctWMakes[1] + 0.05, CT_Q = ctWUntr[1] + 0.02, CT_QDOT = CT_Q + 0.6, CT_HMM = ctWUntr[2] + 0.06;
// stamp_unlawful: the calendar's March page flips up to AUGUST, AUGUST 2026; her stamp glides in and hovers on "Lin", rises on "illegal",
// BIG BEAT UNLAWFUL in the 1.0 s pause after "retaliation.", lifts away before the page slides on
const CT_FLIP2 = ctG + 0.05, CT_TAG2 = ctWAug[1] + 0.02, CT_HOV = ctWLin2[1], CT_UPL = ctWIll[1], CT_S2 = ctWRet[2] + 0.06, CT_OFF2 = CT_S2 + 0.26, CT_GONE2 = CT_OFF2 + 0.3;

// ---------- the courtroom (p4_ruling.js's room, copied) ----------
const CT_BENCH = { x0: 560, x1: 1080, top: 500, bot: 780 };
const CT_JG = [820, 700, 380];                                                     // Lin behind the raised bench (chest up shows)
const CT_ALW = [300, 915, 440], CT_GL = [1215, 930, 440];                          // Anthropic's lawyer behind her table; the government's at his lectern
const CT_TBL = [330, 960, 340, 170];                                               // alw's table [x, bottom, w, h]
const CT_GAV = [960, 500];
function ctBack(c, t) { paperB(c, 7400); spiral(c); const { x0, x1, top, hz, fl } = ROOM;
  mshape(c, q => q.rect(x0, top, x1 - x0, hz - top), '#F2DDB8', { seed: 7401, dx: 9 });
  mshape(c, q => { q.moveTo(x0, hz); q.lineTo(x1, hz); q.lineTo(x1 + 60, fl); q.lineTo(x0 - 60, fl); q.closePath(); }, PT.blush, { seed: 7402 });
  c.save(); c.beginPath(); c.moveTo(x0, hz); c.lineTo(x1, hz); c.lineTo(x1 + 60, fl); c.lineTo(x0 - 60, fl); c.closePath(); c.clip();
  hair(c, q => { for (let i = -9; i <= 9; i++) { q.moveTo(960 + i * 100, hz); q.lineTo(960 + i * 128, fl); } }, 7403); c.restore();
  mshape(c, q => q.rect(x0, 520, x1 - x0, hz - 520), PT.woodDk, { seed: 7404, dx: 6 });
  hair(c, q => { for (let x = x0 + 30; x < x1 - 100; x += 140) q.rect(x, 548, 104, hz - 576); }, 7405, { ink: '#8A5A2E', lw: 2.6 });
  mshape(c, q => { q.moveTo(x0, 520); q.lineTo(x1, 520); }, null, { seed: 7406, lw: 4 });
  PROPS.seal(c, 820, 238, 70, { seed: 7407 });
  PROPS.flag(c, 470, 700, 400, { t, col: PB.teal, seed: 7408 }); PROPS.flag(c, 1170, 700, 400, { t, col: PB.coral, seed: 7409, f: -1 });
  PROPS.door(c, 1680, 330, 150, 410, { col: PT.woodDk, glass: false, seed: 7410 }); }
function ctMid(c) { PROPS.judgeBench(c, CT_BENCH.x0, CT_BENCH.x1, CT_BENCH.top, CT_BENCH.bot, { seed: 7420 });
  mshape(c, q => q.ellipse(CT_GAV[0], CT_GAV[1] - 12, 34, 10, 0, 0, 7), PT.woodDk, { seed: 7421, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => q.rect(CT_GAV[0] - 34, CT_GAV[1] - 12, 68, 12), PT.woodDk, { seed: 7422, dx: 2, dy: 1, lw: 2.4 }); }
function ctTable(c) { const [x, y, w, h] = CT_TBL; PROPS.desk(c, x, y, { w, h, col: PT.woodLt, seed: 7430 }); PROPS.papers(c, x - 90, y - h, { n: 2, seed: 7440 }); }
// the government's lectern: a post and a slanted reading top facing him (so we see its face over his shoulder); on it a stack of
// newspaper clippings banded CRITICISM and THE file (BLOCKED since March)
const CT_LEC = { x: 1450, foot: 905, far: 562, near: 668, fw: 124, nw: 140 };
const CT_CLIP = [1350, 614], CT_FILE = [1466, 610, 0.24];
function ctLectern(c, t) { const L = CT_LEC;
  mshape(c, q => q.rect(L.x - 26, L.near - 4, 52, L.foot - L.near), PT.wood, { seed: 7600, dx: 2, dy: 1 });
  mshape(c, q => q.ellipse(L.x, L.foot, 92, 16, 0, 0, 7), PT.woodDk, { seed: 7601, dx: 2, dy: 1 });
  mshape(c, q => { q.moveTo(L.x - L.fw, L.far); q.lineTo(L.x + L.fw, L.far); q.lineTo(L.x + L.nw, L.near); q.lineTo(L.x - L.nw, L.near); q.closePath(); }, PT.wood, { seed: 7602, dx: 2, dy: 1 });
  mshape(c, q => q.rect(L.x - L.nw - 4, L.near, 2 * L.nw + 8, 14), PT.woodDk, { seed: 7603, dx: 2, dy: 1, lw: 2.4 });   // the lip
  // the clippings: three newsprint scraps, grey scribble lines (no mastheads), a paper band marked CRITICISM
  const [cx, cy] = CT_CLIP; [[-8, 6, -0.08], [6, 2, 0.06], [0, -2, -0.02]].forEach(([dx, dy, r], i) => at(c, cx + dx, cy + dy, 1, q => { q.rotate(r);
    mshape(q, p => p.rect(-56, -38, 112, 76), '#ECE5D6', { seed: 7610 + i, dx: 2, dy: 1, lw: 2.2 });
    if (i === 2) hair(q, p => { for (let k = 0; k < 4; k++) { p.moveTo(-46, -26 + k * 16); p.lineTo(44 - (k % 2) * 18, -26 + k * 16); } }, 7614, { ink: '#9A948A', lw: 2 }); }));
  mshape(c, q => q.rect(cx - 60, cy - 12, 120, 26), '#FFFFFF', { seed: 7616, dx: 2, dy: 1, lw: 2.2 });
  mtext(c, 'CRITICISM', cx, cy + 8, 19, PB.coral, { seed: 7617, passes: 1 });
  anthFile(c, t, CT_FILE[0], CT_FILE[1], CT_FILE[2], { risk: -100, blocked: -100 }); }

// ---------- people ----------
const ctArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function ctPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const sd = SEED[k], L = life(sd, tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => ctArmP(q, S)), armStart: 0, feats: [] }, pal, sd); return; }
  if (p.shadow !== false) shadowE(c, p.x, p.y + 4, 70, 10, 0.1);
  drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !ctArmP(q, S)) } : F, pal, sd); }
// a person seen from behind (the rig only draws fronts): no face, no tie, the hair covering the whole head down to the nape
function ctBackFig(c, k, o, tc) { if (!castOn(k)) return; const sd = SEED[k], L = life(sd, tc, 0), [F, pal] = person(k, { ...o, tie: false, glasses: false });
  F.T.sy = L.sy * (o.syR || 1); F.T.rot = (o.rot || 0) + L.rot; F.feats = [];
  shadowE(c, o.x, o.y + 4, 70, 10, 0.1); drawFig(c, F, pal, sd);
  c.save(); setT(c, F.T); mshape(c, q => q.ellipse(0, F.cy - F.r * 0.06, F.r * 1.02, F.r * 1.0, 0, 0, 7), CAST[k].hair, { seed: sd + 40, dx: 1, dy: 1, lw: F.olw }); c.restore(); }

// Lin: the ruling (a sheaf) in her left fist, the gavel in her right, its head resting on the block (p4's Alsup staging)
const CT_SH = [742, 524], CT_GREST = [926, 496], CT_GHIGH = [910, 404];
function ctStrike(tc, tLift, tHit) { if (tc < tLift || tc > tHit + 0.4) return null; if (tc < tHit - 0.1) return { u: E((tc - tLift) / Math.max(0.12, tHit - 0.1 - tLift)), hit: 0 };
  if (tc < tHit) return { u: 1 - (tc - (tHit - 0.1)) / 0.1, hit: 0 }; return { u: 0, hit: Math.exp(-14 * (tc - tHit)) }; }
const ctGavelU = tc => ctStrike(tc, CT_K1 - 0.24, CT_K1) || ctStrike(tc, CT_LIFT2, CT_K2) || { u: 0, hit: 0 };
function ctLinO(tc) { const [x, y, H] = CT_JG, o = { x, y, H, f: 1, look: 0.3, expr: 'deadpan', shadow: false, pose: 'hang', pose2: 'hang', pb: 1 };
  const up = (a, d) => tc >= a && tc < a + d;
  for (const [a, d] of [[CT_UP1, 1.3], [CT_UP2, 1.2], [CT_UP3, 1.15]]) if (up(a, d)) { o.look = 0.5; o.expr = 'raised'; const e = tc - a; o.hop = -0.01 * H * snap(e, 0.04) * (1 - E((e - (d - 0.3)) / 0.25)); }
  if (tc >= CT_K1 && tc < ctB) o.look = 0.45;
  if (tc >= ctF && tc < ctG) { o.look = 0.62; if (up(CT_HMM, 1.1)) { o.expr = 'raised'; o.hop = -0.012 * H * snap(tc - CT_HMM, 0.05) * (1 - E((tc - CT_HMM - 0.8) / 0.3)); } }
  const g = ctGavelU(tc); let rh = [lerp(CT_GREST[0], CT_GHIGH[0], g.u), lerp(CT_GREST[1], CT_GHIGH[1], g.u) + 3 * g.hit];
  const pf = tc - CT_FLIP; if (pf > -0.06 && pf < 0.62) { const go = E((pf + 0.06) / 0.14), back = E((pf - 0.42) / 0.2), tgt = [CT_SH[0] + 30 - 70 * E(clamp((pf - 0.1) / 0.3)), CT_SH[1] - 52];
    rh = [lerp(lerp(CT_GREST[0], tgt[0], go), CT_GREST[0], back), lerp(lerp(CT_GREST[1], tgt[1], go), CT_GREST[1], back)]; }
  let lh = [...CT_SH]; for (const tt of [CT_TAP, CT_TAP + 0.16]) { const d = tc - tt; if (d >= 0 && d < 0.14) lh[1] -= 14 * Math.sin(Math.PI * d / 0.14); }
  if (tc >= CT_TAP && tc < CT_TAP + 0.4) o.hop = (o.hop || 0) + 0.008 * H * Math.sin(Math.PI * (tc - CT_TAP) / 0.4);
  for (const k of [CT_K1, CT_K2]) if (tc >= k && tc < k + 0.3) o.hop = (o.hop || 0) + 0.01 * H * Math.exp(-10 * (tc - k));
  reachPose('ctLnL', o, 'l', lh, 'fist'); reachPose('ctLn', o, 'r', rh, 'fist', 'ctLnL'); return { ...o, pose: 'ctLn', pose2: 'ctLn', pb: 1, g }; }
function ctSheaf(c, tc, hx, hy) { const w = 62, h = 52; c.save(); c.translate(hx - 22, hy + 4); c.rotate(-0.06);
  mshape(c, q => q.rect(-w / 2, -h, w, h), '#FFFFFF', { seed: 7450, dx: 2, dy: 1, lw: 2.4 });
  hair(c, q => { for (let i = 0; i < 3; i++) { q.moveTo(-w / 2 + 9, -h + 14 + i * 12); q.lineTo(w / 2 - 9 - (i % 2) * 12, -h + 16 + i * 13); } }, 7451, { lw: 1.8 });
  const pf = clamp((tc - CT_FLIP - 0.1) / 0.3); if (pf > 0 && pf < 1) { const sx = Math.cos(Math.PI * pf);
    c.save(); c.translate(-w / 2, 0); c.scale(sx, 1); mshape(c, q => q.rect(0, -h + 2, w, h - 2), pf < 0.5 ? '#FFFFFF' : '#F1E8D6', { seed: 7452, dx: 1, dy: 1, lw: 2.2 }); c.restore(); }
  c.restore(); }
function ctMallet(c, hx, hy, u) { const a = lerp(0.05, -0.95, u); c.save(); c.translate(hx, hy); c.rotate(a);
  mshape(c, q => q.rect(-6, -5, 56, 10), PT.wood, { seed: 7455, dx: 1, dy: 1, lw: 2.2 }); mshape(c, q => rrect(q, 44, -17, 26, 34, 5), PT.woodDk, { seed: 7456, dx: 1, dy: 1, lw: 2.4 }); c.restore(); }
const ctTc = t => { const tc = twos(t); for (const k of [CT_K1, CT_K2]) if (t >= k && tc < k) return k; return tc; };   // the gavel's hit lands on its frame
function ctLinFar(c, t) { const tc = ctTc(t); ctPaint(c, 'lin', ctLinO(tc), tc, 'all', ['l', 'r']); }
function ctLinNear(c, t) { if (!castOn('lin')) return; const tc = ctTc(t), o = ctLinO(tc), [lx, ly] = handOf('lin', o, 'l'), [rx, ry] = handOf('lin', o, 'r');
  const flip = tc - CT_FLIP > -0.06 && tc - CT_FLIP < 0.62; ctSheaf(c, tc, lx, ly); if (flip) ctMallet(c, CT_GREST[0], CT_GREST[1], 0); else ctMallet(c, rx, ry, o.g.u); ctPaint(c, 'lin', o, tc, 'arms', ['l', 'r']); }

// alw (Anthropic's lawyer): watches the bench; a proud nod on "wins round one", a smile and a nod after "Orwellian", plain again on "only"
const CT_R = { alw: [['nod', CT_ALW1, { expr: 'proud', vox: false }], ['nod', CT_ALW2, { expr: 'grin', vox: false }]] };
function ctAlwO(tc) { const [x, y, H] = CT_ALW; return { x, y, H, f: 1, look: 0.42, expr: tc >= CT_ALW1 && tc < CT_UP3 ? 'proud' : 'deadpan' }; }
// gl1 (back to us): right hand on the lectern's face; squares the clippings in court_again; in gov_lectern his left hand opens out on
// "argues", his right taps the clippings, then THE file, and rests on it under the ?
function ctPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.22] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
const CT_GREST_H = [1318, 652], CT_GCLIP = [1338, 608], CT_GFILE = [1418, 600];
const ctGlR = tc => { const p = ctPath(tc, [[0, CT_GREST_H], [CT_SHUF - 0.2, CT_GCLIP, 0.2], [CT_SHUF + 0.35, CT_GREST_H],
    [CT_TAPC - 0.22, CT_GCLIP, 0.2], [CT_TAPF - 0.22, CT_GFILE, 0.2], [CT_Q + 1.1, CT_GREST_H, 0.3]]);
  let dy = 0; for (const tt of [CT_SHUF, CT_SHUF + 0.16, CT_TAPC, CT_TAPC + 0.18, CT_TAPF, CT_TAPF + 0.18]) { const d = tc - tt; if (d >= 0 && d < 0.12) dy += 9 * Math.sin(Math.PI * d / 0.12); }
  return [p[0], p[1] + dy]; };
function ctGlO(tc) { const [x, y, H] = CT_GL, o = { x, y, H, f: 1, look: 0, expr: 'deadpan', pose: 'hang', pose2: 'hang', pb: 1 };
  const a = clamp((tc - CT_ARG) / 0.18) * (1 - clamp((tc - CT_ARG - 0.85) / 0.25)), lh = [lerp(x - 70, x - 128, a), lerp(y - 230, y - 330, a)];
  const lean = clamp((tc - (CT_TAPF - 0.22)) / 0.2) * (1 - clamp((tc - CT_Q - 1.1) / 0.3)); o.rot = 0.14 * lean;
  reachPose('ctGlL', o, 'l', lh, 'open'); reachPose('ctGl', o, 'r', ctGlR(tc), 'open', 'ctGlL'); return { ...o, pose: 'ctGl', pose2: 'ctGl', pb: 1 }; }
function ctPeople(c, t) { const tc = twos(t); ctLinNear(c, t); whoR(c, 'alw', ctAlwO(tc), t, CT_R.alw); ctLectern(c, t); ctBackFig(c, 'gl1', ctGlO(tc), tc); }
function ctRoom(c, t) { ctBack(c, t); ctLinFar(c, t); ctMid(c); ctPeople(c, t); ctTable(c); }
const CT_PPL = t => [P2(...CT_JG, 'lin'), P2(...CT_ALW, 'alw'), P2(...CT_GL, 'gl1')];

// ---------- the desk inserts: THE file on G's grey desk + the desk calendar ----------
const CT_DESK = '#BCC1CA', CT_FX = 960, CT_FY = 600;                                // THE file exactly as G's stamp_risk left it
const CT_ROBE = { top: CAST.lin.top, skin: CAST.lin.skin };                        // Lin's dark robe sleeve
// an arm seen from above (G's tpArm, copied): the hand at (hx, hy), the sleeve running off toward angle ang; shape flat|grip
function ctArm(c, hx, hy, ang, shape, seed, side = 1, P = CT_ROBE) { const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1500, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 }); }
// the rubber desk stamp (G's tpStampTool, copied; rub = the rubber's ink colour), (x, y) = the bottom centre of its rubber face
function ctStampTool(c, x, y, s, rot, ang, rub, sd) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => q.rect(-246, -20, 492, 20), rub, { seed: sd, dx: 2, dy: 1 });
  mshape(c, q => rrect(q, -240, -92, 480, 74, 10), PT.woodDk, { seed: sd + 1, dx: 3, dy: 2 });
  hair(c, q => { for (let i = 0; i < 3; i++) { q.moveTo(-220, -76 + i * 18); q.bezierCurveTo(-80, -82 + i * 18, 80, -70 + i * 18, 220, -76 + i * 18); } }, sd + 2, { lw: 2 });
  mshape(c, q => q.rect(-26, -152, 52, 62), PT.wood, { seed: sd + 3, dx: 2, dy: 1 });
  mshape(c, q => q.ellipse(0, -176, 72, 40, 0, 0, 7), PT.woodDk, { seed: sd + 4, dx: 2, dy: 1 });
  ctArm(c, 0, -178, ang - rot, 'grip', sd + 10, 1); c.restore(); }
// a pen in her hand, nib at (nx, ny): the shaft runs up-right under her fingers, the sleeve off to the lower right
function ctPenHand(c, nx, ny, sd) { const a = 0.35;
  mshape(c, q => capsule(q, nx + 3, ny - 2, nx + 150, ny - 44, 6, 7), PT.slate, { seed: sd, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(nx - 2, ny + 2); q.lineTo(nx + 12, ny - 8); q.lineTo(nx + 10, ny + 4); q.closePath(); }, PB.ink, { seed: sd + 1, dx: 0, dy: 0, lw: 1.6 });
  ctArm(c, nx + Math.cos(a) * 64, ny + Math.sin(a) * 64 - 18, a, 'grip', sd + 10, 1); }
// the stamp's shadow on the desk (G's tpShadow, parameterised): cx, cy the print's centre, u 0 (far, soft) .. 1 (pressing)
function ctShadowAt(c, cx, cy, u, w0 = 640, h0 = 220) { c.save(); c.filter = `blur(${Math.round(lerp(28, 8, u))}px)`; c.globalAlpha = lerp(0.06, 0.4, u); c.fillStyle = '#1E1E26';
  const w = lerp(w0, w0 * 0.62, u), h = lerp(h0, h0 * 0.48, u); c.translate(cx + lerp(60, 6, u), cy + lerp(-40, 0, u)); c.rotate(0.05); c.beginPath(); rrect(c, -w / 2, -h / 2, w, h, 24); c.fill(); c.restore(); }

// the desk calendar (a pad with a slate binding) beside THE file; one month page; next month's first days greyed
const CT_PAD = { x0: 1270, x1: 1540, top: 440, bind: 16, head: 46, row: 44 };
const CT_MAR = { name: 'MARCH 2026', off: 0, days: 31, next: 2, col: PB.teal, sd: 7700 }, CT_AUG = { name: 'AUGUST 2026', off: 6, days: 31, next: 0, col: PB.coral, sd: 7760 };
const CT_PAD_BOT = CT_PAD.top + CT_PAD.bind + CT_PAD.head + 6 + 6 * CT_PAD.row + 6;
const ctCell = (M, i) => { const K = CT_PAD, cw = (K.x1 - K.x0) / 7; return [K.x0 + (i % 7) * cw + cw / 2, K.top + K.bind + K.head + 6 + Math.floor(i / 7) * K.row + K.row / 2]; };   // the cell's centre (i = 0-based slot)
const ctDay = (M, day) => ctCell(M, day - 1 + M.off);
function ctPage(c, M) { const K = CT_PAD, cw = (K.x1 - K.x0) / 7, y0 = K.top + K.bind, g0 = y0 + K.head + 6, sd = M.sd;
  mshape(c, q => q.rect(K.x0, y0, K.x1 - K.x0, CT_PAD_BOT - y0), '#FFFFFF', { seed: sd, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.rect(K.x0, y0, K.x1 - K.x0, K.head), M.col, { seed: sd + 1, dx: 2, dy: 1, lw: 2.4 });
  mtext(c, M.name, (K.x0 + K.x1) / 2, y0 + K.head * 0.72, 25, '#FFFFFF', { seed: sd + 2, passes: 1 });
  hair(c, q => { for (let r = 1; r < 6; r++) { q.moveTo(K.x0 + 4, g0 + r * K.row); q.lineTo(K.x1 - 4, g0 + r * K.row); } for (let k = 1; k < 7; k++) { q.moveTo(K.x0 + k * cw, g0 + 2); q.lineTo(K.x0 + k * cw, g0 + 6 * K.row); } }, sd + 3, { lw: 1.4 });
  for (let d = 1; d <= M.days; d++) { const [x, y] = ctDay(M, d); mtext(c, String(d), x, y + 6, 17, null, { seed: sd + 4 + d, passes: 1 }); }
  for (let k = 1; k <= M.next; k++) { const [x, y] = ctCell(M, M.days + M.off + k - 1); mtext(c, String(k), x, y + 6, 17, '#A49E95', { seed: sd + 40 + k, passes: 1 }); } }
// March's marks: the 26th circled (on "ruling"), then the week ticked off (27th-31st, April 1st-2nd)
const CT_WK = [27, 28, 29, 30, 31, 32, 33].map(d => ctCell(CT_MAR, d - 1));
function ctMarMarks(c, t) { const [x, y] = ctDay(CT_MAR, 26); circleOn(c, t, CT_C26, x, y - 1, 17, 17, { lw: 4, seed: 7790 });
  CT_WK.forEach(([wx, wy], i) => tick(c, t, CT_TK[i], wx + 2, wy, 24, { lw: 4.4 })); }
function ctPad(c, t, flipU = null) { const K = CT_PAD;
  c.save(); c.globalAlpha = 0.16; c.fillStyle = '#1E1E26'; c.fillRect(K.x0 + 10, K.top + 12, K.x1 - K.x0, CT_PAD_BOT - K.top); c.restore();
  if (flipU == null) { ctPage(c, CT_MAR); ctMarMarks(c, t); }
  else { ctPage(c, CT_AUG); if (flipU < 1) { const y0 = K.top + K.bind; c.save(); c.translate(0, y0); c.scale(1, 1 - flipU); c.translate(0, -y0); ctPage(c, CT_MAR); ctMarMarks(c, t); c.restore(); } }
  mshape(c, q => q.rect(K.x0 - 6, K.top, K.x1 - K.x0 + 12, K.bind + 4), PT.slate, { seed: 7795, dx: 2, dy: 1, lw: 2.6 });
  hair(c, q => { for (let k = 0; k < 9; k++) { const x = K.x0 + 18 + k * (K.x1 - K.x0 - 36) / 8; q.moveTo(x, K.top + 4); q.lineTo(x, K.top + K.bind + 8); } }, 7796, { lw: 2.6 }); }
// the pen's nib over the March page: comes in on CT_PIN, loops the 26th, taps SUPPLY CHAIN RISK on "idea", slides out
const CT_PEN_OUT = [1700, 980];
function ctNib26(t) { const [x, y] = ctDay(CT_MAR, 26), P = circlePts(x, y - 1, 17, 17, 7790), dc = t - CT_C26;
  if (t < CT_C26) return ctPath(t, [[0, CT_PEN_OUT], [CT_PIN, P[0], 0.28]]);
  if (dc < 0.38) return P[Math.min(80, Math.floor(E(dc / 0.38) * 80))];
  let p = ctPath(t, [[0, P[80]], [CT_PTAP - 0.22, [CT_FX - 120, CT_FY + 14], 0.22], [CT_POUT, CT_PEN_OUT, 0.35]]);
  const d = t - CT_PTAP; if (d >= 0 && d < 0.14) p = [p[0], p[1] - 10 * Math.sin(Math.PI * d / 0.14)];
  return p; }
// the nib while it ticks the week: from off right to each cell, along each tick's stroke, resting by the last
function ctNibWeek(t) { const s = 24, keys = [[0, CT_PEN_OUT], [CT_HIN, [CT_WK[0][0] - 12, CT_WK[0][1]], Math.max(0.08, CT_TK[0] - CT_HIN - 0.02)]];
  for (let i = 0; i < 7; i++) { const [x, y] = CT_WK[i], d = t - CT_TK[i];
    if (d >= 0 && d < 0.16) { const P = [[x + 2 - 0.5 * s, y - 0.05 * s], [x + 2 - 0.12 * s, y + 0.38 * s], [x + 2 + 0.55 * s, y - 0.6 * s]], u = E(d / 0.16) * 1.76, a = Math.min(1, u / 0.57), b = clamp((u - 0.57) / 1.19);
      return u < 0.57 ? [lerp(P[0][0], P[1][0], a), lerp(P[0][1], P[1][1], a)] : [lerp(P[1][0], P[2][0], b), lerp(P[1][1], P[2][1], b)]; }
    if (i < 6 && t >= CT_TK[i] + 0.16 && t < CT_TK[i + 1]) { const [x2, y2] = CT_WK[i + 1], e = E(clamp((t - CT_TK[i] - 0.16) / (CT_TK[i + 1] - CT_TK[i] - 0.16)));
      return [lerp(x + 2 + 0.55 * s, x2 + 2 - 0.5 * s, e), lerp(y - 0.6 * s, y2 - 0.05 * s, e) - 10 * Math.sin(Math.PI * e)]; } }
  if (t >= CT_TK[6] + 0.16) { const [x, y] = CT_WK[6]; return [x + 2 + 0.55 * s + 18 * E(clamp((t - CT_TK[6] - 0.16) / 0.3)), y - 0.6 * s + 22 * E(clamp((t - CT_TK[6] - 0.16) / 0.3))]; }
  return ctPath(t, keys); }

// stamp_blocked: THE file (SUPPLY CHAIN RISK) on the grey desk, the calendar beside it; her stamp drops in from above, BLOCKED, lifts away
const CT_BLK = [CT_FX + 20, CT_FY - 2], CT_UNL = [CT_FX + 10, CT_FY + 120];        // anthFile's BLOCKED / UNLAWFUL print centres (s 1)
function ctStampY1(t) { const by = CT_BLK[1] + 46, d = t - (CT_S1 - CT_DROP);
  return d < CT_DROP ? lerp(by - 520, by, Math.pow(d / CT_DROP, 2)) : t < CT_OFF1 ? by + 3 * Math.exp(-14 * (t - CT_S1)) : lerp(by, by - 900, E(clamp((t - CT_OFF1) / (CT_GONE1 - CT_OFF1)))); }
function ctBlockedView(c, t) { const tc = twos(t); deskTop(c, CT_DESK, 6500); ctPad(c, t);
  anthFile(c, t, CT_FX, CT_FY, 1, { risk: -100, blocked: CT_S1 - 0.13 });
  const ds = t - CT_SH1, D = CT_S1 - CT_DROP - CT_SH1; if (ds >= 0 && t <= CT_S1) ctShadowAt(c, CT_BLK[0], CT_BLK[1], E(clamp(ds / D)), 520, 190);
  if (t >= CT_S1 - CT_DROP && t < CT_GONE1 + 0.05) { const d = t - (CT_S1 - CT_DROP), y = ctStampY1(t);
    const s = d < CT_DROP ? lerp(0.8, 0.72, d / CT_DROP) : t < CT_OFF1 ? 0.72 : lerp(0.72, 0.8, clamp((t - CT_OFF1) / 0.3));
    const x = t < CT_OFF1 ? CT_BLK[0] : CT_BLK[0] + 160 * E(clamp((t - CT_OFF1) / 0.3)); ctStampTool(c, x, y, s, 0.09, -1.0, PB.teal, 7800); }
  if (tc >= CT_PIN - 0.02 && tc < CT_POUT + 0.4) { const [nx, ny] = ctNib26(tc); ctPenHand(c, nx, ny, 7820); } }

// stamp_unlawful: the same desk, wider; the March page flips up to AUGUST; her stamp glides in and hovers, rises, UNLAWFUL, lifts away
const ctFlipU = t => E(clamp((t - CT_FLIP2) / 0.3));
function ctStampY2(t) { const by = CT_UNL[1] + 40, hov = by - 300 + 8 * Math.sin((t - CT_HOV) * 5), hi = by - 340;
  if (t < CT_UPL) return lerp(by - 900, hov, E(clamp((t - CT_HOV) / 0.32)));
  if (t < CT_S2 - CT_DROP) return lerp(hov, hi, E(clamp((t - CT_UPL) / 0.25)));
  const d = t - (CT_S2 - CT_DROP); if (d < CT_DROP) return lerp(hi, by, Math.pow(d / CT_DROP, 2));
  return t < CT_OFF2 ? by + 3 * Math.exp(-14 * (t - CT_S2)) : lerp(by, by - 900, E(clamp((t - CT_OFF2) / (CT_GONE2 - CT_OFF2)))); }
function ctUnlawfulView(c, t) { deskTop(c, CT_DESK, 6500); ctPad(c, t, ctFlipU(t));
  anthFile(c, t, CT_FX, CT_FY, 1, { risk: -100, blocked: -100, unlawful: CT_S2 - 0.13 });
  if (t >= CT_HOV && t < CT_S2) { const by = CT_UNL[1] + 40, u = clamp((by - ctStampY2(t)) / 900); ctShadowAt(c, CT_UNL[0], CT_UNL[1], 1 - Math.min(1, u * 2.2), 500, 170); }
  if (t >= CT_HOV && t < CT_GONE2 + 0.05) { const near = t < CT_S2 - CT_DROP ? 1.1 : t < CT_S2 ? lerp(1.1, 1, (t - (CT_S2 - CT_DROP)) / CT_DROP) : t < CT_OFF2 ? 1 : lerp(1, 1.08, clamp((t - CT_OFF2) / 0.3));
    const x = t < CT_OFF2 ? CT_UNL[0] + 70 * (1 - clamp((t - (CT_S2 - CT_DROP)) / CT_DROP)) : CT_UNL[0] + 160 * E(clamp((t - CT_OFF2) / 0.3));
    ctStampTool(c, x, ctStampY2(t), 0.7 * near, -0.05, -1.0, PB.coral, 7840); } }

// calendar_week: close on the desk calendar (THE file's edge at the left); her pen ticks off the week
function ctWeekView(c, t) { const tc = twos(t); deskTop(c, CT_DESK, 6500); anthFile(c, t, CT_FX, CT_FY, 1, { risk: -100, blocked: -100 }); ctPad(c, t);
  if (tc >= CT_HIN - 0.02) { const [nx, ny] = ctNibWeek(tc); ctPenHand(c, nx, ny, 7820); }
  cue(c, t, CT_WEEK, '1 WEEK', 1650, 512, { size: 30, seed: 7850 }); }

// quote_lin: Lin's quote card (p4_reddit.js's reply-card style) slides in from the left and is pinned to the wall above alw's table
const CT_QX = 118, CT_QY = 188, CT_QW = 326, CT_QH = 250;
function ctCard(c, t) { const d = t - CT_CARD; if (d < 0) return; const off = -(1 - snapOut(clamp(d / 0.25))) * 640, rot = -0.03 * (1 - clamp(d / 0.25));
  c.save(); c.translate(CT_QX + CT_QW / 2 + off, CT_QY + CT_QH / 2); c.rotate(rot); c.translate(-CT_QW / 2, -CT_QH / 2);
  mshape(c, q => q.rect(0, 0, CT_QW, CT_QH), '#FFFDF6', { seed: 7860, dx: 3, dy: 2, lw: 3.4 });
  mshape(c, q => q.rect(0, 0, CT_QW, 40), PB.teal, { seed: 7861, dx: 2, dy: 1, lw: 3 });
  c.save(); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(24 + i * 22, 20, 5.5, 0, 7); c.fill(); } c.restore();
  writeOn(c, t, CT_QL1, 'ORWELLIAN', 24, 104, 46, PB.coral, { rate: 30, align: 'left', seed: 7862 });
  writeOn(c, t, CT_QL2, 'NOTION', 24, 160, 46, null, { rate: 30, align: 'left', seed: 7864 });
  writeOn(c, t, CT_QSRC, 'JUDGE RITA LIN, MARCH 2026', 24, 220, 19, null, { rate: 60, align: 'left', seed: 7866 });
  if (t >= CT_QUND) { c.save(); c.font = '46px "Marker Felt"'; const w = c.measureText('ORWELLIAN').width; c.restore(); underlineOn(c, t, CT_QUND, 20, 28 + w, 120, { col: PB.coral, lw: 6, seed: 7868 }); }
  c.restore();
  if (t >= CT_QPIN) { const k = pop(clamp((t - CT_QPIN) / 0.2)); c.save(); c.translate(CT_QX + CT_QW / 2, CT_QY + 8); c.scale(k, k);
    mshape(c, q => q.arc(0, 0, 12, 0, 7), PB.coral, { seed: 7869, dx: 1, dy: 1, lw: 2.6 }); c.restore(); } }
// gov_lectern: the big ? doodled over THE file on his lectern (a hook, then the dot pops)
const CT_QP = (() => { const [x, y] = [CT_FILE[0] + 6, CT_FILE[1] - 70], P = []; for (let i = 0; i <= 24; i++) { const a = Math.PI + i / 24 * Math.PI * 1.5; P.push([x + Math.cos(a) * 50, y - 40 + Math.sin(a) * 44]); }
  P.push([x + 1, y + 30]); return densify(P, 3); })();
function ctQMark(c, t) { drawOn(c, t, CT_Q, CT_QP, { dur: 0.55, col: PB.coral, lw: 10 });
  popIn(c, t, CT_QDOT, CT_FILE[0] + 7, CT_FILE[1] - 12, q => mshape(q, p => p.arc(0, 0, 9, 0, 7), PB.coral, { seed: 7871, dx: 1, dy: 1, lw: 2.4 }), { dur: 0.2 }); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // the courtroom again, a low view kept level: Lin turns a page, SUES, MARCH 26, 2026 on "March", she looks up, the government's lawyer
  // squares his CRITICISM clippings, the gavel comes down on "wins", Anthropic's lawyer nods
  court_again: { mv: LEVEL.low([1.0, 960, 540]), ppl: CT_PPL,
    draw: (c, t) => { ctRoom(c, t); swipeLabel(c, t, CT_DATE, 1210, 300, 'MARCH 26, 2026', { size: 46, seed: 7880 }); cue(c, t, CT_SUES, 'SUES', 262, 330, { size: 56, seed: 7882 }); } },
  // medium on the bench (a clear size change; p4's judge framing): eyes up on "Judge", RITA LIN, the gavel lifts on "blocks" and knocks
  judge_lin: { mv: LEVEL.low([3.0, 770, 440]), ppl: CT_PPL,
    draw: (c, t) => { ctRoom(c, t); swipeLabel(c, t, CT_TAG, 486, 446, 'RITA LIN', { size: 26, seed: 7884 }); } },
  // close on THE file (G's stamp_risk framing exactly): BLOCKED slams over SUPPLY CHAIN RISK after "label." (the desk shakes); her pen
  // circles the 26th on the desk calendar on "ruling", taps the old label on "idea"
  stamp_blocked: { mv: { a: [2.0, 1080, 590], b: [2.06, 1075, 588], hits: [[CT_S1, 12]] }, draw: (c, t) => ctBlockedView(c, t) },
  // the courtroom wall over alw's table, panning toward the bench: the quote card types on (her exact words), alw smiles and nods,
  // Lin's eyebrows go up on "only round one" and she taps her ruling square
  quote_lin: { mv: { a: [1.42, 740, 535], b: [1.47, 762, 532] }, ppl: CT_PPL, draw: (c, t) => { ctRoom(c, t); ctCard(c, t); } },
  // close on the desk calendar, drifting along the week: seven days ticked off one by one; 1 WEEK on "week"
  calendar_week: { mv: { a: [2.5, 1400, 590], b: [2.58, 1392, 604] }, draw: (c, t) => ctWeekView(c, t) },
  // over the government lawyer's shoulder (back to us) toward the bench: he opens his hand on "argues", taps CRITICISM, then THE file;
  // a big ? doodles over it; Lin's eyebrow goes up
  gov_lectern: { mv: { a: [1.8, 1240, 560], b: [1.84, 1245, 556] }, ppl: CT_PPL, draw: (c, t) => { ctRoom(c, t); ctQMark(c, t); } },
  // THE file on the desk, wider: the calendar's page flips to AUGUST, AUGUST 2026; her stamp hovers, rises, UNLAWFUL lands beside BLOCKED
  stamp_unlawful: { mv: { a: [1.7, 1100, 600], b: [1.76, 1090, 604], hits: [[CT_S2, 14]] },
    draw: (c, t) => { ctUnlawfulView(c, t); swipeLabel(c, t, CT_TAG2, 610, 372, 'AUGUST 2026', { size: 30, seed: 7886 }); } } });

// ---------- sounds ----------
// BIG BEATS: BLOCKED at CT_S1 (~177.94, the pause after "label."): anchor 'stamp-thud' -4 on 'wood-hard-hit' -6, 'drum-impact-subtle',
// a swoosh as it drops; UNLAWFUL at CT_S2 (~194.81, the pause after "retaliation."): the same stack a touch heavier + 'impact-blow'.
// Bed: the courtroom's hushed murmur, ONE bed from the courtroom's first frame to the page slide (it runs under the desk inserts too: no restart at any cut).
BEDS.push(['crowd-talking', ctA, V1('stamp_unlawful'), bedGain('crowd-talking', -41)]);
EVENT_BLOCKS.push((add, ev, S) => {
  // court_again: the page turn, SUES, the date tag, eyes up, the clippings squared (two taps), the gavel, alw's nod
  add(CT_FLIP + 0.12, 'paper-flick', -20); ev.push(...cueEvents([{ t: CT_SUES }])); add(CT_DATE + 0.02, S.badge, -14); add(CT_UP1 + 0.02, 'sweep-small', -30);
  add(CT_SHUF, 'paper-flick', -24); add(CT_SHUF + 0.16, 'paper-flick', -26);
  add(CT_K1 - 0.12, 'quick-swoosh-accent', -26); add(CT_K1, 'gavel-wood', -12); add(CT_ALW1 + 0.05, 'sweep-small', -30);
  // judge_lin: eyes up, the name tag, the gavel lifts and knocks
  add(CT_UP2 + 0.02, 'sweep-small', -30); add(CT_TAG, S.badge, -14); add(CT_LIFT2 + 0.05, 'quick-swoosh-accent', -26); add(CT_K2, 'gavel-wood', -11);
  // stamp_blocked: the drop, THE SLAM (BLOCKED), the stamp lifts away, the pen comes in, circles the 26th, taps the label, slides out
  add(CT_S1 - CT_DROP, 'quick-swoosh-accent', -16); add(CT_S1, 'stamp-thud', -4); add(CT_S1, 'wood-hard-hit', -6); add(CT_S1, 'drum-impact-subtle', -11); add(CT_S1 + 0.03, 'paper-flick', -20);
  add(CT_OFF1 + 0.02, 'quick-swoosh-accent', -26); add(CT_PIN, 'sweep-small', -28); add(CT_C26, S.write, -16); add(CT_PTAP + 0.02, 'paper-flick', -22); add(CT_POUT + 0.05, 'sweep-small', -30);
  // quote_lin: the card slides in, ORWELLIAN, the pin, NOTION, alw's nod, the source line, the underline, Lin's eyebrows, two taps, eyes down
  add(CT_CARD, 'paper-slide', -16); add(CT_QL1, S.write, -16); add(CT_QPIN, 'metal-tap-pin', -22); add(CT_QL2, S.write, -18); add(CT_ALW2 + 0.05, 'sweep-small', -30);
  add(CT_QSRC, S.write, -20); add(CT_QUND, S.write, -14); add(CT_UP3 + 0.02, 'sweep-small', -30); add(CT_TAP + 0.07, 'paper-flick', -24); add(CT_TAP + 0.23, 'paper-flick', -26);
  add(CT_DOWN3, 'sweep-small', -32);
  // calendar_week: the pen hand comes in, seven ticks, 1 WEEK
  add(CT_HIN + 0.02, 'sweep-small', -28); CT_TK.forEach((x, i) => add(x, S.write, i % 2 ? -19 : -17)); ev.push(...cueEvents([{ t: CT_WEEK }]));
  // gov_lectern: his open hand, the tap on the clippings (two), the taps on the file (two), the ? drawn, its dot, Lin's eyebrow + a quiet hmm
  add(CT_ARG + 0.02, 'sweep-small', -26); add(CT_TAPC, 'paper-flick', -20); add(CT_TAPC + 0.18, 'paper-flick', -22); add(CT_TAPF, 'paper-flick', -20); add(CT_TAPF + 0.18, 'paper-flick', -22);
  add(CT_Q, S.write, -14); add(CT_QDOT, S.pop, -16); add(CT_HMM + 0.02, 'sweep-small', -30); ev.push(...voxEvents([['raise', CT_HMM, { vox: 'vox-hmm' }]], 'f'));
  // stamp_unlawful: the calendar page flips, AUGUST 2026, her stamp glides in, rises, THE SLAM (UNLAWFUL), lifts away
  add(CT_FLIP2, 'paper-flick', -16); add(CT_FLIP2 + 0.18, 'paper-page-big', -24); add(CT_TAG2, S.badge, -14); add(CT_HOV, 'quick-swoosh-accent', -22); add(CT_UPL, 'sweep-small', -24);
  add(CT_S2 - CT_DROP, 'quick-swoosh-accent', -14); add(CT_S2, 'stamp-thud', -3); add(CT_S2, 'wood-hard-hit', -5); add(CT_S2, 'drum-impact-subtle', -10); add(CT_S2, 'impact-blow', -14);
  add(CT_S2 + 0.03, 'paper-flick', -20); add(CT_OFF2 + 0.02, 'quick-swoosh-accent', -26);
});

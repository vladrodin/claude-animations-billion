// p5_side.js: Part 5 block F "Side" (helper, 1 Dec). Views: reverse, law_book, official_point, quote_pentagon, official_flags, chain, contract_clean.
// {serious}, even-handed, aim tension: no gag, no comic acting, no emotion sounds. Every name here starts with `ps` (one global scope).
// The story in pictures: a HARD CUT from Dario's quote card back into the Pentagon room (p5.js pentaView, end 'head', flags behind the far end, as C/E).
// Hegseth has gone; the official `of1` (p5.js, generic, silent) sits at the head in his place, THE contract (a small sheet in the room views) in front of
// him; Dario sits at the near end, big in the left foreground (E's spot, cut below the chest). of1 pushes the contract toward Dario ("The two uses"),
// then lifts a thick law book. Insert: the book THUMPS down on the table beside C's two red-line cards on "barred" (big beat), a POLICY binder lands
// on it on "policy". of1 taps the contract on "It comes down"; the quote card (Part 4's reply-card style, on the grey table's wood): ALL LAWFUL /
// PURPOSES, PENTAGON OFFICIAL, MARCH 2026; he stands and turns to the flags on "The military must"; a chain-of-command chart on the table: a small
// SUPPLIER card slides in to the gap in the chain and his hand pushes it out (twice: "no supplier", "insert itself"); the clean ANY LAWFUL USE
// contract: his hand pushes C's red marker off the table, then squares the contract and leaves it alone.
// Big beat: the law book's thump on "barred" (PS_L.land ~128.00): wood-hard-hit + stamp-thud + dry drum-impact-subtle + a camera hit; the two
// red-line cards jump. Bed: the Pentagon room's (office-ambience lp 900, -44) from reverse to the end of contract_clean (one span).

const psA = V0('reverse'), psB = V0('law_book'), psC = V0('official_point'), psD = V0('quote_pentagon'), psE = V0('official_flags'), psF = V0('chain'), psG = V0('contract_clean');
const psW = { side: wd('side', psA), two: wd('two', psA), anth: wd('Anthropic', psA), barred: wd('barred', psB - 0.1), law: wd('law', psB), policy: wd('policy', psB),
  why: wd('Why', psB), comes: wd('comes', psC - 0.1), down: wd('down', psC - 0.1), one: wd('one', psC), says: wd('says', psD - 0.1), lawful: wd('lawful', psE),
  purposes: wd('purposes', psE), supplier: wd('supplier', psF - 0.1), gets: wd('gets', psF), insert: wd('insert', psF), chain: wd('chain', psG), command: wd('command', psG) };
const psLv = (f, a) => a - (SFX_LUFS[f] ?? -20);

// ---------- the people (E's marks: the head of the table, Dario in the near-left foreground) ----------
const PS_OF = [960, 760, 330], PS_OF_UP = 700;        // of1 at the head (govroom 'head' x 960): feet y 760 = seated (the table over his hips), 700 = standing
const PS_DAR = [300, 1290, 600];                       // Dario (E's DM_DAR)
const PS_SL = CAST.of1.top, PS_SK = CAST.of1.skin;
function psTwo(name, o, pa, pb, sh = 'open') { const [L, R] = pa[0] < pb[0] ? [pa, pb] : [pb, pa], [pr, pl] = (o.f || 1) > 0 ? [R, L] : [L, R];
  reachPose(name, o, 'r', pr, sh); const r = POSE[name].r; reachPose(name, o, 'l', pl, sh); POSE[name].r = r; return name; }
// of1's hands drawn again ON the table top (his figure is behind the table): a grey sleeve from the table's far edge + the hand (dmTableHands' shape)
function psTableHands(c, o, pts) { if (!castOn('of1') || !pts) return; pts.forEach(([x, y], i) => { const sx = lerp(o.x, x, 0.55);
  mshape(c, q => capsule(q, sx, 638, x, y - 4, 11, 10), PS_SL, { seed: 5800 + i * 3, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => q.ellipse(x, y, 14, 10, 0, 0, 7), PS_SK, { seed: 5801 + i * 3, dx: 1, dy: 1, lw: 2.2 }); }); }
// a big hand at (x, y) on a sleeve that runs off toward angle `ang` (dmHand's shape): o.fist, o.flat (palm down, fingers spread), o.seed
function psHand(c, x, y, ang, o = {}) { const sd = o.seed || 5810, w = 70, L = 1500, ca = Math.cos(ang), sa = Math.sin(ang);
  mshape(c, q => capsule(q, x + ca * 40, y + sa * 40, x + ca * L, y + sa * L, w / 2, w / 2), PS_SL, { seed: sd, dx: 2, dy: 1 });
  mshape(c, q => capsule(q, x + ca * 34, y + sa * 34, x + ca * 52, y + sa * 52, w / 2 + 3, w / 2 + 3), '#FFFFFF', { seed: sd + 1, dx: 1, dy: 1, lw: 2.6 });
  at(c, x, y, 1, q => { q.rotate(ang + Math.PI);
    mshape(q, p => p.ellipse(0, 0, o.fist ? 30 : 40, 30, 0, 0, 7), PS_SK, { seed: sd + 2, dx: 1, dy: 1, lw: 2.8 });
    mshape(q, p => p.ellipse(o.fist ? 8 : 12, -24, 17, 10, -0.5, 0, 7), PS_SK, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 }); }); }
function psPath(t, K) { if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = E((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return [lerp(K[i - 1][1], K[i][1], u), lerp(K[i - 1][2], K[i][2], u)]; }
  const k = K[K.length - 1]; return [k[1], k[2]]; }
function psOfO(tc, y = PS_OF[1], f = -1) { return { x: PS_OF[0], y, H: PS_OF[2], f, look: 0.5, expr: 'deadpan', pose: 'hang', pose2: 'hang', pb: 1 }; }
function psDarO() { return { x: PS_DAR[0], y: PS_DAR[1], H: PS_DAR[2], f: 1, look: 0.75, expr: 'deadpan', pose: 'hang', pose2: 'hang', pb: 1 }; }
// THE contract as a small sheet lying on the table at the head (perspective; the bold ANY LAWFUL USE line as a thick bar): centre (cx, cy)
function psSheet(c, cx, cy, s = 1.2) { mshape(c, q => { q.moveTo(cx - 40 * s, cy - 14 * s); q.lineTo(cx + 40 * s, cy - 14 * s); q.lineTo(cx + 48 * s, cy + 14 * s); q.lineTo(cx - 48 * s, cy + 14 * s); q.closePath(); }, '#FFFFFF', { seed: 5820, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(cx - 26 * s, cy - 6 * s); q.lineTo(cx + 26 * s, cy - 6 * s); }, null, { seed: 5821, lw: 2 * s, col: '#B9AE99' });
  mshape(c, q => { q.moveTo(cx - 28 * s, cy + 3 * s); q.lineTo(cx + 28 * s, cy + 3 * s); }, null, { seed: 5822, lw: 4 * s }); }
// the law book held upright in the room (its cover toward us): centre (x, y)
function psRoomBook(c, x, y) { mshape(c, q => q.rect(x + 38, y - 50, 12, 100), '#F3EBD8', { seed: 5825, dx: 1, dy: 1, lw: 2 });
  mshape(c, q => q.rect(x - 44, y - 52, 84, 104), '#6B2F2A', { seed: 5826, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => q.rect(x - 28, y - 22, 52, 26), '#E9C58F', { seed: 5827, dx: 1, dy: 1, lw: 2 }); mtext(c, 'LAW', x - 2, y - 2, 18, null, { seed: 5828 }); }

// ---------- reverse: the room again, of1 at the head in Hegseth's place; he pushes the contract toward Dario, then lifts a thick law book ----------
const PS_R = { hands: psA + 0.2, nod: psW.side[2] + 0.03, push: psW.two[1] + 0.03, reach: psW.anth[1] + 0.3 };
Object.assign(PS_R, { pushEnd: PS_R.push + 0.4, lift: PS_R.reach + 0.35, up: PS_R.reach + 0.75 });
const PS_SHEET = [960, 668], psSheetY = tc => lerp(PS_SHEET[1], PS_SHEET[1] + 18, E(clamp((tc - PS_R.push) / 0.4)));
const psBookY = tc => lerp(720, 596, E(clamp((tc - PS_R.lift) / 0.4)));
function psRevPts(tc) { if (tc >= PS_R.reach) return null; const sy = psSheetY(tc), d = E(clamp((tc - PS_R.hands) / 0.25));
  return [[lerp(926, 932, d), lerp(652, sy - 4, d)], [lerp(994, 988, d), lerp(652, sy - 4, d)]]; }
function psRevRoom(c, t) { const tc = twos(t); let o, pts;
  pentaView(c, t, { far: cc => { o = psOfO(tc); pts = psRevPts(tc);
      if (pts) o.pose = o.pose2 = psTwo('PS_RVH', o, pts[0], pts[1]);
      else if (tc >= PS_R.lift) { const by = psBookY(tc); o.pose = o.pose2 = psTwo('PS_RVB', o, [918, by + 6], [1002, by + 6], 'fist'); }
      o = whoR(cc, 'of1', o, t, [['nod', PS_R.nod, { expr: 'deadpan', D: 0.9 }]]);
      if (tc >= PS_R.lift) psRoomBook(cc, 960, psBookY(tc)); },
    near: cc => { psSheet(cc, PS_SHEET[0], psSheetY(tc)); psTableHands(cc, o, pts); } }); }
const psPplRev = () => [P2(...PS_OF, 'of1')];   // Dario is the kit's over-the-shoulder back view (mv.ots), not a figure

// ---------- law_book: insert on the grey table. C's two red-line cards lie on it; the law book THUMPS down between them on "barred" (big beat);
// a POLICY binder lands on top of it on "policy"; his hand squares the binder, then lifts away on "Why?" ----------
const PS_L = { in: psB + 0.02, land: psW.barred[1] + 0.02, cue: psW.barred[2] + 0.02, bin: psW.law[1] + 0.1, binLand: psW.policy[2] + 0.45, sq: psW.policy[2] + 0.95 };
PS_L.lift = Math.max(psW.why[1] + 0.05, PS_L.sq + 0.35);
Object.assign(PS_L, { letgo: PS_L.land + 0.2, away: PS_L.land + 0.6, binGo: PS_L.binLand + 0.2, sqEnd: PS_L.sq + 0.3 });
const PS_BK = { x: 640, y: 170, w: 640, h: 420 }, PS_BN = { x: 720, y: 196, w: 500, h: 300 };
// the thick law book from above: (x, y) top-left; a cream page block along the bottom and right shows its thickness
function psBook(c, x, y, w, h) { mshape(c, q => { q.moveTo(x + 14, y + h); q.lineTo(x + w, y + h); q.lineTo(x + w + 18, y + h - 16); q.lineTo(x + w + 18, y + 18); q.lineTo(x + w, y); q.lineTo(x + w, y + h); }, '#F3EBD8', { seed: 5830, dx: 2, dy: 1 });
  mshape(c, q => q.rect(x, y + h - 6, w, 34), '#F3EBD8', { seed: 5831, dx: 2, dy: 1 });
  hair(c, q => { for (let i = 1; i < 4; i++) { q.moveTo(x + 10, y + h + i * 7); q.lineTo(x + w - 6, y + h + i * 7); } }, 5832, { ink: '#B9AE99', lw: 2 });
  mshape(c, q => q.rect(x, y, w, h), '#6B2F2A', { seed: 5833, dx: 3, dy: 2, lw: 3.4 });
  mshape(c, q => q.rect(x, y, 70, h), '#55231F', { seed: 5834, dx: 2, dy: 1, lw: 2.6 });
  [40, h - 40].forEach((yy, i) => mshape(c, q => { q.moveTo(x + 6, y + yy); q.lineTo(x + 64, y + yy); }, null, { seed: 5835 + i, lw: 5, col: PB.marigold }));
  mshape(c, q => q.rect(x + w / 2 - 110, y + h / 2 - 58, 260, 116), '#E9C58F', { seed: 5837, dx: 2, dy: 1, lw: 3 });
  mtext(c, 'LAW', x + w / 2 + 20, y + h / 2 + 26, 76, null, { seed: 5838 }); }
// the POLICY binder from above: (x, y) top-left, rot about its centre; three rings on the spine
function psBinder(c, x, y, w, h, rot) { at(c, x + w / 2, y + h / 2, 1, q => { q.rotate(rot);
    mshape(q, p => p.rect(-w / 2, -h / 2, w, h), '#5E6B7D', { seed: 5840, dx: 3, dy: 2, lw: 3.2 });
    for (let i = 0; i < 3; i++) mshape(q, p => p.ellipse(-w / 2 + 26, -h / 2 + h * (0.22 + i * 0.28), 12, 8, 0, 0, 7), '#DCDDE2', { seed: 5841 + i, dx: 1, dy: 1, lw: 2 });
    mshape(q, p => p.rect(-120, -40, 260, 80), '#FFFFFF', { seed: 5845, dx: 2, dy: 1, lw: 2.6 });
    mtext(q, 'POLICY', 10, 18, 50, null, { seed: 5846 }); }); }
function psBookY2(tc) { if (tc < PS_L.land) { const p = clamp((tc - PS_L.in) / (PS_L.land - PS_L.in)); return lerp(-560, PS_BK.y, p * p); } return PS_BK.y; }
// the binder: in on "law", held hovering over the book (a slow drift) while he finishes the line, a short rise, then THE SLAM 0.45 s after "policy."
function psBinY(tc) { const L = PS_L.binLand, hov = PS_BN.y - 170, up = hov - 40; if (tc < PS_L.bin) return -520;
  if (tc < PS_L.bin + 0.5) return lerp(-520, hov, E(clamp((tc - PS_L.bin) / 0.5)));
  if (tc < L - 0.42) return hov + 10 * Math.sin((tc - PS_L.bin - 0.5) * 2.2);
  if (tc < L - 0.14) return lerp(hov + 10 * Math.sin((L - 0.42 - PS_L.bin - 0.5) * 2.2), up, E(clamp((tc - (L - 0.42)) / 0.28)));
  if (tc < L) { const p = (tc - (L - 0.14)) / 0.14; return lerp(up, PS_BN.y, p * p); } return PS_BN.y; }
function psLawIns(c, t) { const tc = twos(t); deskTop(c, PT.woodDk, 5850);
  const d = tc - PS_L.land, jump = d >= 0 && d < 0.5 ? -18 * Math.exp(-9 * d) * Math.abs(Math.cos(d * 22)) : 0;
  redCard(c, 430, 846 + jump, 'crowd', 0.85, { x: 1 }); redCard(c, 1490, 846 + jump * 0.8, 'drone', 0.85, { x: 1 });
  const by = psBookY2(tc); psBook(c, PS_BK.x, by, PS_BK.w, PS_BK.h);
  // his hand brings the book down by its top edge, lets go, goes back up
  if (tc < PS_L.away) { const hy = tc < PS_L.letgo ? by + 30 : by + 30 - 1400 * E(clamp((tc - PS_L.letgo) / 0.4)); if (hy > -90) psHand(c, 960, hy, -Math.PI / 2, { seed: 5852 }); }
  // the binder: carried in by its top edge, lands on the book, squared up, the hand lifts away
  const sq = E(clamp((tc - PS_L.sq) / 0.3)), bx = PS_BN.x - 14 * sq, br = lerp(-0.06, -0.015, sq), byy = psBinY(tc);
  if (byy > -500) psBinder(c, bx, byy, PS_BN.w, PS_BN.h, br);
  if (tc >= PS_L.bin - 0.05 && tc < PS_L.lift + 0.45) { let hx = bx + PS_BN.w - 70, hy = byy + 26;
    if (tc >= PS_L.binGo && tc < PS_L.sq - 0.25) hy -= 40 * E(clamp((tc - PS_L.binGo) / 0.2));
    else if (tc >= PS_L.sq - 0.25 && tc < PS_L.lift) { hx = bx + PS_BN.w + 30; hy = byy + PS_BN.h / 2; }
    else if (tc >= PS_L.lift) { hx = bx + PS_BN.w + 30; hy = byy + PS_BN.h / 2 - 1300 * E(clamp((tc - PS_L.lift) / 0.45)); }
    const ang = tc >= PS_L.sq - 0.25 ? -0.7 : -Math.PI / 2; if (hy > -90) psHand(c, hx, hy, ang, { seed: 5856 }); }
  cue(c, t, PS_L.cue, 'BARRED', 960, 830, { size: 84, seed: 5860 }); }

// ---------- official_point: medium on the head of the table; his right forefinger taps the contract twice on "comes down", then both palms flat ----------
const PS_P = { in: psC + 0.1, tap1: psW.comes[1] + 0.02, tap2: psW.down[1] + 0.02, flat: psW.one[1] + 0.02 };
const PS_SHEET2 = [960, 686];
function psPtPts(tc) { const tk = k => Math.max(0, 1 - Math.abs(tc - k) / 0.07), reach = E(clamp((tc - PS_P.in) / 0.2)), fl = E(clamp((tc - PS_P.flat) / 0.25));
  const lift = tc < PS_P.tap1 - 0.07 ? reach : tc < PS_P.tap2 + 0.07 ? 1 - Math.max(tk(PS_P.tap1), tk(PS_P.tap2)) : 0;
  const R = [lerp(lerp(994, 990, reach), 990, fl), lerp(652, PS_SHEET2[1] - 2, reach) - 16 * lift * (1 - fl)], L = [lerp(926, 932, fl), lerp(652, PS_SHEET2[1] - 2, fl)];
  return [L, R]; }
function psPtRoom(c, t) { const tc = twos(t); let o, pts;
  pentaView(c, t, { far: cc => { o = psOfO(tc); pts = psPtPts(tc); o.pose = o.pose2 = psTwo('PS_PTH', o, pts[0], pts[1]); o = whoR(cc, 'of1', o, t, []); },
    near: cc => { psSheet(cc, PS_SHEET2[0], PS_SHEET2[1]); psTableHands(cc, o, pts); } }); }

// ---------- quote_pentagon: the quote card (Part 4's reply-card style) slides onto the Pentagon's grey table; the official's key words write on ----------
const PS_Q = { slide: psD + 0.02 };
Object.assign(PS_Q, { pin: PS_Q.slide + 0.3, l1: PS_Q.slide + 0.4, l2: PS_Q.slide + 0.86, under: PS_Q.slide + 1.34 });
const PS_QC = { x: 470, y: 230, w: 980, h: 580 }, PS_QL = [[PS_Q.l1, 'ALL LAWFUL', 110, null], [PS_Q.l2, 'PURPOSES', 110, PB.coral]];
function psCard(c, t) { const d = t - PS_Q.slide; if (d < 0) return; const off = (1 - snapOut(clamp(d / 0.3))) * 1200, rot = 0.025 * (1 - clamp(d / 0.3)), { x, y, w, h } = PS_QC;
  c.save(); c.translate(x + w / 2 + off, y + h / 2); c.rotate(rot); c.translate(-w / 2, -h / 2);
  mshape(c, q => q.rect(0, 0, w, h), '#FFFDF6', { seed: 5870, dx: 3, dy: 2, lw: 3.4 });
  mshape(c, q => q.rect(0, 0, w, 70), PB.teal, { seed: 5871, dx: 2, dy: 1, lw: 3 });
  c.save(); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(34 + i * 30, 35, 8, 0, 7); c.fill(); } c.restore();
  mtext(c, 'PENTAGON OFFICIAL, MARCH 2026', w / 2 + 50, 48, 36, '#FFFFFF', { seed: 5872 });
  const LX = 70; PS_QL.forEach(([t0, s, size, col], i) => writeOn(c, t, t0, s, LX, 250 + i * 170, size, col, { rate: 30, align: 'left', seed: 5874 + i * 2 }));
  if (t >= PS_Q.under) { c.save(); c.font = '110px "Marker Felt"'; const uw = c.measureText('PURPOSES').width; c.restore(); underlineOn(c, t, PS_Q.under, LX - 4, LX + uw + 8, 250 + 170 + 30, { col: PB.coral, lw: 9, seed: 5880 }); }
  c.restore();
  if (t >= PS_Q.pin) { const k = pop(clamp((t - PS_Q.pin) / 0.2)); c.save(); c.translate(x + w / 2, y + 10); c.scale(k, k); mshape(c, q => q.arc(0, 0, 16, 0, 7), PB.coral, { seed: 5882, dx: 1, dy: 1, lw: 2.6 }); c.restore(); } }

// ---------- official_flags: he stands on "must", turns to the flags, steps toward the coral one, straightens his tie on "lawful", a slow nod ----------
const PS_F = { up: psE + 0.05, step: psE + 1.0, tie: psW.lawful[1] + 0.02, nod: psW.purposes[2] + 0.05 };
Object.assign(PS_F, { turn: PS_F.up + 0.55, stepEnd: PS_F.step + 0.5 });
function psFO(tc) { const rise = E(clamp((tc - PS_F.up) / 0.4)), x = lerp(PS_OF[0], 1060, E(clamp((tc - PS_F.step) / 0.5)));
  return { ...psOfO(tc, lerp(PS_OF[1], PS_OF_UP, rise)), x, ...turnAt(tc, PS_F.turn, -1, 1) }; }
const psFPts = tc => tc < PS_F.up + 0.12 ? [[928, 652], [992, 652]] : null;
function psFlagRoom(c, t) { const tc = twos(t); let o, pts;
  pentaView(c, t, { far: cc => { o = psFO(tc); pts = psFPts(tc);
      if (pts) o.pose = o.pose2 = psTwo('PS_FLH', o, pts[0], pts[1]);
      else if (tc >= PS_F.tie && tc < PS_F.tie + 0.5) { const tp = [o.x - 4 * (o.f || 1), o.y - 0.6 * o.H]; reachPose('PS_TIE', o, 'r', tp, 'fist'); o.pose = o.pose2 = 'PS_TIE'; }
      o = whoR(cc, 'of1', o, t, [['nod', PS_F.nod, { expr: 'deadpan', D: 0.9 }]]); },
    near: cc => { psSheet(cc, PS_SHEET2[0], PS_SHEET2[1]); psTableHands(cc, o, pts); } }); }
const psPplF = t => { const o = psFO(twos(t)); return [P2(o.x, o.y, PS_OF[2], 'of1')]; };

// ---------- chain: a chain-of-command chart on a sheet on the table; a small SUPPLIER card slides into the gap in the chain and his hand pushes it out;
// it tries again on "insert" and is pushed off the table ----------
const PS_C = { in: psF + 0.06, push1: psW.supplier[2] - 0.05, try2: psW.gets[1], push2: psW.insert[2] - 0.1 };
Object.assign(PS_C, { wig: PS_C.push2 - 0.2 });
const PS_CHX = 960, PS_BOX = [170, 390, 650, 870], PS_SLOT = 520;
function psStar(c, x, y, r, sd) { mshape(c, q => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, PB.marigold, { seed: sd, dx: 1, dy: 1, lw: 2 }); }
function psChart(c) { mshape(c, q => q.rect(600, 56, 720, 968), '#FFFFFF', { seed: 5890, dx: 3, dy: 2, lw: 3 });
  for (let i = 0; i < 3; i++) mshape(c, q => { q.moveTo(PS_CHX, PS_BOX[i] + 55); q.lineTo(PS_CHX, PS_BOX[i + 1] - 55); }, null, { seed: 5891 + i, lw: 6 });
  PS_BOX.forEach((y, i) => { mshape(c, q => q.rect(PS_CHX - 150, y - 55, 300, 110), '#DCDDE2', { seed: 5895 + i, dx: 2, dy: 1, lw: 3 });
    const n = 4 - i; for (let k = 0; k < n; k++) psStar(c, PS_CHX + (k - (n - 1) / 2) * 56, y, 22, 5900 + i * 5 + k); }); }
function psSupX(tc) { if (tc < PS_C.push1) return slideTo(tc, PS_C.in, 0.36, 2140, 1010);
  if (tc < PS_C.try2) return lerp(1010, 1480, E(clamp((tc - PS_C.push1) / 0.3)));
  if (tc < PS_C.push2) return slideTo(tc, PS_C.try2, 0.36, 1480, 1030) + (tc >= PS_C.wig ? 8 * Math.sin((tc - PS_C.wig) * 60) : 0);
  return lerp(1030, 2260, E(clamp((tc - PS_C.push2) / 0.32))); }
function psSupCard(c, x, y, rot) { at(c, x, y, 1, q => { q.rotate(rot); mshape(q, p => p.rect(-120, -45, 240, 90), PB.marigold, { seed: 5920, dx: 2, dy: 1, lw: 3 });
  mtext(q, 'SUPPLIER', 0, 14, 40, null, { seed: 5921 }); }); }
function psChainIns(c, t) { const tc = twos(t); deskTop(c, PT.woodDk, 5925); psChart(c);
  const sx = psSupX(tc), rot = tc >= PS_C.push2 ? 1.6 * E(clamp((tc - PS_C.push2) / 0.32)) : 0; psSupCard(c, sx, PS_SLOT, rot);
  const L = 1010 - 166, L2 = 1030 - 166;
  const hp = psPath(tc, [[psF, 420, 560], [PS_C.push1 - 0.2, L, 540], [PS_C.push1, L, 540], [PS_C.push1 + 0.3, 1480 - 166, 540], [PS_C.push1 + 0.7, 640, 560],
    [PS_C.try2 + 0.2, 640, 560], [PS_C.push2 - 0.12, L2, 540], [PS_C.push2, L2, 540], [PS_C.push2 + 0.2, 1380, 540], [PS_C.push2 + 0.6, 300, 600]]);
  psHand(c, hp[0], hp[1], Math.PI, { seed: 5930 }); }

// ---------- contract_clean: THE contract, ANY LAWFUL USE, no red lines; his hand pushes C's red marker off the table, squares the contract, leaves ----------
const PS_K = { pat: psG + 0.08, push: psW.chain[1] - 0.06, slide: psW.command[2] + 0.12 };
Object.assign(PS_K, { away: PS_K.slide + 0.32 });
const PS_CT = { x: 750, y: 250, w: 420, h: 560 }, PS_PEN = [1360, 724, -0.1];
function psCleanIns(c, t) { const tc = twos(t); deskTop(c, PT.woodDk, 5940);
  const sl = E(clamp((tc - PS_K.slide) / 0.3)), cy = PS_CT.y + 12 * sl; contract(c, PS_CT.x, cy, PS_CT.w, PS_CT.h, { bold: 'ANY LAWFUL USE' });
  const pp = E(clamp((tc - PS_K.push) / 0.4)); if (pp < 1) psPen(c, PS_PEN[0] + 820 * pp, PS_PEN[1] + 30 * pp, PS_PEN[2] + 0.5 * pp);
  const hp = psPath(tc, [[psG, 1500, -260], [PS_K.pat, 1020, 300], [PS_K.pat + 0.3, 1020, 300], [PS_K.push - 0.05, 1296, 724], [PS_K.push, 1296, 724], [PS_K.push + 0.4, 1700, 760],
    [PS_K.slide - 0.35, 1020, cy + 40], [PS_K.slide, 1020, PS_CT.y + 40], [PS_K.slide + 0.3, 1020, PS_CT.y + 52], [PS_K.away + 0.2, 1600, -320]]);
  if (hp[1] > -100) psHand(c, hp[0], hp[1], -1.0, { seed: 5945 }); }
// C's red marker (lnPen's shape, copied): tip at (tx, ty), body toward angle `ang`
function psPen(c, tx, ty, ang) { at(c, tx, ty, 1, q => { q.rotate(ang);
    mshape(q, p => { p.moveTo(-2, 0); p.lineTo(28, -10); p.lineTo(28, 10); p.closePath(); }, '#3A2A2A', { seed: 5950, dx: 1, dy: 1, lw: 2.2 });
    mshape(q, p => rrect(p, 26, -15, 176, 30, 10), PB.coral, { seed: 5951, dx: 2, dy: 1, lw: 2.8 });
    mshape(q, p => p.rect(84, -15, 52, 30), '#FFFFFF', { seed: 5952, dx: 1, dy: 1, lw: 2.2 });
    mshape(q, p => rrect(p, 176, -17, 44, 34, 9), '#B8423A', { seed: 5953, dx: 1, dy: 1, lw: 2.6 }); }); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // HARD CUT from the card: the room toward the head (closer than E's wide), Dario in the near-left foreground; of1 pushes the contract, lifts the law book
  // (preview fix 1 Dec) FROM BEHIND Dario: the kit's over-the-shoulder back view (stage.js otsShoulder: his shoulders + the back of his head, bottom left)
  reverse: { mv: { a: [1.3, 800, 600], b: [1.36, 830, 590], ots: { key: 'dario', side: 'l', s: 0.9 } }, ppl: psPplRev, draw: (c, t) => psRevRoom(c, t) },
  // insert on the table: the law book thumps down between the two red-line cards (camera hit), BARRED; the POLICY binder lands on it
  law_book: { mv: MOVE.shake([1.0, 960, 540], { hits: [[PS_L.land, 5], [PS_L.binLand, 8]] }), draw: (c, t) => psLawIns(c, t) },
  // medium on the head of the table (hand-held): his forefinger taps the contract twice, then both palms flat on it
  official_point: { mv: MOVE.hand([1.9, 1000, 590], { hand: 1.2 }), ppl: () => [P2(...PS_OF, 'of1')], draw: (c, t) => psPtRoom(c, t) },
  // the quote card on the grey table: ALL LAWFUL / PURPOSES (underlined), PENTAGON OFFICIAL, MARCH 2026
  quote_pentagon: { mv: { a: [1.0, 960, 530], b: [1.04, 985, 530] }, draw: (c, t) => { deskTop(c, PT.woodDk, 5960); psCard(c, t); } },
  // the head of the table, panning with him as he stands, turns to the flags and steps toward the coral one
  // (preview fix 1 Dec) framed higher (fy 455/445) so the govroom wall clock (world 1600,300) sits below the counter's corner (screen y > 188)
  official_flags: { mv: { a: [1.55, 1040, 455], b: [1.6, 1110, 445] }, ppl: psPplF, draw: (c, t) => psFlagRoom(c, t) },
  // insert (hand-held): the chain-of-command chart; the SUPPLIER card slides into the gap and is pushed out, twice
  chain: { mv: { ...MOVE.hand([1.0, 960, 540], { hand: 1.4 }), hits: [[PS_C.push2, 3]] }, draw: (c, t) => psChainIns(c, t) },
  // close on THE contract (ANY LAWFUL USE, no red lines), easing in: the red marker is pushed off the table
  contract_clean: { mv: { a: [1.0, 960, 545], b: [1.1, 960, 520] }, draw: (c, t) => psCleanIns(c, t) } });

// ---------- sounds ----------
// The Pentagon room's bed over the whole block (one span from the first view: E's span ended at scissors, before its office `letter` and the card).
BEDS.push(['office-ambience', psA, V1('contract_clean'), bedGain('office-ambience', -37), { lp: 900 }]);
// Big beat (sound pass, 1 Dec): the POLICY binder slamming onto the book 0.45 s after "policy." (PS_L.binLand, moment law_book, camera hit 8);
// the book's thump on "barred" stays (camera hit 5) but the narrator talks through it, so it is not the designed moment.
EVENT_BLOCKS.push((add, ev, S) => {
  // reverse: hands come together on the contract, a slow nod, the contract pushed toward Dario, the reach down, the book lifted
  add(PS_R.hands + 0.2, 'paper-flick', -28); add(PS_R.nod, 'sweep-small', -32); add(PS_R.push, 'paper-slide', -22);
  add(PS_R.reach, 'sweep-small', -30); add(PS_R.lift, 'papers-moving', -24); add(PS_R.lift + 0.05, 'whoosh-air', -32);
  // law_book: the drop (whoosh), THE THUMP (big beat), the hand away, BARRED, the binder in + down, squared, the hand lifts away
  add(PS_L.in, 'whoosh-air', -24); add(PS_L.land, 'wood-hard-hit', psLv('wood-hard-hit', -14)); add(PS_L.land + 0.004, 'stamp-thud', psLv('stamp-thud', -18));
  add(PS_L.land + 0.008, 'drum-impact-subtle', -8); add(PS_L.letgo, 'sweep-small', -30); ev.push(...cueEvents([{ t: PS_L.cue, kind: 'slap' }]));
  add(PS_L.bin, 'whoosh-air', -30); add(PS_L.bin + 0.5, 'paper-flick', -30); add(PS_L.binLand - 0.42, 'sweep-small', -32); add(PS_L.binLand, 'wood-hard-hit', psLv('wood-hard-hit', -26)); add(PS_L.binLand + 0.01, 'paper-flick', -24);
  add(PS_L.sq, 'paper-slide', -24); add(PS_L.lift, 'sweep-small', -30);
  // official_point: the hand to the contract, two taps, the palms flat
  add(PS_P.in, 'sweep-small', -32); add(PS_P.tap1, 'paper-flick', -24); add(PS_P.tap2, 'paper-flick', -24); add(PS_P.flat, 'paper-slide', -28);
  // quote_pentagon: the card slides in, the pin, each line writes on, the underline
  add(PS_Q.slide, 'paper-slide', -16); add(PS_Q.pin, 'metal-tap-pin', -22); PS_QL.forEach(([t0]) => add(t0, S.write, -16)); add(PS_Q.under, S.write, -14);
  // official_flags: palms press + he stands, turns, steps, the tie, the nod
  add(PS_F.up, 'sweep-small', -24); add(PS_F.up + 0.08, S.step, -28); add(PS_F.turn, 'sweep-small', -30);
  add(PS_F.step, S.step, -26); add(PS_F.stepEnd - 0.05, S.step, -28); add(PS_F.tie, 'sweep-small', -30); add(PS_F.nod, 'sweep-small', -32);
  // chain: the card slides in, pushed out, slides in again, wiggles, pushed off the table
  add(PS_C.in, 'paper-slide', -22); add(PS_C.push1, 'paper-flick', -22); add(PS_C.push1 + 0.02, 'paper-slide', -26);
  add(PS_C.try2, 'paper-slide', -24); add(PS_C.wig, 'paper-flick', -30); add(PS_C.push2, 'quick-swoosh-accent', -24); add(PS_C.push2 + 0.02, 'paper-flick', -20);
  // contract_clean: the hand lands on the contract, the marker pushed away (it rolls off), the contract squared, the hand leaves
  add(PS_K.pat, 'paper-flick', -26); add(PS_K.push, 'coin-slide', psLv('coin-slide', -30)); add(PS_K.push + 0.05, 'paper-slide', -32);
  add(PS_K.slide, 'paper-slide', -22); add(PS_K.away, 'sweep-small', -30);
});

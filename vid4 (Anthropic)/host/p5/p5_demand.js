// p5_demand.js: Part 5 block E "Demand" (helper, 30 Nov). Views: table_long, new_contract, hegseth, hegseth_stand, scissors, letter, quote_dario.
// {serious}, aim tension: no gag, no comic acting; one quiet breath for Dario (after he signs). Every name here starts with `dm` (one global scope).
// The story in pictures: the Pentagon room (p5.js pentaView, end 'head', flags behind the far end). Hegseth (p5.js `hegseth`, generic, silent) sits at
// the HEAD, shown standing behind the table with the table over his legs (lower = seated); Dario (cast) sits at the NEAR end, big in the left
// foreground, cut below the chest by the frame. Hegseth slides THE new contract (p5.js contract(), bold ANY LAWFUL USE, no red lines) across; on the
// insert it lands in front of Dario, whose fingertip runs along the empty row where C's first red line was ("no red lines"); FEBRUARY 24, 2026; a medium
// on Hegseth (PETE HEGSETH, DEFENSE SECRETARY); he stands on "ends", Dario stays seated; scissors hover over a chain of supplier tags (ANTHROPIC) and stop
// short; Dario at his own office desk (officeView, day; lever upright, RELEASE lit) signs a short letter ("Two days later"); the quote card (Part 4's
// reply-card style): DO NOT CHANGE / OUR POSITION / IN GOOD CONSCIENCE, DARIO AMODEI, FEBRUARY 2026.
// Big beat: the signature's last stroke and the pen set down on the desk in the gap after "writing." (DM_L.down ~118.81 s): wood-hard-hit + dry
// drum-impact-subtle + a camera jolt. Beds: the Pentagon room's (office-ambience lp 900, -44) from table_long to the end of scissors; the office bed
// (part level) over letter only.

const dmA = V0('table_long'), dmB = V0('new_contract'), dmC = V0('hegseth'), dmD = V0('hegseth_stand'), dmE = V0('scissors'), dmF = V0('letter'), dmG = V0('quote_dario');
const dmW = { pent: wd('Pentagon', dmA - 0.3), dem: wd('demands', dmA), no: wd('no', dmB), red: wd('red', dmB), lines: wd('lines', dmB), feb: wd('February', dmB),
  def: wd('Defense', dmB), pete: wd('Pete', dmC - 0.05), ame: wd('Amodei', dmC), ends: wd('ends', dmD), threat: wd('threat', dmD), anth: wd('Anthropic', dmE),
  out: wd('out', dmE), two: wd('Two', dmF - 0.05), still: wd('still', dmF), no2: wd('no', dmF), inw: wd('in', dmF + 2), writing: wd('writing', dmF), these: wd('These', dmF),
  not: wd('not', dmG - 0.05) };
const dmLv = (f, a) => a - (SFX_LUFS[f] ?? -20);

// ---------- the people ----------
const DM_HEG = [960, 760, 330], DM_HEG_UP = 700;     // Hegseth at the head (govroom spot 'head' x 960): feet y 760 = seated (the table over his hips), 700 = standing
const DM_DAR = [300, 1190, 600];                       // Dario at the near end, big in the left foreground (the frame cuts him below the chest), facing the head
const DM_SL = CAST.hegseth.top, DM_SK = CAST.hegseth.skin, DM_DSL = CAST.dario.top, DM_DSK = CAST.dario.skin;
// a pose whose two hands land on two page points (the hand on the figure's facing side takes the point on that side)
function dmTwo(name, o, pa, pb, sh = 'open') { const [L, R] = pa[0] < pb[0] ? [pa, pb] : [pb, pa], [pr, pl] = (o.f || 1) > 0 ? [R, L] : [L, R];
  reachPose(name, o, 'r', pr, sh); const r = POSE[name].r; reachPose(name, o, 'l', pl, sh); POSE[name].r = r; return name; }
// Hegseth's hands drawn again ON the table top (his figure is behind the table, which covers his forearms): a navy sleeve from the table's edge + the hand
function dmTableHands(c, o, pts) { if (!castOn('hegseth')) return; pts.forEach(([x, y], i) => { const sx = lerp(o.x, x, 0.55);
  mshape(c, q => capsule(q, sx, 638, x, y - 4, 11, 10), DM_SL, { seed: 5600 + i * 3, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => q.ellipse(x, y, 14, 10, 0, 0, 7), DM_SK, { seed: 5601 + i * 3, dx: 1, dy: 1, lw: 2.2 }); }); }
// a hand at (x, y) on a sleeve that runs off toward angle `ang` (lnHand's shape, copied): o.sleeve, o.skin, o.cuff (false: a sweater), o.fist, o.seed
function dmHand(c, x, y, ang, o = {}) { const sd = o.seed || 5610, w = o.w || 70, L = o.L || 1500, ca = Math.cos(ang), sa = Math.sin(ang), sk = o.skin || DM_SK;
  mshape(c, q => capsule(q, x + ca * 40, y + sa * 40, x + ca * L, y + sa * L, w / 2, w / 2), o.sleeve || DM_SL, { seed: sd, dx: 2, dy: 1 });
  if (o.cuff !== false) mshape(c, q => capsule(q, x + ca * 34, y + sa * 34, x + ca * 52, y + sa * 52, w / 2 + 3, w / 2 + 3), '#FFFFFF', { seed: sd + 1, dx: 1, dy: 1, lw: 2.6 });
  at(c, x, y, 1, q => { q.rotate(ang + Math.PI);
    mshape(q, p => p.ellipse(0, 0, o.fist ? 30 : 40, 30, 0, 0, 7), sk, { seed: sd + 2, dx: 1, dy: 1, lw: 2.8 });
    mshape(q, p => p.ellipse(o.fist ? 8 : 12, -24, 17, 10, -0.5, 0, 7), sk, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 }); }); }
function dmPath(t, K) { if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = E((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return [lerp(K[i - 1][1], K[i][1], u), lerp(K[i - 1][2], K[i][2], u)]; }
  const k = K[K.length - 1]; return [k[1], k[2]]; }

// ---------- table_long: the long table; Hegseth's hands come down on the contract at the head; he pushes it forward on "demands" ----------
const DM_TL = { hands: dmA + 0.12, push: dmW.dem[1] + 0.02 };
// the contract as a small sheet lying on the table at the head (perspective): centre (cx, cy), s its scale
function dmSheet(c, cx, cy, s = 1) { mshape(c, q => { q.moveTo(cx - 40 * s, cy - 14 * s); q.lineTo(cx + 40 * s, cy - 14 * s); q.lineTo(cx + 48 * s, cy + 14 * s); q.lineTo(cx - 48 * s, cy + 14 * s); q.closePath(); }, '#FFFFFF', { seed: 5620, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(cx - 24 * s, cy); q.lineTo(cx + 24 * s, cy); }, null, { seed: 5621, lw: 3 * s }); }
// the room for this block: the wall emblem sits higher and a little smaller (960, 250, r 70; the kit's is 300, r 80) so Hegseth's head clears it when he
// stands; the kit's PROPS.seal is swapped only while this block's room draws (restored after)
function dmPenta(c, t, cast) { pentaView(c, t, cast); }   // the emblem move now lives in p5.js pentaView (all Pentagon views)
// Dario in the near-left foreground, cut by the room picture's bottom edge (a foreground shoulder at the table's near end): nothing of him on the page margin
function dmDarRoom(c, t) { const { x0, x1, top, fl } = ROOM; c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, fl - top); c.clip(); whoR(c, 'dario', dmDarO(), t, []); c.restore();
  if (castOn('dario')) mshape(c, q => { q.moveTo(x0 - 40, fl); q.lineTo(DM_DAR[0] + 260, fl); }, null, { seed: 5626 }); }
const dmSheetY = tc => lerp(662, 684, E(clamp((tc - DM_TL.push) / 0.5)));
function dmHegO(tc, y = DM_HEG[1], f = -1) { return { x: DM_HEG[0], y, H: DM_HEG[2], f, look: 0.5, expr: 'deadpan', pose: 'hang', pose2: 'hang', pb: 1 }; }
function dmDarO(o = {}) { return { x: DM_DAR[0], y: DM_DAR[1], H: DM_DAR[2], f: 1, look: 0.75, expr: 'deadpan', pose: 'hang', pose2: 'hang', pb: 1, ...o }; }
// Hegseth's hands on the sheet (from DM_TL.hands; before it they rest at the table's edge)
function dmTLHands(tc) { const sy = dmSheetY(tc), d = E(clamp((tc - DM_TL.hands) / 0.25)); return [[lerp(912, 926, d), lerp(646, sy - 2, d)], [lerp(1008, 994, d), lerp(646, sy - 2, d)]]; }
function dmTLFar(c, t) { const tc = twos(t), o = dmHegO(tc), pts = dmTLHands(tc); o.pose = o.pose2 = dmTwo('DM_TLH', o, pts[0], pts[1]); whoR(c, 'hegseth', o, t, []); return [o, pts]; }
function dmTLRoom(c, t) { const tc = twos(t); let hk;
  dmPenta(c, t, { far: cc => { hk = dmTLFar(cc, t); }, near: cc => { dmSheet(cc, 960, dmSheetY(tc)); dmTableHands(cc, hk[0], hk[1]); } }); }
const dmPplTL = () => [P2(...DM_HEG, 'hegseth')];   // (final-watch fix) Dario = the kit's over-the-shoulder back view (mv.ots), as F's reverse

// ---------- new_contract: the insert on the table. Hegseth's navy sleeve pushes THE contract down the table to Dario's hands; "no red lines":
// Dario's fingertip runs along the empty row where C's first red line was; FEBRUARY 24, 2026; Hegseth's knuckles tap it twice ----------
const DM_CT = { x: 750, y: 250, w: 420, h: 560 };                 // THE contract's place on the table (the same as C's LN_CT); block F starts from it
const DM_NC = { slide: dmB + 0.03, cue: dmW.no[1] + 0.02, tr0: dmW.red[1] - 0.12, tr1: dmW.lines[2] - 0.02, tag: dmW.feb[1] + 0.02, tap1: dmW.def[1] - 0.04 };
Object.assign(DM_NC, { land: DM_NC.slide + 0.48, letgo: DM_NC.slide + 0.62, gone: DM_NC.slide + 0.97, lift: DM_NC.tr1 + 0.06, back: DM_NC.tap1 - 0.42, tap2: DM_NC.tap1 + 0.26, away: DM_NC.tap1 + 0.58 });
const dmNCY = tc => slideTo(tc, DM_NC.slide, 0.48, -720, DM_CT.y);
const DM_ROW = DM_CT.y + DM_CT.h * 0.62;                          // the row of C's second red line (empty on this contract): below ANY LAWFUL USE, so his hand never covers the words
const DM_NCZ = 1.44;                                              // the insert's zoom: the table top fills the frame (no page margin), so Dario's arms come from the frame edge over the wood
function dmContractIns(c, t) { const tc = twos(t); deskTop(c, PT.woodDk, 5630);
  const cy = dmNCY(tc); contract(c, DM_CT.x, cy, DM_CT.w, DM_CT.h, { bold: 'ANY LAWFUL USE' });
  // Hegseth's hand pushes it from the top edge (palm on its top margin), lets go, goes back up; later returns and knocks twice beside the bold line
  if (tc < DM_NC.gone) { const hy = tc < DM_NC.letgo ? cy + 14 : cy + 14 - 1500 * E(clamp((tc - DM_NC.letgo) / 0.35)); if (hy > -80) dmHand(c, 1104, hy, -Math.PI / 2, { seed: 5631 }); }   // on the top-right margin, clear of the CONTRACT title
  if (tc >= DM_NC.back && tc < DM_NC.away + 0.4) { const kx = 1236, ky = DM_CT.y + DM_CT.h * 0.47, knock = k => k >= 0 && k < 0.18 ? -Math.sin(k / 0.18 * Math.PI) * 26 : 0;
    const hp = tc < DM_NC.away ? dmPath(tc, [[DM_NC.back, 1500, -260], [DM_NC.tap1 - 0.1, kx, ky - 26]]) : dmPath(tc, [[DM_NC.away, kx, ky - 26], [DM_NC.away + 0.4, 1560, -300]]);
    const kk = tc < DM_NC.away ? knock(tc - (DM_NC.tap1 - 0.09)) + knock(tc - (DM_NC.tap2 - 0.09)) + (tc > DM_NC.tap1 - 0.1 ? 26 : 0) : 0;
    dmHand(c, hp[0], hp[1] + kk, -2.2, { seed: 5634, fist: true }); }
  // Dario's hands (sweater sleeves from the bottom edge): resting; the right one traces the empty row, then goes back to rest
  dmHand(c, 560, 808, Math.PI / 2 + 0.35, { sleeve: DM_DSL, skin: DM_DSK, cuff: false, seed: 5640 });
  const rest = [1360, 808], a = [DM_CT.x + 30, DM_ROW + 6], b = [DM_CT.x + DM_CT.w - 26, DM_ROW + 6];
  const rp = dmPath(tc, [[DM_NC.tr0 - 0.3, ...rest], [DM_NC.tr0, ...a], [DM_NC.tr1, ...b], [DM_NC.lift + 0.4, ...rest]]);
  dmHand(c, rp[0], rp[1], Math.PI / 2 - 0.3, { sleeve: DM_DSL, skin: DM_DSK, cuff: false, seed: 5644 });
  cue(c, t, DM_NC.cue, 'NO RED LINES', 522, 640, { size: 48, seed: 5650 });
  swipeLabel(c, t, DM_NC.tag, 348, 240, 'FEBRUARY 24, 2026', { size: 34, seed: 5652 }); }

// ---------- hegseth: medium on the head of the table; his hands come together on the table; name tag; a slow cold nod on "Amodei" ----------
const DM_HG = { name: dmW.pete[1] + 0.03, hands: dmC + 0.24, nod: dmW.ame[1] + 0.02 };
function dmHGPts(tc) { const d = E(clamp((tc - DM_HG.hands) / 0.3)); return [[lerp(918, 946, d), lerp(648, 656, d)], [lerp(1002, 974, d), lerp(648, 656, d)]]; }
function dmHGRoom(c, t) { const tc = twos(t); let o, pts;
  dmPenta(c, t, { far: cc => { o = dmHegO(tc); pts = dmHGPts(tc); o.pose = o.pose2 = dmTwo('DM_HGH', o, pts[0], pts[1]); o = whoR(cc, 'hegseth', o, t, [['nod', DM_HG.nod, { expr: 'deadpan', D: 0.9 }]]); },
    near: cc => dmTableHands(cc, o, pts) }); }   // (the contract is at Dario's end now, out of this frame)

// ---------- hegseth_stand: his palms press the table, he stands on "ends" (Dario stays seated), a tug at his tie, he turns away ----------
const DM_HS = { prep: dmD + 0.12, up: dmW.ends[1] + 0.01, tie: dmW.threat[1] - 0.02, turn: V1('hegseth_stand') - 0.3 };
function dmHSO(tc) { const rise = E(clamp((tc - DM_HS.up) / 0.4)), dip = tc >= DM_HS.prep && tc < DM_HS.up ? 6 * E(clamp((tc - DM_HS.prep) / 0.2)) : 0;
  const y = lerp(DM_HEG[1], DM_HEG_UP, rise) + dip * (1 - rise), o = { ...dmHegO(tc, y), ...turnAt(tc, DM_HS.turn, -1, 1) }; return o; }
function dmHSPts(tc) { return tc < DM_HS.up + 0.12 ? [[928, 652], [992, 652]] : null; }
function dmHSRoom(c, t) { const tc = twos(t); let o, pts;
  dmPenta(c, t, { far: cc => { o = dmHSO(tc); pts = dmHSPts(tc);
      if (pts) o.pose = o.pose2 = dmTwo('DM_HSH', o, pts[0], pts[1]);
      else if (tc >= DM_HS.tie && tc < DM_HS.tie + 0.45) { const tp = [o.x - 4 * (o.f || 1), o.y - 0.6 * o.H]; reachPose('DM_TIE', o, 'r', tp, 'fist'); o.pose = o.pose2 = 'DM_TIE'; }
      o = whoR(cc, 'hegseth', o, t, []); },
    near: cc => { if (pts) dmTableHands(cc, o, pts); } }); }
const dmPplHS = t => { const o = dmHSO(twos(t)); return [P2(o.x, o.y, DM_HEG[2], 'hegseth')]; };

// ---------- scissors: a chain of supplier tags on the table; open scissors swoop in and hover at the link beside ANTHROPIC; they close to a hair
// from the chain on "out" and stop (they do NOT cut); the ANTHROPIC tag shivers ----------
const DM_SC = { in: dmE + 0.03, open: dmW.anth[1] + 0.02, close: dmW.anth[2] - 0.08, stop: dmW.out[1] + 0.04 };
Object.assign(DM_SC, { hover: DM_SC.stop + 0.6 });
const DM_CHY = 470, DM_TAGX = [40, 500, 960, 1420, 1880], DM_LINK = [730, DM_CHY], DM_SANG = 2.36, DM_TS = 1.5, DM_SS = 1.4;   // the chain's y, the tags' x (ANTHROPIC = 960), the link, the blades' direction
function dmTag(c, x, y, rot, anth, sd) { at(c, x, y, DM_TS, q => { q.rotate(rot);
    mshape(q, p => { p.moveTo(0, 0); p.lineTo(0, 46); }, null, { seed: sd, lw: 3 });                                  // its string
    mshape(q, p => { p.moveTo(-96, 70); p.lineTo(96, 70); p.lineTo(110, 92); p.lineTo(110, 176); p.lineTo(-110, 176); p.lineTo(-110, 92); p.closePath(); }, anth ? '#FFFFFF' : '#E9C58F', { seed: sd + 1, dx: 2, dy: 1 });
    mshape(q, p => p.arc(0, 88, 9, 0, 7), anth ? PT.woodDk : '#FFFFFF', { seed: sd + 2, dx: 0, dy: 0, lw: 2.2 });
    if (anth) mtext(q, 'ANTHROPIC', 0, 150, 38, PB.teal, { seed: sd + 3, lw: 3 });
    else for (let i = 0; i < 2; i++) mshape(q, p => { p.moveTo(-70, 126 + i * 26); p.lineTo(i ? 30 : 70, 126 + i * 26); }, null, { seed: sd + 4 + i, lw: 3, col: '#B9AE99' }); }); }
function dmChain(c) { for (let x = -40; x < 1980; x += 38) mshape(c, q => q.ellipse(x, DM_CHY, 22, 10, 0, 0, 7), null, { seed: 5660 + ((x / 34) | 0) % 7, lw: 5, col: '#8E949E' }); }
// scissors: pivot (x, y), blades along `ang`, opened by `op` (radians between the blades), s its scale; o.shadow: a soft shadow under them
function dmScissors(c, x, y, ang, op, s = 1, o = {}) { at(c, x, y, s, q => { q.rotate(ang);
    for (const k of [-1, 1]) { q.save(); q.rotate(k * op / 2);
      if (o.shadow) { q.fillStyle = 'rgba(40,30,30,0.22)'; q.beginPath(); q.moveTo(-10, -14); q.lineTo(300, -2); q.lineTo(300, 6); q.lineTo(-10, 12); q.closePath(); q.fill(); q.beginPath(); q.ellipse(-150, 0, 44, 30, 0, 0, 7); q.fill(); }
      else { mshape(q, p => { p.moveTo(-10, -14); p.lineTo(300, k > 0 ? -2 : 2); p.lineTo(300, k > 0 ? 6 : -6); p.lineTo(-10, 12); p.closePath(); }, '#C9CED6', { seed: 5670 + (k > 0), dx: 1, dy: 1, lw: 2.8 });
        mshape(q, p => capsule(p, -6, 0, -104, 0, 9, 9), '#C9CED6', { seed: 5672 + (k > 0), dx: 1, dy: 1, lw: 2.6 });
        mshape(q, p => p.ellipse(-150, 0, 46, 32, 0, 0, 7), PB.coral, { seed: 5674 + (k > 0), dx: 1, dy: 1, lw: 2.8 });
        mshape(q, p => p.ellipse(-150, 0, 26, 15, 0, 0, 7), PT.woodDk, { seed: 5676 + (k > 0), dx: 1, dy: 1, lw: 2.4 }); }
      q.restore(); }
    if (!o.shadow) mshape(q, p => p.arc(0, 0, 10, 0, 7), '#8E949E', { seed: 5678, dx: 0, dy: 0, lw: 2.4 }); }); }
function dmScOpen(tc) { if (tc < DM_SC.open) return 0.18; if (tc < DM_SC.close) return lerp(0.18, 0.72, snap(tc, DM_SC.open, 0.2));
  if (tc < DM_SC.hover) return lerp(0.72, 0.24, E(clamp((tc - DM_SC.close) / (DM_SC.stop - DM_SC.close)))); return lerp(0.24, 0.36, E(clamp((tc - DM_SC.hover) / 0.3))); }
function dmScissorsIns(c, t) { const tc = twos(t); deskTop(c, PT.woodDk, 5680);
  dmChain(c); DM_TAGX.forEach((x, i) => { const anth = i === 2, sh = anth && tc >= DM_SC.stop ? 0.05 * Math.exp(-5 * (tc - DM_SC.stop)) * Math.sin((tc - DM_SC.stop) * 26) : 0;
    dmTag(c, x, DM_CHY, (i - 2) * 0.03 + sh, anth, 5690 + i * 8); });
  // the scissors: in from the top right, then hovering with the link between the blades (bob), never cutting
  const d = 260, ca = Math.cos(DM_SANG), sa = Math.sin(DM_SANG), hx = DM_LINK[0] - ca * d, hy = DM_LINK[1] - sa * d, u = snapOut(clamp((tc - DM_SC.in) / 0.32));
  const px = lerp(1900, hx, u), py = lerp(-260, hy, u) + Math.sin(tc * 3.2) * 4 * u, op = dmScOpen(tc);
  dmScissors(c, px + 30, py + 46, DM_SANG, op, DM_SS, { shadow: true }); dmScissors(c, px, py, DM_SANG, op, DM_SS); }

// ---------- letter: Dario's office (day), at his desk; he draws the letter to him, takes the pen, writes, signs, sets the pen down (the big beat),
// one quiet breath, slides the letter away; TWO DAYS LATER; NO ----------
const DM_L = { tag: dmW.two[1] + 0.02, pull: dmF + 0.5, pen: dmF + 1.05, w0: dmW.still[1] + 0.05, cue: dmW.no2[1] + 0.02, s0: dmW.inw[1] + 0.04, s1: dmW.writing[2] - 0.1,
  down: dmW.writing[2] + 0.45, push: dmW.these[1] + 0.05 };
Object.assign(DM_L, { w1: DM_L.cue - 0.12, breath: DM_L.down + 0.1, fold: DM_L.push + 0.7 });
const DM_DK = { x: 1200, w: 460, top: 762, bot: 960 }, DM_LD = [1196, 920, 450];    // the desk (front panel), Dario seated behind it (feet hidden)
const DM_LET = { x: 1150, y: 750, w: 180, h: 26 };
const dmSig = (bx, by, u) => [bx + 94 + u * 50, by + 13 - Math.sin(u * 19) * 2.5 - Math.sin(u * 7) * 1.5];   // the signature (inside the sheet, right of row 3)                                   // the letter lying on the desk's top edge (centre x, y; size)
const dmLetX = tc => tc < DM_L.pull ? DM_LET.x + 120 : tc < DM_L.push ? lerp(DM_LET.x + 120, DM_LET.x, E(clamp((tc - DM_L.pull) / 0.35))) : lerp(DM_LET.x, DM_LET.x + 70, E(clamp((tc - DM_L.push) / 0.4)));
// the pen's tip along the letter: body lines (w0..w1), the signature (s0..s1), then down on the desk at the right (down), then lying there
function dmPenTip(tc, lx) { const x0 = lx - DM_LET.w / 2 + 18, y0 = DM_LET.y - 6, rest = [lx + 140, DM_LET.y + 4];
  if (tc < DM_L.pen) return { p: [DM_LET.x + 260, DM_LET.y + 4], held: false };
  if (tc < DM_L.w0) return { p: dmPath(tc, [[DM_L.pen, DM_LET.x + 260, DM_LET.y + 4], [DM_L.w0, x0, y0 - 2]]), held: true };
  if (tc < DM_L.w1) { const u = (tc - DM_L.w0) / (DM_L.w1 - DM_L.w0), row = Math.min(2, Math.floor(u * 3)), k = u * 3 - row; return { p: [x0 + k * (row === 2 ? 90 : 140), y0 + row * 6 + Math.sin(k * 40) * 1.5], held: true }; }
  if (tc < DM_L.s0) return { p: dmPath(tc, [[DM_L.w1, x0 + 90, y0 + 12], [DM_L.s0, ...dmSig(x0, y0 - 2, 0)]]), held: true };
  if (tc < DM_L.s1) return { p: dmSig(x0, y0 - 2, (tc - DM_L.s0) / (DM_L.s1 - DM_L.s0)), held: true };
  if (tc < DM_L.down) return { p: dmPath(tc, [[DM_L.s1, ...dmSig(x0, y0 - 2, 1)], [DM_L.down, rest[0], rest[1]]]), held: true };
  return { p: rest, held: tc < DM_L.down + 0.3 }; }
function dmLetter(c, tc, lx) { const { y, w, h } = DM_LET, x0 = lx - w / 2;
  mshape(c, q => { q.moveTo(x0 + 10, y - h / 2); q.lineTo(x0 + w - 10, y - h / 2); q.lineTo(x0 + w, y + h / 2); q.lineTo(x0, y + h / 2); q.closePath(); }, '#FFFFFF', { seed: 5700, dx: 1, dy: 1, lw: 2.2 });
  // what is written so far (body lines, then the signature), drawn as the pen goes
  const bx = x0 + 18, by = y - 8; if (tc >= DM_L.w0) { const u = clamp((tc - DM_L.w0) / (DM_L.w1 - DM_L.w0)); for (let r = 0; r < 3; r++) { const k = clamp(u * 3 - r); if (k > 0) strokePart(c, [[bx, by + r * 6], [bx + (r === 2 ? 90 : 140), by + r * 6]], k, '#6E6A72', 2); } }
  if (tc >= DM_L.s0) { const P = []; for (let i = 0; i <= 30; i++) { const u = i / 30; P.push(dmSig(bx, by, u)); } strokePart(c, P, clamp((tc - DM_L.s0) / (DM_L.s1 - DM_L.s0)), PB.ink, 2.6); } }
function dmPen(c, tip, ang) { at(c, tip[0], tip[1], 1, q => { q.rotate(ang); mshape(q, p => { p.moveTo(0, 0); p.lineTo(10, -4); p.lineTo(10, 4); p.closePath(); }, PB.ink, { seed: 5710, dx: 0, dy: 0, lw: 1.6 });
    mshape(q, p => rrect(p, 9, -5, 62, 10, 4), PB.teal, { seed: 5711, dx: 1, dy: 0, lw: 2 }); }); }
function dmDarL(tc, pen) { const o = { x: DM_LD[0], y: DM_LD[1], H: DM_LD[2], f: 1, look: 0.25, expr: 'deadpan', pose: 'hang', pose2: 'hang', pb: 1 };
  const lx = dmLetX(tc), lp = tc < DM_L.pull ? [lx - 70, DM_LET.y + 2] : [lx - 80, DM_LET.y + 2];   // the left hand holds the letter's left end
  const rp = tc >= DM_L.fold ? [lx - 20, DM_LET.y + 8] : pen.held ? [pen.p[0] + 22, pen.p[1] - 20] : tc < DM_L.pen - 0.3 ? [DM_LD[0] + 70, DM_LET.y + 10] : dmPath(tc, [[DM_L.pen - 0.3, DM_LD[0] + 70, DM_LET.y + 10], [DM_L.pen, pen.p[0] + 22, pen.p[1] - 20]]);
  const lpp = tc >= DM_L.push && tc < DM_L.fold ? [lx - 80, DM_LET.y + 2] : lp;
  o.pose = o.pose2 = dmTwo('DM_LH', o, lpp, rp, 'fist'); return o; }
function dmLetterNear(c, t) { const tc = twos(t), pen = dmPenTip(tc, dmLetX(tc));
  releasePedestal(c, ...BRK.button, 0.9 + 0.1 * Math.sin(tc * 5)); lever(c, ...BRK.lever, 0, { L: BRK.L });
  PROPS.desk(c, DM_DK.x, DM_DK.bot, { w: DM_DK.w, h: DM_DK.bot - DM_DK.top, col: PB.marigold, seed: 5720 });
  // him, clipped at the desk's top edge (his hands rest on it)
  c.save(); c.beginPath(); c.rect(0, 0, W, DM_DK.top + 12); c.clip(); const o = whoR(c, 'dario', dmDarL(tc, pen), t, [['slump', DM_L.breath, { D: 1.3 }]]); c.restore();
  dmLetter(c, tc, dmLetX(tc)); PROPS.mug(c, DM_DK.x + 170, DM_DK.top, { seed: 5722 });
  dmPen(c, pen.p, pen.held ? -0.9 : -0.08);
  if (castOn('dario') && pen.held) { const [hx, hy] = handOf('dario', o, 'r'); mshape(c, q => q.ellipse(hx, hy, 14, 12, 0, 0, 7), DM_DSK, { seed: 5724, dx: 1, dy: 1, lw: 2.2 }); } }
function dmLetterRoom(c, t) { officeView(c, t, { near: cc => dmLetterNear(cc, t) }, { desks: [], steam: false });
  swipeLabel(c, t, DM_L.tag, 1004, 900, 'TWO DAYS LATER', { size: 30, seed: 5730 });
  cue(c, t, DM_L.cue, 'NO', 1010, 480, { size: 90, seed: 5732 }); }
const dmPplL = () => [P2(...DM_LD, 'dario')];

// ---------- quote_dario: the quote card (Part 4's reply-card style) slides onto his desk; Dario's key words write on ----------
const DM_Q = { slide: dmG + 0.02, l1: dmW.not[1] + 0.02 };
Object.assign(DM_Q, { pin: DM_Q.slide + 0.3, l2: DM_Q.l1 + 0.46, l3: DM_Q.l1 + 0.94, under: DM_Q.l1 + 1.52 });
const DM_QC = { x: 470, y: 230, w: 980, h: 580 }, DM_QL = [[DM_Q.l1, 'DO NOT CHANGE', 84, null], [DM_Q.l2, 'OUR POSITION', 84, null], [DM_Q.l3, 'IN GOOD CONSCIENCE', 84, PB.coral]];
function dmCard(c, t) { const d = t - DM_Q.slide; if (d < 0) return; const off = (1 - snapOut(clamp(d / 0.3))) * 1200, rot = 0.025 * (1 - clamp(d / 0.3)), { x, y, w, h } = DM_QC;
  c.save(); c.translate(x + w / 2 + off, y + h / 2); c.rotate(rot); c.translate(-w / 2, -h / 2);
  mshape(c, q => q.rect(0, 0, w, h), '#FFFDF6', { seed: 5740, dx: 3, dy: 2, lw: 3.4 });
  mshape(c, q => q.rect(0, 0, w, 70), PB.teal, { seed: 5741, dx: 2, dy: 1, lw: 3 });
  c.save(); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(34 + i * 30, 35, 8, 0, 7); c.fill(); } c.restore();
  mtext(c, 'DARIO AMODEI, FEBRUARY 2026', w / 2 + 50, 48, 36, '#FFFFFF', { seed: 5742 });
  const LX = 70; DM_QL.forEach(([t0, s, size, col], i) => writeOn(c, t, t0, s, LX, 190 + i * 130, size, col, { rate: 34, align: 'left', seed: 5744 + i * 2 }));
  if (t >= DM_Q.under) { c.save(); c.font = '84px "Marker Felt"'; const uw = c.measureText('IN GOOD CONSCIENCE').width; c.restore(); underlineOn(c, t, DM_Q.under, LX - 4, LX + uw + 8, 190 + 2 * 130 + 24, { col: PB.coral, lw: 8, seed: 5750 }); }
  c.restore();
  if (t >= DM_Q.pin) { const k = pop(clamp((t - DM_Q.pin) / 0.2)); c.save(); c.translate(x + w / 2, y + 10); c.scale(k, k); mshape(c, q => q.arc(0, 0, 16, 0, 7), PB.coral, { seed: 5752, dx: 1, dy: 1, lw: 2.6 }); c.restore(); } }

// ---------- the views ----------
Object.assign(VIEWS, {
  // wide down the long table: Hegseth at the head, Dario big in the near-left foreground; Hegseth's hands land on the contract and push it forward (no tag: the wall's panels are busy)
  table_long: { mv: { a: [1.0, 960, 560], b: [1.1, 940, 530], ots: { key: 'dario', side: 'l', s: 0.9 } },   // final-watch fix 1 Dec: Dario from behind, as in F's reverse (same camera direction)
  ppl: dmPplTL,
    draw: (c, t) => dmTLRoom(c, t) },
  // insert on the table (hand-held): the contract slides down to Dario's hands (jolt on landing); NO RED LINES; his fingertip runs the empty row; the date
  new_contract: { mv: { ...MOVE.hand([DM_NCZ, 960, 540], { hand: 1.4 }), hits: [[DM_NC.land, 5]] }, draw: (c, t) => dmContractIns(c, t) },
  // medium on the head of the table, rising slowly (level): his hands come together, PETE HEGSETH, DEFENSE SECRETARY, a slow nod on "Amodei"
  hegseth: { mv: LEVEL.low([1.8, 990, 560]), ppl: () => [P2(...DM_HEG, 'hegseth')],
    draw: (c, t) => { dmHGRoom(c, t); swipeLabel(c, t, DM_HG.name, 640, 820, 'PETE HEGSETH, DEFENSE SECRETARY', { size: 28, seed: 5762 }); } },
  // a looser view of the table (Dario back in the foreground), lifting with Hegseth as he stands on "ends"; Dario stays seated
  hegseth_stand: { mv: { a: [1.45, 790, 548], b: [1.41, 790, 542], ots: { key: 'dario', side: 'l', s: 0.9 } }, ppl: dmPplHS, draw: (c, t) => dmHSRoom(c, t) },
  // close on the table: the chain of supplier tags; the scissors hover at the link beside ANTHROPIC, close to a hair from it and stop
  scissors: { mv: { a: [1.0, 960, 540], b: [1.12, 860, 560] }, draw: (c, t) => dmScissorsIns(c, t) },
  // Dario's office (day): he signs a short letter at his desk; TWO DAYS LATER; NO; the frame jolts as the pen is set down
  letter: { mv: { ...MOVE.push([1.6, 1220, 700]), hits: [[DM_L.down, 4]] }, ppl: dmPplL, draw: (c, t) => dmLetterRoom(c, t) },
  // the quote card on his desk: DO NOT CHANGE / OUR POSITION / IN GOOD CONSCIENCE (underlined), DARIO AMODEI, FEBRUARY 2026
  quote_dario: { mv: MOVE.push([1.0, 960, 530]), draw: (c, t) => { deskTop(c, hexMix(PB.marigold, '#FFFFFF', 0.3), 5770); dmCard(c, t); } } });

// ---------- sounds ----------
// The Pentagon room's bed from table_long to the end of scissors (never restarted at a cut); the office bed (part level) over letter only.
BEDS.push(['office-ambience', dmA, V1('scissors'), bedGain('office-ambience', -37), { lp: 900 }]);
BEDS.push(['office-ambience', dmF, V1('letter'), bedGain('office-ambience', -34)]);
// Big beat: the signature's last stroke (pen-signing) and the pen set down in the gap after "writing." (118.77 -> 119.48): DM_L.down ~118.81 s,
// anchor wood-hard-hit + a dry drum-impact-subtle under it + a camera jolt; Dario's one quiet breath (vox-sigh) follows in the same gap.
EVENT_BLOCKS.push((add, ev, S) => {
  // table_long: his hands land on the contract, he pushes it forward
  add(DM_TL.hands, 'paper-flick', -24); add(DM_TL.push, 'paper-slide', -22);
  // new_contract: the slide, the landing (jolt), the hand away, NO RED LINES, the fingertip on the paper + its run, the lift, the date, the knocks
  add(DM_NC.slide, 'paper-slide', -12); add(DM_NC.slide + 0.02, 'whoosh-air', -28); add(DM_NC.land, 'drum-impact-subtle', -14); add(DM_NC.land + 0.005, 'wood-hard-hit', dmLv('wood-hard-hit', -28));
  add(DM_NC.letgo, 'sweep-small', -28); ev.push(...cueEvents([{ t: DM_NC.cue, kind: 'slap' }]));
  add(DM_NC.tr0, 'paper-flick', -30); add(DM_NC.tr0 + 0.05, 'paper-slide', -32); add(DM_NC.lift, 'sweep-small', -32);
  add(DM_NC.tag, S.write, -20); add(DM_NC.tag + 0.12, S.badge, -14); add(DM_NC.back, 'whoosh-air', -30);
  add(DM_NC.tap1, 'wood-hard-hit', dmLv('wood-hard-hit', -30)); add(DM_NC.tap2, 'wood-hard-hit', dmLv('wood-hard-hit', -30)); add(DM_NC.away, 'sweep-small', -30);
  // hegseth: the name tag, his hands on the table, the nod
  add(DM_HG.name, S.write, -20); add(DM_HG.name + 0.12, S.badge, -14); add(DM_HG.hands + 0.25, 'wood-hard-hit', dmLv('wood-hard-hit', -34)); add(DM_HG.nod, 'sweep-small', -32);
  // hegseth_stand: palms press, he stands (the chair pushed back), the tie, he turns away
  add(DM_HS.prep, 'wood-hard-hit', dmLv('wood-hard-hit', -32)); add(DM_HS.up, 'sweep-small', -24); add(DM_HS.up + 0.08, S.step, -28);
  add(DM_HS.tie, 'sweep-small', -30); add(DM_HS.turn, S.step, -24);
  // scissors: in, the blades open, they close to a hair from the chain and stop (a tick, the chain jingles), the hover
  add(DM_SC.in, 'whoosh-air', -22); add(DM_SC.open, 'metal-tap-pin', dmLv('metal-tap-pin', -24)); add(DM_SC.open + 0.01, 'quick-swoosh-accent', -28);
  add(DM_SC.stop, 'metal-tap-pin', dmLv('metal-tap-pin', -28)); add(DM_SC.stop + 0.03, 'keys-moving', dmLv('keys-moving', -32)); add(DM_SC.hover, 'metal-tap-pin', dmLv('metal-tap-pin', -36));
  // letter: TWO DAYS LATER, the letter drawn in, the pen taken, writing, NO, the signature, THE PEN DOWN (big beat), the breath, the letter slid away, hands fold
  add(DM_L.tag, S.write, -20); add(DM_L.tag + 0.12, S.badge, -14); add(DM_L.pull, 'paper-slide', -20); add(DM_L.pen, PROP_SND.grab, -28); add(DM_L.pen + 0.03, 'metal-tap-pin', dmLv('metal-tap-pin', -36));
  add(DM_L.w0, 'pen-writing', -20); ev.push(...cueEvents([{ t: DM_L.cue, kind: 'slap' }])); add(DM_L.s0, 'pen-signing', -12);
  add(DM_L.down, 'wood-hard-hit', dmLv('wood-hard-hit', -18)); add(DM_L.down + 0.005, 'drum-impact-subtle', -10);
  add(DM_L.breath, 'vox-sigh', voxGain('vox-sigh', -32)); add(DM_L.push, 'paper-slide', -18); add(DM_L.fold, 'sweep-small', -30);
  // quote_dario: the card slides in, the pin, each line writes on, the underline
  add(DM_Q.slide, 'paper-slide', -16); add(DM_Q.pin, 'metal-tap-pin', -22); DM_QL.forEach(([t0]) => add(t0, S.write, -16)); add(DM_Q.under, S.write, -14);
});

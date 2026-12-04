// Part 5 block D: RAID (slide:paper_slide .. review_memo), script shot a5_raid ({serious}, {aim: dread}), script v2.3 / Kai's final voice.
// Edit ONLY this file for these views; every top-level name starts with ra. Part 4's newsroom (p4_hack.js `hk`, copied here under `ra`):
// the kit's `newsroom` place, the same generic newsreader (raNR = hkNR's look), the same light news-desk top for the top-down inserts.
// {serious}: no host, no gag, no comic acting, no emotion sounds. No picture of the raid and no people from it: the maps are plain news
// graphics on the studio's big screen (sketchy coasts, Venezuela outlined, a dotted line across the Caribbean; no flags, no seals).
// No mastheads or logos: WALL STREET JOURNAL, PALANTIR, ANTHROPIC, FOX NEWS are plain-word tags; the newspaper's headline is blurred scribble.
//   paper_slide  top-down on the news desk: her hand slides a folded newspaper in on "In February" (FEBRUARY 2026 on "February",
//                WALL STREET JOURNAL on "Wall"); on "reports" she unfolds it: more scribble columns and a small plain map box.
//   map_ven2     medium (slow pan): she turns to the screen; a plain map of the Caribbean; a dotted line draws from the top (north)
//                across the sea on "operation" .. "seized", a ring pulses where it ends.
//   map_ven      close on the screen: Venezuela outlined in coral on the cut ("Venezuela's"), REPORTED on "president", a pin and the
//                name NICOLÁS MADURO on "Nicolás"; on "Claude" a small chat-window icon travels down the dotted line to the pin.
//   contractor   medium (slow pan): the map dims; a chat icon, a line to an office block (PALANTIR on "Palantir"), a line on to a
//                military base (fence, plain grey flag); she turns back to us on "Anthropic".
//   no_comment   top-down on the news desk: her hand slides a card in; ANTHROPIC tag; NO COMMENT writes on "won't comment",
//                ANY USE MUST / FOLLOW OUR POLICIES on the words; on "No report" her hand slides the card aside.
//   two_lines    top-down on the Pentagon table (block C's inserts: deskTop PT.woodDk): the two red-line cards, whole, X on each icon
//                (as C left them); a grey-sleeved finger traces each card's edge on "either of those lines." (a teal trail that
//                fades: the edges are unbroken); on "Pentagon official" a memo slides up into the bottom of the frame; the finger
//                taps it twice on "questions".
//   review_memo  top-down: the memo whole; FOX NEWS · PENTAGON OFFICIAL; REAL CONCERNS on "real"; a hand inks a rubber stamp on a pad
//                ("The Pentagon says"), hovers it over the memo, lifts it on "under", and slams UNDER REVIEW in the pause after
//                "review." (the block's big beat; the camera jolts). END: the memo stamped UNDER REVIEW, the stamp lifting away.

// ---------- the voice: every time below comes from these words ----------
const raA = 'a5_raid';
const raIn = wd('In', V0('paper_slide') - 0.1)[1], raFeb = wd('February,', raIn)[1], raWall = wd('Wall', raFeb)[1], raRep = wd('reports', raWall)[1];
const raOper = wd('operation', raRep)[1], raSeized = wd('seized', raOper)[1], raPres = wd('president,', raSeized)[1];
const raNic = wd('Nicolás', raPres)[1], raClaude = wd('Claude', raNic)[1];
const raThrough = wd('through', raClaude)[1], raContr = wd('contractor', raThrough)[1], raPal = wd('Palantir.', raContr)[1];
const raAnt = wd('Anthropic', raPal)[1], raCom = wd("won't", raAnt)[1], raComE = wd('comment,', raCom)[2];
const raAny = wd('any', raCom)[1], raFollow = wd('follow', raAny)[1], raPolE = wd('policies.', raFollow)[2];
const raNo = wd('No', raPolE)[1], raRaid = wd('raid', raNo)[1], raEither = wd('either', raNo)[1], raLinesE = wd('lines.', raEither)[2];
const raBut = wd('But', raLinesE)[1], raPent = wd('Pentagon', raBut)[1], raQs = wd('questions', raPent)[1];
const raReal = wd('real', raQs)[1], raThe = wd('The', raReal)[1], raUnder = wd('under', raThe)[1], raRevE = wd('review.', raUnder)[2];

const raK = {
  push: raIn - 0.05, febTag: raFeb + 0.02, wsjTag: raWall + 0.01, reach: raRep - 0.22, unfold: raRep, letgo: raRep + 0.36,      // paper_slide
  turn1: V0('map_ven2') + 0.06, dots: raOper, dotsE: raSeized + 0.05, ring: raSeized + 0.1,                                     // map_ven2
  outline: V0('map_ven') + 0.03, rep: raPres + 0.04, pin: raNic, chat: raClaude, chatGo: raClaude + 0.1, chatE: raClaude + 0.95,  // map_ven
  dim: V0('contractor') + 0.01, c1: V0('contractor') + 0.05, l1: V0('contractor') + 0.1, office: raContr, palTag: raPal + 0.02,     // contractor
  l2: raPal + 0.3, base: raPal + 0.72, back: raAnt + 0.04,
  card: V0('no_comment') + 0.02, antTag: V0('no_comment') + 0.08, noCom: raCom + 0.02, w2: raAny, w3: raFollow,                  // no_comment
  fing: raNo, under0: raNo + 0.3,
  tr1: V0('two_lines') + 0.04, tr2: V0('two_lines') + 0.66, trE: V0('two_lines') + 1.22,                    // two_lines
  withdraw: raBut, memo: raPent, tap1: raQs + 0.02, tap2: raQs + 0.27,
  foxTag: V0('review_memo') + 0.05, cue: raReal, enter: raThe - 0.65, pad: raThe + 0.06, lift: raThe + 0.34,                      // review_memo
  over: raThe + 1.2, rise: raUnder, slam: raRevE + 0.01, away: raRevE + 0.04, exit: V1('review_memo') - 0.62 };

// ---------- the newsreader (Part 4's hkNR look, generic) ----------
Object.assign(CAST, { raNR: { skin: '#E8B894', hair: '#5A3A2A', top: '#3C4A6B', tie: '#F7B32B', legs: '#3C4A6B' } });
Object.assign(CASTDEF, { raNR: { outfit: 'suit', hair: 'bun', build: 'petite' } });
SEED.raNR = 4801;
const RA_NR = [1030, 915, 480], RA_STACK = [1005, 646];
function raNRo(t) { const tc = twos(t);
  let f = 1, look = 0.35;
  if (tc >= raK.turn1 && tc < raK.back) { f = -1; look = -0.45; }                              // turned to the screen through the map views
  const sq = t0 => tc >= t0 && tc < t0 + 0.1 ? 0.96 : 1;                                      // a 0.1 s squash sells each turn
  const expr = tc >= raK.back ? 'worried' : 'deadpan';
  const o = { x: RA_NR[0], y: RA_NR[1], H: RA_NR[2], f, look, syR: Math.min(sq(raK.turn1), sq(raK.back)), expr, build: 'petite' };
  const [sx, sy0] = RA_STACK;
  reachPose('ra_nrL', o, 'l', [sx - 52, sy0 - 14], 'open', 'hang'); reachPose('ra_nr2', o, 'r', [sx + 52, sy0 - 14], 'open', 'ra_nrL');
  return { ...o, pose: 'ra_nr2', pose2: undefined, pb: 1 }; }
const raNRon = () => castOn('raNR');
function raNRfar(c, t) { if (raNRon()) castFig(c, 'raNR', raNRo(t), SEED.raNR, twos(t)); }
function raNRnear(c, t) { PROPS.papers(c, RA_STACK[0], RA_STACK[1], { n: 3, seed: 4810 });
  if (!raNRon()) return; const o = raNRo(t), hl = handOf('raNR', o, 'l'), hr = handOf('raNR', o, 'r');
  c.save(); c.beginPath(); c.arc(hl[0], hl[1], 30, 0, 7); c.moveTo(hr[0] + 30, hr[1]); c.arc(hr[0], hr[1], 30, 0, 7); c.clip(); castFig(c, 'raNR', o, SEED.raNR, twos(t)); c.restore(); }
const raNRP = () => [RA_NR[0], RA_NR[1], RA_NR[2], 'raNR'];

// ---------- the room (Part 4's newsroom: the wall painted back over the place's ON AIR box, which sat under the counter) ----------
function raWallPatch(c, t) { const { x0, x1, top, hz } = ROOM; c.save(); c.beginPath(); c.rect(1300, top + 1, 420, 140); c.clip();
  mshape(c, q => q.rect(x0, top, x1 - x0, hz - top), PT.sea, { seed: 800, dx: 9 });
  c.fillStyle = 'rgba(255,255,255,0.28)'; for (let x = x0; x < x1; x += 72) c.fillRect(x, top, 30, hz - top);
  PROPS.monitorWall(c, 1270, 280, 3, 2, 150, 100, t, { seed: 803 }); c.restore(); }
const RA_O = { extras: false, onAir: false, ticker: 'WORLD  ·  AMERICAS  ·  TECH', tag: 'LATEST' };
function raRoom(c, t) { drawPlace(c, 'newsroom', t, { ...RA_O, draw: raTV(t) }, { far: cc => { raWallPatch(cc, t); raNRfar(cc, t); }, near: cc => raNRnear(cc, t) }); }

// ---------- the map on the big screen (its own 1900 x 486 canvas, as Part 4's footage) ----------
// Plain sketchy coasts (x = 1219 + (lon + 92) * 20, y = (27 - lat) * 20, rounded by hand). The close view (map_ven) sees canvas x 1219-1900,
// y 0-449, so Venezuela, the pin, the name and REPORTED all sit there; the left part is open Pacific (the contractor diagram goes there).
const RA_CW = 1900, RA_CH = 486, RA_SEA = '#1B2436', RA_LAND = '#3E5A73', RA_COAST = '#8FB2C9', RA_RED = '#E8483A';
const raTV = t => (c, x, y, w, h) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); c.scale(w / RA_CW, h / RA_CH); raPic(c, t); c.restore(); };
const RA_MAIN = [[860, -10], [1110, 18], [1132, 100], [1162, 162], [1240, 178], [1282, 122], [1324, 116], [1302, 200], [1342, 222], [1394, 242], [1388, 300],
  [1440, 350], [1474, 362], [1522, 348], [1552, 330], [1584, 314], [1616, 290], [1632, 312], [1644, 332], [1664, 306], [1680, 300], [1702, 326], [1760, 332],
  [1806, 334], [1840, 348], [1872, 380], [1910, 398], [1910, 496], [1500, 496], [1470, 420], [1448, 392], [1386, 330], [1320, 292], [1240, 262], [1160, 226],
  [1060, 190], [960, 150], [900, 90]];
const RA_ISL = [[[1352, 102], [1400, 86], [1470, 96], [1540, 116], [1578, 132], [1562, 144], [1490, 130], [1420, 114], [1366, 112]],   // Cuba
  [[1574, 150], [1620, 140], [1692, 152], [1682, 172], [1622, 180], [1580, 170]],                                                    // Hispaniola
  [[1404, -10], [1474, -10], [1464, 28], [1446, 50], [1428, 30]]];                                                                   // Florida
const RA_DOTS = [[1500, 176, 16, 9], [1730, 178, 18, 7], [1808, 196, 6, 6], [1816, 226, 6, 6], [1824, 256, 6, 6], [1828, 286, 6, 6]];
// Venezuela (its coast from the Guajira to the east, then the canvas bottom, then the border with Colombia)
const RA_VEN = [[1616, 290], [1632, 312], [1644, 332], [1664, 306], [1680, 300], [1702, 326], [1760, 332], [1806, 334], [1840, 348], [1872, 380],
  [1886, 420], [1890, 486], [1650, 486], [1640, 430], [1606, 372], [1600, 330], [1616, 290]];
const RA_CCS = [1721, 340];                                                     // the pin (on the coast)
const RA_DL = { a: [1436, 4], q: [1600, 150], b: [RA_CCS[0], RA_CCS[1] - 10] };   // the dotted line (north -> the pin)
const raQ = p => { const { a, q, b } = RA_DL, u = 1 - p; return [u * u * a[0] + 2 * u * p * q[0] + p * p * b[0], u * u * a[1] + 2 * u * p * q[1] + p * p * b[1]]; };
function raBlob(c, P, fill, sd, o = {}) { mshape(c, q => { q.moveTo((P[0][0] + P[P.length - 1][0]) / 2, (P[0][1] + P[P.length - 1][1]) / 2);
    for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length]; q.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } q.closePath(); },
  fill, { seed: sd, dx: 0, dy: 0, lw: o.lw || 3, ink: o.ink || RA_COAST }); }
function raGlow(c, x, y, r, col) { c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
// a small chat-window icon (white, lavender title bar, two grey lines), centred at (x, y), s its scale (70 x 52 at 1)
function raChatIcon(c, x, y, s, sd) { at(c, x, y, s, q => { mshape(q, p => rrect(p, -35, -26, 70, 52, 8), '#FFFFFF', { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  mshape(q, p => rrect(p, -35, -26, 70, 15, 6), PB.lavender, { seed: sd + 1, dx: 1, dy: 1, lw: 2 });
  q.fillStyle = '#9AA3B0'; q.fillRect(-24, -2, 40, 5); q.fillRect(-24, 10, 28, 5); }); }
function raPic(c, t) { const tc = twos(t); c.fillStyle = RA_SEA; c.fillRect(0, 0, RA_CW, RA_CH);
  c.save(); c.strokeStyle = 'rgba(143,178,201,0.18)'; c.lineWidth = 2; for (let x = 120; x < RA_CW; x += 200) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, RA_CH); c.stroke(); }
  for (let y = 60; y < RA_CH; y += 140) { c.beginPath(); c.moveTo(0, y); c.lineTo(RA_CW, y); c.stroke(); } c.restore();
  raBlob(c, RA_MAIN, RA_LAND, 5600); RA_ISL.forEach((P, i) => raBlob(c, P, RA_LAND, 5601 + i));
  RA_DOTS.forEach(([x, y, rx, ry], i) => mshape(c, q => q.ellipse(x, y, rx, ry, 0, 0, 7), RA_LAND, { seed: 5605 + i, dx: 0, dy: 0, lw: 2.4, ink: RA_COAST }));
  // Venezuela, outlined in coral from map_ven's cut (a soft coral fill comes up under the line)
  if (t >= raK.outline) { const p = E(clamp((t - raK.outline) / 0.45)); c.save(); c.globalAlpha = 0.28 * p; c.fillStyle = RA_RED; c.beginPath(); RA_VEN.forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); c.restore();
    strokePart(c, densify(RA_VEN, 6), p, RA_RED, 7); }
  // the dotted line: draws on from "operation" to "seized"; a ring pulses where it ends
  const dp = clamp((tc - raK.dots) / (raK.dotsE - raK.dots));
  if (dp > 0) { for (let k = 0; k <= 18; k++) { const u0 = k / 18, u1 = u0 + 0.004; if (u0 > dp) break; const A = raQ(u0), B = raQ(Math.min(u1, 1));
      c.save(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); c.restore(); }
    if (dp < 1) { const H = raQ(dp); mshape(c, q => q.arc(H[0], H[1], 9, 0, 7), RA_RED, { seed: 5610, dx: 0, dy: 0, lw: 2 }); } }
  if (t >= raK.ring) { const d = t - raK.ring; if (d < 0.9) { c.save(); c.globalAlpha = 1 - d / 0.9; c.strokeStyle = RA_RED; c.lineWidth = 6; c.beginPath(); c.arc(RA_CCS[0], RA_CCS[1] - 10, 14 + d * 70, 0, 7); c.stroke(); c.restore(); }
    raGlow(c, RA_CCS[0], RA_CCS[1] - 10, 40, 'rgba(232,72,58,0.7)'); }
  // REPORTED (top right of the picture, open sea), from "president"
  if (t >= raK.rep) { const sl = E(clamp((t - raK.rep) / 0.2)); c.save(); c.translate(lerp(360, 0, sl), 0);
    mshape(c, q => q.rect(1580, 22, 290, 72), RA_RED, { seed: 5612, dx: 3, dy: 2, lw: 3 }); mtext(c, 'REPORTED', 1725, 74, 46, '#FFFFFF', { seed: 5613 }); c.restore(); }
  // the pin and the name, from "Nicolás"
  if (t >= raK.pin) { const k = pop(since(t, raK.pin, 0.3)); at(c, RA_CCS[0], RA_CCS[1], k, q => { mshape(q, p => { p.moveTo(0, 0); p.lineTo(-11, -26); p.lineTo(11, -26); p.closePath(); }, RA_RED, { seed: 5614, dx: 0, dy: 0, lw: 2.4 });
      mshape(q, p => p.arc(0, -32, 15, 0, 7), RA_RED, { seed: 5615, dx: 0, dy: 0, lw: 2.4 }); q.fillStyle = '#FFFFFF'; q.beginPath(); q.arc(0, -32, 5, 0, 7); q.fill(); });
    const n = pop(since(t, raK.pin + 0.08, 0.3)); if (n > 0) at(c, 1560, 238, n, q => { mshape(q, p => { p.moveTo(110, 30); p.lineTo(150, 62); }, null, { seed: 5616, lw: 3, col: '#FFFFFF' });
      mshape(q, p => rrect(p, -150, -32, 300, 62, 10), '#FFFFFF', { seed: 5617, dx: 2, dy: 1, lw: 2.4 }); mtext(q, 'NICOLÁS MADURO', 0, 13, 36, PB.ink, { seed: 5618 }); }); }
  // "Claude got there": a chat icon pops at the line's top and travels down it to the pin (stays beside it)
  if (t >= raK.chat && t < V0('contractor')) { const u = E(clamp((tc - raK.chatGo) / (raK.chatE - raK.chatGo))), P = raQ(0.24 + u * 0.73);
    raChatIcon(c, P[0] - 46, P[1] - 4, 1.15 * pop(since(t, raK.chat, 0.25)), 5620); }
  if (t >= V0('contractor')) raDiagram(c, t); }
// contractor: the map dims; chat icon -> office block (PALANTIR) -> military base, on the picture's open left part
const RA_D = { chat: [470, 250], office: [840, 220], base: [1240, 250], s: 1.35 };
function raOffice(c, x, y, k) { at(c, x, y, k, q => { mshape(q, p => p.rect(-70, -110, 140, 190), '#D6DEE6', { seed: 5630, dx: 2, dy: 1, lw: 3 });
  q.fillStyle = '#7C8A9A'; for (let r = 0; r < 5; r++) for (let s = 0; s < 3; s++) q.fillRect(-52 + s * 38, -92 + r * 32, 26, 18); q.fillStyle = '#3E4A5A'; q.fillRect(-14, 50, 28, 30); }); }
function raBase(c, x, y, k) { at(c, x, y, k, q => { mshape(q, p => p.rect(-120, 20, 240, 60), '#8A9A7E', { seed: 5640, dx: 2, dy: 1, lw: 3 });     // the low building
  mshape(q, p => { p.moveTo(-150, 90); p.lineTo(150, 90); }, null, { seed: 5641, lw: 3, col: '#C9D3DC' });                                         // the fence
  q.strokeStyle = '#C9D3DC'; q.lineWidth = 3; for (let x2 = -150; x2 <= 150; x2 += 30) { q.beginPath(); q.moveTo(x2, 66); q.lineTo(x2, 92); q.stroke(); }
  mshape(q, p => { p.moveTo(60, 20); p.lineTo(60, -90); }, null, { seed: 5642, lw: 4, col: '#C9D3DC' });                                            // the pole
  mshape(q, p => p.rect(60, -90, 66, 40), '#A39A92', { seed: 5643, dx: 1, dy: 1, lw: 2.4 }); }); }                                                    // a plain grey flag
function raDiagram(c, t) { const tc = twos(t); c.save(); c.globalAlpha = 0.55 * E(clamp((t - raK.dim) / 0.25)); c.fillStyle = RA_SEA; c.fillRect(0, 0, RA_CW, RA_CH); c.restore();
  const { chat, office, base } = RA_D, line = (A, B, t0, d, sd) => { const p = clamp((tc - t0) / d); if (p > 0) strokePart(c, densify([[A[0] + 100, A[1]], [B[0] - 120, B[1]]], 12), p, '#FFFFFF', 10); };
  raChatIcon(c, chat[0], chat[1], 2.6 * pop(since(t, raK.c1, 0.3)), 5625);
  line(chat, office, raK.l1, raK.office - raK.l1, 5631);
  if (t >= raK.office) raOffice(c, office[0], office[1], RA_D.s * pop(since(t, raK.office, 0.3)));
  if (t >= raK.palTag) { const k = pop(since(t, raK.palTag, 0.3)); at(c, office[0], office[1] + 190, k, q => { mshape(q, p => rrect(p, -165, -42, 330, 80, 12), PB.lavender, { seed: 5632, dx: 2, dy: 1, lw: 2.4 }); mtext(q, 'PALANTIR', 0, 20, 56, PB.ink, { seed: 5633 }); }); }
  line(office, base, raK.l2, raK.base - raK.l2, 5634);
  if (t >= raK.base) raBase(c, base[0], base[1], RA_D.s * pop(since(t, raK.base, 0.3))); }

// ---------- the news desk, top-down (Part 4's empty_folder desk): her navy sleeve reaches in from the top ----------
// every hand and sleeve stays inside the table picture (it comes in from the picture's own edge, never over the page margin)
const raClipT = (c, fn, sd) => { c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.clip(); fn(); c.restore();
  if (sd) mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), null, { seed: sd, dx: 9 }); };   // the table's own border, redrawn over the arm (same seed = same line)
function raArm(c, hx, hy, sh = [1130, 40], sd) { raClipT(c, () => {
  mshape(c, q => capsule(q, sh[0], sh[1], hx + 6, hy - 40, 70, 52), '#3C4A6B', { seed: 5660, dx: 3, dy: 2 });
  mshape(c, q => q.ellipse(hx + 4, hy - 46, 50, 22, Math.atan2(hy - sh[1], hx - sh[0]) + Math.PI / 2, 0, 7), '#FFFFFF', { seed: 5661, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.ellipse(hx, hy - 8, 34, 42, 0, 0, 7), '#E8B894', { seed: 5662, dx: 2, dy: 1 }); }, sd); }
function raDesk(c, sd) { deskTop(c, '#E4ECEE', sd); mshape(c, q => q.arc(1560, 320, 46, 0, 7), '#FFFFFF', { seed: 5031, dx: 2, dy: 1 }); mshape(c, q => q.arc(1560, 320, 30, 0, 7), '#6B4A2E', { seed: 5032, dx: 0, dy: 0, lw: 2.4 }); }
// a blurred scribble line (headline / column text that can't be read): a wavy stroke, drawn twice a little apart
function raScrib(c, x0, x1, y, lw, col, sd) { const R = rng(sd), P = []; for (let x = x0; x <= x1; x += 14) P.push([x, y + Math.sin(x * 0.11 + sd) * lw * 0.35 + (R() - 0.5) * lw * 0.3]);
  c.save(); c.globalAlpha = 0.55; strokePart(c, P, 1, col, lw); c.translate(3, 2); c.globalAlpha = 0.35; strokePart(c, P, 1, col, lw); c.restore(); }
// the newspaper: (x, y) its top-left, w wide; the top half (300) is the front; o.unf 0..1 = how far the bottom half has unfolded below the fold
const RA_NP = { x: 560, y: 330, w: 800, h: 290, h2: 280 };
function raPaper(c, x, y, unf) { const { w, h, h2 } = RA_NP, PAP = '#F3EEE2', GR = '#7A7A80';
  if (unf > 0) { const hh = h2 * unf; mshape(c, q => q.rect(x, y + h, w, hh), PAP, { seed: 5671, dx: 2, dy: 1, lw: 2.6 });
    c.save(); c.beginPath(); c.rect(x, y + h, w, hh); c.clip(); c.translate(0, y + h); c.scale(1, unf); c.translate(0, -(y + h));
    for (let col = 0; col < 2; col++) for (let r = 0; r < 7; r++) raScrib(c, x + 330 + col * 230, x + 530 + col * 230 - (r % 3) * 30, y + h + 36 + r * 34, 6, GR, 5680 + col * 10 + r);
    mshape(c, q => q.rect(x + 40, y + h + 26, 260, 200), '#CFE0EC', { seed: 5672, dx: 1, dy: 1, lw: 2.4 });                     // a small plain map box
    mshape(c, q => { q.moveTo(x + 40, y + h + 170); q.bezierCurveTo(x + 110, y + h + 140, x + 160, y + h + 190, x + 300, y + h + 150); }, null, { seed: 5673, lw: 3, col: '#6E8FA6' });
    c.restore(); }
  mshape(c, q => q.rect(x, y, w, h), PAP, { seed: 5670, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => { q.moveTo(x + 24, y + 60); q.lineTo(x + w - 24, y + 60); q.moveTo(x + 24, y + 68); q.lineTo(x + w - 24, y + 68); }, null, { seed: 5674, lw: 2.4, col: GR });
  raScrib(c, x + 250, x + 550, y + 34, 10, GR, 5675);                                                                                  // the name band: illegible
  raScrib(c, x + 40, x + w - 60, y + 112, 22, '#3A3A44', 5676); raScrib(c, x + 40, x + w - 220, y + 154, 22, '#3A3A44', 5677);           // the headline: blurred
  for (let col = 0; col < 3; col++) for (let r = 0; r < 3; r++) raScrib(c, x + 40 + col * 250, x + 250 + col * 250 - (r === 2 ? 60 : 0), y + 200 + r * 30, 6, GR, 5690 + col * 5 + r);
  if (unf > 0 && unf < 1) { c.save(); c.globalAlpha = 0.18; c.fillStyle = '#000'; c.fillRect(x, y + h, w, 10); c.restore(); } }
// her hand: pushes the paper in from the top on "In February", rests top right, reaches the fold on "reports", pulls it open, goes back
const RA_REST = [1250, 270];
const RA_PSH = [1300, 40], RA_POUT = [1320, -80];                                 // paper_slide: her shoulder (off the picture's top), where her hand leaves to
function raPaperHand(t) { const { x, y, w, h, h2 } = RA_NP, py = slideTo(t, raK.push, 0.45, -330, y), unf = E(clamp((t - raK.unfold) / 0.34)), gx = x + w - 90;
  if (t < raK.push + 0.5) return [x + w / 2, py + 10];
  if (t < raK.reach) return hkLerpRa([x + w / 2, y + 10], RA_REST, E((t - raK.push - 0.5) / 0.35));
  if (t < raK.unfold) return hkLerpRa(RA_REST, [gx, y + h - 10], E((t - raK.reach) / (raK.unfold - raK.reach)));
  if (t < raK.letgo) return [gx, y + h - 10 + h2 * unf];
  return hkLerpRa([gx, y + h + h2 - 10], RA_POUT, E((t - raK.letgo) / 0.42)); }
const hkLerpRa = (a, b, p) => [lerp(a[0], b[0], clamp(p)), lerp(a[1], b[1], clamp(p))];
function raPaperView(c, t) { const tc = twos(t); raDesk(c, 5650);
  raPaper(c, RA_NP.x, slideTo(tc, raK.push, 0.45, -330, RA_NP.y), E(clamp((tc - raK.unfold) / 0.34)));
  const [hx, hy] = raPaperHand(tc); raArm(c, hx, hy, RA_PSH, 5650);
  swipeLabel(c, t, raK.febTag, 120, 340, 'FEBRUARY 2026', { size: 44, seed: 5700 });
  swipeLabel(c, t, raK.wsjTag, 120, 250, 'WALL STREET JOURNAL'   /* final-watch fix: off the picture's top border */, { size: 44, seed: 5701 }); }

// ---------- no_comment: the card on the news desk ----------
const RA_CD = { x: 440, y: 350, w: 1040, h: 500 };
const raAside = tc => { const p = E(clamp((tc - raK.under0) / 0.5)); return [70 * p, 50 * p]; };
function raCardView(c, t) { const tc = twos(t), { x, y, w, h } = RA_CD; raDesk(c, 5651);
  const cy = slideTo(tc, raK.card, 0.4, -560, y), [ax, ay] = raAside(tc);
  c.save(); c.translate(ax, ay);
  mshape(c, q => q.rect(x, cy, w, h), PT.cream, { seed: 5710, dx: 4, dy: 3, lw: 4 });
  const L = (txt, s) => 960 - textW(c, txt, s) / 2;
  c.save(); c.translate(0, cy - y);
  writeOn(c, t, raK.noCom, 'NO COMMENT', L('NO COMMENT', 120), y + 150, 120, PB.coral, { rate: 20, align: 'left', seed: 5711 });
  if (t >= raK.noCom + 0.4) mshape(c, q => { q.moveTo(x + 260, y + 200); q.lineTo(x + w - 260, y + 200); }, null, { seed: 5712, lw: 3, col: '#B9AE99' });
  writeOn(c, t, raK.w2, 'ANY USE MUST', L('ANY USE MUST', 76), y + 300, 76, null, { rate: 20, align: 'left', seed: 5713 });
  writeOn(c, t, raK.w3, 'FOLLOW OUR POLICIES', L('FOLLOW OUR POLICIES', 76), y + 410, 76, null, { rate: 20, align: 'left', seed: 5714 });
  c.restore(); c.restore();
  // her hand: pushes the card in from the top, back to rest; on "No report" it reaches the card's right edge and slides the
  // card a little aside (down-right: done with it), her arm clear of the words
  // (round 2: she rests at RA_CREST, her sleeve straight down from x 1100, well left of the counter; on "No report" she takes the
  // card's right edge (her arm down the right margin, clear of the words and the counter) and slides it a little aside)
  let hp; const C1 = [x + w - 40, y + 250], RA_CREST = [1110, 300], shp = E(clamp((tc - raK.fing) / (raK.under0 - raK.fing)));
  if (tc < raK.card + 0.45) hp = [960, cy + 10]; else if (tc < raK.fing) hp = hkLerpRa([960, y + 10], RA_CREST, E((tc - raK.card - 0.45) / 0.35));
  else if (tc < raK.under0) hp = hkLerpRa(RA_CREST, C1, shp);
  else hp = [C1[0] + raAside(tc)[0], C1[1] + raAside(tc)[1]];
  raArm(c, hp[0], hp[1], [lerp(1100, 1230, shp), 40], 5651);
  swipeLabel(c, t, raK.antTag, 440, 300, 'ANTHROPIC', { size: 44, seed: 5715 }); }

// ---------- two_lines / review_memo: on the Pentagon table (block C's inserts) ----------
const RA_SL = CAST.of1.top, RA_SK = CAST.of1.skin;
// a pointing hand: fingertip at (x, y); the hand and the grey sleeve run off toward angle `ang` (radians, from the tip toward the body)
function raPoint(c, x, y, ang, sd = 5720) { const ca = Math.cos(ang), sa = Math.sin(ang), P = d => [x + ca * d, y + sa * d];
  mshape(c, q => capsule(q, ...P(130), ...P(1600), 38, 38), RA_SL, { seed: sd, dx: 2, dy: 1 });
  mshape(c, q => capsule(q, ...P(120), ...P(138), 41, 41), '#FFFFFF', { seed: sd + 1, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => q.ellipse(...P(84), 42, 36, ang, 0, 7), RA_SK, { seed: sd + 2, dx: 1, dy: 1, lw: 2.8 });
  mshape(c, q => capsule(q, ...P(6), ...P(60), 11, 13), RA_SK, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 }); }
const RA_CARDS = [[590, 540], [1330, 540]], RA_CS = 1.9;
// a point on card i's edge at progress u (clockwise from its top-left corner)
function raEdge(i, u) { const [cx, cy] = RA_CARDS[i], w = 360 * RA_CS, h = 260 * RA_CS, x0 = cx - w / 2, y0 = cy - h / 2, per = 2 * (w + h); let d = clamp(u) * per;
  if (d < w) return [x0 + d, y0]; d -= w; if (d < h) return [x0 + w, y0 + d]; d -= h; if (d < w) return [x0 + w - d, y0 + h]; d -= w; return [x0, y0 + h - d]; }
const RA_TRD = 0.56;
const RA_MM = { x: 760, w: 560, h: 780 };                                         // the memo: x (left), size; two_lines shows its top from below
function raMemo(c, x, y, w, h, sd = 5740) { mshape(c, q => q.rect(x, y, w, h), '#FFFFFF', { seed: sd, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => q.rect(x + 24, y + 24, w - 48, 74), '#D9DCE2', { seed: sd + 1, dx: 1, dy: 1, lw: 2 }); mtext(c, 'MEMO', x + w / 2, y + 80, 52, PB.ink, { seed: sd + 2 });
  for (let r = 0; r < 14; r++) raScrib(c, x + 50, x + w - 50 - (r % 4) * 40, y + 150 + r * 42, 6, '#8A8F99', sd + 10 + r); }
function raLinesView(c, t) { const tc = twos(t); deskTop(c, PT.woodDk, 5730);
  RA_CARDS.forEach(([x, y], i) => redCard(c, x, y, i ? 'drone' : 'crowd', RA_CS, { x: 1 }));
  // the teal trail behind the finger (the card's edge, unbroken), fading after the rest
  const fade = 1 - clamp((tc - raK.trE - 0.15) / 0.5);
  if (fade > 0) [raK.tr1, raK.tr2].forEach((t0, i) => { const p = clamp((tc - t0) / RA_TRD); if (p <= 0) return; const P = []; for (let k = 0; k <= 60; k++) P.push(raEdge(i, k / 60));
    c.save(); c.globalAlpha = 0.8 * fade; strokePart(c, P, p, PB.teal, 9); c.restore(); });
  // the memo slides up into the bottom of the table picture on "Pentagon" (its top stops at y 805: the MEMO header sits on the table)
  const my = slideTo(tc, raK.memo, 0.45, 1300, 805); if (tc >= raK.memo) raClipT(c, () => raMemo(c, RA_MM.x, my, RA_MM.w, RA_MM.h));
  // the finger: at the first card's top-left corner on the cut, round its edge, across to the second, round it, holds,
  // out on "But"; back in with the memo (pushing it, fingertip on its header), two taps on "questions"
  let f = null, ang = 0.6;
  if (tc < raK.tr1) f = raEdge(0, 0);
  else if (tc < raK.tr1 + RA_TRD) f = raEdge(0, (tc - raK.tr1) / RA_TRD);
  else if (tc < raK.tr2) f = hkLerpRa(raEdge(0, 1), raEdge(1, 0), E((tc - raK.tr1 - RA_TRD) / (raK.tr2 - raK.tr1 - RA_TRD)));
  else if (tc < raK.tr2 + RA_TRD) f = raEdge(1, (tc - raK.tr2) / RA_TRD);
  else if (tc < raK.withdraw) f = raEdge(1, 1);
  else if (tc < raK.memo) f = hkLerpRa(raEdge(1, 1), [1300, 1400], E((tc - raK.withdraw) / 0.35));
  else { ang = 0.1; const tap = t0 => { const d = tc - t0; return d >= 0 && d < 0.2 ? Math.sin(d / 0.2 * Math.PI) * 22 : 0; }; f = [1200 + tap(raK.tap1) + tap(raK.tap2), my + 50]; }
  raClipT(c, () => raPoint(c, f[0], f[1], ang), 5730); }
// review_memo: the memo whole; the ink pad right; the stamp hand from the bottom right
const RA_MY = 170, RA_PAD = [1610, 800], RA_SP = [1040, 560];                       // memo top; the pad's centre; where the stamp lands
function raStampHand(c, x, y, s) { at(c, x, y, s * 1.45, q => { const arm = 0.62, ca = Math.cos(arm), sa = Math.sin(arm);
  mshape(q, p => p.rect(-160, -62, 320, 124), '#C08A55', { seed: 5750, dx: 2, dy: 1, lw: 3 });                     // the wooden block
  mshape(q, p => p.rect(-160, -62, 320, 16), '#9A6A3E', { seed: 5751, dx: 1, dy: 1, lw: 2 });
  mshape(q, p => capsule(p, 60 + ca * 40, 20 + sa * 40, 60 + ca * 1500, 20 + sa * 1500, 40, 40), RA_SL, { seed: 5752, dx: 2, dy: 1 });   // the sleeve
  mshape(q, p => capsule(p, 60 + ca * 34, 20 + sa * 34, 60 + ca * 52, 20 + sa * 52, 43, 43), '#FFFFFF', { seed: 5753, dx: 1, dy: 1, lw: 2.6 });
  mshape(q, p => p.arc(0, 0, 50, 0, 7), '#8A5A33', { seed: 5754, dx: 1, dy: 1, lw: 2.6 });                            // the knob
  mshape(q, p => p.ellipse(18, 6, 56, 44, 0.4, 0, 7), RA_SK, { seed: 5755, dx: 1, dy: 1, lw: 2.8 });                   // the hand round it
  mshape(q, p => p.ellipse(-30, -10, 20, 13, -0.3, 0, 7), RA_SK, { seed: 5756, dx: 1, dy: 1, lw: 2.4 }); }); }
function raStampAt(t) { const out = [2300, 1400, 1.2], pad = [RA_PAD[0], RA_PAD[1], 1.0], up = [RA_PAD[0] - 20, RA_PAD[1] - 40, 1.18], over = [RA_SP[0], RA_SP[1], 1.15],
    high = [RA_SP[0], RA_SP[1] - 30, 1.36], hit = [RA_SP[0], RA_SP[1], 1.0], away = [RA_SP[0] + 560, RA_SP[1] + 300, 1.22], L = (a, b, p) => [0, 1, 2].map(i => lerp(a[i], b[i], clamp(p)));
  if (t < raK.enter) return out; if (t < raK.pad) return L(out, pad, E((t - raK.enter) / (raK.pad - raK.enter)));
  if (t < raK.lift) return L(pad, up, E((t - raK.pad - 0.08) / 0.2));
  if (t < raK.over) return L(up, over, E((t - raK.lift) / (raK.over - raK.lift)));
  if (t < raK.rise) { const b = Math.sin((t - raK.over) * 5) * 0.015; return [over[0], over[1], over[2] + b]; }
  if (t < raK.slam - 0.09) return L(over, high, E((t - raK.rise) / (raK.slam - 0.09 - raK.rise - 0.1)));
  if (t < raK.slam) return L(high, hit, (t - raK.slam + 0.09) / 0.09);
  if (t < raK.away) return hit; if (t < raK.exit) return L(hit, away, E((t - raK.away) / 0.13)); return L(away, out, E((t - raK.exit) / 0.45)); }
function raMemoView(c, t) { const tc = twos(t); deskTop(c, PT.woodDk, 5731);
  mshape(c, q => q.rect(RA_PAD[0] - 160, RA_PAD[1] - 100, 320, 200), '#8A8F99', { seed: 5760, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => q.rect(RA_PAD[0] - 140, RA_PAD[1] - 80, 280, 160), '#9E3A33', { seed: 5761, dx: 1, dy: 1, lw: 2.4 });
  raMemo(c, RA_MM.x, RA_MY, RA_MM.w, RA_MM.h);
  if (t >= raK.slam) stamp(c, t, raK.slam - 0.12, RA_SP[0], RA_SP[1], 'UNDER REVIEW', { size: 70, col: PB.coral, rot: -0.12, seed: 5762 });
  const [sx, sy, ss] = raStampAt(t < raK.slam - 0.1 ? tc : t); if (sx < 2250) raClipT(c, () => raStampHand(c, sx, sy, ss), 5731);
  swipeLabel(c, t, raK.foxTag, 184, 250, 'FOX NEWS · PENTAGON OFFICIAL', { size: 38, seed: 5763 });
  cue(c, t, raK.cue, 'REAL CONCERNS', 450, 520, { size: 64, seed: 5764 }); }

// ---------- the views (all seven active: hand-held, pans, a jolt on the stamp; size changes at every hard cut) ----------
const raTVv = (mv) => ({ mv, draw: (c, t) => raRoom(c, t), ppl: () => [raNRP()] });
Object.assign(VIEWS, {
  // top-down on the news desk, a slow drift toward the paper
  paper_slide: { mv: { a: [1.0, 960, 540], b: [1.04, 950, 552] }, draw: raPaperView },
  // medium on the screen over her (Part 4's map_30 framing), a slow pan
  map_ven2: raTVv({ a: [1.95, 872, 435], b: [1.99, 884, 434] }),
  // close: the screen's right part fills the frame (Part 4's close), a slow pan right toward Venezuela
  map_ven: raTVv({ a: [4.45, 1022, 272], b: [4.5, 1036, 271.5] }),
  // medium again (a clear size change from the close), panning left onto the diagram
  contractor: raTVv({ a: [1.97, 900, 436], b: [2.01, 884, 435] }),
  // top-down on the desk, close on the card, drifting
  no_comment: { mv: { a: [1.06, 960, 590], b: [1.1, 975, 596] }, draw: raCardView },
  // top-down on the Pentagon table, a slow drift down toward the memo
  two_lines: { mv: { a: [1.0, 960, 540], b: [1.03, 960, 566] }, draw: raLinesView },
  // top-down on the memo (a clear size change), a slow push; a jolt when the stamp lands
  review_memo: { mv: { a: [1.1, 960, 560], b: [1.14, 975, 560], hits: [[raK.slam, 9]] }, draw: raMemoView } });
Object.assign(ALIVE_QUIET, {});
Object.assign(LAYOUT_OK, {});

// ---------- sounds: every visible action, nothing else ({serious}: no emotion sounds, no gag, no host) ----------
// Bed: Part 4's newsroom office hum at its level, ONE bed over the whole block (it never restarts at a cut; the two table inserts ride under it).
BEDS.push(['office-ambience', V0('paper_slide'), V1('review_memo'), null]);
// Big beat: UNDER REVIEW lands at raK.slam (just after "review." ends, in its pause): stamp-thud (transient) + drum-impact-subtle (dry body),
// a whoosh-air swell 60 ms before, a paper-flick tail; the camera jolts.
EVENT_BLOCKS.push((add, ev, S) => {
  // paper_slide: the paper slides in, the two tags, her reach, the unfold, her hand back
  add(raK.push, S.slide, -14); add(raK.febTag, S.badge, -16); add(raK.wsjTag, S.badge, -16);
  add(raK.reach, 'sweep-small', -30); add(raK.unfold, 'paper-page-big', -16); add(raK.letgo + 0.05, 'sweep-small', -32);
  // map_ven2: her turn to the screen, the dotted line ticking on, the ring
  add(raK.turn1, 'quick-swoosh-accent', -30); for (let i = 0; i < 4; i++) add(raK.dots + i * (raK.dotsE - raK.dots) / 4, 'key-single', -28 - i);
  add(raK.ring, 'suspense-bass', -22); add(raK.ring + 0.02, S.pop, -24);
  // map_ven: the outline, REPORTED, the pin + name, the chat icon and its trip down the line
  add(raK.outline, S.write, -20); add(raK.rep, 'sweep-small', -24); add(raK.rep + 0.1, S.badge, -16);
  add(raK.pin, S.pop, -18); add(raK.pin + 0.1, S.badge, -20); add(raK.chat, 'message-pop', -20); add(raK.chatGo, 'whoosh-air', -30); add(raK.chatE, 'key-single', -26);
  // contractor: the dim, the chat icon, the lines, the office, PALANTIR, the base, her turn back
  add(raK.dim, 'sweep-small', -28); add(raK.c1, 'message-pop', -22); add(raK.l1, S.write, -24); add(raK.office, S.pop, -18); add(raK.palTag, S.badge, -16);
  add(raK.l2, S.write, -24); add(raK.base, S.pop, -18); add(raK.back, 'quick-swoosh-accent', -30);
  // no_comment: the card slides in, ANTHROPIC, the three lines writing, her finger under the words
  add(raK.card, S.slide, -14); add(raK.antTag, S.badge, -16); add(raK.noCom, S.write, -18); add(raK.card + 0.5, 'sweep-small', -32);
  add(raK.w2, S.write, -20); add(raK.w3, S.write, -20); add(raK.fing, 'sweep-small', -30); add(raK.under0, S.slide, -22);
  // two_lines: the finger in, round each card's edge, out; the memo slides in; two taps
  add(raK.tr1, 'paper-slide', -30); add(raK.tr2, 'paper-slide', -30); add(raK.tr2 + RA_TRD, 'key-single', -30);
  add(raK.withdraw, 'sweep-small', -32); add(raK.memo, S.slide, -16); add(raK.tap1, 'key-single', -26); add(raK.tap2, 'key-single', -27);
  // review_memo: the tag, REAL CONCERNS, the hand in, the pad, the lift, over the memo, the rise, THE STAMP, the hand away
  add(raK.foxTag, S.badge, -16); add(raK.cue, S.pop, -14); add(raK.enter, 'sweep-small', -30); add(raK.pad, S.stamp, -24); add(raK.lift, 'sweep-small', -32);
  add(raK.over - 0.3, 'sweep-small', -32); add(raK.rise, 'quick-swoosh-accent', -30);
  add(raK.slam - 0.06, 'whoosh-air', -24); add(raK.slam, S.stamp, -4); add(raK.slam + 0.005, 'drum-impact-subtle', -10); add(raK.slam + 0.2, 'paper-flick', -28); add(raK.exit, 'sweep-small', -32);
});

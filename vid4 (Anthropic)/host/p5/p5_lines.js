// p5_lines.js · Part 5 block C "Lines" (script shot a5_lines, script.txt 816-840): contract, gov_laptop, first_badge, badge_door, red_lines,
// camera_crowd, drone, empty_chair. The Pentagon room (p5.js pentaView = the kit's govroom with PG_O), aim: tension, one dry joke.
// The story in pictures: THE contract (p5.js contract()) slides onto the room's table and a red marker rolls up beside it; Claude's chat window
// (p5.js chatWin) answers on a laptop at the table's near end while two officials (of1, of2) watch; of2 clips a CLAUDE badge onto the lanyard
// hanging from the laptop's corner; she carries the badged laptop to the CLASSIFIED door, the laptop's badge beeps the reader green ("Yes, a
// chatbot with security clearance": the joke is the picture, no gag), they go in and the heavy door swings shut in the gap after "clearance.";
// of1's hand picks up the red marker and draws THE TWO RED LINES across the contract in the gap after "lines." (the big beat); the same marker
// draws the red X over each red-line card (p5.js redCard 'crowd' / 'drone'); close on the drone's empty pilot seat, its stick twitching by itself.
// Inserts sit on the room's table (deskTop in PT.woodDk, the govroom table's colour). Every name here starts with `ln` (one global scope).
// Timing only from the voice (T / wd / V0 / V1).

// ---------- times (all from the voice) ----------
const lnA = V0('contract'), lnB = V0('gov_laptop'), lnC = V0('first_badge'), lnD = V0('badge_door'), lnE = V0('red_lines'), lnF = V0('camera_crowd'), lnG = V0('drone'), lnH = V0('empty_chair');
const lnW = { cross: wd('cross', lnA), claude: wd('Claude', lnB - 0.05), military: wd('military', lnB), since: wd('since', lnB), y2024: wd('2024', lnB),
  anth: wd('Anthropic', lnB + 3), first: wd('first', lnC - 0.05), yes: wd('Yes', lnD), chatbot: wd('chatbot', lnD), clearance: wd('clearance', lnD), but: wd('But', lnD),
  two: wd('two', lnE - 0.05), red: wd('red', lnE), lines: wd('lines', lnE), mass: wd('mass', lnF - 0.05), surv: wd('surveillance', lnF), amer: wd('Americans', lnF),
  auto: wd('autonomous', lnG), weapons: wd('weapons', lnG), choose: wd('choose', lnG), strike: wd('strike', lnG), human: wd('human', lnH), deciding: wd('deciding', lnH) };
// contract: the contract slides in under of1's hand; the hand lets go; WON'T CROSS on "won't cross"; the red marker rolls up beside it after "cross."
const LN_K = { slide: lnA + 0.02, letgo: lnA + 0.72, cue: wd("won't", lnA)[1], roll: lnW.cross[2] + 0.1 };
LN_K.stop = LN_K.roll + 0.5;
// gov_laptop: CLAUDE points at the screen on "Claude"; Claude's typing dots; of1's brows go up on "military"; SINCE 2024 on "since";
// the reply pops in the gap after "2024." and of2 nods ("mm-hmm"); of1 taps his folder on "Anthropic"
const LN_L = { tag: lnW.claude[1] + 0.03, dots: lnB + 0.65, raise: lnW.military[1] + 0.04, since: lnW.since[1] + 0.02, pop1: lnW.y2024[2] + 0.03, tap: lnW.anth[1] + 0.05 };
LN_L.nod = LN_L.pop1 + 0.06;
// first_badge: of2's hand brings the badge up, FIRST on "first", the clip snaps on, the hand lets go, the badge swings, a new message pops behind
const LN_B = { up: lnC + 0.02, cue: lnW.first[1] + 0.01, clip: lnW.first[1] + 0.1, away: lnW.first[1] + 0.42, pop2: lnC + 1.95 };
// badge_door: the CLASSIFIED lamp on "classified"; of2 walks in with the laptop; on "Yes," she lifts it, the dangling badge taps the reader, it beeps
// green; she walks into the doorway; the door swings shut in the gap after "clearance." (slam) and the lock turns
const LN_D = { lamp: lnD + 0.04, w0: lnD + 0.16, w1: lnD + 1.36, lift: lnW.yes[1] + 0.12, tap: lnW.yes[1] + 0.5, beep: lnW.yes[1] + 0.78,
  w2: lnW.chatbot[1] - 0.12, w3: lnW.chatbot[1] + 0.78, inn: lnW.chatbot[1] + 0.84, swing: lnW.clearance[2] + 0.01 };
LN_D.slam = LN_D.swing + 0.2; LN_D.lock = LN_D.slam + 0.26;
// after the slam (preview fix 1 Dec): the reader's light clicks back to red, then a small typing bubble pops up beside the shut door (Claude chatting inside)
LN_D.back = LN_D.slam + 0.62; LN_D.glow = LN_D.slam + 1.15;
// red_lines: of1's hand comes in and takes the marker; it hovers over the contract on "red"; THE TWO RED LINES in the gap after "lines." (the big beat)
const LN_R = { in: lnE + 0.02, grab: lnE + 0.28, poise: lnW.red[1] + 0.42, l1: lnW.lines[2] + 0.015 };
LN_R.l1e = LN_R.l1 + 0.21; LN_R.l2 = LN_R.l1e + 0.07; LN_R.l2e = LN_R.l2 + 0.21; LN_R.lift = LN_R.l2e + 0.14;
// the cards: each slides in at the cut; the marker draws the X (stroke 1, stroke 2) and leaves
const LN_X = { crowd: { s1: lnW.surv[1] + 0.06, s2: lnW.amer[1] + 0.02 }, drone: { s1: lnW.weapons[1] + 0.02, s2: lnW.weapons[2] + 0.02 } };
// drone: AUTONOMOUS on "autonomous"; the rotors spin up on "choose"; a target sight pops under it, and locks on "strike"
const LN_G = { cue: lnW.auto[1] + 0.01, spin: lnW.choose[1], sight: lnW.choose[1] + 0.28, lock: lnW.strike[1] + 0.02 };
// empty_chair: the harness buckle swings at the cut, NO HUMAN on "human", the stick twitches by itself on "deciding"
const LN_H = { buckle: lnH + 0.12, cue: lnW.human[1] + 0.01, twitch: lnW.deciding[1] + 0.04 };

// ---------- small props (this block's own) ----------
const LN_SL1 = CAST.of1.top, LN_SK1 = CAST.of1.skin, LN_SL2 = CAST.of2.top, LN_SK2 = CAST.of2.skin;
// a hand at (x, y) on the end of a sleeve that runs off toward angle `ang` (radians: 0 = right, PI = left); o.sleeve / o.skin / o.seed / o.fist
function lnHand(c, x, y, ang, o = {}) { const sd = o.seed || 5400, w = o.w || 70, L = o.L || 1500, ca = Math.cos(ang), sa = Math.sin(ang);
  mshape(c, q => capsule(q, x + ca * 40, y + sa * 40, x + ca * L, y + sa * L, w / 2, w / 2), o.sleeve || LN_SL1, { seed: sd, dx: 2, dy: 1 });
  mshape(c, q => capsule(q, x + ca * 34, y + sa * 34, x + ca * 52, y + sa * 52, w / 2 + 3, w / 2 + 3), '#FFFFFF', { seed: sd + 1, dx: 1, dy: 1, lw: 2.6 });
  at(c, x, y, 1, q => { q.rotate(ang + Math.PI);
    mshape(q, p => p.ellipse(0, 0, o.fist ? 30 : 40, 30, 0, 0, 7), o.skin || LN_SK1, { seed: sd + 2, dx: 1, dy: 1, lw: 2.8 });
    mshape(q, p => p.ellipse(o.fist ? 8 : 12, -24, 17, 10, -0.5, 0, 7), o.skin || LN_SK1, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 }); }); }
// the red marker: tip at (tx, ty), its body running toward angle `ang` from the tip
function lnPen(c, tx, ty, ang, o = {}) { const sd = o.seed || 5420; at(c, tx, ty, o.s || 1, q => { q.rotate(ang);
    mshape(q, p => { p.moveTo(-2, 0); p.lineTo(28, -10); p.lineTo(28, 10); p.closePath(); }, '#3A2A2A', { seed: sd, dx: 1, dy: 1, lw: 2.2 });
    mshape(q, p => rrect(p, 26, -15, 176, 30, 10), PB.coral, { seed: sd + 1, dx: 2, dy: 1, lw: 2.8 });
    mshape(q, p => p.rect(84, -15, 52, 30), '#FFFFFF', { seed: sd + 2, dx: 1, dy: 1, lw: 2.2 });
    mshape(q, p => rrect(p, 176, -17, 44, 34, 9), '#B8423A', { seed: sd + 3, dx: 1, dy: 1, lw: 2.6 }); }); }
// the marker in of1's fist: tip at (tx, ty), pen along `ang`, the sleeve off toward `arm`
function lnPenHand(c, tx, ty, ang, arm, o = {}) { const gx = tx + Math.cos(ang) * 112, gy = ty + Math.sin(ang) * 112, ca = Math.cos(arm), sa = Math.sin(arm);
  mshape(c, q => capsule(q, gx + ca * 40, gy + sa * 40, gx + ca * 1500, gy + sa * 1500, 35, 35), LN_SL1, { seed: 5430, dx: 2, dy: 1 });
  mshape(c, q => capsule(q, gx + ca * 34, gy + sa * 34, gx + ca * 52, gy + sa * 52, 38, 38), '#FFFFFF', { seed: 5431, dx: 1, dy: 1, lw: 2.6 });
  lnPen(c, tx, ty, ang, o);
  at(c, gx, gy, 1, q => { q.rotate(ang); mshape(q, p => p.ellipse(0, 4, 34, 30, 0, 0, 7), LN_SK1, { seed: 5432, dx: 1, dy: 1, lw: 2.8 });
    mshape(q, p => { for (let i = -1; i <= 1; i++) { p.moveTo(-14 + i * 14, -8); p.lineTo(-14 + i * 14, 6); } }, null, { seed: 5433, lw: 2 });
    mshape(q, p => p.ellipse(-20, -22, 16, 10, 0.4, 0, 7), LN_SK1, { seed: 5434, dx: 1, dy: 1, lw: 2.4 }); }); }
// keyframed path: K = [[t, x, y], ...]; eased between keys
function lnPath(t, K) { if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = E((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return [lerp(K[i - 1][1], K[i][1], u), lerp(K[i - 1][2], K[i][2], u)]; }
  const L = K[K.length - 1]; return [L[1], L[2]]; }
// Claude's chat window (p5.js chatWin, drawn at 560 wide and scaled into (x, y, w, h)) + this block's messages: typing dots, then the reply, then a new one
function lnChat(c, t, x, y, w, h) { const k = w / 560, tc = twos(t); c.save(); c.translate(x, y); c.scale(k, k); chatWin(c, 0, 0, 560, h / k);
  if (tc >= LN_L.dots && tc < LN_L.pop1) { mshape(c, q => rrect(q, 24, 224, 110, 34, 14), PB.mint, { seed: 5440, dx: 2, dy: 1, lw: 2.6 });
    for (let i = 0; i < 3; i++) mshape(c, q => q.arc(52 + i * 26, 241 - Math.max(0, Math.sin(tc * 9 - i * 0.9)) * 6, 5, 0, 7), PB.ink, { seed: 5441 + i, dx: 0, dy: 0, lw: 1 }); }
  if (tc >= LN_L.pop1) at(c, 24, 241, pop(clamp((tc - LN_L.pop1) / 0.25)), q => mshape(q, p => rrect(p, 0, -17, 330, 34, 14), PB.mint, { seed: 5444, dx: 2, dy: 1, lw: 2.6 }));
  if (tc >= LN_B.pop2 && 288 + 34 < h / k) at(c, 536, 305, pop(clamp((tc - LN_B.pop2) / 0.25)), q => mshape(q, p => rrect(p, -240, -17, 240, 34, 14), PT.sky || '#D9EEF3', { seed: 5445, dx: 2, dy: 1, lw: 2.6 }));
  c.restore(); }
// the lanyard (teal strap, a clip at its bottom) hanging from (x, y) down to the clip at (cx, cy)
function lnLanyard(c, x, y, cx, cy, s = 1, sd = 5450) {
  mshape(c, q => { q.moveTo(x - 8 * s, y); q.quadraticCurveTo(x - 6 * s, (y + cy) / 2, cx - 5 * s, cy - 14 * s); }, null, { seed: sd, lw: 9 * s, col: PB.teal });
  mshape(c, q => { q.moveTo(x + 12 * s, y - 4 * s); q.quadraticCurveTo(x + 22 * s, (y + cy) / 2, cx + 5 * s, cy - 14 * s); }, null, { seed: sd + 1, lw: 9 * s, col: hexMix(PB.teal, PB.ink, 0.2) });
  mshape(c, q => q.arc(cx, cy - 6 * s, 9 * s, 0, 7), '#C9CED6', { seed: sd + 2, dx: 1, dy: 1, lw: 2.4 }); }
// THE badge: a white card printed CLAUDE (a chat-bubble picture, not a logo), hung from its slot at (x, y) (top centre), scale s, swing rot
function lnBadge(c, x, y, s = 1, rot = 0, o = {}) { const sd = o.seed || 5460; at(c, x, y, s, q => { q.rotate(rot);
    mshape(q, p => p.rect(-8, -6, 16, 26), '#C9CED6', { seed: sd, dx: 1, dy: 1, lw: 2 });                                     // the clip's tongue
    mshape(q, p => rrect(p, -130, 14, 260, 370, 18), '#FFFFFF', { seed: sd + 1, dx: 3, dy: 2, lw: 3.4 });
    mshape(q, p => rrect(p, -130, 14, 260, 74, 18), PB.teal, { seed: sd + 2, dx: 2, dy: 1, lw: 3 });
    mshape(q, p => rrect(p, -30, 34, 60, 14, 7), '#FFFFFF', { seed: sd + 3, dx: 1, dy: 1, lw: 2 });                            // the slot
    mshape(q, p => p.rect(-70, 112, 140, 118), '#EDEAF6', { seed: sd + 4, dx: 2, dy: 1, lw: 2.6 });
    mshape(q, p => { rrect(p, -44, 134, 88, 56, 18); p.moveTo(-20, 188); p.lineTo(-32, 212); p.lineTo(-4, 190); }, PB.lavender, { seed: sd + 5, dx: 1, dy: 1, lw: 2.4 });
    for (let i = 0; i < 3; i++) mshape(q, p => p.arc(-20 + i * 20, 162, 5, 0, 7), PB.ink, { seed: sd + 6 + i, dx: 0, dy: 0, lw: 1 });
    mtext(q, 'CLAUDE', 0, 286, 50, PB.ink, { seed: sd + 10, lw: 4 });
    mshape(q, p => { for (let i = 0; i < 14; i++) { const bx = -84 + i * 12 + (i % 3 ? 0 : 3); p.moveTo(bx, 316); p.lineTo(bx, 356); } }, null, { seed: sd + 11, lw: 2.4 }); }); }
// the reader by the door: a grey box with a light (red, green after the beep)
function lnReader(c, t, x, y) { const g = t >= LN_D.beep && t < LN_D.back; mshape(c, q => rrect(q, x - 22, y - 38, 44, 76, 8), '#8E949E', { seed: 5470, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => q.arc(x, y - 18, 8, 0, 7), g ? '#5BD38A' : '#D8443A', { seed: 5471, dx: 0, dy: 0, lw: 2 });
  mshape(c, q => rrect(q, x - 14, y, 28, 24, 4), '#C9CED6', { seed: 5472, dx: 1, dy: 1, lw: 2 });
  if (g && t < LN_D.beep + 0.5) { c.save(); c.globalAlpha = 0.35 * (1 - (t - LN_D.beep) / 0.5); c.fillStyle = '#9BF5BE'; c.beginPath(); c.arc(x, y - 18, 26, 0, 7); c.fill(); c.restore(); } }

// ---------- contract / red_lines: THE contract on the room's table (page coordinates) ----------
const LN_CT = { x: 750, y: 250, w: 420, h: 560 }, LN_PEN = [1360, 724, -0.1];   // the contract's top-left + size; the marker lying beside it (tip, angle)
const lnTable = (c, sd) => deskTop(c, PT.woodDk, sd);
// everything on an insert's picture stays inside the picture box (ROOM): arms and props come in from its own edge, never over the page margin
function lnClip(c, fn) { c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.clip(); try { fn(); } finally { c.restore(); } }
const lnRed = t => clamp((t - LN_R.l1) / (LN_R.l1e - LN_R.l1)) + clamp((t - LN_R.l2) / (LN_R.l2e - LN_R.l2));
// a point on red line i (0, 1) at progress p (contract()'s own line shape)
function lnLinePt(i, p) { const { x, y, w, h } = LN_CT, r = [0.38, 0.62][i], k = p * 16; return [x + w * (0.06 + 0.88 * p), y + h * r + Math.sin(k * 1.7 + i) * 2.5]; }
function lnContractIns(c, t) { const tc = twos(t); lnTable(c, 5401);
  lnClip(c, () => { const cx = slideTo(tc, LN_K.slide, 0.45, -520, LN_CT.x); contract(c, cx, LN_CT.y, LN_CT.w, LN_CT.h, {});
  // of1's hand pushes it in (palm on its left edge), then slides back out left
  const hx = cx + 28 - 900 * E(clamp((tc - LN_K.letgo) / 0.35)); if (hx > -60) lnHand(c, hx, 560, Math.PI, { seed: 5402 });
  // the marker rolls in from the right and stops beside the contract
  if (tc >= LN_K.roll) { const px = slideTo(tc, LN_K.roll, 0.5, 2100, LN_PEN[0]); lnPen(c, px, LN_PEN[1], LN_PEN[2] + Math.sin((px - LN_PEN[0]) / 60) * 0.06); } });
  cue(c, t, LN_K.cue, "WON'T CROSS", 1530, 470, { size: 84, seed: 5404 }); }
function lnRedIns(c, t) { const tc = twos(t); lnTable(c, 5401);
  contract(c, LN_CT.x, LN_CT.y, LN_CT.w, LN_CT.h, { red: lnRed(t) }); lnClip(c, () => lnRedHand(c, t, tc)); }
function lnRedHand(c, t, tc) {
  // the marker: lying beside the contract until of1's hand takes it; then up to line 1, the two strokes, and up off the paper
  const s1 = lnLinePt(0, 0), e1 = lnLinePt(0, 1), s2 = lnLinePt(1, 0), e2 = lnLinePt(1, 1), PA = -0.95, ARM = 0.62;
  if (tc < LN_R.grab) { lnPen(c, LN_PEN[0], LN_PEN[1], LN_PEN[2]); const g = [LN_PEN[0] + 112 * Math.cos(LN_PEN[2]), LN_PEN[1] - 6], hp = lnPath(tc, [[LN_R.in, 2000, 1250], [LN_R.grab, g[0], g[1]]]);
    lnHand(c, hp[0], hp[1], ARM, { seed: 5406, fist: tc > LN_R.grab - 0.06 }); return; }
  let tip, ang = PA;
  if (tc < LN_R.l1) { const u = E(clamp((tc - LN_R.grab) / (LN_R.poise - LN_R.grab))); tip = [lerp(LN_PEN[0], s1[0] + 6, u), lerp(LN_PEN[1], s1[1] - 26, u) - Math.sin(u * Math.PI) * 90];
    ang = lerp(LN_PEN[2], PA, u); if (tc > LN_R.poise) tip = [tip[0] + Math.sin(tc * 61) * 1.5, tip[1] + 20 * E(clamp((tc - LN_R.poise) / 0.12))]; }
  else if (tc < LN_R.l1e) tip = lnLinePt(0, clamp((t - LN_R.l1) / (LN_R.l1e - LN_R.l1)));
  else if (tc < LN_R.l2) { const u = E((tc - LN_R.l1e) / (LN_R.l2 - LN_R.l1e)); tip = [lerp(e1[0], s2[0], u), lerp(e1[1], s2[1], u) - Math.sin(u * Math.PI) * 40]; }
  else if (tc < LN_R.l2e) tip = lnLinePt(1, clamp((t - LN_R.l2) / (LN_R.l2e - LN_R.l2)));
  else { const u = E(clamp((tc - LN_R.lift) / 0.3)); tip = [e2[0] + 40 * u, e2[1] - 70 * u]; }
  lnPenHand(c, tip[0], tip[1], ang, ARM); }

// ---------- camera_crowd / drone: the red-line cards on the table; the same marker draws the X ----------
const LN_CARD = [960, 640, 2.0];
const lnXP = (t, s1, s2, d = 0.15) => t < s1 ? 0 : t < s1 + d ? 0.5 * (t - s1) / d : t < s2 ? 0.5 : t < s2 + d ? 0.5 + 0.5 * (t - s2) / d : 1;
function lnCardIns(c, t, kind) { const tc = twos(t), v0 = kind === 'crowd' ? lnF : lnG, X = LN_X[kind], [cx0, cy, s] = LN_CARD;
  lnTable(c, kind === 'crowd' ? 5410 : 5411);
  lnClip(c, () => lnCardBody(c, t, tc, kind, v0, X, cx0, cy, s)); }
function lnCardBody(c, t, tc, kind, v0, X, cx0, cy, s) {
  const cx = slideTo(tc, v0, 0.28, 2500, cx0), xp = lnXP(t, X.s1, X.s2);
  if (kind === 'drone' && tc >= LN_G.spin) lnRotors(c, tc, cx, cy, s, true);
  redCard(c, cx, cy, kind, s, { x: xp });
  if (kind === 'drone') { if (tc >= LN_G.spin) lnRotors(c, tc, cx, cy, s, false); lnSight(c, t, cx, cy + 86 * s); }
  // the marker: in from the bottom right, stroke 1 (top-left to bottom-right), across to stroke 2 (top-right to bottom-left), then away
  const d = 110 * s, A1 = [cx0 - d, cy - d], B1 = [cx0 + d, cy + d], A2 = [cx0 + d, cy - d], B2 = [cx0 - d, cy + d], off = [cx0 + 900, cy + 700];
  if (tc < v0 + 0.05 || tc > X.s2 + 0.15 + 0.9) return;
  let tip;
  if (tc < X.s1) tip = lnPath(tc, [[v0 + 0.05, ...off], [X.s1 - 0.14, A1[0] + 8, A1[1] - 30], [X.s1, ...A1]]);
  else if (tc < X.s1 + 0.15) { const u = (t - X.s1) / 0.15; tip = [lerp(A1[0], B1[0], u), lerp(A1[1], B1[1], u)]; }
  else if (tc < X.s2) tip = lnPath(tc, [[X.s1 + 0.15, ...B1], [Math.min(X.s2 - 0.05, X.s1 + 0.4), A2[0] + 8, A2[1] - 30], [X.s2, ...A2]]);
  else if (tc < X.s2 + 0.15) { const u = (t - X.s2) / 0.15; tip = [lerp(A2[0], B2[0], u), lerp(A2[1], B2[1], u)]; }
  else tip = lnPath(tc, [[X.s2 + 0.15, ...B2], [X.s2 + 0.45, B2[0] + 60, B2[1] - 60], [X.s2 + 1.0, ...off]]);
  lnPenHand(c, tip[0], tip[1], -0.95, 0.62); }
// the drone's rotors spinning (blur discs + blades) over the card's still rotors; back = the disc behind, else the blades in front
function lnRotors(c, tc, cx, cy, s, back) { const u = E(clamp((tc - LN_G.spin) / 0.4));
  for (const sx of [-1, 1]) { const rx = cx + sx * 130 * s, ry = cy - 64 * s, a = tc * 38 * (0.3 + 0.7 * u) + (sx > 0 ? 1 : 0);
    if (back) { c.save(); c.globalAlpha = 0.45 * u; c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(rx, ry, 66 * s, 14 * s, 0, 0, 7); c.fill(); c.restore(); continue; }
    mshape(c, q => { q.moveTo(rx - Math.cos(a) * 62 * s, ry - Math.sin(a) * 6 * s); q.lineTo(rx + Math.cos(a) * 62 * s, ry + Math.sin(a) * 6 * s); }, null, { seed: 5480 + (sx > 0), lw: 4 });
    if (u > 0.5) mshape(c, q => { q.moveTo(rx - 72 * s, ry - 18 * s); q.quadraticCurveTo(rx, ry - 30 * s, rx + 72 * s, ry - 18 * s); }, null, { seed: 5482 + (sx > 0), lw: 2.4, col: '#8E949E' }); } }
// a target sight under the drone: pops on "choose", locks (snaps smaller, turns solid) on "strike"
function lnSight(c, t, x, y) { const tc = twos(t); if (tc < LN_G.sight) return; const p = pop(clamp((tc - LN_G.sight) / 0.25)), lk = snap(tc, LN_G.lock, 0.14), r = lerp(46, 30, lk);
  at(c, x, y, p, q => { mshape(q, z => z.arc(0, 0, r, 0, 7), null, { seed: 5490, lw: 5, col: PB.coral });
    mshape(q, z => { for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { z.moveTo(dx * (r - 12), dy * (r - 12)); z.lineTo(dx * (r + 16), dy * (r + 16)); } }, null, { seed: 5491, lw: 5, col: PB.coral });
    if (lk > 0.3) mshape(q, z => z.arc(0, 0, 9, 0, 7), PB.coral, { seed: 5492, dx: 0, dy: 0, lw: 2 }); }); }

// ---------- empty_chair: close on the drone's empty pilot seat (the card's lavender seat under its pale blue canopy) ----------
function lnCockpit(c, t) { const tc = twos(t); paperB(c, 5500); spiral(c);
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), '#BFD7EA', { seed: 5501, dx: 9 });
  mshape(c, q => { q.moveTo(ROOM.x0 + 30, ROOM.fl - 60); q.quadraticCurveTo(960, ROOM.top - 260, ROOM.x1 - 30, ROOM.fl - 60); }, null, { seed: 5502, lw: 22, col: PT.slate });   // the canopy frame
  mshape(c, q => { q.moveTo(ROOM.x0 + 240, ROOM.fl - 60); q.quadraticCurveTo(700, 260, 860, 190); }, null, { seed: 5503, lw: 6, col: '#FFFFFF' });                       // a glint on the glass
  const sx = 960; mshape(c, q => rrect(q, sx - 210, 300, 420, 470, 70), PB.lavender, { seed: 5504, dx: 3, dy: 2, lw: 4 });                        // the back
  mshape(c, q => rrect(q, sx - 120, 214, 240, 120, 44), hexMix(PB.lavender, PB.ink, 0.12), { seed: 5505, dx: 2, dy: 1, lw: 3.6 });              // the headrest
  mshape(c, q => rrect(q, sx - 270, 730, 540, 150, 50), hexMix(PB.lavender, '#FFFFFF', 0.2), { seed: 5506, dx: 3, dy: 2, lw: 4 });               // the cushion
  // the harness: two straps hanging loose, their buckle swinging
  const bk = 0.16 * Math.exp(-3.2 * Math.max(0, tc - LN_H.buckle)) * Math.sin(Math.max(0, tc - LN_H.buckle) * 11), bx = sx + Math.sin(bk) * 200, by = 700 - (1 - Math.cos(bk)) * 200;
  for (const k of [-1, 1]) mshape(c, q => { q.moveTo(sx + k * 110, 330); q.quadraticCurveTo(sx + k * 70, 560, bx + k * 18, by - 10); }, null, { seed: 5507 + (k > 0), lw: 22, col: '#5E5E6E' });
  mshape(c, q => rrect(q, bx - 34, by - 24, 68, 44, 8), '#C9CED6', { seed: 5509, dx: 1, dy: 1, lw: 3 });
  // the control stick at the right, nobody's hand on it: it twitches forward by itself on "deciding"
  const sa = 0.22 * snap(tc, LN_H.twitch, 0.12) * (1 - E(clamp((tc - LN_H.twitch - 0.35) / 0.4))) + 0.05 * Math.exp(-4 * Math.max(0, tc - LN_H.twitch - 0.75)) * Math.sin(Math.max(0, tc - LN_H.twitch - 0.75) * 14) * (tc > LN_H.twitch + 0.75 ? 1 : 0);
  const kx = 1470, ky = 900, tx = kx + Math.sin(sa) * 280, ty = ky - Math.cos(sa) * 280;
  mshape(c, q => rrect(q, kx - 80, ky - 30, 160, 50, 14), PT.slate, { seed: 5510, dx: 2, dy: 1 });
  mshape(c, q => capsule(q, kx, ky - 20, tx, ty, 16, 13), '#5E5E6E', { seed: 5511, dx: 2, dy: 1 });
  mshape(c, q => rrect(q, tx - 30, ty - 70, 60, 90, 22), PT.slate, { seed: 5512, dx: 2, dy: 1 });
  mshape(c, q => q.arc(tx, ty - 56, 12, 0, 7), '#D8443A', { seed: 5513, dx: 0, dy: 0, lw: 2 });
  mshape(c, q => q.rect(ROOM.x0, 860, ROOM.x1 - ROOM.x0, ROOM.fl - 860), PT.slate, { seed: 5514, dx: 4 });                                        // the cockpit rim
  cue(c, t, LN_H.cue, 'NO HUMAN', 470, 420, { size: 96, style: 'pop', seed: 5515 }); }

// ---------- gov_laptop: the laptop at the table's near end, of2 (left) and of1 (right) watching it ----------
const LN_LAP = { x: 960, y: 872, w: 340 };            // the laptop's base on the table top (its screen's top-right corner = the lanyard's hook)
const lnLapCorner = () => [LN_LAP.x + LN_LAP.w / 2, LN_LAP.y - 16 - LN_LAP.w * 0.62];
const LN_O1 = [1380, 916, 450], LN_O2 = [480, 916, 430];   // of1 in from 1440 (preview fix 1 Dec) so the camera can sit left of the wall clock
const LN_REACT = { of1: [['raise', LN_L.raise, {}]], of2: [['nod', LN_L.nod, { expr: 'deadpan' }]] };
function lnOf1O(tc) { const [x, y, H] = LN_O1, tap = tc >= LN_L.tap && tc < LN_L.tap + 0.5 ? Math.sin((tc - LN_L.tap) / 0.5 * Math.PI * 2) * 0.02 : 0;
  return { x, y, H, f: -1, look: 0.55, expr: 'deadpan', pose: 'hold', pose2: 'hold', pb: 1, tapR: tap }; }
function lnOf2O(tc) { const [x, y, H] = LN_O2; return { x, y, H, f: 1, build: 'petite', look: 0.6, expr: 'deadpan', pose: 'crossed', pose2: 'crossed', pb: 1 }; }
function lnLaptopRoom(c, t) { const tc = twos(t);
  PROPS.laptop(c, LN_LAP.x, LN_LAP.y, { w: LN_LAP.w, seed: 5520, draw: (q, x, y, w, h) => lnChat(q, t, x, y, w, h) });
  const [kx, ky] = lnLapCorner(); lnLanyard(c, kx - 6, ky + 2, kx + 22, ky + 120, 1, 5521);
  const o1 = whoR(c, 'of1', lnOf1O(tc), t, LN_REACT.of1); whoR(c, 'of2', lnOf2O(tc), t, LN_REACT.of2);
  if (castOn('of1')) { const [hx, hy] = handOf('of1', o1, 'r'); at(c, hx, hy - 40, 1, q => { q.rotate(0.12); mshape(q, p => p.rect(-38, -50, 76, 104), '#E9C58F', { seed: 5522, dx: 2, dy: 1, lw: 3 }); }); lnHand0(c, hx, hy); } }
// of1's fist drawn again over the folder he holds (so the folder sits IN his hand)
function lnHand0(c, x, y) { mshape(c, q => q.ellipse(x, y, 15, 13, 0, 0, 7), LN_SK1, { seed: 5523, dx: 1, dy: 1, lw: 2.4 }); }
const lnPplLap = () => [P2(...LN_O1, 'of1'), P2(...LN_O2, 'of2')];

// ---------- first_badge: close on the laptop's top-right corner; of2's hand clips the badge onto the lanyard ----------
const LN_FB = { corner: [1060, 190], clip: [1200, 520] };
function lnBadgeIns(c, t) { const tc = twos(t); paperB(c, 5530); spiral(c);
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), '#DCDDE2', { seed: 5531, dx: 9 });                       // the room's wall behind
  hair(c, q => { for (let x = 1260; x < ROOM.x1; x += 200) { q.moveTo(x, ROOM.top + 10); q.lineTo(x, 860); } }, 5532, { ink: '#C3C5CC', lw: 2.4 });
  mshape(c, q => q.rect(ROOM.x0, 860, ROOM.x1 - ROOM.x0, ROOM.fl - 860), PT.woodDk, { seed: 5533, dx: 4 });                                  // the table edge
  const [kx, ky] = LN_FB.corner; mshape(c, q => rrect(q, ROOM.x0 - 40, ky, kx - ROOM.x0 + 40, 900, 18), PT.slate, { seed: 5534, dx: 3, dy: 2 });   // the screen's bezel
  c.save(); c.beginPath(); c.rect(ROOM.x0, ky + 22, kx - 22 - ROOM.x0, 900); c.clip(); c.fillStyle = '#FFFFFF'; c.fillRect(ROOM.x0, ky + 22, kx - 22 - ROOM.x0, 900);
  lnChat(c, t, ROOM.x0 + 40, ky + 22, kx - 62 - ROOM.x0 + 400, 760); c.restore();
  const [cx, cy] = LN_FB.clip; lnLanyard(c, kx - 30, ky + 6, cx, cy, 2.2, 5535);
  // the badge: up from below in her hand, snaps onto the clip, then swings when she lets go
  const rise = 1 - E(clamp((tc - LN_B.up) / (LN_B.clip - LN_B.up))), d = Math.max(0, tc - LN_B.away), sw = tc < LN_B.away ? 0 : 0.14 * Math.exp(-2.6 * d) * Math.sin(d * 8.5);
  const by = cy + 8 + rise * 720; lnClip(c, () => { lnBadge(c, cx, by, 1, sw);
  const hy = by + 300 + 700 * E(clamp((tc - LN_B.away) / 0.32)); if (hy < 1300) lnHand(c, cx - 132, hy, 2.3, { sleeve: LN_SL2, skin: LN_SK2, seed: 5536 }); });
  cue(c, t, LN_B.cue, 'FIRST', 1620, 420, { size: 120, seed: 5537 }); }

// ---------- badge_door: the room's far wall (govroom end 'foot'), the CLASSIFIED door, of2 carrying the badged laptop through it ----------
const LN_DR = { x: 860, y: 330, w: 200, h: 410 }, LN_RD = [798, 566];
POSE.lnCarry = { l: [0.05, 0.25, 'fist'], r: [-0.05, 0.25, 'fist'] };                // both hands under the laptop, in front of her
const lnWalk1 = { x0: 110, x1: 660, t0: LN_D.w0, t1: LN_D.w1, H: 380, stride: 171 }, lnWalk2 = { x0: 660, x1: 960, t0: LN_D.w2, t1: LN_D.w3, H: 380, stride: 171 };
function lnOf2Door(tc) { const w = tc < LN_D.w2 ? walkAt(tc, lnWalk1) : walkAt(tc, lnWalk2), inn = E(clamp((tc - LN_D.inn) / 0.3));
  const lean = 0.06 * snap(tc, LN_D.lift, 0.2) * (1 - E(clamp((tc - LN_D.beep - 0.15) / 0.25)));
  const o = { x: w.x, y: lerp(760, 744, inn), H: lerp(380, 362, inn), f: 1, build: 'petite', look: tc >= LN_D.lift && tc < LN_D.beep + 0.4 ? 0.8 : 0.5, expr: 'deadpan', pose: 'lnCarry', pose2: 'lnCarry', pb: 1, rot: lean };
  if (w.moving) Object.assign(o, { hop: w.bob, rot: w.rot + lean, walk: w.ph });
  return o; }
// the door leaf (hinged on the left, swung inward by a 0..1): 0 = shut
function lnLeaf(c, a) { const { x, y, w, h } = LN_DR, th = a * 1.25, fx = x + w * Math.cos(th), dy = 22 * Math.sin(th);
  mshape(c, q => { q.moveTo(x, y); q.lineTo(fx, y + dy); q.lineTo(fx, y + h - dy * 0.5); q.lineTo(x, y + h); q.closePath(); }, PT.steelDk, { seed: 5540, dx: 2, dy: 1 });
  mshape(c, q => q.arc(fx - 26 * Math.cos(th), y + h * 0.55, 8, 0, 7), PB.marigold, { seed: 5541, dx: 1, dy: 1, lw: 2.4 }); }
const lnDoorA = tc => tc < LN_D.swing ? 0.95 : Math.max(0, 0.95 * (1 - E(clamp((tc - LN_D.swing) / (LN_D.slam - LN_D.swing)))));
function lnDoorWall(c, t) { const tc = twos(t), a = lnDoorA(tc), shut = tc >= LN_D.slam;
  // the sign over the door, its lamp lighting on "classified"
  mshape(c, q => rrect(q, 820, 252, 280, 58, 8), '#B8423A', { seed: 5542, dx: 2, dy: 1, lw: 3 }); mtext(c, 'CLASSIFIED', 960, 294, 36, '#FFFFFF', { seed: 5543, lw: 3 });
  const lit = tc >= LN_D.lamp; mshape(c, q => q.arc(1130, 281, 14, 0, 7), lit ? '#FF6A55' : '#7A3A34', { seed: 5544, dx: 0, dy: 0, lw: 2.4 });
  if (lit) { c.save(); c.globalAlpha = 0.22 + 0.06 * Math.sin(tc * 6); c.fillStyle = '#FFB3A6'; c.beginPath(); c.arc(1130, 281, 40, 0, 7); c.fill(); c.restore(); }
  lnReader(c, tc, LN_RD[0], LN_RD[1]);
  if (!shut) { const { x, y, w, h } = LN_DR; mshape(c, q => q.rect(x, y, w, h), '#2E3038', { seed: 5545, dx: 1, dy: 1 });
    c.save(); c.globalAlpha = 0.25; c.fillStyle = '#9AA3B5'; c.beginPath(); c.moveTo(x + 40, y + h); c.lineTo(x + w - 40, y + h); c.lineTo(x + w - 70, y + h - 70); c.lineTo(x + 70, y + h - 70); c.closePath(); c.fill(); c.restore(); }
  // of2 with the laptop (its lanyard + CLAUDE badge hanging from the screen's top-right corner)
  if (!shut) { const o = whoR(c, 'of2', lnOf2Door(tc), t, []);
    if (castOn('of2')) { const [lx, ly] = handOf('of2', o, 'l'), [rx, ry] = handOf('of2', o, 'r'), mx = (lx + rx) / 2, my = Math.min(ly, ry) + 2, W2 = 130;
      at(c, mx, my, 1, q => { q.rotate((o.rot || 0) * 0.5); PROPS.laptop(q, 0, 0, { w: W2, seed: 5546, draw: (qq, x, y, w, h) => lnChat(qq, t, x, y, w, h) }); });
      const kx = mx + W2 / 2, ky = my - 16 - W2 * 0.62, wl = walkAt(tc, tc < LN_D.w2 ? lnWalk1 : lnWalk2), sw = (wl.moving ? 0.25 * Math.sin(wl.ph * 2) : 0) + 0.8 * snap(tc, LN_D.lift, 0.2) * (1 - E(clamp((tc - LN_D.beep) / 0.3)));
      const bx = kx + 10 + Math.sin(sw) * 70, by = ky + Math.cos(sw) * 70; lnLanyard(c, kx - 4, ky + 2, bx, by, 0.5, 5547); lnBadge(c, bx, by + 4, 0.15, -sw * 0.6, { seed: 5548 }); } }
  if (!shut) lnLeaf(c, a);
  if (shut && tc >= LN_D.glow) { const p = pop(clamp((tc - LN_D.glow) / 0.22)), bx = LN_DR.x + LN_DR.w + 84, by = LN_DR.y + 64;   // behind the shut door, Claude keeps typing: a small chat bubble pops up beside it
    at(c, bx, by, p, q => { mshape(q, r => { r.moveTo(-28, -28); r.lineTo(28, -28); r.quadraticCurveTo(46, -28, 46, -10); r.lineTo(46, 10); r.quadraticCurveTo(46, 28, 28, 28);
        r.lineTo(-4, 28); r.lineTo(-36, 46); r.lineTo(-22, 28); r.lineTo(-28, 28); r.quadraticCurveTo(-46, 28, -46, 10); r.lineTo(-46, -10); r.quadraticCurveTo(-46, -28, -28, -28); r.closePath(); },
        '#FFFFFF', { seed: 5589, dx: 1, dy: 1, lw: 2.6 });
      for (let k = 0; k < 3; k++) { const on = Math.floor((tc - LN_D.glow) / 0.16) % 3 === k; mshape(q, r => r.arc(-22 + k * 22, 0, on ? 7.5 : 6, 0, 7), on ? PB.teal : '#B9C2CC', { seed: 5590 + k, dx: 0, dy: 0, lw: 1.8 }); } }); } }
const lnPplDoor = t => { const o = lnOf2Door(twos(t)); return [[o.x, o.y, o.H, 'of2', walkAt(twos(t), twos(t) < LN_D.w2 ? lnWalk1 : lnWalk2).moving]]; };

// ---------- the views ----------
Object.assign(VIEWS, {
  // THE contract slides onto the table under of1's hand; WON'T CROSS; the red marker rolls up beside it (hand-held)
  contract: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.4 }), draw: (c, t) => lnContractIns(c, t) },
  // medium on the table's near end, panning: Claude's chat window on the laptop, of2 and of1 watching; CLAUDE, SINCE 2024
  gov_laptop: { mv: MOVE.pan([1.4, 860, 544], { d: 40 }),   // centred left of the room so the wall clock (1600, 300) stays out of frame, clear of the counter
    ppl: lnPplLap,
    draw: (c, t) => { pentaView(c, t, { near: cc => lnLaptopRoom(cc, t) });
      arrowTag(c, t, LN_L.tag, [880, 452], [950, 700], 'CLAUDE', { size: 44, seed: 5550 });
      swipeLabel(c, t, LN_L.since, 700, 238, 'SINCE 2024', { size: 40, seed: 5552 }); } },
  // close on the laptop's corner: the CLAUDE badge clips onto the lanyard (the frame jolts with the clip)
  first_badge: { mv: MOVE.shake([1.0, 960, 540], { hits: [[LN_B.clip, 5]] }), draw: (c, t) => lnBadgeIns(c, t) },
  // the room's far wall: of2 carries the badged laptop to the CLASSIFIED door; the badge beeps the reader; the door swings shut (hand-held, jolts at the slam)
  badge_door: { mv: { ...MOVE.hand([1.55, 920, 500], { hand: 1.2 }), hits: [[LN_D.slam, 7]] }, ppl: lnPplDoor,
    draw: (c, t) => pentaView(c, t, { far: cc => lnDoorWall(cc, t) }, { end: 'foot' }) },
  // close on the contract: of1 takes the marker and draws THE TWO RED LINES (the frame jolts as each line ends)
  red_lines: { mv: MOVE.shake([1.55, 1000, 520], { hits: [[LN_R.l1e, 4], [LN_R.l2e, 8]] }), draw: (c, t) => lnRedIns(c, t) },
  // the first red-line card slides in; MASS SURVEILLANCE; the marker draws the X over its icon
  camera_crowd: { mv: MOVE.push([1.0, 960, 560]), draw: (c, t) => { lnCardIns(c, t, 'crowd'); cue(c, t, lnW.mass[1] + 0.03, 'MASS SURVEILLANCE', 960, 236, { size: 78, seed: 5560 }); } },
  // the second card: AUTONOMOUS, the X; the rotors spin up and a sight locks on under it as the camera creeps toward the empty seat
  drone: { mv: { a: [1.0, 960, 560], b: [1.2, 960, 520], hits: [[LN_G.lock, 4]] }, draw: (c, t) => { lnCardIns(c, t, 'drone'); cue(c, t, LN_G.cue, 'AUTONOMOUS WEAPONS', 960, 236, { size: 64, seed: 5562 }); } },
  // close on the empty pilot seat: the buckle swings, NO HUMAN, the stick twitches by itself
  empty_chair: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => lnCockpit(c, t) } });

// ---------- sounds ----------
// One bed over the whole block (the Pentagon room and the inserts on its table): office-ambience low-passed at 900 Hz at -44, never restarted at a cut.
BEDS.push(['office-ambience', lnA, V1('empty_chair'), bedGain('office-ambience', -37), { lp: 900 }]);
const lnLv = (f, at) => at - (SFX_LUFS[f] ?? -20);
// Big beat: THE TWO RED LINES in the gap after "lines." (66.30 -> 66.87): two hard marker strokes (marker-line) each ending in a dry low thud
// (drum-impact-subtle) with a camera jolt; the second also lands the marker's tip (wood-hard-hit). Anchor: the 2nd stroke's end, LN_R.l2e (~66.75 s).
EVENT_BLOCKS.push((add, ev, S) => {
  // contract: the slide-in (paper), the hand away, WON'T CROSS, the marker rolls and stops
  add(LN_K.slide, 'paper-slide', -12); add(LN_K.letgo, 'sweep-small', -26); ev.push(...cueEvents([{ t: LN_K.cue, kind: 'slap' }]));
  add(LN_K.roll, 'coin-slide', lnLv('coin-slide', -32)); add(LN_K.stop, 'metal-tap-pin', lnLv('metal-tap-pin', -31));
  // gov_laptop: CLAUDE, Claude's typing dots, of1's brows (body), SINCE 2024, the reply pops, of2's nod + mm-hmm (gap after "2024."), the folder tap
  add(LN_L.tag, S.write, -20); add(LN_L.tag + 0.12, S.badge, -14); add(LN_L.dots, 'typewriter-soft', lnLv('typewriter-soft', -34));
  add(LN_L.raise, 'sweep-small', -30); add(LN_L.since, S.badge, -14); add(LN_L.pop1, 'message-pop', lnLv('message-pop', -27));
  add(LN_L.nod, 'sweep-small', -32); add(LN_L.nod + 0.05, 'vox-mmhmm', voxGain('vox-mmhmm', -28)); add(LN_L.tap, 'paper-flick', -26);
  // first_badge: the hand up, FIRST, the clip snaps, she lets go, the badge swings, a new message pops behind
  add(LN_B.up, 'quick-swoosh-accent', -26); ev.push(...cueEvents([{ t: LN_B.cue, kind: 'slap' }])); add(LN_B.clip, 'lock-tap', lnLv('lock-tap', -24));
  add(LN_B.away, 'sweep-small', -28); add(LN_B.away + 0.12, 'keys-moving', lnLv('keys-moving', -34)); add(LN_B.pop2, 'message-pop', lnLv('message-pop', -30));
  // badge_door: the lamp, her steps, the lift, the badge taps the reader, the beep, steps in, the door swings and slams, the lock
  add(LN_D.lamp, 'light-switch', lnLv('light-switch', -28));
  ev.push(...stepEvents(LN_D.w0, LN_D.w1, 550, { stride: 171, gain: -24 }), ...stepEvents(LN_D.w2, LN_D.w3, 300, { stride: 171, gain: -24 }));
  add(LN_D.lift, 'sweep-small', -28); add(LN_D.tap, 'lock-tap', lnLv('lock-tap', -30)); add(LN_D.beep, 'correct-ding', lnLv('correct-ding', -28));
  add(LN_D.inn, SND.step, -26); add(LN_D.swing, 'creak-door-wind', lnLv('creak-door-wind', -32));
  add(LN_D.slam, 'door-hard-shut', lnLv('door-hard-shut', -20)); add(LN_D.slam + 0.005, 'drum-impact-subtle', -16); add(LN_D.lock, 'safe-lock', lnLv('safe-lock', -28));
  add(LN_D.back, 'lock-tap', lnLv('lock-tap', -34)); add(LN_D.glow, 'message-pop', lnLv('message-pop', -34));   // the reader back to red; the typing bubble by the door
  // red_lines: the hand in, the grab, the tip touches down on "red"; THE TWO RED LINES (designed); the marker lifts
  add(LN_R.in, 'whoosh-air', -26); add(LN_R.grab, PROP_SND.grab, -24); add(LN_R.poise + 0.1, 'metal-tap-pin', lnLv('metal-tap-pin', -33));
  add(LN_R.l1 - 0.02, 'quick-swoosh-accent', -22); add(LN_R.l1, 'marker-line', -8); add(LN_R.l1e, 'drum-impact-subtle', -12);
  add(LN_R.l2 - 0.02, 'quick-swoosh-accent', -22); add(LN_R.l2, 'marker-line', -7); add(LN_R.l2e, 'drum-impact-subtle', -9); add(LN_R.l2e + 0.005, 'wood-hard-hit', lnLv('wood-hard-hit', -24));
  add(LN_R.lift, 'sweep-small', -28);
  // camera_crowd: the card slides in, MASS SURVEILLANCE, the two strokes of the X, the marker away
  add(lnF + 0.01, 'paper-slide', -14); ev.push(...cueEvents([{ t: lnW.mass[1] + 0.03, kind: 'slap' }]));
  add(LN_X.crowd.s1, 'marker-line', -13); add(LN_X.crowd.s2, 'marker-line', -13); add(LN_X.crowd.s2 + 0.5, 'sweep-small', -28);
  // drone: the card, AUTONOMOUS, the X, the marker away, the rotors spin up, the sight pops, the sight locks (jolt)
  add(lnG + 0.01, 'paper-slide', -14); ev.push(...cueEvents([{ t: LN_G.cue, kind: 'slap' }]));
  add(LN_X.drone.s1, 'marker-line', -13); add(LN_X.drone.s2, 'marker-line', -13); add(LN_X.drone.s2 + 0.5, 'sweep-small', -28);
  add(LN_G.spin, 'camera-servo', lnLv('camera-servo', -28)); add(LN_G.spin + 0.05, 'whoosh-air', -28); add(LN_G.sight, S.pop, -16);
  add(LN_G.lock, 'metal-tap-pin', lnLv('metal-tap-pin', -26)); add(LN_G.lock + 0.005, 'drum-impact-subtle', -20);
  // empty_chair: the buckle clinks, NO HUMAN, the stick twitches by itself (servo)
  add(LN_H.buckle, 'keys-moving', lnLv('keys-moving', -32)); ev.push(...cueEvents([{ t: LN_H.cue, kind: 'pop' }])); add(LN_H.twitch, 'camera-servo', lnLv('camera-servo', -26));
});

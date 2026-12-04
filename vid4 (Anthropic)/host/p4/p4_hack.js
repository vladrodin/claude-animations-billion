// Part 4 block I: HACK (slide:newsroom .. empty_folder), script shot a4_hack ({serious}, {aim: dread}), script v2.3 / Kai's final voice.
// Edit ONLY this file for these views; every top-level name starts with hk. The kit's `newsroom` place (kit_b/places.js), NOVEMBER 2025.
// {serious}: no host, no background gag, no emotion sounds. Generic newsreader (hkNR) at the desk; no real channel, no logo (the desk front
// says NEWS, a plain word; the ticker carries plain section words). The hackers are faceless hooded silhouettes seen from behind, ONLY in the
// footage on the studio's big screen, never on the floor with us. The claim is Anthropic's: the footage carries a REPORTED BY ANTHROPIC tag
// on its lower-third strip from "Anthropic says" through the claim's views; "China's government backed them" is that strip's headline
// BACKED BY CHINA'S GOVERNMENT? (a question, beside the REPORTED BY ANTHROPIC tag); no flags, no state emblems anywhere. The sceptic's card
// carries only the source's key words: BOLD, SPECULATIVE CLAIMS; BITDEFENDER is a plain word on the strip's tag. The researcher (hkRS) is
// generic, never a likeness, and never speaks.
// The studio's big screen (x 260-1120, y 190-410) is the TV: its picture is drawn on its own 1900 x 486 canvas (2.2x the screen, so its lines
// read at a normal weight in the close views). Every TV view keeps the screen's right edge left of the counter's corner (screen x < 1440) so
// the counter sits on the light wall, never over the dark footage, and keeps the frame top at or under the room's top (y 150).
// The place's lit ON AIR box sat under the counter in every framing: this block paints the wall back over it (hkWallPatch: the same wall
// fill, stripes and monitor wall, same seeds) instead of changing the kit.
//   newsroom        wide (hand-held): the newsreader squares her papers on "But", the screen shows a glowing chat window; on "dark" a
//                   shadow sweeps over it (the dark side), she glances up at it.
//   tv_hackers_wide full (slow pan): NOVEMBER 2025 on the wall right of the screen; the footage is a dark room; on "Anthropic says" the
//                   strip slides in with REPORTED BY ANTHROPIC and she turns to the screen; on "hackers" three monitors flick on, one by
//                   one, and three hooded silhouettes appear against them.
//   claude_weapon   close on the screen: the footage closer, one silhouette typing at a big monitor showing the chat window; on "weapon"
//                   the window floods red and glows; a second red pulse in the pause after "weapon."
//   tv_hackers      medium on the screen (slow pan): the row again, every window red, typing; on "China's government" the strip's
//                   headline BACKED BY CHINA'S GOVERNMENT? slides in beside REPORTED BY ANTHROPIC; her face turns worried on "backed".
//   badge           close (level, rising): the footage: a hooded chest; on "posed" a lanyard badge flips round to its front; SECURITY
//                   RESEARCHER writes onto it on "security"; he turns toward his monitor (the badge swings); on "Claude" the monitor lights
//                   red; on "automate" red lines run down it by themselves; on "attacks" three red arrows fire off to the right.
//   map_30          medium on the screen: a plain world map (no borders, no flags); from "thirty" small building icons light red one by
//                   one, the count in the graphic's corner runs up to ~30.
//   doubt           medium-wide (whip in): she turns back to us on "Not", a big ? pops over the screen; her eyebrow goes up on "buys it".
//   researcher      medium on the screen: the footage cuts to a researcher at a desk (a video link), typing; BITDEFENDER on the strip's tag
//                   on "Bitdefender"; he looks up and shakes his head on "calls the claims"; she turns back to the screen as it cuts.
//   sceptic         close on the screen: a cream card slides in; BOLD, SPECULATIVE / CLAIMS types on with the words.
//   empty_folder    top-down on the news desk: her hand flips open an EVIDENCE folder on "no", leafs through: page after page is blank
//                   (one has two short lines and a paperclip); her hand lifts away on "check.". END state below (CONTINUITY row I).

// ---------- the voice: every time below comes from these words ----------
const hkA = 'a4_hack';
const hkBut = wd('But', V0('newsroom') - 0.2)[1], hkDark = wd('dark', hkBut)[1], hkSide = wd('side.', hkDark), hkNov = wd('November,', hkSide[2])[1];
const hkAnt = T(hkA, 'Anthropic says hackers'), hkHack = wd('hackers', hkAnt)[1], hkWeap = wd('weapon.', hkHack), hkIt = wd('It', hkWeap[2])[1];
const hkChina = T(hkA, "China's government"), hkBacked = wd('backed', hkChina)[1], hkThem = wd('them.', hkBacked), hkThey = wd('They', hkThem[2])[1];
const hkPosed = T(hkA, 'posed as'), hkSec = wd('security', hkPosed)[1], hkRes = wd('researchers', hkSec), hkClaude2 = wd('Claude', hkRes[2])[1];
const hkAuto = wd('automate', hkClaude2)[1], hkAtt = wd('attacks', hkAuto)[1];
const hkThirty = wd('thirty', T(hkA, 'about thirty')), hkOrg = wd('organisations.', hkThirty[1]);
const hkNot = T(hkA, 'Not everyone'), hkBuys = wd('buys', hkNot)[1];
const hkAR = T(hkA, 'A researcher'), hkBit = wd('Bitdefender', hkAR)[1], hkCalls = wd('calls', hkBit)[1];
const hkBold = T(hkA, 'bold and speculative'), hkSpec = wd('speculative,', hkBold), hkNo = T(hkA, 'no evidence'), hkEvid = wd('evidence', hkNo)[1];
const hkOthers = wd('others', hkEvid)[1], hkCheck = wd('check.', hkOthers);
// beats (s), all from the words above
const hkK = {
  tap: hkBut + 0.04, dim: hkDark + 0.02, glance: hkDark + 0.12, glanceBack: hkSide[2] + 0.1,                    // newsroom
  nov: V0('tv_hackers_wide') + 0.03, strip: hkAnt + 0.02, turn: hkAnt + 0.06, mon: [hkHack, hkHack + 0.16, hkHack + 0.32],   // tv_hackers_wide
  red: hkWeap[1] + 0.02, pulse: hkWeap[2] + 0.22,                                                                // claude_weapon
  bar: hkChina + 0.06, worried: hkBacked + 0.04,                                                                 // tv_hackers
  flip: hkPosed + 0.08, secW: hkSec, swing2: hkRes[2] + 0.04, monR: hkClaude2 + 0.02, auto: hkAuto, arrows: hkAtt + 0.02,   // badge
  lights: hkThirty[1], lightsEnd: hkOrg[1] - 0.05,                                                                // map_30
  back: hkNot + 0.04, q: hkNot + 0.06, raise: hkBuys + 0.04,                                                      // doubt
  feed: V0('researcher'), turn2: V0('researcher') + 0.12, bitTag: hkBit + 0.02, shakeR: hkCalls + 0.05,          // researcher
  card: hkBold + 0.02, w1: hkBold + 0.12, w2: hkSpec[1], w3: hkSpec[2] + 0.02,                                    // sceptic
  reach: hkNo - 0.2, open: hkNo + 0.02, page1: hkEvid + 0.25, page2: hkOthers + 0.41, lift: hkCheck[1] - 0.05 };   // empty_folder

// ---------- people (generic, unnamed; never likenesses) ----------
Object.assign(CAST, { hkNR: { skin: '#E8B894', hair: '#5A3A2A', top: '#3C4A6B', tie: '#F7B32B', legs: '#3C4A6B' },
  hkRS: { skin: '#B87452', hair: '#2B1E1A', top: '#7A8F7A', legs: '#4A4A57' } });
Object.assign(CASTDEF, { hkNR: { outfit: 'suit', hair: 'bun', build: 'petite' }, hkRS: { outfit: 'sweater', hair: 'short', glasses: true } });
SEED.hkNR = 4801; SEED.hkRS = 4802;
// the newsreader stands behind the desk (her body below the desk top is hidden by it; her hands rest ON her paper stack on the desk top)
const HK_NR = [1030, 915, 480], HK_STACK = [1005, 646];
function hkNRo(t) { const tc = twos(t);
  let f = 1, look = 0.35;
  if (tc >= hkK.glance && tc < hkK.glanceBack) look = -0.75;                                    // a glance up at the screen on "dark"
  if (tc >= hkK.turn && tc < hkK.back) f = -1;                                                  // turned to the screen through the footage
  if (tc >= hkK.turn2 && tc < V1('empty_folder')) f = -1;                                       // and again from the researcher's feed
  const sy = (t0 => tc >= t0 && tc < t0 + 0.1 ? 0.96 : 1);                                      // a 0.1 s squash sells each turn
  let syR = Math.min(sy(hkK.turn), sy(hkK.back), sy(hkK.turn2));
  const expr = tc >= hkK.worried && tc < hkK.back ? 'worried' : 'deadpan';
  let o = { x: HK_NR[0], y: HK_NR[1], H: HK_NR[2], f, look, syR, expr, build: 'petite' };
  o = perform(o, [['raise', hkK.raise, { D: 1.0 }]], tc);
  // the paper tap on "But": the stack lifts and taps down twice; her hands ride on it
  const lift = hkStackLift(tc), [sx, sy0] = HK_STACK;
  reachPose('hk_nrL', o, 'l', [sx - 52, sy0 - 14 - lift], 'open', 'hang'); reachPose('hk_nr2', o, 'r', [sx + 52, sy0 - 14 - lift], 'open', 'hk_nrL');
  return { ...o, pose: 'hk_nr2', pose2: undefined, pb: 1 }; }
const hkStackLift = tc => { const d = tc - hkK.tap; if (d < 0 || d > 0.5) return 0; return 16 * Math.abs(Math.sin(d / 0.5 * Math.PI * 2)); };
const hkNRon = () => castOn('hkNR');
// far: the whole figure (the desk covers her below its top); near (after the desk): her stack, then her two hands again, clipped to small
// circles round them, so the hands sit ON the desk top in front of its back edge
function hkNRfar(c, t) { if (hkNRon()) castFig(c, 'hkNR', hkNRo(t), SEED.hkNR, twos(t)); }
function hkNRnear(c, t) { const lift = hkStackLift(twos(t)); PROPS.papers(c, HK_STACK[0], HK_STACK[1] - lift, { n: 3, seed: 4810 });
  if (!hkNRon()) return; const o = hkNRo(t), hl = handOf('hkNR', o, 'l'), hr = handOf('hkNR', o, 'r');
  c.save(); c.beginPath(); c.arc(hl[0], hl[1], 30, 0, 7); c.moveTo(hr[0] + 30, hr[1]); c.arc(hr[0], hr[1], 30, 0, 7); c.clip(); castFig(c, 'hkNR', o, SEED.hkNR, twos(t)); c.restore(); }
const hkNRP = () => [HK_NR[0], HK_NR[1], HK_NR[2], 'hkNR'];

// ---------- the room ----------
// the wall painted back over the place's ON AIR box (it sat under the counter): same wall fill / stripes / monitor wall, same seeds
function hkWallPatch(c, t) { const { x0, x1, top, hz } = ROOM; c.save(); c.beginPath(); c.rect(1300, top + 1, 420, 140); c.clip();
  mshape(c, q => q.rect(x0, top, x1 - x0, hz - top), PT.sea, { seed: 800, dx: 9 });
  c.fillStyle = 'rgba(255,255,255,0.28)'; for (let x = x0; x < x1; x += 72) c.fillRect(x, top, 30, hz - top);
  PROPS.monitorWall(c, 1270, 280, 3, 2, 150, 100, t, { seed: 803 }); c.restore(); }
const HK_O = { extras: false, onAir: false, ticker: 'WORLD  ·  TECH  ·  SECURITY', tag: 'LATEST' };
function hkRoom(c, t) { drawPlace(c, 'newsroom', t, { ...HK_O, draw: hkTV(t) }, { far: cc => { hkWallPatch(cc, t); hkNRfar(cc, t); }, near: cc => hkNRnear(cc, t) }); }

// ---------- the footage on the big screen (its own 1900 x 486 canvas) ----------
const HK_CW = 1900, HK_CH = 486, HK_DARK = '#13161F', HK_RED = '#E8483A';
const hkTV = t => (c, x, y, w, h) => { c.save(); c.translate(x, y); c.scale(w / HK_CW, h / HK_CH); hkPic(c, t); c.restore(); };
function hkPic(c, t) {
  if (t < V0('tv_hackers_wide')) hkPicSide(c, t); else if (t < V0('claude_weapon')) hkPicRoom(c, t, false); else if (t < V0('tv_hackers')) hkPicWeapon(c, t);
  else if (t < V0('badge')) hkPicRoom(c, t, true); else if (t < V0('map_30')) hkPicBadge(c, t); else if (t < V0('researcher')) hkPicMap(c, t);
  else if (t < V0('sceptic')) hkPicFeed(c, t); else hkPicCard(c, t);
  hkStrip(c, t); }
function hkGlow(c, x, y, r, col, a) { if (a <= 0) return; c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
// a chat window on a monitor (p4.js chatWin, scaled to fit); red 0..1 floods it red
function hkChat(c, x, y, w, h, red, sd) { const s = w / 420; c.save(); c.translate(x, y); c.scale(s, s); chatWin(c, 0, 0, 420, h / s);
  if (red > 0) { c.globalAlpha = 0.72 * red; c.fillStyle = HK_RED; c.fillRect(0, 0, 420, h / s); c.globalAlpha = 1;
    mshape(c, q => { q.moveTo(210, h / s * 0.3); q.lineTo(250, h / s * 0.78); q.lineTo(170, h / s * 0.78); q.closePath(); }, '#FFFFFF', { seed: sd, dx: 0, dy: 0, lw: 4, line: red > 0.5 });   // a warning triangle
    if (red > 0.5) mtext(c, '!', 210, h / s * 0.72, 50, HK_RED, { seed: sd + 1 }); }
  c.restore(); }
// a monitor seen from in front of its user (its screen toward us): x, y = top-left; on 0..1 lights it; red 0..1
function hkMonitor(c, x, y, w, h, on, red, sd) {
  mshape(c, q => q.rect(x + w / 2 - 14, y + h, 28, 60), '#1E212B', { seed: sd, dx: 0, dy: 0, lw: 3 });
  mshape(c, q => q.rect(x - 10, y - 10, w + 20, h + 20), '#1E212B', { seed: sd + 1, dx: 0, dy: 0, lw: 3 });
  c.save(); c.fillStyle = '#0A0B10'; c.fillRect(x, y, w, h); c.restore();
  if (on > 0) { hkGlow(c, x + w / 2, y + h / 2, w * 0.95, red > 0.5 ? 'rgba(232,72,58,0.55)' : 'rgba(160,200,255,0.45)', on); c.save(); c.globalAlpha = on; hkChat(c, x, y, w, h, red, sd + 2); c.restore(); } }
// a hooded silhouette seen from behind (faceless by construction): x = centre, y = the picture's bottom; s scale; jig = a typing jiggle
function hkHood(c, x, y, s, jig, sd, rim) { const X = x + jig;
  const P = q => { q.moveTo(X - 130 * s, y + 20); q.quadraticCurveTo(X - 126 * s, y - 92 * s, X - 74 * s, y - 116 * s); q.quadraticCurveTo(X - 70 * s, y - 236 * s, X, y - 244 * s);
    q.quadraticCurveTo(X + 70 * s, y - 236 * s, X + 74 * s, y - 116 * s); q.quadraticCurveTo(X + 126 * s, y - 92 * s, X + 130 * s, y + 20); q.closePath(); };
  mshape(c, P, '#07080C', { seed: sd, dx: 0, dy: 0, lw: 3, ink: '#000000' });
  if (rim) { c.save(); c.globalAlpha = rim[1]; c.beginPath(); P(c); c.strokeStyle = rim[0]; c.lineWidth = 6; c.stroke(); c.restore(); } }
const hkTyping = (t, t0, t1, ph = 0) => t >= t0 && t < t1 ? 4 * Math.sin((t + ph) * 46) : 0;
// the dark side: a chat window glowing on a grey studio graphic; on "dark" a shadow sweeps over it from the left
function hkPicSide(c, t) { c.fillStyle = '#D6DEE6'; c.fillRect(0, 0, HK_CW, HK_CH); hkGlow(c, 1150, 230, 560, 'rgba(255,255,255,0.9)', 1);
  hkChat(c, 860, 50, 580, 300, 0, 4820);
  const p = E(since(t, hkK.dim, 0.5)); if (p > 0) { c.save(); c.globalAlpha = 0.82; c.fillStyle = HK_DARK; c.beginPath(); const xe = lerp(-200, 1180, p);
    c.moveTo(-10, -10); c.lineTo(xe + 160, -10); c.lineTo(xe - 160, HK_CH + 10); c.lineTo(-10, HK_CH + 10); c.closePath(); c.fill(); c.restore(); } }
// the hackers' room: three monitors (they flick on on "hackers"), a hooded silhouette in front of each; a server rack blinking on the left
const HK_ROW = [[820, 0], [1230, 1], [1640, 2]];
function hkPicRoom(c, t, red) { c.fillStyle = HK_DARK; c.fillRect(0, 0, HK_CW, HK_CH);
  // the window (blinds, a cold night light) and the rack, far left (seen in the wide views)
  mshape(c, q => q.rect(120, 60, 220, 250), '#1F2A3A', { seed: 4830, dx: 0, dy: 0, lw: 3, ink: '#000000' });
  hair(c, q => { for (let y = 80; y < 300; y += 22) { q.moveTo(126, y); q.lineTo(334, y); } }, 4831, { ink: '#3A4A62', lw: 3 });
  mshape(c, q => q.rect(420, 40, 160, 400), '#1A1C24', { seed: 4832, dx: 0, dy: 0, lw: 3, ink: '#000000' });
  for (let i = 0; i < 12; i++) { const on = Math.floor(t * 3 + i * 1.7) % 3 === 0; c.fillStyle = on ? '#5BD38A' : '#24302A'; c.fillRect(450 + (i % 2) * 60, 70 + Math.floor(i / 2) * 60, 14, 8); }
  mshape(c, q => q.rect(620, 330, 1280, 30), '#20232D', { seed: 4833, dx: 0, dy: 0, lw: 3, ink: '#000000' });   // the long desk
  for (const [x, i] of HK_ROW) { const on = red ? 1 : since(t, hkK.mon[i], 0.12), flick = on > 0 && on < 1 ? (Math.floor(t * 30) % 2 ? 0.4 : 1) : 1;
    hkMonitor(c, x - 150, 90, 300, 180, on * flick, red ? 1 : 0, 4840 + i * 5);
    hkHood(c, x, HK_CH, 1.05, hkTyping(t, red ? V0('tv_hackers') : hkK.mon[i] + 0.3, red ? V1('tv_hackers') : V1('tv_hackers_wide'), i) * (red ? 1 : 0.6) * (Math.floor(t * 2 + i) % 3 ? 1 : 0),
      4860 + i, on > 0 ? [red ? HK_RED : '#9FC8F0', 0.7 * on] : null); } }
// closer (seen only in the close view: the screen's right part, canvas x 1200-1900): one silhouette at a big monitor; the window floods
// red on "weapon", a second pulse in the pause after it
function hkPicWeapon(c, t) { c.fillStyle = HK_DARK; c.fillRect(0, 0, HK_CW, HK_CH);
  const red = since(t, hkK.red, 0.18), pulse = Math.max(0, 1 - Math.abs(t - hkK.pulse - 0.15) / 0.25);
  mshape(c, q => q.rect(1440, 26, 440, 320), '#1E212B', { seed: 4870, dx: 0, dy: 0, lw: 3 }); c.fillStyle = '#0A0B10'; c.fillRect(1456, 42, 408, 288);
  hkGlow(c, 1660, 190, 520 + 160 * pulse, red > 0 ? 'rgba(232,72,58,0.6)' : 'rgba(160,200,255,0.5)', 0.8 + 0.2 * pulse);
  hkChat(c, 1456, 42, 408, 288, red, 4871);
  if (pulse > 0) { c.save(); c.globalAlpha = 0.35 * pulse; c.fillStyle = HK_RED; c.fillRect(0, 0, HK_CW, HK_CH); c.restore(); }
  hkHood(c, 1360, HK_CH + 40, 1.45, hkTyping(t, V0('claude_weapon'), hkK.red - 0.05) + hkTyping(t, hkK.pulse + 0.4, V1('claude_weapon'), 1), 4875, [red > 0 ? HK_RED : '#9FC8F0', 0.8]); }
// the badge (close view only, canvas x 1200-1900): a hooded chest; the lanyard badge flips round to its front on "posed", SECURITY
// RESEARCHER writes on; he turns toward the monitor (the badge swings); the monitor lights red on "Claude", lines run down it on
// "automate", three red arrows fire off to the right on "attacks"
function hkPicBadge(c, t) { c.fillStyle = HK_DARK; c.fillRect(0, 0, HK_CW, HK_CH);
  const mon = since(t, hkK.monR, 0.12), turn = E(since(t, hkK.swing2, 0.35));
  mshape(c, q => q.rect(1640, 24, 250, 190), '#1E212B', { seed: 4880, dx: 0, dy: 0, lw: 3 }); c.fillStyle = '#0A0B10'; c.fillRect(1652, 36, 226, 166);
  if (mon > 0) { hkGlow(c, 1765, 120, 330, 'rgba(232,72,58,0.55)', mon); c.save(); c.globalAlpha = mon; hkChat(c, 1652, 36, 226, 166, 1, 4881); c.restore();
    // "automate": lines run down the window by themselves, a new one every 0.09 s
    const n = Math.floor(clamp((t - hkK.auto) / 0.09, 0, 60)); c.save(); c.beginPath(); c.rect(1658, 66, 214, 132); c.clip(); c.fillStyle = '#FFFFFF';
    for (let i = 0; i < n; i++) { const yy = 74 + ((i * 16) % 120), w = 60 + ((i * 53) % 130); c.globalAlpha = 0.85; c.fillRect(1668, yy, w, 7); } c.restore(); }
  // "attacks": three red arrows fire from under the monitor off the picture's right edge, one after another
  for (let i = 0; i < 3; i++) { const p = since(t, hkK.arrows + i * 0.13, 0.35); if (p <= 0) continue; const x = lerp(1700, 2010, p), y = 250 + i * 44;
    mshape(c, q => { q.moveTo(x - 90, y); q.lineTo(x, y); q.moveTo(x - 24, y - 18); q.lineTo(x, y); q.lineTo(x - 24, y + 18); }, null, { seed: 4882 + i, lw: 10, ink: HK_RED }); }
  // the chest: a dark hoodie, the head above the picture (never seen); it turns toward the monitor
  const cx = 1400 + 40 * turn;
  mshape(c, q => { q.moveTo(cx - 300, HK_CH + 20); q.quadraticCurveTo(cx - 290, 40, cx - 150, -20); q.lineTo(cx + 160, -20); q.quadraticCurveTo(cx + 290, 40, cx + 300, HK_CH + 20); q.closePath(); }, '#0C0D12', { seed: 4885, dx: 0, dy: 0, lw: 3, ink: '#000000' });
  hkGlow(c, cx + 240, 160, 220, 'rgba(232,72,58,0.35)', mon);
  // the lanyard and the badge: a pendulum about the lanyard's meeting point; it flips (scale x -1 -> 1) on "posed"
  const d1 = Math.max(0, t - hkK.flip), d2 = Math.max(0, t - hkK.swing2), sw = 0.12 * Math.exp(-3 * d1) * Math.sin(d1 * 9) * (t > hkK.flip ? 1 : 0) + 0.09 * Math.exp(-3.5 * d2) * Math.sin(d2 * 9) * (t > hkK.swing2 ? 1 : 0);
  const fl = t < hkK.flip ? -1 : Math.cos(Math.PI * (1 - E(clamp((t - hkK.flip) / 0.3))));
  c.save(); c.translate(cx, -10); c.rotate(sw);
  mshape(c, q => { q.moveTo(-100, 0); q.lineTo(-8, 66); q.moveTo(100, 0); q.lineTo(8, 66); }, null, { seed: 4886, lw: 7, ink: '#2E8B8B' });
  c.translate(0, 70); c.scale(Math.abs(fl) < 0.04 ? 0.04 : fl, 1);
  if (fl < 0) mshape(c, q => rrect(q, -105, 0, 210, 300, 16), '#F4F1EA', { seed: 4887, dx: 0, dy: 0, lw: 4 });
  else { mshape(c, q => rrect(q, -105, 0, 210, 300, 16), '#FFFFFF', { seed: 4887, dx: 0, dy: 0, lw: 4 }); mshape(c, q => q.rect(-105, 0, 210, 44), PB.teal, { seed: 4888, dx: 0, dy: 0, lw: 3 });
    mshape(c, q => q.rect(-56, 60, 112, 104), '#D9DDE3', { seed: 4889, dx: 0, dy: 0, lw: 3 });
    mshape(c, q => { q.arc(0, 100, 24, 0, 7); q.moveTo(-40, 164); q.quadraticCurveTo(0, 120, 40, 164); }, '#9AA0AA', { seed: 4890, dx: 0, dy: 0, lw: 2.6 });   // a blank photo
    writeOn(c, t, hkK.secW, 'SECURITY', 0, 218, 38, null, { rate: 22, seed: 4891 }); writeOn(c, t, hkK.secW + 0.38, 'RESEARCHER', 0, 268, 33, null, { rate: 24, seed: 4892 }); }
  c.restore(); }
// the map: a plain world (continents only: no borders, no flags); from "thirty" small buildings light red one by one; the count runs up
const HK_CONT = [[[470, 80], [640, 50], [800, 90], [760, 170], [690, 230], [600, 200], [520, 160]], [[700, 245], [790, 260], [800, 330], [740, 390], [700, 330]],
  [[980, 80], [1100, 60], [1160, 100], [1110, 160], [1010, 150]], [[1000, 180], [1130, 170], [1190, 240], [1120, 360], [1060, 330], [1010, 250]],
  [[1170, 70], [1400, 50], [1600, 90], [1580, 190], [1450, 250], [1300, 220], [1190, 160]], [[1580, 300], [1700, 290], [1730, 350], [1620, 370]]];
const HK_BLD = (() => { const R = rng(4900), P = [], box = [[490, 70, 760, 200], [710, 260, 790, 360], [990, 80, 1140, 150], [1020, 190, 1160, 300], [1200, 70, 1570, 200], [1600, 305, 1700, 350]], wt = [8, 2, 6, 3, 9, 2];
  box.forEach((b, i) => { for (let k = 0; k < wt[i]; k++) P.push([lerp(b[0], b[2], R()), lerp(b[1], b[3], R())]); });
  const o = P.map((p, i) => [R(), i]).sort((a, b) => a[0] - b[0]).map(x => P[x[1]]); return o; })();
const hkLitAt = i => hkK.lights + i * (hkK.lightsEnd - hkK.lights) / (HK_BLD.length - 1);
function hkPicMap(c, t) { c.fillStyle = '#1B2436'; c.fillRect(0, 0, HK_CW, HK_CH);
  HK_CONT.forEach((P, i) => mshape(c, q => { q.moveTo(P[0][0], P[0][1]); for (let k = 1; k <= P.length; k++) { const a = P[k % P.length], b = P[(k - 1) % P.length]; q.quadraticCurveTo(b[0], b[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } q.closePath(); }, '#3E5A73', { seed: 4910 + i, dx: 0, dy: 0, lw: 3, ink: '#8FB2C9' }));
  let lit = 0;
  HK_BLD.forEach(([x, y], i) => { const on = t >= hkLitAt(i); if (on) lit++; const k = on ? pop(since(t, hkLitAt(i), 0.25)) : 1;
    if (on) hkGlow(c, x, y - 12, 34, 'rgba(232,72,58,0.8)', 1);
    c.save(); c.translate(x, y); c.scale(k, k); mshape(c, q => { q.rect(-11, -26, 22, 26); q.moveTo(-14, -26); q.lineTo(0, -38); q.lineTo(14, -26); }, on ? HK_RED : '#C9D3DC', { seed: 4930 + i, dx: 0, dy: 0, lw: 2.4 }); c.restore(); });
  if (lit > 0) { const txt = lit >= HK_BLD.length ? '30' : String(Math.round(lit * 30 / HK_BLD.length));
    if (lit >= HK_BLD.length) tildeMark(c, 1640, 92, 44, 80, '#FFFFFF', 1);
    mtext(c, txt, 1740, 120, 80, HK_RED, { seed: 4960, align: 'center' }); } }
// the researcher's video link (close view only, canvas x 1200-1900): a warm room, a bookshelf, him at a desk behind a laptop (its lid's
// back toward us); he types, then looks up and shakes his head on "calls the claims"
function hkPicFeed(c, t) { c.fillStyle = '#F1E3C8'; c.fillRect(0, 0, HK_CW, HK_CH); const tc = twos(t);
  mshape(c, q => q.rect(1214, 30, 150, 330), PT.woodLt, { seed: 4970, dx: 0, dy: 0, lw: 3 });
  for (let r = 0; r < 3; r++) { mshape(c, q => q.rect(1214, 130 + r * 105, 150, 12), PT.woodDk, { seed: 4971 + r, dx: 0, dy: 0, lw: 2.4 });
    for (let b = 0; b < 4; b++) mshape(c, q => q.rect(1226 + b * 34, 52 + r * 105, 26, 78 - (b * 7) % 20), BOOK_COLS[(b + r) % 6], { seed: 4975 + r * 9 + b, dx: 0, dy: 0, lw: 2 }); }
  mshape(c, q => q.rect(1712, 36, 170, 150), PT.sky, { seed: 4999, dx: 0, dy: 0, lw: 3 });
  const looking = tc >= hkK.shakeR - 0.25, o = perform({ x: 1530, y: 600, H: 480, f: 1, look: looking ? 0.5 : 0.2, expr: looking ? 'deadpan' : 'thinking',
    ...(looking ? {} : busy('type', tc, 41, 480)) }, [['shake', hkK.shakeR, { D: 1.1 }]], tc);
  if (castOn('hkRS')) castFig(c, 'hkRS', o, SEED.hkRS, tc);
  mshape(c, q => q.rect(1190, 420, 720, 90), PT.wood, { seed: 5000, dx: 0, dy: 0, lw: 3 });
  mshape(c, q => { q.moveTo(1440, 420); q.lineTo(1458, 360); q.lineTo(1620, 360); q.lineTo(1638, 420); q.closePath(); }, '#9AA0AA', { seed: 5001, dx: 0, dy: 0, lw: 3 }); }
// the sceptic's card (close view only): slides in on "bold", the source's words type on with the narration
function hkPicCard(c, t) { c.fillStyle = '#22304A'; c.fillRect(0, 0, HK_CW, HK_CH);
  const x = lerp(1960, 1256, snapOut(clamp((t - hkK.card) / 0.3)));
  mshape(c, q => q.rect(x, 24, 624, 336), PT.cream, { seed: 5010, dx: 4, dy: 3, lw: 4 });
  mtext(c, '“', x + 46, 112, 110, PB.coral, { seed: 5011 });
  writeOn(c, t, hkK.w1, 'BOLD,', x + 90, 116, 72, null, { rate: 14, align: 'left', seed: 5012 });
  writeOn(c, t, hkK.w2, 'SPECULATIVE', x + 90, 214, 72, null, { rate: 26, align: 'left', seed: 5013 });
  writeOn(c, t, hkK.w3, 'CLAIMS', x + 90, 326, 92, PB.coral, { rate: 18, align: 'left', seed: 5014 }); }
// the lower-third strip: a coral tag box at the picture's RIGHT end (so the close views, which see only the right part, keep it):
// REPORTED BY ANTHROPIC from "Anthropic says" to the researcher's cut, BITDEFENDER from "Bitdefender"; in tv_hackers only, a white bar
// left of it with the headline BACKED BY CHINA'S GOVERNMENT? (Anthropic's belief, beside the REPORTED BY ANTHROPIC tag)
const HK_SY = 372, HK_SH = 76, HK_TX = 1270, HK_TW = 620, HK_BX = 410;
function hkStrip(c, t) { const ant = t >= hkK.strip && t < V0('researcher'), bit = t >= hkK.bitTag;
  if (!ant && !bit) return; const t0 = ant ? hkK.strip : hkK.bitTag, sl = E(clamp((t - t0) / 0.2));
  if (ant && t >= hkK.bar && t < V0('badge')) { const b = E(clamp((t - hkK.bar) / 0.2)); c.save(); c.beginPath(); c.rect(0, 0, HK_TX, HK_CH); c.clip(); c.translate(lerp(-900, 0, b), 0);
    mshape(c, q => q.rect(HK_BX, HK_SY + 6, HK_TX - HK_BX + 10, HK_SH - 6), '#FFFFFF', { seed: 5020, dx: 3, dy: 2, lw: 3 });
    mtext(c, "BACKED BY CHINA'S GOVERNMENT?", HK_BX + 20, HK_SY + 56, 42, null, { align: 'left', seed: 5021 }); c.restore(); }
  c.save(); c.translate(lerp(HK_CW - HK_TX, 0, sl), 0); mshape(c, q => q.rect(HK_TX, HK_SY, HK_TW, HK_SH), PB.coral, { seed: 5022, dx: 3, dy: 2, lw: 3 });
  mtext(c, ant ? 'REPORTED BY ANTHROPIC' : 'BITDEFENDER', HK_TX + HK_TW / 2, HK_SY + 53, 42, '#FFFFFF', { seed: 5023 + (ant ? 0 : 1) }); c.restore(); }

// ---------- the folder on the news desk (top-down) ----------
// the desk top (light), her paper stack top left, her mug top right; the EVIDENCE folder: spine at x 900, 560 x 420 (y 360-780).
// Leaves turn about the spine: p 0 = lying right (closed), 1 = lying left (open). Her hand flicks each leaf over at its free edge (it
// carries the edge to the spine, then lets it fall open) and goes back for the next.
const HK_FD = { sx: 900, y0: 360, w: 560, h: 420 };
const hkPageP = (t, t0, d = 0.34) => E(clamp((t - t0) / d));
function hkLeaf(c, p, col, sd, inset, after) { const { sx, y0, w, h } = HK_FD, k = Math.cos(Math.PI * p), ww = w - 2 * inset, ex = sx + ww * k, lift = Math.sin(Math.PI * p) * 36;
  mshape(c, q => { q.moveTo(sx, y0 + inset); q.lineTo(ex, y0 + inset - lift); q.lineTo(ex, y0 + h - inset + lift * 0.3); q.lineTo(sx, y0 + h - inset); q.closePath(); }, col, { seed: sd, dx: 2, dy: 1, lw: 2.8 });
  if (after) { c.save(); c.translate(sx, 0); c.scale(k, 1); after(c); c.restore(); } }
// page 1 (top): two short grey lines and a paperclip; page 2 and the last page: blank
const hkLines = c => { hair(c, q => { q.moveTo(50, HK_FD.y0 + 80); q.lineTo(250, HK_FD.y0 + 80); q.moveTo(50, HK_FD.y0 + 118); q.lineTo(180, HK_FD.y0 + 118); }, 5047, { lw: 4, ink: '#8A8F99' });
  mshape(c, q => { q.moveTo(420, HK_FD.y0 + 6); q.lineTo(420, HK_FD.y0 + 72); q.lineTo(444, HK_FD.y0 + 72); q.lineTo(444, HK_FD.y0 + 22); }, null, { seed: 5048, lw: 4, ink: '#8A8F99' }); };
function hkFolderView(c, t) { const tc = twos(t), { sx, y0, w, h } = HK_FD;
  deskTop(c, '#E4ECEE', 5030);
  PROPS.papers(c, 430, 330, { n: 3, seed: 4810 }); mshape(c, q => q.arc(1560, 320, 46, 0, 7), '#FFFFFF', { seed: 5031, dx: 2, dy: 1 }); mshape(c, q => q.arc(1560, 320, 30, 0, 7), '#6B4A2E', { seed: 5032, dx: 0, dy: 0, lw: 2.4 });
  // the back panel with its tab (EVIDENCE), the last page (blank)
  mshape(c, q => q.rect(sx + 30, y0 - 46, 230, 56), '#E9C58F', { seed: 5051, dx: 2, dy: 1, lw: 3 }); mtext(c, 'EVIDENCE', sx + 145, y0 - 8, 34, null, { seed: 5052 });
  mshape(c, q => q.rect(sx, y0, w, h), '#E9C58F', { seed: 5033, dx: 3, dy: 2, lw: 3 });
  hkLeaf(c, 0, '#FFFFFF', 5049, 20);
  const cov = hkPageP(tc, hkK.open, 0.36), P1 = hkPageP(tc, hkK.page1), P2 = hkPageP(tc, hkK.page2);
  const leaves = [[cov, '#E9C58F', 5050, 0, c2 => mtext(c2, 'EVIDENCE', w / 2, y0 + h / 2 + 22, 64, null, { seed: 5053 }), '#F0D3A1'],
    [P1, '#FFFFFF', 5046, 20, hkLines, '#FFFFFF'], [P2, '#FFFFFF', 5043, 20, null, '#FFFFFF']];
  // lying left (open) first, in the order they turned (the cover at the bottom); then lying right, bottom first (page 2, page 1, cover)
  leaves.filter(L => L[0] >= 0.5).forEach(L => hkLeaf(c, L[0], L[5], L[2], L[3]));
  leaves.filter(L => L[0] < 0.5).reverse().forEach(L => hkLeaf(c, L[0], L[1], L[2], L[3], L[0] < 0.25 ? L[4] : null));
  hkArm(c, t); }
// her hand: rests top right, reaches the cover's free edge, carries it to the spine (the leaf falls open by itself), goes back for page 1,
// page 2, then rests on the open folder's right and lifts away on "check."
const hkLerp2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
function hkHandAt(t) { const { sx, y0, w, h } = HK_FD, rest = [1200, 270], yy = y0 + h * 0.62, edge = (t0, d, inset) => [sx + (w - 2 * inset) * Math.cos(Math.PI * hkPageP(t, t0, d)), yy];
  const legs = [[hkK.open, 0.36, 0], [hkK.page1, 0.34, 20], [hkK.page2, 0.34, 20]]; let from = rest, fromT = hkK.reach;
  for (const [t0, d, ins] of legs) { const start = [sx + w - 2 * ins, yy];
    if (t < t0) return t < fromT ? from : hkLerp2(from, start, E((t - fromT) / Math.max(0.05, t0 - fromT)));
    if (t < t0 + d / 2) return edge(t0, d, ins);                               // carries the free edge up to the spine
    from = [sx + 30, yy - 10]; fromT = t0 + d / 2;                             // lets go there
  }
  const settle = [sx + 260, yy + 40]; if (t < hkK.lift) return hkLerp2(from, settle, E((t - fromT) / 0.3)); return hkLerp2(settle, rest, E((t - hkK.lift) / 0.4)); }
function hkArm(c, t) { const [hx, hy] = hkHandAt(twos(t)), sh = [1130, 40];
  mshape(c, q => capsule(q, sh[0], sh[1], hx + 6, hy - 40, 70, 52), '#3C4A6B', { seed: 5060, dx: 3, dy: 2 });
  mshape(c, q => q.ellipse(hx + 4, hy - 46, 50, 22, Math.atan2(hy - sh[1], hx - sh[0]) + Math.PI / 2, 0, 7), '#FFFFFF', { seed: 5061, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.ellipse(hx, hy - 8, 34, 42, 0, 0, 7), '#E8B894', { seed: 5062, dx: 2, dy: 1 }); }

// ---------- the views ----------
const hkTVv = (mv, extra) => ({ mv, draw: (c, t) => { hkRoom(c, t); if (extra) extra(c, t); }, ppl: () => [hkNRP()] });
// The close views (claude_weapon, badge, researcher, sceptic) fill the frame with the screen's right part (z ~4.45-4.56; Part 3's TV
// closes were z 5): the frame's bottom stays above her bun (wholly out), its top at the room's top, and the screen's right edge left of
// the counter's corner, so the counter sits on the wall. researcher -> sceptic is a hard cut on the exact framing (the screen's picture
// changes, the camera carries on).
Object.assign(VIEWS, {
  // the whole studio, hand-held
  newsroom: hkTVv(MOVE.hand([1.0, 960, 540], { hand: 1.4 })),
  // full: screen + desk + her, a slow pan right; NOVEMBER 2025 on the wall below the monitor wall, right of her
  tv_hackers_wide: hkTVv({ a: [1.5, 835, 512], b: [1.55, 845, 510] }, (c, t) => swipeLabel(c, t, hkK.nov, 1172, 600, 'NOVEMBER 2025', { size: 30, seed: 5070 })),
  // close: the screen fills the frame, a slow push
  claude_weapon: hkTVv({ a: [4.45, 1030, 272], b: [4.5, 1034, 271.5] }),
  // medium: the screen over her (she watches), a slow pan
  tv_hackers: hkTVv({ a: [1.72, 860, 466], b: [1.76, 875, 462] }),
  // close: the screen fills the frame, a slow pan right with him
  badge: hkTVv({ a: [4.45, 1030, 272], b: [4.5, 1045, 271.5] }),
  // medium on the screen, a slow drift
  map_30: hkTVv({ a: [1.78, 878, 456], b: [1.82, 885, 455] }),
  // medium-wide, whip in: the ? pops over the screen
  doubt: hkTVv(MOVE.whip([1.55, 860, 500]), (c, t) => popIn(c, t, hkK.q, 690, 330, q => mtext(q, '?', 0, 70, 220, PB.coral, { seed: 5075, lw: 9 }), { dur: 0.3 })),
  // close: the screen fills the frame (the video link), a slow push
  researcher: hkTVv({ a: [4.45, 1030, 272], b: [4.5, 1032, 271.5] }),
  // close, from researcher's last framing, pushing on
  sceptic: hkTVv({ a: [4.5, 1032, 271.5], b: [4.56, 1036, 271] }),
  // top-down on the desk, a slow push toward the folder
  empty_folder: { mv: { a: [1.22, 960, 545], b: [1.27, 945, 552] }, draw: hkFolderView } });
Object.assign(ALIVE_QUIET, {});
Object.assign(LAYOUT_OK, { doubt: { '?': 'the script: a question mark pops over the TV (it is meant to sit on the screen)' } });

// ---------- sounds: every visible action, nothing else ({serious}: no emotion sounds, no gag, no host) ----------
// Bed: the newsroom's office hum over the whole block (one bed: the cuts inside the newsroom never restart it; the folder is on its desk).
BEDS.push(['office-ambience', V0('newsroom'), V1('empty_folder'), null]);
// No designed hit ({serious}). Strongest beat: the chat window flooding red on "weapon" (hkK.red, 166.36 s), anchor 'suspense-bass', with
// its second red pulse in the pause after "weapon." (hkK.pulse) on 'radio-static'.
EVENT_BLOCKS.push((add, ev, S) => {
  // newsroom: the paper tap (two taps), the shadow over the screen, her glance up and back
  add(hkK.tap, 'papers-moving', -22); add(hkK.tap + 0.25, 'paper-flick', -26);
  add(hkK.dim, 'suspense-bass', -22); add(hkK.dim + 0.02, 'whoosh-air', -30); add(hkK.glance, 'sweep-small', -32); add(hkK.glanceBack, 'sweep-small', -34);
  // tv_hackers_wide: NOVEMBER 2025, the strip, her turn, three monitors flicking on
  add(hkK.nov, S.badge, -14); add(hkK.strip, 'sweep-small', -24); add(hkK.strip + 0.1, S.badge, -18); add(hkK.turn, 'quick-swoosh-accent', -30);
  hkK.mon.forEach((t0, i) => add(t0, 'light-switch', -22 - 2 * i)); add(hkK.mon[2] + 0.35, S.typing, -30);
  // claude_weapon: typing, the red flood, the pulse, typing again
  add(V0('claude_weapon') + 0.02, S.typing, -27); add(hkK.red, 'suspense-bass', -16); add(hkK.red + 0.02, 'radio-static', -30);
  add(hkK.pulse, 'radio-static', -26); add(hkK.pulse + 0.4, S.typing, -29);
  // tv_hackers: typing, the headline bar, her face
  add(V0('tv_hackers') + 0.02, S.typing, -28); add(hkK.bar, 'sweep-small', -24); add(hkK.bar + 0.12, S.badge, -16); add(hkK.worried, 'sweep-small', -32);
  add(hkThem[2] + 0.05, S.typing, -30);
  // badge: the flip, SECURITY RESEARCHER, his turn (the badge swings), the monitor, the lines, the arrows
  add(hkK.flip, 'quick-swoosh-accent', -24); add(hkK.flip + 0.22, 'paper-flick', -26); add(hkK.secW, S.write, -20);
  add(hkK.swing2, 'quick-swoosh-accent', -30); add(hkK.monR, 'light-switch', -22); add(hkK.monR + 0.02, 'suspense-bass', -26);
  add(hkK.auto, 'typewriter-click', -24); add(hkK.auto + 0.25, S.typing, -28);
  [0, 1, 2].forEach(i => add(hkK.arrows + i * 0.13, 'whoosh-fast', -26 - i));
  // map_30: the graphic, ten soft ticks as the buildings light, the count's last number
  add(V0('map_30') + 0.02, 'sweep-small', -28);
  for (let i = 0; i < HK_BLD.length; i += 3) add(hkLitAt(i), 'key-single', -30);
  add(hkLitAt(HK_BLD.length - 1) + 0.05, S.pop, -20);
  // doubt: the ?, her turn back to us, her eyebrow
  add(V0('doubt') - 0.02, S.swoosh, -18); add(hkK.q, S.pop, -14); add(hkK.back, 'quick-swoosh-accent', -30); add(hkK.raise, 'sweep-small', -30);
  // researcher: the link cuts in, his typing, her turn back to the screen, BITDEFENDER, his head shake
  add(hkK.feed + 0.01, 'tape-switch', -26); add(hkK.turn2, 'quick-swoosh-accent', -30);
  ev.push(...busyEvents('type', hkK.feed + 0.1, hkK.shakeR - 0.3, 41, { gain: -30 }));
  add(hkK.bitTag, 'sweep-small', -24); add(hkK.bitTag + 0.1, S.badge, -16); add(hkK.shakeR, 'sweep-small', -28);
  // sceptic: the card slides in, the words type on
  add(hkK.card, S.slide, -14); add(hkK.w1, 'typewriter-click', -20); add(hkK.w2, 'typewriter-click', -20); add(hkK.w3, 'typewriter-click', -18);
  // empty_folder: her hand reaches, the cover flips open, three pages leafed, her hand lifts
  add(hkK.reach, 'sweep-small', -30); add(hkK.open, 'paper-page-big', -16); add(hkK.page1, 'paper-flick', -18); add(hkK.page2, 'paper-flick', -20);
  add(hkK.lift, 'sweep-small', -30);
});

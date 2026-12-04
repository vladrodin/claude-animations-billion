// p6_pentagon.js: Part 6 block D "pentagon" (slide:label_off .. calendar_back), script shot a6_pentagon, {serious}, {aim: sting}. Prefix pn.
// Edit ONLY this file for these views. No host, no gag, no comic acting, no emotion sounds. Places: the Pentagon corridor (kit `corridor`, its far
// door redrawn bigger here with a glass pane so the room behind it reads), THE file + a tear-off desk calendar on the grey Pentagon desk
// (p5_court.js's CT_DESK grey), Part 5's newsroom (p5_raid.js `ra`, copied under `pn`: the same generic newsreader, the same wall patch), and a
// plain dark map of the Gulf region (sketchy coasts, no borders, no names, no explosions) that is the studio's news graphic.
//   label_off      close (hand-held) on the corridor's far door: the SUPPLY CHAIN RISK sticker (stamp look); a red line strikes through it on
//                  "strikes down"; on "label." it peels and drops to the floor; the door stays shut, its reader blinks red
//   door_shut      medium of the corridor's end (slow pan): the door stays shut, the reader blinks red on "doesn't force"; NO RESTART on "restart";
//                  through the glass a CLAUDE badge lies unused on a desk, circled on "Claude"
//   ruling_desk    top-down on the grey desk (slow pan): THE file (RISK / BLOCKED / UNLAWFUL) is pushed aside by an official's hand on "deadline";
//                  the calendar shows AUG; tag LATE-AUGUST DEADLINE on "late"
//   oct_calendar   close on the calendar: AUG -> SEP -> OCT on "October" (tag OCTOBER 2026); the official's phone lights on "official"
//   unplug         close (hand-held) on the screen wall: a worker's hand grips the CLAUDE screen's plug on "stopped", tugs on "Anthropic's"; BIG BEAT
//                  ~0.45 s after "products.": the plug pops out, the screen goes dark (a jolt)
//   bbc_desk       the newsroom (Part 5's D), medium, slow pan: REPORTED BY THE BBC on "BBC"; she squares her papers on "hears"; on "Claude" she
//                  turns to the screen, the Gulf map brightens and a CLAUDE chat icon pops on it
//   map_iran       the map whole (slow push): the icon pulses on "operations"; a coral ring round Iran's Gulf coast + REPORTED on "Iran"
//   calendar_back  the calendar close again (hand-held, oct_calendar's framing), on its dated OCTOBER 2026 page: a back-arrow on "until", a ring hops back 7 days, DAYS BEFORE on "days"

// ---------- the voice: every time below comes from these words ----------
const pnWin = wd('Winning', V0('label_off') - 0.3), pnStrikes = wd('strikes', pnWin[1]), pnLabelW = wd('label', pnStrikes[1]);
const pnDoesnt = wd("doesn't", pnLabelW[1]), pnRestart = wd('restart', pnDoesnt[1]), pnClaude1 = wd('Claude', pnRestart[1]);
const pnLate = wd('late', V0('ruling_desk') - 0.3), pnDeadline = wd('deadline', pnLate[1]);
const pnOct = wd('October', V0('oct_calendar') - 0.2), pnOfficial = wd('official', pnOct[1]);
const pnStopped = wd('stopped', pnOfficial[1]), pnAnth = wd("Anthropic's", pnStopped[1]), pnProducts = wd('products', pnAnth[1]);
const pnBBC = wd('BBC', V0('bbc_desk') - 0.2), pnHears = wd('hears', pnBBC[1]), pnThing = wd('thing', pnHears[1]), pnClaude2 = wd('Claude', pnThing[1]);
const pnOper = wd('operations', pnClaude2[1]), pnIran = wd('Iran', pnOper[1]);
const pnUntil = wd('until', pnIran[1]), pnDays = wd('days', pnUntil[1]);

// ---------- the beats ----------
const PN_L = { blink: pnWin[1] + 0.1, strike: pnStrikes[1] + 0.02, peel: pnLabelW[1] + 0.05, fall: pnLabelW[2] + 0.05, land: pnLabelW[2] + 0.4 };
const PN_D = { blink: pnDoesnt[1] + 0.02, cue: pnRestart[1], circ: pnClaude1[1] + 0.02 };
const PN_R = { in: V0('ruling_desk') + 0.05, touch: V0('ruling_desk') + 0.45, tag: pnLate[1], push: pnDeadline[1], let: pnDeadline[1] + 0.42, out: pnDeadline[1] + 0.82 };
const PN_O = { flip: pnOct[1] - 0.08, tag: pnOct[1], phone: pnOfficial[1] };
const PN_POP = pnProducts[2] + 0.45;                                   // BIG BEAT: the plug pops out, the CLAUDE screen dies (pause after "products.")
const PN_U = { in: pnStopped[1] + 0.03, grip: pnStopped[1] + 0.43, tug: pnAnth[1] + 0.05, brace: PN_POP - 0.16, pop: PN_POP, sag: PN_POP + 0.3 };
const PN_N = { tag: pnBBC[1], sq: pnHears[1] + 0.02, worry: pnThing[1], turn: pnClaude2[1] + 0.02, icon: pnClaude2[1] + 0.08 };
const PN_M = { pulse: pnOper[1], ring: pnIran[1] + 0.02 };
const PN_B = { arrow: pnUntil[1] + 0.03, flip: pnUntil[1] + 0.12, cue: pnDays[1] };

// ---------- small props (this block's own; copied from p5_lines.js / p5_raid.js under pn) ----------
// a hand at (x, y) on the end of a sleeve that runs off toward angle `ang` (p5_lines.js lnHand)
function pnHand(c, x, y, ang, o = {}) { const sd = o.seed || 6600, w = o.w || 70, L = o.L || 1500, ca = Math.cos(ang), sa = Math.sin(ang), sk = o.skin || '#C68A5E';
  mshape(c, q => capsule(q, x + ca * 40, y + sa * 40, x + ca * L, y + sa * L, w / 2, w / 2), o.sleeve || '#6E7480', { seed: sd, dx: 2, dy: 1 });
  mshape(c, q => capsule(q, x + ca * 34, y + sa * 34, x + ca * 52, y + sa * 52, w / 2 + 3, w / 2 + 3), '#FFFFFF', { seed: sd + 1, dx: 1, dy: 1, lw: 2.6 });
  at(c, x, y, o.s || 1, q => { q.rotate(ang + Math.PI);
    mshape(q, p => p.ellipse(0, 0, o.fist ? 30 : 40, 30, 0, 0, 7), sk, { seed: sd + 2, dx: 1, dy: 1, lw: 2.8 });
    mshape(q, p => p.ellipse(o.fist ? 8 : 12, -24, 17, 10, -0.5, 0, 7), sk, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 }); }); }
// keyframed path: K = [[t, x, y], ...]; eased between keys (p5_lines.js lnPath)
function pnPath(t, K) { if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = E((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return [lerp(K[i - 1][1], K[i][1], u), lerp(K[i - 1][2], K[i][2], u)]; }
  const L = K[K.length - 1]; return [L[1], L[2]]; }
function pnClip(c, fn) { c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.clip(); try { fn(); } finally { c.restore(); } }
// THE badge (p5_lines.js lnBadge): a white card printed CLAUDE (a chat-bubble picture, not a logo), top centre at (x, y), scale s
function pnBadge(c, x, y, s = 1, rot = 0, o = {}) { const sd = o.seed || 6610; at(c, x, y, s, q => { q.rotate(rot);
    mshape(q, p => p.rect(-8, -6, 16, 26), '#C9CED6', { seed: sd, dx: 1, dy: 1, lw: 2 });
    mshape(q, p => rrect(p, -130, 14, 260, 370, 18), '#FFFFFF', { seed: sd + 1, dx: 3, dy: 2, lw: 3.4 });
    mshape(q, p => rrect(p, -130, 14, 260, 74, 18), PB.teal, { seed: sd + 2, dx: 2, dy: 1, lw: 3 });
    mshape(q, p => rrect(p, -30, 34, 60, 14, 7), '#FFFFFF', { seed: sd + 3, dx: 1, dy: 1, lw: 2 });
    mshape(q, p => p.rect(-70, 112, 140, 118), '#EDEAF6', { seed: sd + 4, dx: 2, dy: 1, lw: 2.6 });
    mshape(q, p => { rrect(p, -44, 134, 88, 56, 18); p.moveTo(-20, 188); p.lineTo(-32, 212); p.lineTo(-4, 190); }, PB.lavender, { seed: sd + 5, dx: 1, dy: 1, lw: 2.4 });
    for (let i = 0; i < 3; i++) mshape(q, p => p.arc(-20 + i * 20, 162, 5, 0, 7), PB.ink, { seed: sd + 6 + i, dx: 0, dy: 0, lw: 1 });
    mtext(q, 'CLAUDE', 0, 286, 50, PB.ink, { seed: sd + 10, lw: 4 });
    mshape(q, p => { for (let i = 0; i < 14; i++) { const bx = -84 + i * 12 + (i % 3 ? 0 : 3); p.moveTo(bx, 316); p.lineTo(bx, 356); } }, null, { seed: sd + 11, lw: 2.4 }); }); }
// a small chat-window icon (p5_raid.js raChatIcon), centred at (x, y), s its scale (70 x 52 at 1)
function pnChatIcon(c, x, y, s, sd) { at(c, x, y, s, q => { mshape(q, p => rrect(p, -35, -26, 70, 52, 8), '#FFFFFF', { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  mshape(q, p => rrect(p, -35, -26, 70, 15, 6), PB.lavender, { seed: sd + 1, dx: 1, dy: 1, lw: 2 });
  q.fillStyle = '#9AA3B0'; q.fillRect(-24, -2, 40, 5); q.fillRect(-24, 10, 28, 5); }); }

// ---------- the corridor: the kit's place + its far door redrawn bigger, with a glass pane (the room behind: a desk, the unused badge) ----------
const PN_DR = { x: 870, y: 390, w: 180, h: 250 }, PN_GL = { x: 897, y: 408, w: 126, h: 92 }, PN_RD = [1102, 520], PN_LB = [958, 578], PN_LW = 164, PN_LH = 60;
const PN_BLINKS = [PN_L.blink, PN_D.blink];
function pnReader(c, t) { const [x, y] = PN_RD, b = PN_BLINKS.some(b0 => t >= b0 && t < b0 + 0.3);
  mshape(c, q => rrect(q, x - 18, y - 32, 36, 64, 6), '#8E949E', { seed: 6620, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => q.arc(x, y - 15, 7, 0, 7), b ? '#FF5A4A' : '#B8423A', { seed: 6621, dx: 0, dy: 0, lw: 2 });
  mshape(c, q => rrect(q, x - 11, y + 2, 22, 20, 3), '#C9CED6', { seed: 6622, dx: 1, dy: 1, lw: 2 });
  if (b) { c.save(); c.globalAlpha = 0.4; c.fillStyle = '#FF8A7A'; c.beginPath(); c.arc(x, y - 15, 20, 0, 7); c.fill(); c.restore(); } }
function pnDoor(c, t) { const D = PN_DR, G = PN_GL;
  mshape(c, q => q.rect(D.x - 10, D.y - 10, D.w + 20, D.h + 10), '#6E7480', { seed: 6630, dx: 2, dy: 1 });
  mshape(c, q => q.rect(D.x, D.y, D.w, D.h), '#A3A9B3', { seed: 6631, dx: 3, dy: 2 });
  // the room behind the glass: a pale wall, a desk top, THE badge lying on it (unused), its lanyard coiled beside it
  c.save(); c.beginPath(); c.rect(G.x, G.y, G.w, G.h); c.clip();
  c.fillStyle = '#EDE6D4'; c.fillRect(G.x, G.y, G.w, G.h);
  mshape(c, q => q.rect(G.x - 10, 466, G.w + 20, 50), WOOD, { seed: 6632, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(976, 470); q.bezierCurveTo(1000, 452, 1018, 476, 998, 486); q.bezierCurveTo(984, 494, 990, 472, 1012, 480); }, null, { seed: 6633, lw: 3, col: PB.teal });
  c.save(); c.translate(950, 482); c.scale(1, 0.62); pnBadge(c, 0, -34, 0.17, -0.12); c.restore();
  c.fillStyle = 'rgba(190,220,236,0.28)'; c.fillRect(G.x, G.y, G.w, G.h);
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 5; c.beginPath(); c.moveTo(G.x + 16, G.y + G.h - 8); c.lineTo(G.x + 52, G.y + 8); c.stroke(); c.restore();
  mshape(c, q => q.rect(G.x, G.y, G.w, G.h), null, { seed: 6634, lw: 3 });
  // the handle (a lever) and the kick plate
  mshape(c, q => rrect(q, 1022, 516, 14, 30, 4), '#6E7480', { seed: 6635, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => capsule(q, 1029, 528, 996, 532, 6, 5), '#C9CED6', { seed: 6636, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => q.rect(D.x + 8, D.y + D.h - 30, D.w - 16, 24), '#8E949E', { seed: 6637, dx: 1, dy: 1, lw: 2 });
  pnReader(c, t); }
// the SUPPLY CHAIN RISK sticker (Part 5's stamp look): on the door, struck through in red on "strikes", peels on "label." and drops to the floor
// (the stamp look drawn flat: a coral double border and coral words, no punched ink holes, so the words read at every size)
function pnSticker(c, t) { const sp = clamp((t - PN_L.strike) / 0.35), w = PN_LW, h = PN_LH;
  mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#FFFFFF', { seed: 6640, dx: 2, dy: 1, lw: 2.6 });
  c.save(); c.rotate(-0.03); c.lineJoin = 'round'; c.strokeStyle = PB.coral; c.lineWidth = 3.2; c.beginPath(); rrect(c, -w / 2 + 6, -h / 2 + 5, w - 12, h - 10, 5); c.stroke();
  c.lineWidth = 1.4; c.beginPath(); rrect(c, -w / 2 + 10, -h / 2 + 9, w - 20, h - 18, 3); c.stroke();
  mtext(c, 'SUPPLY CHAIN', 0, -2, 21, PB.coral, { seed: 6641, lw: 0.9, passes: 1, ink: '#B8423A' }); mtext(c, 'RISK', 0, 20, 21, PB.coral, { seed: 6642, lw: 0.9, passes: 1, ink: '#B8423A' }); c.restore();
  if (sp > 0) strokePart(c, [[-74, 6], [-30, 3], [20, 0], [74, -5]], sp, '#B8423A', 5); }
function pnLabel(c, t) { const [x0, y0] = PN_LB; c.save();
  if (t < PN_L.fall) { const k = E(clamp((t - PN_L.peel) / 0.25)); c.translate(x0 - PN_LW / 2, y0 - PN_LH / 2); c.rotate(0.12 * k); c.translate(PN_LW / 2, PN_LH / 2); }
  else { const u = clamp((t - PN_L.fall) / (PN_L.land - PN_L.fall)), g = u * u, b = t > PN_L.land ? Math.exp(-14 * (t - PN_L.land)) * Math.sin((t - PN_L.land) * 30) * 3 : 0;
    c.translate(lerp(x0, 990, u), lerp(y0, 662, g) - Math.abs(b)); c.rotate(lerp(0.12, 0.22, u)); c.scale(lerp(1, 0.92, u), lerp(1, 0.38, g)); }
  pnSticker(c, t); c.restore(); }
// the screen wall's CLAUDE screen (kit index 3: column 1, lower row): its quad, as the kit draws it
const PN_SK = 3;
function pnScr() { const { x0, top } = ROOM, ex0 = 760, et = 330, j = Math.floor(PN_SK / 2), r = PN_SK % 2, yAt = (x, ya, yb) => lerp(ya, yb, (x - x0) / (ex0 - x0));
  const xa = lerp(x0 + 40, ex0 - 30, j / 4), xb = lerp(x0 + 40, ex0 - 30, (j + 0.82) / 4);
  return { xa, xb, ya: yAt(xa, top + 110 + r * 220, et + 40 + r * 70), yb: yAt(xb, top + 110 + r * 220, et + 40 + r * 70), ha: yAt(xa, 190, 60), hb: yAt(xb, 190, 60) }; }
const PN_SOCK = [335, 735];
const pnDark = t => t >= PN_U.pop || (t >= PN_U.tug && t < PN_U.tug + 0.07);
const PN_GRIP = [30, 20], PN_HG = [PN_SOCK[0] + PN_GRIP[0], PN_SOCK[1] + PN_GRIP[1]];   // the fist closes on the plug's lower right: its top + the cable stay seen
function pnHandU(t) { const [gx, gy] = PN_HG; return pnPath(t, [[PN_U.in, 960, 1010], [PN_U.grip - 0.05, gx, gy], [PN_U.tug, gx, gy], [PN_U.tug + 0.06, gx + 9, gy + 4], [PN_U.tug + 0.16, gx, gy],
  [PN_U.brace, gx, gy], [PN_U.pop - 0.02, gx - 7, gy - 4], [PN_U.pop + 0.08, 436, 752], [PN_U.sag, 440, 758]]); }
function pnUnplugNear(c, t) { const tc = twos(t), S = pnScr(), hd = pnHandU(tc), grip = PN_GRIP;
  const pl = tc < PN_U.grip ? [...PN_SOCK] : tc < PN_U.pop ? [PN_SOCK[0] + (hd[0] - PN_HG[0]) * 0.3, PN_SOCK[1] + (hd[1] - PN_HG[1]) * 0.3] : [hd[0] - grip[0], hd[1] - grip[1]];
  // the socket plate, the cable from the screen's bottom edge down to the plug, the plug
  mshape(c, q => rrect(q, PN_SOCK[0] - 24, PN_SOCK[1] - 32, 48, 64, 6), '#E7E8EC', { seed: 6650, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => { q.rect(PN_SOCK[0] - 10, PN_SOCK[1] - 12, 4, 14); q.rect(PN_SOCK[0] + 6, PN_SOCK[1] - 12, 4, 14); }, '#3A3A46', { seed: 6651, dx: 0, dy: 0, lw: 1 });
  const cx = (S.xa + S.xb) / 2, cy = lerp(S.ya + S.ha, S.yb + S.hb, 0.5) - 4, sw = tc > PN_U.pop ? Math.exp(-4 * (tc - PN_U.pop)) * Math.sin((tc - PN_U.pop) * 12) * 30 : 0;
  mshape(c, q => { q.moveTo(cx, cy); q.quadraticCurveTo(pl[0] - 46 + sw, (cy + pl[1]) / 2 + 30, pl[0], pl[1] - 26); }, null, { seed: 6652, lw: 7, col: '#2B2B33' });
  if (tc >= PN_U.pop) mshape(c, q => { q.moveTo(pl[0] - 9, pl[1] + 24); q.lineTo(pl[0] - 9, pl[1] + 40); q.moveTo(pl[0] + 9, pl[1] + 24); q.lineTo(pl[0] + 9, pl[1] + 40); }, null, { seed: 6653, lw: 3.4, col: '#B9AE99' });
  mshape(c, q => rrect(q, pl[0] - 22, pl[1] - 26, 44, 50, 7), '#2B2B33', { seed: 6654, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => rrect(q, pl[0] - 10, pl[1] - 34, 20, 10, 3), '#3A3A46', { seed: 6655, dx: 0, dy: 0, lw: 2 });   // the cable's strain relief
  // the spark as it pops: four short ink dashes round the socket
  if (tc >= PN_U.pop && tc < PN_U.pop + 0.17) { const [sx, sy] = PN_SOCK; c.save(); c.strokeStyle = PB.coral; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath();
    for (const a of [-2.4, -1.6, 0.3, 2.6]) { c.moveTo(sx + Math.cos(a) * 34, sy + Math.sin(a) * 34); c.lineTo(sx + Math.cos(a) * 54, sy + Math.sin(a) * 54); } c.stroke(); c.restore(); }
  // the screen dies: a bright line collapses across it
  if (tc >= PN_U.pop && tc < PN_U.pop + 0.2) { const p = (tc - PN_U.pop) / 0.2; c.save(); c.globalAlpha = 1 - p; c.strokeStyle = '#FFFFFF'; c.lineWidth = 8 * (1 - p) + 2; c.beginPath();
    const m = 0.5 * p; c.moveTo(lerp(S.xa, S.xb, m), lerp(S.ya + S.ha / 2, S.yb + S.hb / 2, m)); c.lineTo(lerp(S.xb, S.xa, m), lerp(S.yb + S.hb / 2, S.ya + S.ha / 2, m)); c.stroke(); c.restore(); }
  // the worker's hand (an unnamed IT worker: navy sleeve) in from the bottom right; its fist closes over the plug
  if (tc >= PN_U.in) pnClip(c, () => pnHand(c, hd[0], hd[1], 0.62, { fist: tc >= PN_U.grip - 0.05, sleeve: '#2F4A7A', skin: '#8D5A3B', seed: 6660 })); }
function pnCorr(c, t, near) { drawPlace(c, 'corridor', t, placeO({ extras: false, labels: { [PN_SK]: 'CLAUDE' }, off: pnDark(twos(t)) ? [PN_SK] : [] }, {}),
  { far: cc => { pnDoor(cc, t); pnLabel(cc, t); }, near: cc => near && near(cc) }); }

// ---------- the grey Pentagon desk (THE file + the desk calendar + the official's phone), top-down ----------
const PN_CAL = { x: 1240, y: 280, s: 1.5 }, PN_PH = [1680, 520];
const PN_OCTP = [['2026', 'AUG'], ['2026', 'SEP'], ['2026', 'OCT']];
const pnOctPos = t => 2 * clamp((t - PN_O.flip) / 0.45);
// the calendar (p6.js deskCal for the page lying still; the page lifting off / landing back drawn here, as p6_summer.js smCal)
function pnCal(c, pages, pos) { const { x, y, s } = PN_CAL, w = 220 * s, h = 210 * s, i = Math.floor(pos + 1e-6), fr = pos - i, sd = 6670;
  const [top, big] = pages[fr > 0 ? i + 1 : i]; deskCal(c, x, y, s, top, big, { seed: sd, size: 80 }); if (!big) pnDayGrid(c, x, y + 52 * s, w, h - 52 * s, 1);
  if (fr <= 0) return; const hg = (h - 52 * s) * Math.cos(fr * Math.PI), up = hg < 0;
  if (!up) { mshape(c, q => q.rect(x, y + 52 * s, w, hg), '#FFFFFF', { seed: sd + 9, dx: 1, dy: 1, lw: 2.6 });
    if (hg > 30) { c.save(); c.translate(0, y + 52 * s); c.scale(1, hg / (h - 52 * s)); if (pages[i][1]) mtext(c, pages[i][1], x + w / 2, 98 * s, 80 * s, null, { seed: sd + 8 }); else pnDayGrid(c, x, 0, w, h - 52 * s, 1); c.restore(); } }
  else mshape(c, q => q.rect(x, y + 52 * s + hg, w, -hg), '#F4EEDD', { seed: sd + 9, dx: 1, dy: 1, lw: 2.6 }); }
// a blank day page's faint day grid (5 rows of 7), so the pages landing back read as earlier pages, not an empty pad
function pnDayGrid(c, x, y, w, h) { c.save(); c.strokeStyle = 'rgba(120,120,135,0.35)'; c.lineWidth = 2; c.beginPath();
  for (let k = 1; k < 7; k++) { c.moveTo(x + 14 + (w - 28) * k / 7, y + 16); c.lineTo(x + 14 + (w - 28) * k / 7, y + h - 14); }
  for (let k = 0; k <= 5; k++) { c.moveTo(x + 14, y + 16 + (h - 30) * k / 5); c.lineTo(x + w - 14, y + 16 + (h - 30) * k / 5); } c.stroke(); c.restore(); }
// calendar_back: the same calendar on its dated OCTOBER 2026 month page (Oct 1 2026 is a Thursday). A coral ring sits on a day, and from "until"
// it hops back one day at a time, seven days, to the same weekday a row up; each day it leaves is shaded: a week seen going back.
const PN_WK = { d0: 22, n: 7, hop: 0.09 }, pnCell = (d) => { const k = d + 3, col = k % 7, row = Math.floor(k / 7), { x, y, s } = PN_CAL, w = 220 * s, h = 210 * s;
  const cw = (w - 28) / 7, top = y + 52 * s + 30, rh = (h - 52 * s - 36) / 5; return [x + 14 + cw * (col + 0.5), top + rh * (row + 0.5), cw, rh]; };
const pnWkHops = t => clamp(Math.floor((t - PN_B.flip - 0.05) / PN_WK.hop) + 1, 0, PN_WK.n);
function pnCalMonth(c, t) { const { x, y, s } = PN_CAL, w = 220 * s, sd = 6670, hops = pnWkHops(t);
  deskCal(c, x, y, s, '', '', { seed: sd }); mtext(c, 'OCTOBER 2026', x + w / 2, y + 38 * s, 36, '#FFFFFF', { seed: sd + 7 });
  ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach((L, i) => mtext(c, L, x + 14 + (w - 28) / 7 * (i + 0.5), y + 52 * s + 22, 18, '#8A8A92', { seed: sd + 20 + i, passes: 0 }));
  for (let k = 1; k <= hops; k++) { const [cx, cy, cw, rh] = pnCell(PN_WK.d0 - k + 1); c.fillStyle = 'rgba(242,107,91,0.28)'; c.fillRect(cx - cw / 2 + 2, cy - rh / 2 + 2, cw - 4, rh - 4); }
  for (let d = 1; d <= 31; d++) { const [cx, cy] = pnCell(d); mtext(c, String(d), cx, cy + 9, 25, PB.ink, { seed: sd + 40 + d, passes: 1 }); }
  const [rx, ry] = pnCell(PN_WK.d0 - hops); strokePart(c, circlePts(rx, ry, 17, 15, sd + 90), 1, PB.coral, 5); }
function pnPhone(c, t) { const [x, y] = PN_PH, lit = t >= PN_O.phone;
  mshape(c, q => rrect(q, x - 35, y - 65, 70, 130, 12), '#2B2B33', { seed: 6680, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => rrect(q, x - 28, y - 54, 56, 108, 6), lit ? '#D9EEF3' : '#3A3A46', { seed: 6681, dx: 1, dy: 1, lw: 2 });
  if (lit) at(c, x, y - 6, pop(clamp((t - PN_O.phone) / 0.25)), q => { mshape(q, p => { rrect(p, -22, -16, 44, 30, 9); p.moveTo(-10, 14); p.lineTo(-16, 26); p.lineTo(-2, 14); }, PB.mint, { seed: 6682, dx: 1, dy: 1, lw: 2 });
    for (let i = 0; i < 3; i++) mshape(q, p => p.arc(-11 + i * 11, -1, 3, 0, 7), PB.ink, { seed: 6683 + i, dx: 0, dy: 0, lw: 1 }); }); }
// THE file: lies square on the desk, then the official's hand pushes it aside (left, a little turned) on "deadline"
const pnFileX = t => t < PN_R.push ? 900 : slideTo(t, PN_R.push, 0.4, 900, 600);
function pnFile(c, t) { const x = pnFileX(t), u = clamp((x - 900) / -300); c.save(); c.translate(x, 600 + 14 * u); c.rotate(-0.09 * u);
  anthFile(c, t, 0, 0, 1, { risk: -100 });
  at(c, 0, 0, 1, q => { stamp(q, t, -100, 100, 100, 'BLOCKED', { size: 46, col: PB.teal, rot: 0.09, seed: 5195 }); stamp(q, t, -100, -90, 160, 'UNLAWFUL', { size: 40, col: PB.coral, rot: -0.05, seed: 5196 }); }); c.restore(); }
function pnHandR(t) { const fx = pnFileX(t); if (t < PN_R.let) { const [x, y] = pnPath(t, [[PN_R.in, 1560, 1010], [PN_R.touch, 1192, 622]]); return t < PN_R.push ? [x, y] : [fx + 276, 622 + 14 * clamp((fx - 900) / -300)]; }
  return pnPath(t, [[PN_R.let, 892, 636], [PN_R.let + 0.1, 930, 650], [PN_R.out, 1560, 1010]]); }
function pnDesk(c, t, view) { const tc = twos(t); deskTop(c, '#BCC1CA', 6690);
  pnPhone(c, t); pnFile(c, t);
  if (view === 'calendar_back') pnCalMonth(c, tc); else pnCal(c, PN_OCTP, view === 'oct_calendar' ? pnOctPos(tc) : 0);
  if (view === 'ruling_desk' && tc >= PN_R.in && tc < PN_R.out) { const [hx, hy] = pnHandR(tc); pnClip(c, () => pnHand(c, hx, hy, 0.5, { sleeve: '#6E7480', skin: '#C68A5E', seed: 6700, w: 92, s: 1.3 })); } }

// ---------- the newsroom (Part 5's D: p5_raid.js raRoom / raWallPatch / raNR, copied under pn) ----------
Object.assign(CAST, { pnNR: { skin: '#E8B894', hair: '#5A3A2A', top: '#3C4A6B', tie: '#F7B32B', legs: '#3C4A6B' } });   // the same generic newsreader
Object.assign(CASTDEF, { pnNR: { outfit: 'suit', hair: 'bun', build: 'petite' } });
SEED.pnNR = 4801;
const PN_NR = [1030, 915, 480], PN_STACK = [1005, 646];
function pnNRo(t) { const tc = twos(t), turned = tc >= PN_N.turn;
  const lift = [PN_N.sq, PN_N.worry].reduce((a, t0) => a + (tc >= t0 && tc < t0 + 0.3 ? Math.sin((tc - t0) / 0.3 * Math.PI) * 16 : 0), 0);
  const o = { x: PN_NR[0], y: PN_NR[1], H: PN_NR[2], f: 1, look: turned ? -1.4 : 0.35, rot: turned ? -0.07 : 0, syR: tc >= PN_N.turn && tc < PN_N.turn + 0.1 ? 0.96 : 1,
    expr: tc >= PN_N.worry ? 'worried' : 'deadpan', build: 'petite' };
  const [sx, sy0] = PN_STACK;
  reachPose('pn_nrL', o, 'l', [sx - 52, sy0 - 14 - lift], 'open', 'hang'); reachPose('pn_nr2', o, 'r', [sx + 52, sy0 - 14 - lift], 'open', 'pn_nrL');
  return { ...o, pose: 'pn_nr2', pose2: undefined, pb: 1, lift }; }
function pnNRnear(c, t) { const on = castOn('pnNR'), o = pnNRo(t); PROPS.papers(c, PN_STACK[0], PN_STACK[1] - o.lift, { n: 3, seed: 4810 });
  if (!on) return; const hl = handOf('pnNR', o, 'l'), hr = handOf('pnNR', o, 'r');
  c.save(); c.beginPath(); c.arc(hl[0], hl[1], 30, 0, 7); c.moveTo(hr[0] + 30, hr[1]); c.arc(hr[0], hr[1], 30, 0, 7); c.clip(); castFig(c, 'pnNR', o, SEED.pnNR, twos(t)); c.restore(); }
function pnWallPatch(c, t) { const { x0, x1, top, hz } = ROOM; c.save(); c.beginPath(); c.rect(1300, top + 1, 420, 140); c.clip();
  mshape(c, q => q.rect(x0, top, x1 - x0, hz - top), PT.sea, { seed: 800, dx: 9 });
  c.fillStyle = 'rgba(255,255,255,0.28)'; for (let x = x0; x < x1; x += 72) c.fillRect(x, top, 30, hz - top);
  PROPS.monitorWall(c, 1270, 280, 3, 2, 150, 100, t, { seed: 803 }); c.restore(); }
const PN_RA_O = { extras: false, onAir: false, ticker: 'WORLD  ·  AMERICAS  ·  TECH', tag: 'LATEST' };

// ---------- the map: a plain dark news graphic of the Gulf region (sketchy coasts, no borders, no names, no explosions) ----------
// its own 1760 x 780 picture (the panel's size): x = 880 + (lon - 53.5) * 85, y = 420 - (lat - 27) * 85; the land is ONE shape (no borders)
const PN_SEA = '#141C2C', PN_LAND = '#6E8EA6', PN_COAST = '#D4E4EE', PN_MW = 1760, PN_MH = 780;
const pnMP = (lon, lat) => [880 + (lon - 53.5) * 85, 420 - (lat - 27) * 85];
const PN_LL = [[42, 35], [65, 35], [65, 25.3], [62.5, 25.1], [61.0, 25.2], [59.6, 25.4], [58.5, 25.6], [57.3, 25.8], [57.0, 26.6], [56.3, 27.2], [55.6, 26.9], [54.8, 26.6],
  [53.6, 26.8], [52.6, 27.3], [51.3, 28.0], [50.8, 28.9], [50.2, 29.2], [49.6, 30.1], [48.6, 29.9], [48.0, 29.6], [48.1, 29.0], [48.5, 28.3], [49.2, 27.4], [49.8, 26.8],
  [50.2, 26.2], [50.6, 25.3], [50.9, 25.6], [51.2, 26.1], [51.6, 25.5], [51.5, 24.6], [52.2, 24.1], [53.2, 24.1], [54.2, 24.3], [54.8, 24.8], [55.4, 25.3], [56.0, 25.9],
  [56.2, 26.4], [56.4, 26.1], [56.3, 25.3], [56.5, 24.6], [57.3, 23.8], [58.3, 23.6], [58.9, 23.0], [59.7, 22.4], [59.6, 21.6], [59.0, 20.8], [58.5, 19.5], [42, 19.5]];
const PN_LAND_P = PN_LL.map(([lo, la]) => pnMP(lo, la));
const PN_WAVES = [[49.6, 28.6], [50.9, 27.6], [52.3, 26.6], [53.7, 25.6], [55.0, 25.9], [59.5, 24.3], [61.0, 23.4], [62.6, 22.3], [61.2, 20.7], [63.4, 24.0]];
const PN_ICON = [1420, 230];   // Claude's chat icon on the graphic (east of the ring, on land)
// a hand-smoothed shape (p5_raid.js raBlob)
function pnBlob(c, P, fill, sd, o = {}) { mshape(c, q => { q.moveTo((P[0][0] + P[P.length - 1][0]) / 2, (P[0][1] + P[P.length - 1][1]) / 2);
    for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length]; q.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } q.closePath(); },
  fill, { seed: sd, dx: 0, dy: 0, lw: o.lw || 3, ink: o.ink || PN_COAST }); }
function pnMapPic(c, t, o = {}) { const tc = twos(t); c.fillStyle = PN_SEA; c.fillRect(0, 0, PN_MW, PN_MH);
  c.save(); c.strokeStyle = 'rgba(143,178,201,0.18)'; c.lineWidth = 2; for (let x = 100; x < PN_MW; x += 170) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, PN_MH); c.stroke(); }
  for (let y = 80; y < PN_MH; y += 170) { c.beginPath(); c.moveTo(0, y); c.lineTo(PN_MW, y); c.stroke(); } c.restore();
  pnBlob(c, PN_LAND_P, PN_LAND, 6720, { lw: o.lw || 3 });
  if (o.waves) { c.save(); c.strokeStyle = 'rgba(160,192,214,0.55)'; c.lineWidth = 3; c.lineCap = 'round';   // map_iran only: wave ticks so the dark reads as sea
    PN_WAVES.forEach(([lo, la]) => { const [wx, wy] = pnMP(lo, la); for (let r = 0; r < 2; r++) { c.beginPath(); c.moveTo(wx - 22, wy + r * 11);
      c.quadraticCurveTo(wx - 11, wy - 7 + r * 11, wx, wy + r * 11); c.quadraticCurveTo(wx + 11, wy + 7 + r * 11, wx + 22, wy + r * 11); c.stroke(); } }); c.restore(); }
  if (t >= PN_N.icon) { const k = pop(clamp((tc - PN_N.icon) / 0.25)), pu = tc >= PN_M.pulse && tc < PN_M.pulse + 0.3 ? 1 + 0.12 * Math.sin((tc - PN_M.pulse) / 0.3 * Math.PI) : 1;
    at(c, PN_ICON[0], PN_ICON[1], k * pu * (o.iconS || 1), q => { pnChatIcon(q, 0, 0, 2.4, 6721); mtext(q, 'CLAUDE', 0, 112, 42, '#FFFFFF', { seed: 6724 }); }); }
  if (o.dim) { c.fillStyle = `rgba(10,14,24,${o.dim})`; c.fillRect(0, 0, PN_MW, PN_MH); } }
// on the studio screen: the same picture, scaled to the screen's width and centred on the Gulf; dim until "Claude"
const pnTV = t => (c, x, y, w, h) => { const sc = w / 1500, tc = twos(t); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x + w / 2 - 1227 * sc, y + h / 2 - 300 * sc); c.scale(sc, sc);
  pnMapPic(c, t, { lw: 6, iconS: 1.6, dim: 0.3 * (1 - E(clamp((tc - PN_N.turn) / 0.2))) }); c.restore(); };
function pnNewsView(c, t) { drawPlace(c, 'newsroom', t, { ...PN_RA_O, draw: pnTV(t) }, { far: cc => { pnWallPatch(cc, t); if (castOn('pnNR')) castFig(cc, 'pnNR', pnNRo(t), SEED.pnNR, twos(t)); },
  near: cc => pnNRnear(cc, t) });
  swipeLabel(c, t, PN_N.tag, 320, 562, 'REPORTED BY THE BBC', { size: 36, seed: 6730 }); }
function pnMapView(c, t) { paperB(c, 6); spiral(c); const { x0, x1, top, fl } = ROOM;
  c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, fl - top); c.clip(); c.translate(x0, top); pnMapPic(c, t, { waves: 1 }); c.restore();
  mshape(c, q => q.rect(x0, top, x1 - x0, fl - top), null, { seed: 6740, dx: 9 });
  c.save(); c.translate(x0 + 800, top + 372); c.rotate(0.31); circleOn(c, t, PN_M.ring, 0, 0, 400, 100, { lw: 9, seed: 6741, dur: 0.25 }); c.restore();   // round Iran's Gulf coast
  swipeLabel(c, t, PN_M.ring + 0.08, 160, 820, 'REPORTED', { size: 44, seed: 6742 }); }

// ---------- the views (6 of 8 active: hand-held, pans, a jolt on the unplug; size changes at every hard cut) ----------
const F_PNCAL = [2.1, 1380, 480];
Object.assign(VIEWS, {
  // close on the far door (hand-held)
  label_off: { mv: MOVE.hand([3.0, 960, 530], { hand: 0.8 }), draw: (c, t) => pnCorr(c, t), ppl: () => [] },
  // a clear size change out to a medium of the corridor's end, slow pan right; NO RESTART on the ceiling; the badge circled through the glass
  door_shut: { mv: { a: [1.7, 990, 520], b: [1.75, 1030, 515] }, draw: (c, t) => { pnCorr(c, t);
      cue(c, t, PN_D.cue, 'NO RESTART', 960, 290, { size: 50, seed: 6750 });
      circleOn(c, t, PN_D.circ, 952, 482, 52, 34, { lw: 5, seed: 6751 }); }, ppl: () => [] },
  // top-down on the grey desk, panning left with the push
  ruling_desk: { mv: { a: [1.05, 1000, 560], b: [1.09, 930, 556] }, draw: (c, t) => { pnDesk(c, t, 'ruling_desk');
      swipeLabel(c, t, PN_R.tag, 150, 232, 'LATE-AUGUST DEADLINE', { size: 40, seed: 6752 }); }, ppl: () => [] },
  // close on the calendar (a slow push)
  oct_calendar: { mv: { a: F_PNCAL, b: [2.15, 1385, 478] }, draw: (c, t) => { pnDesk(c, t, 'oct_calendar');
      swipeLabel(c, t, PN_O.tag, 1250, 655, 'OCTOBER 2026', { size: 30, seed: 6753 }); }, ppl: () => [] },
  // close on the screen wall (hand-held); a jolt as the plug pops
  unplug: { mv: MOVE.hand([2.4, 520, 600], { hand: 0.8, hits: [[PN_POP, 8]] }), draw: (c, t) => pnCorr(c, t, cc => pnUnplugNear(cc, t)), ppl: () => [] },
  // the newsroom, medium, a slow pan left
  bbc_desk: { mv: { a: [1.5, 930, 556], b: [1.45, 900, 560] }, draw: pnNewsView, ppl: () => [[...PN_NR, 'pnNR']] },
  // the map whole, a slow push toward the ring
  map_iran: { mv: { a: [1.0, 960, 540], b: [1.06, 990, 520] }, draw: pnMapView, ppl: () => [] },
  // the calendar close again (oct_calendar's framing, hand-held)
  calendar_back: { mv: MOVE.hand(F_PNCAL, { hand: 0.8 }), draw: (c, t) => { pnDesk(c, t, 'calendar_back');
      drawOn(c, t, PN_B.arrow, densify([[1205, 560], [1168, 490], [1160, 410], [1182, 336]], 8), { dur: 0.3, col: PB.coral, lw: 7 });
      drawOn(c, t, PN_B.arrow + 0.3, [[1156, 366], [1182, 336], [1210, 362]], { dur: 0.12, col: PB.coral, lw: 7 });
      cue(c, t, PN_B.cue, 'DAYS BEFORE', 1405, 676, { size: 34, seed: 6754 }); }, ppl: () => [] } });
Object.assign(ALIVE_QUIET, {});
Object.assign(LAYOUT_OK, {});

// ---------- sounds: every visible action, nothing else ({serious}: no emotion sounds, no gag, no host) ----------
// Beds: the Pentagon's office hum at Part 5's Pentagon level (p5_lines.js / p5_side.js: bedGain -37, lp 900) over the corridor and its desk inserts
// (one bed, no restart at the cuts); Part 5's newsroom bed (null = the part's level) over bbc_desk + its map; the Pentagon hum again under the
// calendar's return.
BEDS.push(['office-ambience', V0('slide:label_off'), V1('unplug'), bedGain('office-ambience', -37), { lp: 900 }]);
BEDS.push(['office-ambience', V0('bbc_desk'), V1('map_iran'), bedGain('office-ambience', -37)]); // main chat 1 Dec sound pass: short bed measured < -40 LUFS (barely heard), raised
BEDS.push(['office-ambience', V0('calendar_back'), V1('calendar_back'), bedGain('office-ambience', -33), { lp: 900 }]); // main chat 1 Dec sound pass: short bed measured < -40 LUFS (barely heard), raised
// Big beat: the plug pops out at PN_POP (0.45 s after "products.", in its pause): pop-hard (transient) + drum-impact-subtle (dry body) + tape-switch
// (the power-down) + light-switch (the screen dies); the camera jolts.
EVENT_BLOCKS.push((add, ev, S) => {
  // label_off: the reader blinks red, the red strike, the peel, the sticker lands on the floor
  add(PN_L.blink, 'lock-tap', -28); add(PN_L.strike, S.write, -16); add(PN_L.peel, 'paper-flick', -22); add(PN_L.fall, 'sweep-small', -32); add(PN_L.land, 'paper-slide', -24);
  // door_shut: the reader blinks red again, NO RESTART, the badge circled
  add(PN_D.blink, 'lock-tap', -26); ev.push(...cueEvents([{ t: PN_D.cue, kind: 'slap' }])); add(PN_D.circ, S.write, -18);
  // ruling_desk: the hand in, the tag, the push, the hand away
  add(PN_R.in + 0.05, 'sweep-small', -30); add(PN_R.tag, S.badge, -14); add(PN_R.push, S.slide, -14); add(PN_R.let + 0.05, 'sweep-small', -32);
  // oct_calendar: the two pages turning, the tag, the phone lights
  add(PN_O.flip + 0.1, 'paper-flick', -20); add(PN_O.flip + 0.32, 'paper-flick', -21); add(PN_O.tag, S.badge, -14); add(PN_O.phone, 'message-pop', -22);
  // unplug: the hand in, the grip, the tug (the screen flickers), THE UNPLUG, the cable swinging
  add(PN_U.in + 0.05, 'sweep-small', -30); add(PN_U.grip, 'metal-tap-pin', -26); add(PN_U.tug, 'sweep-small', -30); add(PN_U.tug + 0.01, 'light-switch', -30);
  add(PN_POP - 0.04, 'quick-swoosh-accent', -26); add(PN_POP, 'pop-hard', -8); add(PN_POP + 0.005, 'drum-impact-subtle', -8); add(PN_POP + 0.01, 'light-switch', -14);
  add(PN_POP + 0.03, 'tape-switch', -14); add(PN_POP + 0.3, 'metal-tap-pin', -34);
  // bbc_desk: the tag, she squares her papers, her turn to the screen, the map brightens + the chat icon pops
  add(PN_N.tag, S.badge, -14); add(PN_N.sq, 'papers-moving', -26); add(PN_N.worry, 'paper-flick', -24); add(PN_N.turn, 'quick-swoosh-accent', -30); add(PN_N.icon, 'message-pop', -20);
  // map_iran: the icon pulses, the ring, REPORTED
  add(PN_M.pulse, 'pop-bubble', -26); add(PN_M.ring, S.write, -16); add(PN_M.ring + 0.08, S.badge, -14);
  // calendar_back: the back-arrow, the ring hopping back seven days, DAYS BEFORE
  add(PN_B.arrow, S.write, -20); for (let k = 0; k < PN_WK.n; k++) add(PN_B.flip + 0.05 + k * PN_WK.hop, 'wall-clock-tick', -28 - (k % 2) * 2);
  ev.push(...cueEvents([{ t: PN_B.cue, kind: 'slap' }])); });

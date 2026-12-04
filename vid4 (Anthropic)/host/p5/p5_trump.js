// p5_trump.js · Part 5 block G "Trump" (script shot a5_trump, script.txt 902-923; helper 30 Nov). Prefix tp. {serious}, aim: sting.
// No people drawn (Donald Trump is never drawn: a generic white columned building, a plain flag, a name tag; his post = words on a phone).
// One generic grey-sleeved arm (unnamed official) holds the rubber stamp and slides the file away. No host, no gag, no emotion sounds, no bed.
// Views (timeline.js): phone_post 142.64-147.56 (HARD CUT from F's clean contract), white_house -152.91, post_quote -156.00, file -158.94,
// stamp_risk -164.16, file_drawer -167.50, hegseth_post -169.34, deadline -171.19 (then the page slides to H's courtroom).
// Words on screen: FEBRUARY 27 (date tag), PRESIDENT DONALD TRUMP (name tag), STOP USING (cue), Trump's exact words WE DON'T NEED IT, /
// WE DON'T WANT IT (typed on the post; every other line of both posts is blurred scribble), DONALD TRUMP, FEBRUARY 2026 (the quote's source),
// MARCH 5, 2026 (date tag), PENTAGON (tags), SUPPLY CHAIN RISK (THE file's stamp, p5.js anthFile), NOT SECURE (cue), AUGUST 2026 (the
// calendar's own header), LATE AUGUST (cue). Flags are plain colour stickers (no real country). No logos: the phone app is a plain white card.
// THE file framing for H: stamp_risk camera a [2.0, 1080, 590] -> b [2.06, 1075, 588]; anthFile(c, t, 960, 600, 1, { risk }) on a grey desk.

// ---------- times (all from the voice) ----------
const tpPP = V0('phone_post'), tpWH = V0('white_house'), tpPQ = V0('post_quote'), tpFI = V0('file'), tpSR = V0('stamp_risk'),
  tpFD = V0('file_drawer'), tpHP = V0('hegseth_post'), tpDL = V0('deadline');
// phone_post: the phone wakes (buzz), the post slides up on "fight", its blurred lines pop in, the reaction icons tick up in the pause after
// "Pentagon.", FEBRUARY 27 on "The day after", the phone buzzes again on "statement," (a notification banner drops in)
const TP_WAKE = tpPP + 0.12, TP_CARD = wd('fight', tpPP)[1] - 0.02, TP_LINES = [0, 1, 2, 3, 4].map(i => TP_CARD + 0.32 + i * 0.16);
const tpPent1 = wd('Pentagon.', TP_CARD), TP_HEARTS = [0, 1, 2].map(i => tpPent1[2] + 0.1 + i * 0.25);
const TP_DATE = wd('day', tpPent1[2])[1], TP_BUZZ = wd('statement,', TP_DATE)[1];
// white_house: the tag on "President"; the flag snaps in a gust; envelopes fly from the door to six agency buildings on "every federal agency";
// on "stop using" each agency's lit (chat-app) window goes dark, one by one; STOP USING cue
const TP_PRES = tpWH + 0.05, TP_GUST = wd('Trump', tpWH)[1] + 0.1;
const tpEvery = wd('every', tpWH)[1], TP_ENV = [0, 1, 2, 3, 4, 5].map(i => tpEvery + i * 0.17), TP_FLY = 0.42;
const tpStop = wd('stop', tpEvery)[1], TP_OFF = [0, 1, 2, 3, 4, 5].map(i => tpStop + 0.08 + i * 0.17);
// post_quote: the exact words type on with the voice; the source tag on "he writes"
const tpQW1 = wd('We', tpPQ - 0.05), tpQI1 = wd('it,', tpQW1[1]), tpQW2 = wd('we', tpQI1[2]), tpQI2 = wd('it,', tpQW2[1]);
const TP_Q = [['WE DON\'T NEED IT,', tpQW1[1], tpQI1[2]], ['WE DON\'T WANT IT', tpQW2[1], tpQI2[2]]];
const TP_QWORDS = ['We', 'don\'t', 'need', 'it,', 'we', 'don\'t', 'want', 'it,'].reduce((a, w) => [...a, wd(w, a.length ? a[a.length - 1][2] - 0.01 : tpPQ - 0.05)], []);
const TP_SRC = wd('he', tpQI2[2])[1];
// file: THE file slides onto the grey desk on "On", MARCH 5, 2026 on "March", the stamp comes in, PENTAGON on "Pentagon",
// on "labels" it lifts (anticipation), swings over the file, and rises out of frame (it comes down in stamp_risk)
const TP_FIN = tpFI + 0.02, TP_MARCH = wd('March', tpFI)[1];
const tpPent2 = wd('Pentagon', TP_MARCH), TP_HIN = tpPent2[1] - 0.42, TP_PTAG = tpPent2[1] + 0.02;
const TP_LIFT = wd('labels', tpPent2[1])[1] + 0.02, TP_OVER = TP_LIFT + 0.3, TP_UP = V1('file') - 0.42;
// stamp_risk: the stamp's shadow grows over the file, then BIG BEAT: SUPPLY CHAIN RISK slams in the 0.66 s pause after "risk:" (the desk shakes);
// the stamp lifts away; NOT SECURE on "not secure"; on "government" a hand lands on the file and slides it off to the left (it goes to the drawer)
const tpRisk = wd('risk:', tpSR - 0.1), TP_SLAM = tpRisk[2] + 0.45, TP_DROP = 0.12, TP_SHADOW = tpSR + 0.1;
const TP_LIFTOFF = TP_SLAM + 0.24, TP_GONE = TP_LIFTOFF + 0.3;
const tpNot = wd('not', TP_SLAM), TP_NS = tpNot[1], TP_NS_END = wd('use.', TP_NS)[1];
const TP_HLAND = wd('government', TP_NS)[1], TP_PULL = V1('stamp_risk') - 0.3, TP_PULLD = 0.5;   // final-watch fix 1 Dec: the file leaves as the view cuts (no bare desk)
// file_drawer: the drawer rolls open; THE file drops onto the old files on "company"; a marker loop round its stamp on "label"
const TP_DRAW = tpFD + 0.04, TP_FDROP = wd('company', tpFD)[1] - 0.04, TP_FFALL = 0.22, TP_LOOP = wd('label', tpFD)[1];
// hegseth_post: the second post pops up, PENTAGON tag, its blurred lines type on one by one
const TP_C2 = tpHP + 0.06, TP_P2TAG = tpHP + 0.16, TP_L2 = [0, 1, 2, 3, 4].map(i => tpHP + 0.3 + i * 0.24), TP_L2D = 0.2;
// deadline: LATE AUGUST circled red as the view opens (the words just said), the cue writes on, a sticky note with the chat-app icon on "Claude."
const TP_CIRC = tpDL + 0.1, TP_LATE = tpDL + 0.32, TP_STICK = wd('Claude.', tpDL)[1] - 0.02;

// ---------- shared drawing ----------
const TP_SLEEVE = { top: '#5E6470', skin: '#EBC1A0' };   // the generic official's grey sleeve
// an arm seen from above (Part 4's sfTopArm, copied): the hand at (hx, hy), the sleeve running off toward angle ang; shape flat|grip
function tpArm(c, hx, hy, ang, shape, seed, side = 1, P = TP_SLEEVE) { const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1500, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });   // the cuff
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });                                   // the back of the hand
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 }); }
// keyframed path: keys [[t, [x, y], dur]] (the first key's point holds until the next key's t)
function tpPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
// the big rubber desk stamp, (x, y) = the bottom centre of its rubber face, s its scale, rot its turn (it matches the print's -0.1);
// a grey-sleeved hand grips its knob, the arm running off toward ang
function tpStampTool(c, x, y, s, rot, ang) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => q.rect(-246, -20, 492, 20), '#C9483B', { seed: 6201, dx: 2, dy: 1 });                 // the inked rubber
  mshape(c, q => rrect(q, -240, -92, 480, 74, 10), PT.woodDk, { seed: 6202, dx: 3, dy: 2 });             // the block
  hair(c, q => { for (let i = 0; i < 3; i++) { q.moveTo(-220, -76 + i * 18); q.bezierCurveTo(-80, -82 + i * 18, 80, -70 + i * 18, 220, -76 + i * 18); } }, 6203, { lw: 2 });
  mshape(c, q => q.rect(-26, -152, 52, 62), PT.wood, { seed: 6204, dx: 2, dy: 1 });                     // the neck
  mshape(c, q => q.ellipse(0, -176, 72, 40, 0, 0, 7), PT.woodDk, { seed: 6205, dx: 2, dy: 1 });           // the knob
  tpArm(c, 0, -178, ang - rot, 'grip', 6210, 1); c.restore(); }
// blurred scribble (a line of a post nobody may read): (x, y) its start, w its length
function tpBlur(c, x, y, w, sd, o = {}) { if (w <= 2) return; const r = rng(sd); c.save(); c.filter = `blur(${o.blur ?? 3}px)`; c.globalAlpha = o.a ?? 0.55;
  c.strokeStyle = o.col || '#4A4A57'; c.lineWidth = o.lw || 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); for (let k = 1; k <= 10; k++) c.lineTo(x + w * k / 10, y + (r() - 0.5) * 7); c.stroke(); c.restore(); }
// the reaction icons under a post: a speech bubble, two arrows, a heart (fills coral as it ticks), a share arrow; blurred counts
function tpIcons(c, y, t, hearts, sd) { const tc = twos(t), n = hearts.filter(h => tc >= h).length, last = hearts.filter(h => tc >= h).pop();
  const bump = last == null ? 1 : 1 + 0.35 * Math.exp(-9 * (tc - last)) * Math.cos(18 * (tc - last));
  mshape(c, q => { rrect(q, -168, y - 16, 36, 26, 8); q.moveTo(-160, y + 10); q.lineTo(-166, y + 20); q.lineTo(-152, y + 10); }, null, { seed: sd, lw: 2.6 });
  mshape(c, q => { q.moveTo(-82, y + 8); q.lineTo(-82, y - 10); q.lineTo(-62, y - 10); q.moveTo(-58, y - 6); q.lineTo(-58, y + 12); q.lineTo(-78, y + 12); }, null, { seed: sd + 1, lw: 2.6 });
  c.save(); c.translate(28, y); c.scale(bump, bump); mshape(c, q => { q.moveTo(0, 14); q.bezierCurveTo(-26, -2, -14, -22, 0, -8); q.bezierCurveTo(14, -22, 26, -2, 0, 14); q.closePath(); }, n ? PB.coral : '#FFFFFF', { seed: sd + 2, dx: 1, dy: 1, lw: 2.6 }); c.restore();
  mshape(c, q => { q.moveTo(118, y + 10); q.lineTo(118, y - 12); q.moveTo(108, y - 2); q.lineTo(118, y - 14); q.lineTo(128, y - 2); }, null, { seed: sd + 3, lw: 2.6 });
  [-124, -40, 48].forEach((x, i) => tpBlur(c, x + 4, y, 22 + (i === 2 ? n * 8 : 0), sd + 10 + i, { lw: 7, a: 0.4 })); }
// a phone lying on the desk, (x, y) its centre; o: kase (its case colour), ava (avatar colour), wake (screen on), card (post slides up),
// lines [t] (each line pops in) or type [[t0, dur]] (each line types on), widths, quote (THE words type on lines 0-1), hearts [t], banner (t), buzz [t], sd
const TP_LW = [300, 318, 330, 280, 200], TP_LY = [-196, -146, -96, -46, 4];
function tpPhone(c, t, x, y, o) { const tc = twos(t), sd = o.sd || 6300;
  const bz = (o.buzz || []).reduce((a, b) => { const d = tc - b; return d >= 0 && d < 0.34 ? a + 7 * Math.sin(d * 95) * (1 - d / 0.34) : a; }, 0);
  c.save(); c.translate(x + bz, y); c.rotate(o.rot || 0); c.scale(o.s || 1, o.s || 1);
  c.save(); c.globalAlpha = 0.18; c.fillStyle = '#1E1E26'; c.beginPath(); rrect(c, -222, -414, 470, 870, 56); c.fill(); c.restore();          // its shadow on the desk
  mshape(c, q => rrect(q, -230, -430, 460, 860, 56), o.kase || PT.slate, { seed: sd, dx: 2, dy: 2, lw: 3.4 });
  const on = clamp((tc - (o.wake ?? -1e9)) / 0.12);
  mshape(c, q => rrect(q, -206, -404, 412, 808, 38), hexMix('#2E2E36', '#F7F6FA', on), { seed: sd + 1, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => rrect(q, -46, -394, 92, 18, 9), '#2E2E36', { seed: sd + 2, dx: 0, dy: 0, lw: 1.6 });                                    // the notch
  if (on <= 0) { c.restore(); return; }
  c.save(); c.beginPath(); rrect(c, -204, -402, 408, 804, 36); c.clip();
  // the post card slides up into place
  const cp = o.card == null ? 1 : snapOut(clamp((tc - o.card) / 0.3)); if (cp > 0) { c.save(); c.translate(0, (1 - cp) * 300); c.globalAlpha = clamp(cp * 1.6);
    mshape(c, q => rrect(q, -188, -330, 376, 446, 18), '#FFFFFF', { seed: sd + 3, dx: 2, dy: 1, lw: 2.6 });
    mshape(c, q => q.arc(-142, -280, 30, 0, 7), o.ava || PB.marigold, { seed: sd + 4, dx: 1, dy: 1, lw: 2.4 });
    tpBlur(c, -98, -292, 150, sd + 5, { lw: 11 }); tpBlur(c, -98, -262, 96, sd + 6, { lw: 7, a: 0.35 });
    TP_LY.forEach((ly, i) => { const w = TP_LW[i], q0 = o.quote && i < 2 ? TP_Q[i] : null;
      if (q0) { const p = clamp((t - q0[1]) / Math.max(0.2, q0[2] - q0[1])), n = Math.floor(p * q0[0].length + 0.001), txt = q0[0].slice(0, n);
        const tw = n ? textW(c, txt, 34) : 0; tpBlur(c, -170 + tw + 14, ly, w - tw - 14, sd + 20 + i);
        if (n) mtext(c, txt, -170, ly + 13, 34, PB.ink, { align: 'left', seed: sd + 40 + i, passes: 1 }); return; }
      let k = 1; if (o.lines) k = tc >= o.lines[i] ? 1 : 0; if (o.type) k = clamp((tc - o.type[i][0]) / o.type[i][1]);
      if (k > 0) tpBlur(c, -170, ly, w * k, sd + 20 + i); });
    tpIcons(c, 76, t, o.hearts || [], sd + 60); c.restore(); }
  // the next post below (blurred, only its top shows)
  mshape(c, q => rrect(q, -188, 136, 376, 300, 18), '#FFFFFF', { seed: sd + 7, dx: 2, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(-142, 186, 30, 0, 7), PB.mint, { seed: sd + 8, dx: 1, dy: 1, lw: 2.4 });
  [[186, 140], [246, 300], [296, 260], [346, 290]].forEach(([ly, w], i) => tpBlur(c, i ? -170 : -98, ly, w, sd + 70 + i, { lw: i ? 10 : 11 }));
  // a notification banner drops in from the top
  if (o.banner != null && tc >= o.banner) { const bp = snapOut(clamp((tc - o.banner) / 0.25)); c.save(); c.translate(0, (bp - 1) * 120);
    mshape(c, q => rrect(q, -190, -380, 380, 70, 16), '#EDEBF3', { seed: sd + 9, dx: 2, dy: 1, lw: 2.4 }); mshape(c, q => rrect(q, -176, -366, 42, 42, 10), o.ava || PB.marigold, { seed: sd + 10, dx: 1, dy: 1, lw: 2 });
    tpBlur(c, -120, -354, 210, sd + 11, { lw: 8 }); tpBlur(c, -120, -330, 140, sd + 12, { lw: 7, a: 0.35 }); c.restore(); }
  c.restore(); c.restore(); }
const TP_DESK = '#BCC1CA';   // the grey government desk (the Pentagon table's grey)
const tpPhone1 = (c, t, o = {}) => tpPhone(c, t, 900, 560, { s: 0.85, rot: -0.035, kase: PT.slate, ava: PB.marigold, wake: TP_WAKE, card: TP_CARD, lines: TP_LINES, hearts: TP_HEARTS, banner: TP_BUZZ, buzz: [TP_WAKE, TP_BUZZ], sd: 6300, ...o });

// ---------- white_house: a generic white columned building (no real building's details), a plain teal flag, six small agency buildings ----------
const TP_AG = [[250, 1], [480, 2], [710, 3], [1210, 4], [1440, 5], [1670, 6]].map(([x, i]) => ({ x, i, y: 905, w: 190, h: 150 }));
const tpWin = a => [a.x - 52, a.y - a.h + 34, 104, 62];
const TP_DOOR = [960, 600];
function tpAgency(c, t, a) { const tc = twos(t), sd = 6400 + a.i * 10, [wx, wy, ww, wh] = tpWin(a), off = clamp((tc - TP_OFF[a.i - 1]) / 0.07);
  mshape(c, q => q.rect(a.x - a.w / 2, a.y - a.h, a.w, a.h), '#D7D9DE', { seed: sd, dx: 3, dy: 2 });
  mshape(c, q => { q.moveTo(a.x - a.w / 2 - 12, a.y - a.h); q.lineTo(a.x, a.y - a.h - 34); q.lineTo(a.x + a.w / 2 + 12, a.y - a.h); q.closePath(); }, '#C3C7CF', { seed: sd + 1, dx: 2, dy: 1 });
  mshape(c, q => q.rect(a.x - 18, a.y - 50, 36, 50), PT.slate, { seed: sd + 2, dx: 1, dy: 1, lw: 2.4 });
  if (off < 1) { c.save(); c.globalAlpha = 0.35 * (1 - off); c.fillStyle = '#C9BEF0'; c.beginPath(); c.ellipse(wx + ww / 2, wy + wh / 2, ww * 0.85, wh * 0.95, 0, 0, 7); c.fill(); c.restore(); }
  mshape(c, q => q.rect(wx, wy, ww, wh), hexMix('#B9AEE0', '#4F5563', off), { seed: sd + 3, dx: 1, dy: 1, lw: 2.6 });
  if (off < 1) { c.save(); c.globalAlpha = 1 - off; tpChat(c, wx + ww / 2, wy + wh / 2, 0.8, sd + 4); c.restore(); } }
// the chat-app glyph (a plain speech bubble with three dots; no logo)
function tpChat(c, x, y, s, sd, col = '#FFFFFF') { at(c, x, y, s, q => { mshape(q, p => { rrect(p, -30, -20, 60, 36, 10); p.moveTo(-14, 16); p.lineTo(-22, 28); p.lineTo(-2, 16); }, col, { seed: sd, dx: 1, dy: 1, lw: 2.2 });
  [-14, 0, 14].forEach((dx, i) => mshape(q, p => p.arc(dx, -2, 4, 0, 7), PB.lavender, { seed: sd + 1 + i, dx: 0, dy: 0, lw: 1.4 })); }); }
function tpEnvelope(c, t, i) { const d = twos(t) - TP_ENV[i]; if (d < 0 || d > TP_FLY) return; const u = E(d / TP_FLY), a = TP_AG[i], [wx, wy, ww, wh] = tpWin(a);
  const x = lerp(TP_DOOR[0], wx + ww / 2, u), y = lerp(TP_DOOR[1], wy + wh / 2, u) - Math.sin(u * Math.PI) * 170, s = lerp(0.6, 1, u);
  at(c, x, y, s, q => { q.rotate((i < 3 ? -1 : 1) * 0.3 * (1 - u)); mshape(q, p => p.rect(-26, -17, 52, 34), '#FFFFFF', { seed: 6470 + i, dx: 1, dy: 1, lw: 2.4 });
    mshape(q, p => { p.moveTo(-26, -17); p.lineTo(0, 4); p.lineTo(26, -17); }, null, { seed: 6480 + i, lw: 2 }); }); }
function tpWhiteHouse(c, t) { const tc = twos(t); paperB(c, 6390); spiral(c);
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, 640 - ROOM.top), PT.sky, { seed: 6391, dx: 9 });
  mshape(c, q => q.rect(ROOM.x0, 640, ROOM.x1 - ROOM.x0, ROOM.fl - 640), PT.mint, { seed: 6392, dx: 9 });
  mshape(c, q => { q.moveTo(930, 652); q.lineTo(990, 652); q.lineTo(1070, ROOM.fl); q.lineTo(850, ROOM.fl); q.closePath(); }, PT.walk, { seed: 6393, dx: 3, dy: 1 });   // the front path
  const WH = '#FBFBF7';
  for (const [x0, x1] of [[470, 740], [1180, 1450]]) {   // the two wings, windows in two rows, a balustrade on top
    mshape(c, q => q.rect(x0, 410, x1 - x0, 230), WH, { seed: 6394 + x0, dx: 3, dy: 2 }); mshape(c, q => q.rect(x0 - 8, 396, x1 - x0 + 16, 16), WH, { seed: 6395 + x0, dx: 2, dy: 1 });
    for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) mshape(c, q => q.rect(x0 + 26 + k * ((x1 - x0 - 52) / 4) + 8, 450 + r * 92, 42, 58), '#CFE3EE', { seed: 6400 + x0 + r * 4 + k, dx: 1, dy: 1, lw: 2.2 }); }
  mshape(c, q => q.rect(720, 360, 480, 42), WH, { seed: 6396, dx: 2, dy: 1 });                                                  // the entablature
  mshape(c, q => { q.moveTo(700, 362); q.lineTo(960, 268); q.lineTo(1220, 362); q.closePath(); }, WH, { seed: 6397, dx: 2, dy: 1 });   // the pediment
  mshape(c, q => q.rect(740, 400, 440, 222), '#F1EFE8', { seed: 6398, dx: 2, dy: 1 });
  [770, 846, 922, 998, 1074, 1150].forEach((x, i) => PROPS.column(c, x - 16, 432, 32, 160, { seed: 6430 + i * 4, col: WH }));
  mshape(c, q => q.rect(926, 530, 68, 92), PT.slate, { seed: 6399, dx: 1, dy: 1, lw: 2.4 });                                       // the door
  for (let k = 0; k < 3; k++) mshape(c, q => q.rect(700 - k * 14, 622 + k * 9, 520 + k * 28, 10), '#E6E3DA', { seed: 6460 + k, dx: 2, dy: 0, lw: 2 });   // the steps
  const gust = 3.2 * E(clamp((tc - TP_GUST) / 0.7)); at(c, 960, 272, 1.25, q => PROPS.flag(q, 0, 0, 96, { col: PB.teal, t: tc + gust, seed: 6465 }));
  TP_AG.forEach(a => tpAgency(c, t, a)); for (let i = 0; i < 6; i++) tpEnvelope(c, t, i); }

// ---------- file / stamp_risk: THE file on the grey desk ----------
const TP_FX = 860, TP_FY = 640, TP_FS = 0.9;   // the file in `file` (medium)
const tpFileIn = tc => snapOut(clamp((tc - TP_FIN) / 0.35));
function tpToolFile(tc) {   // where the stamp is in `file`: [x, y] of its rubber's bottom centre
  return tpPath(tc, [[0, [2500, 330]], [TP_HIN, [1470, 480], 0.4], [TP_LIFT, [1480, 330], 0.2], [TP_OVER, [890, 300], 0.42], [TP_UP, [880, -420], 0.36]]); }
function tpFileView(c, t) { const tc = twos(t); deskTop(c, TP_DESK, 6500);
  const fp = tpFileIn(tc); anthFile(c, t, lerp(-500, TP_FX, fp), TP_FY, TP_FS, {});
  const [sx, sy] = tpToolFile(tc), sc = tc >= TP_OVER ? lerp(0.9, 1.02, E(clamp((tc - TP_OVER) / 0.42))) : 0.9;
  if (sx < 2300) { c.save(); c.globalAlpha = 0.16; c.fillStyle = '#1E1E26'; c.beginPath(); c.ellipse(sx + 30, Math.max(sy, TP_FY) + 40, 230, 30, -0.1, 0, 7); c.fill(); c.restore();
    tpStampTool(c, sx, sy, sc, -0.1, -0.55); } }
const TP_SX = 960, TP_SY = 600;   // THE file in stamp_risk (s 1); the print sits at (960, 610)
function tpPullX(tc) { return -1150 * E(clamp((tc - TP_PULL) / TP_PULLD)); }
function tpHand2(tc) { if (tc < TP_HLAND - 0.3) return null; const land = [760, 660], from = [330, 760], p = E(clamp((tc - (TP_HLAND - 0.3)) / 0.3)); return [lerp(from[0], land[0], p) + tpPullX(tc), lerp(from[1], land[1], p)]; }
function tpShadow(c, t) { const d = t - TP_SHADOW, D = TP_SLAM - TP_DROP - TP_SHADOW; if (d < 0 || t > TP_SLAM) return; const u = E(clamp(d / D));
  c.save(); c.filter = `blur(${Math.round(lerp(28, 8, u))}px)`; c.globalAlpha = lerp(0.06, 0.4, u); c.fillStyle = '#1E1E26';
  const w = lerp(700, 500, u), h = lerp(260, 110, u); c.translate(TP_SX + lerp(60, 6, u), TP_SY + 10 + lerp(-40, 0, u)); c.rotate(-0.1); c.beginPath(); rrect(c, -w / 2, -h / 2, w, h, 24); c.fill(); c.restore(); }
function tpRiskView(c, t) { const tc = twos(t); deskTop(c, TP_DESK, 6500); const px = tpPullX(tc);
  anthFile(c, t, TP_SX + px, TP_SY, 1, { risk: TP_SLAM - 0.13 }); tpShadow(c, t);
  // the stamp: hidden above the frame, it drops in 0.12 s, presses, lifts away
  const d = t - (TP_SLAM - TP_DROP); if (d >= 0 && t < TP_GONE + 0.05) { const by = TP_SY + 10 + 44;
    const y = d < TP_DROP ? lerp(by - 520, by, Math.pow(d / TP_DROP, 2)) : t < TP_LIFTOFF ? by + 3 * Math.exp(-14 * (t - TP_SLAM)) : lerp(by, by - 900, E(clamp((t - TP_LIFTOFF) / (TP_GONE - TP_LIFTOFF))));
    const s = d < TP_DROP ? lerp(1.12, 1, d / TP_DROP) : t < TP_LIFTOFF ? 1 : lerp(1, 1.1, clamp((t - TP_LIFTOFF) / 0.3));
    const x = t < TP_LIFTOFF ? TP_SX : TP_SX + 160 * E(clamp((t - TP_LIFTOFF) / 0.3)); tpStampTool(c, x, y, s, -0.1, -1.0); }
  cue(c, t, TP_NS, 'NOT SECURE', 1400, 700, { size: 40, until: TP_NS_END, seed: 6520 });
  const h = tpHand2(tc); if (h) tpArm(c, h[0], h[1], Math.PI - 0.22, 'flat', 6530, -1); }

// ---------- file_drawer: an open drawer of old files with plain flag stickers; THE file alone on top ----------
const TP_FLAGS = [[PB.lavender, PB.marigold, 0], [PB.teal, PB.mint, 1], [PB.marigold, PB.teal, 0], [PB.mint, PB.lavender, 1], [PT.slate, PB.marigold, 1], [PB.teal, PB.lavender, 0], [PB.marigold, PB.mint, 1], [PB.lavender, PB.teal, 1]];
function tpSticker(c, x, y, k, sd) { const [a, b, dot] = TP_FLAGS[k % TP_FLAGS.length];   // a plain two-band flag sticker (no real country); some carry a dot
  mshape(c, q => q.rect(x - 22, y - 14, 44, 14), a, { seed: sd, dx: 1, dy: 0, lw: 1.8 }); mshape(c, q => q.rect(x - 22, y, 44, 14), b, { seed: sd + 1, dx: 1, dy: 0, lw: 1.8 });
  if (dot) mshape(c, q => q.arc(x - 8, y - 1, 5, 0, 7), '#FFFFFF', { seed: sd + 2, dx: 0, dy: 0, lw: 1.4 }); }
const tpDrawerY = tc => lerp(420, 720, snapOut(clamp((tc - TP_DRAW) / 0.42)));   // the drawer front's top edge
function tpDrawerView(c, t) { const tc = twos(t), fy = tpDrawerY(tc), dl = tc - (TP_FDROP + TP_FFALL), jig = dl > 0 ? 5 * Math.exp(-7 * dl) * Math.sin(dl * 34) : 0;
  paperB(c, 6600); spiral(c); mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), PT.walk, { seed: 6601, dx: 9 });
  hair(c, q => { for (let i = 0; i < 6; i++) { q.moveTo(ROOM.x0 + 20, ROOM.top + 90 + i * 130); q.lineTo(ROOM.x1 - 20, ROOM.top + 70 + i * 130); } }, 6602, { lw: 2 });   // floor boards
  mshape(c, q => { q.moveTo(600, 196); q.lineTo(1320, 196); q.lineTo(1362, 248); q.lineTo(558, 248); q.closePath(); }, '#DADDE3', { seed: 6603, dx: 2, dy: 1 });   // the cabinet's top
  mshape(c, q => q.rect(558, 248, 804, ROOM.fl - 248), PT.steel, { seed: 6604, dx: 3, dy: 2 });
  mshape(c, q => q.rect(584, 262, 752, fy - 262), '#5E6470', { seed: 6605, dx: 2, dy: 1 });   // the drawer's dark inside
  c.save(); c.beginPath(); c.rect(584, 262, 752, fy - 262); c.clip();
  for (let k = 9; k >= 0; k--) { const y = fy - 34 - k * 46 + (k < 5 ? jig * (1 - k * 0.2) : 0); if (y < 240) continue; const sd = 6610 + k * 8, tx = 640 + ((k * 211) % 520);
    mshape(c, q => rrect(q, tx, y - 36, 120, 40, 6), '#F4EAD6', { seed: sd, dx: 1, dy: 1, lw: 2.2 });   // the tab
    tpSticker(c, tx + 34, y - 16, k, sd + 1); mshape(c, q => rrect(q, tx + 66, y - 26, 44, 18, 3), null, { seed: sd + 4, lw: 2.4, col: PB.coral });   // a tiny coral stamp mark (no words at this size)
    mshape(c, q => q.rect(596, y, 728, 28), ['#E9C58F', '#E2B877', '#D9B98A'][k % 3], { seed: sd + 5, dx: 2, dy: 1, lw: 2.4 }); }
  c.restore();
  mshape(c, q => q.rect(570, fy, 780, 168), '#D3D7DE', { seed: 6690, dx: 3, dy: 2 });   // the drawer front
  mshape(c, q => rrect(q, 880, fy + 92, 160, 26, 10), PT.steelDk, { seed: 6691, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.rect(920, fy + 36, 80, 40), '#F4EAD6', { seed: 6692, dx: 1, dy: 1, lw: 2.2 });
  if (fy + 168 < ROOM.fl - 40) { mshape(c, q => q.rect(570, fy + 180, 780, ROOM.fl - fy - 180), '#CDD1D8', { seed: 6693, dx: 3, dy: 1 }); if (fy + 292 < ROOM.fl - 8) mshape(c, q => rrect(q, 880, fy + 260, 160, 26, 10), PT.steelDk, { seed: 6694, dx: 1, dy: 1, lw: 2.6 }); }   // preview fix 1 Dec: the lower drawer's handle never hangs below the floor line into the margin
  // THE file drops on top of the old files and lies there alone
  const d = tc - TP_FDROP; if (d >= 0) { const u = clamp(d / TP_FFALL), y = lerp(-320, 470, u * u), s = lerp(0.75, 0.62, u);
    c.save(); c.globalAlpha = 0.25 * u; c.fillStyle = '#1E1E26'; c.beginPath(); c.ellipse(972, 530, 190 * u, 26 * u, 0, 0, 7); c.fill(); c.restore();
    c.save(); c.translate(960, y); c.rotate(-0.06); anthFile(c, t, 0, 0, s, { risk: -100 }); c.restore(); }
  circleOn(c, t, TP_LOOP, 962, 476, 168, 48, { lw: 7, dur: 0.34, seed: 6695 }); }

// ---------- deadline: a wall calendar, AUGUST 2026 (the 1st is a Saturday), LATE AUGUST circled red ----------
const TP_CAL = { x0: 620, x1: 1300, top: 232, head: 112, row: 80 };
const tpCell = (day) => { const i = day + 5, col = i % 7, row = Math.floor(i / 7), cw = (TP_CAL.x1 - TP_CAL.x0) / 7; return [TP_CAL.x0 + col * cw, TP_CAL.top + TP_CAL.head + 14 + row * TP_CAL.row, cw]; };
function tpCalendar(c, t) { const tc = twos(t), K = TP_CAL; paperB(c, 6700); spiral(c);
  mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), PT.lav, { seed: 6701, dx: 9 });
  mshape(c, q => q.arc(960, 196, 7, 0, 7), PT.steelDk, { seed: 6702, dx: 0, dy: 0, lw: 2 }); mshape(c, q => { q.moveTo(960, 196); q.lineTo(820, K.top); q.moveTo(960, 196); q.lineTo(1100, K.top); }, null, { seed: 6703, lw: 2.4 });
  c.save(); c.globalAlpha = 0.16; c.fillStyle = '#1E1E26'; c.fillRect(K.x0 + 14, K.top + 14, K.x1 - K.x0, K.head + 14 + 6 * K.row + 10); c.restore();
  mshape(c, q => q.rect(K.x0, K.top, K.x1 - K.x0, K.head + 14 + 6 * K.row + 10), '#FFFFFF', { seed: 6704, dx: 3, dy: 2 });
  mshape(c, q => q.rect(K.x0, K.top, K.x1 - K.x0, K.head), PB.coral, { seed: 6705, dx: 2, dy: 1 });
  mtext(c, 'AUGUST 2026', 960, K.top + 76, 56, '#FFFFFF', { seed: 6706, passes: 1 });
  hair(c, q => { for (let r = 1; r < 6; r++) { q.moveTo(K.x0 + 6, K.top + K.head + 14 + r * K.row - 6); q.lineTo(K.x1 - 6, K.top + K.head + 14 + r * K.row - 6); }
    for (let k = 1; k < 7; k++) { const x = K.x0 + k * (K.x1 - K.x0) / 7; q.moveTo(x, K.top + K.head + 8); q.lineTo(x, K.top + K.head + 14 + 6 * K.row); } }, 6707, { lw: 1.8 });
  for (let day = 1; day <= 31; day++) { const [x, y] = tpCell(day); mtext(c, String(day), x + 24, y + 34, 30, null, { seed: 6710 + day, passes: 1, align: 'left' }); }
  // LATE AUGUST circled: a red loop round the last nine days (23-31)
  circleOn(c, t, TP_CIRC, 960, K.top + K.head + 14 + 4.95 * K.row, 372, 98, { lw: 9, dur: 0.4, seed: 6750 });
  // a sticky note with the chat-app glyph lands on the circled week on "Claude."
  const d = tc - TP_STICK; if (d >= 0) { const [x, y, cw] = tpCell(31), s = d < 0.1 ? lerp(1.5, 1, E(d / 0.1)) : kick(d - 0.1);
    at(c, x + cw * 1.7, y + 34, s, q => { q.rotate(0.08); q.save(); q.globalAlpha = 0.2; q.fillStyle = '#1E1E26'; q.fillRect(-52, -46, 112, 112); q.restore();
      mshape(q, p => p.rect(-58, -54, 112, 112), '#D8CEF2', { seed: 6760, dx: 2, dy: 1, lw: 2.6 }); tpChat(q, -2, 2, 1, 6761); }); }
  cue(c, t, TP_LATE, 'LATE AUGUST', 1590, 520, { size: 46, style: 'write', seed: 6770 }); }

// ---------- views ----------
Object.assign(VIEWS, {
  // HARD CUT from F's clean contract: a phone on the grey desk (handheld): it wakes with a buzz, a post slides up (blurred lines),
  // its reaction icons tick up in the pause, FEBRUARY 27 on "The day after", it buzzes again and a banner drops in on "statement,"
  phone_post: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.6 }),
    draw: (c, t) => { deskTop(c, TP_DESK, 6500); tpPhone1(c, t); swipeLabel(c, t, TP_DATE, 150, 880, 'FEBRUARY 27', { size: 48, seed: 6800 }); } },
  // a generic white columned building, plain teal flag (a gust snaps it); PRESIDENT DONALD TRUMP on "President"; envelopes fly to six
  // agency buildings on "every federal agency"; on "stop using" their lit chat-app windows go dark one by one; STOP USING cue
  white_house: { mv: { a: [1.0, 960, 540], b: [1.06, 960, 520] },
    draw: (c, t) => { tpWhiteHouse(c, t); swipeLabel(c, t, TP_PRES, 140, 250, 'PRESIDENT DONALD TRUMP', { size: 46, seed: 6802 });
      cue(c, t, tpStop, 'STOP USING', 1560, 312, { size: 60, seed: 6804 }); } },
  // close on the same phone: the post's first two lines type on as he is quoted (his exact words only); the source tag on "he writes"
  post_quote: { mv: MOVE.push([1.9, 1096, 470]),
    draw: (c, t) => { deskTop(c, TP_DESK, 6500); tpPhone1(c, t, { quote: true }); swipeLabel(c, t, TP_SRC, 1190, 610, 'DONALD TRUMP, FEBRUARY 2026', { size: 26, seed: 6806 }); } },
  // medium, panning: THE file slides onto the grey desk on "On"; MARCH 5, 2026; the stamp comes in, PENTAGON; on "labels" it lifts,
  // swings over the file and rises out of frame
  file: { mv: { a: [1.08, 940, 560], b: [1.12, 900, 560] },
    draw: (c, t) => { tpFileView(c, t); swipeLabel(c, t, TP_MARCH, 150, 890, 'MARCH 5, 2026', { size: 46, seed: 6808 });
      swipeLabel(c, t, TP_PTAG, 1300, 890, 'PENTAGON', { size: 46, seed: 6810 }); } },
  // close on THE file (z 2.0, H's stamp_blocked matches it): the stamp's shadow grows, SUPPLY CHAIN RISK slams after "risk:" (the desk
  // shakes), the stamp lifts away; NOT SECURE; on "government" a hand lands on the file and slides it off left
  stamp_risk: { mv: { a: [2.0, 1080, 590], b: [2.06, 1075, 588], hits: [[TP_SLAM, 12]] }, draw: (c, t) => tpRiskView(c, t) },
  // from above (level): the drawer rolls open (old files, plain flag stickers, tiny stamp marks); THE file drops on top, alone, on
  // "company"; a red loop round its stamp on "label"
  file_drawer: { mv: LEVEL.high([1.08, 960, 520]), draw: (c, t) => tpDrawerView(c, t) },
  // a second phone (teal case, handheld): a new post pops up, PENTAGON, its blurred lines type on (no words)
  hegseth_post: { mv: MOVE.hand([1.1, 980, 540], { hand: 1.6 }),
    draw: (c, t) => { deskTop(c, TP_DESK, 6520); tpPhone(c, t, 1020, 560, { s: 0.85, rot: 0.03, kase: PB.teal, ava: PT.slate, wake: -1e9, card: TP_C2, type: TP_L2.map(x => [x, TP_L2D]), sd: 6850 });
      swipeLabel(c, t, TP_P2TAG, 230, 880, 'PENTAGON', { size: 48, seed: 6812 }); } },
  // a wall calendar, AUGUST 2026: the last nine days circled red, LATE AUGUST writes on, a sticky note with the chat-app glyph on "Claude."
  deadline: { mv: MOVE.push([1.15, 960, 560]), draw: (c, t) => tpCalendar(c, t) } });

// ---------- sounds (no bed: inserts in several places, a serious beat; nothing restarts at a cut). One per visible action, none without one ----------
// BIG BEAT: SUPPLY CHAIN RISK at TP_SLAM (~160.04 s), in the 0.66 s pause after "supply chain risk:": anchor 'stamp-thud' (the contact) on
// 'wood-hard-hit' (the desk), a dry low 'drum-impact-subtle' + 'impact-blow' for weight, a 'quick-swoosh-accent' as it drops 0.12 s before,
// the camera jolt (hits 12); a 'paper-flick' as the file's edge lifts; the stamp lifts away with a 'whoosh-air'.
EVENT_BLOCKS.push((add, ev, S) => {
  // phone_post: the buzz + wake, the post slides up, its lines pop in, the icons tick, the date tag, the second buzz + banner
  add(TP_WAKE, 'rattle-shaker', -26); add(TP_WAKE + 0.04, 'pop-bubble', -22);
  add(TP_CARD, 'message-pop', -14); TP_LINES.forEach(x => add(x, 'key-single', -28));
  TP_HEARTS.forEach(x => add(x, 'pop-bubble', -26)); add(TP_DATE, S.badge, -14);
  add(TP_BUZZ, 'rattle-shaker', -26); add(TP_BUZZ + 0.03, 'message-pop', -20);
  // white_house: the tag, the gust in the flag, each envelope's flick + its landing at the window, each window clicking off, the cue
  add(TP_PRES, S.badge, -14); add(TP_GUST, 'short-wind-swoosh', -26);
  TP_ENV.forEach((x, i) => { add(x, 'paper-flick', -24 - (i % 2) * 2); add(x + TP_FLY, 'pop-bubble', -28); });
  TP_OFF.forEach((x, i) => add(x, 'light-switch', -22 - (i % 2) * 2));
  ev.push(...cueEvents([{ t: tpStop, kind: 'slap' }]));
  // post_quote: a key click on each quoted word as it types on, the source tag
  TP_QWORDS.forEach(w => add(w[1], 'typewriter-click', -24)); add(TP_SRC, S.badge, -14);
  // file: the file slides in, the date tag, the stamp comes in, the PENTAGON tag, it lifts, swings over, rises out
  add(TP_FIN, 'paper-slide', -14); add(TP_MARCH, S.badge, -14);
  add(TP_HIN, 'quick-swoosh-accent', -24); add(TP_PTAG, S.badge, -14);
  add(TP_LIFT, 'sweep-small', -26); add(TP_OVER, 'whoosh-air', -24); add(TP_UP, 'quick-swoosh-accent', -26);
  // stamp_risk: the shadow comes over, THE SLAM, the stamp lifts away, the cue, the hand lands, the file slides off
  add(TP_SHADOW, 'sweep-small', -28);
  add(TP_SLAM - TP_DROP, 'quick-swoosh-accent', -16); add(TP_SLAM, 'stamp-thud', -4); add(TP_SLAM, 'wood-hard-hit', -6);
  add(TP_SLAM, 'drum-impact-subtle', -10); add(TP_SLAM, 'impact-blow', -12); add(TP_SLAM + 0.03, 'paper-flick', -20);
  add(TP_LIFTOFF, 'whoosh-air', -24);
  ev.push(...cueEvents([{ t: TP_NS, kind: 'slap' }]));
  add(TP_HLAND, 'paper-flick', -22); add(TP_PULL, 'paper-slide', -16);
  // file_drawer: the drawer rolls open, THE file drops onto the old files (they jostle), the marker loop
  add(TP_DRAW, 'metal-sliding-door', -22); add(TP_FDROP + TP_FFALL, 'papers-moving', -16); add(TP_FDROP + TP_FFALL, 'paper-flick', -20);
  add(TP_LOOP, S.write, -14);
  // hegseth_post: the post pops up, the tag, each blurred line typing on
  add(TP_C2, 'message-pop', -16); add(TP_P2TAG, S.badge, -14); TP_L2.forEach(x => add(x, 'typewriter-soft', -24));
  // deadline: the red loop, the cue writing on, the sticky note slapped on
  add(TP_CIRC, S.write, -14); ev.push(...cueEvents([{ t: TP_LATE, kind: 'write' }])); add(TP_STICK, 'paper-flick', -18); add(TP_STICK + 0.02, 'pop-bubble', -22);
});

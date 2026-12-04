// a0: cold open + title (cold_1, cold_2, cold_3, title) and the ending (end_pattern, end_ftx, end_ticker, end_question). Prefix op_.
// Continuity: the Times Square tower = BG.tower + towerBoard + sticker83 at TOWER.glass (day: cold_1, dusk: cold_2 and end_question).
// The history string (end_pattern) = op_hist(): kit priceTag()s on a climbing string, pencil-written, kit stamp()s between them.

// ---------- helpers ----------
const op_OFF = document.createElement('canvas'); op_OFF.width = 1920; op_OFF.height = 1080; const op_OX = op_OFF.getContext('2d');
// blur everything drawn so far this frame (used for soft backgrounds behind close-ups)
function op_blur(px) { op_OX.setTransform(1, 0, 0, 1, 0, 0); op_OX.clearRect(0, 0, 1920, 1080); op_OX.drawImage(C, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.filter = `blur(${px * 1.5}px)`; X.drawImage(op_OFF, 0, 0); X.restore(); }
// draw fn with world point (px,py) at the frame centre, zoomed z
function op_view(px, py, z, fn) { X.save(); X.translate(640, 360); X.scale(z, z); X.translate(-px, -py); fn(); X.restore(); }
// a background seen through a zoom: the centre is kept inside the place so the edges never show
function op_bg(fn, cx = 640, cy = 360, z = 1, blur = 0, dim = 0) {
  if (z >= 1) { cx = clamp(cx, 640 / z, 1280 - 640 / z); cy = clamp(cy, 360 / z, 720 - 360 / z); }
  op_view(cx, cy, z, fn); if (blur) op_blur(blur); if (dim) { X.fillStyle = `rgba(6,8,14,${dim})`; X.fillRect(-300, -300, 1880, 1320); } }
// the tower in one call: mood, the price board text (null = blank), flip u, colour, sticker on the glass (peel)
function op_tower(t, mood, board = null, bu = 1, bcol = GOLD, sticker = false, peel = 0) {
  BG.tower(t, { mood }); if (board !== null) towerBoard(board, bu, bcol); if (sticker) sticker83(TOWER.glass[0], TOWER.glass[1], 0.8, peel); }
// text on the tower's curved screen (same curve as the kit's towerSet)
function op_screenText(text, a = 1, col = GOLD) { if (a <= 0) return; const [sx, sy, sw, sh] = TOWER.screen; X.save(); X.globalAlpha = clamp(a);
  X.beginPath(); X.moveTo(sx - 40, sy); X.quadraticCurveTo(640, sy - 34, sx + sw + 40, sy); X.lineTo(sx + sw + 40, sy + sh); X.quadraticCurveTo(640, sy + sh - 34, sx - 40, sy + sh); X.closePath();
  X.fillStyle = '#0e1220'; X.fill(); X.clip(); txt(640, sy + sh / 2 - 8, text, 52, col); X.restore(); if (text) glow(640, sy + sh / 2, 380, 'rgba(255,216,74,A)', 0.25 * clamp(a)); }
// a pendulum: rotate around (x,y) by a, draw fn hanging from it
function op_hang(x, y, a, fn) { X.save(); X.translate(x, y); X.rotate(a); fn(); X.restore(); }
// a pencil (tip at x,y), rot radians
function op_pencil(x, y, rot = -0.6, s = 1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  poly([[0, 0], [18, -8], [18, 8]]); fs('#e8c99a', 2.5); poly([[0, 0], [6, -2.7], [6, 2.7]]); fs('#3a3a3a', 0);
  rr(18, -9, 170, 18, 2); fs('#f2c230', 2.5); rr(188, -9, 14, 18, 1); fs('#9aa3ad', 2.5); rr(202, -9, 22, 18, 5); fs('#e88a9a', 2.5); X.restore(); }
// the street clock (cold_1)
function op_streetClock(x, y, s, h, m, sec) { X.save(); X.translate(x, y); X.scale(s, s);
  rr(-16, 120, 32, 520, 6); fs('#2f5545', 4); rr(-34, 610, 68, 30, 6); fs('#2f5545', 4); rr(-26, 120, 52, 26, 6); fs('#3c6b58', 3);
  circ(0, 0, 150); fs('#2f5545', 5); circ(0, 0, 128); fs('#c9a24a', 3); clock(0, 0, 118, h, m);
  const a = sec * Math.PI / 30 - Math.PI / 2; line(0, 0, Math.cos(a) * 100, Math.sin(a) * 100, 2.5, '#c0392b'); circ(0, 0, 7); fs(INK, 0);
  circ(0, -158, 16); fs('#c9a24a', 3); X.restore(); }
// a flying calendar page (rewind)
function op_page(x, y, rot, s, top, big, a = 1) { X.save(); X.globalAlpha = a; X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-70, -80, 140, 160, 8); fs('#fbf7ee', 3); rr(-70, -80, 140, 40, 8); fs('#c0392b', 3);
  txt(0, -60, top, 24, '#fff'); txt(0, 20, big, 60, INK); X.restore(); }

// ---------- the title board (the engine draws the title words; this is the board they sit on) ----------
const op_TCARD = (CUTS.cards.find(k => k.text.startsWith('THE ENTIRE')) || { t: 39.25 }).t;
const op_TLINES = ['THE ENTIRE HISTORY OF ANTHROPIC,', 'TOLD BY ITS PRICE TAG'];
// board centred at (x,y) at scale s; words = alpha of the board's own copy of the title (0 while the engine card shows it)
function op_titleBoard(x, y, s, words = 1, springTop = -40) {
  for (const k of [-1, 1]) { const ax = x + k * 420 * s, ay = y - 100 * s; X.beginPath(); const n = 14; for (let i = 0; i <= n; i++) { const yy = lerp(springTop, ay, i / n), xx = ax + (i % 2 ? 10 : -10) * (i && i < n ? 1 : 0); i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); }
    X.lineWidth = 4; X.strokeStyle = '#9aa3ad'; X.stroke(); }
  X.save(); X.translate(x, y); X.scale(s, s); rr(-550, -100, 1100, 200, 16); fs('#151922', 5); rr(-536, -86, 1072, 172, 12); fs(null, 2); X.strokeStyle = GOLD; X.lineWidth = 2; X.stroke();
  if (words > 0) { X.globalAlpha = clamp(words); op_TLINES.forEach((l, k) => cTxt(0, (k - 0.5) * 72, l, 60, GOLD)); } X.restore(); }   // cTxt (index.html): centred on the ink, so the two lines sit in the middle of the box
// title-words alpha for the board: the engine card fades out over its last 0.35 s, the board's copy fades in
const op_boardWords = t => clamp((t - (op_TCARD + CARD_HOLD - 0.35)) / 0.35);   // the board takes the words as the title card (index.html CARD_HOLD) fades

// ---------- the history string (end_pattern) ----------
const op_HV = [null, null, 5, 18, 61.5, 183, 350, 380, 965, 2010, 1800, 1500];
const op_HL = ['$ ???', '$ ???', '$5B', '$18B', '$61.5B', '$183B', '$350B', '$380B', '$965B', '$2T', '$1.8T', '$1.5T'];
const op_HSP = 102, op_hx = i => 70 + i * op_HSP;
const op_hy = i => op_HV[i] === null ? 455 : 430 - 95 * Math.log10(op_HV[i] / 5);
// stamps between the tags: [word, slot (tag index, fractional = between), dy below the string, colour]
const op_STAMPS = [['FRAUD', 2.5, 0, '#c0392b'], ['LAWSUIT', 4.5, 0, '#c0392b'], ['BLACKLISTED', 7.5, 0, '#7a1f1f'], ['BLOCKED', 7.8, 44, '#c0392b']];
const op_slotY = k => { const i = Math.floor(k); return Math.max(op_hy(i), op_hy(Math.min(11, i + 1))) + 126; };   // a stamp sits under the lower of its two neighbour tags
// a pencil-written price tag (kit priceTag shape, the number in pencil)
function op_ptag(x, y, s, text, rot = 0, col = '#f6e7b8', strLen = 0, pencil = 1) { priceTag(x, y, s, '', rot, col, strLen);
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.globalAlpha = pencil; txt(0, 18, text, text.length > 5 ? 38 : 42, '#4a4e57', 'center', 'Hand'); X.restore(); }
// o: reveal 0..1 (left to right), t, stamps {word: u}, hide: index to skip
function op_hist(t, o = {}) { const rev = o.reveal ?? 1, n = op_HV.length;
  X.beginPath(); for (let i = 0; i < n; i++) { const x = op_hx(i), y = op_hy(i); i ? X.lineTo(x, y) : X.moveTo(x - 140, y + 6); } X.lineTo(op_hx(n - 1) + 160, op_hy(n - 1) - 6);
  X.save(); X.beginPath(); X.rect(-300, -300, 140 + (op_hx(n - 1) + 300) * rev + 300, 1400); X.clip();
  X.beginPath(); for (let i = 0; i < n; i++) { const x = op_hx(i), y = op_hy(i); i ? X.lineTo(x, y) : X.moveTo(x - 140, y + 6); } X.lineTo(op_hx(n - 1) + 160, op_hy(n - 1) - 6);
  X.lineWidth = 4; X.strokeStyle = '#8a7a5a'; X.stroke(); X.restore();
  for (let i = 0; i < n; i++) { const k = clamp(rev * (n + 1) - i); if (k <= 0 || (o.hide && o.hide.includes(i))) continue; const sw = (0.22 * (1 - ease(clamp(k * 2))) + 0.04) * Math.sin(t * 2.2 + i * 1.3);
    op_hang(op_hx(i), op_hy(i), sw, () => { line(0, 0, 0, 40, 3, '#6b5a3a'); op_ptag(0, 40 + 54 * 0.5, 0.5, op_HL[i]); }); }
  if (o.stamps) for (const [w, k, dy, col] of op_STAMPS) { const u = o.stamps[w]; if (u === undefined || u <= 0) continue; stamp(op_hx(k) + dy * 0.4, op_slotY(k) + dy, w, u, col, 26); } }

// ================= cold_1 (Times Square, day) =================
def('cold_1:tower_low', c => {           // low and wide on the tower; the curved screen scrolls; heads of the crowd in the foreground
  op_tower(c.t, 'day'); crowd(690, 14, c.t, '#2a3140', 3);
  for (let i = 0; i < 6; i++) { const x = 70 + i * 230 + (i % 2) * 40, b = Math.abs(Math.sin(twos(c.t) * 2 + i)) * 4; circ(x, 748 - b, 74); X.fillStyle = '#141820'; X.fill(); rr(x - 100, 790 - b, 200, 120, 40); X.fill(); }
  tag(210, 175, 'NOVEMBER 19, 2026', c.since('November') / 0.35, 30);
}, { push: [1.0, 1.09], focus: [640, 300] });

def('cold_1:clock_cu', c => {            // a street clock in front of the tower: the minute hand clicks onto 11:50 on "fifty"
  op_bg(() => op_tower(c.t, 'day'), 760, 330, 1.7, 6);
  const click = c.since('fifty'), m = click > 0 ? 50 : 49, bump = click > 0 && click < 0.2 ? Math.sin(click * 40) * 0.6 : 0;
  op_streetClock(470, 300, 1.15, 11, m + bump, (c.t * 1) % 60);
  tag(870, 250, '11:50 AM', c.since('Eleven') / 0.35, 36);
  tag(870, 340, 'NEW YORK', c.since('New') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [470, 300] });

def('cold_1:ticker_board', c => {        // medium on the tower's price board: the letters flip to A N T, landing on "Anthropic"
  op_view(640, 190, 1.75, () => { op_tower(c.t, 'day'); towerBoard('A N T', clamp(c.tc / Math.max(0.3, c.w('Anthropic') - c.start))); });
  if (c.since('Anthropic') > 0) glow(640, 360, 360, 'rgba(255,216,74,A)', 0.25 * (1 - clamp(c.since('Anthropic') / 0.8)));
}, { push: [1.0, 1.04], focus: [640, 360] });

def('cold_1:price_flip', c => {          // close on the board: the price flips to 111.50 while the narrator says it; FIRST TRADE
  const u = clamp(c.since('one') / 1.1);
  op_view(640, 182, 2.6, () => { op_tower(c.t, 'day'); op_screenText('', 1); towerBoard('111.50', u, GOLD); });
  if (u >= 1) glow(640, 360, 420, 'rgba(120,255,160,A)', 0.3 * (1 - clamp(c.since('one') / 1.1 - 1)));
  tag(640, 575, 'FIRST TRADE', (c.tc - 0.85) / 0.35, 38);
}, { push: [1.0, 1.05], focus: [640, 330] });

def('cold_1:sticker', c => {             // insert: the $83 sticker slaps onto the ground-floor glass
  const k = clamp(c.tc / 0.16), sh = c.tc < 0.35 && k >= 1 ? Math.sin(c.tc * 70) * 5 * (1 - c.tc / 0.35) : 0;
  op_view(TOWER.glass[0], TOWER.glass[1] - 10, 2.3, () => { BG.tower(c.t, { mood: 'day' });
    const s = 0.8 * (1 + 1.2 * (1 - easeOutBack(k))); X.save(); X.translate(sh, 0); sticker83(TOWER.glass[0], TOWER.glass[1], s, 0); X.restore();
    if (k >= 1) { const a = 1 - clamp((c.tc - 0.16) / 0.3); X.save(); X.globalAlpha = a; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4 + 0.3, r0 = 95, r1 = 95 + 30 * (1 - a) + 14;
      line(TOWER.glass[0] + Math.cos(an) * r0, TOWER.glass[1] + Math.sin(an) * r0 * 0.75, TOWER.glass[0] + Math.cos(an) * r1, TOWER.glass[1] + Math.sin(an) * r1 * 0.75, 4, '#fff'); } X.restore(); } });
}, { push: [1.0, 1.0] });

def('cold_1:sticker_hand', c => {        // close: a hand smooths the sticker flat; the lifted corner flattens, then the hand leaves
  const gx = TOWER.glass[0], gy = TOWER.glass[1], sweep = clamp(c.tc / 2.4), peel = 0.55 * (1 - ease(sweep));
  op_view(gx, gy - 8, 2.7, () => { BG.tower(c.t, { mood: 'day' }); sticker83(gx, gy, 0.8, peel); });
  const ph = twos(c.tc), hx = c.tc < 2.4 ? 640 + Math.sin(ph * Math.PI * 1.25 - Math.PI / 2) * 150 : 640 + (c.tc - 2.4) * 120, hy = c.tc < 2.4 ? 470 : 470 + ease(clamp((c.tc - 2.4) / 0.8)) * 420;
  hand({ x: hx + 40, y: hy, s: 1.05, rot: -0.35, sleeve: '#5d6470' });
}, { push: [1.0, 1.03], focus: [640, 360] });

function op_sharePile(px, py, n, t0, tc) {   // on a balance pan: share certificates and option slips drop onto a neat pile one by one
  for (let i = 0; i < n; i++) { const tl = t0 + i * 0.08, k = clamp((tc - tl) / 0.2); if (k <= 0) continue; const fall = (1 - k * k) * 240, x = px + (rnd(i + 4) - 0.5) * 18, y = py - 10 - i * 10 - fall, rot = (rnd(i + 9) - 0.5) * 0.16;
    if (i % 3 === 2) { X.save(); X.translate(x, y); X.rotate(rot); rr(-36, -11, 72, 22, 3); fs('#fbf7ee', 2.5); txt(0, 1, 'OPTION', 14, '#3a5a4a'); X.restore(); }
    else shareCert(x, y, 0.42, rot, 0); } }
def('cold_1:share_pile', c => {          // a pile of shares and option slips drops onto a scale on a stone ledge in front of the tower; the pan tips down
  op_bg(() => op_tower(c.t, 'day', null, 1, GOLD, true, 0), 640, 470, 1.4, 6, 0.1);
  rr(160, 556, 960, 34, 6); fs('#9a9a96', 4); rr(180, 590, 920, 160, 4); fs('#7d7d79', 4);
  const tilt = 0.8 * ease(clamp((c.tc - 0.2) / 0.9));
  shadowAt(640, 557, 220, 0.25);
  balance(640, 330, 1.6, tilt, null, (x, y) => op_sharePile(x, y, 11, 0.02, c.tc));
  tag(330, 150, 'EVERY SHARE + OPTION', c.since('every') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 360] });

def('cold_1:value_up', c => {            // the crowd looks up at the tower; the curved screen flashes the whole-company figure on "two trillion"
  op_view(640, 400, 1.2, () => { op_tower(c.t, 'day', '111.50', 1, GOLD, true, 0); op_screenText('WORTH ~$2 TRILLION', c.since('two') / 0.25);
    const ppl = [['staff', 250, 1], ['trader2', 390, 1], ['analyst', 530, 1], ['staff3', 760, -1], ['banker', 900, -1], ['staff5', 1040, -1]];
    ppl.forEach(([k, x, f], i) => { const sur = clamp((c.since('two') + 0.1) / 0.3); P(k, { x, y: 668, s: 0.72, f, t: c.t + i, lean: -0.14 - 0.05 * sur, eyes: sur > 0 ? 'wide' : 'dot', mouth: sur > 0 ? 'o' : 'flat' }); shadowAt(x, 668, 80); }); });
}, { push: [1.0, 1.05], focus: [640, 330] });

// ================= cold_2 (the tower at dusk, five days later) =================
def('cold_2:calendar_flip', c => {       // close: a desk calendar on a window ledge flips 19, 20, 23, 24 NOV
  op_bg(() => op_tower(c.t, 'dusk'), 640, 300, 1.3, 7, 0.15);
  rr(-40, 560, 1360, 40, 4); fs('#6b5a4a', 4); rr(-40, 600, 1360, 160, 0); fs('#4a3d33', 3);
  const pg = 3 * clamp(c.tc / 0.7), pi = Math.floor(pg), pf = pg - pi; deskCal(640, 358, 2.0, [['NOV', '19'], ['NOV', '20'], ['NOV', '23'], ['NOV', '24']], Math.min(3, pi + clamp((pf - 0.6) / 0.4)));
  shadowAt(640, 562, 380, 0.3);
}, { push: [1.0, 1.04], focus: [640, 360] });

def('cold_2:board_down', c => {          // medium: the board flips down 97.17, 89.00, 82.78 and lands under the $83 sticker
  const seg = c.tc < 0.45 ? 0 : c.tc < 0.9 ? 1 : 2, u = clamp((c.tc - seg * 0.45) / 0.35), val = ['97.17', '89.00', '82.78'][seg];
  op_view(640, 372, 1.25, () => { op_tower(c.t, 'dusk', val, u, '#ff7b7b', true, 0);
    if (seg === 2 && u >= 1) { X.save(); X.globalAlpha = 0.8; poly([[835, 168], [865, 168], [850, 192]]); fs('#ff4d5e', 2); X.restore(); } });
}, { push: [1.0, 1.04], focus: [640, 360] });

def('cold_2:value_down', c => {          // close on the board: the last digits settle on 82.78; NOVEMBER 24, 2026
  op_view(640, 182, 2.6, () => { op_tower(c.t, 'dusk', '82.78', clamp(0.55 + c.tc / 0.6), '#ff7b7b'); op_screenText('', 1); });
  glow(640, 340, 360, 'rgba(255,80,80,A)', 0.12 + 0.06 * Math.sin(c.t * 4));
  tag(640, 575, 'NOVEMBER 24, 2026', (c.tc - 0.2) / 0.35, 38);
}, { push: [1.0, 1.05], focus: [640, 330] });

def('cold_2:sticker_peel', c => {        // insert: the $83 sticker's corner lifts and flutters in the wind
  const gx = TOWER.glass[0], gy = TOWER.glass[1], peel = 0.15 + 0.45 * ease(clamp(c.tc / 0.5)) + 0.08 * Math.sin(twos(c.t) * 18);
  op_view(gx, gy - 8, 2.7, () => { BG.tower(c.t, { mood: 'dusk' }); sticker83(gx, gy, 0.8, peel); });
  X.save(); X.globalAlpha = 0.5; for (let i = 0; i < 6; i++) { const y = 140 + i * 90, x = ((c.t * 900 + i * 260) % 1700) - 300; line(x, y, x + 160, y - 8, 3, '#fff'); } X.restore();
}, { push: [1.0, 1.03], focus: [640, 360] });

def('cold_2:tag_shrink', c => {          // a giant price tag hanging on the tower shrinks with a puff: $2 TRILLION -> $1.5 TRILLION
  const k = ease(clamp((c.tc - 0.15) / 0.35)), s = lerp(1.55, 1.05, k), txtv = k < 0.5 ? '$2 TRILLION' : '$1.5 TRILLION', sw = 0.05 * Math.sin(c.t * 2.4) + (k > 0 && k < 1 ? 0.06 * Math.sin(c.tc * 30) : 0);
  op_view(640, 330, 1.1, () => { op_tower(c.t, 'dusk', '82.78', 1, '#ff7b7b', true, 0.35);
    op_hang(640, -60, sw, () => { line(0, 0, 0, 270 - 54 * s, 4, '#6b5a3a'); priceTag(0, 270, s, txtv, 0, '#f6e7b8'); }); });
  const pu = clamp((c.tc - 0.15) / 0.8); if (pu > 0 && pu < 1) { X.save(); X.globalAlpha = 1 - pu; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = 160 + pu * 170; circ(640 + Math.cos(a) * r * 1.3, 310 + Math.sin(a) * r * 0.6, 34 + pu * 20); X.fillStyle = '#d8d8de'; X.fill(); } X.restore(); }
  tag(960, 470, '-$500 BILLION', (c.tc - 0.4) / 0.35, 34, '#c0392b');
}, { push: [1.0, 1.03], focus: [640, 330] });

// ================= cold_3 (the question, then the rewind) =================
def('cold_3:split_board', c => {         // a split-flap board: $2 TRILLION on the left, ? on the right; an arrow draws from one to the other
  op_bg(() => BG.lab(c.t), 640, 360, 1.2, 8, 0.35);
  rr(110, 150, 1060, 300, 16); fs('#2b2f3a', 5); rr(130, 170, 490, 260, 8); fs('#0c0f14', 3); rr(660, 170, 490, 260, 8); fs('#0c0f14', 3);
  flipText(375, 300, '$2 TRILLION', clamp(c.tc / 0.4), 56, GOLD, '#151922'); flipText(905, 300, '?', clamp((c.tc - 0.15) / 0.3), 130, '#ffffff', '#151922');
  const a = ease(clamp((c.tc - 0.35) / 0.5)); if (a > 0) { X.beginPath(); for (let i = 0; i <= 30 * a; i++) { const u = i / 30, x = lerp(390, 880, u), y = 500 + Math.sin(u * Math.PI) * 50; i ? X.lineTo(x, y) : X.moveTo(x, y); }
    X.lineWidth = 10; X.strokeStyle = GOLD; X.lineCap = 'round'; X.stroke(); if (a >= 1) { poly([[880, 500], [850, 478], [852, 520]]); fs(GOLD, 3); } }
}, { push: [1.0, 1.04], focus: [640, 330] });

// the desk flag: base at (x,y), pole tilted by tip, cloth folded by fold 0..1
function op_flag(x, y, tip, fold, t) { op_hang(x, y, tip, () => { ell(0, 0, 30, 8); fs('#3a3a3a', 2.5); line(0, 0, 0, -210, 6, '#3a3a3a'); const fw = 150 * (1 - fold * 0.9), wv = Math.sin(twos(t) * 7) * 5 * (1 - fold);
  for (let r = 0; r < 5; r++) for (let q = 0; q < 8; q++) { X.beginPath(); X.rect(3 + q * fw / 8, -210 + r * 18 + (q % 2) * wv * 0.4, fw / 8 + 0.6, 18); X.fillStyle = (r + q) % 2 ? '#15161a' : '#f4f4f4'; X.fill(); }
  X.beginPath(); X.rect(3, -210, fw, 90); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); circ(0, -214, 7); fs(GOLD, 2); }); }
def('cold_3:race_flag', c => {           // a small chequered race flag on a desk: a hand folds it, lays it in the drawer on "race", pushes the drawer shut
  op_bg(() => BG.lab(c.t), LAB.desk1[0], LAB.desk1[1], 2.0, 7, 0.2);
  glow(420, 300, 420, 'rgba(255,210,120,A)', 0.18);
  poly([[-60, 380], [1340, 380], [1340, 470], [-60, 470]]); fs('#6b4a33', 4); rr(-60, 470, 1400, 300, 0); fs('#4a3324', 4);
  const tR = c.w('race') - c.start, reach = ease(clamp(c.tc / (tR - 0.8))), fold = ease(clamp((c.tc - (tR - 0.8)) / 0.35)), carry = ease(clamp((c.tc - (tR - 0.45)) / 0.42)), shut = ease(clamp((c.tc - tR - 0.02) / 0.25)), leave = ease(clamp((c.tc - tR - 0.3) / 0.4));
  const dx = 800, open = 1 - shut, slotY = 440;
  if (open > 0) { rr(dx - 170, slotY - 22 * open, 340, 30 * open + 4, 3); fs('#1b1310', 3); }
  rr(dx - 180, 482 + 26 * open, 360, 120, 6); fs('#5a3f2c', 4); rr(dx - 45, 530 + 26 * open, 90, 16, 8); fs(GOLD, 2.5);
  const bx = lerp(430, dx - 70, carry), by = lerp(430, slotY + 30 * carry, carry), tip = lerp(0, Math.PI / 2, carry);
  if (carry < 1) { X.save(); if (carry > 0.7) { X.beginPath(); X.rect(-200, -400, 1700, slotY + 2 - (-400)); X.clip(); } op_flag(bx, by - (carry > 0.7 ? (carry - 0.7) * 60 : 0), tip, fold, c.t); X.restore(); }
  const gx = bx + Math.sin(tip) * 60, gy = by - Math.cos(tip) * 60;
  let hx, hy;
  if (c.tc < tR - 0.8) { hx = lerp(1500, gx + 34, reach); hy = gy; }
  else if (carry < 1 || shut <= 0) { hx = gx + 34; hy = gy; }
  else { hx = lerp(dx + 200, 1550, leave); hy = 530 + 26 * open; }
  capsule(hx + 10, hy, 1500, hy + 90, 54); fs('#5c6b8a', 3);
  hand({ x: hx, y: hy, s: 0.6, rot: -Math.PI / 2, curl: [0.85, 0.85, 0.85, 0.85], thumb: -0.2 });
}, { push: [1.0, 1.03], focus: [640, 420] });

def('cold_3:tag_huge', c => {            // over the city at night: a crane lowers a huge price tag, swinging, on "price tag"
  op_view(640, 380, 0.82, () => BG.tower(c.t, { mood: 'night' }));
  X.save(); X.fillStyle = 'rgba(10,14,30,.25)'; X.fillRect(-300, -300, 1880, 1320); X.restore();
  for (let i = 0; i < 12; i++) { const y = 60 + i * 50; line(130, y, 170, y + 50, 4, '#e8a33a'); line(170, y, 130, y + 50, 4, '#e8a33a'); } line(130, 60, 130, 720, 6, '#e8a33a'); line(170, 60, 170, 720, 6, '#e8a33a');
  rr(-20, 40, 900, 22, 3); fs('#e8a33a', 3.5); for (let i = 0; i < 18; i++) line(i * 50 - 20, 62, i * 50 + 5, 40, 3, '#b8822a'); rr(-30, 62, 110, 70, 4); fs('#6b7280', 3);
  const tL = c.w('price') - c.start, len = 260 * easeOutBack(clamp(c.tc / Math.max(0.4, tL))), sw = 0.22 * Math.sin(c.tc * 3.4) * Math.exp(-c.tc * 0.6);
  rr(680, 54, 60, 28, 4); fs('#555b66', 3);
  op_hang(710, 82, sw, () => { line(0, 0, 0, len, 3, '#cfd6df'); circ(0, len + 4, 9); fs('#9aa3ad', 2.5); priceTag(0, len + 14 + 54 * 1.7, 1.7, '$2 TRILLION', 0, '#f6e7b8'); });
}, { push: [1.0, 1.04], focus: [640, 300] });

def('cold_3:two_tags', c => {            // two price tags on strings swing into each other: $83 and $111.50, knocking on "agree"
  op_bg(() => BG.tower(c.t, { mood: 'night' }), 640, 330, 1.3, 9, 0.35);
  const tA = c.w('agree') - c.start, ph = 2 * Math.PI * (c.tc - tA) / 1.5, s = Math.cos(ph), A = 0.17;
  const near = Math.max(0, s), aL = -A * s - (near > 0.97 ? 0.02 : 0), aR = A * s;
  op_hang(450, -20, aL, () => { line(0, 0, 0, 352, 3, '#6b5a3a'); priceTag(0, 352 + 54 * 1.35, 1.35, '$83', 0, '#ffde59'); });
  op_hang(830, -20, aR, () => { line(0, 0, 0, 352, 3, '#6b5a3a'); priceTag(0, 352 + 54 * 1.35, 1.35, '$111.50', 0, '#f6e7b8'); });
  if (near > 0.93) { X.save(); X.globalAlpha = (near - 0.93) / 0.07; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.4; line(640 + Math.cos(a) * 30, 380 + Math.sin(a) * 30, 640 + Math.cos(a) * 60, 380 + Math.sin(a) * 60, 4, '#fff'); } X.restore(); }
  tag(450, 590, 'IPO PRICE', (c.tc - 0.2) / 0.35, 26); tag(830, 590, 'FIRST TRADE', (c.tc - 0.35) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 360] });

def('cold_3:rewind', c => {              // the city smears sideways; calendar pages fly back, 2026 -> 2020
  X.fillStyle = '#0c0f18'; X.fillRect(-300, -300, 1880, 1320);
  X.save(); X.globalAlpha = 0.6; for (let i = 0; i < 26; i++) { const y = (i * 29 + c.t * 900) % 760 - 20; X.fillStyle = i % 2 ? 'rgba(255,255,255,.10)' : 'rgba(120,140,200,.18)'; X.fillRect(-100, y, 1480, 7); } X.restore();
  const yr = Math.round(lerp(2026, 2020, ease(clamp(c.u * 1.2))));
  for (let k = 0; k < 5; k++) { const p = (c.t * 2.6 + k / 5) % 1; op_page(640 - p * 300, 340 - p * 100 + (k % 2) * 70, -p * 3, 1.0 - p * 0.3, 'YEAR', String(Math.min(2026, yr + 1 + k % 2)), 1 - p); }
  rr(490, 190, 300, 290, 14); fs('#fbf7ee', 5); rr(490, 190, 300, 74, 14); fs('#c0392b', 5); txt(640, 228, 'YEAR', 32, '#fff'); txt(640, 372, String(yr), 116, INK);
}, { push: [1.0, 1.0], whipIn: 1 });

def('cold_3:lab_night', c => {           // the 2020 research lab at night: screens scroll, dust drifts in the lamp light
  BG.lab(c.t);
  for (const [x, y] of [LAB.desk1, LAB.desk2]) { X.save(); X.beginPath(); X.rect(x - 32, y - 24, 64, 38); X.clip(); for (let i = 0; i < 6; i++) { const yy = y - 22 + ((i * 8 - c.t * 14) % 48 + 48) % 48; line(x - 26, yy, x - 26 + 20 + rnd(i + x) * 30, yy, 2.5, 'rgba(20,60,110,.7)'); } X.restore(); }
  for (let i = 0; i < 18; i++) { const x = LAB.lamp[0] - 110 + rnd(i) * 200, y = LAB.lamp[1] - 160 + ((rnd(i + 7) * 200 + c.t * 12) % 200); circ(x + Math.sin(c.t + i) * 6, y, 2); X.fillStyle = 'rgba(255,230,170,.7)'; X.fill(); }
  tag(640, 520, 'SAN FRANCISCO, 2020', c.since('San') / 0.35, 32);
}, { push: [1.0, 1.06], focus: [640, 360] });

// ================= title (the board on springs; the engine writes the title words on it) =================
def('title:lab_title', c => {            // the title board drops over the lab on two springs and bounces to rest
  BG.lab(c.t); const k = clamp(c.tc / 0.4), y = 360 - 590 * (1 - easeOutBack(k));
  op_titleBoard(640, y, 1, op_boardWords(c.t));
}, { push: [1.0, 1.0] });

def('title:title_tag', c => {            // close: a blank price tag drops from under the title board and swings, landing on "price tag"
  op_bg(() => BG.lab(c.t), 640, 420, 1.5, 4, 0.1);
  op_titleBoard(640, 360, 1, op_boardWords(c.t));
  const tD = c.w('price') - c.start - 0.3, d = clamp((c.tc - tD) / 0.3), sw = d > 0 ? 0.32 * Math.sin((c.tc - tD) * 6) * Math.exp(-(c.tc - tD) * 1.4) : 0;
  if (d > 0) op_hang(640, 460, sw, () => { const L = 26 * easeOutBack(d); line(0, 0, 0, L, 3, '#6b5a3a'); priceTag(0, L + 54, 1.0, '$ ???', 0, '#f6e7b8'); });
}, { push: [1.0, 1.0] });

const op_BOARD_TOP = [640, 205, 0.62];
function op_titleTop(c) { op_titleBoard(op_BOARD_TOP[0], op_BOARD_TOP[1], op_BOARD_TOP[2], 1, -40);
  op_hang(640, 205 + 62, 0.06 * Math.sin(c.t * 2.3), () => { line(0, 0, 0, 22, 3, '#6b5a3a'); priceTag(0, 22 + 54 * 0.6, 0.6, '$ ???', 0, '#f6e7b8'); }); }
function op_miniCard(x, y, word, icon) { X.save(); X.translate(x, y); rr(-130, -80, 260, 160, 12); fs('#fbf7ee', 4);
  if (icon === 'fraud') { circ(0, -24, 30); fs(FTX_OR, 3); line(-6, -50, 6, -30, 3); line(6, -30, -4, -12, 3); line(-4, -12, 8, 4, 3); }
  if (icon === 'pentagon') { const p = []; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push([Math.cos(a) * 32, -22 + Math.sin(a) * 32]); } poly(p); fs('#aeb4bc', 3); }
  if (icon === 'lawsuit') { rr(-34, -52, 68, 52, 4); fs('#d9b77a', 3); line(-22, -36, 22, -36, 2.5, '#9b7a40'); line(-22, -24, 14, -24, 2.5, '#9b7a40'); }
  txt(0, 46, word, 40, INK); X.restore(); }

def('title:title_strip', c => {          // medium: a strip of little cards slides past under the title: FRAUD, PENTAGON, LAWSUIT
  op_bg(() => BG.lab(c.t), 640, 420, 1.2, 4, 0.25);
  op_titleTop(c);
  rr(-40, 552, 1360, 12, 4); fs('#3a3f4a', 3);
  const t0 = c.w('fraud') + 0.12, sp = 300;
  [['FRAUD', 'fraud'], ['PENTAGON', 'pentagon'], ['LAWSUIT', 'lawsuit']].forEach(([w, ic], i) => { const x = 640 + i * 400 - sp * (c.t - t0), k = Math.min(clamp((1160 - x) / 60), clamp((x - 120) / 60)); if (k > 0) { X.save(); X.globalAlpha = k; X.translate(x, 462); const sc = 0.5 + 0.5 * easeOutBack(k); X.scale(sc, sc); op_miniCard(0, 0, w, ic); X.restore(); } });
}, { push: [1.0, 1.0] });

def('title:title_suits', c => {          // close: a pile of lawsuits thumps down on the desk under the title on "lawsuits"
  op_bg(() => BG.lab(c.t), 640, 500, 1.6, 5, 0.25);
  op_titleTop(c);
  rr(-60, 590, 1400, 30, 4); fs('#6b4a33', 4);
  const tL = c.w('lawsuits') - c.start, k = clamp((c.tc - (tL - 0.22)) / 0.22), drop = (1 - k * k) * 520;
  if (k > 0) { for (let i = 0; i < 7; i++) { const y = 590 - 12 - i * 22 - drop, x = 640 + (rnd(i + 2) - 0.5) * 30; X.save(); X.translate(x, y); X.rotate((rnd(i + 5) - 0.5) * 0.06); rr(-170, -11, 340, 22, 3); fs(i % 2 ? '#d9b77a' : '#cfa865', 3); rr(-150, -18, 70, 8, 3); fs('#d9b77a', 2); X.restore(); }
    X.save(); X.translate(640, 590 - 7 * 22 - 30 - drop); X.rotate(-0.04); rr(-120, -26, 240, 52, 6); fs('#fbf7ee', 3); txt(0, 2, 'LAWSUIT', 34, '#7a2a1f'); X.restore(); }
  if (k >= 1) { const pu = clamp((c.tc - tL) / 0.5); X.save(); X.globalAlpha = 1 - pu; for (let i = 0; i < 8; i++) { const sd = i < 4 ? -1 : 1, a = (i % 4) * 0.35 + 0.1, r0 = 185 + pu * 40; line(640 + sd * r0, 584 - a * 60, 640 + sd * (r0 + 34), 584 - a * 60 - 10, 4, INK); } X.restore(); }
}, { push: [1.0, 1.0], cam: c => { const tL = c.w('lawsuits') - c.start, d = c.tc - tL; return d > 0 && d < 0.25 ? { y: Math.sin(d * 80) * 6 * (1 - d / 0.25) } : {}; } });

def('title:title_bell', c => {           // medium: an opening bell swings and rings; confetti falls over the title board
  op_bg(() => BG.lab(c.t), 640, 420, 1.2, 4, 0.25);
  const tB = c.w('biggest') - c.start, ring = c.tc - tB, sw = ring > 0 ? 0.42 * Math.sin(ring * 9) * Math.exp(-ring * 0.5) : 0;
  line(1050, 600, 1050, 360, 10, '#6b5a3a'); line(1050, 372, 640, 372, 10, '#6b5a3a'); rr(1010, 596, 80, 20, 5); fs('#5a4a3a', 3);
  op_hang(640, 378, sw, () => { circ(0, 8, 12); fs('#c9a24a', 3); X.beginPath(); X.moveTo(-30, 16); X.bezierCurveTo(-40, 80, -70, 110, -96, 140); X.lineTo(96, 140); X.bezierCurveTo(70, 110, 40, 80, 30, 16); X.closePath(); fs('#d4a637', 4);
    rr(-108, 134, 216, 20, 8); fs('#c9952a', 3.5); X.save(); X.globalAlpha = 0.4; X.beginPath(); X.moveTo(-14, 30); X.bezierCurveTo(-20, 80, -40, 110, -56, 130); X.lineWidth = 8; X.strokeStyle = '#fff3c0'; X.stroke(); X.restore();
    circ(Math.sin(c.t * 14) * 30 * Math.min(1, Math.abs(sw) * 3), 162, 16); fs('#8a6a2a', 3); });
  if (ring > 0 && ring < 1.2) for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const r = 150 + i * 26 + (ring * 120) % 26; X.save(); X.globalAlpha = 1 - ring / 1.2; X.beginPath(); X.arc(640, 470, r, k > 0 ? -0.5 : Math.PI - 0.5 + 1, k > 0 ? 0.5 : Math.PI + 0.5); X.lineWidth = 4; X.strokeStyle = '#ffe9a0'; X.stroke(); X.restore(); }
  op_titleTop(c);
  const cf = c.since('stock'); if (cf > -0.2) for (let i = 0; i < 70; i++) { const st = rnd(i) * 0.5, tt = cf + 0.2 - st; if (tt <= 0) continue; const x = rnd(i + 11) * 1280 + Math.sin(tt * 3 + i) * 24, y = -20 + tt * (180 + rnd(i + 3) * 160);
    if (y > 640) continue; X.save(); X.translate(x, y); X.rotate(tt * 6 + i); X.fillStyle = ['#ffd84a', '#ff6b6b', '#7bed9f', '#70a1ff', '#ffffff'][i % 5]; X.fillRect(-7, -4, 14, 8); X.restore(); }
}, { push: [1.0, 1.0] });

// ================= end_pattern (the dark 2020 lab: the whole history as a string of price tags) =================
const op_ALLSTAMPS = { FRAUD: 1, LAWSUIT: 1, BLACKLISTED: 1, BLOCKED: 1 };
def('end_pattern:tag_string', c => {     // wide: a long string of price tags runs across the dark lab, left to right
  BG.lab(c.t); X.fillStyle = 'rgba(6,8,14,.25)'; X.fillRect(-300, -300, 1880, 1320);
  op_hist(c.t, { reveal: clamp(c.tc / 1.3) });
}, { push: [1.0, 1.04], focus: [640, 330] });

def('end_pattern:tag_q', c => {          // close: the first tag, $ ???
  op_bg(() => { BG.lab(c.t); op_hist(c.t, { hide: [3, 4, 5, 6, 7, 8, 9, 10, 11] }); }, op_hx(0) + 60, 440, 2.2, 6, 0.3);
  op_hang(640, 60, 0.1 * Math.sin(c.t * 2.2), () => { line(0, 0, 0, 150, 4, '#6b5a3a'); op_ptag(0, 150 + 54 * 2.6, 2.6, '$ ???'); });
}, { push: [1.0, 1.06], focus: [640, 360] });

def('end_pattern:tag_q2', c => {         // medium: the string runs off into the dark; the first two tags hang without a number
  BG.lab(c.t); X.fillStyle = 'rgba(4,6,12,.55)'; X.fillRect(-300, -300, 1880, 1320);
  const vp = [1180, 250], pan = c.tc * 18;
  const pts = []; for (let i = 0; i < 12; i++) { const d = Math.pow(0.74, i), x = lerp(vp[0], 230 - pan, d), y = lerp(vp[1], 230, d); pts.push([x, y, d]); }
  X.beginPath(); X.moveTo(-60 - pan, 236); pts.forEach(([x, y]) => X.lineTo(x, y)); X.lineWidth = 4; X.strokeStyle = '#8a7a5a'; X.stroke();
  for (let i = 11; i >= 0; i--) { const [x, y, d] = pts[i], s = 1.3 * d, sw = 0.05 * Math.sin(c.t * 2 + i); X.save(); X.globalAlpha = clamp(d * 1.6); op_hang(x, y, sw, () => { line(0, 0, 0, 80 * s, 3, '#6b5a3a'); op_ptag(0, 80 * s + 54 * s, s, op_HL[i]); }); X.restore(); }
  const g = X.createLinearGradient(700, 0, 1280, 0); g.addColorStop(0, 'rgba(4,6,12,0)'); g.addColorStop(1, 'rgba(4,6,12,.85)'); X.fillStyle = g; X.fillRect(700, -300, 900, 1320);
  tag(400, 560, 'NO NUMBER', c.since('number') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [400, 330] });

function op_stampTimes(c) { return { FRAUD: (c.tc - 0.1) / 0.3, LAWSUIT: (c.tc - 0.35) / 0.3, BLACKLISTED: (c.tc - 0.6) / 0.3, BLOCKED: (c.tc - 0.85) / 0.3 }; }
def('end_pattern:stamps', c => {         // medium: stamps thump down between the tags; a value line climbs straight through them, FRAUD flashes on "fraud"
  op_view(660, 378, 1.25, () => { BG.lab(c.t); X.fillStyle = 'rgba(6,8,14,.25)'; X.fillRect(-300, -300, 1880, 1320);
    op_hist(c.t, { stamps: op_stampTimes(c), hide: [0, 1, 11] });
    const p = ease(clamp((c.tc - 0.9) / 1.35)), n = 2 + 7 * p, i = Math.min(10, Math.floor(n)), f = n - i, bx = lerp(op_hx(i), op_hx(i + 1), f), by = lerp(op_hy(i), op_hy(i + 1), f);
    if (c.tc > 0.9) { glow(bx, by, 70, 'rgba(255,216,74,A)', 0.7); circ(bx, by, 9); fs(GOLD, 2.5); }
    const fl = c.since('fraud'); if (fl > 0 && fl < 0.6) glow(op_hx(2.5), op_slotY(2.5), 120, 'rgba(255,90,60,A)', 0.5 * (1 - fl / 0.6)); });
}, { push: [1.0, 1.03], focus: [640, 360] });

def('end_pattern:stamp_black', c => {    // close: BLACKLISTED between two tags; then BLOCKED slams over it on "Pentagon"
  op_bg(() => BG.lab(c.t), 900, 380, 2.4, 6, 0.35);
  const bx = op_hx(7.5), by = op_slotY(7.5);
  op_view(bx + 20, by + 10, 2.5, () => { op_hist(c.t, { stamps: { FRAUD: 1, LAWSUIT: 1, BLACKLISTED: 1, BLOCKED: c.since('Pentagon') / 0.3 }, hide: [4, 5, 9, 10, 11] }); });
}, { push: [1.0, 1.03], focus: [640, 360], cam: c => { const d = c.since('Pentagon'); return d > 0.03 && d < 0.25 ? { x: Math.sin(d * 90) * 5 * (1 - d / 0.25) } : {}; } });

def('end_pattern:lawsuit_pile', c => {   // medium: a pile of lawsuit folders stacks up on the floor under the tags
  op_view(560, 420, 1.3, () => { BG.lab(c.t); X.fillStyle = 'rgba(6,8,14,.25)'; X.fillRect(-300, -300, 1880, 1320); op_hist(c.t, { stamps: op_ALLSTAMPS, hide: [0, 9, 10, 11] });
    const px = op_hx(4.5); shadowAt(px, 600, 200, 0.4);
    for (let i = 0; i < 5; i++) { const tl = 0.05 + i * 0.22, k = clamp((c.tc - tl) / 0.18); if (k <= 0) continue; const y = 600 - 10 - i * 19 - (1 - k * k) * 420, x = px + (rnd(i + 21) - 0.5) * 34;
      X.save(); X.translate(x, y); X.rotate((rnd(i + 8) - 0.5) * 0.08); rr(-90, -9, 180, 19, 3); fs(i % 2 ? '#d9b77a' : '#cfa865', 2.5); rr(-76, -15, 40, 7, 3); fs('#d9b77a', 2); X.restore(); } });
}, { push: [1.0, 1.04], focus: [640, 400] });

def('end_pattern:pencil_tags', c => {    // close: the tags are written in pencil; a pencil rubs out the last figure and writes it again
  op_bg(() => BG.lab(c.t), 1000, 300, 2.2, 6, 0.4);
  const tags = [['$965B', 260, 0.07], ['$2T', 640, -0.05], ['$1.8T', 1000, 0.05]];
  line(-40, 150, 1320, 120, 5, '#8a7a5a');
  const er = clamp((c.tc - 0.3) / 0.5), wr = clamp((c.since('guess') + 0.05) / 0.7);
  tags.forEach(([lab, x, r], i) => op_hang(x, 150 - i * 15 + 7, r * Math.sin(c.t * 1.6 + i), () => { line(0, 0, 0, 70, 3, '#6b5a3a');
    if (i < 2) op_ptag(0, 70 + 54 * 1.9, 1.9, lab); else { priceTag(0, 70 + 54 * 1.9, 1.9, '', 0, '#f6e7b8'); X.save(); X.translate(0, 70 + 54 * 1.9); X.scale(1.9, 1.9);
      const shown = er < 1 ? lab.slice(0, Math.ceil(lab.length * (1 - er))) : lab.slice(0, Math.round(lab.length * wr)); txt(0, 18, shown, 38, '#4a4e57', 'center', 'Hand');
      if (er > 0) { X.globalAlpha = 0.25; ell(10, 20, 50, 16); X.fillStyle = '#9aa3ad'; X.fill(); } X.restore(); } }));
  const pxp = er < 1 ? 1000 + Math.sin(c.tc * 30) * 40 : 1000 - 60 + 120 * wr, pyp = 290 + (er < 1 ? 0 : Math.sin(c.tc * 40) * 6), PL = 224 * 1.2;
  if (er > 0 && er < 1) op_pencil(pxp - PL * Math.cos(-0.9), pyp - PL * Math.sin(-0.9), -0.9, 1.2); else if (er >= 1) op_pencil(pxp, pyp + 10, Math.PI - 0.9, 1.2);
  tag(640, 560, 'A GUESS', c.since('guess') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 360] });

def('end_pattern:ticker_tag', c => {     // close: the last tag is a tiny ticker board, its price flipping every few beats
  op_bg(() => BG.lab(c.t), 1000, 260, 2.0, 6, 0.45);
  op_hang(640, -10, 0.05 * Math.sin(c.t * 2), () => { line(0, 0, 0, 150, 4, '#6b5a3a');
    X.save(); X.translate(0, 150 + 54 * 2.6); X.scale(2.6, 2.6); poly([[-85, -54], [85, -54], [115, -24], [115, 54], [-115, 54], [-115, -24]]); fs('#2b2f3a', 3.5); circ(0, -36, 8); fs('#fff', 2.5); X.restore();
    const vals = ['83.10', '82.65', '83.42', '82.91', '83.20', '82.78'], i = Math.floor(c.tc / 0.42), u = clamp((c.tc - i * 0.42) / 0.14);
    flipText(0, 150 + 54 * 2.6 + 34, vals[i % vals.length], u, 64, i % 2 ? '#ff7b7b' : '#7bed9f', '#0c0f14'); txt(0, 150 + 54 * 2.6 - 48, 'ANT', 26, '#9aa3ad'); });
}, { push: [1.0, 1.05], focus: [640, 360] });

// ================= end_ftx (the dark crypto exchange) =================
def('end_ftx:orange_tag', c => {         // close: a small orange tag: FTX's $500M stake; it flips to $1.3B as the narrator turns to the sale
  op_bg(() => BG.crypto(c.t, { dark: 1 }), 640, 300, 1.4, 6, 0.2);
  const tF = c.w('FTX', c.start + 1) - c.start, k = clamp((c.tc - tF) / 0.25), sq = k > 0 && k < 1 ? Math.abs(Math.cos(k * Math.PI)) : 1;
  op_hang(640, -20, 0.07 * Math.sin(c.t * 2), () => { line(0, 0, 0, 230, 3, '#6b5a3a'); X.save(); X.translate(0, 230 + 54 * 1.5); X.scale(sq, 1); priceTag(0, 0, 1.5, k < 0.5 ? '$500M' : '$1.3B', 0, FTX_OR); X.restore(); });
  tag(640, 540, "FTX'S STAKE", (c.tc - 0.3) / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 330] });

def('end_ftx:estate_cart', c => {        // medium: the estate's cash cart from 2024 rolls slowly out of frame, pushed by one of the estate staff
  BG.crypto(c.t, { dark: 1 });
  const cx = 760 - 200 * c.tc, s = 1.05;
  cashCart(cx, 590, s); shadowAt(cx, 600, 300, 0.3);
  const fx = cx + 250; P('estate1', { x: fx, y: 600, s: 0.85, f: -1, walk: true, t: c.t, mouth: 'flat', L: [cx + 172, 445], R: [cx + 180, 440], lean: 0.12 }); shadowAt(fx, 600, 80);
  tag(fx + 10, 300, 'FTX ESTATE', c.since('estate') / 0.35, 26);
  tag(clamp(cx, 160, 1100), 330, '~$1.3 BILLION', c.since('one') / 0.35, 34);
}, { push: [1.0, 1.03], focus: [640, 400] });

def('end_ftx:value_now', c => {          // close: the November board again, flipping onto 82.78 (the tower at dusk)
  op_view(640, 182, 2.6, () => { op_tower(c.t, 'dusk', '82.78', clamp(c.tc / 0.7), '#ff7b7b'); op_screenText('', 1); });
  tag(640, 575, 'NOVEMBER LOW', c.since('November') / 0.35, 36);
}, { push: [1.0, 1.04], focus: [640, 330] });

def('end_ftx:two_tags_end', c => {       // wide: the small orange tag beside a giant tag, $1.5 TRILLION; the end-of-2023 tag joins for the comparison
  BG.crypto(c.t, { dark: 1 }); X.fillStyle = 'rgba(6,8,14,.2)'; X.fillRect(-300, -300, 1880, 1320);
  op_hang(250, -20, 0.06 * Math.sin(c.t * 2.1), () => { line(0, 0, 0, 300, 3, '#6b5a3a'); priceTag(0, 300 + 54 * 0.75, 0.75, '$1.3B', 0, FTX_OR); });
  const d = clamp(c.tc / 0.55), sw = 0.12 * Math.sin(c.tc * 3) * Math.exp(-c.tc * 0.8);
  op_hang(790, -20, sw, () => { const L = 140 * easeOutBack(d); line(0, 0, 0, L, 4, '#6b5a3a'); priceTag(0, L + 54 * 2.0, 2.0, '$1.5 TRILLION', 0, '#f6e7b8'); });
  const e = clamp((c.since('value') + 0.1) / 0.3); if (e > 0) op_hang(430, -20, 0.06 * Math.sin(c.t * 2.5 + 1), () => { const L = 300 * easeOutBack(e); line(0, 0, 0, L, 3, '#6b5a3a'); priceTag(0, L + 54 * 0.75, 0.75, '$18B', 0, '#f6e7b8'); });
  tag(470, 470, 'END OF 2023', c.since('2023') / 0.35, 26);
  tag(790, 520, 'OVER 80 TIMES', c.since('eighty') / 0.35, 40);
  tag(230, 470, 'FTX ESTATE SALE', (c.tc - 0.3) / 0.35, 22);
}, { push: [1.0, 1.04], focus: [640, 330] });

// ================= end_ticker (the empty lab: the brake, and the ticker) =================
def('end_ticker:brake_lever', c => {     // medium: the old brake lever, pulled back, gathering dust in the empty lab; it shudders on "held"
  BG.lab(c.t); X.fillStyle = 'rgba(6,8,14,.2)'; X.fillRect(-300, -300, 1880, 1320);
  const h = c.since('held'), sh = h > 0 && h < 0.4 ? Math.sin(h * 60) * 0.03 * (1 - h / 0.4) : 0;
  shadowAt(640, 602, 300, 0.4); rr(500, 520, 280, 82, 6); fs('#5a4a3a', 3.5); line(500, 548, 780, 548, 2, '#4a3a2e'); line(500, 574, 780, 574, 2, '#4a3a2e'); brakeLever(640, 500, 1.5, 1 + sh, 1);
  X.save(); X.globalAlpha = 0.55; X.beginPath(); X.moveTo(640 + 150, 500 - 268); X.quadraticCurveTo(640 + 120, 478, 640 + 96, 486); X.moveTo(640 + 150, 500 - 268); X.quadraticCurveTo(640 + 170, 388, 640 + 104, 478); X.lineWidth = 1.5; X.strokeStyle = '#ddd'; X.stroke(); X.restore();
  for (let i = 0; i < 24; i++) { const x = 480 + rnd(i) * 320, y = 220 + ((rnd(i + 3) * 380 + c.t * 10) % 380); circ(x + Math.sin(c.t * 0.8 + i) * 8, y, 2); X.fillStyle = 'rgba(255,230,170,.6)'; X.fill(); }
  if (h > 0 && h < 1.2) { X.save(); X.globalAlpha = 1 - h / 1.2; for (let i = 0; i < 10; i++) { circ(640 + (rnd(i + 40) - 0.5) * 160, 478 - 30 * h - rnd(i + 2) * 20, 6 + h * 8); X.fillStyle = 'rgba(200,200,200,.5)'; X.fill(); } X.restore(); }
  tag(330, 210, '2022', c.since('2022') / 0.35, 36);
}, { push: [1.0, 1.1], focus: [640, 470] });

def('end_ticker:ticker_ant', c => {      // close: a small ticker board on a stand beside the lever flips to A N T, landing on "ticker"
  op_bg(() => BG.lab(c.t), 700, 480, 1.8, 6, 0.3);
  rr(-200, 610, 1680, 200, 0); fs('#2a2420', 0);
  rr(90, 534, 320, 80, 6); fs('#5a4a3a', 3.5); brakeLever(250, 500, 1.6, 1, 1);
  line(830, 610, 830, 470, 10, '#3a3f4a'); rr(770, 600, 120, 16, 4); fs('#3a3f4a', 3);
  rr(620, 300, 420, 180, 12); fs('#2b2f3a', 4); X.fillStyle = '#0c0f14'; X.fillRect(636, 316, 388, 148);
  const tT = c.w('ticker') - c.start; flipText(830, 400, 'A N T', clamp((c.tc - (tT - 0.9)) / 0.9), 70, GOLD, '#151922'); txt(830, 335, 'TICKER', 22, '#9aa3ad');
  if (c.tc > tT) glow(830, 390, 260, 'rgba(255,216,74,A)', 0.25 * (1 - clamp((c.tc - tT) / 0.8)));
  tag(830, 230, '2026', c.since('Four') / 0.35, 36);
}, { push: [1.0, 1.05], focus: [700, 400] });

// ================= end_question (the tower at dusk, the $83 sticker) =================
def('end_question:sticker_push', c => {  // a slow push on the $83 sticker on the glass at dusk; its corner flutters, car lights slide over the glass
  const gx = TOWER.glass[0], gy = TOWER.glass[1], z = lerp(1.6, 2.5, ease(c.u)), peel = 0.32 + 0.07 * Math.sin(twos(c.t) * 9);
  op_view(gx, gy - 10, z, () => { BG.tower(c.t, { mood: 'dusk' }); sticker83(gx, gy, 0.8, peel);
    X.save(); X.beginPath(); X.rect(400, 440, 504, 160); X.clip(); const lx = 300 + ((c.t * 220) % 800); glow(lx, 520, 90, 'rgba(255,200,140,A)', 0.35); X.restore(); });
}, { push: [1.0, 1.0] });

def('end_question:value_end', c => {     // wide: the tower at dusk, the $83 sticker small on the glass; people pass; the camera eases back
  op_tower(c.t, 'dusk', '82.78', 1, '#ff7b7b', true, 0.35 + 0.06 * Math.sin(twos(c.t) * 9));
  }, { push: [1.08, 1.0], focus: [640, 420] });

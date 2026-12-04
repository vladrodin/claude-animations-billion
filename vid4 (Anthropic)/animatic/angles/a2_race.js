// a2_race (prefix rc_): shots a2_trust, a2_music, a2_18b, a3_card, a3_estate, a3_claude3.
// Places: BG.boardroom (the trust), BG.studio (the lyrics suit), BG.trading (Wall Street, {serious}), BG.office (act card, leaderboard),
// BG.crypto({dark:1}) (the FTX estate). Props from the kit: padlock, chatWin (blur), tv, paperFront, pieChart (FTX_OR), boxCarry, cashCart, balance.

const rcS = (c, word) => c.since(word, c.start);           // seconds since WORD, searching from this cut's start (avoids earlier matches)
const rcPop = (c, word, d = 0.35) => rcS(c, word) / d;     // tag pop-in u for a word

// ---------- boardroom pieces ----------
// the plate's table top + front (redrawn over seated people so they sit BEHIND it)
function rc_boardTable() { X.save(); poly([[173, 395], [1146, 395], [1246, 438], [1246, 760], [36, 760], [36, 438]]); X.clip(); BG.boardroom(0); X.restore(); }
// two extra chairs at the table ends (the plate has five behind the table) -> seven chairs
function rc_endChair(x, f) { const bx = x - f * 46; line(x, 478, x, 584, 7, '#26282d'); line(x - 42, 592, x + 42, 592, 7, '#26282d'); for (const k of [-38, 0, 38]) { circ(x + k, 598, 7); fs('#1d1e22', 2); }
  rr(x - 52, 460, 104, 24, 8); fs('#2f3136', 3); rr(bx - 13, 346, 26, 126, 10); fs('#2f3136', 3); line(bx, 470, x - f * 20, 470, 6, '#26282d'); }
const RC_CH = [[95, 352], [208, 352], [371, 352], [634, 278], [909, 352], [1075, 352], [1185, 352]];   // where each chair's key tag hangs
// a small brass key on a ribbon, hung on a chair back. u 0..1 pops it on
function rc_keyTag(x, y, u, t, s = 1) { if (u <= 0) return; const k = easeOutBack(clamp(u)), sw = Math.sin(t * 4 + x) * 0.22 * Math.max(0, 1 - clamp(u) * 0.6);
  X.save(); X.translate(x, y); X.rotate(sw); X.scale(k * s, k * s); line(0, -4, 0, 20, 3, '#b03a2e'); circ(0, 30, 11); fs(GOLD, 3); circ(0, 30, 4); fs('#7a5a00', 0);
  rr(-4, 40, 8, 30, 2); fs(GOLD, 2.5); rr(4, 56, 9, 5, 1); fs(GOLD, 2); rr(4, 64, 6, 5, 1); fs(GOLD, 2); X.restore();
  if (u < 0.6) glow(x, y + 40, 50, 'rgba(255,230,120,A)', 0.5 * (1 - u / 0.6)); }
// the glass key cabinet with five keys (on the right-hand shelf wall)
function rc_keyCab(x, y, t, glint = 0, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.translate(-x, -y); rr(x - 46, y - 56, 92, 112, 6); fs('#6b4a2e', 3); rr(x - 38, y - 48, 76, 96, 3); fs('rgba(200,230,255,.35)', 2);
  for (let i = 0; i < 5; i++) { const kx = x - 28 + i * 14; line(kx, y - 36, kx, y - 26, 2, '#7a5a00'); circ(kx, y - 20, 5); fs(GOLD, 1.5); rr(kx - 2, y - 15, 4, 16, 1); fs(GOLD, 1.2); }
  const g = (t * 0.6) % 1; X.save(); X.beginPath(); X.rect(x - 38, y - 48, 76, 96); X.clip(); X.globalAlpha = 0.5; line(x - 60 + g * 140, y - 60, x - 20 + g * 140, y + 60, 10, '#ffffff'); X.restore();
  if (glint > 0) glow(x, y, 90, 'rgba(255,230,140,A)', 0.4 * glint); X.restore(); }
// one trustee (unnamed); looks kept to this file
const RC_TR = [{ hair: 'side', hairCol: '#cfcfcf', col: '#4a4f5a', col2: '#ffffff', glasses: 1 }, { hair: 'bob', hairCol: '#3a2a20', col: '#7a5a6a', col2: '#f3e6ec' },
  { hair: 'default', hairCol: '#222222', col: '#2f4a3a', col2: '#e8efe9' }, { hair: 'bob', hairCol: '#bdbdbd', col: '#5a4a3a', col2: '#efe8de', glasses: 1 },
  { hair: 'curly', hairCol: '#4a3826', col: '#3b4a6b', col2: '#ffffff' }];
function rc_fig(look, o) { fig({ seed: o.x, ...look, ...o, t: twos(o.t || 0) }); }
// an open hand, palm up, seen from above; open 0..1 uncurls the fingers. Sleeve comes from the top
function rc_hand(x, y, s, open, col) { X.save(); X.translate(x, y); X.scale(s, s); const o = ease(open); rr(-36, -240, 72, 190, 18); fs(col, 3); rr(-38, -66, 76, 20, 6); fs('#ffffff', 2.5);
  for (let i = 0; i < 4; i++) { const a = (i - 1.5) * lerp(0.05, 0.26, o), L = lerp(22, 62, o); X.save(); X.translate(-24 + i * 16, 26); X.rotate(-a); rr(-8, 0, 16, L, 8); fs(FIG.HEAD, 2.5); X.restore(); }
  X.save(); X.translate(-40, 0); X.rotate(lerp(-0.2, 0.9, o)); rr(-8, -4, 16, 44, 8); fs(FIG.HEAD, 2.5); X.restore();
  ell(0, 0, 44, 46); fs(FIG.HEAD, 3); X.beginPath(); X.arc(4, 4, 24, 0.3, 2.2); X.lineWidth = 2.5; X.strokeStyle = 'rgba(0,0,0,.3)'; X.stroke(); X.restore(); }

// --- a2_trust ---
def('a2_trust:boardroom', c => {          // wide: seven empty chairs; the five keys in their glass cabinet glint; slow push
  BG.boardroom(c.t); rc_endChair(95, 1); rc_endChair(1185, -1); rc_keyCab(1208, 212, c.t, 0.5 + 0.5 * Math.sin(c.t * 4), 0.8);
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a2_trust:lock', c => {               // the boardroom door from the inside: a hand clicks the padlock shut on "lock"; the trust's name
  plBg('boardroom', 2.6, 1230, 330, 0, 0, 640, 360); X.fillStyle = 'rgba(80,40,10,.25)'; X.fillRect(0, 0, 1280, 720);
  officeDoor(560, 720, 1.95); rr(820, 0, 40, 720, 0); fs('#8a5a32', 3);                                 // the door and its frame
  rr(740, 330, 110, 34, 4); fs('#8f949b', 3); rr(838, 320, 30, 70, 4); fs('#8f949b', 3); circ(853, 334, 6); fs('#555', 2);   // the hasp
  const sh = ease(clamp((rcS(c, 'lock') + 0.05) / 0.22)); padlock(853, 420, 1.25, sh);
  const hand = clamp(1 - Math.max(0, rcS(c, 'lock') - 0.35) / 0.5); if (hand > 0) { const hx = 900 + (1 - hand) * 400, hy = 470 + (1 - sh) * 22;
    rr(hx + 20, hy - 26, 500, 52, 20); fs('#3b4a6b', 3); ell(hx, hy, 40, 32); fs(FIG.HEAD, 3); }
  if (sh > 0.95 && rcS(c, 'lock') < 0.6) { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; line(853 + Math.cos(a) * 80, 400 + Math.sin(a) * 80, 853 + Math.cos(a) * 104, 400 + Math.sin(a) * 104, 5, GOLD); } }
  tag(560, 140, 'LONG-TERM BENEFIT TRUST', rcPop(c, 'long'), 36);
}, { push: [1.0, 1.04], focus: [700, 400] });
def('a2_trust:trustees', c => {           // five trustees seated in a row, hands folded on a bare table; a small nod in turn
  BG.boardroom(c.t); const X5 = [208, 371, 634, 909, 1075];
  const list = X5.map((x, i) => ({ x, y: 490, s: 0.95, f: 0, rise: 0, t: c.t, eyes: 'dot', mouth: 'flat', elbow: 0.45, L: [x - 14, 424], R: [x + 14, 424], drop: Math.abs(Math.sin(clamp((c.tc - i * 0.12) / 0.3) * Math.PI)) * 5 }));
  list.forEach((o, i) => rc_fig(RC_TR[i], o)); rc_boardTable(); list.forEach((o, i) => rc_fig(RC_TR[i], { ...o, only: 'arms' }));
  tag(640, 160, '5 TRUSTEES', c.tc / 0.3, 34);
}, { push: [1.22, 1.27], focus: [640, 360] });
def('a2_trust:empty_hands', c => {        // close: five open, empty hands on the table, opening on "no"
  plBg('boardroom', 1.6, 640, 300, 6, 0.1, 640, 200); rr(-100, 300, 1480, 520, 0); fs('#5e3320', 0); X.fillStyle = 'rgba(255,255,255,.08)'; X.fillRect(-100, 300, 1480, 14); line(-100, 300, 1380, 300, 4);
  for (let i = 0; i < 5; i++) { const x = 170 + i * 235, op = clamp((rcS(c, 'no') + 0.15 - i * 0.07) / 0.35); ell(x, 540, 70, 14); X.fillStyle = 'rgba(0,0,0,.22)'; X.fill(); rc_hand(x, 450, 1.2, op, RC_TR[i].col); }
  tag(640, 190, 'NO FINANCIAL STAKE', rcPop(c, 'financial'), 40);
}, { push: [1.0, 1.04], focus: [640, 420] });
function rc_tags(c, list) { list.forEach(([i, u]) => rc_keyTag(RC_CH[i][0], RC_CH[i][1], u, c.t, 1.6)); }
def('a2_trust:chairs_tag', c => {         // one chair gets a key tag on "part", a second on "board"
  BG.boardroom(c.t); rc_endChair(95, 1); rc_endChair(1185, -1);
  rc_tags(c, [[2, rcS(c, 'part') / 0.35], [4, rcS(c, 'board') / 0.35]]);
  tag(640, 150, 'CHOSEN BY THE TRUST', rcPop(c, 'part'), 30);
}, { push: [1.18, 1.22], focus: [640, 400] });
def('a2_trust:chairs_more', c => {        // wider: more keys pop on until five of the seven chairs have one; MAJORITY
  BG.boardroom(c.t); rc_endChair(95, 1); rc_endChair(1185, -1);
  rc_tags(c, [[2, 1], [4, 1], [1, (c.tc - 0.05) / 0.3], [5, (c.tc - 0.3) / 0.3], [3, (rcS(c, 'majority') - 0.05) / 0.3]]);
  tag(640, 160, 'MAJORITY · 5 OF 7', rcPop(c, 'majority'), 36);
}, { push: [1.0, 1.03], focus: [640, 380] });

// ---------- studio ----------
function rc_onAir(x, y, on) { rr(x - 90, y - 30, 180, 60, 10); fs(on ? '#c0392b' : '#4a2a2a', 3); txt(x, y + 2, 'ON AIR', 32, on ? '#fff' : '#8a6a6a'); if (on) glow(x, y, 160, 'rgba(255,70,50,A)', 0.35); }
// a thick legal complaint: a stack seen a little from above
function rc_complaint(x, y, s = 1, sq = 1) { X.save(); X.translate(x, y); X.scale(s / Math.sqrt(sq), s * sq); rr(-170, -64, 340, 64, 4); fs('#e9e4d6', 3);
  for (let i = 1; i < 8; i++) line(-166, -64 + i * 8, 166, -64 + i * 8, 1.5, '#b8b2a2');
  poly([[-170, -64], [170, -64], [140, -130], [-140, -130]]); fs('#fbf7ee', 3); txt(0, -100, 'COMPLAINT', 30, INK); line(-90, -80, 90, -80, 2, '#9aa3ad'); X.restore(); }
// --- a2_music ---
def('a2_music:studio_wide', c => {        // wide: the studio, gold records; the ON AIR light flicks on
  BG.studio(c.t); rc_onAir(640, 120, c.tc > 0.35); tag(220, 200, 'OCTOBER 2023', c.tc / 0.35, 32);
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a2_music:complaint', c => {          // insert: a fat complaint drops onto the mixing desk with a thud; LAWSUIT stamps on it
  BG.studio(c.t); const u = clamp(c.tc / 0.32), land = c.tc - 0.32, y = lerp(160, 476, u * u), sq = land > 0 && land < 0.18 ? 1 - 0.18 * Math.sin(land / 0.18 * Math.PI) : 1;
  if (land > 0) { shadowAt(640, 480, 360, 0.4); for (let i = 0; i < 6; i++) { const a = Math.PI + i * Math.PI / 5, r = 190 + clamp(land / 0.3) * 60; X.globalAlpha = 1 - clamp(land / 0.35); line(640 + Math.cos(a) * 180, 470 + Math.sin(a) * 30, 640 + Math.cos(a) * r, 470 + Math.sin(a) * 40 - 10, 4, '#ddd'); X.globalAlpha = 1; } }
  rc_complaint(640, y, 0.9, sq);
  stamp(640, 300, 'LAWSUIT', rcS(c, 'lawsuit') / 0.3, '#c0392b', 46);
}, { push: [1.65, 1.7], focus: [640, 430] });
def('a2_music:lawyers', c => {            // three lawyers walk in, fold their arms; on "sue" the middle one holds up the file
  BG.studio(c.t); const arrive = ease(clamp(c.tc / 0.8)), X3 = [410, 640, 870];
  X3.forEach((x0, i) => { const k = ['lawyer1', 'lawyer2', 'banker'][i], x = x0 + (1 - arrive) * 520, done = arrive >= 1, mid = i === 1;
    const up = ease(clamp((rcS(c, 'sue') + 0.1) / 0.35));
    if (mid && done && up > 0) P(k, { x, y: 612, s: 1.0, f: 0, t: c.t, mouth: 'flat', R: [lerp(x + 30, x + 85, up), lerp(520, 455, up)] });
    else P(k, { x, y: 612, s: 1.0, f: done ? 0 : -1, walk: !done, t: c.t, pose: done ? 'arms' : 'stand', mouth: 'flat' }); });
  X.save(); X.beginPath(); X.rect(236, 466, 808, 170); X.clip(); studioSet(c.t); X.restore();
  { const up = ease(clamp((rcS(c, 'sue') + 0.1) / 0.35)); if (arrive >= 1 && up > 0) courtFile(735, lerp(530, 462, up), 0.4, 'ANTHROPIC', -0.04); }   // held at chest height, below the faces
  tag(640, 130, 'MUSIC PUBLISHERS', c.tc / 0.35, 36); tag(640, 192, 'INCLUDING UNIVERSAL', rcPop(c, 'universal'), 26);
}, { push: [1.0, 1.03], focus: [640, 400] });
// a laptop on the desk; its screen draws a chat window
function rc_laptop(draw) { X.save(); X.translate(640, 40); X.scale(0.82, 0.82); X.translate(-640, -40); poly([[230, 640], [1050, 640], [1130, 712], [150, 712]]); fs('#9aa3ad', 3); rr(560, 660, 160, 14, 6); fs('#7d848f', 2);
  rr(270, 60, 740, 586, 18); fs('#2b2f3a', 4); X.save(); rr(292, 82, 696, 542, 6); X.fillStyle = '#e8ebf0'; X.fill(); X.clip(); draw(); X.restore(); X.restore(); }
const RC_LYR = 9;
def('a2_music:laptop', c => {             // close: a chat window titled ROAR fills with blurred lines (never real words)
  BG.studio(c.t); X.fillStyle = 'rgba(20,16,28,.55)'; X.fillRect(0, 0, 1280, 720);
  rc_laptop(() => { chatWin(310, 100, 660, 504, 'ROAR', Array(RC_LYR).fill('~'), clamp((c.tc - 0.2) / (c.dur * 0.85)), { blur: 1 }); });
  tag(1040, 300, 'THEY SAY', rcPop(c, 'they'), 34);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_music:blur_lines', c => {         // closer: the blurred lines keep scrolling; a red circle rings them on "whole"
  BG.studio(c.t); X.fillStyle = 'rgba(20,16,28,.55)'; X.fillRect(0, 0, 1280, 720);
  rr(130, 110, 1020, 510, 22); fs('#2b2f3a', 4); chatWin(160, 136, 960, 460, 'ROAR', [], 1, { blur: 1 });
  X.save(); X.beginPath(); X.rect(162, 178, 956, 416); X.clip(); const off = c.tc * 44;
  for (let i = 0; i < 16; i++) { const ly = 214 + i * 40 - off; rr(200, ly - 11, 860 * (0.55 + 0.4 * rnd(i + 3)), 22, 11); X.fillStyle = 'rgba(120,130,150,.55)'; X.fill(); } X.restore();
  const u = clamp((rcS(c, 'whole') + 0.2) / 0.5); if (u > 0) { X.save(); X.beginPath(); X.ellipse(640, 390, 410, 168, -0.03, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2.05 * u); X.lineWidth = 12; X.strokeStyle = '#d63a2f'; X.lineCap = 'round'; X.stroke(); X.restore(); }
  tag(640, 70, 'THEY SAY', 2, 30);
}, { push: [1.0, 1.02], focus: [640, 360] });

// ---------- Wall Street ({serious}) ----------
// BG.trading without the board's scrolling ticker (it ran off the board edge and under the counter in pushed views); same plate + board
function rc_trading() { plBg('exchange_floor'); tradeBoard('', 1, { ticker: false }); }
const RC_TV = [500, 246, 280, 160];       // the TV hung under the big board
function rc_tvHung(draw) { const [x, y, w, h] = RC_TV; line(x + 40, 226, x + 40, y - 10, 5, '#3a3f4a'); line(x + w - 40, 226, x + w - 40, y - 10, 5, '#3a3f4a'); tv(x, y, w, h, draw); }
// the courthouse on the TV, drawn into box (x,y,w,h)
function rc_courthouse(x, y, w, h) { X.fillStyle = '#8fb4d6'; X.fillRect(x, y, w, h); const cx = x + w / 2, b = y + h * 0.86, k = w / 280;
  X.fillStyle = '#9aa3ad'; X.fillRect(x, b, w, h); poly([[cx - 100 * k, y + h * 0.3], [cx + 100 * k, y + h * 0.3], [cx, y + h * 0.1]]); fs('#e8e2d3', 2);
  rr(cx - 100 * k, y + h * 0.3, 200 * k, 10 * k, 0); fs('#e8e2d3', 2); for (let i = 0; i < 6; i++) { rr(cx - 88 * k + i * 34 * k, y + h * 0.36, 12 * k, h * 0.42, 0); fs('#f2ede0', 1.5); }
  rr(cx - 110 * k, b - 8 * k, 220 * k, 10 * k, 0); fs('#d8d2c2', 2); }
function rc_traders(t, look = 0) { P('trader2', { x: 940, y: 612, s: 0.92, f: -1, t, eyes: 'dot', mouth: 'flat', look }); shadowAt(940, 612, 100); }
// --- a2_18b ---
def('a2_18b:tv_court', c => {             // medium: the TV under the board shows the courthouse; a trader looks up
  rc_trading(); rc_tvHung((x, y, w, h) => { rc_courthouse(x, y, w, h); X.fillStyle = 'rgba(160,20,20,.9)'; X.fillRect(x, y + h - 26, w, 26); txt(x + 12, y + h - 13, 'LIVE · COURT', 16, '#fff', 'left'); });
  rc_traders(c.t, -0.4); tag(360, 160, 'NOVEMBER 2023', c.tc / 0.35, 32);
}, { push: [1.3, 1.36], focus: [640, 330] });
def('a2_18b:verdict', c => {              // close on the TV: a gavel falls on "convicts"; a faceless silhouette; CONVICTED · 7 COUNTS
  plBg('exchange_floor', 1.4, 640, 330, 8, 0.35); tv(150, 70, 980, 520, (x, y, w, h) => {
    X.fillStyle = '#6b4a35'; X.fillRect(x, y, w, h); for (let i = 0; i < 7; i++) { rr(x + 20 + i * 140, y + 30, 120, 300, 4); fs('#7a563e', 2); }
    faceless(400, 570, 1.05, '#20222c', 1);
    const g = rcS(c, 'convicts'), a = g < 0 ? -0.9 : g < 0.12 ? lerp(-0.9, 0.12, g / 0.12) : 0.12 - 0.08 * Math.exp(-(g - 0.12) * 8) * Math.cos((g - 0.12) * 30);
    rr(760, 470, 200, 26, 6); fs('#5a3a22', 3); X.save(); X.translate(980, 420); X.rotate(a); rr(-220, -10, 200, 20, 8); fs('#8a5a32', 3); rr(-250, -40, 60, 80, 10); fs('#6b4228', 3); X.restore();
    if (g > 0.12 && g < 0.5) for (let i = 0; i < 5; i++) { const aa = Math.PI + 0.3 + i * 0.6; line(800 + Math.cos(aa) * 60, 470 + Math.sin(aa) * 30, 800 + Math.cos(aa) * 95, 470 + Math.sin(aa) * 50, 4, '#f2ede0'); } });
  tag(800, 210, 'CONVICTED · 7 COUNTS', rcPop(c, 'convicts', 0.4), 40);
}, { push: [1.0, 1.03], focus: [640, 330] });
def('a2_18b:ftx_dark', c => {             // medium: the TV now shows the FTX floor; its last screens go dark on "collapse"
  rc_trading(); rc_tvHung((x, y, w, h) => { X.save(); X.translate(x, y); X.scale(w / 1280, h / 720); cryptoSet(c.t, { dark: lerp(0.15, 0.97, clamp((rcS(c, 'collapse') + 0.3) / 0.8)), red: 1 }); X.restore();
    X.fillStyle = 'rgba(160,20,20,.9)'; X.fillRect(x, y + h - 26, w, 26); txt(x + 12, y + h - 13, 'FTX COLLAPSE', 16, '#fff', 'left'); });
}, { push: [1.75, 1.82], focus: [640, 326] });
// the desk monitor clusters on the plate, flipping from dark to green
const RC_MON = [[0, 122], [250, 477], [512, 880], [934, 1280]];
function rc_greenScreens(u, t) { for (const [a, b] of RC_MON) for (let x = a + 6; x < b - 30; x += 38) for (const y of [352, 384]) { const k = clamp(u * 2.2 - x / 1280 - (y > 360 ? 0.1 : 0));
  rr(x, y, 32, 24, 2); X.fillStyle = k > 0.5 ? '#1f5a3a' : '#1d2a44'; X.fill(); if (k > 0.5) { line(x + 4, y + 18, x + 16, y + 10 - Math.sin(t * 3 + x) * 2, 2, '#7bed9f'); line(x + 16, y + 10, x + 28, y + 5, 2, '#7bed9f'); } } }
def('a2_18b:desk_wide', c => {            // wide: the trading floor; on "growing" the desk screens flip to green, left to right
  rc_trading(); tradeBoard('AI  ▲', clamp((rcS(c, 'growing') + 0.1) / 0.8), { t: c.t, label: 'MARKETS', ticker: false }); rc_greenScreens(clamp((rcS(c, 'growing') + 0.2) / 1.2), c.t);
  for (const [k, x, f] of [['trader', 330, 1], ['analyst2', 560, -1], ['trader2', 760, 1], ['analyst', 1010, -1]]) { shadowAt(x, 612, 90); P(k, { x, y: 612, s: 0.82, f, t: c.t, mouth: 'flat', pose: k === 'analyst' ? 'nod' : 'stand' }); }
  tag(190, 300, 'DECEMBER 2023', rcPop(c, 'december'), 30);
}, { push: [1.0, 1.04], focus: [640, 380] });
// a newspaper front with a two-line headline (generic paper, no masthead art)
function rc_paper(x, y, s, rot) { paperFront(x, y, s, 'THE MORNING LEDGER', '', rot); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); txt(0, -158, 'ANTHROPIC', 46, '#111'); txt(0, -110, '~$18 BILLION', 46, '#111'); X.restore(); }
def('a2_18b:value_18', c => {             // close: the paper lands on the desk; ANTHROPIC ~$18 BILLION; REPORTED
  X.fillStyle = '#3a2a20'; X.fillRect(0, 0, 1280, 720); for (let i = 0; i < 8; i++) line(0, 60 + i * 90, 1280, 60 + i * 90 + 20, 3, 'rgba(0,0,0,.25)');
  const u = ease(clamp(c.tc / 0.35)); X.save(); X.globalAlpha = 0.35; rr(445 + 14, 112 + 18, 400 * 1.0, 500, 3); X.fillStyle = '#000'; X.fill(); X.restore();
  rc_paper(640 + (1 - u) * 120, 360 - (1 - u) * 40, lerp(1.12, 1.0, u), lerp(0.12, -0.03, u));
  tag(1010, 380, 'REPORTED', rcPop(c, 'eighteen'), 36);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('a2_18b:watcher', c => {              // the dark FTX office: an estate worker with a clipboard lifts the same paper on "watching"
  BG.crypto(c.t, { dark: 1 }); glow(640, 200, 420, 'rgba(255,220,150,A)', 0.14); X.save(); X.globalAlpha = 0.5; poly([[600, 0], [680, 0], [860, 612], [420, 612]]); X.fillStyle = 'rgba(255,230,170,.18)'; X.fill(); X.restore();
  shadowAt(600, 612, 110); const up = ease(clamp((rcS(c, 'watching') + 0.1) / 0.5));
  const R = [712, lerp(500, 455, up)], L = [600, 500];
  P('estate1', { x: 600, y: 612, s: 0.98, f: 1, t: c.t, look: 0.6, eyes: 'down', mouth: 'flat', L, R });
  rc_paper(R[0] + 84, R[1] - 20, 0.36, 0.05); rc_clip(600, 500, 0.4, -0.2);
  P('estate1', { x: 600, y: 612, s: 0.98, f: 1, t: c.t, only: 'arms', L, R });
}, { push: [1.15, 1.28], focus: [640, 360] });

// ---------- office: act card + code wall ----------
function rc_codeScreen(x, y, w, h, t, seed) { rr(x, y, w, h, 6); fs('#2b2f3a', 3); X.save(); X.beginPath(); X.rect(x + 8, y + 8, w - 16, h - 16); X.clip(); X.fillStyle = '#10141c'; X.fillRect(x, y, w, h);
  const off = (t * 26 + seed * 37) % 22; for (let i = 0; i < 14; i++) { const ly = y + 20 + i * 22 - off, n = Math.floor(rnd(seed * 13 + i + Math.floor((t * 26 + seed * 37) / 22)) * 4), ind = (n % 3) * 18;
    let lx = x + 18 + ind; for (let j = 0; j < 2 + n % 3; j++) { const lw = 20 + rnd(i * 7 + j + seed) * 60; rr(lx, ly - 5, lw, 10, 5); X.fillStyle = ['#7bed9f', '#8fd3ff', '#ffd84a', '#e8e2d3', '#ff9f7a'][(i + j + seed) % 5]; X.fill(); lx += lw + 10; } }
  X.restore(); }
// --- a3_card ---
def('a3_card:office_card', c => {         // wide: the office, now full: extra screens on the desks, people at work and crossing the aisle
  BG.office(c.t); for (const [x, y] of [[300, 360], [440, 352], [880, 352], [1000, 360]]) rc_codeScreen(x - 40, y - 52, 80, 56, c.t, x);
  for (const [k, x, f, p] of [['staff2', 120, 1, 'gesture'], ['staff4', 230, -1, 'nod'], ['researcher', 1050, -1, 'gesture'], ['staff5', 1170, -1, 'nod']]) { shadowAt(x, 612, 90); P(k, { x, y: 612, s: 0.82, f, t: c.t, pose: p, mouth: 'smile' }); }
  const wx = lerp(420, 860, (c.tc / 3) % 1); shadowAt(wx, 580, 70); P('staff', { x: wx, y: 580, s: 0.62, f: 1, walk: true, t: c.t, R: [wx + 30, 470], holdR: (hx, hy) => boxCarry(hx + 6, hy - 10, 0.6) });
  const wx2 = lerp(800, 470, (c.tc / 3.4) % 1); shadowAt(wx2, 560, 60); P('prog', { x: wx2, y: 560, s: 0.52, f: -1, walk: true, t: c.t });
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a3_card:code_wall', c => {           // close: a wall of screens full of scrolling code; on "bills" an envelope pops up on one screen
  plBg('open_office', 1.5, 640, 300, 6, 0.3); X.fillStyle = '#1b1f28'; X.fillRect(160, 70, 960, 540);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) rc_codeScreen(176 + k * 234, 84 + r * 172, 226, 162, c.t * (r % 2 ? 1 : 1.3), r * 4 + k);
  const u = rcS(c, 'bills') / 0.3; if (u > 0) { X.save(); X.translate(878, 420); const k2 = easeOutBack(clamp(u)); X.scale(k2, k2); rr(-70, -46, 140, 92, 6); fs('#fbf7ee', 3); poly([[-70, -46], [0, 8], [70, -46]]); fs(null, 3); circ(64, -42, 16); fs('#c0392b', 3); X.restore(); }
}, { push: [1.0, 1.06], focus: [640, 340] });

// ---------- FTX estate (dark exchange floor) ----------
// a clipboard; draw() writes on its sheet (local units, sheet = -95..95 x -125..140)
function rc_clip(x, y, s = 1, rot = 0, draw) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-110, -150, 220, 310, 10); fs('#a0784a', 4); rr(-95, -125, 190, 265, 3); fs('#fbf7ee', 2.5);
  if (draw) draw(); else for (let i = 0; i < 7; i++) line(-75, -80 + i * 30, 75 - (i % 3) * 25, -80 + i * 30, 4, '#b6bcc6'); rr(-44, -166, 88, 34, 8); fs('#9aa3ad', 3); X.restore(); }
function rc_dark(t) { BG.crypto(t, { dark: 1 }); glow(640, 60, 520, 'rgba(255,225,170,A)', 0.16); }
function rc_rope(y, t) { for (let x = 80; x <= 1200; x += 280) { line(x, y - 90, x, y, 7, '#c9a24a'); ell(x, y + 2, 24, 7); fs('#8a6a2a', 2); circ(x, y - 94, 9); fs(GOLD, 2); }
  for (let x = 80; x < 1200; x += 280) { X.beginPath(); X.moveTo(x, y - 86); X.quadraticCurveTo(x + 140, y - 46 + Math.sin(t * 2 + x) * 3, x + 280, y - 86); X.lineWidth = 9; X.strokeStyle = '#9b2a2a'; X.stroke(); } }
const RC_CUST = ['protester1', 'protester2', 'staff2', 'author2', 'staff4', 'analyst2'];
function rc_crowd(t, look = 0, skip = -1) { crowd(560, 14, t, '#2c3040', 7, 0, 1280); RC_CUST.forEach((k, i) => { if (i === skip) return; const x = 140 + i * 200; P(k, { x, y: 600, s: 0.74, f: 0, t, look, mouth: 'flat', eyes: 'dot' }); }); }
// --- a3_estate ---
def('a3_estate:lawyers_in', c => {        // two estate staff walk onto the dark floor with clipboards; 2024
  rc_dark(c.t); const a = ease(clamp(c.tc / 1.1));
  for (const [k, x0, x1] of [['estate1', -120, 520], ['estate2', -300, 760]]) { const x = lerp(x0, x1, a), done = a >= 1; shadowAt(x, 612, 100);
    P(k, { x, y: 612, s: 0.95, f: done ? 0 : 1, walk: !done, t: c.t, mouth: 'flat', R: [x + 40, 470], holdR: (hx, hy) => rc_clip(hx + 6, hy - 10, 0.32, 0.1) }); }
  tag(300, 150, '2024', c.tc / 0.35, 40); tag(640, 210, 'FTX BANKRUPTCY ESTATE', rcPop(c, 'bankruptcy'), 30);
}, { push: [1.08, 1.12], focus: [640, 400] });
def('a3_estate:tag_18', c => {            // closer: one of them taps the $18 BILLION tag clipped to the board, on "eighteen"
  rc_dark(c.t); const x = 520, y = 900, s = 2.3, tap = rcS(c, 'eighteen'), d = tap > 0 ? Math.abs(Math.sin(clamp(tap / 0.7) * Math.PI * 2)) * 18 : 0;
  const L = [x + 120, 600], R = [x + 250, 474 + d * 0.6];
  P('estate2', { x, y, s, f: 1, t: c.t, look: 0.6, eyes: 'down', mouth: 'flat', L, R });
  rc_clip(x + 230, 500, 0.9, 0.08, () => { for (let i = 0; i < 7; i++) line(-75, -80 + i * 30, 75 - (i % 3) * 25, -80 + i * 30, 4, '#b6bcc6'); });
  priceTag(x + 250, 405, 0.75, '$18 BILLION', 0.06 + (tap > 0 ? Math.sin(tap * 12) * 0.05 * Math.exp(-tap * 3) : 0), '#f6e7b8');
  P('estate2', { x, y, s, f: 1, t: c.t, only: 'arms', L, R });
}, { push: [1.0, 1.03], focus: [640, 420] });
def('a3_estate:clipboards', c => {        // close: the clipboard sheet; FTX STAKE writes on with "holds"
  rc_dark(c.t); X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(0, 0, 1280, 720);
  rc_clip(640, 360, 1.75, -0.03 + Math.sin(c.t * 1.2) * 0.01, () => { const u = clamp((rcS(c, 'holds') + 0.1) / 0.6);
    X.save(); X.beginPath(); X.rect(-95, -110, 190 * u, 60); X.clip(); txt(0, -80, 'FTX STAKE', 34, '#2b3a6b', 'center', 'Hand'); X.restore();
    for (let i = 0; i < 5; i++) { const k = clamp(u * 3 - 1 - i * 0.3); if (k > 0) line(-75, -20 + i * 30, lerp(-75, 75 - (i % 3) * 25, k), -20 + i * 30, 4, '#9aa3ad'); }
    if (u >= 1) { pieChart(50, 112, 22, [{ f: 0.08, col: FTX_OR }]); } });
}, { push: [1.0, 1.04], focus: [640, 330] });
def('a3_estate:eight', c => {             // close: the company pie; the small orange wedge (~8%) pops out on "eight"
  rc_dark(c.t); X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(0, 0, 1280, 720); const p = ease(clamp((rcS(c, 'eight') + 0.1) / 0.4));
  pieChart(640, 350, 210, [{ f: 0.08, col: FTX_OR }], { pop: 0, k: 0.3 + 0.9 * p }); txt(640, 600, 'ANTHROPIC', 40, '#e8e2d3');
  if (p > 0.5) { line(730, 150, 850, 230, 4, '#e8e2d3'); } tag(900, 260, '~8%', rcPop(c, 'eight'), 44);
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a3_estate:crowd_rope', c => {        // wide: FTX customers wait behind a velvet rope; on "sells" they all look the same way
  rc_dark(c.t); rc_crowd(c.t, rcS(c, 'sells') > 0 ? 0.7 : 0); rc_rope(640, c.t);
  tag(640, 150, 'FTX CUSTOMERS', rcPop(c, 'customers'), 34);
}, { push: [1.0, 1.04], focus: [640, 380] });
function rc_sliceBox(x, y, s, n) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-10, -34); X.arc(-10, -34, 46, -Math.PI * 0.62, -Math.PI * 0.42); X.closePath(); fs(FTX_OR, 3); X.restore();
  boxCarry(x, y, s); txt(x, y + 6 * s, String(n), 22 * s, '#5a3a1a'); }
def('a3_estate:two_boxes', c => {         // the two staff carry the orange slice out in two boxes ("two batches")
  rc_dark(c.t); const a = c.tc / c.dur;
  [['estate1', 260, 1], ['estate2', 60, 2]].forEach(([k, x0, n]) => { const x = x0 + a * 520 + (n === 2 ? -0 : 0), app = n === 1 ? 1 : clamp((rcS(c, 'batches') + 0.2) / 0.3);
    if (app <= 0) return; shadowAt(x, 612, 100); P(k, { x, y: 612, s: 0.95, f: 1, walk: true, t: c.t, mouth: 'flat', L: [x + 30, 470], R: [x + 70, 470] });
    rc_sliceBox(x + 52, 460, 1.4, n); P(k, { x, y: 612, s: 0.95, f: 1, walk: true, t: c.t, only: 'arms', L: [x + 30, 470], R: [x + 70, 470] }); });
  tag(980, 220, '2 BATCHES', rcPop(c, 'batches'), 34);
}, { push: [1.06, 1.1], focus: [640, 400] });
def('a3_estate:cash_stack', c => {        // insert: a cart of cash rolls in and stops on "billion"; ~$1.3 BILLION
  rc_dark(c.t); const a = ease(clamp(c.tc / Math.max(0.4, c.w('billion', c.start) - c.start))), x = lerp(-300, 640, a);
  shadowAt(x, 600, 480); cashCart(x, 600, 1.6, ''); tag(640, 170, '~$1.3 BILLION', rcPop(c, 'one'), 44);
}, { push: [1.0, 1.04], focus: [640, 420] });
function rc_sign(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); line(0, 0, 0, -150, 9, '#8a6a3a'); rr(-130, -260, 260, 120, 6); fs('#fbf7ee', 4); txt(0, -200, 'OUR MONEY', 50, '#7a1f1f'); X.restore(); }
def('a3_estate:protest_sign', c => {      // medium: behind the rope, one customer raises a sign: OUR MONEY
  rc_dark(c.t); crowd(560, 12, c.t, '#2c3040', 7, 0, 1280); const up = ease(clamp(c.tc / 0.5));
  for (const [k, x] of [['protester2', 420], ['staff2', 860]]) P(k, { x, y: 610, s: 0.9, f: 0, t: c.t, mouth: 'flat', look: k === 'staff2' ? -0.3 : 0.3 });
  const hx = 640 + 46, hy = lerp(500, 380, up); P('protester1', { x: 640, y: 610, s: 0.95, f: 0, t: c.t, mouth: 'flat', R: [hx, hy], holdR: (x, y) => rc_sign(x, y + 20, 0.8) });
  rc_rope(650, c.t);
}, { push: [1.12, 1.15], focus: [640, 380] });
def('a3_estate:customer_close', c => {    // close: the customer taps the sign on "them" and "first"
  rc_dark(c.t); crowd(600, 6, c.t, '#2c3040', 3, 0, 1280); const x = 420, y = 860, s = 2.2;
  const tp = Math.max(0, ...['them', 'first'].map(w => { const d = rcS(c, w); return d > 0 && d < 0.3 ? Math.sin(d / 0.3 * Math.PI) : 0; }));
  const L = [x + 230, 560], R = [x + 300 - tp * 10, 300 + tp * 16];
  P('protester1', { x, y, s, f: 1, t: c.t, look: 0.4, eyes: 'dot', mouth: 'flat', L, R }); rc_sign(x + 300, 600, 1.05, 0.04);
  P('protester1', { x, y, s, f: 1, t: c.t, only: 'arms', L, R });
}, { push: [1.0, 1.03], focus: [640, 380] });
def('a3_estate:scale_ftx', c => {         // close: a two-pan scale: $500M drops in on "five", $1.3B on "one"; it tips right
  rc_dark(c.t); X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(0, 0, 1280, 720);
  const f5 = clamp((rcS(c, 'five') + 0.1) / 0.3), o1 = clamp((rcS(c, 'one') + 0.05) / 0.3), sw = rcS(c, 'one') - 0.2;
  const tilt = o1 <= 0 ? -0.55 * ease(f5) : lerp(-0.55, 1.0, ease(clamp(sw / 0.7))) + (sw > 0.7 ? Math.sin((sw - 0.7) * 10) * 0.05 * Math.exp(-(sw - 0.7) * 3) : 0);
  balance(640, 340, 1.25, tilt,
    (px, py) => { if (f5 <= 0) return; X.save(); X.translate(px, py - (1 - f5) * 200); ell(0, -30, 50, 40); fs('#c9b48a', 3); rr(-14, -82, 28, 18, 6); fs('#a08a5a', 2.5); txt(0, -26, '$500M', 22, INK); X.restore(); },
    (px, py) => { if (o1 <= 0) return; X.save(); X.translate(px, py - (1 - o1) * 200); for (let i = 0; i < 4; i++) { rr(-56 + (i % 2) * 6, -20 - i * 18, 112, 18, 3); fs('#7fb069', 2.5); } txt(0, -100, '$1.3B', 28, '#e8e2d3'); X.restore(); });
  tag(330, 560, 'IN', rcPop(c, 'in'), 32); tag(950, 560, 'OUT', rcPop(c, 'out'), 32);
}, { push: [1.0, 1.04], focus: [640, 360] });

// ---------- the leaderboard (office) ----------
const RC_LB = [420, 104, 440, 290];       // hung in front of the centre window
// pos: {name: slot (0 top .. 2)}, flash: highlight on CLAUDE 3, owners 0..1 for the two owner labels
function rc_board(t, pos, o = {}) { const [x, y, w, h] = RC_LB; line(x + 60, 0, x + 60, y, 4, '#3a3f4a'); line(x + w - 60, 0, x + w - 60, y, 4, '#3a3f4a');
  rr(x, y, w, h, 10); fs('#1b1f28', 4); txt(x + w / 2, y + 30, 'LEADERBOARD', 28, '#cfd6df');
  for (let i = 0; i < 3; i++) { const sy = y + 60 + i * 72; rr(x + 16, sy, w - 32, 62, 8); fs('#262c38', 2); circ(x + 50, sy + 31, 20); fs(['#d4a637', '#aab2bd', '#b07a4a'][i], 2.5); txt(x + 50, sy + 32, String(i + 1), 24, INK); }
  for (const [name, p] of Object.entries(pos)) { if (p == null) continue; const sy = y + 60 + p * 72, top = name === 'CLAUDE 3';
    rr(x + 80, sy + 6, w - 112, 50, 8); fs(top ? '#3a4a6b' : '#2f3646', 2); txt(x + 96, sy + 32, name, 30, top ? GOLD : '#e8eef4', 'left');
    if (top && o.flash) glow(x + w / 2, sy + 31, 260, 'rgba(255,216,74,A)', 0.4 * o.flash);
    if (o.owners && name !== 'CLAUDE 3') { const own = name === 'GPT-4' ? 'OPENAI' : 'GOOGLE', k = name === 'GPT-4' ? o.owners[0] : o.owners[1]; if (k > 0) { X.globalAlpha = clamp(k); txt(x + 236, sy + 33, own, 20, '#9aa3ad', 'left'); X.globalAlpha = 1; } } } }
function rc_small(t, u, sw, dx = 0, dy = 0) { if (u <= 0) return; const [x, y, w] = RC_LB; X.save(); X.translate(x + w - 92 + dx, y + 116 + dy); X.rotate(sw); X.scale(easeOutBack(clamp(u)), easeOutBack(clamp(u))); priceTag(0, 0, 0.42, 'BY SOME MEASURES', 0, '#f6e7b8', 70); X.restore(); }
function rc_lbOrder(c) { const sl = ease(clamp((rcS(c, 'claude') - 0.25) / 0.55)); return { 'CLAUDE 3': lerp(2, 0, sl), 'GPT-4': lerp(0, 1, sl), 'GEMINI': lerp(1, 2, sl) }; }
// --- a3_claude3 ---
def('a3_claude3:leaderboard', c => {      // medium: the leaderboard over the aisle; the top two slots shuffle, the third is empty; the team looks up
  BG.office(c.t); const sw = Math.sin(clamp(c.tc / 1.6) * Math.PI); rc_board(c.t, { 'GPT-4': lerp(0, 1, ease(sw)), 'GEMINI': lerp(1, 0, ease(sw)) });
  for (const [k, x, f] of [['staff3', 330, 1], ['kaplan', 470, 1], ['staff5', 830, -1], ['staff', 960, -1]]) { shadowAt(x, 612, 90); P(k, { x, y: 612, s: 0.82, f, t: c.t, look: f * 0.3, mouth: 'flat' }); }
  tag(220, 200, 'MARCH 2024', c.tc / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 330] });
def('a3_claude3:slide_top', c => {        // close on the board: CLAUDE 3 fills the empty slot on "Claude" and slides to the top; a ding flash
  BG.office(c.t); const ord = rc_lbOrder(c), arr = rcS(c, 'claude') - 0.8; rc_board(c.t, rcS(c, 'claude') > -0.05 ? ord : { 'GPT-4': 0, 'GEMINI': 1 }, { flash: arr > 0 ? Math.exp(-arr * 2) : 0 });
  if (arr > 0 && arr < 0.6) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = 240 + arr * 120; X.globalAlpha = 1 - arr / 0.6; line(640 + Math.cos(a) * 200, 195 + Math.sin(a) * 50, 640 + Math.cos(a) * r, 195 + Math.sin(a) * (50 + arr * 40), 4, GOLD); X.globalAlpha = 1; }
  tag(640, 400, 'TIME · NEWS MAGAZINE', rcPop(c, 'time'), 22);
}, { push: [1.22, 1.26], focus: [640, 249], cam: () => ({ x: 0, y: 52 }) });
def('a3_claude3:small_print', c => {      // insert: a small-print tag swings down under the top slot: BY SOME MEASURES
  BG.office(c.t); rc_board(c.t, { 'CLAUDE 3': 0, 'GPT-4': 1, 'GEMINI': 2 }); const u = (rcS(c, 'some') + 0.25) / 0.3, sw = u > 0 ? Math.sin(u * 2.2) * 0.35 * Math.exp(-u * 0.5) : 0;
  rc_small(c.t, u, sw, 60, 34); tag(640, 72, 'TIME · NEWS MAGAZINE', 2, 18);
}, { push: [1.68, 1.7], focus: [640, 249], cam: () => ({ x: -23.5, y: 75.9 }) });
def('a3_claude3:team_cheer', c => {       // the team under the board throws its arms up, silently smiling
  BG.office(c.t); rc_board(c.t, { 'CLAUDE 3': 0, 'GPT-4': 1, 'GEMINI': 2 }); rc_small(c.t, 1, Math.sin(c.t * 2) * 0.06, 60, 34);
  [['staff3', 380], ['kaplan', 520], ['dario', 640], ['daniela', 760], ['staff', 900]].forEach(([k, x], i) => { const s = 0.95, up = ease(clamp((c.tc - 0.1 - i * 0.08) / 0.3)), j = Math.abs(Math.sin(twos(c.t) * 7 + i)) * 10 * up, sh = 612 - 172 * s;
    shadowAt(x, 612, 100); P(k, { x, y: 612 - j * 0.3, s, f: 0, t: c.t, mouth: 'smile', eyes: 'dot', look: 0, L: [x - lerp(30, 110, up) * s, lerp(sh + 70 * s, 612 - 250 * s - j, up)], R: [x + lerp(30, 110, up) * s, lerp(sh + 70 * s, 612 - 250 * s - j, up)] }); });
}, { push: [1.05, 1.1], focus: [640, 380] });
def('a3_claude3:two_below', c => {        // the board: the two slots below light up in turn, OPENAI then GOOGLE beside their names
  BG.office(c.t); const k1 = clamp(rcS(c, 'openai') / 0.3), k2 = clamp(rcS(c, 'google') / 0.3);
  rc_board(c.t, { 'CLAUDE 3': 0, 'GPT-4': 1, 'GEMINI': 2 }, { owners: [k1, k2] });
  const [x, y, w] = RC_LB; for (const [i, k] of [[1, k1], [2, k2]]) if (k > 0) { rr(x + 80, y + 66 + i * 72, w - 112, 50, 8); X.lineWidth = 4; X.strokeStyle = `rgba(143,211,255,${k})`; X.stroke(); }
  rc_small(c.t, 1, Math.sin(c.t * 2) * 0.05, 60, 34);
}, { push: [1.53, 1.56], focus: [640, 249], cam: () => ({ x: -12.9, y: 84.5 }) });

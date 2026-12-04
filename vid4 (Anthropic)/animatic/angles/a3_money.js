// a3_money: shots a3_seriesF, a3_hack, a3_350, a4_card, a4_seriesG, a4_rsp. Prefix mn_.
// Places: trading floor BG.trading + tradeBoard, courtroom BG.court, news desk BG.newsdesk, corridor BG.corridor, office BG.office.
// a3_hack is {serious}: hackers = faceless silhouettes, REPORTED BY ANTHROPIC, Bitdefender's doubt gets the same weight. No logos.

// ---------- helpers ----------
// engine camera that puts plate/layout point (px,py) at screen (sx,sy), zoom z0 -> z1 over the cut
function mn_cam(z0, z1, px, py, sx = 640, sy = 360) { return { push: [z0, z1], focus: [sx, sy], cam: () => ({ x: sx - px, y: sy - py }) }; }
// the trading floor at its plate, with the big board showing `text` (u = flip progress)
// the trading floor = the kit plate (as BG.trading) with the big board; the kit's scrolling ticker is replaced by mn_ticker
function mn_floor(c, text, u, label) { plBg('exchange_floor'); tradeBoard(text, u, { t: c.t, label, ticker: false }); mn_ticker(c.t); }
// the trading floor as a soft background for inserts
function mn_floorSoft(z = 1.15, blur = 6, dim = 0.2) { plBg('exchange_floor', z, 640, 360, blur, dim); }
function mn_officeSoft(z = 1.2, blur = 6, dim = 0.12, px = 640, py = 330) { plBg('open_office', z, px, py, blur, dim); }
function mn_newsSoft(z = 1.15, blur = 6, dim = 0.3) { plBg('newsroom', z, 640, 300, blur, dim); }
// traders on the floor (feet y ~605, s ~0.85). k = which arrangement
function mn_traders(c, k = 0, look = 0) {
  const t = c.t;
  if (k === 0) {
    const wx = lerp(160, 520, clamp(c.tc / 4));
    shadowAt(wx, 610, 80); P('trader', { x: wx, y: 610, s: 0.85, t, f: 1, walk: c.tc < 4, mouth: 'flat' });
    shadowAt(860, 606, 80); P('analyst', { x: 860, y: 606, s: 0.85, t, f: -1, pose: 'hold', holdR: (x, y) => paperSheet(x - 10, y - 10, 46, 60, -0.1, 2) });
    shadowAt(1080, 612, 80); P('trader2', { x: 1080, y: 612, s: 0.88, t, f: -1, eyes: look ? 'wide' : 'dot' });
  } else {
    shadowAt(330, 610, 80); P('trader2', { x: 330, y: 610, s: 0.85, t, f: 1, eyes: 'wide', mouth: look ? 'o' : 'smile' });
    shadowAt(700, 606, 80); P('analyst2', { x: 700, y: 606, s: 0.85, t, f: 0, eyes: 'wide', mouth: look ? 'o' : 'smile' });
    shadowAt(1010, 612, 80); P('trader', { x: 1010, y: 612, s: 0.88, t, f: -1, eyes: 'wide' });
  }
}
// a cheque made out TO someone else (the kit cheque always says PAY TO: ANTHROPIC): repaint the header band
function mn_chequeTo(x, y, s, amount, payer, to, rot = 0) {
  cheque(x, y, s, amount, payer, rot);
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-190, -80, 380, 30, 8); fs('#bcd9b0', 3); txt(-170, -65, 'PAY TO: ' + to, 16, '#2d5a3a', 'left'); X.restore();
}
// a folded paper plane (cheque paper). nose points +x before rot
function mn_plane(x, y, s = 1, rot = 0, col = '#eef6ea') {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  poly([[70, 0], [-60, -34], [-30, 0]]); fs(col, 3); poly([[70, 0], [-30, 0], [-60, 30]]); fs(shadeCol(col), 3);
  poly([[70, 0], [-30, 0], [-44, 12]]); fs('#d7e6cf', 2.5); X.restore();
}
// a faceless figure seated at a keyboard, seen from behind (hackers): body, then the desk edge over it
function mn_hacker(x, y, s, t, k) {
  silhouette(x + Math.sin(twos(t) * 2 + k) * 2, y, s, '#0b0d12');
}
// a hardcover book standing, cover to camera
function mn_book(x, y, s = 1, col = '#3c5a8a', rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-100, -140, 200, 280, 6); fs(col, 4); rr(-100, -140, 22, 280, 4); fs(shadeCol(col), 3);
  rr(-60, -100, 140, 60, 4); fs('rgba(255,255,255,.18)', 2); for (let i = 0; i < 2; i++) line(-50, -82 + i * 22, 70 - i * 30, -82 + i * 22, 4, 'rgba(255,255,255,.6)');
  line(-50, 90, 60, 90, 4, 'rgba(255,255,255,.5)'); X.restore();
}
// the pledge frame on the office pillar (plate units): one spot for every a4_rsp view
const MN_PL = { x: 1069, y: 190, s: 0.19 };   // the right pillar is ~60 plate units wide (x 1039-1099); the plate ends at x 1292
// the newsroom plate's four wall TVs (kit NEWS.tv does not sit on the painted screens)
const MN_TV = [[277, 109, 170, 104], [461, 109, 166, 104], [644, 109, 168, 104], [828, 109, 170, 104]];
function mn_tv(i, draw) { const [x, y, w, h] = MN_TV[i]; X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); X.fillStyle = '#0d1117'; X.fillRect(x, y, w, h); if (draw) draw(x, y, w, h); X.restore(); }
const MN_LINES = ['OUR SAFETY PLEDGE', 'NO TRAINING WITHOUT', 'SAFEGUARDS FIRST'];
function mn_emptySpot(a = 1) { const { x, y, s } = MN_PL; X.save(); X.globalAlpha = a; rr(x - 150 * s, y - 110 * s, 300 * s, 220 * s, 3); X.fillStyle = 'rgba(255,255,255,.35)'; X.fill(); X.restore(); }
// a lever with a padlock (the checklist insert). open 0..1
function mn_lever(x, y, s, open, t) {
  X.save(); X.translate(x, y); X.scale(s, s); rr(-80, -24, 160, 48, 10); fs('#555b66', 3);
  X.save(); X.rotate(lerp(-0.3, 0.35, ease(clamp((open - 0.6) / 0.4)))); rr(-11, -230, 22, 230, 6); fs('#9aa3ad', 3); circ(0, -236, 30); fs(open >= 1 ? '#3ecf6e' : '#7d848f', 3.5); X.restore();
  txt(0, 56, 'TRAINING', 30, INK); X.restore();
  padlock(x + 70 * s, y - 120 * s, s * 0.8, 1 - ease(clamp(open * 1.6 - 0.6)));
  if (open >= 1) glow(x, y - 236 * s, 140 * s, 'rgba(80,255,140,A)', 0.35);
}
// the Pentagon from above (code-drawn: grass, roads, parking, five rings)
function mn_pentagonTop(t) {
  X.fillStyle = '#7fa65c'; X.fillRect(-300, -300, 1880, 1320);
  for (const [a, b, c2, d] of [[-300, 640, 1580, 520], [300, -300, 380, 1020], [1050, -300, 980, 1020]]) line(a, b, c2, d, 34, '#8b8f96');
  for (const [a, b, c2, d] of [[-300, 640, 1580, 520], [300, -300, 380, 1020], [1050, -300, 980, 1020]]) line(a, b, c2, d, 2, '#f2f2f2');
  for (const [x, y, w, h] of [[150, 140, 170, 120], [950, 400, 170, 110], [170, 400, 150, 100], [950, 190, 170, 120]]) { rr(x, y, w, h, 6); fs('#a7abb1', 2.5); for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) if (rnd(x + r * 9 + k) > 0.35) { rr(x + 10 + k * (w - 20) / 9, y + 12 + r * (h - 20) / 4, 14, 22, 3); X.fillStyle = ['#c0392b', '#3c5a8a', '#eee', '#333', '#d0a24a'][Math.floor(rnd(k + r + x) * 5)]; X.fill(); } }
  for (let i = 0; i < 6; i++) { const p = ((t * 0.08 + i / 6) % 1), x = lerp(-300, 1580, p), y = lerp(650, 510, p); if (x < 80 || x > 1200) continue; rr(x - 12, y - 7, 24, 14, 4); fs(['#c0392b', '#eee', '#3c5a8a'][i % 3], 1.5); }
  const cx = 640, cy = 320; const pent = r => { const pts = []; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return pts; };
  poly(pent(250)); fs('#6b7079', 4);
  for (let k = 0; k < 5; k++) { poly(pent(242 - k * 27)); fs(k % 2 ? '#a4a9b0' : '#c2c6cc', 2.5); }
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5 + Math.PI / 5; line(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96, cx + Math.cos(a) * 225, cy + Math.sin(a) * 225, 3, '#8b9098'); }
  poly(pent(96)); fs('#8bb36a', 3); poly(pent(28)); fs('#c9b48a', 2.5);
  for (const [x0, y0] of [[400, 90], [880, 180]]) { const x = x0 + Math.sin(t * 0.3 + x0) * 25; X.save(); X.globalAlpha = 0.16; ell(x + 40, y0 + 50, 90, 34); X.fillStyle = '#000'; X.fill(); X.globalAlpha = 0.75; ell(x, y0, 85, 30); X.fillStyle = '#fff'; X.fill(); X.restore(); }
}

// the board's ticker row: four fixed items, all left of the value counter (x < 930) and never cut by an edge (owner, 25 Nov)
function mn_ticker(t) { const [x, y, w, h] = TRADE.board; ['ANT ▲', 'MKT ▼', 'IDX ▲', 'TECH ▼'].forEach((s2, i) => txt(x + 110 + i * 150, y + h - 22, s2, 20, i % 2 ? '#ff7b7b' : '#7bed9f')); }
// ================= a3_seriesF =================
def('a3_seriesF:board_f', c => {          // the trading floor; the board still shows the March value; a trader crosses
  mn_floor(c, '$61.5B', 1, 'ANTHROPIC · VALUE'); mn_traders(c, 0);
  tag(250, 470, 'SEPTEMBER 2025', c.tc / 0.35, 30);
}, { push: [1.0, 1.02], focus: [330, 400] });
def('a3_seriesF:value_183', c => {        // close on the board: it flips to $183B on "one hundred eighty-three"
  const u = clamp((c.tc - 0.05) / 0.9);
  mn_floor(c, '$183B', u, 'ANTHROPIC · SEPTEMBER 2025');
  if (u >= 1) glow(710, 144, 360, 'rgba(255,216,74,A)', 0.18 * (1 - clamp((c.tc - 1) / 0.6)));
}, mn_cam(1.42, 1.5, 710, 150, 640, 330));
def('a3_seriesF:settle_cheque', c => {    // the courtroom: across the left table, Anthropic's lawyer slides a cheque to an author
  BG.court(c.t);
  const k = ease(clamp(c.since('settles') / 1.1)), cx = lerp(215, 320, k);
  const table = () => { rr(60, 540, 380, 20, 5); fs('#7d4f30', 3); rr(80, 560, 340, 60, 4); fs('#6b4228', 3);
    X.save(); X.translate(cx, 548); X.scale(1, 0.6); mn_chequeTo(0, -78 * 0.45, 0.45, '$1,500,000,000', 'FROM: ANTHROPIC', 'THE AUTHORS'); X.restore(); };
  seated([['lawyer1', { x: 105, y: 615, s: 0.85, t: c.t, f: 1, mouth: 'flat', R: k < 0.95 ? [cx - 78, 536] : null }],
          ['author1', { x: 400, y: 615, s: 0.85, t: c.t, f: -1, mouth: 'flat', eyes: k > 0.9 ? 'down' : 'dot', L: k > 0.9 ? [cx + 75, 538] : null }]], table);
  tag(105, 330, 'ANTHROPIC', c.tc / 0.35, 22); tag(400, 330, 'THE AUTHORS', (c.tc - 0.2) / 0.35, 22);
}, mn_cam(1.25, 1.3, 300, 470, 640, 380));
def('a3_seriesF:cheque_close', c => {     // the cheque fills the frame; the amount glints on "billion"
  X.save(); X.filter = 'blur(6px)'; courtSet(c.t); X.restore(); shade(0.25);
  const k = ease(clamp(c.tc / 0.5)); mn_chequeTo(lerp(900, 620, k), 320, 1.85, '$1,500,000,000', 'FROM: ANTHROPIC', 'THE AUTHORS', lerp(0.12, -0.03, k));
  glow(620, 316, 320, 'rgba(255,255,255,A)', 0.25 * Math.max(0, 1 - Math.abs(c.since('billion', 405)) / 0.4));
  tag(620, 540, 'SETTLEMENT', (c.tc - 0.3) / 0.35, 28);
}, { push: [1.0, 1.04], focus: [620, 330] });
def('a3_seriesF:per_book', c => {         // one book; a price label swings onto it on "three thousand"
  wallRoom('#e9e4d8', '#cbbfa8', 520); shadowAt(540, 520, 260, 0.25);
  mn_book(540, 380, 1, '#3c5a8a', -0.02);
  const k = clamp(c.since('three') / 0.5), sw = Math.sin(c.t * 4) * 0.12 * (1 - clamp(c.since('three') / 1.6));
  if (k > 0) { line(630, 260, 760, 230 + (1 - easeOutBack(k)) * -200, 3, '#6b5a3a'); priceTag(800, 300 - (1 - easeOutBack(k)) * 200, 1.15, '~$3,000', sw - 0.05, '#f6e7b8', 70); }
  tag(800, 470, 'PER BOOK', (c.since('each')) / 0.35, 28);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a3_seriesF:book_rows', c => {        // rows of books run to the horizon, filling in from the front
  sky('#cfe4f2', '#f3ead8'); X.fillStyle = '#d8c9a8'; X.fillRect(-200, 300, 1680, 620); line(-200, 300, 1480, 300, 2, '#b8a888');
  const N = 30, rev = clamp(c.tc / 2.2) * N, pal = ['#3c5a8a', '#a0584a', '#4f6d5a', '#d0a24a', '#6c5b7b', '#8a3c3c', '#2e5c8a'];
  for (let k = N - 1; k >= 0; k--) { if (k > rev) continue; const d = Math.pow(0.86, k), y = 300 + 420 * d, a = clamp(rev - k);
    for (const lane of [-3.5, -2.5, -1.5, -0.6, 0.6, 1.5, 2.5, 3.5]) { const x0 = 640 + lane * 300 * d;
      for (let b = 0; b < 6; b++) { const bw = 24 * d, bh = (90 + rnd(k * 13 + b + lane * 7) * 40) * d, bx = x0 + (b - 3) * bw * 1.02;
        X.save(); X.globalAlpha = a; rr(bx, y - bh, bw, bh, 2 * d); fs(pal[Math.floor(rnd(k * 31 + b * 3 + lane * 5) * pal.length)], Math.max(0.6, 2.5 * d)); X.restore(); } } }
  tag(640, 170, '~500,000 BOOKS', c.since('million') / 0.35, 40);
}, { push: [1.0, 1.06], focus: [640, 300] });
def('a3_seriesF:motion_card', c => {      // a court filing; the quoted words get highlighted on "largest"
  X.save(); X.filter = 'blur(7px)'; courtSet(c.t); X.restore(); shade(0.3);
  X.save(); X.translate(640, 352); X.rotate(-0.02); rr(-300, -255, 600, 510, 4); fs('#fbfbf8', 3.5);
  txt(0, -215, 'COURT FILING', 30, '#3a3f4a'); txt(0, -180, "FROM THE AUTHORS' LAWYERS", 20, '#7a8494'); line(-260, -158, 260, -158, 2);
  for (let i = 0; i < 4; i++) line(-260, -125 + i * 24, 260 - (i % 2) * 60, -125 + i * 24, 4, '#c3c8d0');
  const hl = clamp(c.since('largest') / 1.6), Ls = ['"THE LARGEST PUBLICLY', 'REPORTED COPYRIGHT', 'RECOVERY IN HISTORY"'];
  Ls.forEach((l, i) => { const y = -20 + i * 50, k = clamp(hl * 3 - i); X.font = '36px Anton'; const w = X.measureText(l).width;
    if (k > 0) { rr(-w / 2 - 8, y - 22, (w + 16) * k, 44, 4); X.fillStyle = 'rgba(255,216,74,.75)'; X.fill(); } txt(0, y, l, 36, INK); });
  for (let i = 0; i < 3; i++) line(-260, 150 + i * 24, 260 - (i % 2) * 90, 150 + i * 24, 4, '#c3c8d0'); X.restore();
  tag(230, 130, "THEY SAY", (c.tc - 0.2) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_seriesF:sliver', c => {           // a giant $183B tag; a thin sliver snaps off its edge on "one percent"
  mn_floorSoft(1.15, 7, 0.25);
  const s = 2.6, sw = Math.sin(c.t * 1.6) * 0.03, x = 600, y = 340; X.font = '44px Anton'; const w = Math.max(150, X.measureText('$183B').width + 70) * s, rx = x + w / 2 - 16 * s;
  const k = clamp(c.since('percent') / 1.0), fall = k * k;
  X.save(); X.translate(x, y); X.rotate(sw); X.translate(-x, -y);
  X.save(); X.beginPath(); X.rect(-200, -200, rx + 200, 1200); X.clip(); priceTag(x, y, s, '$183B', 0, '#f6e7b8', 140); X.restore();
  X.save(); X.translate(rx + 30 * k, y + fall * 110); X.rotate(k * 0.35); X.translate(-rx, -y); X.beginPath(); X.rect(rx, -200, 400, 1200); X.clip(); priceTag(x, y, s, '$183B', 0, '#f6e7b8', 140); X.restore();
  X.restore();
  if (k > 0) { line(rx + 4, y - 120, rx + 4, y + 130, 3, 'rgba(0,0,0,.25)'); tag(rx + 190, y - 40, 'LESS THAN 1%', (c.since('percent') - 0.2) / 0.35, 30); }
}, { push: [1.0, 1.04], focus: [640, 360] });

// ================= a3_hack {serious} =================
// the dark room on the TV: faceless figures at glowing screens
function mn_darkRoom(x, y, w, h, t, n = 3, red = 0) {
  X.fillStyle = '#0a0d14'; X.fillRect(x, y, w, h);
  for (let i = 0; i < n; i++) { const mx = x + w * (i + 0.5) / n, my = y + h * 0.42, mw = w / n * 0.62, mh = h * 0.26;
    rr(mx - mw / 2, my - mh / 2, mw, mh, 3); X.fillStyle = red > 0 ? lerpCol('#1d3b5a', '#5a1d1d', red) : '#1d3b5a'; X.fill(); glow(mx, my, mw * 0.9, red > 0.5 ? 'rgba(255,60,40,A)' : 'rgba(90,160,255,A)', 0.25 + 0.06 * Math.sin(t * 7 + i * 2));
    for (let r = 0; r < 3; r++) { X.fillStyle = 'rgba(150,200,255,.5)'; X.fillRect(mx - mw / 2 + mw * 0.1, my - mh / 2 + mh * (0.2 + r * 0.25), mw * (0.5 + 0.3 * rnd(i + r + Math.floor(t * 4))), Math.max(1, mh * 0.07)); }
    silhouette(mx, y + h * 1.02, h / 330, '#050608'); }
  X.fillStyle = '#06080c'; X.fillRect(x, y + h * 0.8, w, h * 0.2);
  if (red > 0 && n > 1) { X.save(); X.globalAlpha = clamp(red * 2); rr(x + w * 0.32, y + h * 0.04, w * 0.36, h * 0.16, 6); X.fillStyle = '#3a0c0c'; X.fill(); glow(x + w / 2, y + h * 0.12, w * 0.3, 'rgba(255,60,40,A)', 0.5 * red); otxt(x + w / 2, y + h * 0.12, 'CLAUDE', h * 0.11, lerpCol('#e8eef4', '#ff4a3a', red), 'center', 6); X.restore(); }
}
def('a3_hack:newsroom', c => {            // the news desk: a newsreader at the desk, wall TVs on
  BG.newsdesk(c.t);
  for (let i = 0; i < 4; i++) mn_tv(i, (x, y, w, h) => { X.fillStyle = '#1b2a44'; X.fillRect(x, y, w, h); txt(x + w / 2, y + h / 2, 'NEWS', 26, '#cfd6df'); });
  shadowAt(760, 570, 84); P('anchor', { x: 760, y: 570, s: 0.78, t: c.t, f: -1, mouth: 'flat', pose: 'hold', holdR: (x, y) => paperSheet(x - 6, y - 8, 40, 54, 0.1, 2) });
  tag(260, 470, 'NOVEMBER 2025', (c.t - c.sh.start) / 0.35, 30);
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a3_hack:tv_hackers_wide', c => {     // tighter on the TV wall: the screens switch to a dark room
  BG.newsdesk(c.t); const k = clamp(c.since('hackers') / 0.4);
  for (let i = 0; i < 4; i++) mn_tv(i, (x, y, w, h) => { X.fillStyle = '#1b2a44'; X.fillRect(x, y, w, h); if (i < 3) txt(x + w / 2, y + h / 2, 'NEWS', 26, '#cfd6df'); if (k > i * 0.2) { X.save(); X.globalAlpha = clamp(k * 3 - i * 0.6); mn_darkRoom(x, y, w, h, c.t, 1); X.restore(); } });
  shadowAt(760, 570, 84); P('anchor', { x: 760, y: 570, s: 0.78, t: c.t, f: -1, look: -0.6, mouth: 'flat' });
  tag(420, 440, 'NOVEMBER 2025', (c.t - c.sh.start) / 0.35, 26);
}, { push: [1.3, 1.34], focus: [600, 300] });
def('a3_hack:tv_hackers', c => {          // close on one TV: faceless figures at keyboards in a dark room
  mn_newsSoft(1.6, 7, 0.4);
  tv(180, 130, 770, 430, (x, y, w, h) => mn_darkRoom(x, y, w, h, c.t, 3, clamp(c.since('turned') / 0.5)));
  tag(330, 600 - 20, 'REPORTED BY ANTHROPIC', (c.tc - 0.1) / 0.35, 30);
}, { push: [1.0, 1.03], focus: [600, 320] });
def('a3_hack:claude_weapon', c => {       // over a hacker's shoulder: a window titled CLAUDE turns red on "turned"; lines run on "automate"
  X.fillStyle = '#07090d'; X.fillRect(-200, -200, 1680, 1120);
  rr(150, 60, 900, 520, 14); fs('#1a1d24', 4); rr(170, 80, 860, 480, 6); X.fillStyle = '#0d1117'; X.fill();
  const red = clamp(c.since('turned') / 0.6), run = clamp(c.since('automate') / 1.4);
  const lines = ['', '', '', '', '', '', ''];
  chatWin(260, 120, 680, 400, 'CLAUDE', lines, 0.2 + 0.8 * run, { dark: 1, blur: 1, red: red > 0.4 });
  glow(600, 250, 420, red > 0 ? 'rgba(255,60,40,A)' : 'rgba(255,255,255,A)', red > 0 ? 0.45 * red : 0.06);
  otxt(600, 250, 'CLAUDE', 96, red > 0 ? lerpCol('#e8eef4', '#ff4a3a', red) : '#e8eef4', 'center', 10);
  glow(600, 320, 520, 'rgba(90,150,255,A)', 0.12 * (1 - red));
  silhouette(250, 860, 2.3, '#020304');
  tag(860, 600 - 20, 'REPORTED BY ANTHROPIC', 3, 24);
}, { push: [1.0, 1.05], focus: [600, 320] });
def('a3_hack:map_30', c => {              // a world map: thirty small buildings light red one by one
  BG.maps('world', c.t);
  const L = [[250, 280, 190, 120], [330, 520, 90, 140], [660, 250, 120, 90], [700, 470, 100, 140], [980, 300, 230, 130], [1120, 560, 90, 50]], P30 = [];
  for (let i = 0; P30.length < 30 && i < 400; i++) { const e = L[i % L.length], a = rnd(i * 3.1) * Math.PI * 2, r = Math.sqrt(rnd(i * 7.7)) * 0.7, x = e[0] + Math.cos(a) * e[2] * r, y = e[1] + Math.sin(a) * e[3] * r;
    if (x > 940 && y < 150) continue; if (P30.every(([px, py]) => Math.hypot(px - x, py - y) > 40)) P30.push([x, y]); }
  const lit = clamp((c.tc - 0.05) / 1.0) * 30;
  P30.forEach(([x, y], i) => { const on = clamp(lit - i); rr(x - 11, y - 20, 22, 24, 2); fs(on > 0 ? '#c0392b' : '#8a8f97', 2); poly([[x - 14, y - 18], [x, y - 30], [x + 14, y - 18]]); fs(on > 0 ? '#8a2a1f' : '#6b7079', 2);
    if (on > 0) glow(x, y - 10, 40, 'rgba(255,60,40,A)', 0.4 * on); });
  tag(640, 545, 'ABOUT 30 ORGANISATIONS', (c.tc - 0.1) / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_hack:badge', c => {               // a fake ID badge swings in on a lanyard: SECURITY RESEARCHER
  mn_newsSoft(1.5, 8, 0.55);
  const k = easeOutBack(clamp(c.tc / 0.5)), sw = Math.sin(c.t * 3) * 0.05 * (1 - clamp(c.tc / 2)), y = lerp(-300, 330, k);
  X.save(); X.translate(600, y); X.rotate(sw);
  line(-60, -420, 0, -190, 6, '#3c5a8a'); line(60, -420, 0, -190, 6, '#3c5a8a'); rr(-14, -196, 28, 20, 4); fs('#9aa3ad', 2.5);
  rr(-170, -180, 340, 420, 18); fs('#f4f6f8', 4); rr(-170, -180, 340, 70, 18); fs('#3a3f4a', 3); txt(0, -145, 'VISITOR', 30, '#fff');
  rr(-90, -95, 180, 170, 6); fs('#c9cdd4', 2.5); X.save(); X.beginPath(); X.rect(-90, -95, 180, 170); X.clip(); silhouette(0, 150, 0.95, '#5a5f6a'); X.restore();
  txt(0, 120, 'SECURITY', 40, INK); txt(0, 166, 'RESEARCHER', 40, INK); line(-110, 205, 110, 205, 3, '#9aa3ad'); X.restore();
  stamp(830, 420, 'FAKE', clamp(c.since('security') / 0.6) * 0.9, '#c0392b', 60);
}, { push: [1.0, 1.03], focus: [600, 330] });
def('a3_hack:doubt', c => {               // the newsroom: the newsreader turns to the TV; a question mark rises over it
  BG.newsdesk(c.t);
  for (let i = 0; i < 4; i++) mn_tv(i, (x, y, w, h) => mn_darkRoom(x, y, w, h, c.t, 1));
  shadowAt(760, 570, 84); P('anchor', { x: 760, y: 570, s: 0.78, t: c.t, f: -1, look: -0.7, mouth: 'flat' });
  const k = easeOutBack(clamp(c.since('not') / 0.5)), [tx, ty, tw2, th] = MN_TV[1];
  if (k > 0) { X.save(); X.translate(tx + tw2 / 2, ty + th / 2 + 10 - 10 * k); X.scale(k, k); circ(0, 0, 40); fs('#fbf7ee', 3.5); txt(0, 4, '?', 56, '#c0392b'); X.restore(); }
}, mn_cam(1.15, 1.18, 720, 340, 640, 330));
def('a3_hack:researcher', c => {          // a security researcher at a desk, slowly shaking their head
  mn_newsSoft(1.1, 4, 0.2);
  const t = c.tc, sh = t > 0.4 ? Math.sin((t - 0.4) * 5) * 0.7 * clamp((t - 0.4) / 0.3) * (1 - clamp((t - 2.4) / 0.5)) : 0;
  seated([['researcher', { x: 640, y: 560, s: 1.0, t: c.t, f: 0, look: sh, mouth: 'flat', elbow: 0.4, L: [590, 515], R: [690, 515] }]], () => {
    rr(330, 520, 620, 22, 5); fs('#c79a6b', 3); rr(350, 542, 580, 110, 4); fs('#a87e55', 3);
    rr(380, 462, 130, 56, 4); fs('#2b2f3a', 3); rr(386, 468, 118, 44, 2); X.fillStyle = '#9fc3dc'; X.fill(); rr(366, 514, 160, 8, 3); fs('#3a3f4a', 2); mug(850, 520, 1.0, c.t); });
  tag(640, 130, 'BITDEFENDER · SECURITY FIRM', c.since('bitdefender') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a3_hack:sceptic', c => {             // a sceptic card types on: "BOLD, SPECULATIVE CLAIMS" · BITDEFENDER
  mn_newsSoft(1.2, 8, 0.45);
  const a = clamp(c.tc / 0.2); X.save(); X.globalAlpha = a; rr(190, 180, 860, 260, 16); X.fillStyle = 'rgba(12,16,22,.92)'; X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,216,74,.7)'; X.stroke(); X.restore();
  quoteType(620, 290, '"BOLD, SPECULATIVE CLAIMS"', clamp((c.tc - 0.1) / 0.7), 64, '#ffffff', 820);
  if (c.tc > 0.85) txt(620, 380, '— BITDEFENDER RESEARCHER', 30, GOLD);
}, { push: [1.0, 1.04], focus: [620, 310] });
def('a3_hack:empty_folder', c => {        // an evidence folder opens: the pages inside are mostly blank
  mn_newsSoft(1.3, 8, 0.5); X.fillStyle = '#4a3a2e'; X.fillRect(-200, 470, 1680, 400); line(-200, 470, 1480, 470, 3);
  const k = ease(clamp((c.since('without') - 0.1) / 0.7));
  X.save(); X.translate(620, 420); rr(-260, -260, 520, 300, 8); fs('#d9b77a', 3);
  for (let i = 0; i < 3; i++) { X.save(); X.translate(-200 + i * 12 + k * (i - 1) * 120, -240 + i * 6 - k * 30); X.rotate(k * (i - 1) * 0.08); rr(0, 0, 380, 270, 3); fs('#fbfbf8', 2.5); if (i === 2) { line(30, 40, 250, 40, 4, '#b6bcc6'); line(30, 64, 180, 64, 4, '#b6bcc6'); } X.restore(); }
  X.save(); X.scale(1, lerp(1, -0.25, k)); rr(-260, -260, 520, 300, 8); fs('#e3c48b', 3); if (k < 0.5) txt(0, -110, 'EVIDENCE', 60, '#6b4f2a'); X.restore();
  rr(-260, 10, 520, 40, 6); fs('#d9b77a', 3); txt(0, 30, 'EVIDENCE', 30, '#6b4f2a'); X.restore();
  tag(250, 130, "BITDEFENDER'S VIEW", (c.tc - 0.1) / 0.35, 28);
}, { push: [1.0, 1.04], focus: [620, 330] });

// ================= a3_350 =================
function mn_flyPlanes(c, z = 1) {
  const p = (c.t - 441.2) / 1.6;
  mn_plane(lerp(1350, -150, p), 260 + Math.sin(p * 6) * 20, 0.9 * z, Math.PI + 0.1, '#eef6ea');
  mn_plane(lerp(1500, 0, p - 0.1), 330 + Math.sin(p * 5 + 1) * 24, 0.75 * z, Math.PI + 0.05, '#eef6ea');
}
def('a3_350:planes', c => {               // two paper-plane cheques fly over the trading floor; traders look up
  mn_floor(c, '$183B', 1, 'ANTHROPIC · VALUE'); mn_traders(c, 1, 1); mn_flyPlanes(c);
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a3_350:planes_close', c => {         // one paper plane glides right past the camera, the second behind it
  mn_floor(c, '$183B', 1, 'ANTHROPIC · VALUE'); mn_traders(c, 1, 1);
  const p = c.tc / 0.8; mn_plane(lerp(1500, 400, p), 300 + p * 30, 0.8, Math.PI + 0.12);
  X.save(); X.filter = 'blur(2px)'; mn_plane(lerp(1700, -500, p), lerp(200, 380, p), 3.4, Math.PI + 0.08); X.restore();
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a3_350:planes_land', c => {          // they land on a trading desk and unfold into cheques: MICROSOFT, then NVIDIA
  plBg('exchange_floor'); tradeBoard('', 1, { ticker: false }); const top = 418;
  const land = (x, t0, word, amt, who, dx) => { const f = clamp((c.tc - t0) / 0.45), tu = Math.max(c.since(word), c.tc - t0 - 0.5), open = ease(clamp(tu / 0.4));
    if (open <= 0) { mn_plane(lerp(x + dx, x, ease(f)), lerp(top - 220, top - 14, ease(f)), 0.42, Math.PI * (dx > 0 ? 1 : 0) + (1 - f) * 0.3 * Math.sign(dx)); return; }
    shadowAt(x, top + 2, 150 * open, 0.25);
    X.save(); X.translate(x, top); X.scale(1, open); cheque(0, -70 * 0.42, 0.42, amt, who); X.restore();
    tag(x, top - 105, amt + ' · ' + who, (tu - 0.15) / 0.35, 20); };
  land(590, 0, 'zzz', 'UP TO $5B', 'MICROSOFT', -300);
  land(810, 0.2, 'nvidia', 'UP TO $10B', 'NVIDIA', 300);
  tag(700, 470, 'UP TO $15B IN ALL', c.since('fifteen') / 0.35, 22);
}, mn_cam(1.75, 1.8, 700, 360, 640, 360));
def('a3_350:receipt_wide', c => {         // a long receipt curls out of a machine and runs across the floor; a trader steps back
  mn_floor(c, '$183B', 1, 'ANTHROPIC · VALUE');
  shadowAt(260, 588, 190, 0.3); rr(175, 450, 170, 138, 10); fs('#d9dde3', 3.5); rr(191, 466, 138, 24, 4); fs('#20242f', 2); txt(260, 540, 'MICROSOFT', 22, INK);
  const L = 60 + 560 * ease(clamp(c.tc / 1.5));
  X.beginPath(); X.moveTo(215, 474); X.quadraticCurveTo(375, 450, 355, 562); X.lineTo(355 + L, 562); X.lineTo(355 + L, 584); X.lineTo(328, 584); X.quadraticCurveTo(345, 490, 215, 484); X.closePath(); fs('#fbfbf8', 2.5);
  for (let x = 375; x < 335 + L; x += 26) line(x, 570, x + 12, 570, 2, '#b6bcc6');
  const back = clamp((c.tc - 0.6) / 0.5); shadowAt(1060 + back * 50, 590, 80);
  P('trader2', { x: 1060 + back * 50, y: 590, s: 0.85, t: c.t, f: -1, eyes: 'wide', mouth: back > 0 ? 'o' : 'smile', walk: back > 0 && back < 1 });
}, { push: [1.0, 1.03], focus: [640, 300] });
def('a3_350:azure', c => {                // a receipt prints out of the machine: $30,000,000,000 OF COMPUTING
  mn_floorSoft(1.2, 7, 0.3);
  const len = lerp(0.12, 0.55, ease(clamp((c.tc - 0.05) / 1.3))), s = 1.5, top = 175, jit = Math.sin(c.t * 60) * (len < 0.54 ? 1 : 0);
  receipt(560 + jit, top, s, len, ''); const bot = top + (60 + 400 * len) * s;
  if (c.since('thirty') > 0) { X.fillStyle = '#fbfbf8'; X.fillRect(560 - 126, bot - 118, 252, 92); txt(560, bot - 92, '$30,000,000,000', 32, INK); txt(560, bot - 50, 'OF COMPUTING', 26, '#3a3f4a'); }
  rr(380, 110, 360, 90, 12); fs('#d9dde3', 4); rr(410, 168, 300, 14, 4); fs('#20242f', 2); txt(560, 140, 'MICROSOFT', 30, INK);
  tag(900, 330, 'ANTHROPIC BUYS', (c.tc - 0.2) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [560, 360] });
def('a3_350:whisper', c => {              // by a pillar: two faceless figures lean in and whisper
  mn_floor(c, '$183B', 1, 'ANTHROPIC · VALUE');
  const lean = 0.1 * ease(clamp(c.tc / 0.5));
  for (const [x, r, col] of [[830, lean, '#2b2f3a'], [935, -lean * 0.5, '#3a3f4a']]) { shadowAt(x, 604, 70); X.save(); X.translate(x, 604); X.rotate(r); silhouette(0, 0, 0.78, col); X.restore(); }
  if (c.tc > 0.4) for (let i = 0; i < 3; i++) { const k = ((c.t * 1.4 + i / 3) % 1); X.save(); X.globalAlpha = 1 - k; X.beginPath(); X.arc(870 + k * 18, 450, 8 + i * 6, -0.8, 0.8); X.lineWidth = 3; X.strokeStyle = '#fbf7ee'; X.stroke(); X.restore(); }
  tag(880, 330, 'SOURCE CLOSE TO DEAL', c.since('person') / 0.35, 22);
}, mn_cam(1.5, 1.55, 880, 480, 640, 380));
def('a3_350:value_350', c => {            // close on the board: it flips to ~$350B; REPORTED
  const u = clamp((c.since('three') + 0.05) / 0.9);
  mn_floor(c, '~$350B', u, 'ANTHROPIC · NOVEMBER 2025');
  if (u >= 1) glow(710, 144, 360, 'rgba(255,216,74,A)', 0.16);
  tag(710, 268, 'REPORTED', (c.tc - 0.3) / 0.35, 20);
}, mn_cam(1.42, 1.5, 710, 150, 640, 330));

// ================= a4_card =================
def('a4_card:corridor_card', c => {       // the long grey corridor; a lone figure crosses the far end under the act card
  BG.corridor(c.t);
  const x = lerp(560, 720, clamp(c.tc / 3.4)); shadowAt(x, 382, 18); P('official', { x, y: 380, s: 0.2, t: c.t, f: 1, walk: true });
}, { push: [1.0, 1.1], focus: [640, 300] });
def('a4_card:pentagon_ext', c => {        // the five-sided building from above; cars move, cloud shadows drift
  mn_pentagonTop(c.t);
  tag(640, 572, 'THE PENTAGON', (c.since('pentagon') + 0.4) / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 330], cam: c => ({ rot: -0.02 + c.tc * 0.012 }) });

// ================= a4_seriesG =================
def('a4_seriesG:board_g', c => {          // the trading floor; the board still at the November value
  mn_floor(c, '~$350B', 1, 'ANTHROPIC · VALUE'); mn_traders(c, 0);
  tag(250, 470, 'FEBRUARY 2026', c.tc / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a4_seriesG:cheque_g2', c => {        // a cheque slides in on "thirty billion dollars more"
  mn_floorSoft(1.2, 7, 0.25); const k = ease(clamp(c.since('thirty') / 0.5));
  cheque(lerp(1500, 620, k), 330, 1.8, '$30,000,000,000', 'NEW INVESTORS', lerp(0.2, -0.03, k));
  if (k >= 1) glow(620, 326, 320, 'rgba(255,255,255,A)', 0.2 * (1 - clamp(c.since('thirty') - 0.5)));
}, { push: [1.0, 1.04], focus: [620, 330] });
def('a4_seriesG:value_380', c => {        // close on the board: it flips to $380B
  const u = clamp((c.since('three') + 0.1) / 0.9);
  mn_floor(c, '$380B', u, 'ANTHROPIC · FEBRUARY 2026');
  if (u >= 1) glow(710, 144, 360, 'rgba(255,216,74,A)', 0.16);
}, mn_cam(1.42, 1.5, 710, 150, 640, 330));
def('a4_seriesG:ten_towers', c => {       // ten tall towers; eight light up one after another
  sky('#8fc0ea', '#e3f0fb'); X.fillStyle = '#7d8794'; X.fillRect(-200, 560, 1680, 400); line(-200, 560, 1480, 560, 3);
  const order = [0, 4, 8, 2, 6, 9, 1, 5], lit = clamp(c.since('eight', 468.5) / 1.7) * 8;
  for (let i = 0; i < 10; i++) { const x = 78 + i * 116, h = 300 + rnd(i * 4.3) * 90, w = 92, top = 560 - h, on = clamp(lit - order.indexOf(i)) * (order.includes(i) ? 1 : 0);
    rr(x, top, w, h + 6, 3); fs(on > 0 ? '#4a5a72' : '#3a4352', 3); rr(x + 30, top - 18, 32, 18, 2); fs('#3a4352', 2.5);
    for (let r = 0; r < Math.floor((h - 30) / 30); r++) for (let k = 0; k < 3; k++) { rr(x + 12 + k * 26, top + 16 + r * 30, 16, 16, 2); X.fillStyle = on > 0 ? `rgba(255,216,106,${0.4 + 0.6 * on})` : '#2b3240'; X.fill(); }
    if (on > 0) glow(x + w / 2, top + h / 2, 160, 'rgba(255,210,90,A)', 0.25 * on); }
  tag(330, 110, 'TOP 10 US COMPANIES', (c.tc - 0.1) / 0.35, 26);
  tag(640, 600 - 10, "ANTHROPIC'S FIGURES", (c.tc - 0.3) / 0.35, 28);
  tag(700, 110, '8 OF 10', (c.since('eight', 468.5) - 1.8) / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a4_seriesG:tag_compare', c => {      // the old $18 BILLION tag beside the new one, tiny
  mn_floorSoft(1.15, 7, 0.25);
  const k = easeOutBack(clamp(c.tc / 0.6)), sw = Math.sin(c.t * 1.5) * 0.04, old = lerp(1.0, 0.62, ease(clamp(c.since('twenty') / 0.6)));
  priceTag(760, lerp(-300, 330, k), 2.1, '$380 BILLION', sw, '#f6e7b8', 300);
  priceTag(220, 420, old, '$18 BILLION', -sw, '#e8e2d3', 300 + (1 - old) * 120);
  tag(220, 420 + 85 * old + 30, 'TWO YEARS BEFORE', (c.tc - 0.2) / 0.35, 20);
  tag(760, 540, 'MORE THAN 20 TIMES', c.since('twenty') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 360] });

// ================= a4_rsp =================
function mn_pledge(fadeLift = 0, long = 0, lines = MN_LINES) { const { x, y, s } = MN_PL; pledgeFrame(x, y, s, lines, 0, long); }
def('a4_rsp:pledge_wall', c => {          // the framed pledge on the office pillar; a seal pops onto it on "promise"
  BG.office(c.t); mn_pledge();
  const { x, y, s } = MN_PL, g = ((c.tc * 0.5) % 1);
  X.save(); X.beginPath(); X.rect(x - 132 * s, y - 92 * s, 264 * s, 184 * s); X.clip(); X.globalAlpha = 0.35; poly([[x - 160 * s + g * 360 * s, y - 100 * s], [x - 120 * s + g * 360 * s, y - 100 * s], [x - 170 * s + g * 360 * s, y + 100 * s], [x - 210 * s + g * 360 * s, y + 100 * s]]); X.fillStyle = '#fff'; X.fill(); X.restore();
  const k = easeOutBack(clamp(c.since('promise') / 0.35)); if (k > 0) { X.save(); X.translate(x + 105 * s, y + 70 * s); X.scale(k, k); circ(0, 0, 9); fs('#c0392b', 1.5); X.restore(); }
  tag(x - 62, y - 34, '2023', (c.tc - 0.1) / 0.35, 11);
}, mn_cam(2.95, 3.05, MN_PL.x, MN_PL.y + 10, 640, 330));
def('a4_rsp:pledge_cu', c => {            // the pledge's first line, close; it underlines on "never train"
  plBg('open_office', 3, MN_PL.x, MN_PL.y, 6, 0.05, 600, 330);
  pledgeFrame(600, 330, 2.3, MN_LINES, 0, 0);
  const k = ease(clamp(c.since('never') / 0.8)); if (k > 0) { line(600 - 190, 330 + (-110 + 50 + 36 + 18) * 2.3, 600 - 190 + 380 * k, 330 + (-110 + 50 + 36 + 18) * 2.3, 6, '#c0392b');
    line(600 - 150, 330 + (-110 + 50 + 72 + 18) * 2.3, 600 - 150 + 300 * k, 330 + (-110 + 50 + 72 + 18) * 2.3, 6, '#c0392b'); }
}, { push: [1.0, 1.05], focus: [600, 330] });
def('a4_rsp:checklist', c => {            // a checklist: each box ticks; only then does the training lever unlock
  mn_officeSoft(1.3, 7, 0.2);
  rr(190, 110, 440, 470, 14); fs('#c49a62', 4); rr(215, 140, 390, 425, 4); fs('#fbfbf8', 3); rr(345, 96, 130, 34, 8); fs('#8a8f97', 3);
  txt(410, 180, 'BEFORE TRAINING', 30, INK);
  const items = ['RISKS TESTED', 'SAFEGUARDS READY', 'SHOWN IN ADVANCE'], ticks = clamp((c.tc - 0.3) / 1.8) * 3;
  items.forEach((it, i) => { const y = 260 + i * 95; rr(240, y - 24, 48, 48, 6); fs('#fff', 3); txt(310, y, it, 28, INK, 'left');
    const k = clamp(ticks - i); if (k > 0) { X.save(); X.beginPath(); X.rect(230, y - 40, 70 * k, 80); X.clip(); X.beginPath(); X.moveTo(248, y); X.lineTo(262, y + 16); X.lineTo(292, y - 26); X.lineWidth = 7; X.strokeStyle = '#2e8b57'; X.stroke(); X.restore(); } });
  shadowAt(900, 560, 200, 0.3);
  mn_lever(900, 540, 1.0, ticks >= 3 ? 0.6 + clamp((c.tc - 2.0) / 0.3) * 0.4 : 0, c.t);
}, { push: [1.0, 1.04], focus: [620, 360] });
def('a4_rsp:pledge_down', c => {          // the frame is hoisted off the pillar on two wires from above
  BG.office(c.t); const { x, y, s } = MN_PL, k = ease(clamp((c.tc - 0.15) / 0.8));
  mn_emptySpot(clamp(k * 3));
  const fx = x, fy = y - k * 48;
  for (const d of [-1, 1]) line(fx + d * 120 * s, fy - 110 * s, fx + d * 60 * s, -120, 1.4, '#3a3f4a');
  pledgeFrame(fx, fy, s, MN_LINES, 0, 0);
  tag(x - 140, y + 75, 'FEBRUARY 25, 2026', (c.tc) / 0.35, 14);
}, mn_cam(2.4, 2.45, 1020, MN_PL.y + 30, 640, 330));
def('a4_rsp:time_page2', c => {           // a news-magazine page slides in; tag TIME
  mn_officeSoft(1.3, 7, 0.25);
  const k = ease(clamp(c.tc / 0.6)); magazine(lerp(-300, 560, k), 320, 1.2, 'TIME', 'NEWS MAGAZINE', lerp(-0.3, -0.04, k), 'THE SAFETY PLEDGE');
  const g = clamp(c.since('gone') / 0.4); if (g > 0) { X.save(); X.translate(lerp(-300, 560, k), 320); X.rotate(-0.04); X.scale(1.2, 1.2); X.globalAlpha = g; rr(-110, -88, 220, 150, 3); fs('#c9cdd4', 2); rr(-50, -66, 100, 106, 3); X.lineWidth = 5; X.strokeStyle = '#8a6a3a'; X.setLineDash([8, 6]); X.stroke(); X.setLineDash([]); X.restore(); }
  tag(900, 230, 'TIME', (c.tc - 0.2) / 0.35, 36);
}, { push: [1.0, 1.04], focus: [600, 340] });
def('a4_rsp:kaplan', c => {               // Jared Kaplan in the aisle, looking up at the empty spot on the pillar
  BG.office(c.t); mn_emptySpot(1);
  shadowAt(780, 472, 56); P('kaplan', { x: 780, y: 472, s: 0.6, t: c.t, f: 1, look: 0.7, mouth: 'flat' });
  tag(610, 300, 'JARED KAPLAN, CO-FOUNDER', c.tc / 0.35, 18);
}, mn_cam(1.4, 1.44, 828, 330, 640, 360));
def('a4_rsp:quote_kaplan', c => {         // close on Kaplan, calm, a small nod; the engine's quote card covers the lower frame
  mn_officeSoft(1.8, 6, 0.1, MN_PL.x - 200, 300);
  seated([['kaplan', { x: 640, y: 470, s: 1.2, t: c.t, f: 0, pose: c.tc > 0.3 ? 'nod' : 'stand', mouth: 'flat', elbow: 0.4, L: [570, 400], R: [710, 400] }]], () => {
    rr(240, 396, 800, 22, 5); fs('#c79a6b', 3); rr(260, 418, 760, 320, 4); fs('#a87e55', 3); mug(880, 396, 1.1, c.t); });
}, { push: [1.0, 1.03], focus: [640, 260] });
def('a4_rsp:runners', c => {              // through the window: runners stream past on a track
  BG.office(c.t); const [wx, wy, ww, wh] = OFFICE.win;
  X.save(); X.beginPath(); X.rect(wx, wy, ww, wh); X.clip();
  rr(wx - 10, 300, ww + 20, 60, 0); fs('#c0503c', 2); for (let i = 0; i < 3; i++) line(wx, 315 + i * 15, wx + ww, 315 + i * 15, 2, 'rgba(255,255,255,.7)');
  const looks = ['staff', 'staff2', 'staff3', 'staff4', 'staff5', 'trader', 'analyst2'];
  for (let i = 0; i < 7; i++) { const x = wx - 60 + ((c.t * 210 + i * 150) % (ww + 140)), y = 318 + (i % 3) * 14; P(looks[i], { x, y, s: 0.27, t: c.t, f: 1, walk: true, lean: 0.25, mouth: 'flat' }); }
  X.restore();
  tag(560, 130, 'COMPETITORS', (c.since('competitors') + 0.1) / 0.35, 30);
}, { push: [1.0, 1.03], focus: [600, 300] });
def('a4_rsp:new_frame', c => {            // a longer, rewritten pledge goes up where the old one hung
  BG.office(c.t); mn_emptySpot(1);
  const k = ease(clamp(c.tc / 0.45)), { x, y, s } = MN_PL;
  pledgeFrame(x, y + 70 * s + (1 - k) * 40, s, ['OUR SAFETY POLICY', 'REWRITTEN', 'FEBRUARY 2026'], 0, 1);
}, mn_cam(2.5, 2.55, 1025, MN_PL.y + 30, 640, 260));

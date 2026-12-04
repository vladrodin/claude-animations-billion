// a1_found.js — ACT I: the 2020 lab (a1_card, a1_dario, a1_leave), Anthropic's new office (a1_found, a1_seriesA), the crypto exchange (a1_seriesB).
// Prefix fd_. Places from the kit only (BG.lab night, BG.office, BG.crypto). Co-founders = FOUNDERS; Dario = 'dario' look (2020-2022).
// Sam Bankman-Fried is ALWAYS the kit faceless() silhouette (fd_shadowMan), his reaching arm drawn in the same colour. Real people never talk (mouths smile / flat).

// ---------- shared helpers ----------
function fd_scr(fn) { X.save(); X.setTransform(SC, 0, 0, SC, 0, 0); fn(); X.restore(); }   // draw in screen units (tags stay crisp, outside the push)
function fd_soften(px = 6, dim = 0) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.filter = `blur(${px}px)`; X.drawImage(C, 0, 0); X.restore(); if (dim) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(0,0,0,${dim})`; X.fillRect(0, 0, C.width, C.height); X.restore(); } }
function fd_marker(ang = -0.7, s = 1) { return (hx, hy) => { X.save(); X.translate(hx, hy); X.rotate(ang); X.scale(s, s); rr(-5, -34, 10, 40, 3); fs('#2b6cb0', 2.5); rr(-5, -34, 10, 9, 2); fs('#1b3f6e', 2); X.restore(); }; }
function fd_pen(x, y, ang = 0.6, s = 1) { X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); poly([[0, 0], [-6, -16], [6, -16]]); fs('#e8e2d3', 2); rr(-7, -110, 14, 96, 5); fs('#2b2f3a', 2.5); rr(-7, -110, 14, 20, 4); fs(GOLD, 2); X.restore(); }
function fd_hand(x, y, s = 1) { circ(x, y, 9 * s); fs(FIG.HEAD, 2.5); }
// a person carrying a box in both arms (box in front of the chest, hands on its sides)
function fd_carry(k, x, y, s, t, f = 0, walk = false, o = {}) {
  const bx = x + (f || 0) * 16 * s, by = y - 132 * s;
  P(k, { x, y, s, t, f, walk, L: [bx - 40 * s, by + 4 * s], R: [bx + 40 * s, by + 4 * s], eyes: o.eyes, mouth: o.mouth ?? 'flat', look: o.look });
  boxCarry(bx, by, s); fd_hand(bx - 42 * s, by + 4 * s, s); fd_hand(bx + 42 * s, by + 4 * s, s);
}
function fd_bag(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-34, 0); X.quadraticCurveTo(-46, -40, -18, -58); X.lineTo(18, -58); X.quadraticCurveTo(46, -40, 34, 0); X.closePath(); fs('#c9a86a', 3);
  rr(-20, -70, 40, 14, 5); fs('#a8874a', 2.5); txt(0, -26, '$', 34, '#5a4210'); X.restore(); }
function fd_globe(x, y, r = 26) { circ(x, y - r, r); fs('#5fa8d3', 3); X.save(); circ(x, y - r, r); X.clip(); for (const [dx, dy, a, b] of [[-8, -8, 12, 8], [10, 6, 9, 12], [-12, 12, 7, 5]]) { ell(x + dx * r / 26, y - r + dy * r / 26, a * r / 26, b * r / 26); fs('#7bc47f', 0); } X.restore(); circ(x, y - r, r); fs(null, 3); }
// the cheque with a different payee (the kit cheque always prints PAY TO: ANTHROPIC)
function fd_cheque(x, y, s, amount, payer, rot, to) { cheque(x, y, s, amount, payer, rot); if (!to) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-190, -80, 380, 30, 8); fs('#bcd9b0', 3); txt(-170, -65, 'PAY TO: ' + to, 16, '#2d5a3a', 'left'); X.restore(); }
// a cheque lying flat on a table (squashed in depth)
function fd_flatCheque(x, y, s, amount, payer, to) { X.save(); X.translate(x, y); X.scale(1, 0.5); fd_cheque(0, 0, s, amount, payer, 0, to); X.restore(); }
// a little loose bill
function fd_bill(x, y, rot, s = 1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-20, -10, 40, 20, 2); fs('#8fc27a', 2); circ(0, 0, 5); fs('#d8ecc8', 1.5); X.restore(); }

// ---------- the lab (2020, night) ----------
// The whiteboard group is drawn in its own frame (Dario s 1.0 beside a low board) and scaled 0.86 about the floor point (520, 610) into the room.
// RULE sits at the board's top-right, below Dario's head and within his reach (big heads, short arms).
const FD_G = { ox: 520, oy: 610, k: 0.86 }, FD_WB = { x: 280, y: 395, w: 510, h: 195 }, FD_D = { x: 820, s: 1.0 };
function fd_grp(fn) { X.save(); X.translate(FD_G.ox, FD_G.oy); X.scale(FD_G.k, FD_G.k); X.translate(-FD_G.ox, -FD_G.oy); fn(); X.restore(); }
const fd_gw = (x, y) => [FD_G.ox + (x - FD_G.ox) * FD_G.k, FD_G.oy + (y - FD_G.oy) * FD_G.k];   // group -> world point
const FD_LINE = [[470,568], [498,564], [526,559], [553,551], [581,540], [609,523], [636,499], [664,463], [692,412]];   // owner 25 Nov: the curve stays inside the board (tip at the top-right, under RULE)
// st: bars [data 0..1, compute 0..1], rule 0..1 (letters), under 0..1, line 0..1
function fd_board(st = {}) { const { x, y, w, h } = FD_WB;
  for (const [a, b] of [[x + 20, x + 4], [x + w - 20, x + w - 4]]) { line(a, y + h, b, 606, 7, '#8a8f97'); circ(b, 604, 7); fs('#2b2f3a', 2); }
  whiteboard(x, y, w, h, () => {
    if (!st.bars) return; const bars = st.bars;
    [['DATA', 320, '#3a9e8f'], ['COMPUTE', 395, '#e8862a']].forEach(([lab, bx, col], i) => { const hh = 6 + 109 * ease(bars[i]); rr(bx, 568 - hh, 50, hh, 3); fs(col, 2.5); txt(bx + 25, 580, lab, 14, INK); });
    line(306, 568, 460, 568, 2.5, '#6b7280');
    if (st.rule > 0) { X.save(); X.beginPath(); X.rect(708, 395, 66 * clamp(st.rule), 45); X.clip(); txt(740, 420, 'RULE', 32, '#c0392b'); X.restore(); }
    if (st.under > 0) line(710, 440, lerp(710, 770, clamp(st.under)), 440, 4, '#c0392b');
  });
  if (st.line > 0) { const n = FD_LINE.length - 1, u = clamp(st.line) * n, k = Math.floor(u), f = u - k; X.beginPath(); X.moveTo(...FD_LINE[0]);
    for (let i = 1; i <= Math.min(k, n); i++) X.lineTo(...FD_LINE[i]); let tip = FD_LINE[Math.min(k, n)];
    if (k < n) { tip = [lerp(FD_LINE[k][0], FD_LINE[k + 1][0], f), lerp(FD_LINE[k][1], FD_LINE[k + 1][1], f)]; X.lineTo(...tip); }
    X.lineWidth = 6; X.strokeStyle = '#2b6cb0'; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
    const p = FD_LINE[Math.max(0, Math.min(k, n - 1))], a = Math.atan2(tip[1] - p[1], tip[0] - p[0]);
    X.save(); X.translate(...tip); X.rotate(a); poly([[8, 0], [-12, -10], [-12, 10]]); fs('#2b6cb0', 2); X.restore(); } }
const FD_DONE = { bars: [1, 1], rule: 1, under: 1, line: 1 };
// Dario beside the board (group frame): o = {x, t, f, look, eyes, mouth, R, walk}
function fd_boardDario(o) { const x = o.x ?? FD_D.x; shadowAt(x, 610, 110); P('dario', { x, y: 610, s: FD_D.s, t: o.t, f: o.f ?? -1, look: o.look, eyes: o.eyes, mouth: o.mouth ?? 'flat', R: o.R, walk: o.walk, holdR: fd_marker(-0.7, FD_D.s) }); }
// the lab with the board (and optionally Dario at it)
function fd_lab(t, st, dario) { BG.lab(t); fd_grp(() => { fd_board(st); if (dario) fd_boardDario({ t, ...dario }); }); }
// Dario's desk close-up: a desk in the foreground with two screens; he sits behind it
function fd_desk(t, o = {}) { const x = 700, y = 560, s = 0.95, look = o.look ?? -0.6;
  const chin = o.chin === false ? null : [x + look * 13 + 4, 426];
  seated([['dario', { x, y, s, t, look, eyes: o.eyes, mouth: o.mouth ?? 'flat', R: chin, L: [x - 52, 506], elbow: 0.4 }]], () => {
    for (const mx of [420, 840]) monitor(mx, 372, 175, 100, '#0f1a26', (sx, sy, sw, sh) => { X.fillStyle = 'rgba(120,190,255,.12)'; X.fillRect(sx, sy, sw, sh);
      for (let i = 0; i < 7; i++) { const yy = sy + 10 + ((i * 13 + twos(t) * 30) % (sh - 10)); line(sx + 8, yy, sx + 8 + 30 + rnd(i + mx + Math.floor(twos(t) * 2)) * (sw - 60), yy, 4, i % 3 ? '#7fc4ff' : '#7bed9f'); } });
    for (const mx of [507, 927]) glow(mx, 420, 130, 'rgba(120,190,255,A)', 0.2);
    rr(370, 500, 660, 22, 5); fs('#6b5844', 3); rr(392, 522, 616, 60, 4); fs('#54442f', 3); mug(560, 500, 0.9, t);
  });
}

// ---------- a1_card ----------
def('a1_card:lab_card', c => {           // the dark lab, one desk lamp; screens breathe; the act card drops in (engine)
  BG.lab(c.t); glow(LAB.lamp[0] - 20, LAB.lamp[1] - 30, 190, 'rgba(255,210,120,A)', 0.12 + 0.06 * Math.sin(c.t * 2.4));
}, { push: [1.0, 1.05], focus: [640, 360] });

// ---------- a1_dario ----------
def('a1_dario:lab_desk', c => {          // Dario at his desk of screens, chin on fist; tag 2020
  BG.lab(c.t); fd_soften(5, 0.15); fd_desk(c.t, { look: -0.6 + 0.08 * Math.sin(c.t * 0.9) });
  fd_scr(() => tag(210, 150, '2020', c.since('2020') / 0.35, 34));
}, { push: [1.22, 1.3], focus: [700, 430] });
def('a1_dario:name_tag', c => {          // close: he turns to us; DARIO AMODEI, then VP OF RESEARCH
  const u = ease(clamp((c.tc - 0.2) / 0.35)); BG.lab(c.t); fd_soften(7, 0.2);
  fd_desk(c.t, { look: lerp(-0.6, 0, u), chin: u < 0.5 });
  fd_scr(() => { tag(300, 110, 'DARIO AMODEI', (c.tc - 0.45) / 0.35, 34); tag(300, 176, 'VP OF RESEARCH', c.since('vice') / 0.35, 28); });
}, { push: [1.55, 1.6], focus: [700, 507] });
def('a1_dario:gpt_screen', c => {        // a screen writes on its own, faster and faster
  BG.lab(c.t); fd_soften(9, 0.35);
  const words = 'once upon a time a small program read every book it could find and then it began to write by itself one word after another sentence after sentence like a person would write a story a letter a poem an essay a recipe a joke and then more';
  rr(170, 140, 940, 470, 18); fs('#22252c', 5); rr(196, 166, 888, 390, 6); fs('#0f1622', 3); txt(640, 584, 'GPT-3', 26, '#9aa3ad');
  glow(640, 316, 520, 'rgba(120,190,255,A)', 0.18);
  const n = Math.floor(14 * c.tc + 26 * c.tc * c.tc), shown = words.slice(0, n); X.save(); X.beginPath(); X.rect(196, 166, 888, 390); X.clip();
  X.font = '30px Hand'; const lines = []; let l = ''; for (const w of shown.split(' ')) { if (X.measureText(l + ' ' + w).width > 720 && l) { lines.push(l); l = w; } else l = l ? l + ' ' + w : w; } lines.push(l);
  const off = Math.max(0, lines.length - 8) * 44; lines.forEach((ln, i) => txt(226, 206 + i * 44 - off, ln, 30, '#cfe6ff', 'left', 'Hand'));
  const last = lines[lines.length - 1]; X.font = '30px Hand'; if (Math.floor(c.t * 4) % 2 === 0) { rr(226 + X.measureText(last).width + 6, 192 + (lines.length - 1) * 44 - off, 14, 28, 2); X.fillStyle = '#cfe6ff'; X.fill(); }
  X.restore();
}, { push: [1.0, 1.05], focus: [640, 370] });
def('a1_dario:whiteboard', c => {        // the board: DATA and COMPUTE bars start to grow; Dario watches, marker in hand
  const g = 0.35 * ease(clamp(c.tc / 1.0)); fd_lab(c.t, { bars: [g, g * 0.9] }, { look: -1 });
}, { push: [1.52, 1.58], focus: [560, 720] });
def('a1_dario:rule_card', c => {         // close: Dario writes RULE at the top of the board and underlines it
  const ur = clamp((c.tc - 0.15) / 1.1), uu = clamp((c.tc - 1.35) / 0.45), st = { bars: [0.35, 0.32], rule: ur, under: uu };
  const tip = uu > 0 ? [lerp(710, 770, uu), 440] : [712 + 56 * ur, 420 + Math.sin(ur * 20) * 9];
  const done = c.tc > 1.9, R = done ? null : [tip[0] + 22, tip[1] + 26];
  fd_lab(c.t, st, { R, look: -1, eyes: 'down' });
}, { push: [1.82, 1.88], focus: [535, 609] });   // owner 25 Nov: whole board + Dario in frame, board above the subtitles
def('a1_dario:bars_grow', c => {         // close: the DATA bar shoots up on "data", the COMPUTE bar on "computing"
  const a = easeOutBack(clamp(c.since('data') / 0.5)), b = easeOutBack(clamp(c.since('computing') / 0.5));
  fd_lab(c.t, { bars: [lerp(0.35, 1, a), lerp(0.32, 1, b)], rule: 1, under: 1 });
  for (const [x, s] of [[345, c.since('data')], [420, c.since('computing')]]) if (s > 0 && s < 0.6) { const [wx, wy] = fd_gw(x, 446); X.save(); X.globalAlpha = 1 - s / 0.6; for (let i = 0; i < 3; i++) line(wx - 14 + i * 14, wy - 14 - s * 30, wx - 14 + i * 14, wy - 30 - s * 30, 3, '#ffd84a'); X.restore(); }
}, { push: [2.52, 2.6], focus: [463, 610] });   // whole board in frame (board only, Dario out of shot)
def('a1_dario:line_up', c => {           // close: a line climbs up the board and off the top on "better"
  const u = clamp(c.tc / Math.max(0.3, c.w('better') - c.start + 0.25));
  fd_lab(c.t, { ...FD_DONE, line: ease(u) });
}, { push: [1.78, 1.84], focus: [399, 733] });
def('a1_dario:worried', c => {           // close: Dario steps back from the board, brow down, marker in hand
  const u = ease(clamp(c.tc / 0.6)); fd_lab(c.t, FD_DONE, { x: lerp(FD_D.x, FD_D.x + 70, u), walk: c.tc < 0.7, look: -1, eyes: 'down' });
  const [hx, hy] = fd_gw(lerp(FD_D.x, FD_D.x + 70, u) + 46, 350); sweat(hx, hy, 0.9, c.t);
}, { push: [1.95, 2.0], focus: [552, 610] });   // whole board + Dario stepping back
def('a1_dario:cash_rain', c => {         // wide: bills flutter down past the lab window; Dario watches them fall
  fd_lab(c.t, FD_DONE); const [wx, wy, ww, wh] = LAB.win, k = clamp(c.tc / 0.5);
  X.save(); X.beginPath(); X.rect(wx, wy, ww, wh); X.clip();
  for (let i = 0; i < 46; i++) { if (rnd(i + 7) > k) continue; const sp = 90 + rnd(i + 3) * 70, y = wy - 30 + ((c.t * sp + rnd(i + 11) * (wh + 60)) % (wh + 60)), x = wx + rnd(i) * ww + Math.sin(twos(c.t) * 3 + i) * 22;
    fd_bill(x, y, Math.sin(twos(c.t) * 4 + i) * 0.9, 0.8 + rnd(i + 5) * 0.3); } X.restore();
  shadowAt(930, 600, 80); P('dario', { x: 930, y: 600, s: 0.78, t: c.t, f: -1, look: -1, mouth: 'flat' });
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a1_dario:cheque', c => {            // insert: a giant cheque slides across a table: $1,000,000,000, tag MICROSOFT
  X.fillStyle = '#8a6440'; X.fillRect(-100, -100, 1480, 920); for (let i = 0; i < 14; i++) line(-100, 30 + i * 52 + Math.sin(i) * 6, 1380, 40 + i * 52, 2, 'rgba(60,35,15,.35)');
  const u = ease(clamp(c.since('microsoft') / 0.5)), x = lerp(-300, 640, u), rot = lerp(-0.25, -0.04, u);
  X.save(); X.globalAlpha = 0.3; X.fillStyle = '#000'; X.translate(x + 14, 372); X.rotate(rot); rr(-285, -120, 570, 240, 12); X.fill(); X.restore();
  fd_cheque(x, 352, 1.5, '$1,000,000,000', 'MICROSOFT', rot, 'OPENAI');
  if (u < 1) { const hx = x - 300; fd_hand(hx, 360, 2.4); }
  tag(640, 100, 'MICROSOFT', c.since('microsoft') / 0.35 - 1, 40); tag(980, 560, '2019', c.tc / 0.35, 28);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a1_dario:dario_window', c => {      // Dario at the night window, arms folded; he glances out on "sell"
  fd_lab(c.t, FD_DONE); const lk = c.since('sell') > 0 && c.since('sell') < 0.9 ? 0.7 : 0;
  shadowAt(860, 596, 90); P('dario', { x: 860, y: 596, s: 0.86, t: c.t, pose: 'arms', look: lk, eyes: 'down', mouth: 'flat' });
}, { push: [1.5, 1.55], focus: [658, 631] });   // whole board in frame beside him, above the subtitles
def('a1_dario:scale_tip', c => {         // a coin bag drops on one pan; the small SAFETY tag flies up off the other
  BG.lab(c.t); fd_soften(8, 0.3); rr(140, 540, 1000, 24, 6); fs('#6b5844', 3); rr(160, 564, 960, 50, 4); fs('#54442f', 3);
  const d = clamp(c.tc / 0.28), land = d >= 1, tilt = land ? -lerp(0, 1, easeOutBack(clamp((c.tc - 0.28) / 0.45))) : 0;
  balance(640, 390, 1.15, tilt, (x, y) => { const yy = land ? y : lerp(y - 320, y, d * d); fd_bag(x, yy, 1.1); }, (x, y) => { if (!land || c.tc < 0.4) { rr(x - 46, y - 30, 92, 30, 5); fs('#fbf7ee', 2.5); txt(x, y - 15, 'SAFETY', 18, INK); } });
  if (land && c.tc >= 0.4) { const f = clamp((c.tc - 0.4) / 0.8), x = lerp(640 + 165, 900, f), y = lerp(400 - 100 + Math.sin(-0.28) * -170 + 30, 160, ease(f));
    X.save(); X.translate(x, y); X.rotate(f * 0.6); rr(-58, -20, 116, 40, 6); fs('#fbf7ee', 3); txt(0, 1, 'SAFETY', 24, INK); X.restore(); }
  if (c.tc > 0.26 && c.tc < 0.5) { X.save(); X.globalAlpha = 1 - (c.tc - 0.26) / 0.24; for (const k of [-1, 1]) line(470 + k * 40, 330, 470 + k * 70, 312, 4, '#fff'); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 380] });

// ---------- a1_leave ----------
const FD_ORDER = ['staff', 'daniela', 'staff3', 'dario', 'staff4', 'kaplan', 'staff5'];
def('a1_leave:boxes', c => {             // seven desks, seven people pack boxes at once; tag LATE 2020
  BG.lab(c.t); const q = twos(c.t);
  FD_ORDER.forEach((k, i) => { const x = 130 + i * 170, y = 590, s = 0.6, bx = x + 34, dip = Math.abs(Math.sin(q * 5 + i * 1.3));
    P(k, { x, y, s, t: c.t, eyes: 'down', mouth: 'flat' });
    rr(x - 74, 520, 148, 16, 4); fs('#6b5844', 3); rr(x - 66, 536, 132, 70, 3); fs('#54442f', 3); shadowAt(x, 608, 150, 0.25);
    boxCarry(bx, 500, 0.62); if (i % 2) mug(x - 44, 520, 0.6, c.t); else paperSheet(x - 40, 512, 34, 16, 0.2, 1);
    const item = [bx, 452 + dip * 34]; rr(item[0] - 10, item[1] - 12, 20, 18, 3); fs(['#e8e2d3', '#7fc4ff', '#ffd84a', '#c0504d'][i % 4], 2);
    P(k, { x, y, s, t: c.t, only: 'arms', R: [item[0], item[1] + 6] }); });
  fd_scr(() => tag(1060, 170, 'LATE 2020', c.since('late') / 0.35, 30));
}, { push: [1.0, 1.04], focus: [640, 470] });
def('a1_leave:walk_out', c => {          // they walk out in a line toward the door, boxes in arms; Dario last
  BG.lab(c.t); const q = twos(c.tc); const order = ['daniela', 'staff', 'staff3', 'staff4', 'kaplan', 'staff5', 'dario'];
  order.forEach((k, i) => { const x = 560 + i * 115 - q * 230; if (x < -80) return; shadowAt(x, 604, 80); fd_carry(k, x, 604, 0.7, c.t, -1, true, { eyes: k === 'dario' ? 'down' : 'dot' }); });
}, { push: [1.0, 1.03], focus: [500, 420] });
def('a1_leave:mag_cover', c => {         // insert: a business magazine drops onto a desk; tag FORTUNE · BUSINESS MAGAZINE
  X.fillStyle = '#6b5844'; X.fillRect(-100, -100, 1480, 920); for (let i = 0; i < 12; i++) line(-100, 40 + i * 60, 1380, 46 + i * 60 + Math.sin(i) * 8, 2, 'rgba(40,25,10,.35)');
  mug(1060, 560, 1.6, c.t); fd_pen(240, 520, 1.2, 1.1);
  const d = clamp(c.tc / 0.3), s = lerp(1.6, 1.05, d * d), rot = lerp(0.2, -0.05, d);
  X.save(); X.globalAlpha = 0.35 * d; X.fillStyle = '#000'; X.translate(652, 412); X.rotate(rot); rr(-136 * s, -176 * s, 272 * s, 352 * s, 6); X.fill(); X.restore();
  magazine(640, 400, s, 'FORTUNE', '', rot);
  if (d >= 1 && c.tc < 0.55) { X.save(); X.globalAlpha = 1 - (c.tc - 0.3) / 0.25; for (const k of [-1, 1]) { line(640 + k * 170, 560, 640 + k * 210, 590, 4, '#f4efe6'); line(640 + k * 175, 240, 640 + k * 215, 215, 4, '#f4efe6'); } X.restore(); }
  tag(640, 118, 'FORTUNE · BUSINESS MAGAZINE', (c.tc - 0.35) / 0.35, 34);
}, { push: [1.0, 1.03], focus: [640, 380] });
def('a1_leave:lift', c => {              // the seven squeeze into a lift with their boxes; the doors slide shut
  X.fillStyle = '#2c2a30'; X.fillRect(-100, -100, 1480, 920); X.fillStyle = '#3a3532'; X.fillRect(-100, 600, 1480, 300); line(-100, 600, 1380, 600, 3);
  rr(330, 90, 620, 520, 6); fs('#8a8f97', 5); X.fillStyle = '#e9dcb8'; X.fillRect(350, 110, 580, 490); glow(640, 150, 420, 'rgba(255,230,170,A)', 0.35);
  rr(560, 40, 160, 40, 6); fs('#111', 3); txt(640, 61, '▼  G', 26, '#ff8a3a', 'center', 'sans-serif');
  const q = twos(c.t), back = [['staff3', 450], ['dario', 600], ['kaplan', 760]], front = [['daniela', 420], ['staff', 560], ['staff4', 700], ['staff5', 850]];
  back.forEach(([k, x], i) => fd_carry(k, x + Math.sin(q * 3 + i) * 2, 545, 0.58, c.t, 0, false, { eyes: 'down' }));
  front.forEach(([k, x], i) => fd_carry(k, x + Math.sin(q * 3 + i + 2) * 2, 598, 0.66, c.t, 0, false, { eyes: i === 1 ? 'dot' : 'down' }));
  const sh = ease(clamp((c.tc - c.dur * 0.55) / (c.dur * 0.4)));
  for (const k of [-1, 1]) { const w = 290 * sh; rr(k < 0 ? 350 : 930 - w, 110, w, 490, 0); fs('#b8bec6', 3); if (w > 20) line(k < 0 ? 350 + w - 10 : 930 - w + 10, 120, k < 0 ? 350 + w - 10 : 930 - w + 10, 590, 2, '#8a8f97'); }
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_leave:mag_quote', c => {         // close: the magazine page; STRATEGY AND CULTURE types on and gets highlighted; tag FORTUNE
  X.fillStyle = '#6b5844'; X.fillRect(-100, -100, 1480, 920);
  X.save(); X.translate(640, 335); X.rotate(-0.03); rr(-500, -255, 1000, 510, 6); fs('#f4efe6', 4); line(0, -240, 0, 240, 2, '#d8d0c0');
  for (let i = 0; i < 11; i++) { const y = -210 + i * 42; if (y > -110 && y < 50) continue; line(-460, y, -40 - (i % 3) * 40, y, 6, '#c9c2b2'); line(40, y, 460 - (i % 2) * 60, y, 6, '#c9c2b2'); }
  const a = c.w('strategy') - c.start, b = c.w('culture') - c.start + 0.35, u = clamp((c.tc - a + 0.1) / Math.max(0.3, b - a + 0.1)), hl = clamp((c.tc - b) / 0.35);
  if (hl > 0) { X.save(); X.globalAlpha = 0.55; X.fillStyle = '#ffe66b'; X.fillRect(-440, -70, 880 * hl, 84); X.restore(); }
  quoteType(0, -28, 'STRATEGY AND CULTURE', u, 68, INK, 900); X.restore();
  tag(220, 110, 'FORTUNE', (c.tc - 0.1) / 0.35, 34);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a1_leave:door', c => {              // Dario last at the door, box in arms, looks back once, then steps out
  BG.lab(c.t); const look = c.tc > 0.45 && c.tc < 1.75 ? 1 : -1, out = ease(clamp((c.tc - 2.1) / 0.8)), x = lerp(250, 120, out);
  shadowAt(x, 604, 90); fd_carry('dario', x, 604, 0.86, c.t, -1, out > 0 && out < 1, { look, eyes: look > 0 ? 'dot' : 'down', mouth: look > 0 ? 'smile' : 'flat' });
}, { push: [1.5, 1.55], focus: [200, 420] });
def('a1_leave:trust_card', c => {        // close on Dario's face, looking back calmly; the quote card types on below (engine)
  X.save(); X.translate(640, 360); X.scale(2.1, 2.1); X.translate(-330, -330); BG.lab(c.t); X.restore(); fd_soften(10, 0.3 + 0.1 * c.u);
  fd_carry('dario', 640, 720, 1.9, c.t, -1, false, { look: 0.8, mouth: 'smile', eyes: 'dot' });
}, { push: [1.0, 1.03], focus: [640, 264] });   // whole head inside y 120-380, above the quote box

// ---------- a1_found: Anthropic's office (bright) ----------
// the wall sign hangs over the middle window; text types on (u 0..1)
function fd_sign(u = 0) { line(530, 40, 530, 150, 3, '#8a8f97'); line(750, 40, 750, 150, 3, '#8a8f97'); rr(480, 150, 320, 96, 8); fs('#f4efe2', 4);
  if (u > 0) { X.save(); X.beginPath(); X.rect(490, 150, 300 * clamp(u), 96); X.clip(); txt(640, 200, 'ANTHROPIC', 58, INK); X.restore(); } }
function fd_office(t, sign = 1) { BG.office(t); fd_sign(sign); }
def('a1_found:office_in', c => {         // wide: the bright, plant-filled office; the seven walk in down the aisle with their boxes; tag JANUARY 2021
  fd_office(c.t, 0); const q = twos(c.tc), u = clamp(q / 2.4);
  const marks = [['daniela', 450, 625], ['dario', 575, 628], ['staff', 700, 625], ['staff3', 825, 628], ['staff4', 520, 570], ['kaplan', 650, 568], ['staff5', 775, 570]];
  const sorted = marks.map((m, i) => [...m, i]).sort((a, b) => a[2] - b[2]);
  for (const [k, mx, my, i] of sorted) { const d = clamp(u * 1.25 - i * 0.04), e = ease(d), x = lerp(615 + (mx - 615) * 0.25, mx, e), y = lerp(470, my, e), s = 0.38 + (y - 470) / (630 - 470) * 0.42;
    shadowAt(x, y, 90 * s / 0.8); fd_carry(k, x, y, s, c.t, d < 1 ? (mx < 615 ? -1 : 1) : 0, d < 1, { mouth: 'smile' }); }
  fd_scr(() => tag(210, 150, 'JANUARY 2021', c.since('january') / 0.35, 32));
}, { push: [1.0, 1.04], focus: [640, 420] });
def('a1_found:sign', c => {              // close: the letters type onto the wall sign: ANTHROPIC
  fd_office(c.t, 0); fd_soften(4, 0); const u = clamp(c.since('anthropic') / 0.7); fd_sign(u);
  if (u > 0 && u < 1) { const x = 490 + 300 * u; rr(x, 172, 6, 56, 2); X.fillStyle = INK; X.fill(); }
}, { push: [2.3, 2.38], focus: [640, 200] });
def('a1_found:siblings', c => {          // Dario and Daniela side by side; name tags DARIO · CEO and DANIELA · PRESIDENT
  fd_office(c.t, 1); const turn = c.since('sister') > 0 ? 1 : 0;
  shadowAt(560, 612, 90); shadowAt(700, 612, 90);
  P('daniela', { x: 560, y: 612, s: 0.9, t: c.t, f: turn ? 1 : 0, look: turn ? 0.6 : 0, mouth: 'smile' });
  P('dario', { x: 700, y: 612, s: 0.9, t: c.t, look: turn ? -0.5 : 0, mouth: 'smile', pose: c.since('sister') > 0.4 ? 'gesture' : 'stand', f: c.since('sister') > 0.4 ? -1 : 0 });
  fd_scr(() => { tag(1010, 330, 'DARIO · CEO', c.tc / 0.35, 30); tag(270, 330, 'DANIELA · PRESIDENT', c.since('daniela') / 0.35, 30); });
}, { push: [1.5, 1.55], focus: [630, 400] });
def('a1_found:rulebook', c => {          // insert: a rulebook opens on the table; left page PROFIT, right page MISSION
  fd_office(c.t, 1); fd_soften(9, 0.12); X.fillStyle = '#c79a6b'; X.fillRect(-100, 430, 1480, 400); line(-100, 430, 1380, 430, 3);
  const o = ease(clamp((c.since('corporation') - 0.1) / 0.6));
  X.save(); X.translate(640, 400); X.globalAlpha = 0.3; X.fillStyle = '#000'; rr(-400 * (o > 0.5 ? 1 : 0.5) + 10, -240, (o > 0.5 ? 800 : 400), 420, 10); X.fill(); X.restore();
  if (o > 0) { rr(240, 150, 400, 410, 8); fs(o > 0.5 ? '#fbf7ee' : '#244a3a', 3); rr(640, 150, 400, 410, 8); fs('#fbf7ee', 3); line(640, 150, 640, 560, 4, '#b8ae98'); }
  if (o > 0.5) { txt(440, 230, 'PROFIT', 64, '#2d5a3a'); txt(840, 230, 'MISSION', 64, '#2b4a8a');
    for (let i = 0; i < 6; i++) { line(290, 300 + i * 34, 600 - (i % 2) * 50, 300 + i * 34, 5, '#c9c2b2'); line(690, 300 + i * 34, 990 - (i % 2) * 60, 300 + i * 34, 5, '#c9c2b2'); }
    cash(440, 516, 3); fd_globe(840, 540, 30); }
  const w = 400 * Math.abs(1 - 2 * o), left = o > 0.5;
  if (o < 1) { X.save(); rr(left ? 640 - w : 640, 150, w, 410, 8); fs(left ? '#fbf7ee' : '#2f6b52', 3); if (!left && w > 200) { txt(640 + w / 2, 290, 'PUBLIC', 44, GOLD); txt(640 + w / 2, 350, 'BENEFIT', 44, GOLD); txt(640 + w / 2, 410, 'CORPORATION', 40, GOLD); } X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_found:scale_even', c => {        // a scale: coin bag on one pan, a small globe on the other; it rocks and settles level
  fd_office(c.t, 1); fd_soften(8, 0.1); X.fillStyle = '#c79a6b'; X.fillRect(-100, 560, 1480, 300); line(-100, 560, 1380, 560, 3);
  const k = clamp(c.since('weigh') / 1.6), tilt = 0.6 * Math.cos(k * 9) * (1 - k) * (k > 0 ? 1 : 0) + (k > 0 ? 0 : 0.6 * Math.sin(c.t * 2.2) * 0.4);
  balance(640, 360, 1.4, tilt, (x, y) => fd_bag(x, y, 1.0), (x, y) => fd_globe(x, y, 30));
  for (const [x, l] of [[402, 'PROFITS'], [878, 'MISSION']]) { const y = 360 - 26 * 1.4 + Math.sin(-0.28 * tilt) * 238 * (x < 640 ? -1 : 1) + 60; rr(x - 72, y, 144, 40, 6); fs(PAPER, 3); txt(x, y + 21, l, 28, INK); }
}, { push: [1.0, 1.05], focus: [640, 400] });

// ---------- a1_seriesA: the office, May 2021 ----------
function fd_meet(t, slide, o = {}) {      // Dario and Daniela seated behind the meeting table; Jaan Tallinn standing at its left end
  fd_office(t, 1); const u = clamp(slide), cx = lerp(470, 555, ease(u)), hand = u < 0.45 ? [cx + 8, 514] : null;
  shadowAt(390, 614, 90); P('tallinn', { x: 390, y: 614, s: 0.9, t, f: 1, lean: hand ? 0.3 : 0.08, R: hand, mouth: 'smile' });
  seated([['daniela', { x: 660, y: 612, s: 0.9, t, look: -0.5, mouth: 'smile', elbow: 0.4, L: [628, 528], R: [700, 528] }], ['dario', { x: 790, y: 612, s: 0.9, t, look: -0.7, mouth: 'smile', elbow: 0.4, L: [750, 528], R: [830, 528] }]],
    () => { rr(440, 516, 470, 18, 5); fs('#c79a6b', 3); rr(456, 534, 438, 64, 4); fs('#a77d52', 3); fd_flatCheque(cx, 512, 0.28, '$124,000,000', 'JAAN TALLINN'); });
}
def('a1_seriesA:cheque_in', c => {       // an investor slides a cheque across the table; tag MAY 2021
  fd_meet(c.t, c.tc / 0.5); fd_scr(() => tag(210, 150, 'MAY 2021', c.tc / 0.3, 32));
}, { push: [1.35, 1.38], focus: [620, 520] });
def('a1_seriesA:cheque_cu', c => {       // insert: the cheque, $124,000,000 (MAY 2021 stays up so it reads)
  fd_office(c.t, 1); fd_soften(9, 0.15); X.fillStyle = '#c79a6b'; X.fillRect(-100, 470, 1480, 400); line(-100, 470, 1380, 470, 3);
  const u = ease(clamp(c.tc / 0.35)), x = lerp(500, 640, u);
  X.save(); X.globalAlpha = 0.28; X.fillStyle = '#000'; X.translate(x + 12, 382); X.rotate(-0.03); rr(-285, -120, 570, 240, 12); X.fill(); X.restore();
  cheque(x, 360, 1.5, '$124,000,000', 'JAAN TALLINN', -0.03);
  const sg = clamp((c.tc - 0.9) / 1.0); if (sg > 0) { X.save(); X.translate(x, 360); X.rotate(-0.03); X.scale(1.5, 1.5); X.beginPath(); for (let i = 0; i <= 40 * sg; i++) { const xx = 50 + i * 3, yy = 44 + Math.sin(i * 0.9) * 7 - i * 0.1; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 2; X.strokeStyle = '#2b3a6b'; X.stroke(); X.restore();
    if (sg < 1) fd_pen(x + 75 + 180 * sg, 420 + Math.sin(sg * 36) * 8, 0.5, 1.3); }
  fd_scr(() => tag(210, 150, 'MAY 2021', 3, 32));
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_seriesA:tallinn', c => {         // the investor smiles and nods; JAAN TALLINN, CO-FOUNDER OF SKYPE
  fd_office(c.t, 1); shadowAt(615, 614, 90); P('tallinn', { x: 615, y: 614, s: 0.92, t: c.t, pose: c.tc > 0.3 ? 'nod' : 'stand', mouth: 'smile', look: 0.1 });
  fd_scr(() => { tag(300, 300, 'JAAN TALLINN', c.since('jaan') / 0.35, 34); tag(300, 370, 'CO-FOUNDER OF SKYPE', c.since('co-founder') / 0.35, 28); });
}, { push: [1.4, 1.46], focus: [640, 380] });
def('a1_seriesA:tag_close', c => {       // close: the investor's notebook: VALUE and a blank line; the pen hovers over it
  X.fillStyle = '#c79a6b'; X.fillRect(-100, -100, 1480, 920); notebook(640, 350, 2.0, '', 1, 0);
  const tap = Math.abs(Math.sin(twos(c.t) * 6)) * 14; fd_pen(760 + Math.sin(c.t * 2) * 20, 362 - tap, 0.55, 1.6);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_seriesA:blank_board', c => {     // an empty notice board: a dashed space where a price would be pinned; the pin has nothing to hold
  fd_office(c.t, 1); fd_soften(6, 0.05);
  line(420, 130, 470, -40, 3, '#8a8f97'); line(860, 130, 810, -40, 3, '#8a8f97');
  rr(330, 130, 620, 400, 10); fs('#8a6a3a', 5); rr(350, 150, 580, 360, 4); fs('#c89b63', 3);
  for (const [x, y, w, h, r, col] of [[400, 190, 110, 80, -0.06, '#fffbe0'], [820, 200, 100, 90, 0.08, '#dff0ff'], [420, 410, 120, 70, 0.05, '#ffe0e6'], [830, 400, 110, 80, -0.07, '#fffbe0']]) { X.save(); X.translate(x, y); X.rotate(r); rr(-w / 2, -h / 2, w, h, 2); fs(col, 2); for (let i = 0; i < 3; i++) line(-w / 2 + 12, -h / 2 + 22 + i * 16, w / 2 - 14 - i * 12, -h / 2 + 22 + i * 16, 3, '#b6bcc6'); X.restore(); pin(x, y - h / 2 + 14); }
  txt(640, 205, 'PRICE', 34, '#5a3a1a'); X.save(); X.setLineDash([14, 10]); rr(530, 235, 220, 150, 8); X.lineWidth = 4; X.strokeStyle = 'rgba(60,35,15,' + (0.6 + 0.3 * Math.sin(c.t * 5)) + ')'; X.stroke(); X.restore();
  const d = clamp(c.tc / 0.45), py = lerp(140, 312, d * d) - (d >= 1 ? Math.abs(Math.sin((c.tc - 0.45) * 9)) * 12 * Math.max(0, 1 - (c.tc - 0.45) * 1.5) : 0); pin(640, py + 30, '#c0392b');
}, { push: [1.3, 1.35], focus: [640, 340] });
// the company pie: 8 equal slices; o.pop = 0..1 how far slice 1 lifts out
function fd_pie(x, y, r, pop = 0) { const sl = []; for (let i = 0; i < 8; i++) sl.push({ f: 1 / 8, col: i % 2 ? '#d9a066' : '#e8bb7e' }); pieChart(x, y, r, sl, { pop: 1, k: pop * 1.6 }); }
def('a1_seriesA:slices', c => {          // insert: the company pie cut into slices; one slice lifts out with a little blank price tag
  fd_office(c.t, 1); fd_soften(9, 0.12); X.fillStyle = '#c79a6b'; X.fillRect(-100, 480, 1480, 400); line(-100, 480, 1380, 480, 3);
  ell(640, 528, 280, 44); fs('#f4efe6', 3);
  const p = easeOutBack(clamp(c.since('price') / 0.5)); fd_pie(640, 345, 190, p);
  txt(640, 100, 'ANTHROPIC', 44, INK);
  if (p > 0.05) { const mid = -Math.PI / 2 + 1.5 * Math.PI / 4, rr0 = 190 + 190 * 0.18 * 1.6 * p, px = 640 + Math.cos(mid) * rr0, py = 345 + Math.sin(mid) * rr0, sw = Math.sin(c.t * 3) * 0.12;
    const hx = px + 70 + Math.sin(sw) * 60, hy = py + 70; line(px - 4, py, hx, hy - 33 * 0.6, 3, '#6b5a3a'); priceTag(hx, hy, 0.6 * clamp(p * 1.5), '', sw, '#f6e7b8', 0); circ(px - 4, py, 5); fs('#6b5a3a', 0); }
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a1_seriesA:times', c => {           // close: the slice's blank tag × every slice of the pie = $ ???
  X.fillStyle = '#efe7d6'; X.fillRect(-100, -100, 1480, 920);
  priceTag(230, 330, 1.2, '', Math.sin(c.t * 3) * 0.08, '#f6e7b8', 90);
  const x1 = clamp(c.since('times') / 0.3), x2 = clamp(c.since('number') / 0.4), x3 = clamp(c.since('slices') / 0.35);
  if (x1 > 0) { X.save(); X.translate(410, 340); X.scale(easeOutBack(x1), easeOutBack(x1)); otxt(0, 0, '×', 120, GOLD, 'center', 10); X.restore(); }
  if (x2 > 0) { X.save(); X.translate(640, 340); X.scale(easeOutBack(x2), easeOutBack(x2)); fd_pie(0, 0, 150, 0); X.restore(); }
  if (x3 > 0) { X.save(); X.globalAlpha = x3; otxt(860, 340, '=', 110, '#fff', 'center', 10); otxt(1050, 340, '$ ???', 96, GOLD, 'center', 12); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a1_seriesA:no_sum', c => {          // close: the slice's tag turns over: blank on both sides; the sum stays $ ???
  X.fillStyle = '#efe7d6'; X.fillRect(-100, -100, 1480, 920);
  const f = clamp((c.since('without') - 0.1) / 0.9), sx = Math.cos(f * Math.PI * 2);
  X.save(); X.translate(470, 330); X.scale(Math.max(0.04, Math.abs(sx)), 1); priceTag(0, 0, 2.1, '', 0, sx < 0 ? '#eadba8' : '#f6e7b8', 140); X.restore();
  otxt(860, 340, '=', 110, '#fff', 'center', 10); X.save(); X.translate(1020, 340); X.rotate(Math.sin(c.t * 6) * 0.05); otxt(0, 0, '$ ???', 100, GOLD, 'center', 12); X.restore();
}, { push: [1.0, 1.05], focus: [640, 340] });

// ---------- a1_seriesB: the crypto exchange, April 2022 ----------
// Sam Bankman-Fried as a plain person in shadow: the kit faceless() (one smooth hair mass) with its arms off, plus his left arm hanging;
// the right arm is drawn by fd_shadowArm (reaching), so he never has three arms
function fd_shadowMan(x, y, s = 1) { silhouette.noArms = true; faceless(x, y, s, '#20222c', 1); silhouette.noArms = false; X.save(); X.translate(x, y); X.scale(s, s); rr(-50, -160, 18, 100, 9); X.fillStyle = '#20222c'; X.fill(); X.restore(); }
// his arm at normal length: shoulder -> elbow -> hand, same colour
function fd_shadowArm(x, y, s, hand) { const sx = x + 22 * s, sy = y - 158 * s, [ex, ey] = ik2(sx, sy, hand[0], hand[1], 40 * s, 40 * s, -1); X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 17 * s; X.strokeStyle = '#20222c'; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hand[0], hand[1]); X.stroke(); circ(hand[0], hand[1], 10 * s); X.fillStyle = '#20222c'; X.fill(); }
// a crypto-floor desk seen a little from above: top surface (ytop..ymid) and front panel
function fd_cdesk(x0, x1, ytop, ymid, ybot = ymid + 100) { poly([[x0 + 30, ytop], [x1 - 30, ytop], [x1, ymid], [x0, ymid]]); fs('#e9e6f2', 3); rr(x0, ymid, x1 - x0, ybot - ymid, 4); fs('#3a3550', 3); }   // ybot: keep the front above the subtitle band
def('a1_seriesB:exchange_wide', c => {   // wide: the glossy crypto floor, walls of coin charts; two traders at work; tag APRIL 2022
  BG.crypto(c.t); const q = twos(c.t), ppl = [['trader', 290, 0.4, [262, 432], [318 + Math.sin(q * 14) * 6, 432]], ['analyst2', 990, -0.4, [962 + Math.sin(q * 11) * 6, 432], [1018, 432]]];
  for (const [k, x, look] of ppl) P(k, { x, y: 600, s: 0.9, t: c.t, look, mouth: 'smile' });
  for (const x of [180, 1100]) { rr(x - 170, 430, 340, 22, 6); fs('#e9e6f2', 3); rr(x - 150, 452, 300, 150, 4); fs('#3a3550', 3); monitor(x - 70, 340, 140, 86, '#14202a', (mx, my, mw, mh) => line(mx + 8, my + mh - 12, mx + mw - 8, my + 14, 4, '#2ee6a6')); }
  for (const [k, x, look, L, R] of ppl) P(k, { x, y: 600, s: 0.9, t: c.t, only: 'arms', L, R });
  fd_scr(() => tag(640, 150, 'APRIL 2022', c.since('april') / 0.35, 34));
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_seriesB:big_cheque', c => {      // insert: a giant cheque slides in: $580,000,000
  BG.crypto(c.t); fd_soften(9, 0.25); X.fillStyle = '#e9e6f2'; X.fillRect(-100, 520, 1480, 400); line(-100, 520, 1380, 520, 3);
  const u = ease(clamp(c.since('five') / 0.45)), x = lerp(1600, 640, u), rot = lerp(0.2, 0.03, u);
  X.save(); X.globalAlpha = 0.3; X.fillStyle = '#000'; X.translate(x + 14, 372); X.rotate(rot); rr(-304, -128, 608, 256, 12); X.fill(); X.restore();
  cheque(x, 352, 1.6, '$580,000,000', '', rot); glow(640, 352, 460, 'rgba(140,100,255,A)', 0.12 * u);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a1_seriesB:sbf', c => {             // a faceless silhouette signs the cheque at a desk; tag SAM BANKMAN-FRIED, FTX
  BG.crypto(c.t); fd_soften(5, 0.15); const sg = clamp((c.tc - 0.4) / 2.2), q = twos(c.t), sx = 730, ss = 1.2;
  fd_shadowMan(sx, 600, ss); fd_cdesk(270, 1010, 470, 540, 618);
  X.save(); X.translate(640, 505); X.scale(1, 0.45); cheque(0, 0, 0.9, '$580,000,000', '', 0); X.restore();
  X.save(); X.translate(640, 505); X.scale(0.9, 0.405); X.beginPath(); for (let i = 0; i <= 44 * sg; i++) { const xx = 40 + i * 3, yy = 44 + Math.sin(i * 0.8) * 9; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 3.5; X.strokeStyle = '#2b3a6b'; X.stroke(); X.restore();
  const tip = [640 + (40 + 132 * sg) * 0.9, 523 + Math.sin(q * 30) * 2], hand = [tip[0] + 27, tip[1] - 57];
  fd_shadowArm(sx, 600, ss, hand); fd_pen(tip[0], tip[1], 0.45, 0.9); circ(hand[0], hand[1], 12); X.fillStyle = '#20222c'; X.fill();
  fd_scr(() => tag(990, 250, 'SAM BANKMAN-FRIED, FTX', (c.since('sam') + 0.1) / 0.35, 30));
}, { push: [1.0, 1.04], focus: [640, 420] });
def('a1_seriesB:coins', c => {           // close: digital coins swap on a screen, like a currency booth
  BG.crypto(c.t); fd_soften(10, 0.35);
  rr(190, 90, 900, 500, 18); fs('#0a0b10', 5); rr(212, 112, 856, 456, 6); fs('#141a2a', 3); txt(640, 150, 'SWAP', 34, '#9aa3ad');
  const p = (c.tc * 1.25) % 1, e = ease(clamp(p / 0.7)), sw = Math.floor(c.tc * 1.25) % 2;
  const A = [450, 360], B = [830, 360], pa = [lerp(A[0], B[0], e), A[1] - Math.sin(e * Math.PI) * 110], pb = [lerp(B[0], A[0], e), B[1] + Math.sin(e * Math.PI) * 110];
  const coinA = (x, y) => { circ(x, y, 80); fs('#f2b33a', 4); circ(x, y, 60); fs(null, 3); txt(x, y + 2, 'COIN', 34, '#6b4e10'); }, coinB = (x, y) => { circ(x, y, 80); fs('#7fb069', 4); circ(x, y, 60); fs(null, 3); txt(x, y + 2, '$', 60, '#20421a'); };
  const [ca, cb] = sw ? [coinB, coinA] : [coinA, coinB]; ca(...pa); cb(...pb);
  for (const k of [-1, 1]) { X.save(); X.translate(640, 360 + k * 150); X.scale(-k, 1); line(-80, 0, 80, 0, 6, '#2ee6a6'); poly([[80, -16], [104, 0], [80, 16]]); fs('#2ee6a6', 0); X.restore(); }
  glow(640, 360, 420, 'rgba(60,255,180,A)', 0.1);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a1_seriesB:slice', c => {           // a pie chart of the cheque: the big slice turns orange: FTX $500M
  BG.crypto(c.t); fd_soften(10, 0.35); const k = clamp(c.since('ftx', c.start) / 0.5);
  txt(640, 110, '$580,000,000', 44, '#fff'); ell(640, 640, 260, 30); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  pieChart(640, 380, 220, [{ f: 500 / 580, col: lerpCol('#8a8fa8', FTX_OR, k), label: k > 0.3 ? 'FTX $500M' : '' }, { f: 80 / 580, col: '#5d6a88', label: '' }], { pop: 0, k: 0.3 * k });
  if (k > 0) glow(640, 380, 300, 'rgba(232,134,42,A)', 0.18 * k);
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a1_seriesB:handshake', c => {       // the silhouette and Dario, both standing on the floor, shake hands in the middle
  BG.crypto(c.t); fd_soften(4, 0.12); const q = twos(c.t), pump = Math.sin(q * 14) * 6 * clamp(c.tc / 0.3), hand = [646, 470 + pump];
  glow(560, 440, 190, 'rgba(170,150,255,A)', 0.35); shadowAt(560, 604, 100, 0.45); shadowAt(720, 604, 90);
  fd_shadowMan(560, 604, 1.0); fd_shadowArm(560, 604, 1.0, [hand[0] - 8, hand[1]]);
  P('dario', { x: 720, y: 604, s: 0.9, t: c.t, f: -1, look: -1, mouth: 'smile', R: hand });
  fd_scr(() => tag(330, 190, 'SAM BANKMAN-FRIED, FTX', 3, 28));
}, { push: [1.42, 1.46], focus: [640, 560] });
def('a1_seriesB:still_q', c => {         // close: the notebook again: VALUE ___ , and a little shrug doodled beside it
  X.fillStyle = '#c79a6b'; X.fillRect(-100, -100, 1480, 920);
  const d = clamp((c.since('nobody') - 0.1) / 0.9); notebook(640, 350, 2.0, '', 1, d);
  if (d > 0 && d < 1) fd_pen(640 + 110 * 2.0 + Math.cos(d * 12) * 20, 350 + 50 * 2.0 + Math.sin(d * 12) * 20, 0.55, 1.5);
  else if (d === 0) fd_pen(900, 330, 0.55, 1.6);
}, { push: [1.0, 1.05], focus: [640, 360] });

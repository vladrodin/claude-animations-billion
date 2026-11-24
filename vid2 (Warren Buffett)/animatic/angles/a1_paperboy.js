// a1: Act 1 — The Paperboy Who Bought a Farm (shots a1_card, a1_coke, a1_first_stock, a1_hustle, a1_graham, a1_geico_knock, a1_omaha_return)
// v3 Polish: zero fake deskTable boxes, zero fake GEICO doors, clean character separation, dynamic camera & ambient life.
// All helpers prefixed p1_ so globals never collide.

function p1_blink(t, seed = 0, base = 'dot') {
  return ((t + seed) % 3.6) > 3.46 ? 'shut' : base;
}

function p1_clouds(t) {
  X.save(); X.fillStyle = 'rgba(255,252,244,0.32)';
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 350 + t * (9 + i * 3)) % 1520) - 120;
    const cy = 54 + (i % 2) * 32;
    ell(cx, cy, 74, 20); X.fill();
    ell(cx + 34, cy - 9, 48, 16); X.fill();
    ell(cx - 30, cy - 5, 42, 14); X.fill();
  }
  X.restore();
}

function p1_motes(t, col = 'rgba(255,244,205,0.42)', n = 14) {
  X.save(); X.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const mx = ((rnd(i * 4.7 + 3) * 1280) + Math.sin(t * 0.8 + i) * 24 + t * 7) % 1280;
    const my = ((rnd(i * 8.3 + 5) * 560) + Math.cos(t * 0.9 + i * 1.4) * 16) % 560;
    circ(mx, my, 1.6 + rnd(i + 9) * 2.0); X.fill();
  }
  X.restore();
}

function p1_steam(x, y, t) {
  X.save();
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.52 + i / 3) % 1;
    X.globalAlpha = 0.28 * Math.sin(p * Math.PI);
    circ(x + Math.sin(p * 5 + i * 2) * 11, y - p * 64, 8 + p * 13);
    X.fillStyle = '#fff8ec'; X.fill();
  }
  X.restore();
}

function p1_passingCar(t, y = 668) {
  const cx = ((t * 145 + 680) % 1760) - 240;
  X.save(); X.translate(cx, y); X.globalAlpha = 0.45;
  rr(-74, -24, 148, 26, 8); fs('#2d3748', 2.5);
  rr(-42, -46, 82, 24, 8); fs('#3e4e66', 2.5);
  rr(-34, -42, 30, 16, 3); fs('#a9c6de', 0);
  rr(4, -42, 28, 16, 3); fs('#a9c6de', 0);
  circ(-42, 4, 13); fs('#141820', 2); circ(42, 4, 13); fs('#141820', 2);
  X.restore();
}

// Redraws the EXISTING painted boardroom table in front of seated characters' lower bodies (no fake brown deskTable!).
function p1_boardroomBg() {
  plBg('boardroom', 1.15, 640, 316);
}
function p1_boardroomTableMask() {
  X.save();
  X.beginPath();
  X.rect(0, 443, 1280, 277);
  X.clip();
  plBg('boardroom', 1.15, 640, 316);
  X.restore();
}

function p1_coin(x, y, r = 18, label = '5¢', glint = 0) {
  X.save(); X.translate(x, y);
  circ(0, 0, r); fs('#d8dde6', 3);
  circ(0, 0, r * 0.76); fs('#eef2f7', 1.8);
  txt(0, 1, label, Math.round(r * 0.85), '#4a5260');
  if (glint > 0.2) {
    X.globalAlpha = glint;
    line(-r * 0.55, -r * 0.4, r * 0.35, -r * 0.65, 2.5, '#ffffff');
    circ(-r * 0.25, -r * 0.45, r * 0.2); X.fillStyle = '#ffffff'; X.fill();
  }
  X.restore();
}

function p1_sixpack(x, y, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  for (let i = 0; i < 3; i++) cokeBottle(-24 + i * 24, -10, 0.68);
  rr(-40, -18, 80, 44, 5); fs('#c83e2b', 3);
  rr(-40, -3, 80, 12, 2); fs('#f7efe0', 2);
  txt(0, 3, 'COLA', 12, '#c83e2b');
  X.restore();
}

function p1_wagon(x, y, wheelRot) {
  X.save(); X.translate(x, y);
  // subtle ground shadow under wagon
  ell(0, 4, 72, 10); X.fillStyle = 'rgba(0,0,0,0.22)'; X.fill();
  // wagon body
  rr(-68, -46, 136, 36, 5); fs('#c83e2b', 3.5);
  rr(-60, -40, 120, 12, 2); fs('#a12b1c', 0);
  // six-pack inside
  p1_sixpack(0, -64, 0.86);
  // spinning wheels grounded at y
  for (const wx of [-44, 44]) {
    X.save(); X.translate(wx, -12); X.rotate(wheelRot);
    circ(0, 0, 18); fs('#2b2f3a', 3);
    circ(0, 0, 8); fs('#d8dde6', 2);
    line(-12, 0, 12, 0, 2, '#9aa3ad'); line(0, -12, 0, 12, 2, '#9aa3ad');
    X.restore();
  }
  X.restore();
}

function p1_chalkboard(x, y, w, h, title) {
  rr(x - 10, y - 10, w + 20, h + 20, 8); fs('#8c5d34', 4);
  rr(x, y, w, h, 4); fs('#1f3b2e', 3);
  if (title) txt(x + w / 2, y + 28, title, 24, '#e6efe9');
  // chalk tray
  rr(x - 12, y + h + 4, w + 24, 14, 3); fs('#734925', 3);
}

function p1_bicycle(x, y, rot) {
  X.save(); X.translate(x, y);
  // wheels
  for (const wx of [-54, 54]) {
    X.save(); X.translate(wx, -26); X.rotate(rot);
    circ(0, 0, 28); fs(null, 5);
    circ(0, 0, 22); fs(null, 2);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; line(Math.cos(a) * -22, Math.sin(a) * -22, Math.cos(a) * 22, Math.sin(a) * 22, 1.8, '#9aa3ad'); }
    circ(0, 0, 5); fs('#2b2f3a', 2);
    X.restore();
  }
  // frame
  line(-54, -26, -8, -26, 4.5, '#c83e2b');
  line(-54, -26, -20, -64, 4.5, '#c83e2b');
  line(-20, -64, 36, -64, 4.5, '#c83e2b');
  line(36, -64, -8, -26, 4.5, '#c83e2b');
  line(54, -26, 32, -84, 4.5, '#c83e2b');
  line(24, -84, 48, -86, 4.5, '#2b2f3a'); // handlebars
  rr(-34, -72, 26, 9, 4); fs('#3b281c', 2.5); // seat
  // front basket with rolled papers
  rr(42, -80, 30, 24, 3); fs('#a67c52', 2.5);
  for (let i = 0; i < 3; i++) { rr(46 + i * 7, -92, 8, 16, 2); fs('#fbf7ee', 1.8); }
  X.restore();
}

function p1_train(x, y, t) {
  X.save(); X.translate(x, y);
  // puffing steam
  for (let i = 0; i < 4; i++) {
    const p = ((t * 1.4 + i / 4) % 1);
    X.save(); X.globalAlpha = 0.55 * (1 - p);
    circ(370 - p * 160, -175 - p * 85, 16 + p * 26); X.fillStyle = '#edf2f7'; X.fill();
    X.restore();
  }
  // passenger car + locomotive
  rr(-160, -135, 310, 105, 8); fs('#2d4a3a', 4);
  for (let i = 0; i < 4; i++) { rr(-135 + i * 70, -110, 48, 38, 4); fs('#ffe8a3', 2.5); }
  rr(160, -145, 250, 115, 10); fs('#243342', 4);
  rr(350, -180, 26, 38, 4); fs('#1a222d', 3); // smokestack
  poly([[410, -50], [442, -30], [410, -30]]); fs('#1a222d', 3); // cowcatcher
  rr(176, -120, 62, 42, 4); fs('#ffe8a3', 2.5);
  for (const wx of [-110, -30, 50, 120, 210, 290, 365]) {
    circ(wx, -26, 22); fs('#1f242d', 3.5); circ(wx, -26, 8); fs('#9aa3ad', 2);
  }
  X.restore();
}

function p1_paperRoll(x, y, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot);
  rr(-18, -7, 36, 14, 5); fs('#fbf7ee', 2.5);
  line(0, -7, 0, 7, 3, '#c83e2b');
  X.restore();
}

function p1_envelope(x, y, w, h, openU = 0) {
  X.save(); X.translate(x, y);
  // subtle drop shadow on painted desk
  rr(-w / 2 + 8, -h / 2 + 10, w, h, 8); X.fillStyle = 'rgba(0,0,0,0.28)'; X.fill();
  rr(-w / 2, -h / 2, w, h, 8); fs('#fbf7ee', 4);
  // flap opening upward
  const flapY = lerp(24, -h / 2 - 78, ease(clamp(openU)));
  poly([[-w / 2, -h / 2], [w / 2, -h / 2], [0, flapY]]); fs('#efe6d2', 3.5);
  X.restore();
}

function p1_check(x, y, rot = 0, label = '$15,000') {
  X.save(); X.translate(x, y); X.rotate(rot);
  rr(-62, -26, 124, 52, 4); fs('#dfeef7', 2.8);
  line(-48, -8, 48, -8, 2, '#7b9cb3');
  line(-48, 10, 10, 10, 2, '#7b9cb3');
  txt(26, 10, label, 15, '#1d4d3a');
  X.restore();
}

function p1_snowflakes(t) {
  X.save(); X.fillStyle = 'rgba(255,255,255,0.78)';
  for (let i = 0; i < 40; i++) {
    const sx = ((rnd(i * 3.1) * 1280) + t * (16 + rnd(i) * 24) + Math.sin(t * 1.4 + i) * 12) % 1280;
    const sy = ((rnd(i * 7.7) * 720) + t * (42 + rnd(i + 2) * 34)) % 720;
    circ(sx, sy, 2.2 + rnd(i + 5) * 2.6); X.fill();
  }
  X.restore();
}

// ======================== a1_card ========================
def('a1_card:omaha_dawn', c => {
  BG.omaha_street(); p1_clouds(c.t); p1_motes(c.t);
  // warm dawn glow wash
  const g = X.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, 'rgba(255,155,90,0.22)'); g.addColorStop(1, 'rgba(255,220,160,0.06)');
  X.fillStyle = g; X.fillRect(0, 0, 1280, 720);
  const wx = lerp(190, 680, ease(c.u));
  const coinArc = Math.abs(Math.sin(twos(c.t) * 5)) * 42;
  P('wkid6', {
    x: wx, y: 615, s: 1.0, f: 1, t: c.t, walk: true, eyes: p1_blink(c.t, 0.3), mouth: 'smile',
    R: [wx + 42, 505],
    holdR: (hx, hy) => p1_coin(hx + 4, hy - 14 - coinArc, 13, '5¢', 0.6)
  });
  p1_motes(c.t, 'rgba(255,240,180,0.45)', 10);
  // nickel sprouts a seed on "seed"
  const su = clamp(c.since('seed') / 0.45);
  if (su > 0) {
    const sx = 820, sy = 595;
    p1_coin(sx, sy - 6, 18, '5¢', 0.7);
    const stemH = 56 * ease(su);
    line(sx, sy - 20, sx, sy - 20 - stemH, 5, '#3b8c47');
    if (su > 0.35) {
      ell(sx - 18, sy - 20 - stemH + 8, 18 * su, 9 * su, -0.4); fs('#63b859', 2.5);
      ell(sx + 18, sy - 20 - stemH + 4, 18 * su, 9 * su, 0.4); fs('#63b859', 2.5);
    }
  }
}, { push: [1.0, 1.08], focus: [580, 390], hand: 1.5 });

// ======================== a1_coke ========================
def('a1_coke:wagon_wide', c => {
  BG.omaha_street(); p1_clouds(c.t); p1_motes(c.t);
  const wx = lerp(225, 920, ease(clamp(c.tc / 11.5)));
  const wagonX = wx - 140;
  // handle connecting wagon cleanly to Warren's trailing left hand
  line(wagonX + 58, 575, wx - 28, 520, 4, '#2b2f3a');
  p1_wagon(wagonX, 615, c.tc * 5.2);
  P('wkid6', {
    x: wx, y: 615, s: 1.0, f: 1, t: c.t, walk: true,
    eyes: p1_blink(c.t, 1.1), mouth: 'smile',
    L: [wx - 28, 520]
  });
  p1_motes(c.t, 'rgba(255,240,180,0.45)', 10);
  if (c.since('nineteen') > 0) tag(220, 125, '1936 — AGE 6', c.since('nineteen') / 0.35, 28);
  if (c.since('twenty') > 0) tag(540, 180, '6-PACK COST: 25¢', c.since('twenty') / 0.35, 28, '#2d6a4f');
}, { push: [1.0, 1.08], focus: [620, 420], hand: 1.5, cam: c => ({ x: lerp(22, -22, ease(c.u)) }) });

def('a1_coke:door_trade', c => {
  BG.omaha_house(); p1_clouds(c.t); p1_motes(c.t);
  const u = ease(clamp(c.tc / 1.1));
  P('wkid6', {
    x: 455, y: 615, s: 1.08, f: 1, t: c.t, eyes: p1_blink(c.t, 0.6), mouth: 'smile',
    R: [lerp(515, 598, u), 475],
    holdR: (hx, hy) => cokeBottle(hx + 6, hy - 14, 0.72)
  });
  P('neighbor', {
    x: 785, y: 615, s: 1.0, f: -1, t: c.t, eyes: p1_blink(c.t, 1.9), mouth: 'smile',
    L: [lerp(725, 622, u), 465],
    R: [lerp(730, 648, u), 495],
    holdR: (hx, hy) => p1_coin(hx - 6, hy - 2, 14, '5¢', 0.5 + 0.5 * Math.sin(c.t * 8))
  });
  if (c.since('five') > 0) tag(620, 235, '5¢ A BOTTLE', c.since('five') / 0.35, 32, '#2d6a4f');
}, { push: [1.05, 1.14], focus: [620, 430], hand: 1.5 });

def('a1_coke:coin_math', c => {
  BG.omaha_street();
  X.fillStyle = 'rgba(12,16,24,0.72)'; X.fillRect(0, 0, 1280, 720);
  const u1 = clamp(c.since('Thirty') / 0.35), u2 = clamp(c.since('twenty') / 0.35), u3 = clamp(c.since('profit') / 0.35);
  // Box 1: Revenue 30¢
  if (u1 > 0) {
    X.save(); X.globalAlpha = ease(u1);
    rr(110, 215, 290, 240, 14); fs('#1b2434', 4);
    txt(255, 260, 'REVENUE', 26, '#9aa3ad');
    otxt(255, 325, '30¢', 68, '#ffffff', 'center', 6);
    for (let i = 0; i < 6; i++) p1_coin(155 + i * 40, 405, 16, '5¢', 0.4);
    X.restore();
  }
  // Box 2: Cost 25¢
  if (u2 > 0) {
    X.save(); X.globalAlpha = ease(u2);
    txt(442, 335, '−', 64, '#ffffff');
    rr(485, 215, 290, 240, 14); fs('#1b2434', 4);
    txt(630, 260, 'COST', 26, '#9aa3ad');
    otxt(630, 325, '25¢', 68, '#ff9f89', 'center', 6);
    p1_coin(630, 405, 26, '25¢', 0.4);
    X.restore();
  }
  // Box 3: Profit 5¢ (20% margin!)
  if (u3 > 0) {
    X.save(); X.globalAlpha = ease(u3);
    txt(818, 335, '=', 64, '#ffffff');
    rr(860, 215, 310, 240, 14); fs('#1b3828', 4);
    txt(1015, 260, 'PROFIT', 26, LIME);
    otxt(1015, 325, '5¢', 72, LIME, 'center', 6);
    rr(905, 382, 220, 46, 8); fs(LIME, 3);
    txt(1015, 406, '20% MARGIN!', 26, '#111620');
    X.restore();
  }
}, { push: [1.0, 1.05], focus: [640, 340], whipIn: -1 });

def('a1_coke:kid_grin', c => {
  BG.omaha_house(); p1_clouds(c.t); p1_motes(c.t);
  // wooden milk crate holding his 6 glinting nickels cleanly at waist height
  rr(555, 488, 260, 102, 6); fs('#8c5e34', 3.5); line(555, 522, 815, 522, 3, '#5c3b1e'); line(555, 556, 815, 556, 3, '#5c3b1e');
  const idx = Math.min(5, Math.floor(c.tc * 1.6));
  const tapX = 580 + idx * 42;
  for (let i = 0; i < 6; i++) {
    const cx = 580 + i * 42;
    const glint = Math.max(0, Math.sin(c.t * 6 - i * 0.9));
    p1_coin(cx, 472, 16, '5¢', glint);
    if (i === idx) glow(cx, 472, 34, 'rgba(255,230,120,A)', 0.42);
  }
  P('wkid6', {
    x: 472, y: 590, s: 1.0, f: 1, rise: 1, t: c.t,
    eyes: p1_blink(c.t, 0.8), mouth: 'smile', look: 1,
    R: [tapX, 456 + Math.sin(twos(c.t) * 10) * 6]
  });
  if (c.since('wholesale') > 0) tag(365, 215, 'BUY WHOLESALE', c.since('wholesale') / 0.35, 24);
  if (c.since('retail') > 0) tag(640, 215, 'SELL RETAIL', c.since('retail') / 0.35, 24, '#2d6a4f');
  if (c.since('gross') > 0) tag(695, 315, 'CALCULATING GROSS MARGINS', c.since('gross') / 0.35, 24, '#2d6a4f');
}, { push: [1.25, 1.38], focus: [640, 420], hand: 1.4 });

// ======================== a1_first_stock ========================
def('a1_first_stock:chalk_wide', c => {
  BG.exchange_floor(0.28); p1_motes(c.t, 'rgba(255,250,230,0.28)', 14);
  p1_chalkboard(170, 95, 740, 295, 'BROKERAGE BOARD — 1942');
  const rows = [
    ['U.S. STEEL', '51.25'],
    ['GEN. MOTORS', '36.50'],
    ['CITIES SERVICE PFD', '$38.25'],
    ['STD. OIL', '41.75']
  ];
  for (let i = 0; i < rows.length; i++) {
    const ry = 175 + i * 52, hi = i === 2;
    if (hi) { rr(195, ry - 20, 690, 40, 4); fs('rgba(255,216,74,0.18)', 0); }
    txt(220, ry, rows[i][0], 24, hi ? GOLD : '#d9e8df', 'left');
    txt(860, ry, rows[i][1], 26, hi ? LIME : '#d9e8df', 'right');
  }
  P('wkid11', {
    x: 500, y: 605, s: 1.0, f: 1, t: c.t, look: 1, eyes: 'wide', mouth: 'smile',
    R: [585, 385]
  });
  if (c.since('Doris') > 0) {
    const du = ease(clamp(c.since('Doris') / 1.4));
    const dx = lerp(120, 310, du);
    P('doris', {
      x: dx, y: 605, s: 1.0, f: 1, t: c.t, walk: du < 0.98,
      eyes: p1_blink(c.t, 1.4), mouth: 'smile',
      R: [dx + 46, 480], holdR: (hx, hy) => cash(hx + 6, hy + 4, 2)
    });
  }
  if (c.since('nineteen') > 0) tag(220, 125, '1942 — AGE 11', c.since('nineteen') / 0.35, 26);
}, { push: [1.0, 1.08], focus: [540, 360], hand: 1.3 });

def('a1_first_stock:stock_ticket', c => {
  BG.desk(0.24); p1_steam(1072, 405, c.t); p1_motes(c.t, 'rgba(255,240,190,0.3)', 10);
  const shake = c.since('immediately') > 0 ? Math.sin(c.t * 36) * 6 : 0;
  X.save(); X.translate(shake, 0);
  rr(230, 145, 760, 405, 10); fs('#f9f4e4', 5);
  rr(248, 163, 724, 369, 6); fs(null, 3);
  rr(248, 163, 724, 72, 4); fs('#244a34', 3);
  txt(610, 200, 'STOCK CERTIFICATE', 34, '#f7e6b7');
  txt(610, 290, 'CITIES SERVICE PREFERRED', 42, INK);
  txt(610, 355, '3 SHARES  @  $38.25 / SHARE', 32, '#2d6a4f');
  line(310, 405, 910, 405, 2.5, '#b8b09c');
  txt(610, 455, 'WARREN & DORIS BUFFETT  —  TOTAL $114.75', 24, '#4a5260');
  circ(870, 455, 34); fs('#d4a238', 3); txt(870, 456, 'SEAL', 16, '#5c3c09');
  X.restore();
  if (c.since('thirty') > 0) stamp(410, 445, 'BOUGHT!', c.since('thirty') / 0.35, '#2d6a4f');
  if (c.since('hundred') > 0) tag(610, 520, '$114.75 OF HIS OWN MONEY', c.since('hundred') / 0.35, 26);
  if (c.since('immediately') > 0) {
    poly([[1040, 260], [1085, 260], [1085, 390], [1120, 390], [1062, 465], [1005, 390], [1040, 390]]); fs(RED, 4);
  }
}, { push: [1.03, 1.11], focus: [610, 350], hand: 1.2 });

def('a1_first_stock:chalk_drop', c => {
  BG.omaha_street(); p1_clouds(c.t);
  X.fillStyle = 'rgba(15,20,30,0.32)'; X.fillRect(0, 0, 1280, 720);
  // Chalkboard drop chart in upper left
  p1_chalkboard(120, 95, 700, 255, 'CITIES SERVICE PREFERRED');
  const du = ease(clamp(c.since('drops') / 1.1));
  const pts = [[0, 0.82], [0.22, 0.72], [0.45, 0.48], [0.72, 0.25], [1, 0.14]];
  X.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const px = 175 + pts[i][0] * 560 * du, py = 325 - pts[i][1] * 175;
    if (i === 0) X.moveTo(px, py); else X.lineTo(px, py);
  }
  X.strokeStyle = '#ff7b7b'; X.lineWidth = 7; X.lineCap = 'round'; X.stroke();
  txt(205, 165, '$38.25', 22, '#e6efe9');
  if (du > 0.7) txt(745, 308, '$27.00', 28, '#ff7b7b');

  // Cleanly separated characters: wkid11 at x=470, doris at x=730 (260px apart — zero overlap, arms outside faces/torsos!)
  const wOpt = {
    x: 470, y: 605, s: 0.96, f: 1, t: c.t, pose: 'slump', lean: 0.1,
    eyes: 'down', mouth: 'flat', look: 0.6,
    L: [418, 522], R: [524, 520]
  };
  const dOpt = {
    x: 730, y: 605, s: 0.96, f: -1, t: c.t,
    eyes: p1_blink(c.t, 0.9), mouth: 'flat', look: -1,
    L: [642, 466 + Math.sin(twos(c.t) * 6) * 6],
    R: [776, 518]
  };
  P('wkid11', wOpt);
  const wh = hp('wkid11', wOpt);
  brows(wh, 4, 0);
  sweat(wh.x - 28, wh.y - 16, 0.95, c.t * 1.7);
  P('doris', dOpt);
  brows(hp('doris', dOpt), 0, 1.0);
  if (c.since('twenty') > 0) tag(690, 285, 'DOWN TO $27 (-29%)', c.since('twenty') / 0.35, 28, '#c0392b');
}, { push: [1.02, 1.1], focus: [580, 380], hand: 2.0 });

def('a1_first_stock:chalk_sell', c => {
  BG.exchange_floor(0.25); p1_motes(c.t, 'rgba(255,248,220,0.28)', 12);
  p1_chalkboard(140, 100, 740, 265, 'CITIES SERVICE — BOUNCE BACK');
  const bu = ease(clamp(c.since('bounces') / 1.0));
  const pts = [[0, 0.78], [0.35, 0.18], [0.65, 0.45], [1, 0.86]];
  X.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const px = 190 + pts[i][0] * 600 * bu, py = 340 - pts[i][1] * 175;
    if (i === 0) X.moveTo(px, py); else X.lineTo(px, py);
  }
  X.strokeStyle = LIME; X.lineWidth = 7; X.stroke();
  if (bu > 0.7) txt(805, 175, '$40.00', 28, LIME);

  const wOpt = {
    x: 500, y: 605, s: 1.04, f: 0, t: c.t, eyes: 'shut', mouth: 'smile',
    L: [432, 488],
    R: [615, 430],
    holdR: (hx, hy) => {
      X.save(); X.translate(hx, hy); X.rotate(-0.12);
      rr(-26, -34, 52, 68, 4); fs('#fff5b8', 2.5);
      txt(0, -10, 'SELL', 16, RED); txt(0, 12, '$40', 16, INK);
      X.restore();
    }
  };
  P('wkid11', wOpt);
  const wh = hp('wkid11', wOpt);
  sweat(wh.x + 34, wh.y - 12, 0.9, c.t * 1.4);
  if (c.since('sells') > 0) stamp(790, 255, 'SOLD $40', c.since('sells') / 0.35, '#2d6a4f');
  if (c.since('five') > 0) tag(790, 395, '+$5.00 PROFIT', c.since('five') / 0.35, 30, '#2d6a4f');
}, { push: [1.03, 1.11], focus: [580, 370], hand: 1.4 });

def('a1_first_stock:chalk_rocket', c => {
  BG.exchange_floor(0.25); p1_motes(c.t, 'rgba(180,255,140,0.32)', 16);
  p1_chalkboard(130, 115, 760, 285, 'CITIES SERVICE PREFERRED');
  const ru = ease(clamp(c.since('two') / 0.85));
  // chalk line blasts straight up through top of chalkboard!
  X.beginPath(); X.moveTo(185, 355); X.lineTo(360, 365); X.lineTo(480, 320);
  X.lineTo(lerp(480, 620, ru), lerp(320, 35, ru));
  X.strokeStyle = LIME; X.lineWidth = 9; X.lineCap = 'round'; X.stroke();
  if (ru > 0.3) {
    glow(620, 80, 110, 'rgba(166,227,90,A)', 0.45 * ru);
    otxt(740, 125, '$202!', 68, GOLD, 'center', 8);
  }
  const wOpt = { x: 430, y: 605, s: 1.04, f: 1, t: c.t, look: 1, eyes: 'wide', mouth: 'o' };
  P('wkid11', wOpt);
  const wh = hp('wkid11', wOpt);
  brows(wh, 8, 0);
  sweat(wh.x - 28, wh.y - 14, 1.0, c.t * 1.3);
  if (c.since('Never') > 0) tag(760, 445, 'NEVER PANIC-SELL', c.since('Never') / 0.35, 30, '#c0392b');
  if (c.since('Patience') > 0) tag(760, 525, 'PATIENCE IS THE GAME', c.since('Patience') / 0.35, 32, '#2d6a4f');
}, { push: [1.02, 1.1], focus: [560, 340], whipIn: 1, hand: 1.8 });

// ======================== a1_hustle ========================
def('a1_hustle:bike_dawn', c => {
  BG.omaha_street(); p1_clouds(c.t);
  X.fillStyle = 'rgba(28,36,78,0.34)'; X.fillRect(0, 0, 1280, 720);
  // sunrise glow on horizon
  glow(1080, 340, 340, 'rgba(255,170,95,A)', 0.25);
  const bx = lerp(140, 1020, ease(c.u));
  p1_bicycle(bx, 608, c.tc * 7.5);
  P('wteen', {
    x: bx - 16, y: 585, s: 0.9, f: 1, rise: 0.35, t: c.t,
    eyes: p1_blink(c.t, 0.5), mouth: 'smile', lean: 0.22,
    L: [bx + 30, 524],
    R: [bx + 36 + Math.sin(twos(c.t) * 6) * 24, 495 - Math.abs(Math.sin(twos(c.t) * 6)) * 28]
  });
  // tossed rolled newspapers arcing toward porches
  for (let i = 0; i < 3; i++) {
    const p = ((c.tc * 0.7 + i / 3) % 1);
    const px = bx - 40 - p * 260, py = 470 - Math.sin(p * Math.PI) * 140 + p * 85;
    if (px > 40) p1_paperRoll(px, py, p * 8);
  }
  if (c.since('fourteen') > 0) tag(260, 125, 'AGE 14 — WASHINGTON, D.C.', c.since('fourteen') / 0.35, 26);
}, { push: [1.0, 1.07], focus: [640, 410], hand: 1.8 });

def('a1_hustle:paper_stack', c => {
  BG.omaha_street(); p1_clouds(c.t); p1_motes(c.t);
  X.fillStyle = 'rgba(30,38,68,0.22)'; X.fillRect(0, 0, 1280, 720);
  // towering stack of Washington Post bundles
  const count = Math.min(11, 4 + Math.floor(c.tc * 1.4));
  for (let i = 0; i < count; i++) {
    const by = 582 - i * 38;
    rr(640 + (i % 2) * 8, by, 210, 34, 4); fs('#f4efe2', 3);
    line(640 + (i % 2) * 8, by + 17, 850 + (i % 2) * 8, by + 17, 2.5, '#c83e2b');
    if (i === count - 1) txt(745 + (i % 2) * 8, by + 17, 'WASHINGTON POST', 16, INK);
  }
  const pump = Math.sin(twos(c.t) * 5) * 20;
  P('wteen', {
    x: 460, y: 605, s: 1.0, f: 1, t: c.t, eyes: p1_blink(c.t, 1.3), mouth: 'smile',
    R: [565, 455 + pump],
    holdR: (hx, hy) => { rr(hx - 24, hy - 14, 48, 24, 3); fs('#f4efe2', 2.5); }
  });
  if (c.since('Washington') > 0) tag(745, 165, 'THE WASHINGTON POST', c.since('Washington') / 0.35, 30);
  if (c.since('coming') > 0) tag(745, 245, '500 COPIES EVERY MORNING', c.since('coming') / 0.35, 26, '#2d6a4f');
}, { push: [1.03, 1.11], focus: [600, 380], hand: 1.4 });

def('a1_hustle:barber_pinball', c => {
  BG.diner(0.2); p1_motes(c.t, 'rgba(255,235,170,0.34)', 12);
  // spinning vintage barber pole (far left)
  rr(100, 170, 48, 250, 22); fs('#ffffff', 4);
  X.save(); X.beginPath(); X.roundRect(102, 172, 44, 246, 20); X.clip();
  for (let i = -3; i < 10; i++) {
    const y0 = 170 + i * 44 + ((c.t * 45) % 44);
    poly([[95, y0], [155, y0 - 24], [155, y0 - 6], [95, y0 + 18]]); fs(i % 2 === 0 ? RED : '#2b6cb0', 0);
  }
  X.restore();
  rr(92, 156, 64, 18, 6); fs('#c9ced6', 3); rr(92, 416, 64, 18, 6); fs('#c9ced6', 3);

  // glowing vintage pinball machine centered at x=820 (cleanly separated from teen Warren at x=420!)
  const px = 820;
  rr(px - 120, 200, 240, 165, 10); fs('#24334a', 4); // backglass
  glow(px, 282, 150, 'rgba(255,216,74,A)', 0.28 + 0.12 * Math.sin(c.t * 8));
  txt(px, 258, 'PINBALL', 40, GOLD);
  // animated flashing pinball bumpers on backglass + playfield
  for (let i = 0; i < 4; i++) {
    const lit = ((Math.floor(c.t * 8) + i) % 2) === 0;
    const bx = px - 78 + i * 52;
    circ(bx, 322, 12); fs(lit ? GOLD : RED, 2.5);
    if (lit) glow(bx, 322, 28, 'rgba(255,216,74,A)', 0.45);
  }
  // angled playfield with flashing bumpers & bouncing silver pinball
  poly([[px - 130, 365], [px + 130, 365], [px + 150, 452], [px - 150, 452]]); fs('#c83e2b', 4);
  poly([[px - 114, 374], [px + 114, 374], [px + 130, 442], [px - 130, 442]]); fs('#1e3a5f', 2.5);
  const bumpPos = [[px - 52, 398], [px + 52, 398], [px, 424]];
  bumpPos.forEach(([bx, by], idx) => {
    const lit = ((Math.floor(c.t * 10) + idx) % 3) === 0;
    circ(bx, by, 13); fs(lit ? LIME : GOLD, 2.5);
    if (lit) glow(bx, by, 30, 'rgba(166,227,90,A)', 0.5);
  });
  // bouncing silver steel ball
  const ballX = px + Math.sin(c.t * 9) * 62, ballY = 408 + Math.cos(c.t * 13) * 18;
  circ(ballX, ballY, 6); fs('#eef2f7', 1.5);
  // lower wood cabinet
  rr(px - 125, 452, 250, 153, 4); fs('#7a4b2a', 4);
  // open coin box + cascading coins into glass jar at x=625 (well between Warren and machine)
  rr(px - 96, 474, 58, 48, 4); fs('#1f242d', 3);
  rr(600, 520, 66, 82, 8); fs('rgba(200,235,255,0.65)', 3); // jar
  const fillH = clamp(c.tc / 6) * 56;
  rr(605, 596 - fillH, 56, fillH, 3); fs(GOLD, 0);
  for (let i = 0; i < 6; i++) {
    const p = ((c.t * 2.5 + i / 6) % 1);
    p1_coin(lerp(px - 72, 633, p), lerp(496, 566, p * p), 10, '5¢', 0.6);
  }
  // Teen Warren cleanly at x=420 (400px separation from machine center!)
  P('wteen', {
    x: 420, y: 605, s: 1.0, f: 1, t: c.t, eyes: p1_blink(c.t, 0.4), mouth: 'smile',
    R: [555, 495 + Math.sin(twos(c.t) * 6) * 8]
  });
  if (c.since('twenty') > 0) tag(335, 165, 'BROKEN PINBALL: $25', c.since('twenty') / 0.35, 28);
  if (c.since('barbershops') > 0) tag(335, 240, 'BARBERSHOP PROFITS', c.since('barbershops') / 0.35, 26, '#2d6a4f');
}, { push: [1.04, 1.12], focus: [620, 390], hand: 1.5 });

def('a1_hustle:farm_deed', c => {
  BG.nebraska_farm(); p1_clouds(c.t);
  X.fillStyle = 'rgba(15,25,18,0.42)'; X.fillRect(0, 0, 1280, 720);
  rr(290, 135, 660, 425, 10); fs('#f9f4e4', 5);
  rr(310, 155, 620, 385, 6); fs(null, 3);
  txt(620, 210, 'NEBRASKA LAND DEED', 38, '#244a34');
  line(370, 248, 870, 248, 3, '#244a34');
  txt(620, 305, '40 ACRES — OMAHA AREA', 32, INK);
  txt(620, 360, 'PURCHASE PRICE: $1,200', 30, '#2d6a4f');
  txt(620, 420, 'OWNER: WARREN BUFFETT (AGE 15)', 24, '#4a5260');
  circ(835, 468, 32); fs('#d4a238', 3); txt(835, 469, 'DEED', 15, '#5c3c09');
  // No car icon on "car"
  if (c.since('car') > 0) {
    rr(105, 175, 150, 115, 10); fs('rgba(20,24,34,0.9)', 3);
    rr(130, 225, 100, 30, 8); fs('#5b82a6', 2.5);
    circ(152, 258, 12); fs('#111', 2); circ(208, 258, 12); fs('#111', 2);
    line(120, 190, 240, 275, 8, RED); line(240, 190, 120, 275, 8, RED);
  }
  if (c.since('forty') > 0) stamp(580, 455, '40 ACRES — $1,200', c.since('forty') / 0.35, '#2d6a4f');
}, { push: [1.03, 1.11], focus: [620, 350], hand: 1.2 });

def('a1_hustle:farm_wide', c => {
  BG.nebraska_farm(); p1_clouds(c.t); p1_motes(c.t);
  const shakeY = 475 + Math.sin(twos(c.t) * 10) * 10;
  P('wteen', { x: 485, y: 605, s: 1.02, f: 1, t: c.t, eyes: p1_blink(c.t, 0.7), mouth: 'smile', R: [590, shakeY] });
  P('farmer', { x: 700, y: 605, s: 1.02, f: -1, t: c.t, eyes: p1_blink(c.t, 1.8), mouth: 'smile', L: [596, shakeY] });
  // swaying grass tufts in foreground
  for (let i = 0; i < 12; i++) {
    const gx = 70 + i * 105, sw = Math.sin(c.t * 2.4 + i) * 7;
    line(gx, 625, gx + sw, 590, 4, '#4d7341');
    line(gx + 8, 625, gx + 12 + sw, 596, 3.5, '#638f52');
  }
  if (c.since('sophomore') > 0) tag(595, 200, 'AGE 15 — REAL ESTATE OWNER', c.since('sophomore') / 0.35, 30, '#2d6a4f');
}, { push: [1.0, 1.08], focus: [595, 420], hand: 1.5 });

// ======================== a1_graham ========================
def('a1_graham:harvard_no', c => {
  // Painted top-down wooden desk — NO fake deskTable() rectangle!
  BG.desk();
  p1_steam(1072, 405, c.t);
  p1_motes(c.t, 'rgba(255,238,185,0.34)', 12);
  const rej = c.since('reject') > 0, fav = c.since('greatest') > 0, bk = c.since('book') > 0;
  const openU = clamp((c.since('interview') + 0.2) / 0.6);
  // Harvard Business School envelope sitting natively on the wooden desk
  p1_envelope(585, 365, 460, 245, openU);
  txt(585, 345, 'HARVARD BUSINESS SCHOOL', 28, '#7a1f1f');
  txt(585, 388, 'ADMISSIONS OFFICE', 20, '#4a5260');
  if (rej) stamp(585, 360, 'REJECTED', c.since('reject') / 0.3, RED);
  // Blue Graham hardcover slides in natively onto the right side of the desk on "book"
  if (bk) {
    const bu = ease(clamp(c.since('book') / 0.6));
    const bx = lerp(1180, 845, bu);
    X.save(); X.translate(bx, 395); X.rotate(lerp(0.14, -0.05, bu));
    rr(-105, -135, 210, 270, 10); fs('#1d4468', 4.5);
    rr(-92, -120, 184, 240, 5); fs('#255682', 2);
    txt(0, -45, 'THE INTELLIGENT', 18, GOLD);
    txt(0, -14, 'INVESTOR', 26, GOLD);
    txt(0, 48, 'BENJAMIN GRAHAM', 16, '#e2e8f0');
    X.restore();
  }
  if (fav) tag(585, 175, 'GREATEST FAVOR EVER', c.since('greatest') / 0.35, 28, '#2d6a4f');
}, { push: [1.04, 1.12], focus: [620, 365], hand: 1.2 });

def('a1_graham:book_open', c => {
  // Painted top-down wooden desk — NO fake deskTable() rectangle!
  BG.desk();
  p1_steam(1072, 405, c.t);
  p1_motes(c.t, 'rgba(255,240,185,0.38)', 14);
  const openU = ease(clamp(c.tc / 1.1));
  // Glowing open book resting natively on the painted wooden desk
  glow(575, 365, 270, 'rgba(255,216,74,A)', 0.34 * openU);
  // subtle drop shadow on desk wood
  rr(365, 245, 435, 255, 10); X.fillStyle = 'rgba(0,0,0,0.32)'; X.fill();
  rr(355, 235, 435, 255, 10); fs('#1d4468', 4.5);
  rr(374, 251, 194 * openU + 2, 222, 4); fs('#fbf7ee', 3);
  rr(576, 251, 194 * openU + 2, 222, 4); fs('#fbf7ee', 3);
  line(572, 244, 572, 482, 4, '#132d45');
  if (openU > 0.6) {
    txt(471, 305, 'THE INTELLIGENT', 21, '#1d4468');
    txt(471, 338, 'INVESTOR', 28, '#1d4468');
    txt(471, 392, 'BENJAMIN GRAHAM', 16, '#4a5260');
    for (let i = 0; i < 6; i++) line(596, 290 + i * 28, 748, 290 + i * 28, 2.5, '#9aa3ad');
  }
  // napkin pops onto right side of the desk on "napkin"
  if (c.since('napkin') > 0) {
    const nu = easeOutBack(clamp(c.since('napkin') / 0.4));
    X.save(); X.translate(965, 355); X.scale(nu, nu); X.rotate(0.06);
    rr(-118, -98, 236, 196, 6); fs('#fffdf7', 3.5);
    txt(0, -54, 'ON A NAPKIN:', 20, '#c0392b');
    txt(0, -8, 'STOCK =', 26, INK);
    txt(0, 30, 'REAL BUSINESS', 26, '#2d6a4f');
    X.restore();
  }
  if (c.since('worth') > 0) tag(600, 165, 'BUY BELOW INTRINSIC VALUE', c.since('worth') / 0.35, 28, '#2d6a4f');
}, { push: [1.04, 1.12], focus: [620, 360], hand: 1.2 });

def('a1_graham:value_diagram', c => {
  BG.lecture(0.62); p1_motes(c.t, 'rgba(200,255,180,0.28)', 12);
  const bob = Math.sin(twos(c.t) * 3) * 6;
  // Crisp $1.00 bill
  X.save(); X.translate(640, 315 + bob);
  rr(-290, -130, 580, 260, 12); fs('#7fb069', 5);
  rr(-268, -108, 536, 216, 6); fs('#95c47f', 3);
  circ(0, 0, 74); fs('#7fb069', 3.5);
  otxt(0, 4, '$1.00', 62, '#fbf7ee', 'center', 7);
  txt(-210, -70, '1', 36, '#1f3b2e'); txt(210, 72, '1', 36, '#1f3b2e');
  // 50¢ price tag taped onto corner on "fifty"
  const fu = clamp(c.since('fifty') / 0.35);
  if (fu > 0) {
    const s = easeOutBack(fu);
    X.save(); X.translate(185, -75); X.rotate(0.18); X.scale(s, s);
    rr(-82, -46, 164, 92, 8); fs(GOLD, 4);
    txt(0, -12, 'SALE PRICE', 18, '#5c3c09');
    txt(0, 20, '50¢', 40, RED);
    rr(-24, -60, 48, 22, 2); fs('rgba(245,238,210,0.85)', 2); // tape
    X.restore();
  }
  X.restore();
  if (c.since('dollar') > 0) tag(640, 520, 'MARGIN OF SAFETY', c.since('dollar') / 0.35, 34, '#2d6a4f');
}, { push: [1.03, 1.11], focus: [640, 350], hand: 1.3 });

def('a1_graham:columbia_wide', c => {
  BG.lecture(); p1_motes(c.t, 'rgba(255,244,210,0.32)', 12);
  p1_chalkboard(200, 100, 680, 230, 'SECURITY ANALYSIS — COLUMBIA');
  txt(540, 230, 'INTRINSIC VALUE  >  MARKET PRICE', 30, LIME);
  // Graham writing on blackboard
  const chX = 460 + Math.sin(twos(c.t) * 6) * 45;
  P('graham', {
    x: 470, y: 560, s: 0.96, f: 1, t: c.t, eyes: p1_blink(c.t, 0.5), mouth: 'smile',
    R: [chX, 270],
    holdR: (hx, hy) => { rr(hx - 3, hy - 14, 6, 18, 2); fs('#ffffff', 1.5); }
  });
  // Warren in front row taking notes on a notebook (no blocky deskTable box!)
  P('wyoung', {
    x: 865, y: 608, s: 0.96, f: -1, t: c.t, look: -1, eyes: 'wide', mouth: 'smile',
    L: [805, 482],
    R: [808 + Math.sin(twos(c.t) * 10) * 10, 474],
    holdR: (hx, hy) => { rr(hx - 28, hy - 6, 56, 36, 4); fs('#fbf7ee', 2.5); line(hx - 18, hy + 8, hx + 18, hy + 8, 2, '#9aa3ad'); }
  });
  tag(240, 120, 'COLUMBIA UNIVERSITY', c.tc / 0.35, 26);
}, { push: [1.0, 1.08], focus: [600, 380], hand: 1.3 });

def('a1_graham:grade_card', c => {
  BG.desk(0.22); p1_steam(1072, 405, c.t); p1_motes(c.t, 'rgba(255,240,190,0.3)', 10);
  rr(340, 140, 600, 420, 10); fs('#fbf7ee', 5);
  rr(340, 140, 600, 74, 10); fs('#1d4468', 4);
  txt(640, 178, 'COLUMBIA BUSINESS SCHOOL', 30, '#ffffff');
  txt(420, 265, 'STUDENT:  W. BUFFETT', 24, INK, 'left');
  txt(420, 310, 'COURSE:   SECURITY ANALYSIS', 24, INK, 'left');
  txt(420, 355, 'PROF:     BENJAMIN GRAHAM', 24, INK, 'left');
  line(385, 395, 895, 395, 2.5, '#cbd5e1');
  txt(420, 455, 'FINAL GRADE:', 30, INK, 'left');
  // Bold red A+ circled on "A"
  const au = clamp(c.since('A') / 0.45);
  if (au > 0) {
    const s = easeOutBack(clamp(au * 1.4));
    X.save(); X.translate(765, 455); X.scale(s, s);
    txt(0, 4, 'A+', 74, RED);
    X.beginPath(); X.arc(0, 0, 56, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease(au));
    X.strokeStyle = RED; X.lineWidth = 7; X.stroke();
    X.restore();
  }
  if (c.since('ever') > 0) tag(640, 520, 'ONLY A+ GRAHAM EVER GAVE', c.since('ever') / 0.35, 28, '#c0392b');
}, { push: [1.04, 1.13], focus: [640, 350], hand: 1.2 });

// ======================== a1_geico_knock ========================
def('a1_geico_knock:train_dc', c => {
  BG.geico_hq();
  X.fillStyle = 'rgba(130,165,205,0.22)'; X.fillRect(0, 0, 1280, 720);
  // Warren walks briskly up the snowy D.C. sidewalk toward GEICO HQ
  const wu = ease(clamp(c.tc / 10.0));
  const wx = lerp(180, 640, wu);
  P('wyoung', {
    x: wx, y: 605, s: 0.96, f: 1, t: c.t, walk: wu < 0.98,
    eyes: p1_blink(c.t, 0.8), mouth: 'smile',
    R: [wx + 36, 485],
    holdR: (hx, hy) => { rr(hx - 14, hy - 18, 28, 36, 3); fs('#f7e8a4', 2.5); }
  });
  p1_snowflakes(c.t);
  if (c.since('GEICO') > 0) tag(245, 125, 'JAN 1951 — WASHINGTON, D.C.', c.since('GEICO') / 0.35, 26);
}, { push: [1.0, 1.08], focus: [640, 400], whipIn: 1, hand: 1.6 });

def('a1_geico_knock:door_knock', c => {
  // Punch into the REAL painted double glass doors of GEICO HQ (centered at x=640) — ZERO fake grey door rectangle!
  plBg('geico_hq', 1.35, 640, 420);
  // Small red swinging CLOSED SATURDAY sign hung directly on the painted left glass door pane
  const knocking = c.since('bangs') > 0;
  const bang = knocking ? Math.max(0, Math.sin(c.t * 22)) : 0;
  X.save(); X.translate(592, 288); X.rotate(knocking ? Math.sin(c.t * 16) * 0.14 : 0.03);
  line(0, -34, 0, -22, 2.5, '#f1e6c8');
  rr(-54, -22, 108, 44, 5); fs(RED, 3);
  txt(0, -5, 'CLOSED', 18, '#ffffff'); txt(0, 12, 'SATURDAY', 14, '#ffe8a3');
  X.restore();
  // Young Warren knocking directly on the real painted glass door
  const fistX = knocking ? 544 + bang * 26 : 534;
  P('wyoung', {
    x: 462, y: 595, s: 1.04, f: 1, t: c.t,
    eyes: p1_blink(c.t, 0.4), mouth: 'flat', look: 1,
    R: [fistX, 392]
  });
  if (knocking && bang > 0.6) {
    for (const a of [-0.5, 0, 0.5]) line(576, 392, 576 + Math.cos(a) * 30, 392 + Math.sin(a) * 30, 4, GOLD);
  }
  p1_snowflakes(c.t);
}, { push: [1.02, 1.1], focus: [610, 385], hand: 1.8 });

def('a1_geico_knock:janitor_peek', c => {
  // Punch into the REAL painted double glass doors of GEICO HQ — ZERO fake grey door rectangle!
  plBg('geico_hq', 1.35, 640, 420);
  const openU = ease(clamp(c.since('opens') / 0.55));
  // Subtle dark interior doorway reveal slit on the right glass door as the janitor cracks it open
  if (openU > 0.02) {
    rr(640, 176, lerp(6, 98, openU), 286, 3); fs('rgba(16,22,32,0.86)', 2);
  }
  // Surprised janitor peeks right out of the real painted doorway and points UP on "sixth"
  const ptUp = c.since('sixth') > 0;
  P('janitor', {
    x: 696, y: 568, s: 0.96, f: -1, t: c.t, eyes: 'wide', mouth: 'o',
    R: ptUp ? [736, 312] : [648, 435],
    L: [744, 468]
  });
  P('wyoung', {
    x: 465, y: 595, s: 1.02, f: 1, t: c.t, lean: 0.12,
    eyes: 'wide', mouth: 'smile'
  });
  p1_snowflakes(c.t);
  if (ptUp) tag(760, 215, 'ONE GUY ON THE 6TH FLOOR', c.since('sixth') / 0.35, 28, '#2d6a4f');
}, { push: [1.03, 1.1], focus: [600, 385], hand: 1.5 });

def('a1_geico_knock:davidson_desk', c => {
  // Existing painted boardroom table — NO fake brown deskTable() drawn over it!
  p1_boardroomBg();
  p1_motes(c.t, 'rgba(255,244,210,0.34)', 12);
  const scribble = Math.sin(twos(c.t) * 18) * 14;
  seated([
    ['davidson', { x: 420, y: 585, s: 1.0, f: 1, t: c.t, pose: 'gesture', eyes: p1_blink(c.t, 0.6), mouth: 'smile', lean: 0.12 }],
    ['wyoung', { x: 820, y: 585, s: 1.0, f: -1, t: c.t, eyes: 'wide', mouth: 'smile', lean: 0.14, R: [735 + scribble, 458] }]
  ], () => {
    p1_boardroomTableMask();
    paperSheet(555, 464, 170, 56, -0.04, 3, 'INSURANCE');
    paperSheet(735, 466, 122, 54, 0.06, 4, 'NOTES');
  });
  if (c.since('Lorimer') > 0) tag(355, 165, 'LORIMER DAVIDSON', c.since('Lorimer') / 0.35, 26);
  if (c.since('five') > 0) tag(630, 225, 'PLANNED: 5 MINUTES', c.since('five') / 0.35, 26, '#c0392b');
}, { push: [1.02, 1.09], focus: [620, 390], hand: 1.4 });

def('a1_geico_knock:clock_spin', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(12,16,24,0.45)'; X.fillRect(0, 0, 1280, 720);
  p1_motes(c.t, 'rgba(255,245,210,0.28)', 10);
  // large wall clock sweeping 11:00 -> 3:00 (4 hours)
  const sweep = ease(clamp(c.tc / 6.5));
  const cx = 365, cy = 310, cr = 135;
  circ(cx, cy, cr + 12); fs('#5c3d22', 4);
  circ(cx, cy, cr); fs('#fbf7ee', 4);
  // green 4-hour wedge from 11:00 (-2*PI/3) to 3:00 (0)
  const a0 = -Math.PI * 2 / 3, a1 = lerp(a0, 0, sweep);
  X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, cr - 10, a0, a1); X.closePath();
  X.fillStyle = 'rgba(118,185,0,0.28)'; X.fill();
  for (let h = 0; h < 12; h++) {
    const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
    line(cx + Math.cos(a) * (cr - 20), cy + Math.sin(a) * (cr - 20), cx + Math.cos(a) * (cr - 8), cy + Math.sin(a) * (cr - 8), 3.5, INK);
  }
  const minA = -Math.PI / 2 + sweep * Math.PI * 8;
  const hrA = a1;
  line(cx, cy, cx + Math.cos(minA) * (cr * 0.76), cy + Math.sin(minA) * (cr * 0.76), 4, INK);
  line(cx, cy, cx + Math.cos(hrA) * (cr * 0.52), cy + Math.sin(hrA) * (cr * 0.52), 7, RED);
  circ(cx, cy, 8); fs(INK, 0);

  // yellow legal pad filling up on right
  rr(620, 175, 440, 370, 10); fs('#fff5b8', 4);
  rr(620, 175, 440, 54, 10); fs('#c83e2b', 3);
  txt(840, 204, 'GEICO NOTES', 26, '#ffffff');
  const notes = ['NO EXPENSIVE AGENTS', 'SELL DIRECT TO DRIVERS', 'ROCK-BOTTOM PRICES', 'HUGE COST ADVANTAGE', 'BUY GEICO STOCK!'];
  const shown = Math.min(notes.length, Math.floor(c.tc / 1.45) + 1);
  for (let i = 0; i < shown; i++) {
    txt(655, 275 + i * 52, '✓  ' + notes[i], 24, i === 4 ? '#2d6a4f' : INK, 'left');
  }
  if (c.since('four') > 0) tag(365, 505, '4 STRAIGHT HOURS', c.since('four') / 0.35, 30, '#2d6a4f');
  if (c.since('half') > 0) stamp(840, 385, '>50% NET WORTH', c.since('half') / 0.35, '#2d6a4f');
}, { push: [1.02, 1.09], focus: [620, 360], hand: 1.4 });

def('a1_geico_knock:counter_columbia', c => {
  BG.geico_hq();
  // evening dusk wash
  X.fillStyle = 'rgba(26,22,56,0.32)'; X.fillRect(0, 0, 1280, 720);
  glow(220, 210, 180, 'rgba(255,216,120,A)', 0.25);
  const wx = lerp(280, 880, ease(c.u));
  P('wyoung', {
    x: wx, y: 605, s: 1.02, f: 1, t: c.t, walk: true,
    eyes: p1_blink(c.t, 1.2), mouth: 'smile',
    R: [wx + 42, 470],
    holdR: (hx, hy) => { rr(hx - 14, hy - 20, 28, 38, 3); fs('#fff5b8', 2.5); }
  });
  p1_snowflakes(c.t);
  if (c.since('GEICO') > 0) tag(420, 200, '$9,800 INTO GEICO', c.since('GEICO') / 0.35, 30, '#2d6a4f');
  if (c.since('forty') > 0) tag(720, 285, 'PAYS OFF 45 YEARS LATER', c.since('forty') / 0.35, 28);
}, { push: [1.0, 1.08], focus: [600, 390], hand: 1.5 });

// ======================== a1_omaha_return ========================
def('a1_omaha_return:omaha_train', c => {
  BG.omaha_street(); p1_clouds(c.t); p1_motes(c.t);
  const wu = ease(clamp(c.tc / 6.0));
  const wx = lerp(220, 760, wu);
  P('wyoung', {
    x: wx, y: 605, s: 1.0, f: 1, t: c.t, walk: wu < 0.98,
    eyes: p1_blink(c.t, 0.5), mouth: 'smile',
    R: [wx + 32, 520],
    holdR: (hx, hy) => { rr(hx - 20, hy, 44, 34, 5); fs('#7a4b2a', 3); rr(hx - 8, hy - 7, 18, 8, 2); fs('#523018', 2); }
  });
  tag(265, 125, 'OMAHA, NEBRASKA — 1956', c.tc / 0.35, 28);
}, { push: [1.0, 1.08], focus: [600, 400], whipIn: 1, hand: 1.5 });

def('a1_omaha_return:savings_ledger', c => {
  BG.desk(0.22); p1_steam(1072, 405, c.t); p1_motes(c.t, 'rgba(255,240,190,0.3)', 10);
  rr(280, 135, 680, 425, 10); fs('#fbf7ee', 5);
  rr(280, 135, 680, 68, 10); fs('#244a34', 4);
  txt(620, 170, 'PERSONAL SAVINGS LEDGER — 1956', 26, '#f7e6b7');
  const rows = [
    ['1936  COKE 6-PACK', '$0.25'],
    ['1945  NEBRASKA FARM', '$1,200'],
    ['1951  GEICO STOCK', '$9,800'],
    ['1956  SAVINGS TOTAL', '$174,000']
  ];
  for (let i = 0; i < rows.length; i++) {
    const ry = 250 + i * 68, isLast = i === 3;
    if (isLast) { rr(310, ry - 26, 620, 54, 6); fs('rgba(118,185,0,0.18)', 2.5); }
    txt(340, ry, rows[i][0], isLast ? 28 : 24, INK, 'left');
    txt(900, ry, rows[i][1], isLast ? 34 : 26, isLast ? '#2d6a4f' : '#4a5260', 'right');
  }
  const u = clamp(c.since('seventy') / 0.45);
  if (u > 0) line(710, 476, lerp(710, 910, ease(u)), 476, 5, '#2d6a4f');
  if (c.since('seventy') > 0) tag(620, 520, 'AGE 25 SAVINGS: $174,000', c.since('seventy') / 0.35, 28, '#2d6a4f');
}, { push: [1.04, 1.12], focus: [620, 350], hand: 1.2 });

def('a1_omaha_return:dining_table', c => {
  // Warm indoor boardroom table — NO outdoor diner, NO fake brown deskTable()!
  p1_boardroomBg();
  X.fillStyle = 'rgba(255,195,120,0.10)'; X.fillRect(0, 0, 1280, 720);
  p1_motes(c.t, 'rgba(255,240,195,0.34)', 12);
  const slide = ease(clamp(c.since('put') / 1.1));
  seated([
    ['doris',    { x: 225, y: 552, s: 0.88, f: 1, t: c.t, eyes: p1_blink(c.t, 0.2), mouth: 'smile', R: [lerp(310, 470, slide), 462] }],
    ['howard',   { x: 395, y: 552, s: 0.88, f: 1, t: c.t, eyes: p1_blink(c.t, 1.1), mouth: 'smile', R: [lerp(455, 550, slide), 462] }],
    ['wyoung',   { x: 640, y: 548, s: 0.98, f: 0, t: c.t, eyes: p1_blink(c.t, 0.7), mouth: 'smile', L: [590, 462], R: [690, 462], elbow: 0.35 }],
    ['neighbor', { x: 885, y: 552, s: 0.88, f: -1, t: c.t, eyes: p1_blink(c.t, 1.7), mouth: 'smile', L: [lerp(825, 730, slide), 462] }],
    ['suit',     { x: 1055, y: 552, s: 0.88, f: -1, t: c.t, eyes: p1_blink(c.t, 2.3), mouth: 'smile', L: [lerp(965, 810, slide), 462] }]
  ], () => {
    p1_boardroomTableMask();
    // checks sliding cleanly across the existing painted wooden table toward Warren
    if (c.since('put') > 0) {
      p1_check(lerp(330, 560, slide), 464, -0.05, '$25,000');
      p1_check(lerp(450, 610, slide), 468, 0.04, '$35,000');
      p1_check(lerp(880, 690, slide), 464, -0.04, '$25,000');
      p1_check(lerp(980, 720, slide), 468, 0.06, '$20,000');
    }
  });
  if (c.since('Partnership') > 0) tag(640, 165, 'BUFFETT PARTNERSHIP LTD.', c.since('Partnership') / 0.35, 30);
  if (c.since('five') > 0) tag(640, 240, '$105,000 FROM FAMILY & FRIENDS', c.since('five') / 0.35, 28, '#2d6a4f');
}, { push: [1.02, 1.09], focus: [640, 400], hand: 1.4 });

def('a1_omaha_return:hundred_bill', c => {
  BG.desk(0.2); p1_steam(1072, 405, c.t); p1_motes(c.t, 'rgba(255,240,190,0.32)', 10);
  // stack of $105,000 in partner checks on left
  for (let i = 0; i < 6; i++) p1_check(420 + i * 4, 415 - i * 10, -0.04 + (i % 2) * 0.03, '$105,000');
  txt(430, 470, 'PARTNERS: $105,000', 26, '#ffffff');
  // Warren slides a single crisp $100 bill onto the pile
  const su = ease(clamp(c.tc / 1.3));
  const bx = lerp(1080, 775, su);
  X.save(); X.translate(bx, 385); X.rotate(lerp(0.18, -0.04, su));
  rr(-115, -52, 230, 104, 8); fs('#7fb069', 4);
  rr(-102, -40, 204, 80, 4); fs('#95c47f', 2.5);
  otxt(0, 2, '$100', 46, '#fbf7ee', 'center', 6);
  X.restore();
  txt(775, 470, 'WARREN: $100', 26, LIME);
  if (c.since('zero') > 0) tag(350, 195, '0% MANAGEMENT FEE', c.since('zero') / 0.35, 30, '#2d6a4f');
  if (c.since('six') > 0) tag(780, 195, 'MUST BEAT 6% RETURN', c.since('six') / 0.35, 30, '#2d6a4f');
  if (c.since('stucco') > 0) tag(620, 535, 'NEXT: OMAHA STUCCO HOUSE', c.since('stucco') / 0.35, 28);
}, { push: [1.03, 1.1], focus: [610, 360], hand: 1.2 });

def('a1_omaha_return:house_movein', c => {
  BG.omaha_house(); p1_clouds(c.t); p1_motes(c.t);
  const wu = ease(clamp(c.tc / 2.2));
  const wx = lerp(320, 540, wu);
  P('wyoung', {
    x: wx, y: 566, s: 0.96, f: 1, t: c.t, walk: wu < 0.98,
    eyes: p1_blink(c.t, 0.9), mouth: 'smile',
    R: [wx + 44, 452],
    holdR: (hx, hy) => {
      for (let i = 0; i < 4; i++) { rr(hx - 18, hy - i * 9, 38, 10, 2); fs(i % 2 ? '#fbf7ee' : '#e2e8f0', 2); }
    }
  });
  p1_motes(c.t, 'rgba(255,240,180,0.45)', 10);
  if (c.since('thirty') > 0) tag(760, 195, '$31,500 — 1958', c.since('thirty') / 0.35, 32, '#2d6a4f');
  if (c.since('reads') > 0) tag(760, 275, 'READS 6 HOURS / DAY', c.since('reads') / 0.35, 26);
  if (c.since('ignores') > 0) tag(760, 350, 'IGNORES WALL STREET', c.since('ignores') / 0.35, 26, '#c0392b');
}, { push: [1.0, 1.09], focus: [600, 380], hand: 1.5 });

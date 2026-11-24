// a4: ACT IV — THE GUARDIAN OF WALL STREET (1991–2017)
// Shots: a4_card, a4_salomon, a4_geico_buy, a4_dotcom, a4_2008, a4_million_bet
// All helpers prefixed g4_ so global names never collide.

function g4_check(x, y, w, h, rot, payee, amount, memo, sig = 'Warren E. Buffett') {
  X.save(); X.translate(x, y); X.rotate(rot);
  X.save(); X.shadowColor = 'rgba(0,0,0,0.35)'; X.shadowBlur = 16; X.shadowOffsetY = 6;
  rr(-w / 2, -h / 2, w, h, 8); fs('#f7f3e3', 4); X.restore();
  rr(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 4);
  X.lineWidth = 2; X.strokeStyle = '#9aa88c'; X.stroke();
  rr(-w / 2 + 12, -h / 2 + 12, w - 24, 40, 3); fs('#24384d', 0);
  txt(-w / 2 + 28, -h / 2 + 32, 'BERKSHIRE HATHAWAY INC. · OMAHA, NE', 18, '#f1e6c8', 'left');
  txt(w / 2 - 26, -h / 2 + 32, 'NO. 1996', 16, GOLD, 'right');
  txt(-w / 2 + 28, -h / 2 + 78, 'PAY TO:', 16, '#5c6670', 'left');
  txt(-w / 2 + 102, -h / 2 + 76, payee, 26, INK, 'left');
  line(-w / 2 + 98, -h / 2 + 94, w / 2 - 220, -h / 2 + 94, 2, '#9aa3ad');
  rr(w / 2 - 204, -h / 2 + 58, 180, 48, 6); fs('#ffffff', 2.5);
  txt(w / 2 - 114, -h / 2 + 83, amount, 24, '#1b5e20');
  txt(-w / 2 + 28, h / 2 - 58, 'MEMO: ' + memo, 16, '#5c6670', 'left');
  line(-w / 2 + 28, h / 2 - 34, -20, h / 2 - 34, 2, '#9aa3ad');
  bigText(w / 2 - 125, h / 2 - 48, sig, 24, '#1c355e', 'center', 'Hand');
  line(w / 2 - 220, h / 2 - 34, w / 2 - 28, h / 2 - 34, 2, '#9aa3ad');
  X.restore();
}

function g4_newspaper(x, y, s, rot, masthead, dateStr, headline, subline, accent = '#c0392b') {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.save(); X.shadowColor = 'rgba(0,0,0,0.42)'; X.shadowBlur = 18; X.shadowOffsetY = 8;
  rr(-240, -165, 480, 330, 6); fs('#f4efe2', 4); X.restore();
  line(-220, -112, 220, -112, 4, INK);
  line(-220, -104, 220, -104, 2, INK);
  txt(0, -135, masthead, 32, INK);
  txt(0, -90, dateStr, 15, '#555d66');
  rr(-218, -74, 436, 72, 4); fs(accent, 0);
  txt(0, -38, headline, headline.length > 22 ? 26 : 34, '#ffffff');
  if (subline) txt(0, 18, subline, 20, INK);
  for (let col = 0; col < 3; col++) {
    const cx = -212 + col * 148;
    for (let r = 0; r < 5; r++) {
      line(cx, 46 + r * 20, cx + 126 - (r % 2) * 24, 46 + r * 20, 4, '#9aa3ad');
    }
  }
  X.restore();
}

function g4_briefcase(x, y, s = 1, col = '#d4a634', label = '') {
  X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.arc(0, -40, 18, Math.PI, 0); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
  rr(-58, -36, 116, 76, 8); fs(col, 3.5);
  line(-56, -8, 56, -8, 3, INK);
  rr(-34, -14, 14, 14, 2); fs('#fff4c4', 2);
  rr(20, -14, 14, 14, 2); fs('#fff4c4', 2);
  if (label) txt(0, 18, label, 16, INK);
  X.restore();
}

function g4_phone(x, y, s, t, ringing, label) {
  const sh = ringing ? Math.sin(t * 48) * 6 : 0;
  const rot = ringing ? Math.sin(t * 44) * 0.14 : 0;
  X.save(); X.translate(x + sh, y); X.scale(s, s);
  rr(-54, -22, 108, 48, 10); fs('#c0392b', 3.5);
  X.save(); X.translate(0, -24); X.rotate(rot);
  rr(-62, -14, 124, 22, 10); fs('#a93226', 3.5);
  rr(-64, -10, 26, 20, 6); fs('#922b21', 3);
  rr(38, -10, 26, 20, 6); fs('#922b21', 3);
  X.restore();
  circ(0, 4, 14); fs('#f7f3e3', 2.5);
  if (ringing) {
    for (const dir of [-1, 1]) {
      for (let i = 1; i <= 2; i++) {
        X.beginPath();
        X.arc(dir * 52, -32, 14 + i * 11, dir < 0 ? Math.PI * 0.75 : -Math.PI * 0.25, dir < 0 ? Math.PI * 1.25 : Math.PI * 0.25);
        X.lineWidth = 3.5; X.strokeStyle = GOLD; X.stroke();
      }
    }
  }
  if (label) {
    rr(-72, 32, 144, 26, 5); fs('#181c24', 2.5);
    txt(0, 46, label, 15, GOLD);
  }
  X.restore();
}

function g4_floatTank(x, y, w, h, fillFrac, t, label, amount) {
  X.save(); X.translate(x, y);
  rr(-w / 2, -h / 2, w, h, 14); fs('rgba(20,28,38,0.88)', 4);
  const fh = Math.max(12, (h - 16) * clamp(fillFrac));
  const topY = h / 2 - 8 - fh;
  X.save();
  rr(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 10); X.clip();
  X.beginPath();
  X.moveTo(-w / 2, h / 2);
  for (let i = 0; i <= 16; i++) {
    const px = -w / 2 + (w * i) / 16;
    const py = topY + Math.sin(t * 5 + i * 0.7) * 6;
    X.lineTo(px, py);
  }
  X.lineTo(w / 2, h / 2); X.closePath();
  X.fillStyle = '#e5b83b'; X.fill();
  for (let i = 0; i < 6; i++) {
    const bx = -w * 0.34 + ((i * 53) % Math.max(20, Math.round(w * 0.68)));
    const by = h / 2 - 14 - ((t * 48 + i * 37) % Math.max(20, fh - 12));
    circ(bx, by, 5 + (i % 3) * 2); X.fillStyle = 'rgba(255,250,210,0.55)'; X.fill();
  }
  X.restore();
  rr(-w / 2, -h / 2, w, h, 14); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  for (let i = 1; i < 4; i++) {
    const gy = -h / 2 + (h * i) / 4;
    line(-w / 2 + 12, gy, -w / 2 + 30, gy, 3, 'rgba(255,255,255,0.45)');
  }
  if (label) txt(0, -h / 2 - 22, label, 24, '#ffffff');
  if (amount) otxt(0, 6, amount, 36, '#ffffff', 'center', 7);
  X.restore();
}

function g4_dotcomBubble(x, y, r, label, t, alpha = 1) {
  if (alpha <= 0 || r <= 1) return;
  X.save(); X.globalAlpha = alpha;
  const wob = 1 + 0.04 * Math.sin(t * 5 + x * 0.03);
  glow(x, y, r * 1.45, 'rgba(118,185,0,A)', 0.25 * alpha);
  ell(x, y, r * wob, r / wob);
  X.fillStyle = 'rgba(118,225,90,0.22)'; X.fill();
  X.lineWidth = 3.5; X.strokeStyle = LIME; X.stroke();
  ell(x - r * 0.32, y - r * 0.32, r * 0.22, r * 0.12, -0.5);
  X.fillStyle = 'rgba(255,255,255,0.55)'; X.fill();
  if (label) txt(x, y + 2, label, clamp(r * 0.36, 14, 34), '#eaffd0');
  X.restore();
}

function g4_mic(x, y, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-22, -6, 44, 12, 4); fs('#2b303a', 2.5);
  X.beginPath(); X.moveTo(0, -6); X.quadraticCurveTo(0, -48, 16, -64);
  X.lineWidth = 5; X.strokeStyle = '#3a404c'; X.stroke();
  X.save(); X.translate(18, -66); X.rotate(0.5);
  rr(-7, -14, 14, 24, 6); fs('#1f242d', 2.5); X.restore();
  X.restore();
}

function g4_cameraFlash(x, y, r, alpha) {
  if (alpha <= 0.02) return;
  X.save(); X.globalAlpha = alpha;
  glow(x, y, r * 1.8, 'rgba(255,255,255,A)', 0.75 * alpha);
  X.fillStyle = '#ffffff';
  poly([[x, y - r], [x + r * 0.18, y - r * 0.18], [x + r, y], [x + r * 0.18, y + r * 0.18],
        [x, y + r], [x - r * 0.18, y + r * 0.18], [x - r, y], [x - r * 0.18, y - r * 0.18]]);
  X.fill();
  X.restore();
}

function g4_cardboardBox(x, y, s = 1, label = 'LEHMAN') {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-36, -28, 72, 54, 4); fs('#c59b6d', 3);
  line(-36, -12, 36, -12, 2.5, INK);
  rr(-10, -24, 20, 8, 2); fs('#8f6841', 1.5);
  paperSheet(-12, -38, 24, 28, -0.15, 2);
  paperSheet(14, -36, 22, 24, 0.2, 2);
  if (label) txt(0, 8, label, 13, '#4a321d');
  X.restore();
}

// =========================================================================
// SHOT: a4_card
// =========================================================================
def('a4_card:capitol_wide', c => {
  BG.congress(0.32);
  // Dramatic moving storm clouds along upper band
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 250 + c.tc * 22) % 1560) - 140;
    const cy = 78 + (i % 3) * 28;
    ell(cx, cy, 135, 34); X.fillStyle = 'rgba(26,34,48,0.45)'; X.fill();
  }
  // Fire glow on Wall Street horizon when "house catches fire"
  const fireU = clamp(c.since('fire', c.start) / 0.7);
  if (fireU > 0) {
    glow(1060, 480, 360, 'rgba(235,95,35,A)', 0.42 * fireU * (0.85 + 0.15 * Math.sin(c.t * 14)));
  }
  // Marble steps foreground band
  for (let s = 0; s < 4; s++) {
    rr(-40, 520 + s * 26, 1360, 28, 2); fs(s % 2 ? '#d6d1c4' : '#e4dfd2', 2.5);
  }
  // Panicked Wall Street suits hurrying past in background
  for (let i = 0; i < 2; i++) {
    const sx = lerp(1240 + i * 160, 520 + i * 180, ease(clamp((c.tc - 2.2) / 5.5)));
    P(i ? 'suit2' : 'suit', { x: sx, y: 545, s: 0.78, f: -1, walk: c.tc > 2.2, eyes: 'wide', mouth: 'o', t: c.t + i });
  }
  // Calm Warren stepping forward on the left ("the adult Wall Street calls")
  const stepU = ease(clamp(c.since('adult', c.start) / 1.4));
  const wx = lerp(220, 360, stepU);
  P('wmid', { x: wx, y: 598, s: 1.02, f: 1, walk: stepU > 0.02 && stepU < 0.98, mouth: 'flat', t: c.t });
  brows(hp('wmid', { x: wx, y: 598, s: 1.02, f: 1 }), -1, 0.25);
  tag(165, 108, 'THE 1990s', c.tc / 0.4, 28);
}, { push: [1.0, 1.06], focus: [640, 340] });

// =========================================================================
// SHOT: a4_salomon
// =========================================================================
def('a4_salomon:salomon_desk', c => {
  BG.exchange_floor(0.26);
  const redPulse = 0.10 + 0.12 * Math.abs(Math.sin(c.t * 9));
  X.fillStyle = `rgba(220,40,30,${redPulse})`; X.fillRect(0, 0, 1280, 720);
  // Bond trading screens glowing red strictly in upper band (y=130..235)
  for (let i = 0; i < 3; i++) {
    const sx = 175 + i * 310;
    rr(sx, 130, 220, 102, 8); fs('#181c26', 3.5);
    txt(sx + 110, 162, i === 1 ? 'US TREASURY' : 'SALOMON BOND', 19, '#ff7b7b');
    txt(sx + 110, 202, i === 1 ? 'BID LIMIT!' : 'ALERT', 26, RED);
  }
  // Flying papers strictly in upper half (y=135..295), never covering traders' faces
  const blowU = clamp(c.since('blows', c.start) / 0.8);
  if (blowU > 0) {
    for (let i = 0; i < 6; i++) {
      const px = 220 + i * 165 + Math.sin(i * 3 + c.t * 2) * 32 * blowU;
      const py = lerp(295, 145 + (i % 3) * 36, ease(blowU));
      paperSheet(px, py, 66, 46, (i - 2.5) * 0.55 * blowU, 2);
    }
  }
  // Stamps cleanly in upper half (y=130..310)
  stamp(410, 245, 'ILLEGAL BIDS', c.since('scandal', c.start) / 0.35, RED);
  stamp(845, 290, 'TREASURY SCANDAL', c.since('blows', c.start) / 0.35, RED);

  // Panicked traders clearly below at y=595, faces completely uncovered
  seated([
    ['suit',  { x: 350, y: 595, s: 0.90, f: 1, eyes: 'wide', mouth: 'o', t: c.t }],
    ['suit2', { x: 890, y: 595, s: 0.90, f: -1, eyes: 'wide', mouth: 'flat', t: c.t + 0.5 }],
  ], () => {
    deskTable(180, 1100, 492, '#7e6752');
    paperSheet(510, 480, 110, 48, -0.1, 2, 'BID #44');
    paperSheet(730, 480, 110, 48, 0.12, 2, 'TREASURY');
  });
  const h1 = hp('suit', { x: 350, y: 595, s: 0.90, rise: 0, f: 1 });
  brows(h1, 3, -0.45); sweat(h1.x - 26, h1.y - 12, 0.85, c.t * 1.4);
  const h2 = hp('suit2', { x: 890, y: 595, s: 0.90, rise: 0, f: -1 });
  brows(h2, 3, -0.4); sweat(h2.x + 26, h2.y - 12, 0.85, c.t * 1.4 + 0.4);
  tag(170, 104, '1991 · WALL STREET', c.tc / 0.35, 24);
}, { push: [1.0, 1.09], focus: [640, 345], hand: 3.0 });

def('a4_salomon:salomon_fire', c => {
  BG.wall_street(0.45);
  const uCov = clamp(c.since('cover', c.start) / 0.55);
  const uBan = clamp(c.since('ban', c.start) / 0.55);
  const uBnk = clamp(c.since('bankrupt', c.start) / 0.55);
  const uPan = clamp(c.since('panic', c.start) / 1.4);
  const uWar = clamp(c.since('Warren', c.start) / 1.2);

  // Headlines & stamps strictly in upper half (y=130..325), never covering traders below
  if (c.since('illegal', c.start) > 0 && uCov < 0.8) {
    stamp(640, 215, 'ILLEGAL TREASURY BIDS', c.since('illegal', c.start) / 0.35, RED);
  }
  if (uCov > 0) {
    const s1 = easeOutBack(uCov) * 0.58;
    const rot1 = lerp(-2.4, -0.07, ease(uCov));
    g4_newspaper(405, 225, s1, rot1, 'WALL STREET CHRONICLE', 'AUGUST 1991', 'SALOMON SCANDAL', 'EXECUTIVES COVER UP BIDS', '#b82820');
  }
  if (uBan > 0) {
    const s2 = easeOutBack(uBan) * 0.58;
    const rot2 = lerp(2.6, 0.06, ease(uBan));
    g4_newspaper(790, 232, s2, rot2, 'THE FINANCIAL POST', 'TREASURY BAN THREAT', 'BANK FACES COLLAPSE', 'GOVT MOVES TO BAN SALOMON', '#8c1d18');
  }
  if (uBnk > 0) {
    stamp(640, 230, 'BANKRUPT OVERNIGHT', uBnk, RED);
  }

  // Panicked traders clearly below at y=595, faces completely uncovered
  const traderX = lerp(320, 275, clamp(c.tc / 6));
  P('suit', { x: traderX, y: 595, s: 0.88, f: 1, eyes: 'sly', mouth: 'flat', pose: 'hold',
    holdR: (hx, hy) => paperSheet(hx + 16, hy - 6, 56, 42, 0.18, 2, 'BIDS'), t: c.t });
  P('suit2', { x: 960, y: 595, s: 0.88, f: -1, eyes: 'wide', mouth: 'flat', pose: 'slump', t: c.t });
  const he = hp('suit2', { x: 960, y: 595, s: 0.88, f: -1 });
  sweat(he.x + 26, he.y - 10, 0.85, c.t * 1.3);

  if (uPan > 0) {
    const px = lerp(1240, 470, ease(uPan));
    P('suit', { x: px, y: 595, s: 0.90, f: -1, walk: true, eyes: 'wide', mouth: 'o', t: c.t * 1.4 });
  }
  // Beat 4: Warren flies Omaha -> NY
  if (uWar > 0) {
    rr(140, 108, 490, 48, 10); fs('rgba(16,22,32,0.92)', 3);
    txt(385, 133, 'OMAHA  --->  NEW YORK', 24, GOLD);
    const wx = lerp(-90, 195, ease(uWar));
    P('wmid', { x: wx, y: 595, s: 0.96, f: 1, walk: uWar < 0.95, mouth: 'flat',
      holdR: (hx, hy) => g4_briefcase(hx + 10, hy + 24, 0.6, '#4e3b2c'), t: c.t });
  }
}, { push: [1.0, 1.07], focus: [640, 345], hand: 2.0 });

def('a4_salomon:warren_ny', c => {
  // Real painted conference table in BG.boardroom() — no fake deskTable or colliding props
  BG.boardroom(0.18);
  const walkU = ease(clamp(c.tc / 1.4));
  const fireU = ease(clamp(c.since('fires', c.start) / 1.1));
  const wx = lerp(110, 350, walkU);
  const e1x = lerp(760, 1280, fireU);
  const e2x = lerp(960, 1480, fireU);

  // Sweating executives scurrying out on "fires"
  P('suit',  { x: e1x, y: 592, s: 0.94, f: fireU > 0.05 ? 1 : -1, walk: fireU > 0.05, eyes: 'wide', mouth: 'o', t: c.t });
  P('suit2', { x: e2x, y: 592, s: 0.94, f: fireU > 0.05 ? 1 : -1, walk: fireU > 0.05, eyes: 'wide', mouth: 'flat', t: c.t + 0.4 });
  if (fireU < 0.4) {
    const h1 = hp('suit', { x: e1x, y: 592, s: 0.94, f: -1 });
    brows(h1, 3, -0.5); sweat(h1.x + 28, h1.y - 12, 0.9, c.t * 1.5);
  }

  // Stern Warren walks in and takes command of the boardroom
  P('wmid', { x: wx, y: 595, s: 1.04, f: 1, walk: walkU < 0.96,
    pose: fireU > 0.02 ? 'point' : 'stand', mouth: 'flat', t: c.t });
  brows(hp('wmid', { x: wx, y: 595, s: 1.04, f: 1 }), -1, 0.55);

  if (c.since('dollar', c.start) > 0) tag(350, 200, 'SALARY: $1 / YEAR', c.since('dollar', c.start) / 0.35, 28, GREEN);
  if (c.since('fires', c.start) > 0) stamp(810, 210, 'FIRED', c.since('fires', c.start) / 0.35, RED);
}, { push: [1.02, 1.10], focus: [590, 355], whipIn: 1 });

def('a4_salomon:congress_seat', c => {
  BG.congress(0.28);
  // Subtle Capitol committee seal backdrop
  circ(640, 185, 62); fs('rgba(20,30,48,0.75)', 3);
  txt(640, 185, 'U.S. CONGRESS', 17, GOLD);

  // Warren alone at witness table
  seated([
    ['wmid', { x: 640, y: 552, s: 1.08, f: 0, look: 0, mouth: 'flat', eyes: 'dot', t: c.t }],
  ], () => {
    deskTable(290, 990, 445, '#7c5333');
    g4_mic(565, 445, 1.05);
    g4_mic(715, 445, 1.05);
    paperSheet(465, 434, 115, 44, -0.06, 2, 'NOTES');
    rr(790, 412, 26, 33, 4); fs('#bfe4ff', 2.5); // water glass
  });
  brows(hp('wmid', { x: 640, y: 552, s: 1.08, rise: 0, f: 0 }), -1, 0.35);

  // Foreground press silhouettes + popping camera flashes
  crowd(645, 9, c.t, '#12151e', 7);
  const flashSpots = [[180, 430], [1090, 410], [260, 270], [1010, 260], [340, 470], [920, 440]];
  let maxFlash = 0;
  for (let i = 0; i < flashSpots.length; i++) {
    const cyc = ((c.t * 1.45 + i * 0.39) % 1.25);
    const a = cyc < 0.14 ? 1 - cyc / 0.14 : 0;
    if (a > maxFlash) maxFlash = a;
    g4_cameraFlash(flashSpots[i][0], flashSpots[i][1], 62, a);
  }
  if (maxFlash > 0.3) {
    X.fillStyle = `rgba(255,255,255,${(maxFlash - 0.3) * 0.18})`;
    X.fillRect(0, 0, 1280, 720);
  }
  if (c.since('rule', c.start) > 0) tag(245, 145, 'ON THE RECORD · 1991', c.since('rule', c.start) / 0.35, 22);
  if (c.since('lose', c.start) > 0) {
    const u = clamp(c.since('lose', c.start) / 0.35);
    X.save(); X.globalAlpha = u;
    rr(330, 482, 620, 58, 10); fs('rgba(12,16,24,0.88)', 3);
    txt(640, 512, '"LOSE MONEY FOR THE FIRM..."', 26, '#f4efe2');
    X.restore();
  }
}, { push: [1.12, 1.25], focus: [640, 380] });

def('a4_salomon:quote_card', c => {
  // Hard cut to dark slate
  X.fillStyle = '#0f141e'; X.fillRect(0, 0, 1280, 720);
  const uShred = clamp(c.since('shred', c.start) / 0.32);
  const uRuth  = clamp(c.since('ruthless', c.start) / 0.28);
  const uSurv  = clamp(c.since('survives', c.start) / 0.35);
  const shake = uRuth > 0 && uRuth < 0.65 ? Math.sin(c.t * 85) * 9 * (1 - uRuth / 0.65) : 0;

  if (uRuth > 0) {
    glow(680, 442, 420, 'rgba(231,76,60,A)', 0.28 * clamp(uRuth * 2));
  }

  X.save(); X.translate(shake, 0);
  // Left: Warren close-up acting with stern intensity
  P('wmid', { x: 235, y: 650, s: 1.38, f: 1, look: 1, mouth: 'flat', eyes: 'dot', t: c.t });
  brows(hp('wmid', { x: 235, y: 650, s: 1.38, f: 1 }), -1, uRuth > 0 ? 0.72 : 0.38);

  // Right: dark slate quote card panel (clear of top-right counter x>940,y<125 and bottom subs y>615)
  rr(420, 145, 795, 395, 14); fs('#161d2b', 4);
  line(450, 195, 515, 195, 5, GOLD);

  txt(455, 232, '"LOSE MONEY FOR THE FIRM,', 30, '#d8dde6', 'left');
  txt(455, 272, 'AND I WILL BE UNDERSTANDING.', 30, '#d8dde6', 'left');

  if (uShred > 0) {
    X.save(); X.globalAlpha = uShred;
    txt(455, 332, 'LOSE A SHRED OF REPUTATION', 32, '#ffffff', 'left');
    txt(455, 372, 'FOR THE FIRM, AND I WILL BE', 32, '#ffffff', 'left');
    X.restore();
  }
  if (uRuth > 0) {
    // Dramatic slam-in on exact word "ruthless"
    const slamSc = lerp(1.9, 1.0, easeOutBack(clamp(uRuth * 1.4)));
    if (uRuth < 0.55) {
      X.save(); X.globalAlpha = 1 - uRuth / 0.55;
      circ(655, 442, 40 + uRuth * 260); X.lineWidth = 6; X.strokeStyle = RED; X.stroke();
      X.restore();
    }
    X.save(); X.translate(655, 442); X.scale(slamSc, slamSc);
    otxt(0, 0, 'RUTHLESS."', 68, RED, 'center', 11);
    X.restore();
  }
  txt(455, 505, '— WARREN BUFFETT, CONGRESSIONAL TESTIMONY (1991)', 18, GOLD, 'left');

  if (uSurv > 0) {
    stamp(1030, 470, 'SALOMON SAVED', uSurv, GREEN);
  }
  X.restore();
}, { push: [1.0, 1.06], focus: [640, 340] });

def('a4_salomon:counter_10b', c => {
  BG.wall_street(0.32);
  const wx = lerp(360, 470, ease(c.u));
  P('wmid', { x: wx, y: 600, s: 1.04, f: 1, walk: true, mouth: 'smile', pose: 'nod', t: c.t });
  // Sweeping gold arrow pointing toward top-right counter
  const u = ease(clamp(c.tc / 0.7));
  X.save(); X.translate(770, 295); X.rotate(lerp(0.15, -0.58, u));
  rr(-10, -14, 175, 28, 8); fs(GOLD, 3.5);
  poly([[162, -38], [220, 0], [162, 38]]); fs(GOLD, 3.5);
  X.restore();
  glow(1080, 75, 180, 'rgba(118,185,0,A)', 0.35 * u);
  otxt(735, 395, '$10 BILLION', 62, LIME, 'center', 9);
}, { push: [1.02, 1.08], focus: [640, 330] });

// =========================================================================
// SHOT: a4_geico_buy
// =========================================================================
def('a4_geico_buy:door_flash', c => {
  // Punch in on GEICO's real painted glass doors with warm 1951 sepia tint (no fake flat grey door!)
  plBg('geico_hq', 1.35, 640, 420, 0, 'rgba(110,75,35,0.28)');
  // Falling winter snow
  for (let i = 0; i < 46; i++) {
    const sx = (rnd(i + 11) * 1280 + Math.sin(c.t * 1.5 + i) * 28 + 1280) % 1280;
    const sy = (rnd(i + 71) * 720 + c.t * (68 + (i % 4) * 18)) % 720;
    circ(sx, sy, 3 + (i % 3)); X.fillStyle = 'rgba(255,250,240,0.78)'; X.fill();
  }

  // Young 20-year-old Warren walking up & knocking on the real painted glass doors
  const walkU = ease(clamp(c.tc / 2.2));
  const wx = lerp(260, 565, walkU);
  const knockU = c.since('banged', c.start);
  const knocking = knockU > 0;
  const kOff = knocking ? Math.sin(twos(c.t) * 26) * 16 : 0;
  P('wyoung', {
    x: wx, y: 602, s: 1.06, f: 1, walk: walkU < 0.96,
    eyes: knocking ? 'wide' : 'dot', mouth: 'flat',
    R: knocking ? [655 + kOff, 378] : null,
    t: c.t
  });
  if (knocking) {
    for (let k = 0; k < 3; k++) {
      const a = -0.5 + k * 0.5;
      line(670, 378, 670 + Math.cos(a) * 34, 378 + Math.sin(a) * 34, 4.5, GOLD);
    }
    tag(525, 245, 'KNOCK! KNOCK!', knockU / 0.25, 28, '#2b3a4a');
  }
  tag(205, 110, '1951 FLASHBACK · AGE 20', c.tc / 0.35, 24);
}, { push: [1.0, 1.09], focus: [640, 380] });

def('a4_geico_buy:geico_1996', c => {
  BG.geico_hq();
  const finU = ease(clamp(c.since('finishes', c.start) / 1.1));
  const halfU = ease(clamp(c.since('half', c.start) / 0.9));

  // Golden ribbon wrapping the GEICO building
  if (finU > 0) {
    X.save();
    const rw = lerp(0, 760, finU);
    rr(640 - rw / 2, 275, rw, 36, 4); fs(GOLD, 3.5);
    rr(622, 165, 36, lerp(0, 355, finU), 4); fs(GOLD, 3.5);
    if (finU > 0.65) {
      const bs = easeOutBack(clamp((finU - 0.65) / 0.35));
      X.translate(640, 293); X.scale(bs, bs);
      ell(-34, -12, 38, 22, -0.35); fs(GOLD, 3.5);
      ell(34, -12, 38, 22, 0.35); fs(GOLD, 3.5);
      circ(0, 0, 16); fs('#f0b429', 3.5);
    }
    X.restore();
  }

  // 1996 Warren walking in proudly
  const walkU = ease(clamp(c.tc / 1.8));
  const wx = lerp(180, 385, walkU);
  P('wold', { x: wx, y: 602, s: 1.04, f: 1, walk: walkU < 0.95, pose: finU > 0.3 ? 'gesture' : 'stand', mouth: 'smile', t: c.t });

  // Ownership gauge: 50% -> 100%
  if (c.since('half', c.start) > 0) {
    const pct = lerp(0.5, 1.0, halfU);
    rr(760, 445, 340, 56, 10); fs('rgba(16,22,32,0.9)', 3.5);
    rr(770, 455, 320 * pct, 36, 6); fs(LIME, 0);
    txt(930, 474, `BERKSHIRE OWNERSHIP: ${Math.round(pct * 100)}%`, 20, INK);
  }
  tag(205, 110, 'JANUARY 1996', c.tc / 0.35, 26);
  if (finU > 0.3) tag(620, 145, '100% BERKSHIRE OWNED', (finU - 0.3) / 0.4, 28, GREEN);

  // Crisp wipe-in from 1951 flashback
  if (c.tc < 0.4) {
    const wX = lerp(0, 1280, ease(c.tc / 0.4));
    X.fillStyle = 'rgba(115,78,34,0.85)'; X.fillRect(wX, 0, 1280 - wX, 720);
    line(wX, 0, wX, 720, 8, GOLD);
  }
}, { push: [1.0, 1.06], focus: [640, 350] });

def('a4_geico_buy:geico_check', c => {
  BG.desk(0.22);
  const slideU = ease(clamp(c.tc / 0.65));
  const cx = lerp(-360, 495, slideU);
  g4_check(cx, 305, 620, 280, -0.025, 'GEICO SHAREHOLDERS', '$2,300,000,000', 'REMAINING 49% · FULL OWNERSHIP');

  // PAID stamp slams on "outright"
  stamp(630, 290, 'PAID', c.since('outright', c.start) / 0.35, GREEN);

  // Insurance float pouring into Berkshire engine on "pours"
  const pourU = clamp(c.since('pours', c.start) / 2.2);
  if (pourU > 0) {
    const tankFill = lerp(0.22, 0.92, ease(pourU));
    g4_floatTank(1015, 375, 230, 260, tankFill, c.t, 'INSURANCE FLOAT', '+$BILLIONS');
    // Flowing golden stream of bills from check to float tank
    for (let i = 0; i < 6; i++) {
      const p = ((c.t * 1.4 + i / 6) % 1);
      const bx = lerp(740, 955, p);
      const by = lerp(310, 265, p) - Math.sin(p * Math.PI) * 55;
      X.save(); X.translate(bx, by); X.rotate(p * 1.2);
      rr(-20, -9, 40, 18, 3); fs('#7fb069', 2); X.restore();
    }
    if (c.since('engine', c.start) > 0) {
      tag(500, 525, "STRAIGHT INTO BERKSHIRE'S ENGINE", c.since('engine', c.start) / 0.35, 24, GREEN);
    }
  }
}, { push: [1.0, 1.05], focus: [640, 340] });

def('a4_geico_buy:counter_40b', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(12,18,28,0.42)'; X.fillRect(0, 0, 1280, 720);
  const growU = easeOutBack(clamp(c.tc / 0.75));
  const tw = lerp(190, 380, growU), th = lerp(180, 320, growU);
  P('wold', { x: 265, y: 600, s: 1.05, f: 1, pose: 'point', mouth: 'smile', t: c.t });
  g4_floatTank(725, 375, tw, th, lerp(0.45, 0.94, clamp(c.u * 1.2)), c.t, 'BERKSHIRE FLOAT · 2X', '$40 BILLION');
  glow(1080, 78, 185, 'rgba(118,185,0,A)', 0.4 * clamp(c.tc / 0.5));
}, { push: [1.0, 1.06], focus: [640, 350] });

// =========================================================================
// SHOT: a4_dotcom
// =========================================================================
def('a4_dotcom:dotcom_mania', c => {
  BG.exchange_floor(0.42);
  const tripU = clamp(c.since('tripling', c.start) / 1.2);
  const warU = ease(clamp(c.since('Warren', c.start) / 1.1));

  // Neon green trading screens along top band (y=130..226)
  const tickers = [['PETS.COM', '+310%'], ['WEBVAN.COM', '+240%'], ['E-TOYS.COM', '+380%']];
  for (let i = 0; i < 3; i++) {
    const sx = 140 + i * 335;
    rr(sx, 130, 260, 96, 10); fs('#0d1612', 3.5);
    X.lineWidth = 3; X.strokeStyle = LIME; X.stroke();
    txt(sx + 130, 160, tickers[i][0], 21, '#ffffff');
    txt(sx + 130, 198, tickers[i][1], 32, LIME);
  }
  // Wildly rising neon .COM bubbles strictly in upper half (y=140..360) — NEVER covering traders' faces!
  const bubs = [
    [255, 'PETS.COM', 38], [470, 'DOT.COM', 44], [690, 'IPO.COM', 42],
    [915, 'WEB.COM', 44], [1105, 'E-BIZ.COM', 36], [585, 'ZERO PROFIT', 34]
  ];
  for (let i = 0; i < bubs.length; i++) {
    const bx = bubs[i][0] + Math.sin(c.t * 2 + i * 1.7) * 24;
    const by = 315 - ((c.t * (38 + (i % 3) * 14) + i * 48) % 165); // center y in 150..315
    const br = Math.min(45, bubs[i][2] * (1 + 0.22 * tripU)); // bottom <= 360
    g4_dotcomBubble(bx, by, br, bubs[i][1], c.t, 0.9);
  }
  // Cheering traders clearly below at y=595, faces completely uncovered
  P('suit',  { x: 520, y: 595, s: 0.90, f: 1, pose: 'cheer', t: c.t });
  P('suit2', { x: 820, y: 595, s: 0.90, f: -1, pose: 'cheer', t: c.t + 0.3 });

  // Calm Warren enters left, arms crossed skeptically on "Warren"
  if (warU > 0) {
    const wx = lerp(-80, 215, warU);
    P('wold', { x: wx, y: 595, s: 0.98, f: 1, walk: warU < 0.85, pose: warU >= 0.85 ? 'arms' : 'stand', mouth: 'flat', t: c.t });
    brows(hp('wold', { x: wx, y: 595, s: 0.98, f: 1 }), 2, -0.2);
  }
  tag(210, 102, '1999 · DOT-COM MANIA', c.tc / 0.35, 24, GREEN);
  if (c.since('zero', c.start) > 0) tag(560, 102, 'ZERO PROFITS', c.since('zero', c.start) / 0.35, 26, RED);
}, { push: [1.0, 1.08], focus: [640, 345], hand: 2.0 });

def('a4_dotcom:warren_shrug', c => {
  // Punch in on real painted Omaha bedroom office desk — NO fake brown deskTable!
  plBg('omaha_bedroom_office', 1.25, 860, 420);
  // Laughing Wall Street critics inset cleanly in upper-right (below counter, above ringing phone)
  const laughU = clamp(c.since('laughs', c.start) / 0.4);
  if (laughU > 0) {
    X.save(); X.globalAlpha = laughU;
    rr(785, 134, 380, 200, 10); fs('rgba(20,26,38,0.88)', 4);
    X.save(); rr(785, 134, 380, 200, 10); X.clip();
    P('suit',  { x: 900, y: 390, s: 0.70, f: -1, pose: 'point', mouth: 'o', noShadow: 1, t: c.t });
    P('suit2', { x: 1055, y: 390, s: 0.70, f: -1, pose: 'cheer', mouth: 'o', noShadow: 1, t: c.t + 0.2 });
    X.restore();
    txt(975, 162, 'WALL STREET CRITICS', 18, '#ff9f89');
    X.restore();
  }
  // Older Warren calmly reading his newspaper beside the real painted desk
  P('wold', {
    x: 345, y: 602, s: 1.06, f: 1, look: 0, mouth: 'smile', eyes: 'dot',
    L: [412, 430], R: [468, 426], t: c.t
  });
  g4_newspaper(448, 418, 0.38, -0.05, 'OMAHA WORLD-HERALD', '1999', 'ANNUAL REPORTS', '', '#2c3e50');

  // Red HOT TECH IPO phone shaking ignored on the real painted desk
  g4_phone(830, 472, 0.92, c.t, true, 'HOT TECH IPO!');

  if (c.since('drops', c.start) > 0) {
    tag(930, 565, 'BERKSHIRE STOCK -20%', c.since('drops', c.start) / 0.35, 25, RED);
  }
  tag(205, 110, 'OMAHA · PASSING ON TECH', c.tc / 0.35, 24);
}, { push: [1.0, 1.07], focus: [600, 370] });

def('a4_dotcom:counter_90b', c => {
  BG.wall_street(0.38);
  // Smug critics pointing & laughing at the dip to $90B
  P('suit',  { x: 380, y: 600, s: 1.04, f: 1, pose: 'point', mouth: 'o', t: c.t });
  P('suit2', { x: 640, y: 600, s: 1.02, f: 1, pose: 'cheer', mouth: 'o', t: c.t + 0.3 });
  // Red dip arrow & $90B callout
  const dipU = ease(clamp(c.tc / 0.7));
  X.save(); X.translate(865, 275); X.rotate(0.45);
  rr(-10, -14, 155 * dipU, 28, 6); fs(RED, 3);
  if (dipU > 0.5) { poly([[150 * dipU, -34], [202 * dipU, 0], [150 * dipU, 34]]); fs(RED, 3); }
  X.restore();
  otxt(865, 420, '$90 BILLION', 56, '#ff7b7b', 'center', 9);
  tag(245, 125, 'DECEMBER 1999', c.since('December', c.start) / 0.35, 26);

  // Magazine tease spinning in on "Barron's"
  const barU = clamp(c.since('Barron', c.start) / 0.65);
  if (barU > 0) {
    X.save(); X.translate(lerp(1340, 960, ease(barU)), 310); X.rotate(lerp(0.6, -0.08, ease(barU)));
    rr(-110, -145, 220, 290, 8); fs('#c0392b', 4);
    txt(0, -105, "BARRON'S", 38, '#ffffff');
    X.restore();
  }
}, { push: [1.0, 1.06], focus: [640, 350] });

def('a4_dotcom:barrons_cover', c => {
  BG.desk(0.28);
  const slamU = easeOutBack(clamp(c.tc / 0.45));
  const sc = lerp(1.55, 1.0, clamp(c.tc / 0.42));
  const shake = c.tc < 0.35 ? Math.sin(c.t * 80) * 7 * (1 - c.tc / 0.35) : 0;

  X.save(); X.translate(600 + shake, 335); X.rotate(-0.04); X.scale(sc, sc);
  X.save(); X.shadowColor = 'rgba(0,0,0,0.48)'; X.shadowBlur = 24; X.shadowOffsetY = 12;
  rr(-195, -245, 390, 490, 8); fs('#fbf7ee', 5); X.restore();
  // Red Barron's masthead
  rr(-185, -235, 370, 86, 4); fs('#c0392b', 0);
  txt(0, -192, "BARRON'S", 62, '#ffffff');
  txt(0, -132, 'DECEMBER 27, 1999', 18, '#555d66');
  // Framed calm Warren portrait on cover
  rr(-155, -112, 310, 185, 6); fs('#243447', 3);
  X.save(); rr(-155, -112, 310, 185, 6); X.clip();
  P('wold', { x: 0, y: 175, s: 1.05, f: 0, look: 0, mouth: 'flat', noShadow: 1, t: c.t });
  X.restore();
  // Big headline
  txt(0, 118, "WHAT'S WRONG,", 42, INK);
  txt(0, 168, 'WARREN?', 52, '#c0392b');
  txt(0, 218, 'THE ORACLE FALLS BEHIND TECH', 16, '#555d66');
  X.restore();

  if (c.since('dinosaur', c.start) > 0) tag(245, 225, '69-YEAR-OLD DINOSAUR', c.since('dinosaur', c.start) / 0.35, 24, RED);
  if (c.since('lost', c.start) > 0) tag(985, 310, 'LOST HIS TOUCH?', c.since('lost', c.start) / 0.35, 26, RED);
  if (c.since('Three', c.start) > 0) tag(985, 445, '3 MONTHS LATER...', c.since('Three', c.start) / 0.35, 26, '#1f2937');
  void slamU;
}, { push: [1.0, 1.05], focus: [600, 335] });

def('a4_dotcom:bubble_pop', c => {
  BG.exchange_floor(0.55);
  const popT = c.since('pops', c.start);
  const crashU = clamp(c.since('crashes', c.start) / 1.8);
  const berkU = clamp(c.since('Berkshire', c.start) / 1.5);
  const shake = popT > 0 && popT < 0.5 ? Math.sin(c.t * 95) * 12 * (1 - popT / 0.5) : 0;

  X.save(); X.translate(shake, 0);
  // Chart panel in center-right (clear of counter & subs)
  const nasdaqPts = [[0, 0.88], [0.16, 0.94], [0.3, 0.72], [0.46, 0.56], [0.64, 0.36], [0.82, 0.22], [1, 0.12]];
  drawChart(110, 155, 1060, 385, nasdaqPts, RED, clamp(0.15 + crashU * 0.85));

  // Giant glowing .COM bubble swells then bursts into red shards!
  if (popT <= 0) {
    const swell = lerp(135, 178, clamp(c.tc / 0.45));
    g4_dotcomBubble(540, 315, swell, '.COM', c.t, 1);
  } else {
    const p = clamp(popT / 1.4);
    if (p < 0.45) {
      X.save(); X.globalAlpha = 1 - p / 0.45;
      circ(540, 315, 170 + p * 320); X.lineWidth = 10; X.strokeStyle = RED; X.stroke();
      X.restore();
    }
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2 + rnd(i) * 0.3;
      const dist = 60 + p * (300 + rnd(i + 5) * 280);
      const sx = 540 + Math.cos(a) * dist;
      const sy = 315 + Math.sin(a) * dist + p * p * 190;
      X.save(); X.globalAlpha = clamp(1 - p * 1.12);
      X.translate(sx, sy); X.rotate(a + p * 5.5);
      poly([[-16, -8], [18, 0], [-10, 12]]); fs(i % 2 ? RED : '#ff9f43', 2);
      X.restore();
    }
  }
  if (crashU > 0.12) {
    const sc = easeOutBack(clamp((crashU - 0.12) / 0.25));
    X.save(); X.translate(860, 265); X.scale(sc, sc);
    otxt(0, 0, 'NASDAQ -78%', 60, RED, 'center', 10);
    X.restore();
  }
  // Berkshire's steady green line climbs right past the wreckage
  if (berkU > 0) {
    const berkPts = [[0, 0.34], [0.25, 0.42], [0.5, 0.56], [0.75, 0.72], [1, 0.88]];
    const segs = berkPts.length - 1, pos = berkU * segs, idx = Math.min(segs - 1, Math.floor(pos)), frac = pos - idx;
    X.beginPath();
    for (let i = 0; i <= idx; i++) {
      const px = 140 + 1000 * berkPts[i][0], py = 510 - 325 * berkPts[i][1];
      if (i === 0) X.moveTo(px, py); else X.lineTo(px, py);
    }
    const lx = 140 + 1000 * lerp(berkPts[idx][0], berkPts[idx + 1][0], frac);
    const ly = 510 - 325 * lerp(berkPts[idx][1], berkPts[idx + 1][1], frac);
    X.lineTo(lx, ly); X.strokeStyle = LIME; X.lineWidth = 10; X.lineCap = 'round'; X.stroke();
    circ(lx, ly, 11); fs(GOLD, 3);
    tag(lx - 110, ly - 44, 'BERKSHIRE', berkU / 0.3, 24, GREEN);
  }
  // Panicked slumped trader on floor
  P('suit', { x: 225, y: 605, s: 0.85, f: 1, pose: 'slump', t: c.t });
  X.restore();
}, { push: [1.02, 1.10], focus: [640, 345], whipIn: 1, hand: 4 });

def('a4_dotcom:counter_115b', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(12,18,28,0.34)'; X.fillRect(0, 0, 1280, 720);
  // Calm Warren holding a Cherry Coke with knowing smile
  P('wold', {
    x: 245, y: 602, s: 1.06, f: 1, pose: 'hold', mouth: 'smile',
    holdR: (hx, hy) => cokeBottle(hx + 6, hy - 14, 0.92), t: c.t
  });
  // Steady green Berkshire climb past red Nasdaq wreckage
  const pts = [[0, 0.25], [0.25, 0.38], [0.5, 0.55], [0.75, 0.74], [1, 0.92]];
  drawChart(430, 165, 740, 365, pts, LIME, clamp(0.35 + c.u * 0.65));
  // Faint red Nasdaq wreckage at bottom of chart
  line(465, 485, 1135, 498, 5, 'rgba(231,76,60,0.65)');
  txt(610, 470, 'NASDAQ WRECKAGE', 18, '#ff7b7b');
  otxt(805, 250, '$115 BILLION', 56, LIME, 'center', 9);
  if (c.since('nothing', c.start) > 0) {
    stamp(805, 365, 'NOTHING WRONG', c.since('nothing', c.start) / 0.35, GOLD);
  }
}, { push: [1.0, 1.06], focus: [640, 350] });

// =========================================================================
// SHOT: a4_2008
// =========================================================================
def('a4_2008:lehman_fall', c => {
  BG.wall_street(0.55);
  // Lehman Brothers banner tilting/cracking on "collapses"
  const colU = ease(clamp(c.since('collapses', c.start) / 0.8));
  X.save(); X.translate(310, 215); X.rotate(colU * 0.16);
  rr(-195, -42, 390, 84, 6); fs('#16382b', 4);
  txt(0, 2, 'LEHMAN BROTHERS', 34, '#e6e1d3');
  if (colU > 0.1) {
    line(-20, -42, 12, 4, 4, RED); line(12, 4, -8, 42, 4, RED);
  }
  X.restore();

  // Three bankers walking LEFT in heavy rain carrying cardboard boxes
  const b1 = lerp(1040, 720, c.u), b2 = lerp(790, 470, c.u), b3 = lerp(540, 220, c.u);
  const carry = (hx, hy) => g4_cardboardBox(hx - 22, hy - 8, 0.85, 'LEHMAN');
  P('suit',  { x: b1, y: 602, s: 0.96, f: -1, walk: true, lean: 0.08, eyes: 'down', mouth: 'flat', holdR: carry, t: c.t });
  P('suit2', { x: b2, y: 602, s: 0.94, f: -1, walk: true, lean: 0.08, eyes: 'down', mouth: 'flat', holdR: carry, t: c.t + 0.4 });
  P('suit',  { x: b3, y: 602, s: 0.92, f: -1, walk: true, lean: 0.08, eyes: 'down', mouth: 'flat', holdR: carry, t: c.t + 0.8 });

  // Heavy falling rain over dark Wall Street
  rain(c.t, 165, 0.72);
  tag(210, 110, 'SEPTEMBER 2008', c.tc / 0.35, 26, RED);
}, { push: [1.0, 1.08], focus: [640, 360], hand: 1.5 });

def('a4_2008:panic_screens', c => {
  // Bank hall throughout (no omaha_office, zero floating mid-air cash stacks!)
  BG.bank(0.25);
  const omahaU = ease(clamp(c.since('Omaha', c.start) / 0.85));
  if (omahaU < 0.98) {
    const pulse = (0.12 + 0.12 * Math.abs(Math.sin(c.t * 8))) * (1 - omahaU);
    X.fillStyle = `rgba(215,35,30,${pulse})`; X.fillRect(0, 0, 1280, 720);
    // Global red warning screens
    for (let i = 0; i < 4; i++) {
      const sx = 95 + i * 280;
      rr(sx, 140, 235, 106, 8); fs('#240d0e', 3.5);
      txt(sx + 118, 176, ['DOW JONES', 'CREDIT', 'GLOBAL', 'WALL ST'][i], 20, '#ff9f9f');
      txt(sx + 118, 218, ['-777', 'FROZEN', 'PANIC', 'NO CASH'][i], 30, RED);
    }
    // Tipping bank dominoes grounded on bank hall floor
    const banks = ['BEAR', 'LEHMAN', 'AIG', 'WAMU', 'MERRILL'];
    for (let i = 0; i < banks.length; i++) {
      const tip = ease(clamp((c.tc - 0.8 - i * 0.75) / 0.65));
      X.save(); X.translate(230 + i * 195, 585); X.rotate(tip * 1.18);
      rr(-42, -210, 84, 210, 8); fs(tip > 0.3 ? '#592020' : '#2c3645', 3.5);
      X.save(); X.rotate(-Math.PI / 2); txt(105, 2, banks[i], 24, '#f4efe2'); X.restore();
      X.restore();
    }
    if (c.since('locking', c.start) > 0) stamp(640, 315, 'CREDIT LOCKED', c.since('locking', c.start) / 0.35, RED);
  }
  // Calm sweep on "Omaha": Warren steps in as Lender of Last Resort with grounded reserve tank (no floating cash!)
  if (omahaU > 0) {
    X.save();
    const wx = lerp(1280, 0, omahaU);
    X.beginPath(); X.rect(wx, 0, 1280 - wx, 720); X.clip();
    BG.bank(0.25);
    glow(855, 390, 280, 'rgba(255,216,74,A)', 0.30 * omahaU);
    P('wold', { x: 350, y: 600, s: 1.06, f: 1, pose: 'stand', mouth: 'smile', t: c.t });
    const dryU = clamp(c.since('dry', c.start) / 0.45);
    g4_floatTank(855, 435, 320, 260, lerp(0.55, 0.94, ease(clamp(omahaU + dryU * 0.4))), c.t, 'DRY POWDER RESERVE', '$TENS OF BILLIONS');
    if (c.since('lender', c.start) > 0) {
      tag(560, 145, 'LENDER OF LAST RESORT', c.since('lender', c.start) / 0.35, 30, '#1c2838');
    }
    X.restore();
    if (omahaU < 0.99) line(wx, 0, wx, 720, 8, GOLD);
  }
}, { push: [1.0, 1.07], focus: [640, 355], hand: 3.0 });

def('a4_2008:goldman_deal', c => {
  // Clean top-down desk close-up matching geico_check & charity_check (zero torso/arm collisions!)
  BG.desk(0.22);
  const slideU = ease(clamp(c.tc / 0.65));
  const cx = lerp(-360, 620, slideU);

  g4_check(cx, 330, 680, 305, -0.02, 'GOLDMAN SACHS', '$5,000,000,000', 'PREFERRED STOCK · BERKSHIRE TERMS');

  if (c.since('ten', c.start) > 0) {
    stamp(450, 225, '10% DIVIDEND', c.since('ten', c.start) / 0.35, GOLD);
  }
  if (c.since('warrants', c.start) > 0) {
    stamp(820, 440, '+ WARRANTS', c.since('warrants', c.start) / 0.35, GREEN);
  }
  tag(225, 112, 'SEPTEMBER 2008 · GOLDMAN', c.tc / 0.35, 24);
}, { push: [1.05, 1.15], focus: [640, 330] });

def('a4_2008:ge_deal', c => {
  BG.desk(0.24);
  const s1 = ease(clamp(c.tc / 0.7));
  const writeU = clamp(c.since('writes', c.start) / 1.8);

  // Previous Goldman check resting top-left
  g4_check(340, 210, 430, 190, -0.07, 'GOLDMAN SACHS', '$5,000,000,000', '10% DIVIDEND + WARRANTS');
  // Second check: $3B to General Electric sliding in cleanly
  g4_check(lerp(1360, 620, s1), 385, 560, 250, 0.02, 'GENERAL ELECTRIC', '$3,000,000,000', '10% DIVIDEND + WARRANTS');

  if (c.since('same', c.start) > 0) {
    stamp(650, 360, '10% + WARRANTS', c.since('same', c.start) / 0.35, GOLD);
  }
  // Op-ed yellow legal pad sliding in on "writes"
  if (writeU > 0) {
    const px = lerp(1360, 1020, ease(clamp(writeU * 2)));
    X.save(); X.translate(px, 265); X.rotate(0.05);
    rr(-135, -108, 270, 216, 6); fs('#f9e79f', 3.5);
    rr(-135, -108, 270, 32, 4); fs('#8c2620', 0);
    txt(0, -92, 'NYT OP-ED · OCT 2008', 16, '#fff');
    const lines = Math.min(4, Math.floor(writeU * 5));
    for (let i = 0; i < lines; i++) line(-108, -46 + i * 32, 106, -46 + i * 32, 4, '#243447');
    X.restore();
    // Moving fountain pen
    const penX = px - 78 + ((writeU * 170) % 155);
    X.save(); X.translate(penX, 265 + Math.sin(c.t * 18) * 6); X.rotate(0.65);
    rr(-7, -75, 14, 85, 4); fs('#1f2937', 2.5);
    poly([[-5, 10], [5, 10], [0, 26]]); fs(GOLD, 2);
    X.restore();
  }
}, { push: [1.05, 1.15], focus: [640, 340], whipIn: 1 });

def('a4_2008:nyt_oped', c => {
  BG.newsroom(0.36);
  // Crisp unfolding New York Times newspaper page
  const foldU = easeOutBack(clamp(c.tc / 0.55));
  const amU = clamp(c.since('Am', c.start) / 0.3);
  X.save(); X.translate(640, 278); X.scale(clamp(foldU, 0.08, 1.05), 1);
  g4_newspaper(0, 0, 1.04, 0, 'THE NEW YORK TIMES', 'OP-ED · OCTOBER 16, 2008 · BY WARREN E. BUFFETT',
    amU > 0 ? 'BUY AMERICAN. I AM.' : 'BUY AMERICAN.', 'WHY I AM BUYING U.S. EQUITIES NOW', '#16203a');
  X.restore();

  // Warren's famous rule animated in real time (safely above y=615)
  const f1 = clamp(c.since('fearful', c.start) / 0.35);
  const f2 = clamp((c.tc - 6.3) / 0.35);
  if (f1 > 0) {
    X.save(); X.globalAlpha = f1;
    rr(140, 470, 485, 92, 10); fs('rgba(28,20,24,0.92)', 3.5);
    txt(382, 502, 'BE FEARFUL', 28, '#ff7b7b');
    txt(382, 538, 'WHEN OTHERS ARE GREEDY', 20, '#e6e1d3');
    X.restore();
  }
  if (f2 > 0) {
    X.save(); X.globalAlpha = f2;
    rr(655, 470, 485, 92, 10); fs('rgba(16,32,24,0.94)', 3.5);
    X.lineWidth = 3.5; X.strokeStyle = LIME; X.stroke();
    txt(898, 502, 'GREEDY ONLY', 28, LIME);
    txt(898, 538, 'WHEN OTHERS ARE FEARFUL', 20, '#ffffff');
    X.restore();
  }
}, { push: [1.0, 1.05], focus: [640, 340] });

def('a4_2008:counter_150b', c => {
  BG.omaha_house();
  // Storm clouds parting to reveal golden Omaha sun
  const clearU = ease(c.u);
  glow(640, 175, 420, 'rgba(255,220,120,A)', 0.42 * clearU);
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 === 0 ? -1 : 1;
    const cx = 640 + dir * lerp(120 + i * 70, 760 + i * 80, clearU);
    ell(cx, 120 + (i % 2) * 45, 220, 52); X.fillStyle = `rgba(42,50,64,${0.65 * (1 - clearU * 0.7)})`; X.fill();
  }
  P('wold', { x: 430, y: 600, s: 1.06, f: 1, pose: 'nod', mouth: 'smile', t: c.t });

  const profU = clamp(c.since('profit', c.start) / 0.45);
  otxt(800, 295, '$150 BILLION', 62, LIME, 'center', 9);
  if (profU > 0) {
    tag(800, 395, 'BILLIONS IN PURE CRISIS PROFIT', profU, 26, GREEN);
  }
}, { push: [1.0, 1.06], focus: [640, 350] });

// =========================================================================
// SHOT: a4_million_bet
// =========================================================================
def('a4_million_bet:bet_table', c => {
  // Real painted boardroom conference table — Warren (x=290) and Ted (x=960) cleanly flanking center wager card
  BG.boardroom(0.22);
  const wagerU = easeOutBack(clamp(c.since('wager', c.start) / 0.5));
  const milU = clamp(c.since('million', c.start) / 0.35);
  const idxU = clamp(c.since('index', c.start) / 0.45);

  P('wold', { x: 290, y: 595, s: 1.02, f: 1, pose: 'gesture', mouth: 'smile', t: c.t });
  P('suit', { x: 960, y: 595, s: 1.0, f: -1, pose: 'arms', mouth: 'smile', t: c.t });

  // Clean $1,000,000 wager card in the center gap (x=435..815, completely clear of Warren & Ted!)
  if (wagerU > 0) {
    X.save(); X.translate(625, lerp(140, 295, clamp(wagerU))); X.rotate(-0.02);
    rr(-190, -95, 380, 190, 10); fs('#fbf7ee', 4);
    rr(-180, -85, 360, 40, 6); fs('#1d2d44', 0);
    txt(0, -65, 'OFFICIAL 10-YEAR WAGER', 22, GOLD);
    txt(0, -6, milU > 0 ? '$1,000,000' : 'THE BET', 48, milU > 0 ? '#1b5e20' : INK);
    txt(0, 46, '2008 — 2017 · WINNER PICKS CHARITY', 16, '#555d66');
    X.restore();
  }
  if (idxU > 0) {
    box(455, 425, 130, 52, '#7b8794', 'S&P 500', '#fff', 20);
    g4_briefcase(735, 448, 0.68, '#d4a634', 'HEDGE');
  }
  tag(205, 110, '2008 · THE MILLION-DOLLAR BET', c.tc / 0.35, 24);
}, { push: [1.0, 1.08], focus: [625, 340] });

def('a4_million_bet:bet_sides', c => {
  // Split screen: Left plain grey S&P 500 box vs Right 5 shiny gold hedge-fund briefcases
  X.fillStyle = '#232a36'; X.fillRect(0, 0, 640, 720);
  X.fillStyle = '#18141c'; X.fillRect(640, 0, 640, 720);
  line(640, 0, 640, 720, 6, GOLD);

  // LEFT: Plain S&P 500 Index Fund + smiling Warren
  P('wold', { x: 165, y: 590, s: 0.96, f: 1, pose: 'point', mouth: 'smile', t: c.t });
  box(275, 285, 285, 200, '#8d99ae', '', '#fff', 20);
  txt(418, 355, 'S&P 500', 44, INK);
  txt(418, 405, 'INDEX FUND', 28, '#2b2d42');
  txt(418, 452, 'BORING · 0.04% FEE', 18, '#2b2d42');
  tag(320, 155, 'WARREN: LOW-COST INDEX', c.tc / 0.35, 24, GREEN);

  // RIGHT: 5 shiny gold briefcases + giant fees
  glow(960, 345, 260, 'rgba(255,216,74,A)', 0.25 + 0.08 * Math.sin(c.t * 4));
  const cases = [[820, 375], [960, 375], [1100, 375], [890, 275], [1030, 275]];
  for (let i = 0; i < cases.length; i++) {
    const bob = Math.sin(twos(c.t) * 4 + i) * 4;
    g4_briefcase(cases[i][0], cases[i][1] + bob, 0.92, '#e2b53b', `HF #${i + 1}`);
  }
  txt(960, 462, '5 ELITE HEDGE FUNDS', 28, GOLD);
  if (c.since('fees', c.start) > 0) {
    tag(960, 520, 'GIANT WALL STREET FEES', c.since('fees', c.start) / 0.35, 26, RED);
  }
  // Only ONE manager dares to take the bet
  const oneU = ease(clamp(c.since('only', c.start) / 0.9));
  if (oneU > 0) {
    const mx = lerp(1320, 1140, oneU);
    P('suit', { x: mx, y: 600, s: 0.92, f: -1, walk: oneU < 0.9, pose: c.since('bet', c.start) > 0 ? 'holdup' : 'stand', mouth: 'smile', t: c.t });
    tag(900, 175, 'ONLY 1 MANAGER TAKES THE BET', oneU, 22, '#2c3e50');
  }
  // Center VS medallion
  circ(640, 330, 42); fs(GOLD, 4);
  txt(640, 332, 'VS', 36, INK);
}, { push: [1.0, 1.04], focus: [640, 350] });

def('a4_million_bet:race_chart', c => {
  BG.dark();
  // Chart frame safely clear of top-right counter (x>940, y<125) and bottom subs (y>615)
  const gx = 95, gy = 140, gw = 1090, gh = 420;
  rr(gx, gy, gw, gh, 14); fs('#141a26', 4);
  for (let i = 1; i < 4; i++) line(gx + 40, gy + (gh * i) / 4, gx + gw - 40, gy + (gh * i) / 4, 2, 'rgba(255,255,255,0.08)');
  for (let y = 0; y <= 9; y++) {
    const lx = gx + 70 + (gw - 150) * (y / 9);
    txt(lx, gy + gh - 22, String(2008 + y), 18, '#8d99ae');
  }

  // Animated race progress (2008 -> 2017)
  const raceU = ease(clamp((c.tc - 0.5) / 7.8));
  const curYr = Math.round(lerp(2008, 2017, raceU));
  txt(gx + 145, gy + 38, `SCOREBOARD · ${curYr}`, 26, GOLD);

  // Real 2008-2017 normalized trajectories (S&P +125.8% vs Hedge Funds +36.3%)
  const spPts = [[0, 0.25], [0.11, 0.08], [0.22, 0.19], [0.33, 0.27], [0.44, 0.31], [0.55, 0.42], [0.66, 0.62], [0.77, 0.71], [0.88, 0.78], [1, 0.92]];
  const hfPts = [[0, 0.25], [0.11, 0.15], [0.22, 0.23], [0.33, 0.28], [0.44, 0.26], [0.55, 0.30], [0.66, 0.36], [0.77, 0.39], [0.88, 0.40], [1, 0.45]];

  function drawRaceLine(pts, col, lw) {
    const segs = pts.length - 1, pos = raceU * segs, idx = Math.min(segs - 1, Math.floor(pos)), frac = pos - idx;
    X.beginPath();
    for (let i = 0; i <= idx; i++) {
      const px = gx + 70 + (gw - 150) * pts[i][0];
      const py = gy + gh - 58 - (gh - 120) * pts[i][1];
      if (i === 0) X.moveTo(px, py); else X.lineTo(px, py);
    }
    const lx = gx + 70 + (gw - 150) * lerp(pts[idx][0], pts[idx + 1][0], frac);
    const ly = gy + gh - 58 - (gh - 120) * lerp(pts[idx][1], pts[idx + 1][1], frac);
    X.lineTo(lx, ly); X.strokeStyle = col; X.lineWidth = lw; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
    circ(lx, ly, 10); fs(col, 3);
    return [lx, ly];
  }

  const [hx, hy] = drawRaceLine(hfPts, '#e67e22', 7);
  const [sx, sy] = drawRaceLine(spPts, LIME, 10);

  // Live percentage labels
  if (c.since('thirty', c.start) > 0) {
    rr(hx - 145, hy + 18, 225, 44, 8); fs('#3d2210', 2.5);
    txt(hx - 32, hy + 41, 'HEDGE FUNDS: +36.3%', 20, '#ffae66');
  }
  if (c.since('twenty', c.start) > 0) {
    glow(sx, sy, 85, 'rgba(118,185,0,A)', 0.45);
    rr(sx - 185, sy - 64, 245, 50, 8); fs('#163310', 3);
    txt(sx - 62, sy - 38, 'S&P 500: +125.8%', 24, LIME);
  }
  // Warren cheering on "landslide"
  if (c.since('landslide', c.start) > 0) {
    const lu = clamp(c.since('landslide', c.start) / 0.35);
    P('wold', { x: 205, y: 558, s: 0.86, f: 1, pose: 'cheer', mouth: 'smile', t: c.t });
    stamp(640, 265, 'LANDSLIDE WIN!', lu, LIME);
  }
}, { push: [1.0, 1.04], focus: [640, 350] });

def('a4_million_bet:charity_check', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(12,18,28,0.28)'; X.fillRect(0, 0, 1280, 720);
  // Celebratory Warren presenting the charity check
  P('wold', { x: 225, y: 602, s: 1.08, f: 1, pose: 'gesture', mouth: 'smile', t: c.t });

  const slideU = easeOutBack(clamp(c.tc / 0.55));
  g4_check(lerp(1320, 775, clamp(slideU)), 305, 650, 285, -0.015, 'GIRLS INC. OF OMAHA', '$2,200,000', '10-YEAR INDEX BET WINNINGS (BERKSHIRE STOCK)');

  // Stamp GIRLS INC. OF OMAHA on "Girls"
  const girlsU = clamp(c.since('Girls', c.start) / 0.35);
  if (girlsU > 0) {
    stamp(775, 305, 'GIRLS INC. OF OMAHA', girlsU, GREEN);
    // Warm celebratory sparkles
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + c.t * 0.7;
      const dist = 165 + Math.sin(c.t * 4 + i) * 28;
      circ(775 + Math.cos(a) * dist * 1.4, 305 + Math.sin(a) * dist * 0.65, 5 + (i % 3));
      fs(i % 2 ? GOLD : LIME, 0);
    }
  }
  // Punchline banner safely above bottom subtitles (y < 615)
  const stopU = clamp(c.since('stop', c.start) / 0.35);
  if (stopU > 0) {
    X.save(); X.globalAlpha = stopU;
    rr(375, 495, 790, 68, 12); fs('rgba(16,22,32,0.94)', 3.5);
    X.lineWidth = 3; X.strokeStyle = GOLD; X.stroke();
    txt(770, 530, 'STOP PAYING WALL STREET TO LOSE.', 30, GOLD);
    X.restore();
  }
}, { push: [1.0, 1.05], focus: [640, 345] });

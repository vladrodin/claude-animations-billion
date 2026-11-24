// a2: Act II — The Million, Salad Oil, The Spite Buy, Float, Closing the Partnership
// Shots: a2_card, a2_million, a2_salad_oil, a2_spite_buy, a2_float, a2_close_partner
// All helpers prefixed with s2_ to avoid global collisions.

// ---------- shared s2_ helpers ----------
function s2_clouds(t, n = 4, y0 = 95) {
  for (let i = 0; i < n; i++) {
    const x = ((i * 360 + t * (14 + i * 3)) % 1560) - 140;
    const y = y0 + (i % 2) * 38;
    X.save(); X.globalAlpha = 0.24; X.fillStyle = '#cfd6df';
    ell(x, y, 95, 28); X.fill();
    ell(x - 48, y + 8, 56, 20); X.fill();
    ell(x + 52, y + 6, 62, 22); X.fill();
    X.restore();
  }
}

function s2_dustMotes(t, n = 14, col = '#fff4d2') {
  const q = twos(t);
  for (let i = 0; i < n; i++) {
    const x = ((i * 97 + q * (10 + (i % 4) * 4)) % 1240) + 20;
    const y = 80 + ((i * 61 + Math.sin(q * 1.4 + i) * 32) % 480);
    const a = 0.16 + 0.14 * Math.sin(q * 2.5 + i * 1.7);
    X.save(); X.globalAlpha = clamp(a, 0.05, 0.35);
    circ(x, y, 2 + (i % 3)); X.fillStyle = col; X.fill();
    X.restore();
  }
}

function s2_bookStack(x, y, count, w = 96, colA = '#2f455c', colB = '#7b3b2c', label = '') {
  for (let i = 0; i < count; i++) {
    const jitter = Math.sin(i * 2.3 + x * 0.1) * 4;
    const bh = 16;
    const yy = y - (i + 1) * bh;
    rr(x - w / 2 + jitter, yy, w, bh, 3);
    fs(i % 3 === 0 ? colB : i % 2 === 0 ? colA : '#4a5c47', 2.2);
    line(x - w / 2 + jitter + 8, yy + bh / 2, x + w / 2 + jitter - 8, yy + bh / 2, 1.5, 'rgba(255,255,255,0.22)');
  }
  if (label) {
    const topY = y - count * 16 - 14;
    txt(x, topY, label, 15, '#e8dec6');
  }
}

function s2_oilTank(cx, cy, w, h, waterFill, oilFill, t, opts = {}) {
  const q = twos(t);
  const x0 = cx - w / 2, y0 = cy - h / 2, x1 = cx + w / 2, y1 = cy + h / 2;
  // Steel outer shell
  rr(x0 - 12, y0 - 14, w + 24, h + 28, 18); fs('#7f8a96', 4);
  rr(x0, y0, w, h, 10); fs('#141c28', 3);

  // Clipped liquid interior
  X.save();
  rr(x0 + 3, y0 + 3, w - 6, h - 6, 8);
  X.clip();

  const wH = h * clamp(waterFill, 0, 0.95);
  const oH = h * clamp(oilFill, 0, 0.25);
  const waterTop = y1 - wH;
  const oilTop = waterTop - oH;

  // Blue seawater with sloshing sine wave
  if (wH > 2) {
    X.beginPath();
    X.moveTo(x0, y1 + 10);
    for (let px = x0; px <= x1 + 8; px += 12) {
      const wave = Math.sin((px - x0) * 0.025 + q * 4.2) * 7 + Math.cos((px - x0) * 0.045 - q * 3.1) * 3;
      X.lineTo(px, waterTop + wave);
    }
    X.lineTo(x1, y1 + 10);
    X.closePath();
    X.fillStyle = '#1f6fa8'; X.fill();
    // Deeper water band
    X.fillStyle = 'rgba(10,36,68,0.35)';
    X.fillRect(x0, waterTop + wH * 0.45, w, wH * 0.6);
    // Rising water bubbles
    for (let i = 0; i < 8; i++) {
      const bx = x0 + 30 + ((i * 73 + 19) % Math.max(40, w - 60));
      const by = y1 - ((q * 48 + i * 41) % Math.max(20, wH - 12));
      circ(bx, by, 4 + (i % 3) * 2);
      X.fillStyle = 'rgba(180,230,255,0.45)'; X.fill();
    }
  }

  // Thin yellow salad oil layer floating on top
  if (oH > 1) {
    X.beginPath();
    for (let px = x0; px <= x1 + 8; px += 12) {
      const wave = Math.sin((px - x0) * 0.025 + q * 4.2) * 6 + Math.cos((px - x0) * 0.045 - q * 3.1) * 2.5;
      if (px === x0) X.moveTo(px, oilTop + wave); else X.lineTo(px, oilTop + wave);
    }
    for (let px = x1; px >= x0 - 8; px -= 12) {
      const wave = Math.sin((px - x0) * 0.025 + q * 4.2) * 7 + Math.cos((px - x0) * 0.045 - q * 3.1) * 3;
      X.lineTo(px, waterTop + wave);
    }
    X.closePath();
    X.fillStyle = '#f4d03f'; X.fill();
    X.lineWidth = 2.5; X.strokeStyle = '#c99710'; X.stroke();
  }
  X.restore();

  // Glass reflection & rivets
  X.save(); X.globalAlpha = 0.14;
  rr(x0 + 14, y0 + 16, 18, h - 32, 8); X.fillStyle = '#ffffff'; X.fill();
  X.restore();
  for (let i = 0; i < 6; i++) {
    const ry = y0 + 20 + i * ((h - 40) / 5);
    circ(x0 - 6, ry, 3); fs('#4a525e', 1.5);
    circ(x1 + 6, ry, 3); fs('#4a525e', 1.5);
  }
  // Top hatch
  rr(cx - 48, y0 - 28, 96, 16, 4); fs('#5d6773', 3);

  if (opts.labels) {
    if (oilFill > 0.02) {
      const ly = y1 - wH - oH / 2;
      line(x1 + 10, ly, x1 + 52, ly - 14, 3, GOLD);
      tag(x1 + 150, ly - 18, '5% SALAD OIL', opts.oilTag ?? 1, 22, '#20242f');
    }
    if (waterFill > 0.2) {
      const wy = y1 - wH * 0.5;
      line(x1 + 10, wy, x1 + 52, wy, 3, '#6cc4ff');
      tag(x1 + 150, wy, '95% SEAWATER', opts.waterTag ?? 1, 22, '#1f6fa8');
    }
  }
}

function s2_amexCard(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-28, -17, 56, 34, 4); fs('#1d7a4c', 2.5);
  rr(-22, -11, 44, 22, 2); fs('#279960', 1.5);
  txt(0, 0, 'AMEX', 11, '#e8f8ee');
  X.restore();
}

function s2_cigar(cx, cy, s, t, puffAmt = 1) {
  const q = twos(t);
  X.save(); X.translate(cx, cy); X.scale(s, s);
  // Shadow on pavement
  ell(0, 26, 128, 20); X.fillStyle = 'rgba(0,0,0,0.35)'; X.fill();
  // Stubby cigar body
  X.save(); X.rotate(-0.08);
  rr(-110, -24, 196, 48, 18); fs('#6e4326', 4);
  // Cigar band
  rr(-14, -25, 34, 50, 3); fs('#c99a3a', 3);
  rr(-6, -15, 18, 30, 2); fs('#8c2620', 2);
  // Ash tip & glowing ember
  rr(76, -22, 30, 44, 8); fs('#959aa3', 3);
  const pulse = 0.65 + 0.35 * Math.sin(q * 6);
  glow(98, 0, 48, 'rgba(255,105,30,A)', 0.45 * pulse);
  ell(96, 0, 10, 18); fs('#e85d22', 2);
  X.restore();

  // Rising smoke curls
  if (puffAmt > 0) {
    for (let i = 0; i < 6; i++) {
      const p = ((q * 0.42 + i / 6) % 1);
      const sx = 96 + Math.sin(p * 6 + i) * 28 + p * 34;
      const sy = -24 - p * 185;
      const r = (14 + p * 38) * puffAmt;
      X.save();
      X.globalAlpha = clamp((1 - p) * 0.65 * puffAmt);
      circ(sx, sy, r); X.fillStyle = '#dde3ea'; X.fill();
      X.restore();
    }
  }
  X.restore();
}

function s2_envelope(cx, cy, s, tearU, slipU) {
  X.save(); X.translate(cx, cy); X.scale(s, s);
  // Shadow
  ell(0, 125, 220, 22); X.fillStyle = 'rgba(0,0,0,0.28)'; X.fill();
  // Back envelope
  rr(-210, -90, 420, 210, 8); fs('#e6d9bc', 4);

  // Letter sliding upward out of envelope
  const ly = lerp(10, -110, ease(clamp(slipU)));
  X.save();
  rr(-185, ly - 95, 370, 210, 5); fs('#fffdf7', 3.5);
  txt(0, ly - 64, 'BERKSHIRE HATHAWAY INC.', 18, '#3a424d');
  line(-140, ly - 44, 140, ly - 44, 2, '#b9c0c9');
  txt(0, ly - 18, 'OFFICIAL TENDER OFFER', 16, '#6a7280');
  txt(0, ly + 22, '$11.375 / SHARE', 36, '#c0392b');
  X.restore();

  // Front envelope pocket
  poly([[-210, -40], [0, 38], [210, -40], [210, 120], [-210, 120]]);
  fs('#f3e8cf', 4);
  // Torn top flap
  const flapRot = lerp(0, -2.5, ease(clamp(tearU)));
  X.save(); X.translate(0, -90); X.scale(1, Math.cos(flapRot));
  poly([[-210, 0], [210, 0], [0, 88]]); fs('#eadbc0', 3.5);
  X.restore();
  X.restore();
}

function s2_floatSystem(t, opts = {}) {
  const q = twos(t);
  const cx = opts.cx ?? 640, cy = opts.cy ?? 365, tw0 = opts.w ?? 330, th0 = opts.h ?? 290;
  const x0 = cx - tw0 / 2, y0 = cy - th0 / 2, x1 = cx + tw0 / 2, y1 = cy + th0 / 2;
  const fill = clamp(opts.fill ?? 0.62, 0.08, 0.92);

  // Top green input pipe (PREMIUMS TODAY)
  const inOn = opts.inOn ?? 1;
  rr(cx - 44, y0 - 150, 88, 152, 8); fs('#2d8a4e', 4);
  rr(cx - 56, y0 - 24, 112, 26, 6); fs('#1f6b3a', 3.5);
  if (inOn > 0) {
    // Pouring stream into tank
    X.save(); X.globalAlpha = 0.85 * inOn;
    rr(cx - 22, y0, 44, th0 * (1 - fill) + 18, 6); X.fillStyle = '#6fe085'; X.fill();
    for (let i = 0; i < 5; i++) {
      const p = (q * 1.4 + i * 0.2) % 1;
      const cyCoin = lerp(y0 - 6, y1 - th0 * fill + 12, p);
      const cxCoin = cx + Math.sin(i * 4 + q * 5) * 12;
      circ(cxCoin, cyCoin, 10); fs(GOLD, 2);
      txt(cxCoin, cyCoin + 1, '$', 13, '#7a4d00');
    }
    X.restore();
  }

  // Tiny bottom red pipe (CLAIMS YEARS LATER)
  const outOn = opts.outOn ?? 1;
  rr(cx - 18, y1 - 2, 36, 76, 5); fs('#a93226', 3.5);
  rr(cx - 30, y1 + 26, 60, 14, 4); fs('#7b241c', 3);
  if (outOn > 0) {
    const dp = (q * 0.55) % 1;
    const dy = y1 + 74 + dp * 64;
    X.save(); X.globalAlpha = (1 - dp * 0.7) * outOn;
    X.beginPath();
    X.moveTo(cx, dy - 12);
    X.quadraticCurveTo(cx + 9, dy + 2, cx, dy + 8);
    X.quadraticCurveTo(cx - 9, dy + 2, cx, dy - 12);
    fs('#e74c3c', 2); X.restore();
  }

  // Right golden pipe (INVESTED IN STOCKS)
  const invOn = opts.invOn ?? 0;
  if (invOn > 0) {
    const py = cy + 12;
    rr(x1 - 4, py - 28, 175, 56, 8); fs('#d4a017', 4);
    rr(x1 - 8, py - 38, 22, 76, 5); fs('#9c740f', 3.5);
    // Flowing golden stream & coins shooting right
    for (let i = 0; i < 6; i++) {
      const p = (q * 1.3 + i / 6) % 1;
      const gx = lerp(x1 + 18, x1 + 310, p);
      const gy = py + Math.sin(p * 6 + i) * 14;
      circ(gx, gy, 11); fs(GOLD, 2.2);
      txt(gx, gy + 1, '$', 14, '#6e4500');
    }
  }

  // Glass FLOAT tank body
  rr(x0, y0, tw0, th0, 18); fs('rgba(20,30,44,0.88)', 5);

  // Clipped liquid pool inside glass tank
  X.save();
  rr(x0 + 6, y0 + 6, tw0 - 12, th0 - 12, 13);
  X.clip();
  const liqH = th0 * fill;
  const liqTop = y1 - liqH;
  X.beginPath();
  X.moveTo(x0, y1 + 10);
  for (let px = x0; px <= x1 + 10; px += 12) {
    const wave = Math.sin((px - x0) * 0.03 + q * 4.5) * 6 + Math.cos((px - x0) * 0.05 - q * 3) * 3;
    X.lineTo(px, liqTop + wave);
  }
  X.lineTo(x1, y1 + 10);
  X.closePath();
  const grad = X.createLinearGradient(0, liqTop, 0, y1);
  grad.addColorStop(0, '#9ef066');
  grad.addColorStop(0.55, '#59b84a');
  grad.addColorStop(1, '#d9a826');
  X.fillStyle = grad; X.fill();

  // Rising bubbles & floating coins inside pool
  for (let i = 0; i < 10; i++) {
    const bx = x0 + 28 + ((i * 59 + 13) % Math.max(40, tw0 - 56));
    const by = y1 - ((q * 52 + i * 37) % Math.max(24, liqH - 14));
    if (i % 3 === 0) {
      circ(bx, by, 10); fs(GOLD, 2); txt(bx, by + 1, '$', 12, '#6b4200');
    } else {
      circ(bx, by, 4 + (i % 3) * 2); X.fillStyle = 'rgba(255,255,255,0.45)'; X.fill();
    }
  }
  X.restore();

  // Tank glass sheen + FLOAT label
  X.save(); X.globalAlpha = 0.16;
  rr(x0 + 16, y0 + 18, 22, th0 - 36, 10); X.fillStyle = '#ffffff'; X.fill();
  X.restore();
  rr(x0, y0, tw0, th0, 18); X.lineWidth = 5; X.strokeStyle = '#d7e2ec'; X.stroke();
  otxt(cx, cy, 'FLOAT', 58, '#ffffff', 'center', 9);
}

function s2_typewriter(x, y, t, typing = 1) {
  const q = twos(t);
  const shift = typing ? Math.sin(q * 9) * 14 : 0;
  X.save(); X.translate(x, y);
  // Paper feeding up
  const paperRise = typing ? Math.min(34, (t * 6) % 36) : 20;
  rr(-46 + shift * 0.4, -76 - paperRise, 92, 68 + paperRise, 3); fs('#fffdf6', 2.5);
  for (let i = 0; i < 4; i++) line(-34 + shift * 0.4, -62 - paperRise + i * 12, 30 + shift * 0.4, -62 - paperRise + i * 12, 2, '#7f8c9a');
  // Carriage roller
  rr(-62 + shift * 0.4, -26, 124, 16, 6); fs('#252a34', 3);
  // Main body
  rr(-70, -14, 140, 48, 8); fs('#3b4654', 3.5);
  // Keys
  for (let r = 0; r < 2; r++) {
    for (let k = -4; k <= 4; k++) {
      circ(k * 12, 6 + r * 12, 4); fs('#eae4d3', 1.5);
    }
  }
  X.restore();
}

// ============================================================================
// SHOT 1: a2_card
// ============================================================================
def('a2_card:mill_ext', c => {
  BG.berkshire_mill(false);
  s2_clouds(c.t, 4, 88);
  // Chimney smoke puffs drifting from roof
  const q = twos(c.t);
  for (let i = 0; i < 5; i++) {
    const p = (q * 0.25 + i / 5) % 1;
    X.save(); X.globalAlpha = (1 - p) * 0.38;
    circ(310 + p * 160, 150 - p * 110, 18 + p * 34);
    X.fillStyle = '#c4cbd4'; X.fill(); X.restore();
  }
  // Young Warren walks past in lower-left foreground glancing up at the mill
  const wx = lerp(-40, 260, ease(clamp(c.tc / 4.2)));
  const walking = c.tc < 4.2;
  P('wyoung', { x: wx, y: 605, s: 0.78, f: 1, t: c.t, walk: walking, pose: walking ? 'stand' : 'arms', mouth: 'flat' });
  if (c.since('history', c.start) > 0) tag(220, 125, 'NEW BEDFORD, MASS.', c.since('history', c.start) / 0.35, 24);
}, { push: [1.0, 1.06], focus: [640, 340] });

// ============================================================================
// SHOT 2: a2_million
// ============================================================================
def('a2_million:bedroom_stacks', c => {
  BG.omaha_office();
  s2_dustMotes(c.t, 12);

  // Towering stacks of Moody's Manuals grounded on the left wooden floor + right painted desk
  s2_bookStack(265, 585, 14, 108, '#2b445e', '#7c3429', "MOODY'S");
  s2_bookStack(390, 592, 10, 96, '#435842', '#34495e');
  // Stack resting cleanly on top of the REAL painted desk on the right (x=880..1200)
  s2_bookStack(1115, 378, 7, 94, '#7c3429', '#2b445e', 'ANNUAL REPORTS');

  const q = twos(c.t);
  const grin = c.since('thirty', c.start) > 0;
  const pageTurn = Math.sin(q * 6) * 10;

  // Warren standing cleanly beside the painted desk, reading an open Moody's Manual
  const wx = 720, wy = 602;
  P('wyoung', {
    x: wx, y: wy, s: 1.08, f: 0, t: c.t,
    L: [wx - 58, 456],
    R: [wx + 58 + pageTurn, 450 - Math.abs(pageTurn) * 0.4],
    look: grin ? 0 : 0.15,
    mouth: grin ? 'smile' : 'flat',
    pose: grin ? 'nod' : 'stand'
  });
  // Open Moody's Manual held cleanly in Warren's hands
  X.save(); X.translate(wx, 458);
  rr(-76, -24, 152, 42, 4); fs('#2b445e', 3);
  rr(-70, -28, 68, 38, 3); fs('#fffdf4', 2.5);
  rr(2, -28, 68, 38, 3); fs('#fffdf4', 2.5);
  line(0, -28, 0, 10, 2.5, INK);
  for (let i = 0; i < 3; i++) {
    line(-58, -16 + i * 9, -12, -16 + i * 9, 1.8, '#8d99ae');
    line(14, -16 + i * 9, 58, -16 + i * 9, 1.8, '#8d99ae');
  }
  X.restore();

  if (grin) tag(230, 120, 'AGE 30 — 1960', c.since('thirty', c.start) / 0.35, 28, '#2d8a4e');
}, { push: [1.0, 1.09], focus: [700, 370] });

def('a2_million:chart_outperform', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(10,14,22,0.68)'; X.fillRect(0, 0, 1280, 720);

  const prog = ease(clamp(c.tc / (c.dur * 0.85)));
  // Chart frame positioned left-center to keep top-right counter completely clear
  const cx = 340, cy = 145, cw = 640, ch = 395;
  rr(cx, cy, cw, ch, 14); fs('rgba(14,18,26,0.94)', 3.5);
  for (let i = 1; i < 4; i++) {
    const gy = cy + (ch * i) / 4;
    line(cx + 24, gy, cx + cw - 24, gy, 2, 'rgba(255,255,255,0.08)');
  }
  // Jagged grey S&P 500 line
  const spPts = [[0, 0.14], [0.18, 0.24], [0.34, 0.16], [0.52, 0.32], [0.68, 0.27], [0.85, 0.40], [1, 0.36]];
  const bfPts = [[0, 0.14], [0.18, 0.28], [0.34, 0.42], [0.52, 0.56], [0.68, 0.72], [0.85, 0.86], [1, 0.96]];

  function drawLine(pts, col, lw) {
    const segs = pts.length - 1, pos = prog * segs, idx = Math.min(segs - 1, Math.floor(pos)), frac = pos - idx;
    X.beginPath();
    for (let i = 0; i <= idx; i++) {
      const px = cx + 36 + (cw - 72) * pts[i][0], py = cy + ch - 36 - (ch - 72) * pts[i][1];
      if (i === 0) X.moveTo(px, py); else X.lineTo(px, py);
    }
    const lx = cx + 36 + (cw - 72) * lerp(pts[idx][0], pts[idx + 1][0], frac);
    const ly = cy + ch - 36 - (ch - 72) * lerp(pts[idx][1], pts[idx + 1][1], frac);
    X.lineTo(lx, ly); X.strokeStyle = col; X.lineWidth = lw; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
    return [lx, ly];
  }

  const [sx, sy] = drawLine(spPts, '#8d99ae', 6);
  const [bx, by] = drawLine(bfPts, LIME, 9);
  circ(bx, by, 10); fs(GOLD, 3);
  if (prog > 0.35) {
    txt(cx + 150, cy + 44, 'BUFFETT PARTNERSHIP', 24, LIME, 'left');
    txt(sx - 10, sy + 28, 'S&P 500', 20, '#9aa3ad', 'right');
  }

  // Warren standing left, pointing proudly at his climbing green line
  P('wyoung', {
    x: 195, y: 595, s: 1.0, f: 1, t: c.t,
    R: [lerp(270, 330, prog), lerp(430, 260, prog)],
    mouth: 'smile'
  });
}, { push: [1.0, 1.04], focus: [620, 350] });

def('a2_million:counter_mil', c => {
  BG.omaha_office();
  const milU = clamp(c.since('million', c.start) / 0.5);
  const diffU = c.since('differently', c.start);
  const scamU = c.since('scam', c.start);

  // Subtle golden glow toward top-right corner counter as it hits $1,000,000
  if (milU > 0) {
    const p = 0.6 + 0.4 * Math.sin(c.t * 6);
    glow(1110, 75, 220, 'rgba(255,216,74,A)', 0.32 * p * milU);
    X.save(); X.translate(880, 195); X.rotate(-0.48);
    rr(-10, -12, 110 * milU, 24, 6); fs(GOLD, 3);
    if (milU > 0.5) { poly([[100, -28], [140, 0], [100, 28]]); fs(GOLD, 3); }
    X.restore();
  }

  // Warren stands center-left, proud then intrigued as the 1963 scam appears
  P('wyoung', {
    x: 420, y: 600, s: 1.12, f: 1, t: c.t,
    pose: scamU > 0 ? 'point' : diffU > 0 ? 'gesture' : 'arms',
    mouth: scamU > 0 ? 'flat' : 'smile',
    look: scamU > 0 ? 1 : 0.4
  });

  if (milU > 0) tag(225, 145, 'MILLIONAIRE AT 30', milU, 26, '#2d8a4e');

  // On "scam", teaser oil barrel & tag pop on right-center
  if (scamU > 0) {
    const su = easeOutBack(clamp(scamU / 0.4));
    X.save(); X.translate(830, 390); X.scale(su, su);
    s2_oilTank(0, 0, 210, 220, 0.84, 0.08, c.t);
    X.restore();
    tag(830, 230, '1963: FAKE OIL SCAM', scamU / 0.35, 26, '#c0392b');
  }
}, { push: [1.0, 1.05], focus: [620, 350] });

def('a2_million:oil_tank', c => {
  BG.dark();
  s2_oilTank(640, 360, 440, 390, 0.85, 0.08, c.t);
  tag(640, 115, 'SALAD OIL', c.tc / 0.25, 36, '#c0392b');
}, { push: [1.05, 1.16], focus: [640, 320], whipIn: 1 });

// ============================================================================
// SHOT 3: a2_salad_oil
// ============================================================================
def('a2_salad_oil:salad_tank', c => {
  BG.dark();
  // Industrial dock beams
  X.fillStyle = '#1b2230'; X.fillRect(0, 560, 1280, 180);
  line(0, 560, 1280, 560, 4, '#343f52');
  // Catwalk beside tank
  rr(835, 220, 210, 14, 3); fs('#4a5464', 3);
  line(860, 234, 860, 560, 6, '#39414f');
  line(1015, 234, 1015, 560, 6, '#39414f');

  const waterU = ease(clamp((c.since('seawater', c.start) + 0.5) / 1.4));
  const oilU = ease(clamp(c.since('pours', c.start) / 1.2));
  const inspU = c.since('inspectors', c.start);
  const cashU = c.since('borrows', c.start);

  // Top pouring hose when oil pours
  if (oilU > 0 && oilU < 1) {
    rr(626, 65, 28, 120, 4); fs('#d4ac0d', 3);
    X.fillStyle = '#f4d03f'; X.fillRect(634, 180, 12, 85);
  }

  s2_oilTank(610, 375, 420, 365, lerp(0.18, 0.86, waterU), lerp(0, 0.075, oilU), c.t, {
    labels: true,
    waterTag: clamp(c.since('seawater', c.start) / 0.35),
    oilTag: clamp(c.since('thin', c.start) / 0.35)
  });

  // Inspector on catwalk peeking into top hatch, fooled
  P('suit', {
    x: 925, y: 222, s: 0.72, f: -1, t: c.t,
    pose: inspU > 0 ? 'nod' : 'stand',
    lean: inspU > 0 ? 0.25 : 0,
    mouth: 'smile'
  });

  // Crooked commodities trader on left grabbing borrowed cash
  P('suit2', {
    x: 215, y: 565, s: 0.96, f: 1, t: c.t,
    pose: cashU > 0 ? 'holdup' : 'gesture',
    mouth: 'smile',
    holdR: cashU > 0 ? (hx, hy) => cash(hx, hy, 4) : null
  });
  if (cashU > 0) {
    cash(295, 555, 5);
    tag(235, 210, 'BORROWS MILLIONS', cashU / 0.35, 26, '#c0392b');
  }
}, { push: [1.0, 1.05], focus: [620, 355] });

def('a2_salad_oil:amex_drop', c => {
  BG.exchange_floor(0.32);
  const panicU = c.since('panics', c.start);
  const halfU = c.since('half', c.start);
  const warrenU = c.since('Warren', c.start);
  const q = twos(c.t);

  // Plunging American Express stock chart (upper-left, completely clear of running traders)
  const dropProg = panicU > 0 ? lerp(0.45, 1.0, ease(clamp(panicU / 1.8))) : lerp(0.05, 0.45, ease(clamp(c.tc / 6.5)));
  const pts = [[0, 0.82], [0.22, 0.78], [0.42, 0.74], [0.55, 0.46], [0.72, 0.24], [0.88, 0.14], [1, 0.12]];
  drawChart(95, 115, 540, 275, pts, panicU > 0 ? RED : '#f39c12', dropProg);
  txt(122, 146, 'AMERICAN EXPRESS (AXP)', 22, '#ffffff', 'left');
  if (halfU > 0) {
    otxt(505, 228, '-50%', 72, RED, 'center', 9);
    stamp(820, 220, 'PANIC!', panicU / 0.4, '#e74c3c');
  }

  // Panicked Wall Street traders running left/right on the right half (never overlapping the chart)
  const runSpeed = panicU > 0 ? 1.55 : 0.65;
  const traders = [
    { k: 'suit',  x0: 710, x1: 930,  ph: 0.0 },
    { k: 'suit2', x0: 840, x1: 1120, ph: 1.9 },
    { k: 'suit',  x0: 950, x1: 1190, ph: 3.4 },
  ];
  for (const tr of traders) {
    const wave = Math.sin(c.t * runSpeed + tr.ph);
    const dir = Math.cos(c.t * runSpeed + tr.ph) >= 0 ? 1 : -1;
    const tx = lerp(tr.x0, tr.x1, 0.5 + 0.5 * wave);
    P(tr.k, {
      x: tx, y: 595, s: 0.92, f: dir, t: c.t,
      walk: true,
      pose: panicU > 0 ? 'cheer' : 'gesture',
      eyes: panicU > 0 ? 'wide' : 'dot',
      mouth: panicU > 0 ? 'o' : 'flat'
    });
    if (panicU > 0) {
      const h = hp(tr.k, { x: tx, y: 595, s: 0.92, f: dir });
      sweat(h.x + dir * 24, h.y - 12, 0.85, c.t * 1.5 + tr.ph);
    }
  }

  // Falling panic papers raining down across the right side of the floor
  const fallCount = panicU > 0 ? 14 : 6;
  for (let i = 0; i < fallCount; i++) {
    const p = (q * 0.36 + i / fallCount) % 1;
    const px = 675 + ((i * 89) % 555) + Math.sin(p * 7 + i * 1.4) * 38;
    const py = lerp(-35, 675, p);
    paperSheet(px, py, 32, 42, Math.sin(p * 6 + i) * 1.4, 2);
  }

  // Warren walks calmly across foreground, ignoring Wall Street analysts
  if (warrenU > 0) {
    const wx = lerp(-60, 520, ease(clamp(warrenU / 2.6)));
    P('wyoung', { x: wx, y: 612, s: 1.04, f: 1, t: c.t, walk: true, mouth: 'flat', look: 1 });
  }
}, { push: [1.0, 1.07], focus: [640, 360], hand: 3.5 });

def('a2_salad_oil:steakhouse_watch', c => {
  // Styled Ross's Steakhouse dining room using boardroom's real mahogany table (zero fake counters!)
  BG.boardroom('rgba(115, 42, 14, 0.22)');
  s2_dustMotes(c.t, 10, '#ffe3a8');

  // Warm brass & wood steakhouse wall plaque fitted cleanly inside the painted wall frame
  rr(448, 72, 384, 62, 8); fs('#4a1f16', 4);
  rr(456, 80, 368, 46, 5); fs('#63291d', 2);
  txt(640, 103, "ROSS'S STEAKHOUSE — OMAHA", 22, GOLD);

  const q = twos(c.t);
  const saleU = c.since('sale', c.start);
  const cardU = c.since('card', c.start);

  // Three diners cleanly spaced along the real painted dining table, holding up green AmEx cards in turn
  const diners = [
    { k: 'neighbor', x: 515, f: 1,  phase: 0 },
    { k: 'suit',     x: 760, f: -1, phase: 1 },
    { k: 'farmer',   x: 1005, f: -1, phase: 2 },
  ];
  const activeIdx = Math.floor(c.tc / 1.9) % diners.length;
  for (let i = 0; i < diners.length; i++) {
    const d = diners[i];
    const active = i === activeIdx || cardU > 0;
    const lift = active ? Math.sin(q * 6 + i * 2) * 8 : 0;
    const cardX = d.x + d.f * 58;
    const cardY = 398 + lift;
    P(d.k, {
      x: d.x, y: 595, s: 0.96, f: d.f, t: c.t,
      R: active ? [cardX, cardY] : null,
      holdR: active ? (hx, hy) => s2_amexCard(hx + d.f * 14, hy - 6, 1.2, d.f * -0.14) : null,
      pose: active ? 'nod' : 'stand',
      mouth: 'smile'
    });
    if (i === activeIdx) {
      glow(cardX + d.f * 12, cardY - 6, 68, 'rgba(70,220,130,A)', 0.38);
    }
  }

  // Warren standing cleanly on the far left watching and jotting notes on a handheld pad
  const wx = 195, wy = 602;
  const writeX = wx + 58 + Math.sin(q * 11) * 7;
  const writeY = 446 + Math.cos(q * 9) * 5;
  P('wyoung', {
    x: wx, y: wy, s: 1.06, f: 1, t: c.t,
    L: [wx + 42, 456],
    R: [writeX, writeY],
    look: 1,
    mouth: cardU > 0 ? 'smile' : 'flat'
  });
  paperSheet(wx + 56, 458, 46, 56, -0.08, 3);

  if (cardU > 0) tag(640, 175, 'GREEN AMEX CARD — EVERY TIME', cardU / 0.35, 24, '#2d8a4e');
  if (saleU > 0) tag(245, 235, 'BRAND ON SALE', saleU / 0.35, 28, '#2d8a4e');
}, { push: [1.0, 1.08], focus: [600, 370] });

def('a2_salad_oil:amex_bet', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(12,16,24,0.72)'; X.fillRect(0, 0, 1280, 720);

  const fortyU = ease(clamp((c.since('forty', c.start) + 0.1) / 0.9));
  const cheatU = c.since('cheat', c.start);
  const centsU = c.since('twelve', c.start);

  // Animated 40% pie chart sweeping open on "forty"
  const px = 415, py = 355, pr = 175;
  circ(px, py, pr); fs('#252d3d', 4);
  if (fortyU > 0) {
    const startA = -Math.PI * 0.5;
    const sweepA = Math.PI * 2 * 0.40 * fortyU;
    const midA = startA + sweepA / 2;
    const pop = 16 * ease(clamp((fortyU - 0.5) * 2));
    X.save(); X.translate(Math.cos(midA) * pop, Math.sin(midA) * pop);
    X.beginPath(); X.moveTo(px, py); X.arc(px, py, pr, startA, startA + sweepA); X.closePath();
    fs(GREEN, 4.5);
    if (fortyU > 0.7) {
      otxt(px + Math.cos(midA) * 95, py + Math.sin(midA) * 95, '40%', 52, '#ffffff', 'center', 8);
    }
    X.restore();
  }
  if (c.since('American', c.start) > 0) {
    tag(415, 130, 'AMERICAN EXPRESS — ALL IN', c.since('American', c.start) / 0.35, 28, '#2d8a4e');
  }

  // Warren on right: calm & disciplined until "cheat" / "twelve and a half cents"
  const angry = cheatU > 0;
  const wy = 600, wx = 900;
  P('wyoung', {
    x: wx, y: wy, s: 1.12, f: -1, t: c.t,
    pose: angry ? 'stand' : 'arms',
    mouth: angry ? 'flat' : 'smile',
    look: -1
  });
  if (angry) {
    const h = hp('wyoung', { x: wx, y: wy, s: 1.12, f: -1 });
    brows(h, 0, clamp(cheatU * 2.5));
  }
  if (centsU > 0) {
    otxt(900, 210, '-12.5¢', 64, RED, 'center', 9);
  }
}, { push: [1.0, 1.05], focus: [620, 360] });

// ============================================================================
// SHOT 4: a2_spite_buy
// ============================================================================
def('a2_spite_buy:loom_floor', c => {
  BG.berkshire_mill(true);
  const q = twos(c.t);

  // Animated half-empty weaving looms clattering in background
  for (let i = 0; i < 3; i++) {
    const lx = 190 + i * 330, ly = 360;
    rr(lx, ly, 230, 165, 6); fs('#4a3c31', 3.5);
    rr(lx + 18, ly + 18, 194, 72, 3); fs('#2d2520', 2.5);
    // Vertical warp threads
    for (let k = 0; k < 12; k++) line(lx + 26 + k * 16, ly + 20, lx + 26 + k * 16, ly + 88, 1.5, '#c9bea9');
    // Clattering shuttle sliding back & forth (middle loom broken/still)
    const shutX = i === 1 ? lx + 65 : lx + 35 + (0.5 + 0.5 * Math.sin(q * 8 + i * 2)) * 145;
    rr(shutX, ly + 46, 32, 16, 6); fs('#c98f4a', 2.5);
  }

  // Warren walks through the dusty mill holding stock certificates
  const wx = lerp(120, 560, ease(clamp(c.tc / 4.5)));
  const walking = c.tc < 4.5;
  P('wyoung', {
    x: wx, y: 605, s: 1.02, f: 1, t: c.t,
    walk: walking,
    pose: walking ? 'hold' : 'stand',
    holdR: (hx, hy) => paperSheet(hx + 16, hy - 8, 42, 30, 0.1, 2),
    mouth: 'flat'
  });

  if (c.since('Berkshire', c.start) > 0) tag(295, 130, 'BERKSHIRE HATHAWAY — 1962', c.since('Berkshire', c.start) / 0.35, 26);
  if (c.since('dying', c.start) > 0) tag(295, 200, 'DYING TEXTILE MILL', c.since('dying', c.start) / 0.35, 26, '#c0392b');
}, { push: [1.0, 1.05], focus: [620, 360] });

def('a2_spite_buy:cigar_diagram', c => {
  // Sidewalk pavement backdrop
  X.fillStyle = '#2a2f3a'; X.fillRect(0, 0, 1280, 720);
  X.fillStyle = '#3a404d'; X.fillRect(0, 390, 1280, 330);
  line(0, 390, 1280, 390, 5, '#1b1f28');
  for (let i = 0; i < 6; i++) line(i * 250 + 40, 390, i * 250 - 70, 720, 3, 'rgba(20,24,32,0.45)');

  const puffU = c.since('puff', c.start);
  const closeU = c.since('closes', c.start);
  const walkU = c.since('walk', c.start);

  // Smoking cigar butt on pavement
  s2_cigar(430, 475, 1.25, c.t, puffU > -1 ? 1 : 0.45);
  if (puffU > 0) tag(450, 170, 'ONE LAST FREE PUFF', puffU / 0.35, 30);

  // Buyback flow diagram on right when "closes a mill" is spoken
  if (closeU > 0) {
    const u = ease(clamp(closeU / 0.6));
    X.save(); X.globalAlpha = u;
    box(740, 175, 195, 62, '#7b3429', 'CLOSE MILL', '#fff', 22);
    line(940, 206, 985, 206, 5, GOLD);
    box(990, 175, 205, 62, '#2d8a4e', 'BUYBACK CASH', '#fff', 22);
    X.restore();
  }

  // Warren plans to grab quick profit & walk away
  const warrenU = c.since('Warren', c.start);
  if (warrenU > 0) {
    const wx = walkU > 0 ? lerp(920, 1320, ease(clamp(walkU / 2.2))) : lerp(1280, 920, ease(clamp(warrenU / 1.4)));
    const walking = walkU > 0 || warrenU < 1.4;
    P('wyoung', {
      x: wx, y: 595, s: 0.98, f: walkU > 0 ? 1 : -1, t: c.t,
      walk: walking,
      pose: 'hold',
      holdR: c.since('profit', c.start) > 0 ? (hx, hy) => cash(hx, hy, 3) : null,
      mouth: 'smile'
    });
  }
}, { push: [1.0, 1.04], focus: [640, 360] });

def('a2_spite_buy:stanton_shake', c => {
  BG.boardroom(0.08);
  const q = twos(c.t);
  const fiftyU = c.since('fifty', c.start);
  const agreeU = c.since('agrees', c.start);
  const shaking = agreeU > 0;
  const shakeY = shaking ? 408 + Math.sin(q * 12) * 12 : 430;

  // Wide two-shot in front of the REAL painted conference table (no fake table!)
  P('wyoung', {
    x: 455, y: 602, s: 1.08, f: 1, t: c.t,
    R: shaking ? [632, shakeY] : [545, 440],
    pose: shaking ? 'nod' : 'gesture',
    mouth: 'smile'
  });
  P('stanton', {
    x: 825, y: 602, s: 1.08, f: -1, t: c.t,
    R: shaking ? [648, shakeY] : [735, 440],
    pose: shaking ? 'nod' : 'stand',
    mouth: shaking ? 'smile' : 'flat'
  });

  if (fiftyU > 0) {
    tag(640, 172, '$11.50 / SHARE', fiftyU / 0.35, 36, '#2d8a4e');
  }
  if (agreeU > 0) {
    tag(640, 248, 'HANDSHAKE DEAL', agreeU / 0.35, 26);
  }
}, { push: [0.98, 1.06], focus: [640, 360] });

def('a2_spite_buy:letter_open', c => {
  BG.desk(0.20);
  s2_dustMotes(c.t, 10);
  const tearU = clamp(c.tc / 0.85);
  const slipU = clamp((c.tc - 0.5) / 1.0);
  const magU = easeOutBack(clamp(c.since('thirty', c.start) / 0.45));

  s2_envelope(640, 415, 1.18, tearU, slipU);

  // Magnifying glass swoops onto $11.375 on "thirty-seven"
  if (magU > 0) {
    const mx = lerp(1020, 640, magU);
    const my = lerp(520, 315, magU);
    X.save(); X.translate(mx, my);
    // Handle
    X.save(); X.rotate(0.68);
    rr(88, -12, 130, 24, 10); fs('#4a3525', 4);
    X.restore();
    // Zoomed glass lens
    circ(0, 0, 96); fs('#fffdf7', 8);
    circ(0, 0, 96); X.lineWidth = 8; X.strokeStyle = '#c9a24b'; X.stroke();
    txt(0, -34, '$11.50', 22, '#9aa3ad');
    line(-42, -34, 42, -34, 3, RED);
    otxt(0, 12, '$11.375', 52, RED, 'center', 7);
    X.restore();
  }
}, { push: [1.04, 1.18], focus: [640, 325] });

def('a2_spite_buy:warren_glare', c => {
  BG.omaha_office();
  const twelveU = c.since('twelve', c.start);
  const temperU = c.since('temper', c.start);
  const anger = lerp(0.35, 1.2, ease(clamp(c.tc / 0.85)));

  // Red tension wash intensifying with Warren's fury
  X.fillStyle = `rgba(180,24,20,${0.14 + 0.16 * (anger / 1.2)})`;
  X.fillRect(0, 0, 1280, 720);

  // Tight dramatic close-up centered on Warren's furious face (matches focus:[640,390])
  const wx = 640, wy = 680, ws = 1.26;
  P('wyoung', {
    x: wx, y: wy, s: ws, f: 0, t: c.t,
    R: [790, 505],
    holdR: (hx, hy) => paperSheet(hx, hy - 22, 68, 50, 0.16, 3, '$11.375'),
    mouth: 'flat', look: 0
  });
  const h = hp('wyoung', { x: wx, y: wy, s: ws, f: 0 });
  brows(h, 0, anger);

  // -12.5¢ slams in red on "twelve" (with instant fallback if cut starts right on it)
  const slamT = twelveU > 0 ? twelveU : c.tc;
  const slamScale = lerp(2.2, 1.0, easeOutBack(clamp(slamT / 0.32)));
  const pulse = 1 + 0.05 * Math.sin(twos(c.t) * 14);
  X.save();
  X.translate(450, 315);
  X.rotate(-0.08);
  X.scale(slamScale * pulse, slamScale * pulse);
  otxt(0, 0, '-12.5¢', 74, RED, 'center', 9);
  X.restore();

  if (temperU > 0) {
    tag(450, 410, 'BAD IDEA, SEABURY.', temperU / 0.35, 22, '#c0392b');
  }
}, {
  push: [1.35, 1.55],
  focus: [640, 390],
  hand: 2.5,
  cam: c => {
    const sh = c.since('temper', c.start);
    const sh2 = c.since('twelve', c.start);
    if ((sh > 0 && sh < 0.55) || (sh2 > 0 && sh2 < 0.35)) {
      return { x: Math.sin(c.t * 58) * 7, y: Math.cos(c.t * 50) * 5 };
    }
    return {};
  }
});

def('a2_spite_buy:takeover_stamp', c => {
  // Real painted conference table — zero fake deskTable!
  BG.boardroom(0.12);
  const ctrlU = c.since('control', c.start);
  const fireU = c.since('fires', c.start);

  // Slamming stacks of Berkshire stock certificates landing directly on the REAL painted table surface (y=424)
  const stacks = Math.min(4, 1 + Math.floor(c.tc * 2.2));
  for (let i = 0; i < stacks; i++) {
    const drop = ease(clamp((c.tc - i * 0.32) / 0.24));
    const sy = lerp(215, 422, drop);
    for (let k = 0; k < 5; k++) {
      rr(445 + i * 82, sy - k * 8, 68, 12, 2); fs('#f7f2e2', 2);
    }
  }

  // Warren left slamming his hand onto the real boardroom table
  const slam = ease(clamp(c.tc / 0.55));
  const wx = 295, wy = 602;
  P('wyoung', {
    x: wx, y: wy, s: 1.06, f: 1, t: c.t,
    R: [435, lerp(295, 424, slam)],
    mouth: 'flat', look: 1
  });
  brows(hp('wyoung', { x: wx, y: wy, s: 1.06, f: 1 }), 0, 0.85);

  // Stanton carrying his cardboard box and walking off-screen right on "fires"
  const sx = fireU > 0 ? lerp(850, 1360, ease(clamp(fireU / 3.4))) : 850;
  const walkingOut = fireU > 0;
  P('stanton', {
    x: sx, y: 602, s: 1.02, f: 1, t: c.t,
    walk: walkingOut,
    eyes: walkingOut ? 'wide' : 'dot',
    mouth: walkingOut ? 'o' : 'flat',
    L: [sx + 34, 448], R: [sx + 58, 458]
  });
  if (walkingOut) {
    const sh = hp('stanton', { x: sx, y: 602, s: 1.02, f: 1 });
    sweat(sh.x - 24, sh.y - 10, 0.9, c.t * 1.4);
  }
  // Cardboard box carried by Stanton
  X.save(); X.translate(sx + 54, 452);
  rr(-44, -32, 88, 62, 4); fs('#b6895b', 3);
  line(-44, -10, 44, -10, 2.5, '#8a623c');
  paperSheet(-14, -42, 34, 28, -0.18, 2);
  rr(10, -48, 22, 20, 3); fs('#4a607a', 2);
  X.restore();

  if (ctrlU > 0) tag(640, 165, 'MAY 1965 — TOTAL CONTROL', ctrlU / 0.35, 28, '#2d8a4e');
  if (fireU > 0) stamp(640, 280, 'FIRED!', fireU / 0.35, '#c0392b');
}, { push: [1.0, 1.06], focus: [640, 360], whipIn: 1, hand: 1.5 });

def('a2_spite_buy:counter_berkshire', c => {
  BG.berkshire_mill(true);
  const scoreU = c.since('score', c.start);
  const mistakeU = c.since('mistake', c.start);
  const stupidU = c.since('stupid', c.start);

  // Golden beacon toward top-right counter as label flips to BERKSHIRE HATHAWAY
  const p = 0.6 + 0.4 * Math.sin(c.t * 5);
  glow(1080, 75, 240, 'rgba(255,216,74,A)', 0.35 * p);
  X.save(); X.translate(840, 195); X.rotate(-0.45);
  rr(-10, -12, 120, 24, 6); fs(GOLD, 3);
  poly([[110, -28], [150, 0], [110, 28]]); fs(GOLD, 3);
  X.restore();

  // Warren looking wryly at the old mill he now owns
  P('wyoung', {
    x: 340, y: 600, s: 1.08, f: 1, t: c.t,
    pose: stupidU > 0 && scoreU < 0 ? 'slump' : 'arms',
    mouth: scoreU > 0 ? 'smile' : 'flat',
    look: 1
  });

  if (mistakeU > 0) tag(560, 355, '$200 BILLION MISTAKE', mistakeU / 0.35, 32, '#c0392b');
  if (scoreU > 0) tag(560, 435, 'NEW SCOREBOARD: BERKSHIRE', scoreU / 0.35, 26, '#2d8a4e');
}, { push: [1.0, 1.05], focus: [640, 350] });

// ============================================================================
// SHOT 5: a2_float
// ============================================================================
def('a2_float:ni_sign', c => {
  // Clean neoclassical stone building facade (cropped slightly left to frame the entrance cleanly)
  plBg('geico_hq', 1.18, 540, 360, 0, 0.06);
  const buyU = c.since('buys', c.start);
  const eightU = c.since('eight', c.start);
  const secU = c.since('secret', c.start);

  // Brass & navy corporate sign mounted cleanly onto the stone lintel above the glass doors
  X.save();
  rr(452, 74, 432, 82, 6); fs('#c99a32', 3.5);
  rr(460, 82, 416, 66, 4); fs('#1a283d', 2.5);
  txt(668, 106, 'NATIONAL INDEMNITY · $8.6M', 22, GOLD);
  txt(668, 132, 'OMAHA, NEBRASKA — 1967', 15, '#d7e2ec');
  X.restore();

  // Golden cash glow teasing the float secret behind the glass entrance doors
  if (secU > 0) {
    glow(668, 360, 290, 'rgba(255,216,74,A)', 0.36 * clamp(secU / 1.2));
  }

  // Insurance company owner greeting Warren in front of the stone steps
  P('suit', {
    x: 565, y: 602, s: 1.02, f: 1, t: c.t,
    pose: buyU > 0 ? 'nod' : 'stand',
    mouth: 'smile'
  });

  // Warren walks up from right carrying the $8.6M check
  const wx = lerp(1140, 765, ease(clamp(c.tc / 4.8)));
  const walking = c.tc < 4.8;
  P('wyoung', {
    x: wx, y: 602, s: 1.04, f: -1, t: c.t,
    walk: walking,
    pose: buyU > 0 ? 'hold' : 'stand',
    holdR: buyU > 0 ? (hx, hy) => paperSheet(hx - 14, hy - 8, 56, 30, -0.08, 2, '$8.6M') : null,
    mouth: buyU > 0 ? 'smile' : 'flat'
  });

  if (eightU > 0) tag(245, 225, '$8.6 MILLION', eightU / 0.35, 32, '#2d8a4e');
  if (secU > 0) tag(245, 305, 'THE REAL SECRET...', secU / 0.35, 26);
}, { push: [1.0, 1.08], focus: [640, 355] });

def('a2_float:float_tank', c => {
  BG.dark();
  // Blueprint grid
  for (let gx = 0; gx < 1280; gx += 64) line(gx, 0, gx, 720, 1, 'rgba(255,255,255,0.05)');
  for (let gy = 0; gy < 720; gy += 64) line(0, gy, 1280, gy, 1, 'rgba(255,255,255,0.05)');

  s2_floatSystem(c.t, { cx: 640, cy: 365, w: 340, h: 295, fill: 0.35, inOn: 0.35, outOn: 0.2, invOn: 0 });
  if (c.since('car', c.start) > 0) tag(250, 270, 'CAR INSURANCE', c.since('car', c.start) / 0.3, 26);
  if (c.since('home', c.start) > 0) tag(250, 350, 'HOME INSURANCE', c.since('home', c.start) / 0.3, 26);
}, { push: [0.96, 1.04], focus: [640, 365] });

def('a2_float:float_in', c => {
  BG.dark();
  for (let gx = 0; gx < 1280; gx += 64) line(gx, 0, gx, 720, 1, 'rgba(255,255,255,0.05)');
  for (let gy = 0; gy < 720; gy += 64) line(0, gy, 1280, gy, 1, 'rgba(255,255,255,0.05)');

  const fill = lerp(0.35, 0.72, ease(c.u));
  s2_floatSystem(c.t, { cx: 640, cy: 395, w: 350, h: 295, fill, inOn: 1, outOn: 0.15, invOn: 0 });
  tag(390, 175, 'PREMIUMS TODAY', c.tc / 0.35, 26, '#2d8a4e');
  tag(390, 238, 'MONEY IN NOW', c.tc / 0.45, 22, '#2d8a4e');
}, { push: [1.25, 1.35], focus: [640, 220] });

def('a2_float:float_out', c => {
  BG.dark();
  for (let gx = 0; gx < 1280; gx += 64) line(gx, 0, gx, 720, 1, 'rgba(255,255,255,0.05)');
  for (let gy = 0; gy < 720; gy += 64) line(0, gy, 1280, gy, 1, 'rgba(255,255,255,0.05)');

  s2_floatSystem(c.t, { cx: 640, cy: 345, w: 350, h: 290, fill: 0.74, inOn: 0.5, outOn: 1, invOn: 0 });
  tag(395, 515, 'CLAIMS YEARS LATER', c.tc / 0.35, 24, '#c0392b');
  if (c.since('crashes', c.start) > 0) tag(885, 515, 'SLOW TRICKLE OUT', c.since('crashes', c.start) / 0.35, 24, '#c0392b');
}, { push: [1.25, 1.35], focus: [640, 510] });

def('a2_float:float_invest', c => {
  BG.dark();
  for (let gx = 0; gx < 1280; gx += 64) line(gx, 0, gx, 720, 1, 'rgba(255,255,255,0.05)');
  for (let gy = 0; gy < 720; gy += 64) line(0, gy, 1280, gy, 1, 'rgba(255,255,255,0.05)');

  const invU = clamp((c.since('invest', c.start) + 1.2) / 1.0);
  const fill = lerp(0.72, 0.86, ease(c.u));
  s2_floatSystem(c.t, { cx: 560, cy: 360, w: 330, h: 290, fill, inOn: 1, outOn: 1, invOn: invU });

  // Labels for pipes
  tag(290, 165, 'PREMIUMS TODAY', 1, 22, '#2d8a4e');
  tag(290, 540, 'CLAIMS YEARS LATER', 1, 22, '#c0392b');

  // Right-side stocks & companies receiving the golden cash stream
  if (invU > 0) {
    X.save(); X.globalAlpha = invU;
    rr(920, 250, 265, 225, 12); fs('rgba(24,34,48,0.94)', 3.5);
    txt(1052, 282, 'STOCKS & COMPANIES', 22, GOLD);
    const upPts = [[0, 0.15], [0.25, 0.3], [0.5, 0.48], [0.75, 0.72], [1, 0.94]];
    drawChart(942, 305, 220, 148, upPts, LIME, clamp(invU * 0.9 + c.u * 0.4));
    X.restore();
  }

  // Warren standing left operating the float machine with a knowing grin
  P('wyoung', {
    x: 205, y: 590, s: 1.02, f: 1, t: c.t,
    pose: invU > 0.3 ? 'point' : 'gesture',
    mouth: 'smile', look: 1
  });
}, { push: [1.14, 0.98], focus: [640, 360] });

def('a2_float:float_grin', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(12,16,24,0.44)'; X.fillRect(0, 0, 1280, 720);
  s2_dustMotes(c.t, 12);

  // Rising FLOAT tank glowing on right side of room (zero fake brown desk!)
  const fill = lerp(0.68, 0.91, ease(c.u));
  s2_floatSystem(c.t, { cx: 875, cy: 350, w: 295, h: 265, fill, inOn: 1, outOn: 0.5, invOn: 0.7 });

  const wsU = c.since('Wall', c.start);
  const machU = c.since('machine', c.start);
  const q = twos(c.t);

  // Warren standing cleanly on left with a knowing grin, flipping/holding a golden coin
  P('wyoung', {
    x: 375, y: 602, s: 1.12, f: 1, t: c.t,
    lean: -0.06,
    R: [465, 412 + Math.sin(q * 6) * 10],
    holdR: (hx, hy) => {
      glow(hx, hy, 44, 'rgba(255,216,74,A)', 0.35);
      circ(hx, hy, 14); fs(GOLD, 2.5); txt(hx, hy + 1, '$', 16, '#6e4500');
    },
    mouth: 'smile', look: 1
  });

  tag(290, 150, '0% INTEREST FLOAT', c.tc / 0.35, 30, '#2d8a4e');
  if (wsU > 0 && machU < 0) {
    tag(290, 235, 'WALL ST: HIGH INTEREST CRASHES', wsU / 0.35, 22, '#c0392b');
  }
  if (machU > 0) {
    tag(290, 235, 'PAID TO HOLD THEIR CASH', machU / 0.35, 26, '#2d8a4e');
  }
}, { push: [1.02, 1.12], focus: [580, 355] });

// ============================================================================
// SHOT 6: a2_close_partner
// ============================================================================
def('a2_close_partner:ticker_crazy', c => {
  BG.exchange_floor(0.42);
  const q = twos(c.t);

  // Wild 1969 neon ticker tape banners flying across upper & mid frame
  const ribbons = [
    { y: 155, sp: -260, col: '#ff4d6d', txt: 'GO-GO +140%   HYPE +220%   SPEC +310%   GAMBLE +95%   ' },
    { y: 235, sp: 210,  col: '#00f5d4', txt: 'FEES 2%   BUBBLE +185%   HOT TIP +400%   MANIA +250%   ' },
    { y: 315, sp: -190, col: '#fee440', txt: 'NO BARGAINS   1969 HYPE   SPECULATION   NO VALUE   ' },
  ];
  for (const rb of ribbons) {
    X.save();
    rr(-40, rb.y - 26, 1360, 52, 0); X.fillStyle = 'rgba(10,14,24,0.85)'; X.fill();
    line(0, rb.y - 26, 1280, rb.y - 26, 2.5, rb.col);
    line(0, rb.y + 26, 1280, rb.y + 26, 2.5, rb.col);
    const off = ((c.t * rb.sp) % 680);
    txt(off, rb.y + 2, rb.txt + rb.txt + rb.txt, 26, rb.col, 'left');
    X.restore();
  }

  // Frantic fund managers cheering & gambling
  for (let i = 0; i < 3; i++) {
    const fx = 580 + i * 210 + Math.sin(q * 8 + i) * 16;
    P(i % 2 === 0 ? 'suit' : 'suit2', {
      x: fx, y: 595, s: 0.94, f: i === 2 ? -1 : 1, t: c.t,
      pose: 'cheer', eyes: 'wide', mouth: 'o'
    });
  }

  // Warren turns away calmly and walks out left on "Warren"
  const wU = c.since('Warren', c.start);
  const wx = wU > 0 ? lerp(290, -60, ease(clamp(wU / 1.5))) : 290;
  P('wyoung', {
    x: wx, y: 600, s: 1.06, f: -1, t: c.t,
    walk: wU > 0,
    pose: wU > 0 ? 'stand' : 'arms',
    mouth: 'flat', look: -1
  });
}, { push: [1.0, 1.06], focus: [640, 360], hand: 1.8 });

def('a2_close_partner:letter_type', c => {
  BG.omaha_office();
  s2_dustMotes(c.t, 12);
  const q = twos(c.t);
  const lY = 384 + Math.sin(q * 16) * 5;
  const rY = 388 + Math.cos(q * 16) * 5;

  // Typewriter resting directly on the REAL painted wooden desk on the right (x=880..1200) — zero fake deskTable!
  s2_typewriter(1035, 368, c.t, 1);

  // Warren standing cleanly at the left edge of the painted desk, leaning in to type the closing letter
  P('wyoung', {
    x: 845, y: 602, s: 1.06, f: 1, t: c.t,
    lean: 0.14,
    L: [958, lY], R: [992, rY],
    mouth: 'flat', look: 1
  });

  // Crisp letter sheet preview floating on the left side of the room
  const letU = easeOutBack(clamp(c.tc / 0.55));
  X.save(); X.translate(345, 345); X.scale(letU, letU);
  paperSheet(0, 0, 290, 210, -0.03, 5, 'MAY 29, 1969');
  txt(0, 68, 'DEAR PARTNERS...', 18, '#3a424d');
  X.restore();

  if (c.since('shuts', c.start) > 0) {
    tag(345, 165, 'CLOSING BUFFETT PARTNERSHIP', c.since('shuts', c.start) / 0.35, 24);
  }
}, { push: [1.02, 1.12], focus: [720, 370] });

def('a2_close_partner:partner_total', c => {
  BG.desk(0.18);
  s2_dustMotes(c.t, 10);
  const fourU = ease(clamp((c.since('four', c.start) + 0.3) / 1.0));
  const retU = c.since('returns', c.start);

  // Crisp accounting ledger centered in safe zone
  rr(230, 125, 820, 445, 12); fs('#fffdf5', 4.5);
  rr(230, 125, 820, 72, 12); fs('#1f2d3d', 4.5);
  txt(640, 161, 'BUFFETT PARTNERSHIP LIMITED — FINAL LEDGER', 26, GOLD);

  // 1956 start line
  txt(290, 265, '1956 START', 28, '#5a6472', 'left');
  txt(980, 265, '$105,000', 42, INK, 'right');
  line(280, 310, 1000, 310, 2.5, '#d5dce4');

  // Animated growth bar & 1969 final total
  txt(290, 390, '1969 FINAL', 28, '#2d8a4e', 'left');
  const val = Math.round(lerp(105000, 104000000, fourU));
  otxt(980, 390, '$' + val.toLocaleString('en-US'), 52, GREEN, 'right', 7);

  // Growth arrow
  if (fourU > 0.1) {
    rr(290, 455, 690 * fourU, 26, 8); fs(GREEN, 2.5);
  }

  if (retU > 0) {
    stamp(640, 485, 'RETURNED TO INVESTORS', retU / 0.35, '#2d8a4e');
    cash(295, 535, 3);
    cash(975, 535, 3);
  }
}, { push: [1.0, 1.08], focus: [640, 350] });

def('a2_close_partner:berkshire_key', c => {
  // Real painted top-down wooden desk close-up — zero fake brown desk rectangle!
  BG.desk(0.10);
  s2_dustMotes(c.t, 10);

  // Brass desk plaque sliding & locking directly onto the painted wooden desk
  const lockU = easeOutBack(clamp(c.tc / 0.55));
  const py = lerp(215, 365, lockU);

  // Warren's hands placing the brass plaque onto the painted desk
  P('wyoung', {
    x: 640, y: 705, s: 1.15, f: 0, t: c.t,
    L: [410, py + 24], R: [870, py + 24],
    mouth: 'smile', look: 0
  });

  // Soft grounded shadow under plaque on the painted wood
  ell(640, py + 58, 250, 18); X.fillStyle = 'rgba(0,0,0,0.32)'; X.fill();

  // Gleaming brass plaque
  X.save(); X.translate(640, py);
  rr(-245, -52, 490, 104, 10); fs('#c99a32', 5);
  rr(-230, -38, 460, 76, 6); fs('#24303e', 3);
  otxt(0, 2, 'BERKSHIRE HATHAWAY', 40, GOLD, 'center', 6);
  // Animated golden glint sweep on "home"
  const glint = clamp((c.tc - 0.35) / 0.6);
  if (glint > 0 && glint < 1) {
    const gx = lerp(-240, 240, glint);
    X.save(); X.globalAlpha = 0.45;
    poly([[gx - 24, -52], [gx + 16, -52], [gx - 14, 52], [gx - 54, 52]]);
    X.fillStyle = '#fff9d6'; X.fill(); X.restore();
  }
  X.restore();
}, { push: [1.06, 1.16], focus: [640, 360] });

// a5: Act V — The Trillion-Dollar Snowball + Ending (shots a5_card, a5_apple, a5_charlie_farewell, a5_trillion, a5_handover, end_1)
// Prefix: n5_ for all local helpers. Safe zones: top-right counter (x > 940, y < 125), bottom subs (y > 615).

function n5_spotlight(xTop, wTop, xBot, wBot, yBot, alpha, col = '255,244,210') {
  if (alpha <= 0.005) return;
  X.save();
  const g = X.createLinearGradient(xTop, -20, xBot, yBot);
  g.addColorStop(0, `rgba(${col},${alpha})`);
  g.addColorStop(1, `rgba(${col},${alpha * 0.12})`);
  X.fillStyle = g;
  poly([[xTop - wTop, -20], [xTop + wTop, -20], [xBot + wBot, yBot], [xBot - wBot, yBot]]);
  X.fill();
  ell(xBot, yBot, wBot * 0.85, 18);
  X.fillStyle = `rgba(${col},${alpha * 0.45})`;
  X.fill();
  X.restore();
}

function n5_iphone(x, y, s = 1, rot = 0, glowAmt = 1) {
  X.save();
  X.translate(x, y);
  X.rotate(rot);
  X.scale(s, s);
  if (glowAmt > 0) glow(0, 0, 72, 'rgba(120,195,255,A)', 0.28 * glowAmt);
  rr(-24, -46, 48, 92, 10); fs('#1a1f2b', 3);
  rr(-20, -38, 40, 74, 5); fs('#7bc6ff', 1.5);
  // Subtle app grid & wallpaper sheen
  const cols = ['#ff6b6b', '#ffd166', '#06d6a0', '#4ea8de', '#f78c6b', '#a8dadc'];
  for (let i = 0; i < 6; i++) {
    const gx = -12 + (i % 3) * 12, gy = -24 + Math.floor(i / 3) * 13;
    rr(gx - 4, gy - 4, 8, 8, 2); fs(cols[i], 0);
  }
  rr(-12, 10, 24, 16, 3); fs('rgba(255,255,255,0.55)', 0);
  circ(0, 41, 3.2); fs('#454c5c', 0);
  X.restore();
}

function n5_mic(x, y, dir = 1) {
  X.save();
  X.translate(x, y);
  ell(0, 0, 14, 5); fs('#252a36', 2.5);
  X.beginPath();
  X.moveTo(0, -2);
  X.quadraticCurveTo(dir * 6, -24, dir * 16, -34);
  X.lineWidth = 4; X.strokeStyle = '#3c4352'; X.stroke();
  circ(dir * 18, -36, 7); fs('#1f2430', 2.5);
  X.restore();
}

function n5_seesBox(x, y, s = 1) {
  X.save();
  X.translate(x, y);
  X.scale(s, s);
  rr(-44, -22, 88, 26, 3); fs('#f7f4ec', 2.5);
  rr(-44, -22, 88, 9, 2); fs('#1b1c26', 0);
  txt(0, -4, "SEE'S", 13, INK);
  X.restore();
}

function n5_stageTable(x0, x1, ty) {
  rr(x0, ty, x1 - x0, 20, 4); fs('#2d4363', 3);
  rr(x0 + 8, ty + 20, x1 - x0 - 16, 630 - ty, 4); fs('#1f3049', 3);
  line(x0 + 16, ty + 34, x1 - 16, ty + 34, 3, 'rgba(255,216,74,0.45)');
  txt((x0 + x1) / 2, ty + 82, 'BERKSHIRE HATHAWAY', 26, 'rgba(255,255,255,0.22)');
  n5_seesBox((x0 + x1) / 2, ty + 2, 1.05);
  n5_mic(x0 + 175, ty + 2, 1);
  n5_mic(x1 - 175, ty + 2, -1);
  cokeBottle(x0 + 115, ty - 18, 0.56);
  cokeBottle(x1 - 115, ty - 18, 0.56);
}

function n5_chairBack(x, y, alpha = 1) {
  X.save();
  X.globalAlpha = alpha;
  rr(x - 42, y - 165, 84, 118, 12); fs('#3b2c26', 3);
  rr(x - 32, y - 152, 64, 92, 8); fs('#4c3932', 2);
  line(x - 30, y - 47, x - 34, y, 7, '#2a1f1b');
  line(x + 30, y - 47, x + 34, y, 7, '#2a1f1b');
  X.restore();
}

function n5_counterArrow(t, pulse = 1, reverse = false) {
  const p = Math.sin(twos(t) * 6) * 6;
  X.save();
  X.translate(875 + p * (reverse ? -0.7 : 0.7), 165 - p * (reverse ? -0.5 : 0.5));
  X.rotate(reverse ? 2.52 : -0.62);
  glow(45, 0, 75, 'rgba(255,216,74,A)', 0.25 * pulse);
  rr(-10, -11, 78, 22, 6); fs(GOLD, 3);
  poly([[64, -24], [102, 0], [64, 24]]); fs(GOLD, 3);
  X.restore();
}

function n5_quarter(x, y, r, t) {
  X.save();
  X.translate(x, y);
  shadowAt(0, r * 0.92, r * 1.9, 0.32);
  circ(0, 0, r); fs('#cfd6df', 3.5);
  circ(0, 0, r * 0.84); X.lineWidth = 2; X.strokeStyle = '#8b95a3'; X.stroke();
  txt(0, 2, '25¢', Math.round(r * 0.72), '#46505e');
  // Animated glint sweep
  const g = ((twos(t) * 0.9) % 1);
  if (g < 0.45) {
    const gx = lerp(-r * 0.65, r * 0.65, g / 0.45);
    X.save(); X.globalAlpha = Math.sin((g / 0.45) * Math.PI) * 0.85;
    line(gx - r * 0.18, -r * 0.55, gx + r * 0.18, r * 0.55, Math.max(3, r * 0.12), '#ffffff');
    X.restore();
  }
  X.restore();
}

function n5_shareBundle(x, y, s = 1, label = '') {
  X.save();
  X.translate(x, y);
  X.scale(s, s);
  for (let i = 0; i < 4; i++) {
    rr(-52 + i * 3, -18 - i * 8, 104, 30, 4);
    fs(i === 3 ? '#f5f0dc' : '#dce8d5', 2.5);
    if (i === 3) {
      rr(-44 + i * 3, -12 - i * 8, 88, 18, 2);
      X.lineWidth = 1.8; X.strokeStyle = '#2d7a46'; X.stroke();
      txt(i * 3, -2 - i * 8, label || 'BRK.A', 14, '#1f5a33');
    }
  }
  X.restore();
}

function n5_pillars(t, berkProgress, highlightClub = false) {
  const titans = [
    { name: 'APPLE', col: '#2b3342', h: 315 },
    { name: 'MSFT',  col: '#283548', h: 300 },
    { name: 'NVDA',  col: '#27383f', h: 290 },
    { name: 'AMZN',  col: '#323542', h: 265 },
    { name: 'GOOG',  col: '#2c3446', h: 255 },
  ];
  const base = 585, lineY = 275;
  // $1T threshold line
  X.save();
  X.setLineDash([10, 8]);
  line(70, lineY, 960, lineY, 3, highlightClub ? GOLD : 'rgba(255,216,74,0.45)');
  X.restore();
  txt(155, lineY - 18, '$1 TRILLION CLUB', 20, highlightClub ? GOLD : 'rgba(255,216,74,0.75)');

  // 5 tech titans
  titans.forEach((it, idx) => {
    const px = 115 + idx * 124, ph = it.h;
    rr(px - 44, base - ph, 88, ph, 6); fs(it.col, 3);
    rr(px - 44, base - ph, 88, 10, 4); fs('#6f85a6', 0);
    txt(px, base - ph + 34, it.name, 20, '#cfd8e6');
  });

  // 6th slot: Berkshire Hathaway green-and-gold pillar
  const bx = 765, bh = lerp(34, 315, ease(clamp(berkProgress)));
  if (berkProgress > 0.01) {
    if (highlightClub) glow(bx, base - bh * 0.55, 200, 'rgba(255,216,74,A)', 0.25 + 0.08 * Math.sin(t * 5));
    rr(bx - 56, base - bh, 112, bh, 8); fs('#1f6f43', 3.5);
    rr(bx - 56, base - bh, 112, 16, 6); fs(GOLD, 2);
    if (bh > 70) {
      txt(bx, base - bh + 44, 'BERKSHIRE', 22, '#ffffff');
      if (bh > 110) txt(bx, base - bh + 72, '$1T', 34, GOLD);
    }
  } else {
    X.save();
    X.setLineDash([8, 8]);
    rr(bx - 56, base - 315, 112, 315, 8);
    X.lineWidth = 3; X.strokeStyle = 'rgba(255,216,74,0.45)'; X.stroke();
    X.restore();
  }
  line(60, base, 960, base, 4, '#475266');
}

function n5_motes(t, n = 16, col = 'rgba(255,220,145,0.45)') {
  X.save();
  for (let i = 0; i < n; i++) {
    const mx = ((rnd(i * 7 + 3) * 1280 + t * (12 + (i % 5) * 4)) % 1280);
    const my = 120 + rnd(i * 11 + 5) * 440 + Math.sin(t * 1.4 + i) * 14;
    const r = 2 + (i % 3) * 1.3;
    circ(mx, my, r); X.fillStyle = col; X.fill();
  }
  X.restore();
}

function n5_beamMotes(t, cx, spread, yTop, yBot, n = 14) {
  X.save();
  for (let i = 0; i < n; i++) {
    const p = ((t * (0.04 + (i % 4) * 0.012) + rnd(i * 13 + 2)) % 1);
    const my = lerp(yBot, yTop, p);
    const mx = cx + (rnd(i * 19 + 7) - 0.5) * spread * lerp(0.55, 1.0, (my - yTop) / (yBot - yTop)) + Math.sin(t * 1.2 + i * 2.1) * 10;
    const a = Math.sin(p * Math.PI) * 0.55;
    circ(mx, my, 1.8 + (i % 3) * 1.1);
    X.fillStyle = `rgba(255,238,190,${a})`;
    X.fill();
  }
  X.restore();
}

function n5_flashes(t, n = 12) {
  const q = twos(t);
  X.save();
  for (let i = 0; i < n; i++) {
    const phase = ((q * (1.7 + (i % 4) * 0.45) + rnd(i * 23 + 1) * 6) % 3.2);
    if (phase > 0.28) continue;
    const a = Math.sin((phase / 0.28) * Math.PI);
    const fx = 70 + rnd(i * 31 + 4) * 1140;
    const fy = 575 + rnd(i * 17 + 9) * 105;
    const r = 6 + (i % 3) * 3;
    glow(fx, fy, r * 4.2, 'rgba(255,252,235,A)', 0.55 * a);
    X.globalAlpha = 0.9 * a;
    line(fx - r, fy, fx + r, fy, 2, '#ffffff');
    line(fx, fy - r, fx, fy + r, 2, '#ffffff');
    circ(fx, fy, 2.6); X.fillStyle = '#ffffff'; X.fill();
  }
  X.restore();
}

function n5_goldBurst(x, y, u) {
  if (u <= 0 || u >= 1) return;
  const a = (1 - u) * (1 - u);
  X.save();
  X.translate(x, y);
  glow(0, 0, lerp(80, 290, ease(u)), 'rgba(255,216,74,A)', 0.45 * a);
  X.globalAlpha = 0.85 * a;
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + 0.12;
    const r0 = lerp(24, 90, ease(u)), r1 = lerp(55, 195, ease(u));
    line(Math.cos(ang) * r0, Math.sin(ang) * r0, Math.cos(ang) * r1, Math.sin(ang) * r1, 4 * (1 - u * 0.5), GOLD);
  }
  X.restore();
}

function n5_sunsetClouds(t) {
  X.save();
  const clouds = [
    { x0: 140, y: 112, w: 195, h: 28, sp: 7,  col: 'rgba(255,214,158,0.34)' },
    { x0: 520, y: 84,  w: 240, h: 32, sp: 5,  col: 'rgba(255,196,138,0.30)' },
    { x0: 880, y: 126, w: 210, h: 26, sp: 8,  col: 'rgba(255,220,168,0.28)' },
    { x0: 310, y: 162, w: 160, h: 22, sp: 6,  col: 'rgba(248,178,118,0.24)' },
  ];
  for (const cl of clouds) {
    const cx = ((cl.x0 + t * cl.sp) % 1460) - 90;
    ell(cx, cl.y, cl.w * 0.5, cl.h * 0.5); X.fillStyle = cl.col; X.fill();
    ell(cx - cl.w * 0.24, cl.y + 4, cl.w * 0.34, cl.h * 0.42); X.fill();
    ell(cx + cl.w * 0.26, cl.y + 5, cl.w * 0.30, cl.h * 0.38); X.fill();
  }
  X.restore();
}

// =========================================================================
// SHOT 1: a5_card
// =========================================================================
def('a5_card:arena_wide', c => {
  plBg('keynote_stage', 1.06, 640, 330, 0, 0.22);
  // Sweeping warm Omaha arena spotlights
  for (let i = 0; i < 5; i++) {
    const sx = 170 + i * 235;
    const sw = Math.sin(twos(c.t) * 1.1 + i * 1.4) * 75;
    n5_spotlight(sx, 22, sx + sw, 155, 580, 0.14, i % 2 ? '255,225,150' : '255,250,235');
  }
  // Arena screen banner (safe from top-right counter x > 940, y < 125)
  rr(190, 128, 690, 56, 8); fs('rgba(16,22,34,0.88)', 3);
  txt(535, 156, 'OMAHA · "WOODSTOCK FOR CAPITALISTS"', 26, GOLD);

  // Snowball steep-hill visual surge on the big screen on "snowball"
  const uSnow = clamp(c.since('snowball', c.start) / 1.4);
  if (uSnow > 0) {
    X.save(); X.globalAlpha = 0.88 * ease(uSnow);
    const sx = lerp(240, 960, ease(uSnow));
    const sy = lerp(410, 210, ease(uSnow) * ease(uSnow));
    glow(sx, sy, 95, 'rgba(166,227,90,A)', 0.36);
    circ(sx, sy, lerp(14, 42, ease(uSnow))); fs('#f3f7fa', 3);
    X.restore();
  }

  // Warren grounded cleanly on the stage floor, waving warmly
  glow(640, 455, 220, 'rgba(255,216,74,A)', 0.24);
  P('wold', { x: 640, y: 565, s: 1.05, f: 0, pose: 'wave', mouth: 'smile', t: c.t });

  // Animated cheering crowd silhouettes along the bottom edge + twinkling camera flashes
  crowd(710, 14, c.t * 1.25, '#0f131b', 3);
  n5_flashes(c.t, 12);
}, { push: [1.0, 1.08], focus: [640, 380], hand: 1.4 });

// =========================================================================
// SHOT 2: a5_apple
// =========================================================================
def('a5_apple:iphone_look', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(10,16,28,0.34)'; X.fillRect(0, 0, 1280, 720);
  const q = twos(c.t);
  const handX = 665 + Math.sin(q * 2) * 4, handY = 448 + Math.cos(q * 2) * 3;
  // Soft blue screen glow illuminating the air around the iPhone
  glow(handX, handY - 12, 190, 'rgba(110,190,255,A)', 0.32);
  const wOpt = {
    x: 525, y: 630, s: 1.16, f: 1, look: 1, eyes: 'down', mouth: 'flat', t: c.t,
    L: [588, 492],
    R: [handX, handY],
    holdR: (hx, hy) => n5_iphone(hx + 8, hy - 16, 1.06, -0.2, 1),
  };
  P('wold', wOpt);
  const wHead = hp('wold', wOpt);
  brows(wHead, 5, 0.15);
  // Soft blue screen bounce light cast directly onto Warren's face
  glow(wHead.x + 22, wHead.y + 8, 95, 'rgba(130,205,255,A)', 0.26 + 0.04 * Math.sin(q * 4));
  tag(345, 225, 'AGE 85 · 2016', c.tc / 0.4, 24);
}, { push: [1.15, 1.28], focus: [560, 420], hand: 1.2 });

def('a5_apple:tech_no', c => {
  BG.desk(0.16);
  // Warm overhead desk lamp pool
  glow(640, 310, 460, 'rgba(255,220,150,A)', 0.16);
  const uSlide   = ease(clamp(c.since('sixteen', c.start) / 1.0));
  const uNoTech  = clamp((c.since('never', c.start) + 0.3) / 0.4);
  const uRevised = clamp(c.since('apple', c.start) / 0.45);
  const uBuy     = ease(clamp(c.since('apple', c.start) / 0.85));

  const memoX  = lerp(585, 370, uSlide);
  const memoY  = lerp(360, 352, uSlide);
  const phoneX = lerp(1140, 840, uBuy);

  // Dusty 1999 NO TECH STOCKS memo sliding aside cleanly on the painted wooden desk
  X.save();
  shadowAt(memoX + 10, memoY + 138, 300, 0.26);
  paperSheet(memoX, memoY, 320, 265, lerp(-0.04, -0.16, uSlide), 5, '1999 MEMO');
  txt(memoX, memoY - 56, 'NO TECH STOCKS', 28, '#8b241c');
  if (c.since('never', c.start) > -0.25) {
    stamp(memoX - 8, memoY + 8, 'NO TECH', uNoTech, '#b03025');
  }
  if (uRevised > 0) {
    stamp(memoX + 18, memoY + 66, 'REVISED', uRevised, '#2b8a44');
  }
  X.restore();

  // Glowing iPhone + BUY AAPL ticket sliding onto the painted desk on "Apple"
  if (uBuy > 0.02) {
    shadowAt(phoneX, 472, 230, 0.28);
    rr(phoneX - 135, 232, 270, 235, 16); fs('rgba(16,24,38,0.94)', 3.5);
    n5_iphone(phoneX - 50, 350, 1.42, -0.06, 1);
    txt(phoneX + 54, 308, 'AAPL', 38, LIME);
    txt(phoneX + 54, 352, '2016', 24, '#cfd8e6');
    txt(phoneX + 54, 392, 'BUY', 30, GOLD);
  }

  if (uBuy > 0.35) tag(760, 165, 'PLOT TWIST · 2016', (c.since('apple', c.start) - 0.25) / 0.4, 24, '#2b7a44');
}, { push: [1.06, 1.16], focus: [640, 360] });

def('a5_apple:coke_iphone', c => {
  BG.dark();
  // Subtle blueprint grid
  for (let gx = 80; gx < 1280; gx += 80) line(gx, 0, gx, 720, 1, 'rgba(255,255,255,0.04)');
  for (let gy = 80; gy < 720; gy += 80) line(0, gy, 1280, gy, 1, 'rgba(255,255,255,0.04)');

  const uCoke  = ease(clamp((c.tc + 0.2) / 0.7));
  const uPhone = ease(clamp(c.since('iphone', c.start) / 0.7));
  const uLink  = ease(clamp(c.since('wouldnt', c.start) / 0.7));
  const uMoat  = ease(clamp(c.since('moat', c.start) / 0.7));
  const pulse  = 0.5 + 0.5 * Math.sin(twos(c.t) * 5);

  // Left card: Coca-Cola bottle
  X.save(); X.globalAlpha = uCoke;
  rr(120, 150, 340, 295, 16); fs('#181f2c', 3);
  glow(290, 290, 130, 'rgba(217,56,41,A)', 0.22 + 0.08 * pulse);
  cokeBottle(290, 305, 2.35);
  txt(290, 412, 'COCA-COLA', 30, '#ff8e82');
  X.restore();

  // Right card: iPhone
  const rightAlpha = Math.max(0.28, uPhone);
  X.save(); X.globalAlpha = rightAlpha;
  rr(820, 150, 340, 295, 16); fs('#181f2c', 3);
  glow(990, 290, 130, 'rgba(110,190,255,A)', 0.24 + 0.08 * pulse);
  n5_iphone(990, 285, 2.05, 0, rightAlpha);
  txt(990, 412, 'IPHONE', 30, '#8fd3ff');
  X.restore();

  // Animated bridge connectors linking Coke & iPhone into one pulsing badge
  if (uLink > 0 || uPhone > 0.3) {
    const b = Math.max(uLink, uPhone * 0.65);
    line(460, 295, lerp(460, 540, b), 295, 6, GOLD);
    line(820, 295, lerp(820, 740, b), 295, 6, GOLD);
    const sc = easeOutBack(clamp(b * 1.2)) * (1 + 0.03 * Math.sin(twos(c.t) * 6));
    X.save(); X.translate(640, 295); X.scale(sc, sc);
    glow(0, 0, 150, 'rgba(255,216,74,A)', 0.22 + 0.12 * uMoat);
    rr(-128, -56, 256, 112, 16); fs(uMoat > 0.1 ? '#235c35' : '#263042', 4);
    txt(0, -16, 'DAILY HABIT', 30, GOLD);
    txt(0, 22, '+ LOYALTY', 28, '#ffffff');
    X.restore();
  }
  if (uMoat > 0.05) {
    tag(640, 140, 'WIDEST MOAT ON EARTH', c.since('moat', c.start) / 0.35, 28, '#2b7a44');
  }

  // Warren watching & comparing both sides cleanly above subtitles
  const lookDir = c.since('iphone', c.start) > 0 ? (c.since('moat', c.start) > 0 ? 0 : 1) : -1;
  P('wold', { x: 640, y: 604, s: 0.78, f: 0, look: lookDir, pose: uMoat > 0.2 ? 'nod' : 'stand', mouth: 'smile', t: c.t });
}, { push: [1.0, 1.04], focus: [640, 340] });

def('a5_apple:apple_stack', c => {
  BG.boardroom(0.48);
  const uCost = ease(clamp(c.tc / 1.1));
  const uGrow = ease(clamp(c.since('balloons', c.start) / 2.2));
  const uBest = clamp(c.since('greatest', c.start) / 0.4);

  // Animated chart panel (stays clear of top-right counter x > 940, y < 125 and bottom subs y > 615)
  rr(390, 145, 760, 445, 16); fs('rgba(14,19,28,0.92)', 3);
  const base = 540, top = 190, span = base - top;
  const levels = [
    { v: 50,  lbl: '$50B' },
    { v: 100, lbl: '$100B' },
    { v: 150, lbl: '$150B' },
    { v: 175, lbl: '$170B+' },
  ];
  for (const lv of levels) {
    const gy = base - (lv.v / 185) * span;
    line(475, gy, 1110, gy, 2, 'rgba(255,255,255,0.10)');
    txt(435, gy, lv.lbl, 18, '#9aa6b8');
  }

  // Bar 1: $36B Cost
  const h1 = (36 / 185) * span * uCost;
  rr(560, base - h1, 130, h1, 6); fs('#3d6a99', 3);
  if (uCost > 0.4) {
    txt(625, base - h1 - 22, '$36B', 28, '#9bc7f5');
    txt(625, base + 24, 'COST BASIS', 18, '#cfd8e6');
  }

  // Bar 2: $36B -> $170B+ Value
  const valB = lerp(36, 174, uGrow);
  const h2 = (valB / 185) * span * uCost;
  if (uGrow > 0.1) glow(895, base - h2 * 0.5, 190, 'rgba(118,185,0,A)', 0.25 * uGrow);
  rr(820, base - h2, 150, h2, 8); fs('#2d8a4e', 3.5);
  rr(820, base - h2, 150, Math.min(18, h2), 6); fs(GOLD, 0);
  if (uCost > 0.3) {
    const lbl = uGrow > 0.92 ? '$170B+' : ('$' + Math.round(valB) + 'B');
    txt(895, base - h2 - 26, lbl, 34, GOLD);
    txt(895, base + 24, 'APPLE STAKE', 18, LIME);
  }

  // Rising arrow from Bar 1 to Bar 2
  if (uGrow > 0.15) {
    line(710, base - h1 - 10, lerp(710, 795, uGrow), lerp(base - h1 - 10, base - h2 + 25, uGrow), 5, GOLD);
  }

  // Warren watching proudly on the left
  P('wold', { x: 225, y: 602, s: 1.0, f: 1, look: 1, pose: uGrow > 0.5 ? 'gesture' : 'point', mouth: 'smile', t: c.t });
  if (uBest > 0) tag(640, 128, 'GREATEST TRADE IN BERKSHIRE HISTORY', uBest, 24, '#2b7a44');
}, { push: [1.0, 1.04], focus: [660, 360] });

def('a5_apple:counter_750b', c => {
  BG.stage(0.42);
  n5_spotlight(440, 30, 440, 180, 600, 0.14);
  n5_spotlight(880, 26, 980, 150, 380, 0.16, '166,227,90');
  P('wold', { x: 400, y: 604, s: 1.06, f: 1, look: 1, pose: 'point', mouth: 'smile', t: c.t });
  n5_counterArrow(c.t, 1, false);
  const uPop = easeOutBack(clamp(c.tc / 0.5));
  X.save(); X.translate(715, 345); X.scale(uPop, uPop);
  glow(0, 0, 180, 'rgba(118,185,0,A)', 0.25);
  rr(-210, -72, 420, 144, 16); fs('rgba(16,22,32,0.92)', 4);
  txt(0, -24, 'BERKSHIRE · 2023', 22, '#9aa6b8');
  txt(0, 24, '$750 BILLION', 52, LIME);
  X.restore();
}, { push: [1.02, 1.08], focus: [660, 320] });

// =========================================================================
// SHOT 3: a5_charlie_farewell
// =========================================================================
def('a5_charlie_farewell:stage_two', c => {
  BG.stage(0.32);
  n5_spotlight(475, 28, 475, 165, 590, 0.18);
  n5_spotlight(805, 28, 805, 165, 590, 0.18);
  n5_beamMotes(c.t, 475, 160, 110, 480, 10);
  n5_beamMotes(c.t + 3.7, 805, 160, 110, 480, 10);
  n5_chairBack(475, 585, 1);
  n5_chairBack(805, 585, 1);
  seated([
    ['wold',    { x: 475, y: 585, s: 0.98, f: 1, look: 1, mouth: 'smile', t: c.t }],
    ['charlie', { x: 805, y: 585, s: 0.98, f: -1, look: -1, mouth: 'smile', t: c.t }],
  ], () => n5_stageTable(300, 980, 448));
}, { push: [1.0, 1.05], focus: [640, 390] });

def('a5_charlie_farewell:chair_empty', c => {
  BG.stage(0.42);
  const uFade  = ease(clamp(c.since('passes', c.start) / 2.4));
  const uDates = clamp(c.since('ninety', c.start) / 0.8);
  const uHalf  = ease(clamp(c.since('half', c.start) / 1.2));
  const uQuote = clamp(c.since('contractor', c.start) / 0.6);

  // Left spotlight stays gently warm over Warren; right spotlight softly dims all the way to 0
  n5_spotlight(475, 28, 475, 170, 590, 0.18);
  n5_spotlight(805, 28, 805, 165, 590, lerp(0.18, 0, uFade));
  n5_beamMotes(c.t, 475, 185, 90, 500, 18);

  n5_chairBack(475, 585, 1);
  n5_chairBack(805, 585, 1);

  const wOpt = {
    x: 475, y: 585, s: 0.98, f: 1,
    look: uHalf > 0.1 ? 1 : (uFade > 0.2 ? 0 : 1),
    eyes: uFade > 0.25 && uHalf < 0.3 ? 'down' : 'dot',
    mouth: uFade > 0.15 ? 'flat' : 'smile',
    t: c.t,
    R: [lerp(545, 590, uFade), 446],
  };

  // Draw Warren + fading Charlie behind table, then table, then arms over table
  P('wold', { ...wOpt, rise: 0 });
  if (uFade < 0.99) {
    X.save(); X.globalAlpha = 1 - uFade;
    P('charlie', { x: 805, y: 585, s: 0.98, f: -1, look: -1, mouth: 'smile', rise: 0, t: c.t });
    X.restore();
  }
  n5_stageTable(300, 980, 448);
  P('wold', { ...wOpt, rise: 0, only: 'arms' });
  if (uFade < 0.99) {
    X.save(); X.globalAlpha = 1 - uFade;
    P('charlie', { x: 805, y: 585, s: 0.98, f: -1, look: -1, mouth: 'smile', rise: 0, only: 'arms', t: c.t });
    X.restore();
  }

  // Quiet grief brows on Warren once Charlie fades
  if (uFade > 0.2) {
    brows(hp('wold', { ...wOpt, rise: 0 }), 5 * uFade, -0.35 * uFade);
  }

  // Dignified memorial plaque above Charlie's empty chair (clear of top-right counter)
  if (uDates > 0) {
    X.save(); X.globalAlpha = ease(uDates);
    rr(665, 170, 280, 92, 10); fs('rgba(16,20,28,0.88)', 2.5);
    txt(805, 198, 'CHARLIE MUNGER', 24, '#e9e4d4');
    txt(805, 234, '1924 – 2023', 28, GOLD);
    X.restore();
  }

  // Clean opening half of Warren's tribute line
  if (uQuote > 0) {
    X.save(); X.globalAlpha = ease(uQuote);
    rr(145, 176, 465, 76, 10); fs('rgba(16,20,28,0.86)', 2);
    txt(377, 214, '"I was the general contractor."', 24, '#f5f1e6', 'center', 'Hand');
    X.restore();
  }
}, { push: [1.05, 1.16], focus: [610, 395] });

def('a5_charlie_farewell:quote_charlie', c => {
  BG.stage(0.76);
  // Single soft warm light on the empty chair & See's box on lower-right
  n5_spotlight(995, 22, 995, 130, 610, 0.09);
  X.save(); X.globalAlpha = 0.42;
  n5_chairBack(995, 595, 1);
  n5_seesBox(995, 512, 1.1);
  X.restore();

  const uArch = ease(clamp(c.tc / 0.55));
  X.save(); X.globalAlpha = uArch;
  rr(110, 165, 790, 360, 16); fs('rgba(14,18,26,0.92)', 3);
  txt(505, 225, '"I was the general contractor."', 28, '#cfd6e2', 'center', 'Hand');
  glow(505, 300, 240, 'rgba(255,216,74,A)', 0.14);
  txt(505, 295, '"Charlie was the architect of Berkshire Hathaway."', 32, GOLD, 'center', 'Hand');
  line(280, 355, 730, 355, 2, 'rgba(255,216,74,0.35)');
  txt(505, 405, '"Berkshire could not have been built to its present status', 22, '#e4e0d4', 'center', 'Hand');
  txt(505, 438, 'without Charlie\'s inspiration, wisdom and participation."', 22, '#e4e0d4', 'center', 'Hand');
  txt(505, 488, '— WARREN BUFFETT · ANNUAL LETTER', 19, '#9aa6b8');
  X.restore();
}, { push: [1.0, 1.03], focus: [580, 340] });

// =========================================================================
// SHOT 4: a5_trillion
// =========================================================================
def('a5_trillion:trillion_club', c => {
  BG.wall_street(0.68);
  n5_pillars(c.t, clamp(c.tc / 2.5) * 0.25, false);
  tag(460, 155, 'THE $1 TRILLION CLUB', c.tc / 0.35, 30);
}, { push: [1.0, 1.07], focus: [560, 360], whipIn: 1 });

def('a5_trillion:date_stamp', c => {
  BG.wall_street(0.54);
  const uAug  = ease(clamp(c.since('august', c.start) / 0.8));
  const uBday = clamp(c.since('ninety', c.start) / 0.4);
  const uHist = ease(clamp(c.since('history', c.start) / 1.0));
  const uCross = ease(clamp(c.since('crosses', c.start) / 0.6));

  // Warren standing calmly on left watching the milestone
  P('wold', { x: 250, y: 604, s: 1.02, f: 1, look: 1, pose: uHist > 0.2 ? 'nod' : 'stand', mouth: 'smile', t: c.t });

  // Flipping calendar card in center
  const cx = 640, cy = 350;
  if (uHist > 0.1) glow(cx, cy, 240, 'rgba(255,216,74,A)', 0.22 * uHist);
  rr(cx - 170, cy - 165, 340, 325, 16); fs('#fbf7ee', 5);
  rr(cx - 170, cy - 165, 340, 82, 16); fs('#1f6f43', 5);
  txt(cx, cy - 122, uAug > 0.35 ? 'AUGUST' : 'NOV', 38, '#ffffff');
  txt(cx, cy + 8,  uAug > 0.45 ? '28' : '28', 112, INK);
  txt(cx, cy + 112, uAug > 0.45 ? '2024' : '2023', 44, '#2d4363');
  // Animated flipping page corner during flip
  if (uAug > 0.05 && uAug < 0.92) {
    const fl = Math.sin(uAug * Math.PI);
    X.save(); X.translate(cx, cy - 83); X.scale(1, Math.max(0.08, 1 - fl * 1.4));
    rr(-164, 0, 328, 220, 8); fs('#efe7d3', 3);
    X.restore();
  }

  // Rising Berkshire gold-green pillar preview on the right
  const ph = lerp(45, 290, uHist * 0.65 + uCross * 0.35);
  rr(975, 585 - ph, 130, ph, 8); fs('#1f6f43', 3.5);
  rr(975, 585 - ph, 130, 14, 5); fs(GOLD, 0);
  if (ph > 95) txt(1040, 585 - ph + 46, 'BRK', 32, GOLD);

  if (uBday > 0) tag(640, 140, '2 DAYS BEFORE AGE 94', uBday, 26);
}, { push: [1.0, 1.06], focus: [620, 350] });

def('a5_trillion:counter_1t', c => {
  BG.exchange_floor(0.66);
  const uTril  = ease(clamp(c.since('trillion', c.start) / 1.1));
  const uFirst = clamp(c.since('first', c.start) / 0.4);
  const uStup  = clamp(c.since('stupid', c.start) / 0.4);

  // Brief golden flash + radial golden burst right on "trillion"
  const flash = c.since('trillion', c.start);
  if (flash > 0 && flash < 0.7) {
    X.save(); X.globalAlpha = 0.28 * (1 - flash / 0.7);
    X.fillStyle = GOLD; X.fillRect(0, 0, 1280, 720); X.restore();
  }

  // 5 tech titans + Berkshire emerald-and-gold pillar rising smoothly past the $1T line
  n5_pillars(c.t, lerp(0.25, 1.0, uTril), uTril > 0.7);
  if (flash > 0 && flash < 1.1) n5_goldBurst(765, 275, flash / 1.1);
  if (uTril > 0.4) n5_counterArrow(c.t, 1, false);
  if (uFirst > 0) tag(465, 152, 'FIRST NON-TECH COMPANY IN HISTORY', uFirst, 24, '#2b7a44');

  // Five real-world business badges popping on their spoken words
  const biz = [
    ['insurance', 'INSURANCE'],
    ['railroads', 'RAILROADS'],
    ['energy',    'ENERGY'],
    ['candy',     'CANDY'],
    ['coca',      'COCA-COLA'],
  ];
  biz.forEach(([w, lbl], idx) => {
    const u = clamp(c.since(w, c.start) / 0.35);
    if (u <= 0) return;
    const sc = easeOutBack(u);
    const bx = 945, by = 225 + idx * 54;
    X.save(); X.translate(bx, by); X.scale(sc, sc);
    rr(-86, -20, 172, 40, 8); fs('#1c2a3a', 2.5);
    txt(0, 2, lbl, 22, GOLD);
    X.restore();
  });

  // Warren standing proudly beside his pillar
  P('wold', { x: 1125, y: 602, s: 0.90, f: -1, look: -1, pose: uStup > 0 ? 'gesture' : (uTril > 0.6 ? 'nod' : 'stand'), mouth: 'smile', t: c.t });
  if (uStup > 0) stamp(520, 395, '60 YRS · NO STUPID MISTAKES', uStup, '#2b8a44');
}, { push: [1.0, 1.06], focus: [620, 355], whipIn: 1 });

// =========================================================================
// SHOT 5: a5_handover
// =========================================================================
def('a5_handover:ovation_wide', c => {
  plBg('keynote_stage', 1.06, 640, 330, 0, 0.20);
  const uStep = clamp(c.since('stepping', c.start) / 0.5);
  const uJan  = clamp(c.since('january', c.start) / 0.4);
  const u94   = clamp(c.since('ninety', c.start) / 0.4);

  for (let i = 0; i < 5; i++) {
    const sx = 160 + i * 240, sw = Math.sin(twos(c.t) * 0.9 + i * 1.5) * 60;
    n5_spotlight(sx, 24, sx + sw, 155, 580, 0.15, '255,228,160');
  }
  // Warren grounded cleanly on the painted stage floor behind a sleek podium
  glow(640, 445, 230, 'rgba(255,216,74,A)', 0.24);
  P('wold', { x: 640, y: 565, s: 1.05, f: 0, pose: uStep > 0 ? 'wave' : 'gesture', mouth: 'smile', t: c.t });
  rr(592, 462, 96, 104, 6); fs('#263852', 3);
  rr(584, 456, 112, 12, 4); fs('#344b6d', 2.5);
  txt(640, 504, 'BRK', 24, GOLD);

  // Standing ovation crowd rising and cheering along the bottom edge + camera flashes
  const rise = ease(uStep) * 14;
  crowd(710 - rise, 14, c.t * 1.45, '#0f131c', 5);
  n5_flashes(c.t, 14);

  if (u94 > 0) tag(290, 155, 'AGE 94 · STEPPING DOWN', u94, 24);
  if (uJan > 0) tag(640, 155, 'JAN 1, 2026', uJan, 28, '#2b7a44');
}, { push: [1.0, 1.09], focus: [640, 380], hand: 1.5 });

def('a5_handover:abel_shake', c => {
  BG.stage(0.28);
  n5_spotlight(500, 30, 500, 180, 600, 0.16);
  n5_spotlight(780, 30, 780, 180, 600, 0.16);

  const uGreg  = clamp(c.since('greg', c.start) / 0.4);
  const uReins = clamp(c.since('reins', c.start) / 0.4);
  const shakeY = 456 + Math.sin(twos(c.t) * 9) * 8;

  if (uReins > 0) glow(640, shakeY, 95, 'rgba(255,216,74,A)', 0.28 * ease(uReins));
  P('wold', { x: 500, y: 598, s: 1.06, f: 1, look: 1, mouth: 'smile', R: [634, shakeY], t: c.t });
  P('abel', { x: 780, y: 598, s: 1.06, f: -1, look: -1, mouth: 'smile', L: [646, shakeY], t: c.t });
  // Clasped handshake highlight
  ell(640, shakeY, 16, 11); fs(SKIN, 2.5);

  crowd(695, 18, c.t * 1.2, '#131722', 9);
  if (uGreg > 0) tag(760, 195, 'GREG ABEL · CEO · JAN 1, 2026', uGreg, 24, '#2b7a44');
}, { push: [1.02, 1.08], focus: [640, 380] });

def('a5_handover:howard_board', c => {
  BG.boardroom(0.18);
  const uStep = ease(clamp(c.tc / 2.0));
  const uHow  = ease(clamp(c.since('howard', c.start) / 0.9));
  const uBrd  = clamp(c.since('board', c.start) / 0.4);

  // Seat Howard cleanly in the REAL painted executive chair behind the real conference table
  const hOpt = {
    x: 635, y: lerp(562, 548, uHow), s: 0.98, f: 0, look: -1,
    rise: 0, mouth: 'smile', t: c.t,
    L: [575, 422], R: [695, 422],
  };
  P('howard', hOpt);
  // Mask Howard's lower body cleanly behind the REAL painted mahogany conference table
  X.save();
  X.beginPath(); X.rect(0, 404, 1280, 316); X.clip();
  BG.boardroom(0.18);
  X.restore();
  // Draw Howard's arms resting cleanly on top of the real conference table
  P('howard', { ...hOpt, only: 'arms' });

  // Warren standing proudly beside him on the polished boardroom floor
  const wx = lerp(395, 310, uStep);
  P('wold', { x: wx, y: 608, s: 1.02, f: 1, look: 1, walk: uStep < 0.95, pose: uStep >= 0.95 ? 'gesture' : 'stand', mouth: 'smile', t: c.t });

  tag(310, 185, 'CHAIRMAN EMERITUS', c.tc / 0.45, 22);
  if (uBrd > 0) tag(635, 185, 'HOWARD BUFFETT · BOARD CHAIR', uBrd, 22, '#2b7a44');
}, { push: [1.0, 1.06], focus: [560, 380] });

def('a5_handover:counter_122t', c => {
  BG.stage(0.45);
  const uTril = ease(clamp(c.tc / 1.1));
  const uPers = ease(clamp(c.since('personal', c.start) / 1.0));
  const uGive = ease(clamp(c.since('given', c.start) / 0.8));

  P('wold', { x: 270, y: 602, s: 1.02, f: 1, look: 1, pose: uPers > 0.3 ? 'gesture' : 'stand', mouth: 'smile', t: c.t });
  n5_counterArrow(c.t, 1, false);

  const base = 565;
  // Column 1: Berkshire $1.22T
  const h1 = 345 * uTril;
  glow(580, base - h1 * 0.5, 170, 'rgba(118,185,0,A)', 0.22 * uTril);
  rr(495, base - h1, 170, h1, 10); fs('#1f6f43', 3.5);
  rr(495, base - h1, 170, 18, 6); fs(GOLD, 0);
  if (uTril > 0.4) {
    txt(580, base - h1 - 28, '$1.22 TRILLION', 32, GOLD);
    txt(580, base + 24, 'BERKSHIRE', 20, LIME);
  }

  // Column 2: Warren's personal $145B + ghosted $60B+ already given
  if (uPers > 0.02) {
    const h2 = 175 * uPers;
    rr(785, base - h2, 160, h2, 10); fs('#365a85', 3.5);
    txt(865, base - h2 - 24, '~$145B', 30, '#a8d1ff');
    txt(865, base + 24, 'PERSONAL', 20, '#cfd8e6');
    if (uGive > 0.05) {
      const hg = 88 * uGive;
      X.save(); X.setLineDash([7, 6]);
      rr(785, base - h2 - hg - 8, 160, hg, 8);
      X.lineWidth = 3; X.strokeStyle = GOLD; X.stroke();
      X.restore();
      txt(865, base - h2 - hg / 2 - 6, '+$60B+ GIVEN', 20, GOLD);
    }
  }
  line(440, base, 1005, base, 4, '#5a6478');
}, { push: [1.0, 1.04], focus: [640, 355] });

def('a5_handover:charity_stack', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(10,16,26,0.44)'; X.fillRect(0, 0, 1280, 720);
  const uFlow   = ease(clamp(c.tc / 1.5));
  const uPledge = clamp(c.since('pledged', c.start) / 0.45);

  P('wold', { x: 245, y: 604, s: 1.0, f: 1, look: 1, pose: 'gesture', mouth: 'smile', t: c.t });

  // Source column: Warren's shares
  rr(410, 360, 170, 200, 12); fs('rgba(24,34,48,0.9)', 3);
  txt(495, 535, "WARREN'S SHARES", 18, '#9aa6b8');
  n5_shareBundle(495, 455, 1.0, 'BRK.A');

  // Target column: Charity
  glow(940, 415, 165, 'rgba(255,216,74,A)', 0.25 * uFlow);
  rr(835, 315, 210, 245, 14); fs('rgba(28,58,42,0.92)', 3.5);
  txt(940, 532, 'CHARITY', 26, GOLD);

  // Animated floating share bundles arcing cleanly from Warren's column to Charity
  for (let i = 0; i < 4; i++) {
    const p = ease(clamp((uFlow * 1.4) - i * 0.14));
    const sx = lerp(495, 940, p);
    const sy = lerp(420 - i * 16, 465 - i * 32, p) - Math.sin(p * Math.PI) * 115;
    n5_shareBundle(sx, sy, 0.95, '$15B');
  }

  tag(685, 185, '$60B+ GIVEN TO CHARITY', c.tc / 0.4, 28, '#2b7a44');
  if (uPledge > 0) tag(940, 258, '99% PLEDGED', uPledge, 24);
}, { push: [1.0, 1.05], focus: [640, 360] });

// =========================================================================
// SHOT 6: end_1
// =========================================================================
def('end_1:porch_wide', c => {
  BG.omaha_house(true);
  // Warm golden-hour glow from left
  glow(180, 170, 420, 'rgba(255,190,95,A)', 0.26);
  n5_motes(c.t, 16);

  const uWalk  = ease(clamp(c.tc / 3.8));
  const uHouse = clamp(c.since('thirty', c.start) / 0.5);
  const uWatch = clamp(c.since('watch', c.start) / 0.5);

  const wx = lerp(505, 585, uWalk);
  P('wold', {
    x: wx, y: 602, s: 0.92, f: 1,
    walk: uWalk < 0.98,
    look: uWatch > 0.1 ? 1 : 0,
    pose: 'stand',
    mouth: 'smile',
    t: c.t,
  });

  if (uHouse > 0) tag(340, 155, 'OMAHA · BOUGHT 1958 · $31,500', uHouse, 24);
  if (uWatch > 0) n5_counterArrow(c.t, ease(uWatch), true);
}, { push: [1.0, 1.05], focus: [610, 370] });

def('end_1:counter_rewind', c => {
  plBg('omaha_house', 1.12, 640, 360, 4, 'rgba(22,16,12,0.52)');
  glow(640, 340, 320, 'rgba(255,205,115,A)', 0.22);

  // Smooth logarithmic rewind from $1,220,000,000,000 down to $0.25
  const uRev = ease(clamp(c.u / 0.85));
  const val  = Math.exp(lerp(Math.log(1220000000000), Math.log(0.25), uRev));
  const txtVal = val < 10 ? ('$' + val.toFixed(2)) : ('$' + Math.round(val).toLocaleString('en-US'));

  rr(240, 195, 800, 145, 18); fs('rgba(14,18,26,0.92)', 4);
  txt(640, 232, 'REWINDING 90 YEARS OF COMPOUNDING', 22, '#c8b89a');
  txt(640, 290, txtVal, 56, uRev > 0.92 ? GOLD : '#ffffff');

  // Glinting silver quarter rising softly below on "silver" / "quarter"
  const uQ = easeOutBack(clamp(c.tc / 0.55));
  X.save(); X.translate(640, 465); X.scale(uQ, uQ);
  n5_quarter(0, 0, 56, c.t);
  X.restore();
}, { push: [1.04, 1.0], focus: [640, 360] });

def('end_1:coke_porch', c => {
  // Warm sunset close-up of the Omaha porch with soft shallow depth of field
  plBg('omaha_house', 1.55, 640, 465, 3, 'rgba(235,120,40,0.22)');
  glow(220, 220, 400, 'rgba(255,215,135,A)', 0.28);
  n5_motes(c.t, 18, 'rgba(255,235,175,0.48)');

  // Clean wooden porch railing across the lower third (y=480)
  rr(-20, 480, 1320, 74, 4); fs('#8c5a38', 4);
  rr(-20, 480, 1320, 16, 3); fs('#a66e47', 2);
  line(-20, 518, 1300, 518, 2, 'rgba(55,30,15,0.26)');
  line(-20, 536, 1300, 536, 1.5, 'rgba(55,30,15,0.18)');
  for (let px = 85; px < 1260; px += 220) {
    rr(px, 554, 34, 180, 2); fs('#6b4228', 3);
  }

  // Hero glass Coca-Cola bottle resting crisply on the porch railing (x=540)
  shadowAt(540, 483, 84, 0.36);
  cokeBottle(540, 399, 2.4);
  line(525, 340, 525, 442, 4, 'rgba(255,235,190,0.48)');

  // Glinting silver 25¢ quarter resting beside the bottle (x=730)
  n5_quarter(730, 450, 34, c.t);

  // Gentle narrative touches timed to spoken words (never cluttering the calm mood)
  const uAge = clamp(c.since('eleven', c.start) / 0.5);
  if (uAge > 0) tag(275, 225, 'STARTED AT AGE 11 · 1942', uAge, 22);

  const uNap = ease(clamp(c.since('napkin', c.start) / 0.8));
  if (uNap > 0) {
    const nx = lerp(1120, 965, uNap), ny = lerp(350, 452, uNap);
    X.save(); X.translate(nx, ny); X.rotate(lerp(0.24, -0.05, uNap));
    rr(-72, -46, 144, 92, 4); fs('#faf5e8', 2.5);
    X.beginPath(); X.moveTo(-48, 24); X.quadraticCurveTo(4, 20, 48, -24);
    X.lineWidth = 4; X.strokeStyle = '#2d7a46'; X.stroke();
    txt(0, 34, 'SIMPLE MOAT', 13, '#5a6370');
    X.restore();
  }
}, { push: [1.0, 1.07], focus: [635, 420] });

def('end_1:street_sunset', c => {
  BG.omaha_house(true);
  // Gentle drifting sunset clouds across the warm sky
  n5_sunsetClouds(c.t);
  // Sunset deepening gently into warm amber golden-hour glow
  const deep = ease(c.u);
  X.fillStyle = `rgba(195,88,32,${lerp(0.14, 0.30, deep)})`;
  X.fillRect(0, 0, 1280, 720);
  glow(640, 300, 440, 'rgba(255,200,115,A)', 0.22 * (1 - deep * 0.35));
  n5_motes(c.t, 18, 'rgba(255,228,160,0.44)');

  // Older Warren waving goodbye peacefully on the quiet Omaha sidewalk
  P('wold', { x: 640, y: 615, s: 0.78, f: 0, look: 0, pose: 'wave', mouth: 'smile', t: c.t });
  vignette(lerp(0.26, 0.50, deep));
}, { push: [1.12, 1.0], focus: [640, 380] });

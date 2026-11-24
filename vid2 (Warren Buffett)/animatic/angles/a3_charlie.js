// a3: ACT III — Charlie and the Pivot (shots a3_card, a3_charlie, a3_sees, a3_washpost, a3_billionaire, a3_coke_bet)
// All local helpers prefixed c3_ so globals never collide.

function c3_plateSlice(drawBg, x, y, w, h) {
  X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); drawBg(); X.restore();
}

function c3_pad(x, y, w, h, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot);
  rr(-w / 2, -h / 2, w, h, 6); fs('#f7e48b', 3);
  rr(-w / 2, -h / 2, w, 24, 5); fs('#b83b2d', 3);
  for (let yy = -h / 2 + 44; yy < h / 2 - 12; yy += 22) line(-w / 2 + 14, yy, w / 2 - 14, yy, 1.5, 'rgba(90,130,180,0.45)');
  line(-w / 2 + 34, -h / 2 + 24, -w / 2 + 34, h / 2 - 6, 1.8, 'rgba(200,70,60,0.45)');
  X.restore();
}

function c3_chocoBox(x, y, s = 1, price = '') {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-54, -34, 108, 68, 6); fs('#f8f6f0', 3.5);
  for (let i = -42; i <= 42; i += 14) { rr(i - 3, -32, 6, 64, 1); X.fillStyle = '#1b1c26'; X.fill(); }
  rr(-36, -18, 72, 36, 4); fs('#f8f6f0', 2.5);
  txt(0, -3, "SEE'S", 18, INK);
  txt(0, 11, 'CANDIES', 11, '#555');
  if (price) {
    rr(24, -46, 54, 28, 6); fs(GOLD, 2.5);
    txt(51, -32, price, 18, INK);
  }
  X.restore();
}

function c3_armchair(x, y, s = 1, col = '#7a3b2e') {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-78, -148, 156, 108, 22); fs(col, 3.5);
  rr(-92, -76, 32, 76, 12); fs(col, 3.5);
  rr(60, -76, 32, 76, 12); fs(col, 3.5);
  rr(-66, -54, 132, 48, 10); fs(col, 3.5);
  rr(-72, -10, 14, 16, 3); fs('#3a241a', 2.5);
  rr(58, -10, 14, 16, 3); fs('#3a241a', 2.5);
  X.restore();
}

function c3_pen(x, y, rot = -0.6) {
  X.save(); X.translate(x, y); X.rotate(rot);
  rr(-5, -72, 10, 56, 4); fs('#1f2a3a', 2.5);
  rr(-5, -24, 10, 8, 1); fs(GOLD, 2);
  poly([[-5, -16], [5, -16], [0, 4]]); fs('#d8dde6', 2);
  X.restore();
}

function c3_check(x, y, w, h, amt, sigU = 0) {
  X.save(); X.translate(x, y);
  rr(-w / 2, -h / 2, w, h, 5); fs('#eef4e8', 3);
  rr(-w / 2 + 8, -h / 2 + 8, w - 16, 18, 2); fs('#c6d9bf', 0);
  txt(-w / 2 + 16, -h / 2 + 18, 'BERKSHIRE HATHAWAY', 13, '#2b4731', 'left');
  txt(w / 2 - 14, -h / 2 + 18, amt, 18, '#1b4d2a', 'right');
  line(-w / 2 + 14, 6, w / 2 - 14, 6, 2, '#9ab094');
  line(0, h / 2 - 16, w / 2 - 14, h / 2 - 16, 2, '#9ab094');
  if (sigU > 0) {
    const p = clamp(sigU);
    X.beginPath();
    X.moveTo(6, h / 2 - 20);
    for (let i = 1; i <= Math.floor(p * 12); i++) {
      X.lineTo(6 + i * 7, h / 2 - 20 + Math.sin(i * 1.9) * 5);
    }
    X.lineWidth = 2.8; X.strokeStyle = '#1d3557'; X.stroke();
  }
  X.restore();
}

function c3_padlock(x, y, s, lockedU) {
  const drop = (1 - easeOutBack(clamp(lockedU))) * 34;
  X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath();
  X.arc(0, -44 - drop, 38, Math.PI, 0);
  X.lineTo(38, -8 - drop);
  X.moveTo(-38, -44 - drop);
  X.lineTo(-38, -8 - drop);
  X.lineWidth = 18; X.strokeStyle = '#7e8794'; X.lineCap = 'round'; X.stroke();
  X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  rr(-60, -18, 120, 104, 14); fs('#c99a3e', 5);
  rr(-48, -6, 96, 80, 8); fs('#deb252', 2.5);
  circ(0, 22, 13); fs(INK, 0);
  poly([[-7, 26], [7, 26], [11, 56], [-11, 56]]); fs(INK, 0);
  X.restore();
}

function c3_worldMap(x, y, w, h) {
  X.save(); X.translate(x, y);
  rr(0, 0, w, h, 14); fs('#10233a', 4);
  for (let i = 1; i < 6; i++) line(0, (h * i) / 6, w, (h * i) / 6, 1.5, 'rgba(130,190,255,0.1)');
  for (let i = 1; i < 8; i++) line((w * i) / 8, 0, (w * i) / 8, h, 1.5, 'rgba(130,190,255,0.1)');
  const shapes = [
    [[0.07, 0.18], [0.28, 0.15], [0.32, 0.34], [0.22, 0.49], [0.15, 0.45], [0.10, 0.32]], // N. America
    [[0.23, 0.52], [0.33, 0.56], [0.35, 0.72], [0.28, 0.90], [0.23, 0.76], [0.20, 0.60]], // S. America
    [[0.44, 0.16], [0.58, 0.15], [0.60, 0.33], [0.49, 0.37], [0.43, 0.29]],               // Europe
    [[0.45, 0.40], [0.58, 0.41], [0.62, 0.58], [0.55, 0.80], [0.47, 0.68], [0.43, 0.52]], // Africa
    [[0.60, 0.16], [0.88, 0.20], [0.92, 0.44], [0.78, 0.56], [0.64, 0.47], [0.60, 0.32]], // Asia
    [[0.77, 0.66], [0.90, 0.65], [0.92, 0.82], [0.80, 0.85], [0.75, 0.75]],               // Australia
  ];
  for (const pts of shapes) {
    poly(pts.map(([px, py]) => [px * w, py * h]));
    fs('#25495e', 2.5);
  }
  X.restore();
}

function c3_tickerTape(t, y, speed, red, items) {
  X.save();
  rr(-20, y - 20, 1320, 40, 0); fs(red ? '#2a0d12' : '#121c2a', 2.5);
  const seg = 230, off = -((t * speed) % seg);
  for (let i = -1; i < 8; i++) {
    const tx = i * seg + off, s = items[((i % items.length) + items.length) % items.length];
    txt(tx, y + 1, s, 22, red ? '#ff6b6b' : LIME);
  }
  X.restore();
}

function c3_millLoom(x, y, s, active, t) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-76, -86, 152, 86, 6); fs('#3e4652', 3);
  rr(-64, -74, 128, 38, 3); fs('#252a33', 2.5);
  for (let i = -54; i <= 54; i += 12) line(i, -72, i, -38, 2, '#9ea6b2');
  const sx = active > 0.05 ? Math.sin(twos(t) * 18 * active) * 44 : -34;
  rr(sx - 12, -62, 24, 12, 4); fs('#c9944c', 2);
  rr(-72, -16, 144, 16, 3); fs('#2b303a', 2.5);
  X.restore();
}

// =========================================================================
// SHOT 1: a3_card (517.19..525.24)
// =========================================================================
def('a3_card:sees_ext', c => {
  BG.sees_shop();
  glow(260, 130, 320, 'rgba(255,220,140,A)', 0.16);
  const cx1 = lerp(80, 1180, (c.tc * 0.14) % 1);
  P('neighbor', { x: cx1, y: 552, s: 0.82, f: 1, walk: true, t: c.t, mouth: 'smile',
    R: [cx1 + 32, 474], holdR: (hx, hy) => c3_chocoBox(hx + 6, hy - 4, 0.4) });
  const wx = lerp(160, 450, ease(clamp(c.tc / 3.2)));
  const turn = c.since('partner') > 0 ? 1 : 0;
  P('wmid', { x: wx, y: 615, s: 0.98, f: 1, walk: c.tc < 3.2, look: turn ? 1 : 0.4,
    t: c.t, mouth: turn ? 'smile' : 'flat', pose: turn ? 'gesture' : 'stand' });
  if (c.since('partner') > 0) {
    const chX = lerp(1260, 860, ease(clamp(c.since('partner') / 1.8)));
    P('charlie', { x: chX, y: 615, s: 1.0, f: -1, walk: c.since('partner') < 1.8, t: c.t, mouth: 'flat', pose: 'point' });
  }
}, { push: [1.0, 1.08], focus: [640, 410] });

// =========================================================================
// SHOT 2: a3_charlie (525.24..551.74)
// =========================================================================
def('a3_charlie:charlie_intro', c => {
  BG.boardroom();
  const leanC = 0.26 * ease(clamp(c.tc / 0.45));
  const tapY = 412 + Math.abs(Math.sin(twos(c.t) * 10)) * 7;
  const wOpt = { x: 420, y: 558, s: 1.04, f: 1, t: c.t, mouth: 'flat', eyes: 'dot', R: [545, 420] };
  const chOpt = { x: 860, y: 558, s: 1.06, f: -1, lean: leanC, t: c.t, mouth: 'flat', eyes: 'dot', R: [655, tapY] };
  seated([['wmid', wOpt], ['charlie', chOpt]], () => {
    c3_plateSlice(() => BG.boardroom(), 0, 392, 1280, 328);
    c3_pad(640, 412, 130, 76, -0.06);
    cokeBottle(505, 392, 0.72);
  });
  brows(hp('charlie', { ...chOpt, rise: 0 }), -3, 0.45);
  tag(300, 135, 'CHARLIE MUNGER', c.since('Charlie') / 0.3, 30);
}, { push: [1.04, 1.15], focus: [660, 360], whipIn: 1 });

def('a3_charlie:omaha_map', c => {
  BG.desk(0.25);
  rr(110, 95, 1060, 495, 14); fs('#f2e6c9', 4);
  poly([[170, 210], [820, 210], [920, 390], [870, 495], [310, 495], [170, 380]]); fs('#dfcfa5', 3);
  line(200, 340, 890, 340, 3, 'rgba(130,100,60,0.35)');
  line(760, 140, 760, 535, 3, 'rgba(130,100,60,0.35)');
  txt(370, 285, 'NEBRASKA', 42, 'rgba(100,80,50,0.45)');
  txt(760, 415, 'OMAHA', 30, INK);
  // Pin 1: Warren
  const p1 = easeOutBack(clamp(c.tc / 0.45));
  if (p1 > 0) {
    const py = lerp(160, 340, p1);
    line(715, py, 715, py - 44, 5, INK); circ(715, py - 54, 18); fs('#2d6a4f', 3);
    tag(555, 250, 'WARREN (AGE 6)', c.tc / 0.35, 22, GREEN);
  }
  // Pin 2: Charlie
  const uC = clamp(c.since('Omaha') / 0.45);
  if (uC > 0) {
    const py = lerp(140, 348, easeOutBack(uC));
    line(805, py, 805, py - 44, 5, INK); circ(805, py - 54, 18); fs('#c0392b', 3);
    tag(935, 250, 'CHARLIE (TEEN)', uC, 22, RED);
  }
  // Grandfather's grocery store inset
  const uG = clamp(c.since('grocery') / 0.45);
  if (uG > 0) {
    X.save(); X.globalAlpha = ease(uG);
    rr(155, 365, 470, 195, 10); fs('#fdf7ea', 3.5);
    rr(155, 365, 470, 36, 8); fs('#8b3e2f', 3);
    txt(390, 384, "BUFFETT & SON GROCERY · YEARS APART", 18, '#fff');
    P('wteen', { x: 270, y: 548, s: 0.56, f: 1, t: c.t, pose: 'scrub', mouth: 'smile', noShadow: true });
    P('charlie', { x: 510, y: 548, s: 0.52, f: -1, t: c.t, pose: 'push', mouth: 'flat', noShadow: true });
    box(360, 495, 60, 48, '#b88758', 'STOCK', '#fff', 14);
    X.restore();
  }
}, { push: [1.0, 1.05], focus: [620, 350] });

def('a3_charlie:pad_cross', c => {
  BG.desk(0.2);
  c3_pad(640, 348, 760, 465, -0.02);
  txt(640, 232, 'CHEAP JUNK', 64, '#3a3f4a');
  txt(640, 290, '(BROKEN CIGAR-BUTT COMPANIES)', 24, '#6b707a');
  // Pen crosses out on "dead"
  const uX = clamp(c.since('dead') / 0.65);
  if (uX > 0) {
    const xEnd = lerp(395, 885, ease(uX));
    line(395, 232, xEnd, 232, 12, RED);
    if (uX > 0.4) {
      const u2 = clamp((uX - 0.4) / 0.6);
      line(420, 200, lerp(420, 860, u2), lerp(200, 266, u2), 10, RED);
      line(860, 200, lerp(860, 420, u2), lerp(200, 266, u2), 10, RED);
    }
  }
  // Write GREAT BUSINESSES right after crossing out
  const uW = clamp((c.since('dead') - 0.85) / 1.1);
  const full = 'GREAT BUSINESSES';
  const shown = full.slice(0, Math.floor(full.length * ease(uW)));
  if (uW > 0) {
    txt(640, 420, shown, 68, '#1e6b3a');
    if (uW > 0.85) {
      const ul = clamp((uW - 0.85) / 0.15);
      line(370, 462, lerp(370, 910, ul), 462, 6, GREEN);
      line(390, 474, lerp(390, 890, ul), 474, 4, GREEN);
    }
  }
  // Animated fountain pen tracking the active stroke
  let px = 880, py = 250;
  if (uX > 0 && uX < 1) { px = lerp(395, 885, ease(uX)); py = 232 + Math.sin(uX * 14) * 6; }
  else if (uW > 0) { px = lerp(370, 905, ease(uW)); py = 420 + Math.sin(uW * 26) * 8; }
  else { px = 860 + Math.sin(twos(c.t) * 4) * 8; py = 255 + Math.cos(twos(c.t) * 3) * 5; }
  c3_pen(px, py, 0.55);
  // Cigar butt rolls off on "discount"
  const uC = clamp(c.since('discount') / 0.9);
  if (uC > 0) {
    X.save(); X.translate(lerp(940, 1240, ease(uC)), lerp(490, 560, ease(uC))); X.rotate(uC * 5);
    rr(-36, -10, 72, 20, 6); fs('#7a5130', 2.5); rr(22, -10, 14, 20, 3); fs('#a6a8ad', 2);
    X.restore();
  }
}, { push: [1.0, 1.06], focus: [640, 345] });

def('a3_charlie:two_chairs', c => {
  BG.omaha_office();
  X.fillStyle = 'rgba(18,14,10,0.42)'; X.fillRect(0, 0, 1280, 720);
  // Warm floor lamp between the two armchairs
  line(640, 595, 640, 215, 7, '#6b4f35');
  ell(640, 596, 42, 10); fs('#4a3522', 3);
  poly([[585, 225], [695, 225], [670, 165], [610, 165]]); fs('#f7d98c', 3);
  glow(640, 240, 340, 'rgba(255,205,110,A)', 0.38 + 0.05 * Math.sin(c.t * 3));
  // Armchairs behind characters
  c3_armchair(420, 595, 1.05, '#7a3e2e');
  c3_armchair(860, 595, 1.05, '#415566');
  P('wmid', { x: 420, y: 590, s: 1.0, f: 1, rise: 0, t: c.t, pose: 'nod', mouth: 'smile',
    R: [490, 495], holdR: (hx, hy) => paperSheet(hx + 8, hy - 8, 42, 54, 0.15, 3) });
  P('charlie', { x: 860, y: 590, s: 1.02, f: -1, rise: 0, t: c.t, pose: 'gesture', mouth: 'smile' });
  // Small round side table with chocolate box on "box"
  rr(590, 488, 100, 14, 4); fs('#8c5e38', 3);
  line(640, 502, 640, 592, 6, '#5c3c22');
  const uB = easeOutBack(clamp(c.since('box') / 0.45));
  if (uB > 0) {
    c3_chocoBox(640, lerp(410, 464, uB), 0.72 * uB);
    glow(640, 464, 90, 'rgba(255,216,74,A)', 0.35 * uB);
  }
  tag(280, 130, '50-YEAR PARTNERSHIP', c.since('partnership') / 0.35, 26);
}, { push: [1.0, 1.06], focus: [640, 410] });

// =========================================================================
// SHOT 3: a3_sees (551.74..605.22)
// =========================================================================
def('a3_sees:sees_counter', c => {
  BG.sees_shop();
  // Animated happy customers walking past the real painted glass display counter
  for (let i = 0; i < 3; i++) {
    const p = ((c.tc * 0.14 + i * 0.34) % 1);
    const x = lerp(110, 1180, p);
    const cast = ['neighbor', 'suit2', 'suit'][i];
    P(cast, { x, y: 552, s: 0.80, f: 1, walk: true, t: c.t + i, mouth: 'smile',
      R: [x + 30, 474], holdR: (hx, hy) => c3_chocoBox(hx + 6, hy - 4, 0.38) });
  }
  // Warren & Charlie standing cleanly on the checkered floor in front of the real painted counter
  P('wmid', { x: 470, y: 615, s: 0.98, f: 1, t: c.t, mouth: 'smile', pose: 'hold',
    R: [525, 488], holdR: (hx, hy) => c3_chocoBox(hx + 10, hy - 6, 0.56) });
  P('charlie', { x: 810, y: 615, s: 1.0, f: -1, t: c.t, mouth: 'smile', pose: 'gesture' });
  const uS = clamp(c.since('sale') / 0.35);
  if (uS > 0) {
    X.save(); X.translate(640, 210); X.rotate(Math.sin(c.t * 4) * 0.08);
    X.scale(easeOutBack(uS), easeOutBack(uS));
    rr(-120, -40, 240, 80, 10); fs('#c0392b', 4);
    txt(0, 2, 'FOR SALE', 42, '#fff');
    X.restore();
  }
  tag(250, 118, "SEE'S CANDIES · 1972", c.since('seventy') / 0.35, 28);
}, { push: [1.0, 1.1], focus: [640, 430] });

def('a3_sees:price_tag', c => {
  BG.sees_shop();
  X.fillStyle = 'rgba(0,0,0,0.22)'; X.fillRect(0, 0, 1280, 720);
  const uWalk = ease(clamp(c.since('walks') / 1.4));
  const recoil = ease(clamp(c.tc / 0.55));
  const wx = lerp(475, 415, recoil) - uWalk * 110;
  const wOpt = {
    x: wx, y: 615, s: 1.06, f: uWalk > 0.15 ? -1 : 1, walk: uWalk > 0.15 && uWalk < 0.95,
    lean: -0.16 * recoil * (1 - uWalk), t: c.t,
    eyes: 'wide', mouth: 'o',
    R: [wx + (uWalk > 0.15 ? -50 : 42), 442]
  };
  P('wmid', wOpt);
  const hW = hp('wmid', wOpt);
  brows(hW, 8, 0.22);
  sweat(hW.x - 42, hW.y - 16, 1.08, c.t * 1.5);
  // Swinging $25,000,000 wooden price tag cleanly beside Warren (clear of his face)
  const swing = Math.sin(c.tc * 3.8) * Math.exp(-c.tc * 0.25) * 0.32 + Math.sin(c.tc * 1.6) * 0.04;
  X.save(); X.translate(805, 0); X.rotate(swing);
  line(0, 0, 0, 225, 5, '#d9c498');
  rr(-175, 225, 350, 150, 16); fs('#c9975b', 5);
  circ(0, 245, 11); fs('#3a2a1a', 2.5);
  txt(0, 284, 'ASKING PRICE', 24, '#4a2e14');
  otxt(0, 334, '$25,000,000', 54, '#fff', 'center', 8);
  X.restore();
  if (c.since('three') > 0) stamp(805, 458, '3x NET ASSETS', c.since('three') / 0.35, RED);
}, { push: [1.2, 1.35], focus: [580, 365], hand: 1.5 });

def('a3_sees:charlie_nudge', c => {
  BG.sees_shop();
  // Animated happy background customers walking past the real painted counter
  for (let i = 0; i < 2; i++) {
    const p = ((c.tc * 0.13 + i * 0.5) % 1);
    const x = lerp(120, 1180, p);
    P(i === 0 ? 'neighbor' : 'suit2', { x, y: 550, s: 0.78, f: 1, walk: true, t: c.t + i * 1.4, mouth: 'smile',
      R: [x + 28, 474], holdR: (hx, hy) => c3_chocoBox(hx + 6, hy - 4, 0.36) });
  }
  const uPay = clamp(c.since('paying') / 0.8);
  const uRewire = clamp(c.since('rewires') / 0.6);
  const nudge = Math.sin(twos(c.t) * 8) * 8 * (1 - uPay);
  const wOpt = {
    x: 465, y: 615, s: 1.02, f: 1, t: c.t,
    mouth: uRewire > 0 ? 'smile' : 'flat',
    R: [lerp(530, 585, ease(uPay)) + (uPay > 0.2 ? Math.sin(twos(c.t) * 14) * 6 : 0), 475],
    holdR: (hx, hy) => uPay > 0.05 ? c3_check(hx + 24, hy - 14, 155, 72, '$25,000,000', uPay) : c3_chocoBox(hx + 10, hy - 6, 0.52)
  };
  const chOpt = {
    x: 815, y: 615, s: 1.04, f: -1, lean: 0.22 * (1 - uRewire * 0.4), t: c.t,
    mouth: uPay > 0.5 ? 'smile' : 'flat',
    R: [680 - nudge, 468]
  };
  if (uRewire > 0) {
    const hW = hp('wmid', wOpt);
    glow(hW.x, hW.y - 22, 165, 'rgba(255,216,74,A)', 0.48 * ease(uRewire));
  }
  P('wmid', wOpt);
  P('charlie', chOpt);
  if (uPay > 0.7) tag(300, 125, 'DEAL SIGNED', (uPay - 0.7) / 0.3, 28, GREEN);
}, { push: [1.05, 1.16], focus: [640, 415] });

def('a3_sees:price_up', c => {
  BG.sees_shop();
  X.fillStyle = 'rgba(14,18,26,0.36)'; X.fillRect(0, 0, 1280, 720);
  // Hero chocolate box with animated price ticking $2 -> $3 -> $4
  const step = c.tc < 1.7 ? 0 : c.tc < 3.4 ? 1 : 2;
  const priceStr = ['$2', '$3', '$4'][step];
  const pop = 1 + 0.12 * Math.sin(clamp(((c.tc % 1.7) / 0.35)) * Math.PI);
  rr(125, 195, 360, 340, 16); fs('rgba(20,24,34,0.88)', 3.5);
  c3_chocoBox(305, 340, 1.95);
  X.save(); X.translate(305, 468); X.scale(pop, pop);
  rr(-120, -34, 240, 68, 12); fs(GOLD, 3.5);
  txt(0, 2, `BOX PRICE: ${priceStr}`, 34, INK);
  X.restore();
  // Upward green price arrow
  if (step > 0) {
    poly([[450, 260], [420, 305], [438, 305], [438, 355], [462, 355], [462, 305], [480, 305]]);
    fs(LIME, 3);
  }
  // Long line of happy customers who never leave
  const lineCast = ['neighbor', 'suit', 'suit2', 'doris'];
  for (let i = 0; i < lineCast.length; i++) {
    const cx = 610 + i * 145 + Math.sin(twos(c.t) * 4 + i) * 4;
    P(lineCast[i], { x: cx, y: 598, s: 0.96, f: -1, t: c.t + i * 0.7, mouth: 'smile',
      pose: i === 0 ? 'hold' : 'stand',
      holdR: i === 0 ? (hx, hy) => cash(hx, hy, 2) : null });
  }
  tag(760, 155, 'RAISE PRICES EVERY YEAR', c.tc / 0.35, 26);
  if (c.since('nobody') > 0) tag(760, 225, 'NOBODY LEAVES', c.since('nobody') / 0.35, 28, GREEN);
}, { push: [1.0, 1.05], focus: [640, 370] });

def('a3_sees:moat_diagram', c => {
  X.fillStyle = '#121d2d'; X.fillRect(0, 0, 1280, 720);
  // Shimmering wide blue water moat with animated concentric water ripples
  ell(640, 445, 520, 134); fs('#165a8a', 4);
  ell(640, 445, 465, 110); fs('#217ab8', 0);
  ell(640, 445, 395, 86); fs('#2c92d6', 0);
  for (let r = 0; r < 3; r++) {
    const rp = ((c.t * 0.42 + r / 3) % 1);
    X.save(); X.globalAlpha = (1 - rp) * 0.45;
    ell(640, 445, lerp(230, 505, rp), lerp(58, 128, rp));
    X.lineWidth = 2.5; X.strokeStyle = '#b8e8ff'; X.stroke(); X.restore();
  }
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + c.t * (0.55 + (i % 2) * 0.25);
    const rad = i % 2 ? 415 : 335, yrad = i % 2 ? 96 : 74;
    const wx = 640 + Math.cos(a) * rad, wy = 445 + Math.sin(a) * yrad;
    line(wx - 20, wy, wx + 20, wy, 3, 'rgba(205,242,255,0.7)');
  }
  // Island + shining castle
  ell(640, 425, 220, 58); fs('#5d8c4a', 3.5);
  glow(640, 290, 240, 'rgba(255,220,120,A)', 0.25 + 0.06 * Math.sin(c.t * 4));
  rr(525, 250, 230, 165, 6); fs('#e6dfd0', 4);
  for (const tx of [500, 730]) { rr(tx, 195, 50, 220, 4); fs('#d9d0be', 4); poly([[tx - 6, 195], [tx + 25, 145], [tx + 56, 195]]); fs('#c0392b', 3.5); }
  for (let k = 0; k < 5; k++) { rr(545 + k * 42, 230, 22, 24, 2); fs('#e6dfd0', 3); }
  rr(608, 345, 64, 70, 28); fs('#5e3b24', 3.5);
  txt(640, 295, "SEE'S", 34, INK);
  txt(640, 326, 'CANDIES', 20, '#555');
  // Rival red boats bouncing off the moat with splash ripples
  const boats = [[-1, 445, 1.0, 0.0], [1, 445, 1.0, 0.45], [-1, 378, 0.72, 0.25], [1, 378, 0.72, 0.72]];
  for (const [side, baseY, sc, phase] of boats) {
    const ph = (c.t * 0.95 + phase) % 1;
    const bounce = Math.sin(ph * Math.PI);
    const bx = 640 + side * (565 - bounce * 105), by = baseY + Math.sin(c.t * 5.5 + phase * 6) * 5;
    if (bounce > 0.78) {
      X.save(); X.globalAlpha = (bounce - 0.78) * 3.5;
      ell(bx - side * 34 * sc, by + 16 * sc, 28 * sc, 9 * sc);
      X.lineWidth = 2.5; X.strokeStyle = '#d4f4ff'; X.stroke(); X.restore();
    }
    X.save(); X.translate(bx, by); X.scale(sc, sc); X.rotate(side * (1 - bounce) * 0.12);
    poly([[-52, 0], [52, 0], [36, 24], [-36, 24]]); fs('#8c2d23', 3);
    line(0, 0, 0, -48, 4, '#fff');
    poly([[0, -46], [side * -34, -28], [0, -14]]); fs('#e74c3c', 2.5);
    txt(0, 12, 'RIVAL', 15, '#fff');
    X.restore();
  }
  tag(245, 115, 'ECONOMIC MOAT', c.since('moat') / 0.35, 28, GREEN);
  txt(640, 560, 'BRAND & PRICING POWER', 28, '#d9f2ff');
}, { push: [1.0, 1.08], focus: [640, 370] });

def('a3_sees:sees_cash', c => {
  X.fillStyle = '#111824'; X.fillRect(0, 0, 1280, 720);
  // Left: little See's Candy Shop
  rr(80, 250, 235, 200, 10); fs('#f7f4ec', 4);
  rr(70, 220, 255, 40, 6); fs('#1b1c26', 3.5);
  txt(198, 241, "SEE'S CANDIES", 22, '#fff');
  rr(115, 290, 165, 76, 4); fs('#ffd98a', 3);
  c3_chocoBox(198, 330, 0.72);
  tag(198, 488, '$25M IN', c.tc / 0.35, 28);
  // Right: Berkshire Hathaway Vault
  rr(920, 195, 280, 260, 14); fs('#334052', 4.5);
  circ(1060, 325, 68); fs('#5c6c82', 4);
  circ(1060, 325, 38); fs('#8394ab', 3);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + c.t * 0.6; line(1060, 325, 1060 + Math.cos(a) * 32, 325 + Math.sin(a) * 32, 4, INK); }
  txt(1060, 224, 'BERKSHIRE VAULT', 22, GOLD);
  tag(1060, 488, '$2B+ CASH OUT', c.since('two') / 0.35, 28, GREEN);
  // Curved flowing river of green cash
  X.beginPath();
  X.moveTo(315, 355); X.bezierCurveTo(500, 255, 720, 435, 920, 335);
  X.lineWidth = 46; X.strokeStyle = 'rgba(118,185,0,0.28)'; X.stroke();
  for (let i = 0; i < 14; i++) {
    const u = (c.t * 0.48 + i / 14) % 1;
    const bx = lerp(325, 910, u);
    const by = 355 - Math.sin(u * Math.PI * 2) * 58 + (i % 2 ? -10 : 10);
    X.save(); X.translate(bx, by); X.rotate(Math.sin(u * 8) * 0.2);
    rr(-22, -11, 44, 22, 3); fs('#6fb353', 2.5);
    txt(0, 1, '$', 16, '#fff');
    X.restore();
  }
  // Rule change banner on "wonderful"
  const uW = clamp(c.since('wonderful') / 0.45);
  if (uW > 0) {
    X.save(); X.globalAlpha = ease(uW);
    rr(190, 530, 900, 62, 12); fs('rgba(20,42,30,0.92)', 3);
    txt(640, 562, 'WONDERFUL COMPANY AT A FAIR PRICE', 30, LIME);
    X.restore();
  }
}, { push: [1.0, 1.05], focus: [640, 350] });

// =========================================================================
// SHOT 4: a3_washpost (605.22..647.23)
// =========================================================================
def('a3_washpost:crash_73', c => {
  BG.wall_street(0.25);
  X.fillStyle = 'rgba(160,20,20,0.14)'; X.fillRect(0, 0, 1280, 720);
  // Scrolling red ticker bar cleanly across top
  c3_tickerTape(c.t, 148, 220, true, ['DOW -45%', 'OIL SHOCK', 'SELL ALL', 'INFLATION', 'WATERGATE']);
  // Compact newspaper headline cards high at upper-left & upper-right (completely clear of traders below)
  const uO = clamp(c.since('Oil') / 0.4);
  if (uO > 0) {
    X.save(); X.translate(275, 248); X.rotate(lerp(-0.9, -0.06, easeOutBack(uO))); X.scale(easeOutBack(uO), easeOutBack(uO));
    rr(-130, -56, 260, 112, 6); fs('#f4eee0', 3.5);
    rr(-118, -46, 236, 36, 3); fs(RED, 2); txt(0, -28, 'OIL CRISIS', 26, '#fff');
    for (let k = 0; k < 2; k++) line(-105, 8 + k * 20, 105, 8 + k * 20, 3.5, '#8d949e');
    X.restore();
  }
  const uW = clamp(c.since('Watergate') / 0.4);
  if (uW > 0) {
    X.save(); X.translate(970, 248); X.rotate(lerp(0.9, 0.06, easeOutBack(uW))); X.scale(easeOutBack(uW), easeOutBack(uW));
    rr(-130, -56, 260, 112, 6); fs('#f4eee0', 3.5);
    rr(-118, -46, 236, 36, 3); fs('#1b1c26', 2); txt(0, -28, 'WATERGATE', 26, GOLD);
    for (let k = 0; k < 2; k++) line(-105, 8 + k * 20, 105, 8 + k * 20, 3.5, '#8d949e');
    X.restore();
  }
  // Raining red ticker slips
  for (let i = 0; i < 16; i++) {
    const sx = (rnd(i * 7 + 3) * 1280 + c.t * 45) % 1280;
    const sy = (rnd(i * 11 + 5) * 720 + c.t * (160 + (i % 4) * 40)) % 720;
    X.save(); X.translate(sx, sy); X.rotate(c.t * 2 + i);
    rr(-14, -5, 28, 10, 2); fs('#ff6b6b', 1.5); X.restore();
  }
  // Panicked Wall Street traders walking/running cleanly below (y=610, heads completely clear of headlines)
  const rx1 = lerp(1180, -80, (c.tc * 0.22) % 1);
  const rx2 = lerp(-60, 1260, ((c.tc * 0.19 + 0.4) % 1));
  const rx3 = lerp(980, -100, ((c.tc * 0.16 + 0.65) % 1));
  P('suit', { x: rx1, y: 610, s: 0.92, f: -1, walk: true, t: c.t, eyes: 'wide', mouth: 'o', pose: 'cheer' });
  P('suit2', { x: rx2, y: 610, s: 0.90, f: 1, walk: true, t: c.t + 1, eyes: 'wide', mouth: 'o', L: [rx2 - 38, 456], R: [rx2 + 38, 456] });
  P('suit', { x: rx3, y: 610, s: 0.88, f: -1, walk: true, t: c.t + 2.2, eyes: 'wide', mouth: 'o' });
  tag(220, 96, '1973 MARKET CRASH', c.since('seventy') / 0.35, 26, RED);
}, { push: [1.0, 1.08], focus: [640, 380], hand: 2.5, whipIn: 1 });

def('a3_washpost:berk_dip', c => {
  BG.exchange_floor(0.45);
  // Left: Berkshire -50% red chart
  drawChart(80, 155, 580, 320, [[0, 0.88], [0.22, 0.78], [0.45, 0.62], [0.7, 0.44], [1, 0.36]], RED, clamp(c.tc / 1.8));
  txt(370, 195, 'BERKSHIRE STOCK: -50%', 28, '#ff7b7b');
  // Fleeing panicked traders on left
  const fx = lerp(520, -90, ease(clamp(c.tc / 3.2)));
  if (fx > -70) {
    const sOpt = { x: fx, y: 604, s: 0.9, f: -1, walk: true, t: c.t, eyes: 'wide', mouth: 'o' };
    P('suit', sOpt);
    const hs = hp('suit', sOpt); sweat(hs.x + 28, hs.y - 12, 0.9, c.t * 1.8);
  }
  // Right: Calm Warren delighted like a kid in a candy store
  const uW = clamp(c.since('Warren') / 0.5);
  const wx = lerp(1120, 920, ease(uW));
  if (uW > 0) glow(wx, 430, 220, 'rgba(255,216,74,A)', 0.25 * uW);
  P('wmid', { x: wx, y: 604, s: 1.05, f: -1, walk: uW > 0 && uW < 1, t: c.t,
    mouth: 'smile', eyes: 'dot', pose: 'hold',
    holdR: (hx, hy) => paperSheet(hx - 10, hy - 6, 44, 56, -0.1, 3, 'BUY') });
  if (c.since('candy') > 0) tag(920, 215, 'KID IN A CANDY STORE', c.since('candy') / 0.35, 26, GREEN);
}, { push: [1.0, 1.05], focus: [640, 360] });

def('a3_washpost:post_ext', c => {
  BG.newsroom(0.15);
  // Animated printing press rollers spinning in foreground
  rr(140, 410, 1000, 190, 10); fs('#2d3644', 4);
  for (let i = 0; i < 4; i++) {
    const rx = 260 + i * 250;
    circ(rx, 495, 58); fs('#6c7a8d', 3.5);
    const a = twos(c.t) * 8 + i;
    line(rx - Math.cos(a) * 46, 495 - Math.sin(a) * 46, rx + Math.cos(a) * 46, 495 + Math.sin(a) * 46, 4, INK);
  }
  // Newspapers racing across conveyor belt
  for (let i = 0; i < 5; i++) {
    const nx = ((c.t * 320 + i * 270) % 1360) - 60;
    X.save(); X.translate(nx, 392); X.rotate(-0.04);
    rr(-64, -36, 128, 72, 4); fs('#f7f2e6', 2.5);
    txt(0, -14, 'WASHINGTON', 15, INK); txt(0, 6, 'POST', 20, INK);
    X.restore();
  }
  P('suit2', { x: 220, y: 410, s: 0.72, f: 1, t: c.t, pose: 'hold', mouth: 'flat', noShadow: true });
  tag(330, 130, 'THE WASHINGTON POST · PUBLIC', c.tc / 0.35, 26);
  if (c.since('crash') > 0) stamp(760, 240, 'PRICE: $80M', c.since('crash') / 0.35, RED);
}, { push: [1.0, 1.07], focus: [640, 380] });

def('a3_washpost:post_scale', c => {
  X.fillStyle = '#111824'; X.fillRect(0, 0, 1280, 720);
  const uVal = clamp(c.since('four') / 0.65);
  const tilt = lerp(-0.1, 0.24, easeOutBack(uVal));
  // Pedestal
  poly([[560, 565], [720, 565], [685, 520], [595, 520]]); fs('#9c7a3c', 4);
  rr(626, 235, 28, 290, 6); fs('#c99d4a', 4);
  // Tipping balance beam
  X.save(); X.translate(640, 250); X.rotate(tilt);
  rr(-340, -12, 680, 24, 8); fs('#e0b55c', 4);
  circ(0, 0, 18); fs('#9c7a3c', 3.5);
  // Left pan: $80M Market Price
  const lx = -310, ly = 145;
  line(lx, 12, lx - 65, ly, 3, '#c9c2b2'); line(lx, 12, lx + 65, ly, 3, '#c9c2b2');
  X.save(); X.translate(lx, ly); X.rotate(-tilt);
  poly([[-95, 0], [95, 0], [72, 24], [-72, 24]]); fs('#b88e42', 3.5);
  rr(-70, -64, 140, 64, 8); fs(RED, 3.5);
  txt(0, -40, 'MARKET PRICE', 16, '#fff');
  txt(0, -16, '$80M', 30, '#fff');
  X.restore();
  // Right pan: $400M+ Real Value
  const rx = 310, ry = 145;
  line(rx, 12, rx - 80, ry, 3, '#c9c2b2'); line(rx, 12, rx + 80, ry, 3, '#c9c2b2');
  X.save(); X.translate(rx, ry); X.rotate(-tilt);
  poly([[-115, 0], [115, 0], [88, 26], [-88, 26]]); fs('#b88e42', 3.5);
  if (uVal > 0) {
    X.scale(easeOutBack(uVal), easeOutBack(uVal));
    rr(-105, -112, 210, 112, 10); fs('#217844', 4);
    txt(0, -82, 'REAL VALUE', 20, '#d8ffe4');
    txt(0, -42, '$400M+', 46, GOLD);
    txt(0, -12, 'PAPERS + TV STATIONS', 15, '#fff');
  }
  X.restore();
  X.restore();
  tag(290, 125, '5x MARGIN OF SAFETY', c.since('four') / 0.35, 28, GREEN);
}, { push: [1.0, 1.04], focus: [640, 360] });

def('a3_washpost:post_check', c => {
  BG.newsroom(0.12);
  const meet = ease(clamp(c.tc / 0.9));
  const wx = lerp(390, 505, meet), kx = lerp(890, 775, meet);
  const shakeY = 472 + Math.sin(twos(c.t) * 10) * 6 * meet;
  const noBlink = c.since('blink') > 0;
  P('wmid', { x: wx, y: 604, s: 1.04, f: 1, walk: meet < 1, t: noBlink ? 0 : c.t,
    eyes: 'dot', mouth: 'smile', R: [640, shakeY],
    holdR: (hx, hy) => c3_check(hx + 4, hy - 14, 110, 52, '$10.6M', 1) });
  P('katharine', { x: kx, y: 604, s: 1.02, f: -1, walk: meet < 1, t: c.t,
    eyes: 'dot', mouth: 'smile', L: [640, shakeY] });
  tag(270, 125, '$10.6 MILLION STAKE', c.since('ten') / 0.35, 28, GREEN);
  // Falling stock mini-insert while Warren doesn't blink
  const uFall = clamp(c.since('falling') / 0.5);
  if (uFall > 0) {
    drawChart(80, 175, 260, 145, [[0, 0.85], [0.4, 0.55], [0.75, 0.38], [1, 0.25]], RED, uFall);
    txt(210, 200, '2 YEARS FALLING', 18, '#ff8080');
  }
  if (noBlink) tag(640, 215, "DOESN'T BLINK", c.since('blink') / 0.3, 28, GOLD);
}, { push: [1.0, 1.06], focus: [640, 390] });

def('a3_washpost:post_grow', c => {
  X.fillStyle = '#0f1622'; X.fillRect(0, 0, 1280, 720);
  line(190, 545, 1080, 545, 4, '#5a6475');
  // Small $10.6M starting bar
  rr(310, 512, 140, 33, 4); fs('#4c7a57', 3);
  txt(380, 488, '$10.6M', 28, '#a6c9ad');
  txt(380, 574, '1973 BET', 22, '#8b95a5');
  // Massive rocketing $1B+ bar
  const grow = easeOutBack(clamp(c.tc / 1.05));
  const bh = 375 * grow;
  glow(760, 545 - bh / 2, 260, 'rgba(118,185,0,A)', 0.35 * grow);
  rr(660, 545 - bh, 200, bh, 8); fs(GREEN, 4);
  if (grow > 0.5) {
    otxt(760, 545 - bh - 38, '$1,000,000,000+', 54, GOLD, 'center', 9);
  }
  txt(760, 574, 'DECADES LATER', 22, LIME);
}, { push: [1.0, 1.08], focus: [680, 350] });

// =========================================================================
// SHOT 5: a3_billionaire (647.23..679.47)
// =========================================================================
def('a3_billionaire:looms_off', c => {
  BG.berkshire_mill(true);
  const stopU = clamp(c.u * 1.15);
  // Progressive room dimming as each factory lamp clicks off one by one
  const litCount = [0, 1, 2, 3].filter(i => stopU < (i + 0.55) / 4).length;
  const dimAmt = lerp(0.42, 0.04, litCount / 4);
  X.fillStyle = `rgba(6,8,14,${dimAmt})`; X.fillRect(0, 0, 1280, 720);
  // 4 factory pendant lights switching off one by one
  for (let i = 0; i < 4; i++) {
    const lx = 220 + i * 280, on = stopU < (i + 0.55) / 4;
    line(lx, 0, lx, 110, 4, '#333');
    poly([[lx - 26, 130], [lx + 26, 130], [lx + 12, 108], [lx - 12, 108]]); fs(on ? '#f0d98c' : '#2a2e38', 3);
    if (on) {
      X.save(); X.globalAlpha = 0.16; X.fillStyle = '#ffebb3';
      poly([[lx - 24, 130], [lx + 24, 130], [lx + 140, 580], [lx - 140, 580]]); X.fill(); X.restore();
    }
  }
  // 3 looms slowing down to a halt
  for (let i = 0; i < 3; i++) {
    const active = clamp(1 - (stopU * 3 - i * 0.65));
    c3_millLoom(300 + i * 320, 585, 1.05, active, c.t);
  }
  P('wmid', { x: 145, y: 604, s: 0.96, f: 1, t: c.t, mouth: 'flat', eyes: 'down' });
}, { push: [1.0, 1.08], focus: [640, 380] });

def('a3_billionaire:mill_lock', c => {
  BG.berkshire_mill(true);
  const uLock = clamp(c.since('forever') / 0.32);
  const uFort = clamp(c.since('fortress') / 0.8);
  if (uFort > 0) glow(640, 320, 420, 'rgba(255,210,110,A)', 0.25 * uFort);
  // Heavy wrought iron gates closing together
  const closeU = ease(clamp(c.tc / 1.9));
  const gap = lerp(190, 0, closeU);
  for (const side of [-1, 1]) {
    const gx = 640 + side * (gap + 190);
    rr(gx - 190, 150, 380, 430, 4); fs('rgba(28,32,40,0.72)', 4);
    for (let b = -150; b <= 150; b += 42) line(gx + b, 150, gx + b, 580, 7, '#1b1e26');
  }
  // Warren stepping back quietly
  const wx = lerp(330, 235, ease(clamp(c.tc / 3.5)));
  P('wmid', { x: wx, y: 604, s: 0.95, f: 1, walk: c.tc < 3.5, t: c.t, mouth: 'flat' });
  // Heavy golden padlock slamming shut on "forever"
  c3_padlock(640, 375, 1.28, uLock);
  if (uLock > 0.15 && uLock < 0.75) glow(640, 345, 150, 'rgba(255,230,150,A)', 0.75 * (1 - uLock));
  if (uLock > 0.2) stamp(640, 215, 'CLOSED · 1985', (uLock - 0.2) / 0.35, RED);
  tag(285, 145, 'TEXTILE MILLS SHUT DOWN', c.tc / 0.35, 25);
}, {
  push: [1.2, 1.32], focus: [640, 365], whipIn: 1,
  cam: c => {
    const u = c.since('forever');
    return (u > 0 && u < 0.35) ? { x: Math.sin(u * 65) * 9 * (1 - u / 0.35), y: Math.cos(u * 55) * 6 * (1 - u / 0.35) } : {};
  }
});

def('a3_billionaire:counter_28b', c => {
  const bg = () => plBg('omaha_bedroom_office', 1.35, 920, 310);
  bg();
  const wOpt = { x: 870, y: 545, s: 1.04, f: -1, look: 1, t: c.t, mouth: 'smile',
    R: [765, 435], holdR: (hx, hy) => paperSheet(hx - 6, hy - 12, 46, 58, -0.1, 3, '1985') };
  seated([['wmid', wOpt]], () => {
    c3_plateSlice(bg, 545, 421, 735, 299);
    cokeBottle(665, 404, 0.76);
  });
  // Arrow pointing up-right toward the live top-right counter
  const pulse = 0.5 + 0.5 * Math.sin(c.t * 7);
  X.save(); X.translate(810, 225); X.rotate(-0.52);
  rr(-10, -14, 135, 28, 6); fs(GOLD, 3.5);
  poly([[122, -34], [172, 0], [122, 34]]); fs(GOLD, 3.5);
  X.restore();
  glow(1060, 82, 160, 'rgba(166,227,90,A)', 0.24 * pulse);
  tag(340, 175, 'BERKSHIRE HATHAWAY · $2.8 BILLION', c.tc / 0.35, 25, GREEN);
}, { push: [1.0, 1.08], focus: [720, 360] });

def('a3_billionaire:cake_55', c => {
  const bg = () => plBg('omaha_bedroom_office', 1.35, 920, 310);
  bg();
  const sip = Math.sin(clamp((twos(c.t) % 2.4) / 1.2) * Math.PI);
  const wOpt = {
    x: 870, y: 545, s: 1.06, f: 0, t: c.t, mouth: sip > 0.65 ? 'o' : 'smile',
    L: [790, 444],
    R: [lerp(948, 898, sip), lerp(440, 325, sip)],
    holdR: (hx, hy) => cokeBottle(hx, hy - 14, 0.85)
  };
  seated([['wmid', wOpt]], () => {
    c3_plateSlice(bg, 545, 421, 735, 299);
    // Small birthday cupcake with a flickering "55" candle placed cleanly in the open middle of the desk (clear of the phone)
    X.save(); X.translate(835, 442);
    poly([[-26, 12], [26, 12], [20, -16], [-20, -16]]); fs('#c98d59', 2.5);
    ell(0, -18, 28, 12); fs('#f7e6d0', 2.5);
    rr(-4, -46, 8, 26, 2); fs('#e74c3c', 2);
    ell(0, -54, 6 + Math.sin(c.t * 14) * 1.5, 10); fs(GOLD, 1.5);
    glow(0, -54, 46, 'rgba(255,216,74,A)', 0.42);
    txt(0, -2, '55', 16, INK);
    X.restore();
  });
  tag(340, 150, 'AGE 55 · PERSONAL NET WORTH: $1 BILLION', c.tc / 0.35, 24, GOLD);
}, { push: [1.04, 1.14], focus: [810, 385] });

def('a3_billionaire:compound_curve', c => {
  X.fillStyle = '#0e141f'; X.fillRect(0, 0, 1280, 720);
  const gx = 120, gy = 145, gw = 1000, gh = 425;
  rr(gx, gy, gw, gh, 14); fs('#141c2b', 3.5);
  for (let i = 1; i < 4; i++) line(gx + 24, gy + (gh * i) / 4, gx + gw - 24, gy + (gh * i) / 4, 1.5, 'rgba(255,255,255,0.08)');
  const uFlat = clamp(c.tc / 2.2);
  const uShoot = clamp(c.since('after') / 1.8);
  const pts = [
    [0.0, 0.01], [0.18, 0.012], [0.36, 0.018], [0.52, 0.025],
    [0.62, 0.07], [0.72, 0.20], [0.82, 0.44], [0.91, 0.72], [1.0, 0.96]
  ];
  const progress = uShoot > 0 ? lerp(0.45, 1.0, ease(uShoot)) : lerp(0.02, 0.45, ease(uFlat));
  // Shaded "99% AFTER AGE 50" vertical zone
  if (uShoot > 0) {
    X.save(); X.globalAlpha = 0.16 * ease(uShoot);
    X.fillStyle = GREEN;
    X.fillRect(gx + 30 + (gw - 60) * 0.48, gy + 16, (gw - 60) * 0.52, gh - 46);
    X.restore();
  }
  // Draw curve manually so it stays razor crisp
  const segs = pts.length - 1, pos = progress * segs, idx = Math.min(segs - 1, Math.floor(pos)), frac = pos - idx;
  X.beginPath();
  for (let i = 0; i <= idx; i++) {
    const px = gx + 30 + (gw - 60) * pts[i][0], py = gy + gh - 32 - (gh - 64) * pts[i][1];
    if (i === 0) X.moveTo(px, py); else X.lineTo(px, py);
  }
  const lx = gx + 30 + (gw - 60) * lerp(pts[idx][0], pts[idx + 1][0], frac);
  const ly = gy + gh - 32 - (gh - 64) * lerp(pts[idx][1], pts[idx + 1][1], frac);
  X.lineTo(lx, ly); X.lineWidth = 9; X.strokeStyle = LIME; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
  circ(lx, ly, 11); fs(GOLD, 3);
  if (c.since('magic') > 0) glow(lx, ly, 120, 'rgba(255,216,74,A)', 0.5 + 0.2 * Math.sin(c.t * 10));
  // X-axis age labels
  const ages = [[0.0, 'AGE 11'], [0.25, 'AGE 30'], [0.48, 'AGE 50'], [0.56, 'AGE 55 ($1B)'], [0.98, 'AGE 95']];
  for (const [ax, lbl] of ages) {
    const xPos = gx + 30 + (gw - 60) * ax;
    line(xPos, gy + gh - 32, xPos, gy + gh - 20, 3, '#6c778a');
    txt(xPos, gy + gh + 18, lbl, 19, ax >= 0.48 ? GOLD : '#9aa3ad');
  }
  tag(340, 110, 'COMPOUNDING CURVE', c.tc / 0.35, 26);
  if (uShoot > 0.25) tag(770, 255, '99% MADE AFTER AGE 50', (uShoot - 0.25) / 0.35, 28, GREEN);
}, { push: [1.0, 1.04], focus: [640, 360] });

// =========================================================================
// SHOT 6: a3_coke_bet (679.47..718.18)
// =========================================================================
def('a3_coke_bet:black_monday', c => {
  BG.exchange_floor(0.32);
  X.fillStyle = `rgba(210,30,30,${0.14 + 0.07 * Math.sin(c.t * 14)})`; X.fillRect(0, 0, 1280, 720);
  // Crash chart cleanly inside upper exchange ticker board (y=110..330, zero overlap with traders below)
  drawChart(310, 110, 720, 215, [[0, 0.88], [0.28, 0.82], [0.5, 0.62], [0.75, 0.28], [1, 0.08]], RED, clamp(c.tc / 0.9));
  c3_tickerTape(c.t, 92, 280, true, ['BLACK MONDAY', 'DOW -22.6%', 'PANIC SELL', 'OCT 19 1987']);
  if (c.tc > 0.45) otxt(670, 218, '-22% IN ONE DAY', 56, '#ff6b6b', 'center', 9);
  // 3 panicked traders cleanly below the board (y=610)
  for (let i = 0; i < 3; i++) {
    const tx = 290 + i * 330 + Math.sin(twos(c.t) * 10 + i * 2) * 18;
    const o = { x: tx, y: 610, s: 0.92, f: i === 1 ? -1 : 1, t: c.t + i, eyes: 'wide', mouth: 'o', pose: 'cheer' };
    P(i % 2 ? 'suit2' : 'suit', o);
    const hs = hp('suit', o); sweat(hs.x + 26, hs.y - 14, 0.9, c.t * 2 + i);
  }
  tag(245, 145, 'OCT 19, 1987', c.tc / 0.25, 24, RED);
}, { push: [1.02, 1.12], focus: [640, 360], hand: 3.5, whipIn: 1 });

def('a3_coke_bet:coke_can', c => {
  const bg = () => plBg('omaha_bedroom_office', 1.35, 920, 310);
  bg();
  // Wall TV screen on left showing Black Monday crash
  rr(85, 125, 290, 175, 10); fs('#161b24', 4);
  drawChart(95, 135, 270, 155, [[0, 0.88], [0.35, 0.82], [0.55, 0.45], [0.8, 0.22], [1, 0.14]], RED, clamp(c.tc / 2.2));
  txt(230, 158, 'WALL ST -22%', 20, '#ff6b6b');
  // Calm Warren seated cleanly at his real painted Omaha desk popping a Coca-Cola
  const uPop = clamp(c.since('drops') / 0.6);
  const uBrand = clamp(c.since('Coca') / 0.6);
  const lift = uBrand > 0 ? ease(uBrand) * 58 : ease(uPop) * 24;
  const wOpt = {
    x: 870, y: 590, s: 1.06, f: -1, look: -0.4, t: c.t,
    mouth: 'smile', eyes: 'dot',
    L: [795, 444],
    R: [765, 422 - lift],
    holdR: (hx, hy) => {
      cokeBottle(hx, hy - 14, 0.95);
      if (uPop > 0 && uPop < 1) {
        for (let i = 0; i < 4; i++) {
          const fy = hy - 58 - uPop * 28 - i * 6, fx = hx + (i - 1.5) * 9 * uPop;
          circ(fx, fy, 4 * (1 - uPop)); fs('#fff', 1);
        }
      }
    }
  };
  seated([['wmid', wOpt]], () => {
    c3_plateSlice(bg, 545, 421, 735, 299);
    paperSheet(980, 434, 115, 70, 0.08, 3, 'ANNUAL');
  });
  // Memory bubble of 6-year-old Warren pulling his red wagon
  const uSix = clamp(c.since('six') / 0.5);
  const fadeSix = uBrand > 0 ? clamp(1 - uBrand * 1.4) : 1;
  if (uSix > 0 && fadeSix > 0) {
    X.save(); X.globalAlpha = ease(uSix) * fadeSix;
    rr(85, 325, 310, 225, 16); fs('#f5e8cc', 4);
    txt(240, 352, 'AGE 6 · OMAHA SIDEWALK', 18, '#6b4728');
    P('wkid6', { x: 265, y: 530, s: 0.72, f: 1, walk: true, t: c.t, mouth: 'smile', noShadow: true });
    rr(125, 488, 76, 26, 4); fs('#c0392b', 2.5);
    circ(140, 518, 9); fs('#222', 2); circ(186, 518, 9); fs('#222', 2);
    line(201, 498, 240, 480, 3, '#333');
    cokeBottle(150, 476, 0.42); cokeBottle(172, 476, 0.42);
    X.restore();
  }
  // Coca-Cola brand badge on "Coca"
  if (uBrand > 0) {
    tag(250, 365, 'THE COCA-COLA COMPANY', uBrand, 26, RED);
    if (c.since('brand') > 0) tag(250, 435, 'UNCOPYABLE BRAND', c.since('brand') / 0.35, 26, GOLD);
  }
}, { push: [1.0, 1.09], focus: [680, 375] });

def('a3_coke_bet:coke_buy', c => {
  X.fillStyle = '#091524'; X.fillRect(0, 0, 1280, 720);
  c3_worldMap(90, 125, 1100, 465);
  const spots = [
    [285, 275], [375, 455], [645, 245], [665, 395], [885, 290], [990, 465],
    [220, 315], [765, 265], [965, 335], [585, 285]
  ];
  for (let i = 0; i < spots.length; i++) {
    const [bx, by] = spots[i];
    const u = clamp((c.tc - i * 0.22) / 0.4);
    if (u <= 0) continue;
    const sc = easeOutBack(u);
    const bob = u >= 1 ? Math.sin(c.t * 4.5 + i) * 3 : 0;
    glow(bx, by + bob, 68 * sc, 'rgba(231,76,60,A)', 0.48 + 0.14 * Math.sin(c.t * 6 + i));
    for (let r = 0; r < 2; r++) {
      const rp = ((c.t * 0.85 + i * 0.19 + r * 0.5) % 1);
      X.save(); X.globalAlpha = (1 - rp) * 0.65;
      circ(bx, by + 18, lerp(10, 48, rp));
      X.lineWidth = 2.5; X.strokeStyle = '#ff6b5c'; X.stroke(); X.restore();
    }
    cokeBottle(bx, by + bob, 0.60 * sc);
  }
  tag(265, 108, '$1.3 BILLION STAKE', c.tc / 0.35, 28, RED);
  if (c.since('quarter') > 0) tag(255, 545, '25% OF BERKSHIRE', c.since('quarter') / 0.35, 26, GOLD);
  if (c.since('sold') > 0) tag(965, 545, '0 SHARES SOLD', c.since('sold') / 0.35, 26, GREEN);
}, { push: [1.0, 1.1], focus: [640, 355], whipIn: 1 });

def('a3_coke_bet:coke_div', c => {
  X.fillStyle = '#0d1916'; X.fillRect(0, 0, 1280, 720);
  // Left Coca-Cola bottle pouring green cash into dividend ticker
  glow(215, 355, 160, 'rgba(231,76,60,A)', 0.3);
  cokeBottle(215, 365, 2.2);
  for (let i = 0; i < 7; i++) {
    const u = (c.t * 0.9 + i / 7) % 1;
    const bx = lerp(265, 455, u), by = 345 - Math.sin(u * Math.PI) * 55;
    rr(bx - 20, by - 10, 40, 20, 3); fs('#6fb353', 2);
  }
  // Rolling dividend counter
  const uRoll = ease(clamp(c.tc / 1.4));
  const val = Math.round(776 * uRoll);
  rr(445, 215, 650, 240, 18); fs('#142920', 4.5);
  txt(770, 268, 'ANNUAL COCA-COLA DIVIDENDS', 26, '#a6d9b8');
  otxt(770, 345, `$${val}M+ / YR`, 84, LIME, 'center', 10);
  txt(770, 415, 'EVERY SINGLE YEAR IN CASH', 24, GOLD);
  // Growing cash stacks along bottom right
  for (let i = 0; i < 5; i++) cash(520 + i * 125, 548, Math.max(1, Math.round(uRoll * (3 + i))));
}, { push: [1.0, 1.06], focus: [640, 360] });

def('a3_coke_bet:counter_54b', c => {
  BG.omaha_office();
  P('wmid', { x: 485, y: 604, s: 1.06, f: 1, look: 1, t: c.t, mouth: 'smile',
    R: [565, 445], holdR: (hx, hy) => cokeBottle(hx, hy - 14, 0.85) });
  // Sweeping gold arrow toward top-right $5.4B counter
  const pulse = 0.5 + 0.5 * Math.sin(c.t * 8);
  X.save(); X.translate(770, 245); X.rotate(-0.56);
  rr(-10, -14, 150, 28, 6); fs(GOLD, 3.5);
  poly([[138, -36], [190, 0], [138, 36]]); fs(GOLD, 3.5);
  X.restore();
  glow(1060, 82, 170, 'rgba(255,216,74,A)', 0.28 * pulse);
  tag(340, 175, 'BERKSHIRE · $5.4 BILLION', c.tc / 0.25, 28, GREEN);
}, { push: [1.0, 1.06], focus: [640, 340] });

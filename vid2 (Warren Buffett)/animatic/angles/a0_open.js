// a0: cold open + title (shots cold_1, cold_2, title) — Warren Buffett Episode 2
// v3 Polish: zero fake desk boxes, dynamic camera framing, ambient life (clouds, motes, steam, blinks).
// All helpers prefixed op_ so globals never collide.

function op_blink(t, seed = 0, base = 'dot') {
  return ((t + seed) % 3.7) > 3.56 ? 'shut' : base;
}

function op_clouds(t) {
  X.save(); X.fillStyle = 'rgba(255,252,244,0.34)';
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 360 + t * (10 + i * 3)) % 1520) - 120;
    const cy = 58 + (i % 2) * 34;
    ell(cx, cy, 78, 22); X.fill();
    ell(cx + 38, cy - 10, 52, 18); X.fill();
    ell(cx - 34, cy - 6, 44, 16); X.fill();
  }
  X.restore();
}

function op_motes(t, col = 'rgba(255,244,205,0.45)', n = 16) {
  X.save(); X.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const mx = ((rnd(i * 4.3 + 1) * 1280) + Math.sin(t * 0.7 + i) * 28 + t * 8) % 1280;
    const my = ((rnd(i * 9.1 + 2) * 580) + Math.cos(t * 0.9 + i * 1.3) * 18) % 580;
    const r = 1.6 + rnd(i + 7) * 2.2;
    circ(mx, my, r); X.fill();
  }
  X.restore();
}

function op_steam(x, y, t) {
  X.save();
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.55 + i / 3) % 1;
    X.globalAlpha = 0.28 * Math.sin(p * Math.PI);
    const sx = x + Math.sin(p * 5 + i * 2) * 12;
    const sy = y - p * 68;
    circ(sx, sy, 8 + p * 14); X.fillStyle = '#fff8ec'; X.fill();
  }
  X.restore();
}

function op_passingCar(t, y = 668) {
  const cx = ((t * 155 + 240) % 1760) - 240;
  X.save(); X.translate(cx, y); X.globalAlpha = 0.52;
  rr(-78, -26, 156, 28, 8); fs('#2b3648', 2.5);
  rr(-44, -48, 86, 26, 8); fs('#3b4c63', 2.5);
  rr(-36, -44, 32, 18, 3); fs('#a9c6de', 0);
  rr(4, -44, 30, 18, 3); fs('#a9c6de', 0);
  circ(-44, 4, 14); fs('#141820', 2); circ(44, 4, 14); fs('#141820', 2);
  X.restore();
}

function op_key(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  circ(-26, 0, 18); fs('#e3b341', 3); circ(-26, 0, 7); fs('#7a5318', 2.5);
  rr(-10, -5, 52, 10, 3); fs('#e3b341', 3);
  rr(22, 5, 8, 12, 2); fs('#e3b341', 2.5);
  rr(34, 5, 8, 9, 2); fs('#e3b341', 2.5);
  // specular brass glint
  line(-34, -8, -20, -12, 2.2, '#fff5cc');
  line(-4, -2, 34, -2, 2, '#fff5cc');
  X.restore();
}

function op_handSlide(x, y, rot = 0.08) {
  X.save(); X.translate(x, y); X.rotate(rot);
  // navy suit sleeve + white shirt cuff
  rr(-290, -44, 210, 88, 14); fs('#1f2d3d', 4);
  rr(-92, -38, 34, 76, 6); fs('#f7f5f0', 3.5);
  // cream hand + thumb + fingers
  rr(-62, -34, 88, 66, 22); fs('#f6f1e6', 3.5);
  rr(6, -30, 56, 16, 8); fs('#f6f1e6', 3);
  rr(12, -12, 62, 16, 8); fs('#f6f1e6', 3);
  rr(8, 6, 54, 16, 8); fs('#f6f1e6', 3);
  rr(-16, 22, 46, 16, 8); fs('#f6f1e6', 3);
  X.restore();
}

function op_sixpack(x, y, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  for (let i = 0; i < 3; i++) cokeBottle(-26 + i * 26, -12, 0.72);
  rr(-44, -22, 88, 50, 6); fs('#c83e2b', 3);
  rr(-44, -4, 88, 14, 2); fs('#f7efe0', 2);
  txt(0, 3, 'COLA', 14, '#c83e2b');
  X.restore();
}

function op_coin(x, y, r = 24, label = '25¢') {
  X.save(); X.translate(x, y);
  circ(0, 0, r); fs('#d8dde6', 3.5);
  circ(0, 0, r * 0.78); fs('#eef2f7', 2);
  txt(0, 2, label, Math.round(r * 0.8), '#4a5260');
  X.restore();
}

function op_redX(x, y, r, u) {
  if (u <= 0) return;
  const k = clamp(u * 2.5), k1 = clamp(k * 2), k2 = clamp((k - 0.5) * 2);
  X.save(); X.translate(x, y); X.lineCap = 'round';
  if (k1 > 0) line(-r, -r, lerp(-r, r, k1), lerp(-r, r, k1), 16, RED);
  if (k2 > 0) line(r, -r, lerp(r, -r, k2), lerp(-r, r, k2), 16, RED);
  X.restore();
}

function op_arrowToCorner(x, y, u, pulse = 0) {
  if (u <= 0) return;
  const a = lerp(Math.PI * 0.5, -Math.PI * 0.2, ease(clamp(u)));
  X.save(); X.translate(x, y); X.rotate(a);
  rr(-10, -13, 130, 26, 6); fs(GOLD, 3.5);
  poly([[116, -34], [164, 0], [116, 34]]); fs(GOLD, 3.5);
  X.restore();
  if (pulse > 0) glow(x + 120, y - 80, 120, 'rgba(255,216,74,A)', 0.25 * pulse);
}

function op_sunbeams(t) {
  X.save(); X.globalAlpha = 0.09; X.fillStyle = '#fff5d6';
  for (let i = 0; i < 4; i++) {
    const x = 140 + i * 260 + Math.sin(t * 0.6 + i) * 30;
    poly([[x, -20], [x + 90, -20], [x - 120, 720], [x - 240, 720]]); X.fill();
  }
  X.restore();
}

function op_hill(snowballX, snowballR, rot, bills = 0) {
  const g = X.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, '#cfe8ff'); g.addColorStop(0.55, '#eef6ff'); g.addColorStop(1, '#dce9d5');
  X.fillStyle = g; X.fillRect(0, 0, 1280, 720);
  // distant rolling hills
  X.beginPath(); X.moveTo(0, 440); X.quadraticCurveTo(380, 360, 760, 470); X.quadraticCurveTo(1060, 540, 1280, 480); X.lineTo(1280, 720); X.lineTo(0, 720); X.closePath();
  X.fillStyle = '#9ec48c'; X.fill();
  // main snowy/green slope
  poly([[-20, 270], [1300, 575], [1300, 740], [-20, 740]]); fs('#f4f7fb', 4);
  line(-20, 270, 1300, 575, 5, '#b8c7d9');
  // snowball at slope y
  const sy = lerp(270, 575, (snowballX + 20) / 1320) - snowballR + 4;
  ell(snowballX, sy + snowballR - 2, snowballR * 0.85, Math.max(6, snowballR * 0.18));
  X.fillStyle = 'rgba(20,30,50,0.22)'; X.fill();
  X.save(); X.translate(snowballX, sy); X.rotate(rot);
  circ(0, 0, snowballR); fs('#ffffff', 4);
  for (let i = 0; i < bills; i++) {
    const a = (i / Math.max(1, bills)) * Math.PI * 2 + 0.3;
    const bx = Math.cos(a) * snowballR * 0.72, by = Math.sin(a) * snowballR * 0.72;
    X.save(); X.translate(bx, by); X.rotate(a + 0.4);
    rr(-16, -9, 32, 18, 2); fs(i % 2 === 0 ? '#7fb069' : '#fbf7ee', 2.5);
    txt(0, 1, i % 2 === 0 ? '$' : '§', 12, '#1b1c26');
    X.restore();
  }
  circ(-snowballR * 0.25, -snowballR * 0.22, snowballR * 0.16); X.fillStyle = 'rgba(210,228,248,0.6)'; X.fill();
  X.restore();
  return sy;
}

// --- cold_1 ---
def('cold_1:house_wide', c => {
  BG.omaha_house(); op_clouds(c.t); op_sunbeams(c.t); op_motes(c.t);
  const wx = lerp(340, 545, ease(clamp(c.tc / 4.2)));
  const lookDir = c.since('corner') > 0 ? 1 : (Math.sin(c.t * 1.1) > 0.4 ? 0.6 : 1);
  P('wold', {
    x: wx, y: 562, s: 0.9, f: 1, t: c.t, walk: true, look: lookDir,
    eyes: op_blink(c.t, 0.4), mouth: 'smile',
    R: [wx + 42, 462],
    holdR: (hx, hy) => { X.save(); X.translate(hx, hy); X.rotate(-0.2); rr(-16, -8, 32, 16, 3); fs('#fbf7ee', 2.5); line(-10, -2, 10, -2, 2, '#9aa3ad'); X.restore(); }
  });
  // gentle drifting morning leaves (natural, proportionate ambient life)
  op_motes(c.t, 'rgba(255,235,170,0.45)', 12);
  tag(185, 115, 'OMAHA, 2026', c.tc / 0.35, 28);
  if (c.since('corner') > 0) op_arrowToCorner(805, 225, c.since('corner') / 0.55, 0.5 + 0.5 * Math.sin(c.t * 6));
  if (c.since('value') > 0) tag(460, 555, 'THE VALUE OF ONE COMPANY', c.since('value') / 0.35, 28);
}, { push: [1.0, 1.09], focus: [640, 340], hand: 1.6 });

def('cold_1:counter_zoom', c => {
  BG.omaha_house();
  X.fillStyle = 'rgba(12,16,24,0.62)'; X.fillRect(0, 0, 1280, 720);
  op_motes(c.t, 'rgba(255,230,140,0.28)', 12);
  const u = ease(clamp(c.tc / 1.35));
  const val = Math.round(lerp(120, 1220, u));
  const locked = c.since('trillion') > 0;
  glow(580, 300, 380, locked ? 'rgba(118,185,0,A)' : 'rgba(255,216,74,A)', locked ? 0.34 : 0.2);
  rr(180, 210, 780, 175, 16); fs('rgba(14,18,28,0.94)', 5);
  txt(570, 250, 'BERKSHIRE HATHAWAY MARKET VALUE', 24, '#9aa3ad');
  const display = u < 0.99 ? `$${val.toLocaleString('en-US')},000,000,000` : '$1,220,000,000,000';
  otxt(570, 322, display, 74, locked ? LIME : GOLD, 'center', 8);
  P('wold', { x: 200, y: 605, s: 0.95, f: 1, t: c.t, pose: 'point', look: 1, eyes: op_blink(c.t, 1.1), mouth: 'smile' });
  op_arrowToCorner(820, 215, clamp(c.tc / 0.5), 0.6 + 0.4 * Math.sin(c.t * 8));
}, { push: [1.03, 1.12], focus: [620, 310], hand: 1.5 });

def('cold_1:tech_cross', c => {
  BG.dark();
  for (let gx = 0; gx < 1280; gx += 64) line(gx, 0, gx, 720, 1, 'rgba(255,255,255,0.04)');
  for (let gy = 0; gy < 720; gy += 64) line(0, gy, 1280, gy, 1, 'rgba(255,255,255,0.04)');
  const q = twos(c.t);
  // 1. Server rack / microchip (left)
  rr(115, 175, 290, 290, 16); fs('#1a2232', 4);
  rr(195, 225, 130, 170, 8); fs('#2d3748', 3.5);
  for (let r = 0; r < 5; r++) {
    rr(210, 240 + r * 30, 100, 18, 3); fs('#141a24', 2);
    const blink = ((Math.floor(q * 6) + r) % 2) === 0;
    circ(224, 249 + r * 30, 4); fs(blink ? LIME : '#2e6b3e', 0);
    circ(240, 249 + r * 30, 4); fs(blink ? '#58c4ff' : '#264f6b', 0);
  }
  txt(260, 430, 'MICROCHIPS', 24, '#cbd5e1');
  op_redX(260, 310, 95, c.since('microchip') / 0.35);

  // 2. Smartphone / social (center)
  rr(495, 175, 290, 290, 16); fs('#1a2232', 4);
  rr(585, 210, 110, 185, 16); fs('#2b3344', 3.5);
  rr(595, 226, 90, 146, 6); fs('#386796', 2);
  for (let b = 0; b < 3; b++) {
    const by = 250 + b * 36 + Math.sin(q * 5 + b) * 4;
    rr(606, by, 68, 22, 6); fs(b === 0 ? '#ff6b6b' : '#eef2f7', 1.5);
  }
  txt(640, 430, 'SMARTPHONES', 24, '#cbd5e1');
  op_redX(640, 310, 95, c.since('smartphone') / 0.35);

  // 3. Rocket ship (right)
  rr(875, 175, 290, 290, 16); fs('#1a2232', 4);
  const ry = 300 + Math.sin(q * 7) * 8;
  X.save(); X.translate(1020, ry);
  poly([[0, -76], [28, -20], [28, 46], [-28, 46], [-28, -20]]); fs('#eef2f7', 3.5);
  poly([[-28, 18], [-50, 56], [-28, 46]]); fs(RED, 3);
  poly([[28, 18], [50, 56], [28, 46]]); fs(RED, 3);
  circ(0, -14, 14); fs('#58c4ff', 3);
  const fl = 24 + Math.sin(q * 20) * 10;
  poly([[-14, 46], [0, 46 + fl], [14, 46]]); fs(GOLD, 2);
  X.restore();
  txt(1020, 430, 'ROCKETS', 24, '#cbd5e1');
  op_redX(1020, 310, 95, c.since('rocket') / 0.35);

  // Warren walks in calmly on "ninety"
  if (c.since('ninety') > 0) {
    const wu = ease(clamp(c.since('ninety') / 2.2));
    const wx = lerp(-70, 260, wu);
    P('wold', { x: wx, y: 610, s: 0.9, f: 1, t: c.t, walk: wu < 0.98, pose: wu >= 0.98 ? 'gesture' : 'stand', eyes: op_blink(c.t, 2.0), mouth: 'smile' });
  }
}, { push: [1.0, 1.05], focus: [640, 340], whipIn: -1 });

def('cold_1:house_tag', c => {
  BG.omaha_house(); op_clouds(c.t); op_sunbeams(c.t); op_motes(c.t);
  const mugX = 500, mugY = 440;
  P('wold', {
    x: 450, y: 556, s: 0.9, f: 1, t: c.t, pose: 'nod', look: 1,
    eyes: op_blink(c.t, 0.7), mouth: 'smile',
    R: [mugX, mugY],
    holdR: (hx, hy) => {
      rr(hx - 9, hy - 12, 18, 22, 4); fs('#e8e2d3', 2.5);
      op_steam(hx, hy - 14, c.t);
    }
  });
  // hanging price tag drops on "nineteen"
  const drop = clamp(c.since('nineteen') / 0.45);
  if (drop > 0) {
    const sw = Math.sin(c.since('nineteen') * 5) * 0.14 * Math.exp(-c.since('nineteen') * 0.9);
    const ty = lerp(-80, 245, easeOutBack(drop));
    X.save(); X.translate(755, 0); line(0, 0, Math.sin(sw) * ty, ty, 3, '#f1e6c8');
    X.translate(Math.sin(sw) * ty, ty); X.rotate(sw);
    rr(-145, -48, 290, 96, 12); fs('#fbf7ee', 4.5);
    circ(0, -32, 7); fs('#2d6a4f', 2);
    txt(0, -4, '$31,500', 44, '#2d6a4f');
    txt(0, 32, 'BOUGHT IN 1958', 20, '#4a5260');
    X.restore();
  }
  if (c.since('thirty') > 0) tag(755, 358, 'STILL LIVES HERE', c.since('thirty') / 0.35, 24);
}, { push: [1.15, 1.28], focus: [640, 340], hand: 1.5 });

def('cold_1:keys_hand', c => {
  // Painted top-down wooden desk — NO fake deskTable() rectangle!
  BG.desk();
  op_steam(1072, 405, c.t);
  op_motes(c.t, 'rgba(255,235,175,0.38)', 14);
  // Berkshire handover folio resting natively on the wooden desk
  X.save(); X.translate(640, 415); X.rotate(-0.04);
  rr(-165, -95, 330, 190, 8); fs('#fbf7ee', 3.5);
  rr(-165, -95, 330, 36, 8); fs('#1f2d3d', 3);
  txt(0, -76, 'BERKSHIRE HATHAWAY', 18, GOLD);
  for (let i = 0; i < 4; i++) line(-135, -30 + i * 24, 135 - (i % 2) * 50, -30 + i * 24, 2.5, '#b8c0c8');
  X.restore();
  // Animated hand slides gleaming brass key onto the desk, then pulls back cleanly
  const slideU = ease(clamp((c.tc - 0.1) / 0.95));
  const pullU = ease(clamp((c.tc - 1.15) / 0.65));
  const keyX = lerp(260, 645, slideU);
  const keyY = lerp(455, 420, slideU);
  const handX = lerp(keyX - 68, 110, pullU);
  const handY = lerp(keyY + 12, 520, pullU);
  // Key shadow on wood
  ell(keyX + 6, keyY + 14, 48, 12); X.fillStyle = 'rgba(20,10,2,0.32)'; X.fill();
  op_key(keyX, keyY, 1.35, lerp(0.18, 0.05, slideU));
  if (slideU > 0.85) {
    const gl = clamp((slideU - 0.85) / 0.15) * (0.75 + 0.25 * Math.sin(c.t * 7));
    glow(keyX + 8, keyY, 95 * gl, 'rgba(255,216,74,A)', 0.48);
  }
  if (pullU < 0.98) op_handSlide(handX, handY, lerp(0.06, 0.22, pullU));
  if (c.since('keys') > 0) tag(640, 215, 'THE KEYS TO THE EMPIRE', c.since('keys') / 0.35, 28);
}, { push: [1.05, 1.15], focus: [640, 385], hand: 1.2 });

// --- cold_2 ---
def('cold_2:rewind', c => {
  const u = c.u;
  if (u < 0.5) BG.omaha_house(); else BG.omaha_street();
  X.fillStyle = `rgba(110,72,32,${lerp(0.15, 0.42, u)})`; X.fillRect(0, 0, 1280, 720);
  // rewind scanlines
  X.save(); X.globalAlpha = 0.55;
  for (let i = 0; i < 20; i++) {
    const y = (i * 37 + c.t * 820) % 720;
    X.fillStyle = i % 2 ? 'rgba(255,245,220,0.14)' : 'rgba(20,12,4,0.32)';
    X.fillRect(0, y, 1280, 7);
  }
  X.restore();
  // Flying calendar pages launch from outer edges so they NEVER cover the year digits!
  for (let k = 0; k < 6; k++) {
    const p = (c.t * 3.0 + k / 6) % 1;
    const dir = k % 2 === 0 ? 1 : -1;
    const px = 640 + dir * (225 + p * 460);
    const py = 285 - p * 210 + Math.sin(p * 6 + k) * 24;
    X.save(); X.translate(px, py); X.rotate(dir * (0.25 + p * 4.2)); X.globalAlpha = (1 - p) * 0.92;
    rr(-58, -48, 116, 96, 8); fs('#fbf7ee', 3);
    rr(-58, -48, 116, 22, 6); fs('#c0392b', 2.5);
    line(-36, 4, 36, 4, 3, '#9aa3ad');
    line(-36, 22, 18, 22, 3, '#9aa3ad');
    X.restore();
  }
  // Crisp center calendar card drawn ON TOP so year digits are always 100% readable
  const yr = Math.round(lerp(2026, 1936, ease(clamp(u * 1.1))));
  rr(490, 185, 300, 270, 14); fs('#fbf7ee', 5);
  rr(490, 185, 300, 72, 14); fs('#c0392b', 5);
  txt(640, 222, 'REWINDING', 30, '#fff');
  txt(640, 360, String(yr), 112, INK);
  if (c.since('trillion') > 0) tag(640, 525, '90 YEARS EARLIER', c.since('trillion') / 0.35, 30);
}, { push: [1.02, 1.12], focus: [640, 340], whipIn: 1, hand: 2.2 });

def('cold_2:grocery_ext', c => {
  BG.buffett_grocery(); op_clouds(c.t); op_sunbeams(c.t); op_motes(c.t);
  rr(280, 135, 460, 68, 8); fs('#2d4a35', 4);
  txt(510, 170, 'BUFFETT & SON GROCERY', 30, '#f7e6b7');
  const wx = lerp(190, 520, ease(c.u));
  P('wkid6', { x: wx, y: 605, s: 1.0, f: 1, t: c.t, walk: true, eyes: op_blink(c.t, 0.9), mouth: 'smile' });
  tag(200, 105, 'OMAHA, 1936', c.tc / 0.35, 28);
}, { push: [1.0, 1.09], focus: [560, 380], hand: 1.4 });

def('cold_2:kid_counter', c => {
  BG.buffett_grocery();
  X.fillStyle = 'rgba(40,24,10,0.22)'; X.fillRect(0, 0, 1280, 720);
  op_motes(c.t, 'rgba(255,240,190,0.34)', 12);
  // grandfather behind tall counter
  P('howard', { x: 860, y: 585, s: 1.05, f: -1, t: c.t, eyes: op_blink(c.t, 1.5), mouth: 'smile', look: -1 });
  // tall wooden grocery counter
  rr(620, 370, 620, 22, 5); fs('#b8834f', 4);
  rr(632, 392, 600, 230, 4); fs('#8c5d34', 4);
  for (let i = 0; i < 6; i++) line(680 + i * 95, 396, 680 + i * 95, 618, 2.5, '#6e4522');
  op_sixpack(770, 344, 0.9);
  // tiny 6-year-old Warren walks up and reaches on tiptoe
  const walkU = ease(clamp(c.tc / 1.8));
  const tipU = ease(clamp((c.tc - 1.8) / 0.55));
  const wx = lerp(220, 550, walkU);
  P('wkid6', {
    x: wx, y: 605, s: 1.02, f: 1, t: c.t, walk: walkU < 0.98,
    drop: -14 * tipU, eyes: op_blink(c.t, 0.3), mouth: 'smile',
    R: tipU > 0.05 ? [lerp(wx + 35, 646, tipU), lerp(505, 372, tipU)] : null,
    holdR: tipU > 0.1 ? (hx, hy) => op_coin(hx + 6, hy - 4, 14, '25¢') : null
  });
}, { push: [1.04, 1.12], focus: [620, 420], hand: 1.2 });

def('cold_2:quarter_drop', c => {
  BG.desk(0.12);
  op_steam(1072, 405, c.t);
  op_motes(c.t, 'rgba(255,245,210,0.35)', 10);
  const u = clamp(c.tc / 0.85);
  const b = u < 0.65 ? ease(u / 0.65) : 1 - Math.abs(Math.sin((u - 0.65) * 9)) * 0.16 * (1 - u);
  const cy = lerp(110, 395, b);
  ell(640, 425, lerp(18, 72, b), lerp(6, 16, b)); X.fillStyle = 'rgba(0,0,0,0.32)'; X.fill();
  op_coin(640, cy, 78, '25¢');
  if (u > 0.62) glow(640, 395, 130, 'rgba(255,255,255,A)', 0.35 * (1 - (u - 0.62) * 2));
  if (c.since('twenty') > 0) tag(640, 210, '$0.25', c.since('twenty') / 0.35, 42, '#2d6a4f');
}, { push: [1.08, 1.18], focus: [640, 375], hand: 1.2 });

def('cold_2:six_pack', c => {
  BG.buffett_grocery(); op_clouds(c.t); op_motes(c.t);
  const wx = 445, bob = Math.sin(twos(c.t) * 4) * 3;
  P('wkid6', {
    x: wx, y: 605, s: 1.15, f: 1, t: c.t, eyes: op_blink(c.t, 1.2), mouth: 'smile', drop: bob,
    L: [wx + 42, 468 + bob], R: [wx + 56, 472 + bob]
  });
  op_sixpack(wx + 56, 462 + bob, 1.08);
  if (c.since('corner') > 0) op_arrowToCorner(815, 225, c.since('corner') / 0.5, 0.5 + 0.5 * Math.sin(c.t * 7));
  if (c.since('barely') > 0) {
    rr(620, 445, 340, 42, 8); fs('rgba(16,22,32,0.88)', 3);
    const prog = c.since('breaks') > 0 ? clamp(c.since('breaks') / 0.4) : 0.08 + 0.06 * clamp(c.since('barely') / 2.0);
    rr(626, 451, Math.max(18, 328 * prog), 30, 5); fs(c.since('breaks') > 0 ? LIME : GOLD, 0);
    txt(790, 467, c.since('breaks') > 0 ? 'COMPOUNDING!' : 'FIRST 30 YEARS...', 20, '#111620');
  }
  if (c.since('breaks') > 0) stamp(790, 355, 'SCOREBOARD!', c.since('breaks') / 0.4, GOLD);
}, { push: [1.03, 1.11], focus: [580, 380], hand: 1.3 });

// --- title ---
def('title:title_wide', c => {
  const sx = lerp(215, 290, ease(c.u));
  const sy = op_hill(sx, lerp(24, 30, c.u), c.tc * 1.4, 0);
  op_clouds(c.t);
  P('wkid6', { x: sx - 58, y: sy + 30, s: 0.68, f: 1, t: c.t, pose: 'push', eyes: op_blink(c.t, 0.5), mouth: 'smile' });
}, { push: [1.0, 1.07], focus: [640, 360], hand: 1.5 });

def('title:snowball_roll', c => {
  const u = ease(c.u);
  const sx = lerp(230, 1020, u);
  const sr = lerp(30, 112, u);
  const bills = Math.min(8, Math.floor(u * 9));
  op_hill(sx, sr, c.tc * 3.4, bills);
  op_clouds(c.t);
  if (c.since('bet') > 0) tag(290, 175, 'EVERY BET', c.since('bet') / 0.35, 28, '#2d6a4f');
  if (c.since('blunder') > 0) tag(610, 175, 'EVERY BLUNDER', c.since('blunder') / 0.35, 28, '#c0392b');
  if (c.since('patience') > 0) tag(480, 525, 'PATIENCE BEATS SPEED', c.since('patience') / 0.35, 32);
}, { push: [1.0, 1.08], focus: [640, 380], whipIn: 1, hand: 1.8 });

def('title:ledger_pen', c => {
  BG.desk(0.18);
  op_steam(1072, 405, c.t);
  op_motes(c.t, 'rgba(255,240,195,0.34)', 12);
  // open green ledger book
  rr(280, 155, 720, 415, 10); fs('#244a34', 5);
  rr(300, 173, 330, 378, 4); fs('#fbf7ee', 3);
  rr(650, 173, 330, 378, 4); fs('#fbf7ee', 3);
  line(640, 165, 640, 560, 4, '#1b3526');
  txt(465, 212, 'WARREN LEDGER', 26, '#244a34');
  txt(815, 212, 'CAPITAL', 26, '#244a34');
  for (let i = 0; i < 6; i++) {
    line(320, 250 + i * 46, 610, 250 + i * 46, 2, '#c5d6cc');
    line(670, 250 + i * 46, 960, 250 + i * 46, 2, '#c5d6cc');
  }
  txt(465, 275, '1936  COKE 6-PACK', 22, INK);
  txt(815, 275, '$0.25', 26, '#2d6a4f');
  // animated fountain pen ticking the entry on "score"
  const su = clamp(c.since('score') / 0.35);
  if (su > 0) {
    line(880, 275, lerp(880, 895, clamp(su * 2)), lerp(275, 290, clamp(su * 2)), 5, '#2d6a4f');
    if (su > 0.5) line(895, 290, lerp(895, 926, (su - 0.5) * 2), lerp(290, 256, (su - 0.5) * 2), 5, '#2d6a4f');
  }
  const px = lerp(845, 932, su), py = lerp(295, 252, su);
  X.save(); X.translate(px, py); X.rotate(0.65);
  rr(-7, -95, 14, 88, 4); fs('#1f2937', 3);
  poly([[-5, -7], [5, -7], [0, 12]]); fs(GOLD, 2);
  X.restore();
}, { push: [1.06, 1.15], focus: [640, 360], hand: 1.2 });

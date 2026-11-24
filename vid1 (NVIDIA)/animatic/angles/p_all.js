// p_all.js: full colour-pass plate & grid-cell overrides for all remaining acts (ART_PLAN.md).
// Loaded after a0..a5 and p_keynote_stage, p_office_1993, p_nvidia_lab, p_wall_street, p_pc_shop.

// ---------- 1. Shared room helpers upgraded to painted plates ----------
op_stage = function(t, o = {}) {
  ks_stage(t, { ...o, mic: false });
};

t1_hills = function(t) {
  plBg('school_hills');
};
t1_school = function(x, y, s = 1, t = 0, bell = 0) {
  if (bell > 0) {
    X.save(); X.translate(640, 82); X.rotate(Math.sin(t * 7) * 0.55 * bell);
    circ(0, 10, 8); fs(GOLD, 2); X.restore();
  }
};
t1_road = function() {};

t1_bath = function(t, day = 1) {
  plBg('school_bathroom', 1, 640, 360, 0, day ? 0 : 0.25);
  stripLight(670, 18, 260, t);
};

t1_dinerDay = function(t, door = 0) {
  plBg('dennys_day');
  X.save(); X.translate(996, 62); X.rotate(-0.08); txt(0, 0, "DENNY'S", 28, '#c0392b'); X.restore();
};

t1_lab = function(t, o = {}) {
  const n = o.night || 0;
  plBg('office_1993', 1, 640, 360, 0, n ? 0.32 : 0);
  txt(590, 80, 'NVIDIA', 26, GREEN);
  if (o.contract) t1_contract(390, 220, 0.55, t, o.pinU ?? 1);
  const bx = 768, by = 195, bs = 0.72;
  (o.board || ((x, y, s) => {
    X.save(); X.translate(x, y); X.scale(s, s);
    rr(-150, -90, 110, 80, 6); fs(null, 3);
    for (let i = 0; i < 3; i++) line(-20, -70 + i * 26, 140 - i * 30, -70 + i * 26, 3, '#2b6cb0');
    line(-150, 40, 150, 40, 3, '#9aa3ad');
    X.restore();
  }))(bx, by, bs);
  t1_calendar30(1038, 198, 0.48, o.crossed || 0, o.year ?? (t < 122 ? '1993' : t < 153 ? '1995' : t < 214 ? '1996' : '1997'), o.circle ?? (t > 200));
  t1_clock(1038, 92, 24, o.secs ?? (t + 9.5 * 3600));
};

t1_sega = function(t, o = {}) {
  plBg('sega_office');
  t1_clock(1218, 76, 22, o.secs ?? t);
};

t1_shop = function(t, o = {}) {
  plBg('pc_shop');
  txt(539, 77, 'PC STORE', 34, GOLD);
  const shY = [231, 323, 412];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
    const k = o.slot ? o.slot(r, i) : ['a', 'b', 'c', 'd'][(r * 3 + i) % 4];
    if (k) t1_pbox(295 + i * 78, shY[r], 64, 72, k);
  }
};

t1_schoolLow = function(t, bell) {
  plBg('school_low');
  if (bell) {
    for (const k of [-1, 1]) for (let j = 0; j < 2; j++) {
      const r = 55 + j * 22 + ((t * 2) % 1) * 18;
      X.beginPath(); X.arc(640, 62, r, k > 0 ? -0.6 : Math.PI, k > 0 ? 0.0 : Math.PI + 0.6);
      X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.75)'; X.stroke();
    }
  }
};

t1_kitchen = function() {
  plBg('diner_kitchen');
};

t1_hall = function(t) {
  plBg('lecture_hall');
  X.save(); X.translate(580, 130); X.scale(0.85, 0.85);
  const W = '#f2f2e8'; line(-240, -60, -120, -60, 4, W);
  for (let i = 0; i < 6; i++) line(-120 + i * 14, -60 + (i % 2 ? -14 : 14), -106 + i * 14, -60 + (i % 2 ? 14 : -14), 4, W);
  line(-36, -60, 80, -60, 4, W); poly([[80, -96], [80, -24], [150, -60]]); X.lineWidth = 4; X.strokeStyle = W; X.stroke();
  line(150, -60, 240, -60, 4, W); line(240, -60, 240, 60, 4, W); line(-240, -60, -240, 60, 4, W);
  line(-240, 60, -40, 60, 4, W); line(-40, 40, -40, 80, 4, W); line(-24, 48, -24, 72, 4, W); line(-24, 60, 240, 60, 4, W);
  X.restore();
};

t1_tableTop = function(t) {
  plBg('booth_tabletop');
  for (const [x, y] of [[180, 170], [1090, 540]]) {
    circ(x, y, 56); fs('#f4f1ea', 4); circ(x, y, 42); fs('#5a3a22', 3);
  }
};

w2_street = function(t, o = {}) {
  ws_plate(0, 0);
  ws_screen(WS.screenL, t, 'NVDA', 0, 1); ws_screen(WS.screenR, t, 'TECH', 0, 4);
  if (o.banner) for (const bx of [536, 745]) {
    rr(bx - 24, 248, 48, 155, 4); fs(GREEN, 3);
    for (let k = 0; k < 4; k++) txt(bx, 274 + k * 34, 'NVDA'[k], 28, '#fff');
  }
};

w2_floor = function(t, o = {}) {
  plBg('exchange_floor');
  X.save(); X.beginPath(); X.rect(240, 80, 800, 140); X.clip();
  for (let r = 0; r < 3; r++) {
    const off = (t * 70 * (r % 2 ? 1 : -1)) % 420;
    for (let i = -1; i < 4; i++) {
      const k = (i + r + 8) % 4;
      txt(250 + i * 420 + off + 160, 108 + r * 42, ['NVDA ▲', 'AMD ▼', 'INTC ▼', 'MSFT ▲'][k] + ' ' + (o.price && k === 0 ? o.price : (10 + ((i * 7 + r * 3) % 90)).toFixed(2)), 28, k === 0 || k === 3 ? '#7bed9f' : '#ff6b6b');
    }
  }
  X.restore();
};

w2_lab = function(t, o = {}) {
  lab_bg(t, { dim: o.dim || 0 });
};

w2_board = function(t, o = {}) {
  plBg('boardroom', 1, 640, 360, 0, (o.night ? 0.35 : 0) + (o.dim || 0));
  if (o.chart !== false) {
    line(480, 245, 810, 245, 4); line(480, 245, 480, 120, 4);
    txt(645, 102, 'CUDA REVENUE', 26, INK);
    line(482, 242, 806, 242, 4, '#c0392b'); txt(488, 262, '0', 16, '#888', 'left');
  }
};

w2_shop = function(t, o = {}) {
  plBg('pc_shop');
  txt(539, 77, 'GAME SHOP', 34, GOLD);
  const lab = o.gpu ?? 1, shY = [231, 323, 412];
  for (let r = 0; r < 3; r++) {
    const y = shY[r];
    for (let i = 0; i < 7; i++) {
      const x = 265 + i * 78, k = r * 7 + i, u = typeof lab === 'function' ? lab(k, x, y) : lab;
      rr(x, y - 68, 64, 66, 3); fs(W2_BOXC[(k * 5) % 8], 2.5);
      if (u > 0) { X.save(); X.translate(x + 32, y - 34); const sc = easeOutBack(clamp(u)); X.scale(sc, sc); txt(0, 0, 'GPU', 22, '#fff'); X.restore(); }
    }
  }
};
w2_counter = function() {};

w2_track = function(t, o = {}) {
  const sc = o.scroll || 0;
  plBg('race_track');
  for (let i = 0; i < 24; i++) for (let r = 0; r < 2; r++) {
    const x = ((i * 54 + r * 25 - sc * 0.3) % 1360 + 1360) % 1360 - 40, y = 205 + r * 28, b = Math.abs(Math.sin(twos(t) * 6 + i + r)) * 4;
    circ(x, y - b, 10); fs(['#f6f1e6', '#e8c49b', '#f6f1e6'][(i + r) % 3], 2);
    rr(x - 11, y + 8 - b, 22, 16, 6); fs(['#2e86ab', '#c0392b', '#8e44ad', '#16a085'][(i * 3 + r) % 4], 2);
  }
  X.save(); X.globalAlpha = 0.55; X.fillStyle = '#6aa23f'; X.fillRect(-100, 562, 1480, 92); X.restore();
  for (const y of [474, 562, 654]) line(-100, y, 1380, y, 4, '#fff');
  const x = ((-sc) % 520 + 520) % 520 - 200;
  for (let j = 0; j < 4; j++) {
    const xx = x + j * 520 - 320;
    txt(xx, 518, 'VOODOO', 32, 'rgba(255,255,255,.65)');
    txt(xx + 260, 608, 'NVIDIA', 32, 'rgba(255,255,255,.7)');
  }
};

w2_desk = function(t) {
  plBg('desk_topdown', 1, 640, 360, 0, 0.15);
};

ai3_room = function(t, o = {}) {
  plBg('alex_room');
  ai3_snow(t, 250, 92, 260, 230, 26);
  X.save(); X.translate(715, 162); X.rotate(0.05); txt(0, 0, 'U of T', 16, '#fff'); X.restore();
  const scr = o.screen || ((x, y, w, h) => { for (let k = 0; k < 5; k++) line(x + 10, y + 14 + k * 16, x + 26 + ((k * 37 + Math.floor(t * 4) * 13) % (w - 40)), y + 14 + k * 16, 4, '#7fc8ff'); });
  X.save(); X.beginPath(); X.rect(900, 286, 155, 88); X.clip(); scr(900, 286, 155, 88); X.restore();
  glow(975, 330, 320, 'rgba(120,190,255,A)', 0.22 + 0.04 * Math.sin(t * 7));
};

ai3_lab = function(t, o = {}) {
  lab_bg(t);
  if (o.board) { X.save(); o.board(470, 120, 430, 170); X.restore(); }
};

ai3_office = function(t, o = {}) {
  plBg('openai_office');
  rr(530, 48, 220, 58, 8); fs('#ffffff', 3); txt(640, 77, 'OpenAI', 36, INK, 'center', 'Hand');
};

ai3_shop = function(t, o = {}) {
  plBg('pc_shop');
  txt(539, 77, 'PC PARTS', 34, GOLD);
  const st = o.stock ?? 1, shY = [231, 323, 412];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
    const idx = r * 7 + i;
    if (idx < Math.round(st * 21)) ai3_gpuBox(275 + i * 78, shY[r], 62, 74);
  }
};

ai3_street = function(t, o = {}) {
  const m = o.mood || 'day', g = m === 'grey' ? 0.92 : m === 'dark' ? 0.65 : 0;
  ws_plate(0, g);
  const cr = o.arrows ? 1 : m === 'dark' ? 0.5 : 0;
  ws_screen(WS.screenL, t, 'NVDA', cr, 1); ws_screen(WS.screenR, t, 'TECH', cr, 4);
  if (m === 'dark') { X.fillStyle = 'rgba(0,0,0,0.35)'; X.fillRect(0, 0, 1280, 720); }
};

ai3_gamerRoom = function(t, o = {}) {
  plBg('gamer_room');
  X.save(); X.beginPath(); X.rect(976, 286, 136, 78); X.clip();
  X.fillStyle = '#1b3a5a'; X.fillRect(976, 286, 136, 78);
  X.fillStyle = '#3d6b3a'; X.fillRect(976, 336, 136, 30);
  const e = (t * 1.7) % 1;
  circ(1065, 316, 6 + e * 26); X.fillStyle = `rgba(255,170,40,${1 - e})`; X.fill();
  X.restore();
  const fl = 0.22 + 0.1 * Math.sin(t * 13) * Math.sin(t * 3.1);
  glow(1040, 325, 320, 'rgba(110,170,255,A)', fl);
};

ai3_armStreet = function(t, o = {}) {
  plBg('arm_street');
  txt(775, 115, 'ARM', 42, '#e8eef5');
};

r4_hall = function(t) {
  plBg('server_hall');
  for (let d = 0; d < 8; d++) for (const k of [-1, 1]) {
    const s = 1 / (1 + d * 0.28), x = 640 + k * (140 + 360 * s), y = 220 + 260 * s;
    for (let r = 0; r < 4; r++) {
      if (Math.sin(t * 7 + d * 2 + r + k) > 0.1) {
        X.fillStyle = GREEN; X.fillRect(x - 14 * s, y - r * 36 * s, 28 * s, 5 * s);
      }
    }
  }
  for (let i = 0; i < 5; i++) {
    const p = (t * 0.6 + i / 5) % 1;
    X.save(); X.globalAlpha = 0.45 * (1 - p);
    line(420, 140 - p * 60, 860, 140 - p * 60, 2, '#8fd14f');
    X.restore();
  }
};

r4_shop = function(c, o = {}) {
  const t = c.t;
  plBg('shop_street');
  const fl = o.signFlash ? 0.5 + 0.5 * Math.sin(t * 14) : 1;
  X.save(); X.translate(935, 162); X.rotate(-0.04);
  glow(0, 0, 220, 'rgba(118,185,0,A)', 0.35 * fl);
  otxt(0, 0, 'H100', 58, fl > 0.5 ? '#a6e35a' : GREEN, 'center', 8);
  X.restore();
  X.save(); X.beginPath(); X.rect(690, 255, 290, 210); X.clip();
  P('jnow', { x: 830, y: 505, s: 0.48, t, f: -1, pose: o.jpose || 'gesture', eyes: o.jeyes || 'dot', mouth: 'smile' });
  X.restore();
};

f5_news = function(t, dim = 0.45) {
  plBg('newsroom', 1, 640, 360, 0, dim * 0.45);
  for (let i = 0; i < 4; i++) {
    const sx = 270 + i * 245;
    glow(sx, 145, 140, 'rgba(110,150,220,A)', 0.18 + 0.05 * Math.sin(t * 3 + i * 2));
    if (Math.sin(twos(t) * 2 + i) > 0.2) { circ(sx + 70, 105, 5); X.fillStyle = '#e74c3c'; X.fill(); }
  }
};

f5_desk = function(t) {
  plBg('desk_topdown');
};

f5_board = function(t, night = 0, empty = true, people = true) {
  plBg('boardroom', 1, 640, 360, 0, night ? 0.38 : 0);
  if (night) glow(640, 140, 380, 'rgba(255,214,140,A)', 0.28);
  const m = [['suit', { x: 250, look: 0.5 }], ['suit2', { x: 440, look: 0.5 }], ['staff', { x: 840, look: -0.5 }], ['suit', { x: 1030, look: -0.5, seed: 9 }]];
  if (people) {
    seated(m.map(([k, o]) => [k, { ...o, y: 585, s: 1.0, f: 0, mouth: 'flat', eyes: night ? 'down' : 'dot', t, L: [o.x - 32, 498], R: [o.x + 32, 498], elbow: 0.4 }]),
           () => deskTable(180, 1100, 496, '#4a3525'));
  }
};

f5_office = function(t) {
  plBg('open_office');
  rr(1000, 50, 130, 36, 6); fs('#2b2f3a', 3); txt(1065, 69, 'NVIDIA', 22, GREEN);
};

f5_lab = function(t) {
  t1_lab(t, {
    night: 1,
    board: (x, y, s) => {
      X.save(); X.translate(x, y); X.scale(s, s);
      X.globalAlpha = 0.42; txt(0, 0, '30', 140, '#c0392b');
      X.restore();
    },
    secs: 0,
  });
};

// ---------- 2. Standalone views upgraded to painted plates & grid cells ----------
def('cold_2:dennys_ext', c => {
  plBg('st_flat_ext');
  X.save(); X.translate(1005, 162); glow(0, 0, 170, 'rgba(255,210,60,A)', 0.35); txt(0, 0, "DENNY'S", 30, '#c0392b'); X.restore();
  const cx = lerp(-300, 1600, (c.tc / 3) % 1);
  X.save(); X.globalAlpha = 0.85; ell(cx, 635, 120, 18); X.fillStyle = 'rgba(255,240,180,.25)'; X.fill(); X.restore();
  rr(cx - 85, 604, 170, 40, 12); fs('#3a4a6a', 3);
  for (const k of [-50, 50]) { circ(cx + k, 646, 13); fs('#111', 3); }
}, { push: [1.0, 1.05], focus: [640, 420] });

def('a1_kid:brothers', c => {
  plBg('school_low');
  const u = ease(clamp((c.tc - 0.2) / 0.6)), M = [662, 518];
  suitcase(470, 640, 0.6, '#8e6e53'); suitcase(840, 640, 0.52, '#6d8ea0');
  shadowAt(590, 640, 130); shadowAt(740, 640, 110);
  t1_P('bro', { x: 590, y: 640, s: 1.6, f: 0, look: 0.6, t: c.t, mouth: 'smile', R: [lerp(632, M[0] + 4, u), lerp(530, M[1], u)] });
  t1_P('jkid', { x: 740, y: 640, s: 1.6, f: 0, look: -0.7, t: c.t, eyes: u > 0.8 ? 'dot' : 'down', mouth: u > 0.8 ? 'smile' : 'flat', L: [lerp(712, M[0], u), lerp(545, M[1] + 2, u)] });
}, { push: [1.0, 1.05], focus: [660, 480] });

def('a1_teen:chip_desk', c => {
  plBg('engineer_desk');
  const u = clamp(c.tc / 1.9), q = twos(c.t);
  const blocks = [[450, 420, 90, 70], [450, 500, 90, 90], [770, 420, 100, 170], [560, 420, 70, 40], [645, 420, 70, 40], [560, 470, 155, 30], [560, 510, 80, 30], [650, 510, 65, 30]];
  const shown = 3 + u * (blocks.length - 3); let tip = [700, 480];
  const board = () => {
    rr(420, 400, 470, 230, 6); fs('#f7f9fb', 5); rr(436, 410, 448, 210, 3); X.lineWidth = 4; X.strokeStyle = '#2b6cb0'; X.stroke();
    blocks.forEach(([x, y, w, h], i) => {
      const a = clamp(shown - i); if (a <= 0) return;
      X.save(); X.beginPath(); X.rect(x - 4, y - 4, (w + 8) * a, h + 8); X.clip();
      rr(x, y, w, h, 3); fs(i % 2 ? '#cfe3f5' : '#e3f0d6', 3);
      for (let k = 1; k < 3; k++) line(x + 6, y + k * h / 3, x + w - 6, y + k * h / 3, 2, '#7a9cc0');
      X.restore();
      if (a > 0 && a < 1) tip = [x + w * a, y + h / 2];
    });
  };
  board(); const R = [tip[0] + Math.sin(q * 30) * 2, tip[1]];
  t1_P('j93', { x: 640, y: 560, s: 1.1, rise: 0, f: 0, t: c.t, look: 0.2, eyes: 'down', mouth: 'smile', R, L: [600, 470], elbow: 0.4 });
  board(); t1_P('j93', { x: 640, y: 560, s: 1.1, rise: 0, f: 0, t: c.t, look: 0.2, R, L: [600, 470], elbow: 0.4, only: 'arms' });
  X.save(); X.translate(R[0], R[1]); X.rotate(0.5); rr(-5, -50, 10, 50, 3); fs('#2b2f3a', 2); X.restore();
}, { push: [1.0, 1.05], focus: [640, 440] });

def('a1_sega2:sega_tower', c => {
  plBg('tokyo_tower');
  rr(560, 78, 150, 38, 4); fs('#1f4fa0', 3); txt(635, 98, 'SEGA', 26, '#fff');
  const x = lerp(260, 470, clamp(c.tc / 2.6));
  t1_P('j93', { x, y: 660, s: 0.42, f: 1, walk: true, t: c.t, look: 1 });
  tag(260, 160, 'TOKYO', c.since('goes') / 0.35, 44);
}, { push: [1.0, 1.05], focus: [640, 340] });

def('a1_sega2:sega_ots', c => {
  plBg('sega_reverse');
  const k = 1 - ease(clamp((c.tc - 0.1) / 0.5));
  shadowAt(760, 600, 90);
  t1_P('j93', { x: 760, f: 0, t: c.t, pose: 'bow', k: k * 0.8, look: 0, eyes: k > 0.5 ? 'shut' : 'dot', mouth: 'flat' });
  X.fillStyle = '#5c4332'; X.fillRect(-100, 560, 1480, 200); line(-100, 560, 1380, 560, 4);
  t1_back('iri', { x: 300, y: 1000, s: 2.1, rise: 0, t: c.t });
}, { push: [1.0, 1.04], focus: [680, 380] });

def('a2_gpu:old_chips', c => {
  plBg('chip_museum');
  rr(420, 28, 440, 52, 6); fs('#2b2f3a', 3); txt(640, 55, 'CHIP MUSEUM', 32, '#e9e2d0');
  const xs = [265, 640, 1015];
  for (let i = 0; i < 3; i++) {
    const x = xs[i], p = clamp((c.tc - i * 0.25) / 2.6);
    rr(x - 85, 135, 170, 130, 4); fs('#fffdf6', 5); rr(x - 95, 125, 190, 150, 6); X.lineWidth = 8; X.strokeStyle = '#b08d57'; X.stroke();
    X.save(); X.beginPath(); X.rect(x - 81, 139, 162, 122); X.clip(); X.lineWidth = 5; X.strokeStyle = ['#2b6cb0', '#c0392b', '#27ae60'][i]; X.beginPath();
    const pts = [[[-50, 40], [-50, -10], [0, -42], [50, -10], [50, 40], [-50, 40]], [[-60, 34], [-34, 8], [34, 8], [60, 34], [-60, 34]], [[-50, 34], [-18, -34], [18, 25], [50, -25]]][i];
    const n = pts.length - 1, upto = p * n;
    for (let k = 0; k <= Math.floor(upto) && k <= n; k++) { const [px, py] = pts[k]; k ? X.lineTo(x + px, 200 + py) : X.moveTo(x + px, 200 + py); }
    if (upto < n) { const k = Math.floor(upto), f = upto - k, [ax, ay] = pts[k], [bx, by] = pts[k + 1]; X.lineTo(x + lerp(ax, bx, f), 200 + lerp(ay, by, f)); }
    X.stroke(); X.restore();
    chip(x, 385, 0.38, ['#7f8c8d', '#95a5a6', '#a67c52'][i]);
  }
}, { push: [1.0, 1.04], focus: [640, 360] });

def('a2_cuda3:gamer_meh', c => {
  plBg('gamer_room', 1.25, 640, 360, 3, 0.1);
  const s = 1.7, x = 640, y = 330 + 240 * s * 0.84 + 30, q = twos(c.tc), sh = c.since("don't") + 0.2, u = Math.sin(clamp(sh / 0.8) * Math.PI);
  glow(640, 360, 500, 'rgba(120,190,255,A)', 0.25 + 0.08 * Math.sin(c.t * 9));
  const sy = y - 130 * s, pad = (hx, hy) => { if (u < 0.2) { rr(hx - 30, hy - 12, 60, 26, 12); fs('#2b2f3a', 2.5); } };
  P('gamer', { x, y, s, f: 0, rise: 0, t: c.t, eyes: u > 0.3 ? 'shut' : 'dot', mouth: 'flat',
    L: u > 0.05 ? [x - lerp(30, 100, u) * s, sy + lerp(60, -10, u) * s] : [x - 26 * s, sy + 60 * s + Math.sin(q * 14) * 3],
    R: u > 0.05 ? [x + lerp(30, 100, u) * s, sy + lerp(60, -10, u) * s] : [x + 26 * s, sy + 60 * s + Math.cos(q * 13) * 3], holdR: pad });
  if (c.tc < 0.9) { X.save(); X.globalAlpha = clamp((0.9 - c.tc) / 0.3); card(250, 250, 1.4); txt(250, 250, 'CUDA', 24, GOLD); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 360] });

def('a3_alex:uoft', c => {
  plBg('uoft_snow');
  const px = lerp(1100, 740, clamp(c.tc / c.dur));
  shadowAt(px, 610, 70); ai3_hood(px, 610, 0.6, LOOK.alex.col, 0);
  P('alex', { x: px, y: 610, s: 0.6, f: -1, walk: true, t: c.t });
  ai3_snow(c.t, 0, 0, 1280, 720, 110, 0.85);
  tag(640, 580, 'UNIVERSITY OF TORONTO', c.tc / 0.35 - 0.6, 30);
}, { push: [1.0, 1.05], focus: [640, 360] });

def('a3_win:conf', c => {
  plBg('conference_hall');
  txt(640, 155, 'ALEXNET', 48, INK); txt(640, 225, '15% WRONG', 56, '#1e8449');
  const T0 = ai3_wv(c, 'whole') - c.start, rows = [[460, 0.55, 7], [555, 0.72, 6], [690, 0.95, 5]];
  const looks = [['staff', '#5c8a8a', '#4a3826'], ['suit2', '#3d4a5c', '#6b4423'], ['curtis', '#3f6e4a', '#9a7b46'], ['staff2', '#b5838d', '#2a2a2a'], ['suit', '#555b66', '#3a3a3a'], ['gamer', '#2e86ab', '#3a2a1a'], ['white', '#7a8b99', '#d8d8d8']];
  rows.forEach(([y, s, n], r) => {
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * 1280 / n + (r % 2) * 40 - 20, L = looks[(i + r * 3) % 7], turnT = T0 + (2 - r) * 0.25 + rnd(i + r * 9) * 0.5, on = c.tc > turnT;
      if (on) P(L[0], { x, y, s, rise: 0, t: c.t, f: 0, look: 0, eyes: 'wide', mouth: 'o', seed: i + r * 10 });
      else ai3_back(x, y, s, L[1], L[2]);
    }
    rr(-20, y - 70 * s, 1320, 80 * s, 6); fs('#1f2638', 3);
  });
}, { push: [1.0, 1.05], focus: [640, 320] });

def('a3_arm:arm_bldg', c => {
  plBg('arm_tower_low');
  otxt(640, 220, 'ARM', 68, '#ffffff', 'center', 10);
  tag(330, 350, 'BRITISH', ai3_sn(c, 'british') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 300] });

def('a4_chatgpt:crowd_phones', c => {
  plBg('city_crowd');
  const looks = ['staff', 'staff2', 'suit', 'suit2', 'gamer', 'waitress', 'miner', 'bro'];
  const rows = [[460, 0.42, 9, 60], [540, 0.56, 7, 20], [635, 0.7, 6, 90]];
  rows.forEach(([y, s, n, off], r) => {
    for (let i = 0; i < n; i++) {
      const x = off + (i + 0.5) * (1180 - off) / n + (r % 2) * 30, k = looks[(i + r * 3) % looks.length], sh = y - 172 * s * (LOOK[k].s || 1), ss = s * (LOOK[k].s || 1);
      const tap = Math.floor(twos(c.t) * 12 + i + r) % 2 ? 3 : 0; shadowAt(x, y, 90 * ss);
      P(k, { x, y, s, t: c.t + i, eyes: 'down', mouth: (i + r) % 3 ? 'smile' : 'flat', L: [x - 12 * ss, sh + 44 * ss + tap], R: [x + 12 * ss, sh + 44 * ss - tap], seed: i * 7 + r,
        holdR: (hx, hy) => { rr(hx - 14, hy - 30, 22, 36, 4); fs('#2b2f3a', 2); X.fillStyle = 'rgba(160,220,255,.9)'; X.fillRect(hx - 11, hy - 27, 16, 28); } });
      const p = (c.t * 0.7 + rnd(i * 5 + r)) % 1;
      if ((i + r) % 2 === 0) {
        X.save(); X.globalAlpha = 1 - p; const bx = x + 20 * ss, by = sh - 150 * ss - p * 60;
        rr(bx, by, 50, 28, 10); fs('#fff', 2); for (let d = 0; d < 3; d++) { circ(bx + 13 + d * 12, by + 14, 3); fs(INK, 0); }
        X.restore();
      }
    }
  });
  const v = Math.round(100000000 * ease(clamp(c.since('hundred') / 1.3)));
  rr(60, 40, 400, 70, 12); fs('rgba(12,16,22,.86)', 3); txt(90, 76, 'USERS ' + v.toLocaleString('en-US'), 36, '#fff', 'left');
}, { push: [1.0, 1.05], focus: [640, 420] });

def('a4_h100:bank_counter', c => {
  plBg('bank_hall');
  P('suit2', { x: 960, y: 590, s: 0.9, f: -1, t: c.t, eyes: c.since('chips') > 0 ? 'wide' : 'dot', mouth: 'flat', seed: 4 });
  const cu = ease(clamp(c.since('chips') / 0.9)), cx = lerp(600, 810, cu);
  chip(cx, 412, 0.32);
  const lu = ease(clamp(c.since('loans') / 0.7)); if (lu > 0) cash(lerp(880, 680, lu), 424, 3);
  P('gamer', { x: 470, y: 600, s: 0.95, f: 1, t: c.t, R: [Math.min(cx - 12, 548), 418], mouth: lu > 0.5 ? 'smile' : 'flat', eyes: 'dot' });
  shadowAt(470, 600, 100);
  if (lu > 0) tag(740, 320, 'LOAN', c.since('loans') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [680, 420] });

def('a4_h100:vault_card', c => {
  plBg('bank_vault');
  ell(725, 438, 110, 26); fs('#b0263a', 3); ell(725, 430, 86, 18); fs('#c93a4c', 2.5);
  const g = clamp(c.since('card') / 0.4);
  glow(725, 385, 250, 'rgba(255,240,180,A)', 0.25 + 0.35 * g);
  card(725, 395 - 6 * Math.sin(c.t * 2), 1.35, -0.05);
  glint(790, 375, 1 + g, c.t);
  const hu = c.since('instead'), back = c.since('house');
  let hx = lerp(-80, 310, ease(clamp(hu / 1.0)));
  if (back > 0) hx = lerp(310, 120, easeOutBack(clamp(back / 0.5)) * 0.9 + 0.1 * clamp(back / 0.5));
  const hop = Math.abs(Math.sin(c.t * 9)) * 16 * (back > 0 && back < 0.5 ? 2 : 1);
  X.save(); X.translate(hx, 610 - hop); X.rotate(back > 0 && back < 0.5 ? -0.25 : 0);
  rr(-40, -70, 80, 70, 4); fs('#f3e6c4', 3); poly([[-52, -68], [0, -112], [52, -68]]); fs('#c0392b', 3); rr(-12, -36, 24, 36, 3); fs('#7a4a2a', 2.5);
  X.restore(); shadowAt(hx, 610, 90);
  if (back > 0) { X.save(); X.translate(450, 610); line(0, 0, 0, -150, 6, '#c9a227'); rr(-70, -230, 140, 90, 10); fs('#c0392b', 4); txt(0, -186, 'NO', 46, '#fff'); X.restore(); }
}, { push: [1.0, 1.05], focus: [640, 420] });

def('a4_tsmc:no_factory', c => {
  plBg('nvidia_hq');
  rr(530, 210, 220, 50, 8); fs('#0b0d12', 3); txt(640, 236, 'NVIDIA', 34, GREEN);
  const m = c.since('manufacture');
  if (m > 0) {
    X.save(); X.setLineDash([10, 8]);
    for (const x of [480, 800]) { rr(x - 24, 90, 48, 95, 2); X.lineWidth = 3; X.strokeStyle = '#3b4250'; X.stroke(); }
    X.restore();
    for (const x of [480, 800]) {
      const u = clamp((m - 0.3) / 0.25);
      line(x - 30, 100, lerp(x - 30, x + 30, u), lerp(100, 175, u), 7, '#c0392b');
      line(x + 30, 100, lerp(x + 30, x - 30, u), lerp(100, 175, u), 7, '#c0392b');
    }
    const qu = easeOutBack(clamp((m - 0.5) / 0.4));
    if (qu > 0) { X.save(); X.translate(640, 115 + Math.sin(c.t * 4) * 6); X.scale(qu, qu); otxt(0, 0, '?', 105, GOLD); X.restore(); }
  }
  const d = c.since('draws');
  for (let i = 0; i < 4; i++) {
    const p = clamp((d - i * 0.18) / 1.0); if (p <= 0) continue;
    const x = lerp(850, 1230, p), y = lerp(390, 290 - i * 30, p) - Math.sin(p * Math.PI) * 60;
    X.save(); X.translate(x, y); X.rotate(-0.2 + Math.sin(c.t * 5 + i) * 0.1);
    rr(-36, -24, 72, 48, 3); fs('#2c5aa0', 2.5); rr(-14, -10, 28, 20, 2); X.lineWidth = 2; X.strokeStyle = '#e8f1ff'; X.stroke();
    X.restore();
  }
}, { push: [1.0, 1.05], focus: [640, 340] });

def('a4_tsmc:boy_shore', c => {
  plBg('taiwan_shore');
  const on = clamp(c.since('now') / 0.3);
  if (on > 0) glow(870, 355, 220, 'rgba(255,226,138,A)', 0.45 * on);
  const f = clamp(c.tc / 0.6);
  X.save(); X.globalAlpha = 0.6 * f; X.filter = 'sepia(0.85)';
  ell(360, 480, 190, 175); X.fillStyle = 'rgba(255,245,225,.35)'; X.fill();
  suitcase(300, 600, 0.55, '#8a5a33');
  P('jkid', { x: 360, y: 600, s: 1.1, f: -1, t: c.t, R: [302, 540], eyes: 'dot', mouth: 'flat', look: -0.6 });
  X.restore();
}, { push: [1.0, 1.05], focus: [640, 400] });

def('a4_trillions:arena', c => {
  plBg('keynote_arena');
  const fill = ease(clamp(c.tc / 2.0));
  for (let r = 0; r < 5; r++) {
    const y = 415 - r * 38, w = 520 + r * 120, n = 22 + r * 5;
    for (let i = 0; i < n; i++) {
      if (rnd(i + r * 50) > fill * 1.1) continue;
      const a = Math.PI + (i + 0.5) / n * Math.PI, x = 640 + Math.cos(a) * w, yy = 520 + Math.sin(a) * (150 + r * 36);
      if (yy > 475 || (x > 950 && yy < 130)) continue;
      if ((i * 7 + r) % 9 === 0 && Math.sin(c.t * 9 + i) > 0.55) glow(x, yy, 18, 'rgba(255,255,255,A)', 0.85);
    }
  }
  const w = c.since('Jensen'), jx = lerp(330, 640, ease(clamp(w / 1.8))), walking = w > 0 && w < 1.8;
  X.save(); X.globalAlpha = 0.14; X.fillStyle = '#fff';
  poly([[jx - 20, -20], [jx + 20, -20], [jx + 115, 560], [jx - 115, 560]]); X.fill(); X.restore();
  ell(jx, 560, 105, 14); X.fillStyle = 'rgba(255,255,255,.16)'; X.fill();
  if (w > 0) {
    shadowAt(jx, 560, 75);
    P('jnow', { x: jx, y: 560, s: 0.65, f: walking ? 1 : 0, walk: walking, t: c.t, pose: walking ? 'stand' : 'wave', mouth: 'smile' });
    if (c.since('leather') > 0) glint(jx - 10, 560 - 120 * 0.65, 0.9, c.t);
  }
}, { push: [1.0, 1.05], focus: [640, 420] });

def('a4_trillions:rock', c => {
  plBg('keynote_arena', 1.35, 640, 380, 2, 0.15);
  for (let i = 0; i < 5; i++) {
    X.save(); X.globalAlpha = 0.1; X.fillStyle = '#fff';
    const x = 120 + i * 260 + Math.sin(c.t + i) * 60;
    poly([[x - 20, -40], [x + 20, -40], [x + 200, 720], [x - 200, 720]]); X.fill(); X.restore();
  }
  const r = c.since('rock'), up = easeOutBack(clamp(r / 0.25)), s = 1.6, x = 560, y = 780, sh = y - 172 * s;
  glow(x, 380, 420, 'rgba(255,250,220,A)', 0.35); if (r > 0) glow(x, 300, 460, 'rgba(118,185,0,A)', 0.35);
  P('jnow', { x, y, s, t: c.t, f: 0, mouth: 'smile', eyes: r > 0 ? 'shut' : 'dot', R: [lerp(x + 60, x + 170, up), lerp(sh + 110, sh - 150, up)], L: [x - 50, sh + 120] });
  if (r > 0 && r < 0.6) glint(x + 150, sh - 70, 1.5, c.t);
  const pu = ease(clamp(c.since('like') / 0.6));
  for (let i = 0; i < 9; i++) {
    const hx = 40 + i * 150 + (i % 2) * 30, hy = 760 - (i % 3) * 14;
    circ(hx, hy - 40, 52); X.fillStyle = '#16181f'; X.fill();
    const py = lerp(780, 600 - (i % 3) * 30, pu);
    line(hx + 40, hy, hx + 44, py + 20, 14, '#16181f');
    rr(hx + 26, py - 30, 36, 56, 6); fs('#2b2f3a', 2);
    X.fillStyle = 'rgba(200,240,255,.95)'; X.fillRect(hx + 31, py - 25, 26, 44);
    if (pu > 0.5) glow(hx + 44, py, 50, 'rgba(200,240,255,A)', 0.4);
  }
}, { push: [1.0, 1.05], focus: [600, 420] });

def('a5_report:megaspeed', c => {
  plBg('megaspeed_bldg');
  rr(500, 195, 280, 48, 8); fs('#20242f', 3); txt(640, 220, 'MEGASPEED', 30, '#e8eef5');
  const u = ease(clamp(c.since('buys') / 1.0)), bx = lerp(1360, 640, u), gone = clamp(c.since('buys') / 1.0 - 1.1);
  if (gone < 1) {
    X.save(); X.globalAlpha = 1 - gone;
    rr(bx - 60, 505, 120, 80, 4); fs('#c79a6b', 3);
    rr(bx - 46, 523, 92, 30, 3); fs('#20242f', 2); txt(bx, 539, 'NVIDIA', 20, GREEN);
    shadowAt(bx, 587, 130); X.restore();
  }
  f5_sil(260, 600, 1.05, 'long', c.t);
  tag(260, 210, 'EXECUTIVE', c.since('executive') / 0.35, 28);
  tag(640, 430, 'BUYS NVIDIA CHIPS', c.since('chips') / 0.35, 24);
}, { push: [1.0, 1.04], focus: [640, 380] });

def('a5_report:intel', c => {
  plBg('intel_door');
  rr(530, 255, 220, 48, 4); fs('#e9eef2', 3); txt(640, 280, 'US INTELLIGENCE', 24, INK);
  const fl = 0.35 + 0.2 * Math.sin(c.t * 7) * Math.sin(c.t * 2.3);
  X.fillStyle = `rgba(255,236,170,${fl})`; X.fillRect(545, 512, 190, 5);
  const q = easeOutBack(clamp((c.tc - 0.3) / 0.4)), wob = Math.sin(twos(c.t) * 3) * 0.08;
  X.save(); X.translate(640, 370); X.rotate(wob); X.scale(q, q); otxt(0, 0, '?', 140, GOLD, 'center', 12); X.restore();
  tag(1000, 330, 'SUSPICION', c.since('suspects') / 0.35, 40, F5_RED);
  tag(290, 330, 'NOT PROVEN', c.since('china') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 360] });

def('end_booth:pullback', c => {
  plBg('san_jose_night');
  const cx = lerp(-300, 1600, (c.tc / 2.6) % 1);
  ell(cx, 635, 110, 18); X.fillStyle = 'rgba(255,240,180,.2)'; X.fill();
  rr(cx - 80, 608, 160, 38, 12); fs('#3a4a6a', 3);
  for (const k of [-48, 48]) { circ(cx + k, 648, 12); fs('#111', 3); }
}, { push: [1.14, 1.0], focus: [560, 460] });

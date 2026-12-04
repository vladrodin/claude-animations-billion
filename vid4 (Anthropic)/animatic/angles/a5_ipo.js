// a5_ipo.js (prefix ip_): Act V, the price tag. Shots a5_books, a5_votes, a5_ipo, a5_open, a5_close, a5_today.
// Places: trading floor (BG.trading) for the analysts/bankers, boardroom (BG.boardroom) for the votes, the Times Square tower (BG.tower:
// night for a5_ipo, day for a5_open/a5_close, grey for a5_today) with the $83 sticker at TOWER.glass, the SF plaza (BG.sfstreet + officeDoor),
// the 2020 lab (BG.lab) for the flashback. Neutral: the protest and the record debut get the same weight.

// ---------- extra looks (unnamed people only; keys prefixed ip_) ----------
Object.assign(LOOK, {
  ip_bank2: { hair: 'bob', hairCol: '#4a3826', col: '#2b3040', col2: '#ffffff' },
  ip_bank3: { hair: 'default', hairCol: '#8a8a8a', col: '#33384a', col2: '#ffffff' },
  ip_an3: { hair: 'curly', hairCol: '#3a2a20', col: '#6a5a7a', col2: '#ffffff' },
  ip_pr3: { hair: 'side', hairCol: '#c9a060', col: '#d08a3a', col2: '#f5e8d8' },
  ip_pr4: { hair: 'curly', hairCol: '#2a2118', col: '#4a6a9a', col2: '#e8eef6' },
  ip_pr5: { hair: 'bob', hairCol: '#9a4a2a', col: '#7a8a4a', col2: '#eef0e0' },
  ip_pr6: { hair: 'default', hairCol: '#6b6b6b', col: '#9a5a7a', col2: '#f3e3ec' },
  ip_ac1: { hair: 'side', hairCol: '#d0d0d0', glasses: 1, col: '#6b5a4a', col2: '#efe8de' },
  ip_ac2: { hair: 'bob', hairCol: '#3a2a20', col: '#5a6b7a', col2: '#eef2f6' },
  ip_ac3: { hair: 'curly', hairCol: '#555', glasses: 1, col: '#7a4a4a', col2: '#f3e6e6' },
  ip_ac4: { hair: 'default', hairCol: '#8a6a4a', col: '#4a6a5a', col2: '#e6efe9' },
});
const ip_PROT = ['protester1', 'protester2', 'ip_pr3', 'ip_pr4', 'ip_pr5', 'ip_pr6', 'protester1', 'ip_pr4', 'protester2'];
const ip_ACAD = ['researcher', 'ip_ac1', 'ip_ac2', 'ip_ac3', 'ip_ac4'];
const ip_F26 = FOUNDERS.map(k => k === 'dario' ? 'dario26' : k);

// ---------- helpers ----------
// draw fn in screen units (ignores the engine's push/zoom), for tags that must stay crisp and in place
function ip_scr(fn) { X.save(); X.setTransform(SC, 0, 0, SC, 0, 0); fn(); X.restore(); }
// a zoomed sub-camera: world point (px,py) lands at screen (sx,sy), zoom z
function ip_cam(z, px, py, sx, sy, fn) { X.save(); X.translate(sx, sy); X.scale(z, z); X.translate(-px, -py); fn(); X.restore(); }
// a blurred backdrop drawn by fn
function ip_blur(b, fn) { X.save(); X.filter = `blur(${b}px)`; fn(); X.restore(); X.filter = 'none'; }
// inserts on a desk: the trading floor out of focus, a wooden desk top from y=dy
function ip_desk(t, dy = 430, plate = 'exchange_floor') { plBg(plate, 1.5, 640, 300, 7, 0.12, 640, 230);
  const g = X.createLinearGradient(0, dy, 0, 720); g.addColorStop(0, '#a87650'); g.addColorStop(1, '#7d5434'); X.fillStyle = g; X.fillRect(-200, dy, 1680, 520);
  line(-200, dy, 1480, dy, 3); line(-200, dy + 6, 1480, dy + 6, 2, 'rgba(255,230,190,.35)'); }
// the prospectus, closed (thick book)
function ip_book(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-160, -200, 330, 420, 8); fs('#e9e3d3', 3); for (let i = 0; i < 6; i++) line(-150 + i * 2, 214 - i * 3, 160, 214 - i * 3, 1.5, '#b8b0a0');
  rr(-170, -214, 330, 414, 8); fs('#3a4252', 4); rr(-150, -194, 290, 374, 4); fs(null, 2);
  txt(-5, -120, 'ANTHROPIC', 40, '#fff'); line(-110, -84, 100, -84, 3, '#c9b48a'); txt(-5, -40, 'PROSPECTUS', 34, '#e8dcc0'); txt(-5, 140, 'IPO FILING', 22, '#9aa3ad');
  X.restore(); }
// the open prospectus: two pages, SALES (left) and LOSS (right). o.sales/o.loss 0..1 fill the columns
function ip_spread(x, y, s = 1, o = {}) { X.save(); X.translate(x, y); X.scale(s, s);
  rr(-350, -215, 700, 440, 8); fs('#3a4252', 3);
  for (const k of [-1, 1]) { rr(k < 0 ? -336 : 4, -205, 332, 420, 4); fs('#fbf7ee', 2.5); }
  line(0, -205, 0, 215, 3, '#c9c0ad');
  const col = (cx, head, total, sub, u, red) => {
    txt(cx, -160, head, 40, red ? '#a02a20' : '#2d5a3a'); line(cx - 120, -132, cx + 120, -132, 3, red ? '#a02a20' : '#2d5a3a');
    for (let i = 0; i < 5; i++) { const k = clamp(u * 7 - i); if (k > 0) line(cx - 120, -96 + i * 30, cx - 120 + (200 - (i % 3) * 40) * k, -96 + i * 30, 5, '#b6bcc6'); }
    const k2 = clamp(u * 7 - 5); if (k2 > 0) { line(cx - 130, 66, cx + 130, 66, 3); X.save(); X.beginPath(); X.rect(cx - 160, 70, 320 * k2, 90); X.clip();
      txt(cx, 112, total, 64, red ? '#c0392b' : INK); X.restore(); if (sub && k2 >= 1) txt(cx, 170, sub, 24, '#555'); } };
  col(-170, 'SALES', '$33.24B', 'NINE MONTHS', o.sales ?? 0, 0);
  if (o.only !== 'sales') col(170, 'LOSS', '-$104B', '', o.loss ?? 0, 1);
  X.restore(); }
// an easel with a chart board; draw(x0,y0,w,h) draws on the board
function ip_easel(x, s, draw) { const w = 420 * s, h = 300 * s, x0 = x - w / 2, y0 = 610 - 160 * s - h;
  line(x - w * 0.42, 612, x - w * 0.3, y0 + 20, 8 * s, '#6b5a3a'); line(x + w * 0.42, 612, x + w * 0.3, y0 + 20, 8 * s, '#6b5a3a'); line(x, 600, x, y0 + h, 7 * s, '#5a4a30');
  rr(x0, y0, w, h, 6); fs('#fdfdfb', 4); rr(x0 - 6, y0 + h, w + 12, 12 * s, 3); fs('#8a7a5a', 2.5); if (draw) draw(x0, y0, w, h); }
// the loss bar: zero line at y0, ink part (solid red) and pencil part (grey hatch). rub = 0..1 how faint the pencil part is
function ip_lossBar(cx, y0, w, inkH, penH, t = 0, rub = 0) {
  rr(cx - w / 2, y0, w, inkH, 2); fs('#c0392b', 3);
  X.save(); X.globalAlpha = 1 - 0.45 * clamp(rub); X.setLineDash([10, 7]); X.strokeStyle = '#6f747c'; X.lineWidth = 3; X.strokeRect(cx - w / 2, y0 + inkH, w, penH); X.setLineDash([]);
  X.beginPath(); X.rect(cx - w / 2, y0 + inkH, w, penH); X.clip();
  for (let i = -20; i < 40; i++) { const yy = y0 + inkH + i * 16; line(cx - w / 2 - 4, yy + w * 0.5, cx + w / 2 + 4, yy - w * 0.5 + Math.sin(i * 1.7) * 3, 2.2, 'rgba(90,95,105,.75)'); }
  X.restore(); }
function ip_iou(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-80, -50, 160, 100, 4); fs('#fffdf3', 3);
  txt(-40, -8, 'IOU', 40, '#2b3a6b', 'center', 'Hand'); line(10, -14, 66, -14, 2.5, '#9aa3ad'); line(10, 4, 60, 4, 2.5, '#9aa3ad'); line(-60, 30, 60, 30, 2.5, '#9aa3ad'); X.restore(); }
// a stack of n IOU slips, bottom at (x,y)
function ip_iouStack(x, y, n, s = 1) { for (let i = 0; i < n; i++) { const r = (rnd(i * 3.1) - 0.5) * 0.12, dx = (rnd(i * 5.3) - 0.5) * 14; X.save(); X.translate(x + dx * s, y - i * 13 * s); X.rotate(r); X.scale(s, s); rr(-80, -12, 160, 24, 3); fs('#fffdf3', 2.5); txt(-50, 0, 'IOU', 16, '#2b3a6b', 'center', 'Hand'); X.restore(); } }
// a small upright meter (VALUE), frac 0..1
function ip_meter(x, y, s = 1, frac = 0, label = 'VALUE') { X.save(); X.translate(x, y); X.scale(s, s); rr(-34, -260, 68, 270, 30); fs('#e9edf2', 3.5);
  const h = 230 * clamp(frac); rr(-18, -12 - h, 36, h + 8, 14); X.fillStyle = '#3ecf6e'; X.fill(); for (let i = 1; i < 6; i++) line(14, -12 - i * 40, 30, -12 - i * 40, 3);
  circ(0, 0, 30); fs('#3ecf6e', 3.5); txt(0, 50, label, 26, INK); X.restore(); }
function ip_ledger(x, y, s, costU) { X.save(); X.translate(x, y); X.scale(s, s); rr(-320, -190, 640, 380, 8); fs('#2f4a3a', 3);
  for (const k of [-1, 1]) { rr(k < 0 ? -308 : 4, -180, 304, 360, 3); fs('#f6f0dc', 2); } line(0, -180, 0, 180, 3, '#c9c0ad');
  for (let i = 0; i < 9; i++) line(-300, -130 + i * 36, 300, -130 + i * 36, 1.5, '#b8cde0'); line(-200, -180, -200, 180, 2, '#e0a0a0');
  txt(-250, -112, 'SALES', 22, '#2d5a3a', 'center'); line(-190, -112, -40, -112, 6, '#7fb069');
  txt(-250, -40, 'WAGES', 22, INK, 'center'); line(-190, -40, -100, -40, 6, '#9aa3ad');
  txt(-250, 32, 'COST', 30, '#a02a20', 'center'); const L = 470 * clamp(costU); if (L > 2) { rr(-190, 20, L, 24, 6); fs('#c0392b', 2.5); }
  X.restore(); }
// the ballot box on the boardroom table: bottom centre (x,y). fill = grey part (buyers), gold = gold part (founders), both 0..1 of the window
function ip_ballot(x, y, s = 1, grey = 0, gold = 0) { X.save(); X.translate(x, y); X.scale(s, s);
  rr(-95, -160, 190, 160, 6); fs('#7a5a3a', 3.5); rr(-75, -130, 150, 104, 4); fs('#dfe9ee', 3);
  const H = 100, gH = H * clamp(grey), oH = H * clamp(gold); if (gH > 0) { rr(-73, -28 - gH, 146, gH, 2); X.fillStyle = '#9aa3ad'; X.fill(); }
  if (oH > 0) { rr(-73, -28 - gH - oH, 146, oH, 2); X.fillStyle = '#f2d060'; X.fill(); }
  line(-73, -78, 73, -78, 2, 'rgba(192,57,43,.7)'); rr(-75, -130, 150, 104, 4); fs(null, 3);
  rr(-105, -172, 210, 18, 4); fs('#8a6a4a', 3); rr(-40, -167, 80, 7, 3); fs(INK, 0); txt(0, -12, 'VOTES', 18, '#f1e6c8'); X.restore(); }
function ip_greyShare(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-16, -11, 32, 22, 3); fs('#c9cdd4', 2.5); line(-9, -2, 9, -2, 2, '#7a8494'); line(-9, 4, 5, 4, 2, '#7a8494'); X.restore(); }
// a placard on a stick, hand at (x,y): board above
function ip_placard(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); line(0, 10, 0, -120, 7, '#8a6a3a');
  rr(-110, -230, 220, 120, 6); fs('#fbf7ee', 3.5); txt(0, -192, 'BAN AI THAT', 34, '#a02a20'); txt(0, -148, 'BUILDS AI', 34, '#a02a20'); X.restore(); }
// a cart of share certificates (pushed from the left end)
function ip_certCart(x, y, s = 1, dir = 1) { X.save(); X.translate(x, y); X.scale(s * dir, s); rr(-130, -44, 260, 22, 4); fs('#7d848f', 3); for (const k of [-95, 95]) { circ(k, -10, 14); fs('#2b2f3a', 3); }
  line(-130, -44, -160, -140, 6, '#7d848f'); for (let c = 0; c < 3; c++) for (let r = 0; r < 6; r++) { rr(-115 + c * 78, -64 - r * 18, 72, 18, 2); fs(r % 2 ? '#eef1e4' : '#e4e8d8', 2); }
  X.restore(); }
function ip_cashBundle(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-38, -15, 76, 30, 3); fs('#7fb069', 2.5); rr(-8, -15, 16, 30, 0); fs('#e8e2d3', 1.5); X.restore(); }
// a sell slip
function ip_slip(x, y, s = 1, rot = 0, stampU = -1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-75, -110, 150, 220, 4); fs('#fbfaf6', 3);
  rr(-75, -110, 150, 40, 4); fs('#c0392b', 3); txt(0, -89, 'SELL', 26, '#fff'); txt(0, -36, '3,378,378', 28, INK); txt(0, -4, 'SHARES', 22, '#3a3f4a');
  for (let i = 0; i < 3; i++) line(-55, 34 + i * 20, 55 - i * 16, 34 + i * 20, 3, '#b6bcc6'); X.restore(); }
// a big cream hand (forearm from off-screen); tip at (x,y), arm from direction ang (radians), s scale
function ip_hand(x, y, s = 1, ang = 0.6, pen = 0) { X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  rr(30, -32, 700, 64, 30); fs('#3d4a5c', 4); rr(20, -36, 30, 72, 10); fs('#e8eef4', 3);
  if (pen) { line(-70, 10, 10, -6, 9, '#2b2f3a'); line(-70, 10, -84, 13, 4, INK); }
  ell(-12, 0, 44, 36); fs(FIG.HEAD, 3.5); ell(-40, 22, 18, 11, 0.4); fs(FIG.HEAD, 3); X.restore(); }
// a pen on its own (no hand), tip at (x,y)
function ip_pen(x, y, s = 1, rot = -0.6) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); poly([[0, 0], [-7, -22], [7, -22]]); fs('#e8cba0', 2.5); circ(0, -2, 3); fs(INK, 0);
  rr(-9, -150, 18, 130, 5); fs('#2b2f3a', 3); rr(-9, -150, 18, 30, 5); fs('#c9a24a', 2.5); X.restore(); }
// gold sparkle
function ip_glint(x, y, s, t) { const k = 0.6 + 0.4 * Math.sin(t * 7); X.save(); X.translate(x, y); X.rotate(t * 0.8); X.scale(s * k, s * k); X.beginPath();
  for (let i = 0; i < 8; i++) { const r = i % 2 ? 6 : 22, a = i * Math.PI / 4; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); X.fillStyle = 'rgba(255,255,255,.95)'; X.fill(); X.restore(); }
// the seated academics' hall (plain room, rows of desks)
function ip_hallRows(t, sel) { wallRoom('#ddd6c8', '#a89c86', 600); rr(-200, 40, 1680, 16, 0); fs('#c9bfae', 0);
  const rows = [[395, 0.5, [330, 490, 650, 810, 970]], [495, 0.62, [260, 450, 640, 830, 1020]], [612, 0.76, [350, 560, 770, 980]]];
  let n = 0; for (const [y, s, xs] of rows) { const list = xs.map((x, i) => { const id = n++, on = sel(id); return [ip_ACAD[(id * 2 + 1) % 5], { x, y, s, t, f: 0, eyes: 'down', mouth: 'flat', pose: 'write', R: [x + 18 * s + (on ? Math.sin(twos(t) * 30) * 10 * s : 0), y - 84 * s], elbow: 0.4 }]; });
    seated(list, () => { rr(xs[0] - 120 * s, y - 80 * s, xs[xs.length - 1] - xs[0] + 240 * s, 14 * s, 3); fs('#b8925f', 2.5); rr(xs[0] - 110 * s, y - 66 * s, xs[xs.length - 1] - xs[0] + 220 * s, 66 * s + 2, 3); fs('#9a744a', 2.5);
      for (const x of xs) { X.save(); X.translate(x + 14 * s, y - 80 * s); X.scale(1, 0.35); rr(-30 * s, -40 * s, 60 * s, 80 * s, 2); fs('#fbf7ee', 1.5); X.restore(); } }); }
}
// the statement scroll: top at y, unrolled length len (px), sig 0..1 = signatures filled
function ip_scroll(x, y, w, len, sig, t) { X.save(); rr(x - w / 2, y, w, len, 3); fs('#fbf7ee', 3); X.beginPath(); X.rect(x - w / 2, y, w, len); X.clip();
  txt(x, y + 40, 'STATEMENT', 38, INK); line(x - w / 2 + 40, y + 70, x + w / 2 - 40, y + 70, 2);
  for (let i = 0; i < 7; i++) line(x - w / 2 + 40, y + 100 + i * 24, x + w / 2 - 40 - (i % 3) * 50, y + 100 + i * 24, 4, '#b6bcc6');
  txt(x - w / 2 + 40, y + 290, 'SIGNED:', 20, '#555', 'left');
  const N = Math.round(90 * clamp(sig)); for (let i = 0; i < N; i++) { const c = i % 10, r = Math.floor(i / 10), sx = x - w / 2 + 50 + c * (w - 80) / 10, sy = y + 320 + r * 24;
    X.beginPath(); for (let k = 0; k <= 8; k++) { const xx = sx + k * 4.2, yy = sy + Math.sin(k * 1.9 + i) * 5; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 2; X.strokeStyle = '#2b3a6b'; X.stroke(); }
  X.restore(); ell(x, y + len, w / 2 + 14, 16); fs('#efe8d6', 3); }
// tower with the sticker (peel) and optional board text, at mood
// the tower's curved screen redrawn over the kit's one: ticker words fade out before the screen ends (never clipped); blank = no words
function ip_screen(t, blank = 0, half = 300) { const [sx, sy, sw, sh] = TOWER.screen; X.save(); X.beginPath(); X.moveTo(sx - 40, sy); X.quadraticCurveTo(640, sy - 34, sx + sw + 40, sy); X.lineTo(sx + sw + 40, sy + sh); X.quadraticCurveTo(640, sy + sh - 34, sx - 40, sy + sh); X.closePath(); fs('#0e1220', 4); X.clip();
  if (!blank) { const off = t * 90 % 400; for (let i = 0; i < 6; i++) { const xx = sx - 40 + i * 200 - off + 200, a = clamp((half - Math.abs(xx - 640)) / 90); if (a < 0.05) continue;
    X.globalAlpha = a; txt(xx, sy + sh / 2 - 6, ['ANT ▲', 'TECH', 'NASDAQ', 'IPO', 'ANT', 'MKT ▲'][i], 34, i % 2 ? '#ffffff' : '#7bed9f'); X.globalAlpha = 1; } }
  else for (let i = 0; i < 3; i++) { const xx = 300 + ((t * 120 + i * 260) % 760); rr(xx - 60, sy + sh / 2 - 8, 120, 10, 5); X.fillStyle = 'rgba(123,237,159,.25)'; X.fill(); }
  X.restore(); glow(640, sy + sh / 2, 420, 'rgba(120,200,255,A)', 0.12); }
function ip_towerBg(t, mood, half = 220) { BG.tower(t, { mood }); ip_screen(t, half === 0, half); }
function ip_tower(t, mood, board, u = 1, col = GOLD, peel = 0, half = 300) { BG.tower(t, { mood }); ip_screen(t, half === 0, half); if (board != null) towerBoard(board, u, col); if (peel != null) sticker83(...TOWER.glass, 0.8, peel); }
// a person pushing a cart along the pavement
function ip_pusher(look, x, y, s, dir, t) { P(look, { x, y, s, f: dir, t, walk: true, pose: 'push', eyes: 'dot', mouth: 'flat' }); }

// =====================================================================================================================
// a5_books — the books open (trading floor, inserts on a desk; analysts = analyst, analyst2)
// =====================================================================================================================
def('a5_books:prospectus', c => {           // the prospectus thuds onto the desk on "filing"; tag OCTOBER 26, 2026
  ip_desk(c.t); mug(1010, 520, 1.6, c.t); X.save(); X.translate(220, 470); X.scale(1, 0.4); circ(0, 0, 60); X.restore();
  const land = c.w('filing') + 0.15, k = clamp((c.t - (land - 0.45)) / 0.45), y = lerp(-320, 455, k * k), sq = c.t > land ? Math.exp(-(c.t - land) * 9) : 0;
  shadowAt(640, 650, 380 * (0.5 + 0.5 * k), 0.3 * k);
  X.save(); X.translate(640, y + 200); X.scale(1 + sq * 0.04, 1 - sq * 0.06); X.translate(-640, -(y + 200)); ip_book(640, y - 10, 0.95, -0.03); X.restore();
  if (c.t > land && c.t < land + 0.5) { const p = (c.t - land) / 0.5; for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 9; circ(640 + Math.cos(a) * (360 + p * 90), 650 + Math.sin(a) * 30 * p, 14 * (1 - p)); X.fillStyle = 'rgba(240,230,210,.8)'; X.fill(); } }
  tag(300, 150, 'OCTOBER 26, 2026', c.tc / 0.35 - 0.3, 34);
}, { push: [1, 1.03], focus: [640, 420] });

def('a5_books:book_open', c => {            // the cover swings open on "open"
  ip_desk(c.t, 470); const k = ease(clamp((c.t - c.w('open') + 0.25) / 0.55)), sx = 640;
  const W = 330 * 0.95, cw = W * Math.cos(Math.PI * k); X.save(); X.beginPath(); X.rect(sx - Math.max(0, -cw) - (cw < 0 ? 20 : 0), 0, 1280, 720); X.clip(); ip_spread(640, 380, 0.95, {}); X.restore();
  if (cw > 0) { rr(sx, 175, cw, 410, 6); fs('#3a4252', 4); if (cw > 200) { X.save(); X.beginPath(); X.rect(sx, 175, cw, 410); X.clip(); txt(sx + cw / 2, 250, 'ANTHROPIC', 36, '#fff'); txt(sx + cw / 2, 320, 'PROSPECTUS', 30, '#e8dcc0'); X.restore(); } }
  else if (k < 0.97) { rr(sx + cw, 175, -cw, 410, 6); fs('#fbf7ee', 3); }
}, { push: [1.05, 1.12], focus: [640, 380] });

def('a5_books:calendar_9', c => {           // nine calendar pages fan out: JAN to SEP 2026
  ip_desk(c.t, 520); const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP'], t0 = c.w('nine') - 0.15;
  for (let i = 0; i < 9; i++) { const k = easeOutBack(clamp((c.t - t0 - i * 0.12) / 0.35)), a = (i - 4) * 0.14 * k, px = 640 + Math.sin(a) * 520 * k * 0.9, py = 640 - Math.cos(a) * 330 + (1 - k) * 40;
    X.save(); X.translate(px, py); X.rotate(a); rr(-62, -80, 124, 160, 6); fs('#f4efe2', 3); rr(-62, -80, 124, 44, 6); fs('#c0392b', 3); txt(0, -58, M[i], 30, '#fff'); txt(0, 10, '2026', 30, INK);
      for (let r = 0; r < 3; r++) line(-44, 42 + r * 12, 44, 42 + r * 12, 2, '#c9c2ae'); X.restore(); }
  tag(640, 590, 'JAN TO SEP 2026', (c.t - t0 - 1.0) / 0.35, 30);
}, { push: [1, 1.04], focus: [640, 360] });

def('a5_books:sales_col', c => {            // the SALES column fills: $33.24B, NINE MONTHS
  ip_desk(c.t, 470); const u = clamp((c.t - c.w('thirty') + 0.6) / 1.1);
  X.save(); X.beginPath(); X.rect(-200, -200, 1100, 1120); X.clip(); ip_spread(900, 300, 1.25, { sales: u, loss: 0, only: 'sales' }); X.restore();
}, { push: [1, 1.04], focus: [660, 360] });

def('a5_books:bar_up', c => {               // a bar chart on an easel; this year's bar shoots up past last year's; the analysts look up
  BG.trading(c.t); tradeBoard('IPO FILING', 1, { t: c.t, size: 48, ticker: false }); const g = ease(clamp((c.t - c.w('twelve') + 0.1) / 0.7)), q = twos(c.tc);
  ip_easel(640, 1, (x0, y0, w, h) => { const base = y0 + h - 36; line(x0 + 30, base, x0 + w - 30, base, 3);
    const big = (h - 70) * g, small = (h - 70) / 13; rr(x0 + 90, base - small, 90, small, 2); fs('#9aa3ad', 3); rr(x0 + 240, base - Math.max(2, big), 90, Math.max(2, big), 2); fs('#3ecf6e', 3);
    txt(x0 + 135, base + 18, '2025', 22, INK); txt(x0 + 285, base + 18, '2026', 22, INK); });
  for (const [k, x, f] of [['analyst', 300, 1], ['analyst2', 980, -1]]) { shadowAt(x, 612, 80); P(k, { x, y: 612, s: 0.85, f, t: c.t, look: f * 0.6, eyes: g > 0.5 ? 'wide' : 'dot', mouth: g > 0.5 ? 'o' : 'flat', drop: 0 }); }
  ip_scr(() => tag(910, 220, '~1,200%', (c.t - c.w('percent')) / 0.35 + 0.5, 34, '#3a9e8f'));
}, { push: [1, 1.04], focus: [640, 400] });

def('a5_books:loss_col', c => {             // the LOSS column: -$104B
  ip_desk(c.t, 470); const u = clamp((c.t - c.w('hundred', c.start - 0.5) + 0.7) / 0.9);
  ip_spread(470, 300, 1.25, { sales: 1, loss: u });
}, { push: [1, 1.04], focus: [620, 360] });

def('a5_books:pencil_far', c => {           // the analyst rubs at the pencil part of the loss bar
  BG.trading(c.t); tradeBoard('IPO FILING', 1, { t: c.t, size: 48, ticker: false }); const rub = clamp((c.t - c.w('most') - 0.1) / 1.6), q = twos(c.t);
  ip_easel(600, 1, (x0, y0, w, h) => { line(x0 + 30, y0 + 46, x0 + w - 30, y0 + 46, 3); txt(x0 + 60, y0 + 24, 'LOSS', 22, '#a02a20', 'left'); ip_lossBar(x0 + w / 2, y0 + 46, 100, 26, h - 80, c.t, rub * 0.6); });
  shadowAt(360, 612, 80); P('analyst2', { x: 360, y: 612, s: 0.85, f: 1, t: c.t, look: 0.7, mouth: 'flat' });
  const hx = 612 + Math.sin(q * 26) * 14 * (rub > 0 ? 1 : 0), hy = 410 + Math.cos(q * 13) * 8 * (rub > 0 ? 1 : 0);
  shadowAt(720, 612, 80); P('analyst', { x: 720, y: 612, s: 0.85, f: -1, t: c.t, R: [hx, hy], eyes: 'down', mouth: 'flat', holdR: (x, y) => { rr(x - 16, y - 9, 32, 18, 4); fs('#f29cb0', 2.5); } });
  if (rub > 0) for (let i = 0; i < 6; i++) { const p = ((c.t * 1.7 + i * 0.17) % 1); circ(hx - 10 + rnd(i) * 20, hy + 10 + p * 190, 3); X.fillStyle = 'rgba(240,160,180,.8)'; X.fill(); }
}, { push: [1.0, 1.03], focus: [600, 450] });

def('a5_books:pencil', c => {               // close: most of the loss bar is pencil; tag ~$94B ON PAPER
  BG.trading(c.t); tradeBoard('IPO FILING', 1, { t: c.t, size: 48, ticker: false }); X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(-200, -200, 1680, 1120);
  rr(300, 140, 640, 476, 8); fs('#fdfdfb', 4); line(340, 200, 900, 200, 4); txt(360, 170, 'LOSS', 30, '#a02a20', 'left');
  ip_lossBar(540, 200, 160, 40, 380, c.t, 0.15);
  const p = (c.tc * 1.4) % 1; X.save(); X.translate(540 + lerp(-55, 55, p), 300 + p * 230); X.rotate(-0.7); rr(-8, -110, 16, 110, 3); fs('#f2c14e', 2.5); poly([[-8, 0], [8, 0], [0, 22]]); fs('#e8cba0', 2); X.restore();
  txt(670, 222, 'INK', 24, '#a02a20', 'left'); txt(670, 380, 'PENCIL', 28, '#6f747c', 'left');
  tag(780, 470, '~$94B ON PAPER', c.tc / 0.25, 32);
}, { push: [1, 1.02], focus: [640, 380] });

def('a5_books:ious', c => {                 // a stack of IOU slips grows as the meter beside it climbs
  ip_desk(c.t, 470); const n = 3 + Math.floor(twos(c.tc) * 5), fr = clamp(0.15 + c.tc * 0.25);
  ip_iouStack(560, 570, n, 1.6); const fall = (c.tc * 5) % 1; X.save(); X.globalAlpha = clamp(fall * 4); ip_iou(560 + Math.sin(c.tc * 9) * 10, lerp(140, 570 - n * 21 - 24, fall * fall), 1.4, Math.sin(c.tc * 7) * 0.2); X.restore();
  ip_meter(800, 520, 1.4, fr);
}, { push: [1, 1.05], focus: [660, 400] });

def('a5_books:iou_turn', c => {             // an IOU slip flips over and becomes a share certificate
  ip_desk(c.t, 500); const fl = (t0, x, y, s) => { const k = ease(clamp((c.t - t0) / 0.5)), sx = Math.cos(Math.PI * k), lift = Math.sin(Math.PI * k) * 60;
    X.save(); X.translate(x, y - lift); X.scale(Math.max(0.02, Math.abs(sx)), 1); if (k < 0.5) ip_iou(0, 0, s); else shareCert(0, 0, s); X.restore(); return k; };
  shadowAt(920, 470, 260, 0.25); fl(c.w('value') - 0.1, 920, 380, 1.3);
  shadowAt(520, 560, 420, 0.3); const k = fl(c.w('turn') - 0.05, 520, 400, 2.4);
  if (k >= 1) ip_glint(680, 320, 1.4, c.t);
}, { push: [1, 1.05], focus: [640, 400] });

def('a5_books:ious_up', c => {              // close: the meter ticks up; the stack grows
  ip_desk(c.t, 560); const st = Math.min(5, Math.floor(twos(c.tc) * 4)), fr = clamp(0.45 + st * 0.1);
  ip_iouStack(460, 575, 12 + st * 2, 1.6); ip_meter(860, 520, 1.6, fr, ''); txt(950, 277, 'VALUE', 36, INK, 'left');
  for (let i = 0; i < 3; i++) { const p = (c.tc * 1.5 + i / 3) % 1; X.save(); X.globalAlpha = 1 - p; poly([[990, 450 - p * 100], [1020, 490 - p * 100], [960, 490 - p * 100]]); fs('#3ecf6e', 3); X.restore(); }
  tag(200, 330, 'WORTH MORE', (c.t - c.w('worth')) / 0.35 + 0.3, 34, '#3a9e8f');
}, { push: [1, 1.03], focus: [640, 400] });

def('a5_books:ledger_cost', c => {          // a ledger; the line COST grows
  ip_desk(c.t, 300); const u = clamp((c.t - c.w('count')) / (c.w('cost') - c.w('count') + 0.5));
  ip_ledger(640, 400, 1.3, u * 0.95);
  const px = 640 - 190 * 1.3 + 470 * 1.3 * u * 0.95, py = 400 + 32 * 1.3; ip_pen(px + 4, py + 2, 1.1, 2.6);
}, { push: [1, 1.04], focus: [640, 380] });

def('a5_books:analyst_shrug', c => {        // the two analysts look at each other and shrug
  BG.trading(c.t); tradeBoard('IPO FILING', 1, { t: c.t, size: 48, ticker: false }); const turn = c.tc > 0.35, sh = ease(clamp((c.t - c.w('richer')) / 0.35)) * (1 - ease(clamp((c.t - c.w('loss', c.w('richer')) - 0.45) / 0.4)));
  const S = 0.9, Y = 612;
  for (const [k, x, f] of [['analyst', 520, 1], ['analyst2', 760, -1]]) { const shY = Y - 172 * S, up = sh * 30 * S;
    shadowAt(x, Y, 86); P(k, { x, y: Y, s: S, f: turn ? f : 0, t: c.t, look: turn ? f : 0, eyes: 'dot', mouth: 'flat',
      L: sh > 0.05 ? [x - 62 * S, shY + 20 * S - up] : null, R: sh > 0.05 ? [x + 62 * S, shY + 20 * S - up] : null, drop: -sh * 4 }); }
}, { push: [1.0, 1.03], focus: [640, 450] });

// =====================================================================================================================
// a5_votes — one share, half the votes (boardroom; the ballot box on the table at x 760)
// =====================================================================================================================
const IP_BOX = [760, 428];
def('a5_votes:ballot', c => {               // the ballot box slides onto the boardroom table
  BG.boardroom(c.t); const k = ease(clamp(c.tc / 0.6)), x = lerp(1100, IP_BOX[0], k);
  shadowAt(x, IP_BOX[1] - 2, 200, 0.25); ip_ballot(x, IP_BOX[1], 1, 0, 0);
  if (c.tc > 0.9) ip_glint(IP_BOX[0] - 40, IP_BOX[1] - 166, 0.8, c.t);
}, { push: [1.55, 1.62], focus: [760, 330] });

def('a5_votes:buyers', c => {               // a queue of buyers each drop a small grey share; the box barely fills
  BG.boardroom(c.t); const looks = ['trader', 'trader2', 'staff2', 'analyst2', 'researcher'], S = 0.75, Y = 618;
  const n = Math.max(0, Math.floor((c.tc - 0.15) / 0.42)); ip_ballot(IP_BOX[0], IP_BOX[1], 1, Math.min(0.08, n * 0.015), 0);
  const adv = Math.min(c.tc, 2) * 18;
  looks.forEach((k, i) => { const x = 590 - i * 115 + adv, front = i === 0; shadowAt(x, Y, 70);
    P(k, { x, y: Y, s: S, f: 1, t: c.t, walk: !front, eyes: 'dot', mouth: 'flat', R: front ? [x + 50, 430 - Math.abs(Math.sin(c.tc * 7.5)) * 16] : null }); });
  const fx = 590 + adv + 50; for (let j = 0; j <= n; j++) { const p = (c.tc - 0.15 - j * 0.42) / 0.4; if (p < 0 || p > 1) continue;
    ip_greyShare(lerp(fx, IP_BOX[0], p), lerp(420, IP_BOX[1] - 166, p) - Math.sin(Math.PI * p) * 90, 1, p * 4); }
  tag(300, 180, 'SHARES, NOT CONTROL', (c.t - c.w('control')) / 0.35 + 0.4, 30);
}, { push: [1, 1.04], focus: [640, 400] });

def('a5_votes:gold_share', c => {           // close: one gold share slides in; the box fills to half; tag FOUNDERS
  BG.boardroom(c.t); const t0 = c.w('single') - 0.1, k = ease(clamp((c.t - t0) / 0.45)), fill = ease(clamp((c.t - t0 - 0.4) / 0.5));
  const [bx, by] = IP_BOX; X.save(); X.beginPath(); X.rect(bx - 200, by - 600, 400, 600 - 168); X.clip(); shareCert(bx, lerp(by - 330, by - 150, k), 0.55, 0, 1); X.restore();
  ip_ballot(bx, by, 1, 0.06, fill * 0.44);
  if (fill > 0.9) ip_glint(bx + 50, by - 100, 0.7, c.t);
  ip_scr(() => tag(330, 250, 'FOUNDERS', (c.tc - 0.35) / 0.3, 40, '#d4a637'));
}, { push: [2.1, 2.2], focus: [760, 330] });

def('a5_votes:half', c => {                 // a gauge: 50.1%
  plBg('boardroom', 1.6, 900, 200, 8, 0.1); X.fillStyle = 'rgba(250,246,236,.55)'; X.fillRect(-200, -200, 1680, 1120);
  const t0 = c.w('fifty') - 0.1, k = clamp((c.t - t0) / 0.9), fr = 0.501 * (k < 1 ? easeOutBack(k) : 1);
  dial(640, 470, 240, "FOUNDERS' VOTES", fr, (50.1 * clamp(k * 1.05)).toFixed(1) + '%');
  const a = Math.PI * 1.5; line(640 + Math.cos(a) * 250, 470 + Math.sin(a) * 250, 640 + Math.cos(a) * 275, 470 + Math.sin(a) * 275, 6, GOLD); txt(640, 175, 'HALF', 22, '#7a5a00');
}, { push: [1, 1.04], focus: [640, 380] });

// =====================================================================================================================
// a5_ipo — the sticker (the tower at night)
// =====================================================================================================================
def('a5_ipo:tower_eve', c => {              // the tower at night; a worker walks up with the sticker; tag NOVEMBER 18, 2026
  ip_tower(c.t, 'night', null, 1, GOLD, null); crowd(640, 9, c.t, '#151a26', 4, 700, 1180);
  const x = 280 + c.tc * 150; shadowAt(x, 632, 50); P('worker', { x, y: 632, s: 0.5, f: 1, t: c.t, walk: true, R: [x + 26, 545], holdR: (hx, hy) => { rr(hx - 4, hy - 30, 40, 28, 4); fs('#ffde59', 2); } });
  tag(250, 170, 'NOVEMBER 18, 2026', c.tc / 0.35 - 0.2, 32);
}, { push: [1, 1.05], focus: [640, 380] });

def('a5_ipo:sticker_slap', c => {           // close: the worker slaps the $83 sticker onto the glass and smooths it flat
  ip_tower(c.t, 'night', null, 1, GOLD, null, 0); const [gx, gy] = TOWER.glass, ts = c.w('eightythree') + 0.15, d = c.t - ts, S = 0.8, WX = 520, WY = 632;
  let cx, cy, sc = 0.8, hand;
  if (d < 0) { const k = ease(clamp((c.t - c.start) / Math.max(0.05, ts - c.start))); cx = lerp(gx - 10, gx, k); cy = lerp(gy - 45, gy, k); hand = [cx - 62, cy + 6]; }
  else { cx = gx; cy = gy; const sm = clamp((d - 0.25) / 1.0), out = clamp((d - 1.4) / 0.4); hand = [lerp(cx - 62 + Math.sin(sm * Math.PI * 3) * 14, WX + 40, out), lerp(cy + 6, WY - 110, out)]; }
  const sq = d > 0 ? Math.exp(-d * 10) : 0; X.save(); X.translate(cx, cy); X.scale(1 + sq * 0.1, 1 - sq * 0.08); sticker83(0, 0, sc, 0); X.restore();
  if (d > 0 && d < 0.25) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(gx + Math.cos(a) * 95, gy + Math.sin(a) * 70, gx + Math.cos(a) * (115 + d * 120), gy + Math.sin(a) * (85 + d * 90), 4, '#fff'); }
  shadowAt(WX, WY, 70); P('worker', { x: WX, y: WY, s: S, f: 1, t: c.t, eyes: 'dot', mouth: 'flat', R: hand, look: 0.8 });
  for (let i = 0; i < 2; i++) { const p = (c.tc * 0.4 + i * 0.5) % 1; line(gx - 220 + p * 440, gy - 90, gx - 260 + p * 440, gy + 80, 10, 'rgba(255,255,255,.12)'); }
}, { push: [1.7, 1.74], focus: [590, 470], cam: () => ({ y: -82 }) });

def('a5_ipo:share_stack', c => {            // stacks of share certificates wheel in on carts; tag 980 MILLION SHARES
  ip_tower(c.t, 'night', null); const S = 0.55, Y = 636;
  for (const [x0, dir, look] of [[250, 1, 'worker'], [1030, -1, 'banker']]) { const x = x0 + dir * c.tc * 60; shadowAt(x, Y, 50); ip_pusher(look, x, Y, S, dir, c.t);
    ip_certCart(x + dir * 120, Y - 2, 0.8, dir); }
  crowd(640, 5, c.t, '#151a26', 9, 520, 760);
  ip_scr(() => tag(640, 150, '980 MILLION SHARES', (c.t - c.w('nine')) / 0.35 + 0.2, 34));
}, { push: [1.3, 1.34], focus: [640, 560] });

def('a5_ipo:cash_mountain', c => {          // a mountain of cash piles up; tag $81.3 BILLION
  ip_blur(6, () => ip_towerBg(c.t, 'night')); X.fillStyle = 'rgba(8,10,24,.35)'; X.fillRect(-200, -200, 1680, 1120);
  X.fillStyle = '#2a2e3a'; X.fillRect(-200, 600, 1680, 200); line(-200, 600, 1480, 600, 3);
  const N = 6 + Math.floor(twos(c.tc) * 14); let n = 0;
  for (let r = 0; r < 9 && n < N * 3; r++) for (let i = 0; i < 9 - r && n < N * 3; i++, n++) ip_cashBundle(640 + (i - (8 - r) / 2) * 80 + (r % 2) * 6, 586 - r * 30, 1, (rnd(n) - 0.5) * 0.08);
  for (let j = 0; j < 4; j++) { const p = (c.tc * 2 + j / 4) % 1; ip_cashBundle(460 + j * 120, lerp(-40, 330, p * p), 1, p * (j % 2 ? 3 : -3)); }
  glow(640, 470, 420, 'rgba(255,220,120,A)', 0.15);
  tag(640, 150, '$81.3 BILLION', (c.t - c.w('eightyone')) / 0.35 + 0.4, 46);
}, { push: [1, 1.05], focus: [640, 450] });

def('a5_ipo:record', c => {                 // a trophy-style tag spins: RECORD
  ip_blur(8, () => ip_towerBg(c.t, 'night')); X.fillStyle = 'rgba(8,10,24,.4)'; X.fillRect(-200, -200, 1680, 1120);
  const k = clamp(c.tc / 1.1), ang = (1 - ease(k)) * Math.PI * 6, sx = Math.cos(ang);
  line(640, -20, 640, 150, 3, '#c9b48a');
  X.save(); X.translate(640, 330); X.scale(Math.max(0.04, Math.abs(sx)), 1);
  X.beginPath(); X.moveTo(-110, -180); X.lineTo(110, -180); X.quadraticCurveTo(110, -70, 0, -60); X.quadraticCurveTo(-110, -70, -110, -180); fs('#f2c94c', 4);
  for (const k2 of [-1, 1]) { X.beginPath(); X.arc(k2 * 120, -140, 34, k2 > 0 ? -Math.PI / 2 : Math.PI / 2, k2 > 0 ? Math.PI / 2 : Math.PI * 1.5, k2 < 0); X.lineWidth = 12; X.strokeStyle = '#d4a637'; X.stroke(); }
  rr(-16, -64, 32, 40, 4); fs('#d4a637', 3); priceTag(0, 60, 1.3, sx >= 0 ? 'RECORD' : '', 0, '#f2c94c'); X.restore();
  for (let i = 0; i < 14; i++) { const p = (c.tc * 0.6 + rnd(i)) % 1; rr(120 + rnd(i + 4) * 1040, -20 + p * 640, 10, 16, 2); X.fillStyle = ['#ffd84a', '#ffffff', '#7bed9f'][i % 3]; X.fill(); }
  if (k >= 1) { ip_glint(760, 150, 1.2, c.t); ip_glint(520, 380, 0.9, c.t + 1); }
}, { push: [1, 1.04], focus: [640, 330] });

// =====================================================================================================================
// a5_open — the first day, both sides of the street (tower day | SF plaza)
// =====================================================================================================================
function ip_protesters(t, n, beat, x0 = 400, sp = 104, S = 0.62) {   // two rows of protesters with placards; beat 0..1 pumps the placards
  for (let row = 0; row < 2; row++) for (let i = 0; i < (row ? n - Math.ceil(n / 2) : Math.ceil(n / 2)); i++) {
    const id = row * 10 + i, x = x0 + i * sp + (row ? sp / 2 : 0), y = row ? 626 : 590, s = row ? S * 1.06 : S, up = Math.abs(Math.sin(twos(t) * 6 + id)) * 14 * beat;
    shadowAt(x, y, 70 * s); P(ip_PROT[id % ip_PROT.length], { x, y, s, f: 0, t, eyes: 'dot', mouth: 'flat', R: [x + 34 * s, y - 230 * s - up], holdR: (hx, hy) => ip_placard(hx, hy, s * 0.8, (rnd(id) - 0.5) * 0.12) }); }
}
def('a5_open:split_day', c => {             // split frame: the stock tower (left), the San Francisco street (right)
  X.save(); X.beginPath(); X.rect(-10, -10, 650, 740); X.clip(); X.translate(-320, 0); ip_tower(c.t, 'day', '', 1, GOLD, 0, 220); crowd(596, 3, c.t, '#2a3142', 2, 400, 540); crowd(596, 3, c.t, '#2a3142', 5, 740, 900); X.restore();
  X.save(); X.beginPath(); X.rect(640, -10, 660, 740); X.clip(); BG.sfstreet(c.t); officeDoor(1110, 560, 0.7); ip_protesters(c.t, 5, 0.5, 760, 110, 0.58); X.restore();
  line(640, -10, 640, 730, 8, '#fff'); line(640, -10, 640, 730, 2, INK);
  tag(250, 70, 'NEW YORK, 11:50 AM', (c.t - c.w('eleven')) / 0.35 + 0.6, 28);
  tag(820, 200, 'SAN FRANCISCO', c.tc / 0.35 - 0.2, 28);
}, { push: [1, 1.03], focus: [640, 360] });

def('a5_open:board_111', c => {             // close: the board flips to 111.50
  const a = c.w('one', c.start - 0.2), b = c.w('fifty', c.start) + 0.3; ip_tower(c.t, 'day', '111.50', clamp((c.t - a) / (b - a)), GOLD, 0, 190);
}, { push: [1.8, 1.85], focus: [640, 180], cam: () => ({ y: 60 }) });

def('a5_open:value_2t', c => {              // the board: 111.50; tag ABOUT $2 TRILLION
  ip_tower(c.t, 'day', '111.50', 1, GOLD, 0, 260);
  for (let i = 0; i < 4; i++) { const p = (c.tc * 2.2 + i * 0.37) % 1; if (p < 0.2) glow(420 + rnd(i * 7 + Math.floor(c.tc * 2.2)) * 440, 470, 50, 'rgba(255,255,255,A)', 0.8 * (1 - p / 0.2)); }
  ip_scr(() => tag(640, 410, 'ABOUT $2 TRILLION', c.tc / 0.3, 38));
}, { push: [1.2, 1.23], focus: [640, 300], cam: () => ({ y: -40 }) });

def('a5_open:protest', c => {               // a crowd of protesters with placards outside the office door; tag 100+ PROTESTERS
  BG.sfstreet(c.t); officeDoor(1020, 560, 0.7); const beat = c.t > c.w('chant') - 0.2 ? 1 : 0.35;
  ip_protesters(c.t, 9, beat, 300, 112, 0.62);
  tag(250, 170, '100+ PROTESTERS', (c.t - c.w('protesters')) / 0.35 + 0.3, 32);
}, { push: [1, 1.05], focus: [640, 420] });

def('a5_open:placard', c => {               // close: a whole protester holds the placard up high: BAN AI THAT BUILDS AI
  plBg('city_crowd', 1.8, 640, 470, 6, 0.05); const q = twos(c.t);
  for (const [x, ph] of [[190, 0], [1090, 1.7]]) { const up = Math.abs(Math.sin(q * 6 + ph)) * 20; X.save(); X.globalAlpha = 0.85; X.filter = 'blur(3px)'; ip_placard(x, 600 - up, 1.0, ph ? 0.08 : -0.1); X.restore(); X.filter = 'none'; }
  const beats = ['ban', 'ai', 'builds'].map(w => c.w(w, c.start - 0.2)), pump = beats.reduce((m, b) => Math.max(m, Math.exp(-Math.max(0, c.t - b) * 7) * (c.t >= b ? 1 : 0)), 0) * 18;
  const x = 640, y = 612, hy = 392 - pump;
  shadowAt(x, y, 110); P('protester1', { x, y, s: 1, f: 0, t: c.t, eyes: 'dot', mouth: 'flat', L: [x - 70, hy], R: [x + 70, hy] });
  line(x - 70, hy + 6, x - 70, 290 - pump, 10, '#8a6a3a'); line(x + 70, hy + 6, x + 70, 290 - pump, 10, '#8a6a3a');
  rr(370, 80 - pump, 540, 210, 10); fs('#fbf7ee', 5); txt(640, 145 - pump, 'BAN AI THAT', 68, '#a02a20'); txt(640, 228 - pump, 'BUILDS AI', 68, '#a02a20');
  for (const k of [-1, 1]) { circ(x + k * 70, hy, 9); fs(FIG.HEAD, 2.5); }
}, { push: [1, 1.03], focus: [640, 330] });

def('a5_open:signers', c => {               // rows of seated academics sign in turn
  ip_hallRows(c.t, id => Math.floor(c.tc * 22) % 14 === id || Math.floor(c.tc * 22 + 5) % 14 === id);
}, { push: [1, 1.03], focus: [640, 400] });

def('a5_open:statement', c => {             // a long statement unrolls; ninety signatures fill the bottom
  ip_blur(6, () => ip_hallRows(c.t, () => 0)); X.fillStyle = 'rgba(240,234,220,.45)'; X.fillRect(-200, -200, 1680, 1120);
  const len = lerp(80, 560, ease(clamp(c.tc / 1.1))), sig = clamp((c.t - c.w('sign') + 0.6) / 1.6);
  ip_scroll(640, 30, 540, len, sig, c.t);
  tag(1080, 260, 'MORE THAN 90', c.tc / 0.35 - 0.1, 30);
}, { push: [1, 1.04], focus: [640, 330] });

def('a5_open:pledge_fade', c => {           // close: the framed pledge on the office wall; its words fade a little; tag THEY SAY
  plBg('open_office', 2.2, 1050, 300, 7, 0.15); const f = 0.5 * ease(clamp((c.t - c.w('quietly')) / (c.w('pledges') - c.w('quietly') + 0.3)));
  X.save(); X.globalAlpha = 0.25; rr(498, 160, 300, 360, 6); X.fillStyle = '#000'; X.fill(); X.restore();
  pledgeFrame(640, 330, 1.05, undefined, f, 1);
  tag(990, 470, 'THEY SAY', c.tc / 0.35 - 0.4, 36);
}, { push: [1.02, 1.1], focus: [640, 330] });

def('a5_open:statement_quote', c => {       // close: the statement's top (above the quote card); a highlighter runs along the lines
  ip_blur(6, () => ip_hallRows(c.t, () => 0)); X.fillStyle = 'rgba(240,234,220,.5)'; X.fillRect(-200, -200, 1680, 1120);
  rr(300, 24, 580, 352, 4); fs('#fbf7ee', 3); txt(590, 72, 'STATEMENT', 52, INK); line(340, 112, 840, 112, 3);
  const hl = clamp(c.tc / 1.4) * 4; for (let i = 0; i < 4; i++) { const y = 155 + i * 52, w = 520 - (i % 3) * 80, k = clamp(hl - i);
    if (k > 0) { rr(340, y - 16, w * k * 0.92, 32, 4); X.fillStyle = 'rgba(255,222,89,.6)'; X.fill(); } line(350, y, 340 + w * 0.92 - 10, y, 7, '#9aa3ad'); }
}, { push: [1, 1.02], focus: [640, 200] });

def('a5_open:statement_hand', c => {        // insert: a pen underlines the last line (key text above the quote card)
  ip_blur(6, () => ip_hallRows(c.t, () => 0)); X.fillStyle = 'rgba(240,234,220,.5)'; X.fillRect(-200, -200, 1680, 1120);
  rr(170, 40, 940, 700, 4); fs('#fbf7ee', 3); for (let i = 0; i < 2; i++) line(230, 85 + i * 34, 1050 - i * 120, 85 + i * 34, 6, '#b6bcc6');
  txt(640, 190, 'ANTHROPIC IS NOT A', 64, INK, 'center', 'Hand'); txt(640, 268, 'SAFE AI COMPANY.', 64, INK, 'center', 'Hand');
  for (let i = 0; i < 20; i++) { const sx = 240 + (i % 10) * 82, sy = 350 + Math.floor(i / 10) * 32; X.beginPath(); for (let k = 0; k <= 8; k++) { const xx = sx + k * 6, yy = sy + Math.sin(k * 1.9 + i) * 6; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 2.5; X.strokeStyle = '#2b3a6b'; X.stroke(); }
  const u = ease(clamp((c.t - c.w('write') + 0.05) / 0.7)), ex = lerp(390, 890, u); if (u > 0) line(390, 308, ex, 308 + Math.sin(u * 9) * 2, 6, '#c0392b');
  ip_pen(ex, 308, 1.2, 2.6);
}, { push: [1, 1.03], focus: [640, 220] });

def('a5_open:no_comment', c => {            // close: the closed office door; tag ANTHROPIC: NO COMMENT
  plBg('city_crowd', 2.2, 1000, 500, 6, 0.08); const q = twos(c.t);
  for (const [x, ph] of [[150, 0.4], [1130, 2.1]]) { const up = Math.abs(Math.sin(q * 6 + ph)) * 16; X.save(); X.filter = 'blur(4px)'; ip_placard(x, 600 - up, 1.2, ph > 1 ? 0.1 : -0.08); X.restore(); X.filter = 'none'; }
  officeDoor(640, 615, 1.65, 1);
  tag(640, 250, 'ANTHROPIC: NO COMMENT', c.tc / 0.3, 36);
}, { push: [1.0, 1.04], focus: [640, 330] });

// =====================================================================================================================
// a5_close — the first close (tower day)
// =====================================================================================================================
def('a5_close:close_board', c => {          // the board flips 111.50 -> 97.17; tag CLOSE
  const a = c.w('ninety') - 0.35, b = c.w('seventeen') + 0.3;
  if (c.t < a) ip_tower(c.t, 'day', '111.50', 1, GOLD, 0, 260); else ip_tower(c.t, 'day', '97.17', clamp((c.t - a) / (b - a)), GOLD, 0, 260);
  ip_scr(() => tag(640, 410, 'CLOSE', (c.t - c.w('close')) / 0.35 + 0.2, 40));
}, { push: [1.2, 1.23], focus: [640, 300], cam: () => ({ y: -40 }) });

def('a5_close:share_pile2', c => {          // the pile of certificates and option slips on the scale again
  ip_blur(6, () => ip_towerBg(c.t, 'day')); const g = X.createLinearGradient(0, 568, 0, 720); g.addColorStop(0, '#8a8f97'); g.addColorStop(1, '#5d626b'); X.fillStyle = g; X.fillRect(-200, 590, 1680, 300); line(-200, 590, 1480, 590, 3);
  const nc = 5 + Math.floor(clamp((c.t - c.w('counting')) / 1.0) * 6), no = Math.floor(clamp((c.t - c.w('option') + 0.2) / 0.8) * 6);
  const tilt = -(0.2 + 0.05 * nc / 11 * 6 + 0.04 * no), drop = Math.max(0, c.t - c.w('counting')) < 0.25 ? 0.05 : 0;
  balance(640, 380, 1.5, tilt - drop, (x, y) => { for (let i = 0; i < nc; i++) shareCert(x + ((i % 3) - 1) * 34 + (rnd(i) - 0.5) * 10, y - 8 - Math.floor(i / 3) * 14 - (i % 3 === 1 ? 8 : 0), 0.36, (rnd(i + 3) - 0.5) * 0.3);
    for (let i = 0; i < no; i++) { X.save(); X.translate(x + (rnd(i + 9) - 0.5) * 70, y - 30 - Math.ceil(nc / 3) * 14 - i * 8); X.rotate((rnd(i + 7) - 0.5) * 0.4); rr(-28, -9, 56, 18, 3); fs('#ffe08a', 2); txt(0, 0, 'OPTION', 11, '#7a5a00'); X.restore(); } }, null);
  const fp = (c.tc * 2.5) % 1; if (c.tc < 1.8) shareCert(lerp(380, 440, fp), lerp(-60, 300, fp * fp), 0.42, fp * 3);
  tag(1010, 230, 'EVERY SHARE', (c.t - c.w('every')) / 0.35 + 0.3, 30); tag(1010, 295, '+ OPTIONS', (c.t - c.w('option')) / 0.35 + 0.3, 30);
}, { push: [1, 1.04], focus: [640, 400] });

def('a5_close:value_18t', c => {            // close: the closing board 97.17; tag ABOUT $1.8 TRILLION
  ip_tower(c.t, 'day', '97.17', 1, GOLD, 0, 190);
  ip_scr(() => tag(640, 470, 'ABOUT $1.8 TRILLION', c.tc / 0.3, 38));
}, { push: [1.8, 1.85], focus: [640, 180], cam: () => ({ y: 60 }) });

function ip_balcony(t) { ip_cam(1.7, 640, 330, 640, 300, () => ip_towerBg(t, 'day', 200)); }
function ip_rail() { rr(-200, 520, 1680, 84, 0); X.fillStyle = 'rgba(200,230,255,.35)'; X.fill(); line(-200, 520, 1480, 520, 8, '#9aa3ad'); line(-200, 520, 1480, 520, 2);
  for (let i = 0; i < 16; i++) line(-100 + i * 100, 524, -100 + i * 100, 604, 4, '#9aa3ad'); rr(-200, 604, 1680, 40, 0); fs('#7d848f', 3); }
def('a5_close:seven', c => {                // seven small figures at a balcony; each gets a gold tag ~$23 BILLION
  ip_balcony(c.t); const t0 = c.w('cofounders') - 0.3, S = 0.6;
  ip_F26.forEach((k, i) => { const x = 220 + i * 140; P(k, { x, y: 600, s: S, f: 0, t: c.t, eyes: 'dot', mouth: c.t > t0 + i * 0.14 + 0.4 ? 'smile' : 'flat' }); });
  ip_rail();
  ip_F26.forEach((k, i) => { const x = 220 + i * 140, d = c.t - t0 - i * 0.14; if (d < 0) return; const k2 = clamp(d / 0.3), y = lerp(160, 345, k2 * k2), sw = d > 0.3 ? Math.sin((d - 0.3) * 9) * 0.25 * Math.exp(-(d - 0.3) * 3) : 0;
    X.save(); X.globalAlpha = clamp(k2 * 3); priceTag(x, y, 0.4, '~$23 BILLION', sw, '#f2c94c', y - 150); X.restore(); });
}, { push: [1, 1.03], focus: [640, 400] });

def('a5_close:gold_tags', c => {            // close: one gold tag ~$23 BILLION
  ip_blur(7, () => { ip_balcony(c.t); ip_F26.forEach((k, i) => P(k, { x: 220 + i * 140, y: 600, s: 0.6, f: 0, t: c.t, mouth: 'smile' })); ip_rail(); });
  X.fillStyle = 'rgba(255,250,235,.2)'; X.fillRect(-200, -200, 1680, 1120);
  const k = clamp(c.tc / 0.3), y = lerp(-200, 330, k * k), sw = c.tc > 0.3 ? Math.sin((c.tc - 0.3) * 6) * 0.22 * Math.exp(-(c.tc - 0.3) * 1.6) : 0;
  priceTag(640, y, 1.4, '~$23 BILLION', sw, '#f2c94c', 400);
  if (c.tc > 0.6) { ip_glint(820, 300, 1.2, c.t); ip_glint(470, 400, 0.8, c.t + 2); }
}, { push: [1, 1.04], focus: [640, 330] });

def('a5_close:blank_flash', c => {          // flash back to 2020: seven figures by the lab door, boxes in hand
  BG.lab(c.t); const S = 0.72;
  FOUNDERS.forEach((k, i) => { const x = 330 + i * 120 - c.tc * 60, sh = 600 - 172 * S, bx = x - 40 * S, by = sh + 46 * S; shadowAt(x, 600, 60);
    P(k, { x, y: 600, s: S, f: -1, t: c.t, walk: true, eyes: 'dot', mouth: 'flat', L: [bx - 30 * S, by], R: [bx + 26 * S, by] }); boxCarry(bx, by, S * 0.9); });
  const fl = 1 - clamp(c.tc / 0.3); if (fl > 0) { X.fillStyle = `rgba(255,255,255,${fl})`; X.fillRect(-200, -200, 1680, 1120); }
  X.save(); X.globalAlpha = 0.18; X.fillStyle = '#a07840'; X.fillRect(-200, -200, 1680, 1120); X.restore();
  tag(1000, 220, '2020', c.tc / 0.35 - 0.3, 40);
}, { push: [1, 1.04], focus: [500, 400] });

def('a5_close:worry_card', c => {           // the old card returns for a beat: A WORRY
  BG.lab(c.t); X.fillStyle = 'rgba(0,0,0,.5)'; X.fillRect(-200, -200, 1680, 1120); { const g = X.createLinearGradient(0, 420, 0, 640); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.92)'); X.fillStyle = g; X.fillRect(-200, 420, 1680, 600); }
  const a = clamp(c.tc / 0.25), k = 1 + 0.03 * Math.sin(c.tc * 2);
  X.save(); X.globalAlpha = a; X.translate(640, 330); X.scale(k, k); otxt(0, 0, 'A WORRY', 80, GOLD, 'center', 12); X.restore();
}, { push: [1, 1.05], focus: [640, 330] });

// =====================================================================================================================
// a5_today — five days later (tower in grey daylight)
// =====================================================================================================================
def('a5_today:tower_grey', c => {           // the tower in grey daylight; the board flickers down; tag NOVEMBER 24, 2026
  ip_tower(c.t, 'grey', Math.floor(c.tc * 3) % 2 ? '▼' : ' ', 1, '#ff7b7b', 0.15);
  for (const [k, x0, d] of [['trader', 150, 1], ['trader2', 1150, -1], ['analyst2', 820, -1]]) { const x = x0 + d * c.tc * 55; shadowAt(x, 634, 40); P(k, { x, y: 634, s: 0.42, f: d, t: c.t, walk: true, mouth: 'flat' }); }
  tag(250, 170, 'NOVEMBER 24, 2026', c.tc / 0.35 - 0.3, 32);
}, { push: [1, 1.04], focus: [640, 360] });

def('a5_today:calendar_5', c => {           // a desk calendar flips five pages to NOV 24
  ip_blur(7, () => ip_towerBg(c.t, 'grey')); X.fillStyle = 'rgba(0,0,0,.1)'; X.fillRect(-200, -200, 1680, 1120);
  const g = X.createLinearGradient(0, 500, 0, 720); g.addColorStop(0, '#a87650'); g.addColorStop(1, '#7d5434'); X.fillStyle = g; X.fillRect(-200, 500, 1680, 300); line(-200, 500, 1480, 500, 3);
  const k = 5 * ease(clamp((c.t - c.w('five') + 0.15) / 1.1)); shadowAt(640, 505, 320, 0.3);
  deskCal(640, 335, 1.6, [['NOV', '19'], ['NOV', '20'], ['NOV', '21'], ['NOV', '22'], ['NOV', '23'], ['NOV', '24']], Math.min(5, k));
}, { push: [1, 1.04], focus: [640, 330] });

def('a5_today:board_82', c => {             // close: the board flips to 82.78, then tilts down to the $83 sticker peeling
  const a = c.w('dips') - 0.1, b = c.w('under') + 0.4, pk = ease(clamp((c.t - c.w('eightythree') + 0.1) / 0.7));
  ip_tower(c.t, 'grey', '82.78', clamp((c.t - a) / (b - a)), '#ff7b7b', lerp(0.15, 0.45, pk), 190);
}, { push: [1.8, 1.84], focus: [640, 180], cam: () => ({ y: 60 }) });

def('a5_today:value_15t', c => {            // the board: 82.78 (red); the sticker peeling; tag NOVEMBER 24, 2026
  ip_tower(c.t, 'grey', '82.78', 1, Math.floor(c.tc * 2) % 2 ? '#ff7b7b' : '#ff9b9b', 0.45 + 0.05 * Math.sin(c.tc * 3), 250);
  ip_scr(() => tag(640, 455, 'NOVEMBER 24, 2026', c.tc / 0.3, 34));
}, { push: [1.25, 1.28], focus: [640, 330] });

def('a5_today:sell_slip', c => {            // seven sell slips fan out: 3,378,378 SHARES each; tag PLANNED
  ip_desk(c.t, 330); const t0 = c.w('sale') - 0.2;
  for (let i = 0; i < 7; i++) { const k = ease(clamp((c.t - t0 - i * 0.09) / 0.45)), d = i - 3; ip_slip(lerp(640, 640 + d * 165, k), lerp(370, 360 + d * d * 6, k), 1, d * 0.06 * k); }
  tag(640, 165, 'PLANNED', (c.t - t0 - 0.5) / 0.35, 38);
  tag(830, 165, 'EACH', (c.t - t0 - 0.8) / 0.35, 30);
}, { push: [1, 1.03], focus: [640, 400] });

def('a5_today:slip_value', c => {           // close: each slip ~$280 MILLION
  ip_desk(c.t, 300); const t0 = c.w('two') - 0.05;
  [300, 640, 980].forEach((x, i) => { ip_slip(x, 380, 1.6, (i - 1) * 0.03); stamp(x, 470, '~$280 MILLION', (c.t - t0 - i * 0.28) / 0.35, '#2e8b57', 30); });
}, { push: [1, 1.03], focus: [640, 380] });

def('a5_today:banks', c => {                // bankers at a long desk sign for the slips
  BG.trading(c.t); tradeBoard('82.78', 1, { t: c.t, label: 'ANT', col: '#ff7b7b', ticker: false }); const S = 0.85, Y = 612, t0 = c.w('banks') - 0.3, q = twos(c.t);
  const list = [['ip_bank2', 400], ['banker', 640], ['ip_bank3', 880]].map(([k, x], i) => { const on = c.t > t0 + i * 0.15; return [k, { x, y: Y, s: S, f: 0, t: c.t, eyes: 'down', mouth: 'flat', elbow: 0.4,
    R: [x + 30 + (on ? Math.sin(q * 28 + i) * 12 : 0), 528], L: [x - 40, 532] }]; });
  seated(list, () => { rr(150, 520, 980, 20, 6); fs('#5a4a3a', 3.5); rr(170, 540, 940, 160, 4); fs('#4a3a2e', 3);
    for (const x of [400, 640, 880]) { X.save(); X.translate(x + 20, 528); X.scale(1, 0.3); rr(-40, -30, 80, 60, 2); fs('#fbfaf6', 2); rr(-40, -30, 80, 14, 2); fs('#c0392b', 1.5); X.restore(); } });
}, { push: [1.1, 1.14], focus: [640, 400] });

def('a5_today:analyst_signs', c => {        // three analysts hold up signs: BUY, OUTPERFORM, BUY
  BG.trading(c.t); tradeBoard('82.78', 1, { t: c.t, label: 'ANT', col: '#ff7b7b', ticker: false }); const S = 0.85, Y = 612, t0 = c.w('analysts') - 0.2;
  [['analyst', 380, 'BUY'], ['analyst2', 640, 'OUTPERFORM'], ['ip_an3', 900, 'BUY']].forEach(([k, x, word], i) => { const k2 = easeOutBack(clamp((c.t - t0 - i * 0.3) / 0.35)), sh = Y - 172 * S;
    const hand = [x + 40 * S, lerp(sh + 40 * S, sh - 40 * S, k2)]; shadowAt(x, Y, 80);
    P(k, { x, y: Y, s: S, f: 0, t: c.t, eyes: 'dot', mouth: k2 > 0.5 ? 'smile' : 'flat', R: hand,
      holdR: (hx, hy) => { line(hx, hy, hx, hy - 90, 6, '#8a6a3a'); rr(hx - 115, hy - 190, 230, 100, 8); fs(i === 1 ? '#e8f4e0' : '#dff5e6', 4); txt(hx, hy - 140, word, word.length > 4 ? 40 : 56, '#2d6a3a'); } }); });
}, { push: [1.05, 1.1], focus: [640, 400] });

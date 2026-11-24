// a4: ACT IV · The rocket (shots a4_card, a4_chatgpt, a4_h100, a4_tsmc, a4_china, a4_trillions, a4_deepseek, a4_top). Prefix r4_.
// Sets (one look per place): r4_chat (the chat window), r4_hall (the data hall), r4_shop (the H100 shop + queue), r4_cn (the USA/China map + wall),
// the keynote stage = op_stage from a0_open.js (stamps, podium, crash, lights).

// ---------- small helpers ----------
function r4_scr(fn) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); fn(); X.restore(); }
function r4_hand(x, y, ang, s = 1, sleeve = '#1b1c20', col = FIG.HEAD) {
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); rr(-22, 18, 44, 260, 16); fs(sleeve, 3); circ(0, 0, 26); fs(col, 3); ell(-22, 4, 9, 15, 0.4); fs(col, 2.5); X.restore();
}
function r4_sil(x, y, s = 1, col = '#2b2f3a', t = 0, o = {}) {
  const b = o.bob ? Math.abs(Math.sin(twos(t) * 5 + x)) * 4 : 0; X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = col;
  X.fillRect(-24, -64, 18, 64); X.fillRect(6, -64, 18, 64); rr(-34, -172 - b, 68, 118, 26); X.fill(); circ(0, -208 - b, 42); X.fill();
  if (o.bag) { rr(30, -78, 46, 34, 4); X.fillStyle = '#4a3a2a'; X.fill(); line(53, -78, 53, -96, 4, '#4a3a2a'); }
  if (o.tie) { poly([[0, -164 - b], [-7, -120 - b], [0, -104 - b], [7, -120 - b]]); X.fillStyle = '#c0392b'; X.fill(); }
  X.restore(); shadowAt(x, y, 70 * s, 0.25);
}
function r4_logo(x, y, s = 1, lit = 1) {
  X.save(); X.translate(x, y); X.scale(s, s); rr(-120, -96, 240, 96, 14); fs('#0b0d12', 4); X.lineWidth = 4; X.strokeStyle = lit > 0.5 ? GREEN : '#555'; rr(-112, -88, 224, 80, 10); X.stroke();
  if (lit > 0) glow(0, -48, 160, 'rgba(118,185,0,A)', 0.35 * lit); txt(0, -46, 'NVIDIA', 50, lit > 0.5 ? '#fff' : '#777'); X.restore();
}
function r4_rubber(x, y, lift, col = '#7a2a22') {
  X.save(); X.translate(x, y - lift); X.rotate(-0.12); X.scale(0.7, 0.7); rr(-210, -36, 420, 40, 8); fs('#3a2a22', 4); rr(-200, -6, 400, 14, 4); fs(col, 3);
  rr(-26, -190, 52, 156, 10); fs('#a86b3c', 4); ell(0, -200, 70, 34); fs('#8a5a33', 4); X.restore();
}
function r4_slamLift(s, hold = 260) {
  if (s < -0.12) return hold + Math.sin(s * 30) * 6; if (s < 0) return lerp(hold, 0, (s + 0.12) / 0.12); if (s < 0.3) return 0; return (s - 0.3) * 1800;
}
function r4_impact(x, y, s, r = 300) {
  if (s < 0 || s > 0.4) return; const k = s / 0.4; X.save(); X.globalAlpha = 1 - k;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.2, r0 = r * (0.8 + k * 0.6), r1 = r0 + 70; line(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.6, x + Math.cos(a) * r1, y + Math.sin(a) * r1 * 0.6, 6, '#fff'); }
  X.restore(); glow(x, y, r * 1.4, 'rgba(255,255,255,A)', 0.5 * (1 - k));
}
// a keynote-stage stamp: the stamp block hovers over the big screen, slams on a word, lifts away and leaves the mark
function r4_stampScene(c, word, label, col = '#a6e35a', o = {}) {
  const s = o.early ? c.t - Math.min(c.w(word), c.start + o.early) : c.since(word), sh = s > 0 && s < 0.25 ? Math.sin(s * 90) * 8 * (1 - s / 0.25) : 0;
  X.save(); X.translate(sh, sh * 0.5); op_stage(c.t, { lights: 1, logo: 0 });
  for (const [px, py, pt] of o.prev || []) { X.save(); X.globalAlpha = 0.4; stamp(px, py, pt, 1, '#7fb34a'); X.restore(); }
  if (s >= 0) { stamp(640, 255, label, 1, col); glow(640, 255, 360, 'rgba(118,185,0,A)', 0.3 * clamp(1 - s / 1.5) + 0.1); }
  if (s < 0) { X.save(); X.setLineDash([14, 12]); rr(420, 205, 440, 100, 12); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.35)'; X.stroke(); X.restore(); ell(640, 300, 230, 22); X.fillStyle = `rgba(0,0,0,${0.35 + 0.1 * Math.sin(c.t * 8)})`; X.fill(); }
  r4_impact(640, 255, s); const lift = r4_slamLift(s, o.hold ?? 130); if (lift < 900) r4_rubber(640, 232, lift); X.restore();
}

// ---------- the chat window (a4_card, chat_box, answer_cu, and inside the hall's monitor) ----------
const R4_Q = 'How do computers learn?';
const R4_ANS = ['Great question! A computer learns', 'by looking at millions of examples', 'and slowly getting better at', 'spotting the patterns in them...'];
function r4_chatWin(x, y, w, h, o = {}) {
  rr(x, y, w, h, 22 * (w / 760)); fs('#f7f8fa', 5 * (w / 760)); const k = w / 760;
  X.save(); X.beginPath(); X.roundRect(x, y, w, h, 22 * k); X.clip(); X.fillStyle = '#e3e7ee'; X.fillRect(x, y, w, 54 * k); X.restore(); line(x, y + 54 * k, x + w, y + 54 * k, 3 * k);
  for (let i = 0; i < 3; i++) { circ(x + (28 + i * 24) * k, y + 27 * k, 7 * k); fs(['#ff6b6b', '#ffd84a', '#7bd36a'][i], 2 * k); }
  if ((o.title ?? 0) > 0) { X.save(); X.globalAlpha = clamp(o.title); txt(x + w / 2, y + 28 * k, 'CHATGPT', 30 * k, INK); X.restore(); }
  const iy = y + h - 74 * k; rr(x + 30 * k, iy, w - 60 * k, 50 * k, 25 * k); fs('#fff', 3 * k);
  X.font = `bold ${26 * k}px Hand`; X.textAlign = 'left'; X.textBaseline = 'middle';
  const qn = Math.floor(R4_Q.length * clamp(o.q ?? 0)), typed = (o.sent ? '' : R4_Q.slice(0, qn)); X.fillStyle = INK; X.fillText(typed, x + 52 * k, iy + 25 * k);
  if (!o.noCursor && Math.floor((o.t || 0) * 2.4) % 2 === 0) { const cw = X.measureText(typed).width; X.fillRect(x + 54 * k + cw, iy + 10 * k, 4 * k, 30 * k); }
  if (o.sent && !o.hideQ) { X.font = `bold ${26 * k}px Hand`; const qw = X.measureText(R4_Q).width + 40 * k; rr(x + w - 40 * k - qw, y + 80 * k, qw, 50 * k, 22 * k); fs('#2b6cb0', 0);
    X.fillStyle = '#fff'; X.textAlign = 'left'; X.fillText(R4_Q, x + w - 20 * k - qw, y + 105 * k); }
  if (o.ans > 0) { let left = Math.floor(o.ans); circ(x + 50 * k, y + 170 * k, 18 * k); fs('#10a37f', 2.5 * k);
    for (let i = 0; i < R4_ANS.length && left > 0; i++) { const s = R4_ANS[i].slice(0, left); left -= R4_ANS[i].length; X.font = `bold ${27 * k}px Hand`; X.fillStyle = '#2c3440'; X.textAlign = 'left';
      X.fillText(s, x + 82 * k, y + (170 + i * 40) * k); if (left <= 0 && Math.floor((o.t || 0) * 3) % 2 === 0) { X.fillStyle = '#2c3440'; X.fillRect(x + 86 * k + X.measureText(s).width, y + (158 + i * 40) * k, 12 * k, 24 * k); } } }
}
function r4_desk(t) { X.fillStyle = '#0d1016'; X.fillRect(-300, -300, 1880, 1320); glow(640, 300, 640, 'rgba(90,140,255,A)', 0.14); }

// ---------- the data hall ----------
function r4_rack(x, y, w, h, t, seed, logo) {
  rr(x, y - h, w, h, 4 * w / 110); fs('#1f2a30', 3 * Math.min(1, w / 110));
  for (let k = 0; k < 7; k++) { const on = Math.sin(t * 7 + seed * 3.1 + k * 2.3) > 0.1; X.fillStyle = on ? GREEN : '#2f4a2f'; X.fillRect(x + w * 0.12, y - h + h * 0.2 + k * h * 0.105, w * 0.76, h * 0.045); }
  if (logo !== undefined) { rr(x + w * 0.1, y - h + h * 0.04, w * 0.8, h * 0.11, 3); fs(logo > 0 ? '#0b0d12' : '#3a4048', 2); if (logo > 0) { txt(x + w / 2, y - h + h * 0.095, 'NVIDIA', h * 0.07, logo > 0.5 ? GREEN : '#4a5a3a'); } }
}
function r4_hall(t) {
  X.fillStyle = '#0c1014'; X.fillRect(-400, -400, 2080, 1520); X.fillStyle = '#161c22'; X.fillRect(-400, 300, 2080, 1000);
  for (let i = 0; i < 9; i++) line(640 + (i - 4) * 40, 300, 640 + (i - 4) * 420, 900, 2, '#222b33');
  for (let d = 9; d >= 0; d--) { const s = 1 / (1 + d * 0.32), fy = 300 + 360 * s, h = 330 * s, w = 120 * s;
    for (const k of [-1, 1]) { const x = 640 + k * (180 + 380 * s) - (k < 0 ? w : 0); r4_rack(x, fy, w, h, t, d * 2 + k, 1);
      if (d < 9) { const s2 = 1 / (1 + (d + 1) * 0.32), x2 = 640 + k * (180 + 380 * s2); X.save(); X.globalAlpha = 0.7; line(x + w / 2, fy - h, x2, 300 + 360 * s2 - 330 * s2, 3 * s, '#3d6b1f'); X.restore(); } } }
  for (let i = 0; i < 6; i++) { const p = (t * 0.6 + i / 6) % 1; X.save(); X.globalAlpha = 0.5 * (1 - p); line(640 - 300, 300 - 60 - p * 80, 640 + 300, 300 - 60 - p * 80, 2, '#8fd14f'); X.restore(); }
}

// ---------- the H100 shop + its queue ----------
const R4_SLOTS = (() => { const a = []; for (let i = 0; i < 7; i++) a.push([630 + i * 66, 600, 0.6]); for (let i = 0; i < 8; i++) { const u = i / 8; a.push([1110 + u * 70, 588 - u * 190, 0.56 - u * 0.36]); } return a; })();
function r4_shop(c, o = {}) {
  const t = c.t; sky('#a9d6f5', '#e8f4fb');
  for (let i = 0; i < 6; i++) { const bx = -40 + i * 230, bh = 260 + rnd(i * 7) * 120; rr(bx, 560 - bh, 200, bh, 4); fs('#c8d3dc', 2); }
  rr(1060, 330, 260, 240, 0); fs('#b5563c', 3); for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { rr(1180 + k * 60, 350 + r * 64, 36, 40, 3); fs('#f3e6c4', 2); }
  poly([[1070, 600], [1150, 380], [1210, 380], [1280, 600]]); fs('#8e949c', 0); line(1070, 600, 1150, 380, 3); line(1280, 560, 1210, 380, 3);
  rr(1040, 360, 120, 210, 0); fs('#d9a066', 3);
  X.fillStyle = '#c9c3b8'; X.fillRect(-50, 560, 1380, 72); X.fillStyle = '#5d6168'; X.fillRect(-50, 632, 1380, 120); line(-50, 560, 1330, 560, 3); line(-50, 632, 1330, 632, 3);
  for (let i = 0; i < 8; i++) { X.fillStyle = '#e8e2d3'; X.fillRect(i * 180 + 40, 676, 90, 10); }
  rr(60, 200, 560, 362, 4); fs('#efe7d8', 4);
  const fl = o.signFlash ? 0.5 + 0.5 * Math.sin(t * 14) : 1; rr(100, 222, 480, 84, 10); fs('#0b0f1a', 4); glow(340, 264, 260, 'rgba(118,185,0,A)', 0.35 * fl); txt(340, 266, 'H100', 66, fl > 0.5 ? '#a6e35a' : GREEN);
  rr(100, 330, 300, 214, 4); fs('#f6edd8', 4); X.save(); X.beginPath(); X.rect(102, 332, 296, 210); X.clip();
  for (let r = 0; r < 2; r++) { rr(110, 352 + r * 46, 280, 8, 2); fs('#8a6a4a', 2); for (let k = 0; k < 6; k++) { rr(122 + k * 44, 330 + r * 46, 30, 22, 2); fs(GREEN, 2); } }
  P('jnow', { x: 250, y: 610, s: 0.5, t, f: 0, pose: o.jpose || 'gesture', eyes: o.jeyes || 'dot', mouth: 'smile' });
  deskTable(110, 390, 500, '#8a6a4a'); rr(230, 470, 40, 30, 3); fs('#2c2f36', 2); txt(250, 485, 'H100', 12, GREEN);
  X.restore(); line(250, 332, 250, 542, 3); rr(96, 540, 308, 10, 3); fs('#cfc6b4', 3);
  rr(440, 344, 130, 218, 4); fs('#3b2f2a', 4); glow(505, 450, 120, 'rgba(255,220,150,A)', 0.25);
  const n = Math.round((o.fill ?? 1) * R4_SLOTS.length);
  for (let j = R4_SLOTS.length - 1; j >= 0; j--) { const [sx, sy, ss] = R4_SLOTS[j]; let x = sx, y = sy, a = j < n ? 1 : 0;
    if (o.arrive) { const p = ease(clamp((o.arrive - j * 0.1) / 0.6)); a = p > 0 ? 1 : 0; x = lerp(sx + (j < 7 ? 520 - j * 30 : 120), sx, p); y = j < 7 ? sy : lerp(sy - 40, sy, p); }
    if (!a) continue; const col = ['#2b2f3a', '#3d4452', '#323846'][j % 3]; r4_sil(x + Math.sin(twos(t) * 3 + j) * 3, y, ss, col, t, { bob: 1, bag: j % 2 === 0, tie: j % 3 === 1 }); }
  rr(1040, 360, 22, 210, 0); fs('#d9a066', 0);
}

// ---------- the USA / China map with the wall ----------
function r4_wall(x, base, h, gap = 0) {
  if (h <= 0) return; const w = 56; rr(x - w / 2, base - h, w, h, 3); fs('#9a8f84', 4);
  for (let r = 0; r * 26 < h - 4; r++) { const y = base - r * 26; line(x - w / 2, y, x + w / 2, y, 2, '#6f665d'); line(x + (r % 2 ? -8 : 10), y, x + (r % 2 ? -8 : 10), y - 26, 2, '#6f665d'); }
  if (gap > 0) { rr(x - w / 2 - 2, base - 46 * gap, w + 4, 46 * gap + 2, 6); fs('#e3d9c6', 3); }
}
function r4_cn(c, o = {}) {
  const t = c.t; BG.map(t); for (let i = 0; i < 5; i++) { const y = 200 + i * 90 + Math.sin(t + i) * 4; line(560, y, 600, y, 2, '#a9cfe3'); line(690, y + 40, 730, y + 40, 2, '#a9cfe3'); }
  if (o.domes) { const u = o.domes; X.save(); X.translate(330, 290); X.scale(u, u); rr(-40, -10, 80, 26, 3); fs('#fff', 3); ell(0, -10, 28, 26); fs('#fff', 3); line(0, -36, 0, -52, 3); X.restore();
    X.save(); X.translate(980, 290); X.scale(u, u); rr(-44, -6, 88, 24, 3); fs('#c0392b', 3); poly([[-56, -6], [0, -34], [56, -6]]); fs('#e8b33a', 3); X.restore(); }
  if (o.wall > 0) r4_wall(640, 560, o.wall, o.gap || 0);
}
function r4_flow(t, n, stopAt = 1e9, col = GREEN) {
  for (let i = 0; i < n; i++) { const p = (t * 0.35 + i / n) % 1, x = lerp(430, 880, p), y = 330 - Math.sin(p * Math.PI) * 170;
    if (x > stopAt) { const k = (x - stopAt) / 60; chip(stopAt - 20 - k * 12, 330 - Math.sin(((stopAt - 430) / 450) * Math.PI) * 170 + k * k * 60, 0.2, col); continue; } chip(x, y, 0.22, col); }
}
function r4_bag(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, -50, 58, 52); fs('#c8a26a', 4); rr(-22, -112, 44, 22, 8); fs('#b08850', 3); line(-26, -96, 26, -96, 4); txt(0, -48, '$', 56, '#3c6e47'); X.restore(); shadowAt(x, y, 110 * s, 0.25); }

// ---------- podium on the keynote stage ----------
function r4_podium(t, tall = 0) {
  op_stage(t, { lights: 1, logo: 0 });
  const steps = [[400, 560, 160, 110, '2'], [560, 560, 160, 190, '1'], [720, 560, 160, 70, '3']];
  for (const [x, y, w, h, n] of steps) { rr(x, y - h, w, h, 4); fs(n === '1' ? '#e9e4c8' : '#c9c4ad', 4); txt(x + w / 2, y - h / 2 + 4, n, 54, INK); }
  if (tall > 0) { const h = 360 * ease(tall); rr(920, 560 - h, 170, h, 4); fs(GOLD, 4); if (h > 80) txt(1005, 560 - h + 50, '$4T', 46, INK); }
}
function r4_confetti(t, n, a = 1, y0 = -40) {
  for (let i = 0; i < n; i++) { const x = rnd(i) * 1280 + Math.sin(t * 2 + i) * 20, y = ((t * (120 + rnd(i + 3) * 120) + rnd(i + 7) * 800) % 820) + y0;
    X.save(); X.globalAlpha = a; X.translate(x, y); X.rotate(t * 3 + i); X.fillStyle = [GREEN, GOLD, '#fff', '#2e86ab'][i % 4]; X.fillRect(-7, -4, 14, 8); X.restore(); }
}

// ---------- the DGX-1 (fallback if a3_ai.js has none) ----------
function r4_dgx(x, y, s = 1, signed = true) {
  X.save(); X.translate(x, y); X.scale(s, s); poly([[-150, -170], [150, -170], [200, -240], [-100, -240]]); fs('#d4b13a', 4);
  rr(-150, -170, 300, 170, 6); fs('#c9a227', 4); for (let k = 0; k < 5; k++) { X.fillStyle = '#1c1d22'; X.fillRect(-126, -150 + k * 26, 252, 12); }
  rr(-60, -32, 120, 22, 4); fs('#1c1d22', 2); txt(0, -21, 'DGX-1', 16, GOLD);
  if (signed) { X.lineWidth = 4; X.strokeStyle = INK; X.beginPath(); X.moveTo(-70, -200); for (let i = 0; i <= 24; i++) X.lineTo(-70 + i * 8 + 10, -205 + Math.sin(i * 1.5) * 12 - (i % 6 === 0 ? 10 : 0)); X.stroke(); line(-60, -186, 110, -190, 3); }
  X.restore();
}
function r4_dgxAny(x, y, s, signed, t = 0) { if (typeof ai3_dgx === 'function') ai3_dgx(x, y, s, signed, t); else r4_dgx(x, y, s, signed); }

// =====================================================================================================
// --- a4_card ---
def('a4_card:typing', c => {             // dark screen, one empty chat box; fingers type the question; the cursor blinks
  r4_desk(c.t); r4_chatWin(270, 30, 740, 250, { q: clamp(c.since('types') / 1.9), t: c.t });
  poly([[250, 420], [1030, 420], [1090, 600], [190, 600]]); fs('#2b2f3a', 4);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) { const x0 = 262 + r * 12 + k * 64 - r * 4; rr(x0, 434 + r * 38, 54, 30, 5); fs('#3c4250', 2); }
  const typing = c.since('types') > 0 && c.since('types') < 2.0, q = twos(c.t);
  const lb = typing && Math.floor(q * 12) % 2 === 0 ? 10 : 0, rb = typing && Math.floor(q * 12) % 2 === 1 ? 10 : 0;
  r4_hand(520 + Math.sin(q * 5) * 20, 490 + lb, 0.35, 1.2, '#4f7cac'); r4_hand(760 + Math.cos(q * 6) * 20, 490 + rb, -0.35, 1.2, '#4f7cac');
}, { push: [1.0, 1.04], focus: [640, 300] });

// --- a4_chatgpt ---
def('a4_chatgpt:chat_box', c => {         // the box answers: words spill out; CHATGPT lights up in the title bar
  r4_desk(c.t); r4_chatWin(270, 80, 740, 430, { sent: 1, ans: c.tc * 26, t: c.t, title: c.since('ChatGPT') / 0.3, noCursor: 1 });
  r4_scr(() => tag(200, 580, 'NOV 2022', c.since('November') / 0.35, 30));
}, { push: [1.3, 1.36], focus: [640, 280] });
def('a4_chatgpt:signed_dgx', c => {       // the signed DGX-1 in a corner of the lab; the signature glints on "signed"
  X.fillStyle = '#eef1f4'; X.fillRect(-200, -200, 1680, 1120); X.fillStyle = '#e1e6eb'; X.fillRect(860, -200, 620, 1120); line(860, -200, 860, 560, 4, '#c5ccd3');
  X.fillStyle = '#c9d1d8'; X.fillRect(-200, 560, 1680, 400); line(-200, 560, 1480, 560, 3);
  rr(120, 140, 300, 180, 4); fs('#fff', 4); for (let k = 0; k < 4; k++) line(150, 180 + k * 30, 380 - (k % 2) * 60, 180 + k * 30, 5, '#c5ccd3');
  rr(1000, 300, 48, 60, 6); fs('#c46a3a', 3); for (let i = 0; i < 5; i++) { ell(1024 + (i - 2) * 14, 280 - (i % 2) * 30, 18, 34, (i - 2) * 0.3); fs('#5e9e5a', 2.5); }
  shadowAt(730, 560, 480, 0.2); rr(500, 470, 460, 90, 6); fs('#8a8f97', 4);
  r4_dgxAny(730, 470, 1.0, 1, c.t);
  const g = c.since('signed'); if (g > -0.2) { const p = clamp(g / 0.8); glint(lerp(640, 880, p), 318, 1.8, c.t); glow(lerp(640, 880, p), 318, 90, 'rgba(255,255,255,A)', 0.5 * (1 - p)); }
}, { push: [1.25, 1.35], focus: [730, 380] });
def('a4_chatgpt:users', c => {            // a world map fills with people dots; 100 MILLION
  sky('#cfe8f5', '#eaf5fb'); const land = [[300, 260, 170, 110], [400, 480, 80, 120], [660, 230, 90, 70], [680, 430, 110, 130], [930, 260, 220, 120], [1050, 520, 90, 60]];
  for (const [x, y, a, b] of land) { ell(x, y, a, b); fs('#b8d8a8', 4); }
  const n = Math.floor(420 * ease(clamp(c.tc / (c.dur * 0.9)))); for (let i = 0; i < n; i++) { const L = land[i % land.length], a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 99)) * 0.85;
    circ(L[0] + Math.cos(a) * L[2] * r, L[1] + Math.sin(a) * L[3] * r, 6); fs(['#f6f1e6', '#ffd84a', '#2e86ab'][i % 3], 1.5); }
  tag(640, 140, '100 MILLION', (c.tc - 0.1) / 0.3, 40);
}, { push: [1.0, 1.06], focus: [640, 380] });
def('a4_chatgpt:crowd_phones', c => {     // crowds of people typing on their phones; a users count runs up
  sky('#f3d9b1', '#fbeedd'); for (let i = 0; i < 7; i++) { const bx = i * 190 - 20, bh = 180 + rnd(i + 4) * 160; rr(bx, 420 - bh, 160, bh + 40, 4); fs('#e2c6a0', 2); }
  X.fillStyle = '#c9b89e'; X.fillRect(0, 400, 1280, 320); line(0, 400, 1280, 400, 3);
  const looks = ['staff', 'staff2', 'suit', 'suit2', 'gamer', 'waitress', 'miner', 'bro'];
  const rows = [[400, 0.42, 9, 60], [500, 0.56, 7, 20], [610, 0.7, 6, 90]];
  rows.forEach(([y, s, n, off], r) => { for (let i = 0; i < n; i++) { const x = off + (i + 0.5) * (1180 - off) / n + (r % 2) * 30, k = looks[(i + r * 3) % looks.length], sh = y - 172 * s * (LOOK[k].s || 1), ss = s * (LOOK[k].s || 1);
    const tap = Math.floor(twos(c.t) * 12 + i + r) % 2 ? 3 : 0; shadowAt(x, y, 90 * ss);
    P(k, { x, y, s, t: c.t + i, eyes: 'down', mouth: (i + r) % 3 ? 'smile' : 'flat', L: [x - 12 * ss, sh + 44 * ss + tap], R: [x + 12 * ss, sh + 44 * ss - tap], seed: i * 7 + r,
      holdR: (hx, hy) => { rr(hx - 14, hy - 30, 22, 36, 4); fs('#2b2f3a', 2); X.fillStyle = 'rgba(160,220,255,.9)'; X.fillRect(hx - 11, hy - 27, 16, 28); } });
    const p = (c.t * 0.7 + rnd(i * 5 + r)) % 1; if ((i + r) % 2 === 0) { X.save(); X.globalAlpha = 1 - p; const bx = x + 20 * ss, by = sh - 150 * ss - p * 60; rr(bx, by, 50, 28, 10); fs('#fff', 2); for (let d = 0; d < 3; d++) { circ(bx + 13 + d * 12, by + 14, 3); fs(INK, 0); } X.restore(); } } });
  const v = Math.round(100000000 * ease(clamp(c.since('hundred') / 1.3))); rr(60, 40, 400, 70, 12); fs('rgba(12,16,22,.86)', 3); txt(90, 76, 'USERS ' + v.toLocaleString('en-US'), 36, '#fff', 'left');
}, { push: [1.0, 1.05], focus: [640, 420] });
def('a4_chatgpt:answer_cu', c => {        // close on one answer appearing in the box, word by word
  r4_desk(c.t); r4_chatWin(270, 80, 740, 430, { sent: 1, hideQ: 1, ans: 8 + c.tc * 32, t: c.t, title: 1, noCursor: 1 });
}, { push: [2.0, 2.15], focus: [500, 330] });
def('a4_chatgpt:hall', c => {             // pull back from the chat box: the answer comes from a hall of humming chips
  r4_hall(c.t); line(640, 470, 640, 640, 6, '#3d6b1f'); for (const k of [-1, 1]) { X.save(); X.globalAlpha = 0.8; line(640, 640, 640 + k * 520, 700, 5, '#3d6b1f'); X.restore(); }
  rr(530, 380, 220, 140, 8); fs('#2b2f3a', 3); r4_chatWin(540, 390, 200, 120, { sent: 1, ans: 200, t: c.t, title: 1, noCursor: 1 }); rr(620, 520, 40, 30, 3); fs('#2b2f3a', 3);
  const p = (c.t * 1.4) % 1; circ(640, lerp(640, 550, p), 7); fs('#a6e35a', 0); glow(640, lerp(640, 550, p), 40, 'rgba(166,227,90,A)', 0.6);
}, { push: [3.4, 1.0], focus: [640, 450] });
def('a4_chatgpt:racks', c => {            // rows of racks wired together; green pulses run along the cables
  X.fillStyle = '#0f1418'; X.fillRect(-200, -200, 1680, 1120); X.fillStyle = '#182026'; X.fillRect(-200, 560, 1680, 400); line(-200, 560, 1480, 560, 3, '#2a343c');
  for (let i = 0; i < 16; i++) line(i * 90 - 40, 560, i * 140 - 400, 760, 2, '#222b33');
  const xs = [70, 300, 530, 760, 990]; for (let i = 0; i < 5; i++) { r4_rack(xs[i], 560, 190, 400, c.t, i, 1); shadowAt(xs[i] + 95, 560, 200, 0.3); }
  for (let i = 0; i < 4; i++) for (const yy of [150, 175]) { const x0 = xs[i] + 170, x1 = xs[i + 1] + 20; X.beginPath(); X.moveTo(x0, yy); X.quadraticCurveTo((x0 + x1) / 2, yy + 50, x1, yy); X.lineWidth = 6; X.strokeStyle = '#2e4a1e'; X.stroke();
    const p = (c.t * 1.2 + i * 0.3 + yy / 100) % 1, px = lerp(x0, x1, p), py = yy + 2 * p * (1 - p) * 50; circ(px, py, 7); fs('#c6f07a', 0); glow(px, py, 30, 'rgba(166,227,90,A)', 0.7); }
}, { push: [1.0, 1.06], focus: [640, 360] });
def('a4_chatgpt:rack_logos', c => {       // close on rack fronts: the NVIDIA logos light up, one rack after another; most of them
  X.fillStyle = '#0f1418'; X.fillRect(-200, -200, 1680, 1120); X.fillStyle = '#182026'; X.fillRect(-200, 640, 1680, 400);
  const order = [1, 3, 0, 4, 2], nv = [1, 1, 0, 1, 1]; for (let i = 0; i < 5; i++) { const on = c.since('Most') - order[i] * 0.22, lit = nv[i] ? clamp(on / 0.15) : 0;
    r4_rack(60 + i * 240, 680, 200, 620, c.t, i * 3, nv[i] ? (lit > 0 ? lit : 0.01) : 0); if (lit > 0) glow(160 + i * 240, 120, 160, 'rgba(118,185,0,A)', 0.4 * lit); }
}, { push: [1.0, 1.05], focus: [640, 300] });

// --- a4_h100 ---
def('a4_h100:shop_queue', c => {          // a queue of tech bosses out of the shop door and round the block; the H100 sign
  r4_shop(c, { fill: 1, signFlash: c.since('H100') > 0 && c.since('H100') < 0.8 });
}, { push: [1.0, 1.05], focus: [640, 420] });
def('a4_h100:list', c => {                // a very long waiting list unrolls off a clipboard
  wallRoom('#f0e6d6', '#a68b6d', 640); for (let r = 0; r < 3; r++) { rr(-40, 120 + r * 160, 1360, 14, 3); fs('#8a6a4a', 3); }
  const L = lerp(60, 900, ease(clamp(c.since('waiting') / 1.2 + 0.1))); X.save(); X.translate(640, 0);
  rr(-170, 180, 340, L, 2); fs('#fbf7ee', 3); X.save(); X.beginPath(); X.rect(-170, 180, 340, L); X.clip();
  for (let i = 0; i < 40; i++) { const y = 250 + i * 34; txt(-130, y, (i < 8 ? String(i + 1) : String(i * 137 + 9)) + '.', 20, '#c0392b', 'left', 'Hand'); line(-80, y, 130 - (i % 3) * 30, y, 4, '#9aa3ad'); }
  X.restore(); const ry = 180 + L; if (ry < 760) { ell(0, ry, 176, 22); fs('#efe9da', 3); }
  rr(-200, 80, 400, 140, 14); fs('#8a6a4a', 4); rr(-60, 64, 120, 40, 8); fs('#bfc5cc', 3); txt(0, 160, 'WAITING LIST', 40, '#fff');
  X.restore(); r4_hand(860, 150, -1.9, 1.1, '#1b1c20');
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a4_h100:bank_counter', c => {        // a founder slides a chip across the bank counter; the teller pushes a loan back
  wallRoom('#e8dcc4', '#8a7a62'); for (const x of [120, 1160]) { rr(x - 30, 120, 60, 480, 4); fs('#f4ecdc', 3); rr(x - 44, 100, 88, 26, 4); fs('#f4ecdc', 3); }
  rr(440, 80, 400, 70, 8); fs('#2b4a3a', 4); txt(640, 116, 'BANK', 46, GOLD);
  P('suit2', { x: 930, y: 600, s: 0.92, f: -1, t: c.t, eyes: c.since('chips') > 0 ? 'wide' : 'dot', mouth: 'flat', seed: 4 });
  rr(560, 430, 660, 24, 4); fs('#e9e4dc', 4); rr(575, 454, 630, 146, 4); fs('#c9bfae', 4); for (let i = 0; i < 4; i++) { rr(600 + i * 150, 480, 120, 90, 6); fs('#bdb29f', 2); }
  const cu = ease(clamp(c.since('chips') / 0.9)), cx = lerp(600, 820, cu); chip(cx, 412, 0.32); if (cu > 0 && cu < 1) for (let k = 0; k < 3; k++) line(cx - 50 - k * 22, 410 + k * 6, cx - 34 - k * 22, 410 + k * 6, 3, '#9aa3ad');
  const lu = ease(clamp(c.since('loans') / 0.7)); if (lu > 0) { cash(lerp(880, 680, lu), 424, 3); }
  P('suit2', { x: 930, y: 600, s: 0.92, f: -1, t: c.t, mouth: 'flat', only: 'arms', R: lu > 0 ? [lerp(900, 720, lu), 418] : null, seed: 4 });
  P('gamer', { x: 470, y: 600, s: 0.95, f: 1, t: c.t, R: [Math.min(cx - 12, 548), 418], mouth: lu > 0.5 ? 'smile' : 'flat', eyes: lu > 0.5 ? 'dot' : 'dot' }); shadowAt(470, 600, 100);
  if (lu > 0) tag(740, 340, 'LOAN', c.since('loans') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('a4_h100:vault_card', c => {          // a vault with a graphics card on a velvet cushion; a little house is turned away at the door
  X.fillStyle = '#5d636b'; X.fillRect(-200, -200, 1680, 1120); for (let i = 0; i < 12; i++) line(i * 120, -200, i * 120, 600, 2, '#4f555c');
  X.fillStyle = '#3e434a'; X.fillRect(-200, 600, 1680, 400); line(-200, 600, 1480, 600, 3);
  circ(250, 330, 240); fs('#868d96', 6); circ(250, 330, 200); fs('#2a2e34', 4); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(250 + Math.cos(a) * 220, 330 + Math.sin(a) * 220, 9); fs('#c9ced4', 2); }
  X.save(); X.translate(250, 330); X.scale(0.25, 1); circ(-560, 0, 240); fs('#a0a7b0', 6); X.restore();
  rr(700, 440, 200, 160, 6); fs('#7a1f2a', 4); ell(800, 440, 130, 34); fs('#b0263a', 4); ell(800, 430, 100, 22); fs('#c93a4c', 3);
  const g = clamp(c.since('card') / 0.4); glow(800, 380, 260, 'rgba(255,240,180,A)', 0.25 + 0.35 * g); card(800, 400 - 6 * Math.sin(c.t * 2), 1.4, -0.05);
  glint(870, 380, 1 + g, c.t);
  const hu = c.since('instead'), back = c.since('house');
  let hx = lerp(-80, 330, ease(clamp(hu / 1.0))); if (back > 0) hx = lerp(330, 120, easeOutBack(clamp(back / 0.5)) * 0.9 + 0.1 * clamp(back / 0.5));
  const hop = Math.abs(Math.sin(c.t * 9)) * 16 * (back > 0 && back < 0.5 ? 2 : 1); X.save(); X.translate(hx, 600 - hop); X.rotate(back > 0 && back < 0.5 ? -0.25 : 0);
  rr(-40, -70, 80, 70, 4); fs('#f3e6c4', 3); poly([[-52, -68], [0, -112], [52, -68]]); fs('#c0392b', 3); rr(-12, -36, 24, 36, 3); fs('#7a4a2a', 2.5); X.restore(); shadowAt(hx, 600, 90);
  if (back > 0) { X.save(); X.translate(470, 600); line(0, 0, 0, -150, 6, '#c9a227'); rr(-70, -230, 140, 90, 10); fs('#c0392b', 4); txt(0, -186, 'NO', 46, '#fff'); X.restore(); }
}, { push: [1.0, 1.05], focus: [560, 400] });

// --- a4_tsmc ---
def('a4_tsmc:blueprint', c => {           // Jensen draws a chip blueprint on a drafting board; he glances up on "strange"
  BG.lab(c.t); const q = twos(c.t), up = c.since('strange') > 0 && c.since('strange') < 1.1;
  P('jnow', { x: 640, y: 640, s: 1.3, t: c.t, f: 0, look: up ? 0 : -0.3, eyes: up ? 'wide' : 'down', mouth: up ? 'o' : 'flat' });
  poly([[380, 428], [900, 428], [940, 640], [340, 640]]); fs('#8a6a4a', 4); poly([[410, 440], [870, 440], [900, 600], [380, 600]]); fs('#2c5aa0', 3);
  for (let i = 0; i < 9; i++) line(400 + i * 56, 444, 390 + i * 58, 596, 1.5, 'rgba(255,255,255,.18)');
  const path = [[600, 452], [740, 452], [740, 520], [600, 520], [600, 452]], P0 = c.tc * 0.7; let hand = path[0];
  X.lineWidth = 4; X.strokeStyle = '#e8f1ff'; X.beginPath(); X.moveTo(...path[0]); for (let i = 1; i < path.length; i++) { const p = clamp(P0 * 4 - (i - 1)); if (p <= 0) break; const [ax, ay] = path[i - 1], [bx, by] = path[i]; hand = [lerp(ax, bx, p), lerp(ay, by, p)]; X.lineTo(...hand); } X.stroke();
  if (P0 > 1) for (let k = 0; k < 5; k++) line(620 + k * 26, 452, 620 + k * 26, 438, 3, '#e8f1ff');
  rr(640, 470, 60, 32, 3); fs(null, 0); X.lineWidth = 3; X.strokeStyle = '#e8f1ff'; X.stroke();
  const hx = hand[0] + Math.sin(q * 20) * 3, hy = hand[1];
  P('jnow', { x: 640, y: 640, s: 1.3, t: c.t, f: 0, only: 'arms', R: [hx, hy], L: [520, 470], holdR: (x, y) => { X.save(); X.translate(x, y); X.rotate(0.5); rr(-4, -46, 8, 44, 3); fs(GOLD, 2); X.restore(); } });
}, { push: [1.0, 1.04], focus: [640, 420] });
def('a4_tsmc:no_factory', c => {          // NVIDIA's building: no chimneys; a question mark; then blueprints fly out on "draws"
  sky('#9fd3f2', '#e6f4fb'); X.fillStyle = '#8fc06a'; X.fillRect(-200, 520, 1680, 400); line(-200, 520, 1480, 520, 3);
  poly([[330, 520], [430, 260], [850, 260], [950, 520]]); fs('#2b2f3a', 5); for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) { rr(400 + k * 70 - (3 - r) * 0, 290 + r * 56, 50, 34, 3); fs('#5d8fb0', 2); }
  rr(520, 220, 240, 56, 8); fs('#0b0d12', 4); txt(640, 248, 'NVIDIA', 38, GREEN);
  const m = c.since('manufacture'); if (m > 0) { X.save(); X.setLineDash([10, 8]); for (const x of [480, 800]) { rr(x - 24, 120, 48, 100, 2); X.lineWidth = 3; X.strokeStyle = '#7a8088'; X.stroke(); } X.restore();
    for (const x of [480, 800]) { const u = clamp((m - 0.3) / 0.25); line(x - 30, 130, lerp(x - 30, x + 30, u), lerp(130, 210, u), 7, '#c0392b'); line(x + 30, 130, lerp(x + 30, x - 30, u), lerp(130, 210, u), 7, '#c0392b'); }
    const qu = easeOutBack(clamp((m - 0.5) / 0.4)); if (qu > 0) { X.save(); X.translate(640, 130 + Math.sin(c.t * 4) * 6); X.scale(qu, qu); otxt(0, 0, '?', 110, GOLD); X.restore(); } }
  const d = c.since('draws'); for (let i = 0; i < 4; i++) { const p = clamp((d - i * 0.18) / 1.0); if (p <= 0) continue; const x = lerp(900, 1240, p), y = lerp(380, 300 - i * 30, p) - Math.sin(p * Math.PI) * 60;
    X.save(); X.translate(x, y); X.rotate(-0.2 + Math.sin(c.t * 5 + i) * 0.1); rr(-36, -24, 72, 48, 3); fs('#2c5aa0', 2.5); rr(-14, -10, 28, 20, 2); X.lineWidth = 2; X.strokeStyle = '#e8f1ff'; X.stroke(); X.restore(); }
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a4_tsmc:fab_wide', c => {            // a giant clean room: blueprints ride in, chips come out; workers in white suits
  wallRoom('#eef2f5', '#d5dde3'); for (let i = 0; i < 5; i++) { rr(80 + i * 250, 30, 160, 14, 4); fs('#fff', 2); glow(160 + i * 250, 40, 120, 'rgba(220,235,255,A)', 0.3); }
  const tu = clamp(c.since('TSMC') / 0.3); rr(470, 70, 340, 80, 10); fs('#fff', 4); txt(640, 112, 'TSMC', 54, tu > 0 ? '#c0392b' : '#c9d1d8'); if (tu > 0) glow(640, 110, 220, 'rgba(255,90,90,A)', 0.2 * tu);
  for (let i = 0; i < 3; i++) P('white', { x: 420 + i * 300, y: 600, s: 0.8, f: i === 1 ? -1 : 1, t: c.t + i, R: [420 + i * 300 + (i === 1 ? -50 : 50) + Math.sin(twos(c.t) * 4 + i) * 10, 430], seed: i * 5, mouth: '' });
  rr(40, 440, 1200, 30, 10); fs('#9aa5ad', 3); for (let k = 0; k < 24; k++) { const x = 50 + ((k * 52 + c.t * 80) % 1180); line(x, 444, x, 466, 2, '#7d8890'); }
  for (let i = 0; i < 3; i++) { const x = 190 + i * 300; rr(x, 300, 160, 140, 10); fs('#c9d6df', 4); rr(x + 20, 320, 120, 50, 6); fs('#7fb3d5', 3); circ(x + 135, 410, 10); fs(Math.sin(c.t * 6 + i) > 0 ? GREEN : '#2f4a2f', 2); rr(x, 410, 160, 30, 0); fs('#1f2a30', 0); }
  for (let k = 0; k < 8; k++) { const x = ((k * 160 + c.t * 80) % 1300) - 20, chipNow = x > 700; if ((x > 190 && x < 350) || (x > 490 && x < 650) || (x > 790 && x < 950)) continue;
    if (chipNow) chip(x, 428, 0.2); else { rr(x - 28, 412, 56, 28, 2); fs('#2c5aa0', 2); rr(x - 10, 418, 20, 14, 1); X.lineWidth = 2; X.strokeStyle = '#e8f1ff'; X.stroke(); } }
  for (let i = 0; i < 3; i++) P('white', { x: 420 + i * 300, y: 600, s: 0.8, f: i === 1 ? -1 : 1, t: c.t + i, only: 'arms', R: [420 + i * 300 + (i === 1 ? -50 : 50) + Math.sin(twos(c.t) * 4 + i) * 10, 430], seed: i * 5 });
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a4_tsmc:island', c => {              // an island on the map; a pin drops; TAIWAN
  X.fillStyle = '#7fb8dc'; X.fillRect(-200, -200, 1680, 1120); for (let i = 0; i < 9; i++) { const y = 80 + i * 70, o = (c.t * 20 + i * 50) % 120; line(o + 40 + (i % 2) * 300, y, o + 90 + (i % 2) * 300, y, 3, '#a9d2ea'); line(o + 760, y + 30, o + 810, y + 30, 3, '#a9d2ea'); }
  X.beginPath(); X.moveTo(-200, -200); X.lineTo(520, -200); X.bezierCurveTo(500, 120, 560, 200, 470, 330); X.bezierCurveTo(420, 420, 520, 520, 380, 640); X.lineTo(-200, 900); X.closePath(); fs('#e8d9a8', 4); txt(200, 300, 'CHINA', 44, '#8a6a3a');
  X.save(); X.translate(720, 400); X.rotate(0.35); ell(0, 0, 70, 160); fs('#f2e2b0', 4); ell(0, 0, 56, 144); fs('#8fc06a', 3); ell(10, -20, 22, 60); fs('#6fa04f', 0); X.restore();
  const pu = clamp(c.since('factories') / 0.4); if (pu > 0) { const py = lerp(150, 380, easeOutBack(pu)); X.save(); X.translate(730, py); poly([[0, 0], [-22, -40], [22, -40]]); fs('#c0392b', 3); circ(0, -48, 24); fs('#c0392b', 3); circ(0, -48, 9); fs('#fff', 0); X.restore(); }
  tag(890, 300, 'TAIWAN', c.since('Taiwan') / 0.35, 38);
}, { push: [1.0, 1.12], focus: [720, 400] });
def('a4_tsmc:boy_shore', c => {           // a faint picture of the boy with his suitcase on the island's shore; the fabs light up on "now"
  sky('#f6c58a', '#fde6c4'); X.fillStyle = '#7fb8dc'; X.fillRect(-200, 340, 1680, 260); for (let i = 0; i < 5; i++) { const o = (c.t * 25 + i * 70) % 200; line(100 + o + i * 230, 380 + i * 40, 150 + o + i * 230, 380 + i * 40, 3, '#a9d2ea'); }
  X.beginPath(); X.moveTo(-200, 600); X.bezierCurveTo(300, 560, 800, 580, 1480, 540); X.lineTo(1480, 900); X.lineTo(-200, 900); fs('#f2e2b0', 4);
  X.beginPath(); X.moveTo(740, 560); X.bezierCurveTo(820, 330, 1100, 300, 1480, 360); X.lineTo(1480, 560); fs('#8fc06a', 4);
  const on = clamp(c.since('now') / 0.3); for (let i = 0; i < 3; i++) { const x = 900 + i * 130, y = 420 - i * 10; rr(x, y, 110, 90, 4); fs('#eef2f5', 3); for (let k = 0; k < 3; k++) { rr(x + 12 + k * 32, y + 20, 22, 18, 2); fs(on > 0 && (k + i) % 4 !== 3 ? '#ffe28a' : '#9aa5ad', 2); } }
  if (on > 0) glow(1030, 450, 280, 'rgba(255,226,138,A)', 0.4 * on);
  const f = clamp(c.tc / 0.6); X.save(); X.globalAlpha = 0.55 * f; X.filter = 'sepia(0.9)';
  ell(380, 470, 210, 190); X.fillStyle = 'rgba(255,245,225,.35)'; X.fill();
  suitcase(320, 600, 0.55, '#8a5a33'); P('jkid', { x: 380, y: 600, s: 1.1, f: -1, t: c.t, R: [322, 540], eyes: 'dot', mouth: 'flat', look: -0.6 }); X.restore(); X.filter = 'none';
}, { push: [1.0, 1.05], focus: [640, 420] });
def('a4_tsmc:chip_glow', c => {           // a chip held up in a white glove, glowing
  X.fillStyle = '#34404c'; X.fillRect(-200, -200, 1680, 1120); for (let i = 0; i < 14; i++) { X.save(); X.translate(640, 300); X.rotate(i * Math.PI / 7 + c.t * 0.3); X.globalAlpha = 0.12; poly([[0, 0], [-60, -900], [60, -900]]); X.fillStyle = '#fff'; X.fill(); X.restore(); }
  const y = lerp(820, 470, easeOutBack(clamp(c.tc / 0.7))), g = 0.4 + 0.4 * clamp(c.since('sought') / 0.4);
  glow(640, y - 150, 380, 'rgba(160,255,90,A)', g); r4_hand(640, y, 0, 1.6, '#e9eef2', '#f8fafc'); chip(640, y - 150, 1.3); glint(700, y - 210, 1.4, c.t); glint(580, y - 110, 1, c.t + 1);
}, { push: [1.0, 1.05], focus: [640, 320] });

// --- a4_china ---
def('a4_china:map', c => {               // the map; chips flow from America toward China; the NVIDIA badge grows; government buildings pop up
  r4_cn(c, { domes: easeOutBack(clamp(c.since('governments') / 0.4)) }); r4_flow(c.t, 6);
  const g = 0.6 + 0.4 * easeOutBack(clamp(c.since('bigger') / 0.5)); r4_logo(330, 520, 0.55 * g);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a4_china:wall', c => {              // a wall rises in the middle; chips pile against it; BANNED
  const h = 400 * easeOutBack(clamp(c.since('Washington') / 0.6)); r4_cn(c, { domes: 1, wall: h }); r4_flow(c.t, 6, h > 200 ? 590 : 1e9);
  stamp(640, 250, 'BANNED', c.since('bans') / 1.0);
}, { push: [1.2, 1.26], focus: [640, 360] });
def('a4_china:shadow', c => {            // a shadow on the China side; a question mark
  r4_cn(c, { domes: 1, wall: 400 }); const u = ease(clamp(c.tc / 1.4));
  X.save(); X.globalAlpha = 0.55 * u; X.fillStyle = '#1a1d26'; X.translate(lerp(1180, 1040, u), 300); rr(-120, -40, 240, 70, 14); X.fill(); rr(-60, -90, 120, 60, 16); X.fill(); X.fillRect(40, -72, 140, 16); for (let k = 0; k < 5; k++) { circ(-90 + k * 45, 40, 18); X.fill(); } X.restore();
  const q = easeOutBack(clamp(c.since('military') / 0.4)); if (q > 0) { X.save(); X.translate(890, 240 + Math.sin(c.t * 3) * 6); X.scale(q, q); otxt(0, 0, '?', 100, GOLD); X.restore(); }
}, { push: [1.6, 1.7], focus: [960, 360] });
def('a4_china:small_chip', c => {        // a smaller chip slips through a gap in the wall
  r4_cn(c, { domes: 1, wall: 400, gap: 1 }); const big = clamp(c.tc / 0.8); chip(lerp(450, 560, big) - (big >= 1 ? Math.min(40, (c.tc - 0.8) * 120) : 0), 470, 0.4);
  const p = ease(clamp(c.since('weaker') / 1.4)); chip(lerp(520, 800, p), 535, 0.14, '#9cc35a');
  if (p > 0) tag(640, 330, 'WEAKER CHIP', c.since('weaker') / 0.35, 30);
}, { push: [1.45, 1.52], focus: [640, 450] });
def('a4_china:wall_taller', c => {       // the wall grows taller and the gap closes; the small chip bounces back
  const g = ease(clamp(c.since('tightens') / 0.6)); r4_cn(c, { domes: 1, wall: lerp(400, 560, g), gap: 1 - g });
  const b = clamp(c.since('rules') / 0.6); chip(lerp(560, 430, b), 535 - Math.sin(b * Math.PI) * 80, 0.2, '#9cc35a');
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a4_china:reach', c => {             // Jensen's hand reaches over the wall, just short of a bag of money that slips away
  sky('#cfe8f5', '#eaf5fb'); X.fillStyle = '#b8d8a8'; X.fillRect(-200, 600, 760, 300); X.fillStyle = '#f2c6a0'; X.fillRect(560, 600, 920, 300); line(-200, 600, 1480, 600, 3);
  r4_wall(600, 640, 420, 0); X.save(); X.translate(600, 0); X.scale(2.4, 1); X.translate(-600, 0); r4_wall(600, 640, 420, 0); X.restore();
  const s = c.since('slipping'), bx = 900 + 220 * ease(clamp(s / 1.0)); r4_bag(bx, 600, 1.1);
  const reach = ease(clamp(c.tc / 0.9)), fx = lerp(720, 830, reach) + Math.sin(twos(c.t) * 9) * 6, fy = lerp(300, 470, reach);
  X.lineCap = 'round'; X.lineWidth = 50; X.strokeStyle = INK; X.beginPath(); X.moveTo(260, 760); X.quadraticCurveTo(470, 60, fx - 20, fy - 30); X.stroke();
  X.lineWidth = 42; X.strokeStyle = '#1b1c20'; X.stroke(); circ(fx, fy, 30); fs(FIG.HEAD, 3); for (let k = 0; k < 3; k++) { ell(fx + 18 + k * 4, fy + 16 + k * 9, 14, 7, 0.6); fs(FIG.HEAD, 2.5); }
}, { push: [1.0, 1.04], focus: [700, 420] });

// --- a4_trillions ---
def('a4_trillions:stamp_1', c => {       // the stamp hovers over the keynote screen and slams $1 TRILLION on "trillion"; MAY 2023
  r4_stampScene(c, 'trillion', '$1 TRILLION', '#a6e35a', { hold: 40, early: 0.5 });
  r4_scr(() => tag(210, 170, 'MAY 2023', c.since('May') / 0.35, 32));
}, { push: [1.35, 1.42], focus: [640, 260] });
def('a4_trillions:podium', c => {        // the NVIDIA logo drops onto the winners' podium, alone
  r4_podium(c.t); const d = c.since('first'), y = d < 0 ? -200 : lerp(-200, 370, Math.min(1, easeOutBack(clamp(d / 0.5))));
  r4_logo(640, y, 0.75, 1); if (d > 0.4) { r4_confetti(c.t, 40, clamp((d - 0.4) / 0.3)); r4_impact(640, 370, d - 0.4, 120); }
  for (const x of [480, 800]) { X.save(); X.globalAlpha = 0.5; line(x - 30, 430 + (x > 700 ? 60 : 0) + 20, x + 30, 430 + (x > 700 ? 60 : 0) + 20, 2, '#9a9580'); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a4_trillions:stamp_2', c => {       // $2 TRILLION slams next to the faint $1T mark; MARCH 2024
  r4_stampScene(c, 'doubles', '$2 TRILLION', '#a6e35a', { prev: [[420, 120, '$1T']], hold: 40 });
  r4_scr(() => tag(210, 200, 'MARCH 2024', c.since('March') / 0.35, 32));
}, { push: [1.15, 1.2], focus: [640, 260] });
def('a4_trillions:stamp_3', c => {       // tighter: $3 TRILLION slams on "three"; JUNE 2024
  r4_stampScene(c, 'three', '$3 TRILLION', GOLD, { hold: 35 });
  r4_scr(() => tag(220, 170, 'JUNE 2024', c.since('June') / 0.35, 32));
}, { push: [1.85, 1.95], focus: [640, 255], cam: c => ({ rot: -0.03 }) });
def('a4_trillions:overtake', c => {      // two logos race; NVIDIA overtakes MICROSOFT; a crown on "valuable"
  X.fillStyle = '#10141c'; X.fillRect(-200, -200, 1680, 1120); X.fillStyle = '#2a2f3d'; X.fillRect(-200, 300, 1680, 330);
  for (const y of [300, 465, 630]) line(-200, y, 1480, y, 4, '#e9e4c8'); for (let k = 0; k < 10; k++) { const x = ((k * 180 - c.t * 900) % 1800 + 1800) % 1800 - 200; X.fillStyle = '#e9e4c8'; X.fillRect(x, 380, 80, 8); X.fillRect(x + 90, 545, 80, 8); }
  const p = ease(clamp(c.since('Microsoft') / 1.4)), mx = 700, nx = lerp(380, 960, p);
  X.save(); X.translate(mx + Math.sin(c.t * 20) * 2, 380); rr(-150, -60, 300, 100, 14); fs('#e9eef2', 4); for (let k = 0; k < 4; k++) { rr(-130 + (k % 2) * 34, -46 + Math.floor(k / 2) * 34, 30, 30, 2); fs(['#f25022', '#7fba00', '#00a4ef', '#ffb900'][k], 0); } txt(50, -10, 'MICROSOFT', 34, INK); X.restore(); for (const k of [-90, 90]) wheel(mx + k, 432, 22, -c.t * 20);
  X.save(); X.translate(nx + Math.sin(c.t * 22) * 2, 545); rr(-150, -60, 300, 100, 14); fs('#0b0d12', 4); txt(0, -10, 'NVIDIA', 50, GREEN); X.restore(); for (const k of [-90, 90]) wheel(nx + k, 597, 22, -c.t * 26);
  for (let k = 0; k < 4; k++) line(nx - 190 - k * 30, 500 + k * 22, nx - 260 - k * 30, 500 + k * 22, 5, 'rgba(166,227,90,.6)');
  const cu = easeOutBack(clamp(c.since('valuable') / 0.4)); if (cu > 0) { X.save(); X.translate(nx, 470 - 6 * Math.sin(c.t * 6)); X.scale(cu, cu); poly([[-50, 0], [-60, -60], [-25, -30], [0, -70], [25, -30], [60, -60], [50, 0]]); fs(GOLD, 4); X.restore(); }
  if (cu > 0) tag(nx + 230, 420, 'NO. 1', c.since('valuable') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 460] });
def('a4_trillions:counter_toy', c => {   // a little desk counter spins so fast it smokes
  X.fillStyle = '#3b3029'; X.fillRect(-200, -200, 1680, 1120); X.fillStyle = '#8a5a33'; X.fillRect(-200, 470, 1680, 400); line(-200, 470, 1480, 470, 4);
  const sh = (1 + 3 * clamp(c.tc / c.dur)) * Math.sin(c.t * 60); X.save(); X.translate(640 + sh, 460);
  rr(-260, -200, 520, 200, 20); fs('#c0392b', 5); rr(-230, -160, 460, 110, 10); fs('#111', 3);
  for (let i = 0; i < 7; i++) { rr(-218 + i * 64, -150, 56, 90, 6); fs('#f4f1ea', 2); const d = Math.floor(c.t * (30 + i * 9) + i * 3) % 10; X.save(); X.beginPath(); X.rect(-218 + i * 64, -150, 56, 90); X.clip(); txt(-190 + i * 64, -105 + ((c.t * (30 + i * 9)) % 1) * 30, String(d), 56, INK); X.restore(); }
  rr(200, -250, 30, 60, 6); fs('#8a8f97', 3); circ(215, -256, 18); fs('#c9ced4', 3); X.restore(); shadowAt(640, 470, 560, 0.3);
  for (let i = 0; i < 9; i++) { const p = (c.t * 0.9 + i / 9) % 1, k = clamp(c.tc / 1.2); X.save(); X.globalAlpha = (1 - p) * 0.7 * k; circ(560 + Math.sin(i * 2.1 + c.t) * 80 + p * 40, 240 - p * 200, 30 + p * 50); X.fillStyle = '#9aa0a6'; X.fill(); X.restore(); }
  const pop = clamp(c.since('up') / 0.3); if (pop > 0) { X.save(); X.translate(820, lerp(210, 120, pop)); X.rotate(pop * 4); for (let k = 0; k < 4; k++) line(-20, -18 + k * 12, 20, -12 + k * 12, 4, '#c9ced4'); X.restore(); }
}, { push: [1.0, 1.05], focus: [640, 340] });
def('a4_trillions:arena', c => {         // a stadium fills; Jensen walks out in the leather jacket under the lights
  X.fillStyle = '#0b0d12'; X.fillRect(-200, -200, 1680, 1120);
  const fill = ease(clamp(c.tc / 2.0)); for (let r = 0; r < 7; r++) { const y = 470 - r * 52, w = 700 + r * 110; X.beginPath(); X.ellipse(640, 640, w, 300 + r * 52, 0, Math.PI, Math.PI * 2); X.lineWidth = 46; X.strokeStyle = '#1c2230'; X.stroke();
    const n = 26 + r * 6; for (let i = 0; i < n; i++) { if (rnd(i + r * 50) > fill * 1.1) continue; const a = Math.PI + (i + 0.5) / n * Math.PI, x = 640 + Math.cos(a) * w, yy = 640 + Math.sin(a) * (300 + r * 52); if (yy > 560 || (x > 950 && yy < 130)) continue; circ(x, yy - Math.abs(Math.sin(twos(c.t) * 6 + i)) * 4, 9); fs(['#e9e4c8', '#c9a227', '#7fa6c9'][(i + r) % 3], 0);
      if ((i * 7 + r) % 11 === 0 && Math.sin(c.t * 9 + i) > 0.6) glow(x, yy, 20, 'rgba(255,255,255,A)', 0.9); } }
  X.fillStyle = '#20242e'; X.fillRect(-200, 560, 1680, 400); rr(300, 520, 680, 50, 6); fs('#2a2f3d', 3);
  const w = c.since('Jensen'), jx = lerp(330, 640, ease(clamp(w / 1.8))), walking = w > 0 && w < 1.8;
  X.save(); X.globalAlpha = 0.13; X.fillStyle = '#fff'; poly([[jx - 20, -40], [jx + 20, -40], [jx + 110, 524], [jx - 110, 524]]); X.fill(); X.restore(); ell(jx, 524, 100, 14); X.fillStyle = 'rgba(255,255,255,.15)'; X.fill();
  if (w > 0) { shadowAt(jx, 524, 70); P('jnow', { x: jx, y: 524, s: 0.6, f: walking ? 1 : 0, walk: walking, t: c.t, pose: walking ? 'stand' : 'wave', mouth: 'smile' }); if (c.since('leather') > 0) glint(jx - 10, 524 - 120 * 0.6, 0.9, c.t); }
}, { push: [1.0, 1.06], focus: [640, 420] });
def('a4_trillions:rock', c => {          // Jensen raises a fist; the crowd's phones go up
  X.fillStyle = '#0b0d12'; X.fillRect(-200, -200, 1680, 1120); for (let i = 0; i < 5; i++) { X.save(); X.globalAlpha = 0.1; X.fillStyle = '#fff'; const x = 120 + i * 260 + Math.sin(c.t + i) * 60; poly([[x - 20, -40], [x + 20, -40], [x + 200, 720], [x - 200, 720]]); X.fill(); X.restore(); }
  const r = c.since('rock'), up = easeOutBack(clamp(r / 0.25)), s = 1.6, x = 560, y = 780, sh = y - 172 * s;
  glow(x, 380, 420, 'rgba(255,250,220,A)', 0.35); if (r > 0) glow(x, 300, 460, 'rgba(118,185,0,A)', 0.35);
  P('jnow', { x, y, s, t: c.t, f: 0, mouth: 'smile', eyes: r > 0 ? 'shut' : 'dot', R: [lerp(x + 60, x + 170, up), lerp(sh + 110, sh - 150, up)], L: [x - 50, sh + 120] });
  if (r > 0 && r < 0.6) glint(x + 150, sh - 70, 1.5, c.t);
  const pu = ease(clamp(c.since('like') / 0.6)); for (let i = 0; i < 9; i++) { const hx = 40 + i * 150 + (i % 2) * 30, hy = 760 - (i % 3) * 14; circ(hx, hy - 40, 52); X.fillStyle = '#16181f'; X.fill();
    const py = lerp(780, 600 - (i % 3) * 30, pu); line(hx + 40, hy, hx + 44, py + 20, 14, '#16181f'); rr(hx + 26, py - 30, 36, 56, 6); fs('#2b2f3a', 2); X.fillStyle = 'rgba(200,240,255,.95)'; X.fillRect(hx + 31, py - 25, 26, 44); if (pu > 0.5) glow(hx + 44, py, 50, 'rgba(200,240,255,A)', 0.4); }
}, { push: [1.0, 1.04], focus: [560, 360] });
def('a4_trillions:blackwell', c => {     // a BLACKWELL box on a shelf; SOLD OUT
  wallRoom('#f0e6d6', '#a68b6d'); for (let r = 0; r < 3; r++) { rr(100, 200 + r * 150, 1080, 14, 3); fs('#8a6a4a', 3); }
  const bl = c.since('Blackwell'); X.save(); X.translate(640, 500); rr(-170, -220, 340, 220, 8); fs('#141519', 4); rr(-170, -220, 340, 20, 8); fs(GOLD, 3); txt(0, -160, 'BLACKWELL', 46, GOLD); X.restore(); if (bl > 0) glint(760, 340, 1.2, c.t);
  for (const x of [250, 1030]) { X.save(); X.globalAlpha = 0.35; rr(x - 70, 380, 140, 120, 6); X.setLineDash([8, 8]); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.restore(); }
  stamp(640, 450, 'SOLD OUT', c.since('sold') / 1.0);
}, { push: [1.1, 1.16], focus: [640, 420] });

// --- a4_deepseek ---
function r4_whale(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 90, 46); fs('#4d6bfe', 4); poly([[78, -6], [130, -40], [122, 0], [130, 36]]); fs('#4d6bfe', 4); circ(-44, -10, 8); fs('#fff', 0); X.beginPath(); X.arc(-30, 12, 30, 0.2, 2.6); X.lineWidth = 3; X.strokeStyle = '#2a3fa8'; X.stroke(); X.restore(); }
def('a4_deepseek:whale', c => {          // a small whale logo pops up on the big screen; Jensen turns to look; JAN 2025
  op_stage(c.t, { lights: 0.7, logo: c.since('DeepSeek') > 0 ? 0 : 0.6 }); const p = easeOutBack(clamp(c.since('DeepSeek') / 0.4));
  if (p > 0) { r4_whale(640, 230 + Math.sin(c.t * 3) * 6, 0.9 * p); txt(640, 340, 'DEEPSEEK', 40 * p, '#fff'); }
  shadowAt(960, 560, 80); P('jnow', { x: 960, y: 560, s: 0.72, f: -1, t: c.t, eyes: p > 0 ? 'wide' : 'dot', mouth: p > 0 ? 'o' : 'smile' });
  r4_scr(() => tag(220, 170, 'JAN 2025', c.since('January') / 0.35, 32));
}, { push: [1.12, 1.18], focus: [640, 320] });
def('a4_deepseek:ai_brain', c => {       // a small bright AI brain spins up
  X.fillStyle = '#0b1230'; X.fillRect(-200, -200, 1680, 1120); const sp = 1 + c.tc * 5, k = easeOutBack(clamp(c.tc / 0.4));
  glow(640, 340, 300, 'rgba(120,160,255,A)', 0.5); for (let i = 0; i < 3; i++) { X.save(); X.translate(640, 340); X.rotate(i * 1.05); X.scale(1, 0.35); X.beginPath(); X.arc(0, 0, 210, 0, Math.PI * 2); X.lineWidth = 4; X.strokeStyle = 'rgba(160,190,255,.6)'; X.stroke();
    const a = c.t * sp + i * 2; circ(Math.cos(a) * 210, Math.sin(a) * 210, 12); fs('#fff', 0); X.restore(); }
  X.save(); X.translate(640, 340); X.scale(k, k); X.rotate(Math.sin(c.t * 4) * 0.08); for (const [x, y, r] of [[-50, -30, 56], [10, -50, 60], [60, -10, 52], [-30, 30, 52], [40, 40, 48]]) { circ(x, y, r); fs('#f7a8c4', 4); }
  line(0, -100, 0, 80, 4, '#c26a8f'); for (const [x, y] of [[-60, -20], [40, -40], [50, 30], [-30, 40]]) { X.beginPath(); X.arc(x, y, 18, 0, Math.PI * 1.3); X.lineWidth = 4; X.strokeStyle = '#c26a8f'; X.stroke(); } X.restore();
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a4_deepseek:stacks', c => {         // a short stack of chips next to a tall one
  X.fillStyle = '#1b2230'; X.fillRect(-200, -200, 1680, 1120); X.fillStyle = '#8a5a33'; X.fillRect(-200, 560, 1680, 400); line(-200, 560, 1480, 560, 4);
  const stk = (x, n, col) => { for (let i = 0; i < n; i++) { rr(x - 110, 560 - (i + 1) * 26, 220, 24, 5); fs(i % 2 ? '#2c2f36' : '#353943', 3); rr(x - 40, 560 - (i + 1) * 26 + 6, 80, 12, 3); fs(col, 0); } };
  const a = Math.min(3, Math.floor(c.tc * 10)), b = Math.min(15, Math.floor(c.tc * 7)); stk(400, a, '#4d6bfe'); stk(820, b, GREEN);
  r4_whale(400, 600 - 26 * 3 - 70, 0.5); tag(400, 598, 'DEEPSEEK', c.tc / 0.35, 26); tag(820, 598, 'RIVALS', (c.tc - 0.4) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a4_deepseek:crash', c => {          // the stage screen turns red; the number on it crashes
  const r = clamp(c.since('one') / 0.3); op_stage(c.t, { lights: 0.6, logo: 0 });
  X.save(); X.globalAlpha = 0.85 * r; rr(200, 50, 880, 400, 12); X.fillStyle = '#5a0f12'; X.fill(); X.restore();
  const d = ease(clamp(c.since('loses') / 0.6)); X.beginPath(); for (let k = 0; k <= 20; k++) { const x = 260 + k * 38, y = k < 14 ? 160 - k * 3 : 120 + (k - 13) * (k - 13) * 7 * d; k ? X.lineTo(x, y) : X.moveTo(x, y); } X.lineWidth = 9; X.strokeStyle = d > 0 ? '#ff5b5b' : '#a6e35a'; X.stroke();
  if (d > 0) { X.save(); X.translate(1000, lerp(170, 330, d)); rr(-22, -90, 44, 90, 6); fs('#ff5b5b', 4); poly([[-56, 0], [56, 0], [0, 70]]); fs('#ff5b5b', 4); X.restore(); }
  if (r > 0) for (let i = 0; i < 6; i++) { X.save(); X.globalAlpha = 0.12 * r; X.fillStyle = '#ff3b3b'; const x = 120 + i * 208; poly([[x - 18, -20], [x + 18, -20], [x + 170, 560], [x - 170, 560]]); X.fill(); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 300], whipIn: 1 });
def('a4_deepseek:minus600', c => {       // -$600 BILLION slams down on the red screen
  const s = c.since('six'), sh = s > 0 && s < 0.3 ? Math.sin(s * 80) * 10 * (1 - s / 0.3) : 0; X.save(); X.translate(sh, 0);
  op_stage(c.t, { lights: 0.6, logo: 0 }); rr(200, 50, 880, 400, 12); X.fillStyle = '#5a0f12'; X.fill();
  X.beginPath(); for (let k = 0; k <= 20; k++) { const x = 260 + k * 38, y = k < 14 ? 160 - k * 3 : 120 + (k - 13) * (k - 13) * 7; k ? X.lineTo(x, y) : X.moveTo(x, y); } X.lineWidth = 9; X.strokeStyle = '#ff5b5b'; X.stroke();
  stamp(640, 260, '-$600 BILLION', s / 1.0, '#ff4d4d'); r4_impact(640, 260, s, 260); X.restore();
}, { push: [1.6, 1.68], focus: [640, 260] });
def('a4_deepseek:record_book', c => {    // a record book; NVIDIA's name written in red
  X.fillStyle = '#2b2420'; X.fillRect(-200, -200, 1680, 1120); X.fillStyle = '#4a3a2e'; X.fillRect(-200, 560, 1680, 400);
  rr(220, 110, 840, 470, 14); fs('#6b2a1f', 5); rr(250, 130, 390, 430, 6); fs('#fbf7ee', 3); rr(640, 130, 390, 430, 6); fs('#fbf7ee', 3); line(640, 130, 640, 560, 4);
  txt(445, 190, 'BOOK OF', 30, '#8a6a4a'); txt(445, 236, 'RECORDS', 46, '#6b2a1f'); for (let k = 0; k < 6; k++) line(290, 300 + k * 36, 600 - (k % 2) * 60, 300 + k * 36, 3, '#c5ccd3');
  txt(835, 180, 'BIGGEST LOSS', 32, INK); txt(835, 214, 'IN ONE DAY', 24, '#8a6a4a'); for (let k = 0; k < 4; k++) line(680, 390 + k * 36, 990 - (k % 2) * 50, 390 + k * 36, 3, '#c5ccd3');
  const w = clamp(c.since('any') / 1.0); X.save(); X.beginPath(); X.rect(680, 250, 320 * w, 100); X.clip(); txt(835, 300, 'NVIDIA', 64, '#c0392b', 'center', 'Hand'); X.restore();
  if (w > 0 && w < 1) { const px = 680 + 320 * w, py = 300 + Math.sin(c.t * 30) * 8; X.save(); X.translate(px, py); X.rotate(0.6); rr(-7, -90, 14, 86, 4); fs('#c0392b', 2.5); poly([[-7, -4], [7, -4], [0, 10]]); fs('#f4f1ea', 2); X.restore(); }
}, { push: [1.05, 1.12], focus: [835, 320] });
def('a4_deepseek:queue_back', c => {     // the queue of buyers comes back round the block
  r4_shop(c, { arrive: c.tc * 0.9 + 0.1, jpose: 'wave' });
}, { push: [1.05, 1.0], focus: [640, 420] });

// --- a4_top ---
def('a4_top:stamp_4', c => {             // $4 TRILLION slams on "July"; JULY 2025
  r4_stampScene(c, 'July', '$4 TRILLION', '#a6e35a', { hold: 40 });
  r4_scr(() => tag(220, 170, 'JULY 2025', c.since('2025') / 0.35, 32));
}, { push: [1.35, 1.42], focus: [640, 260] });
def('a4_top:podium4', c => {             // a taller podium rises; the NVIDIA logo hops up onto it on "four"
  r4_podium(c.t, clamp(c.since('first') / 0.8)); const h = c.since('four') + 0.3, p = clamp(h / 0.5);
  const x = lerp(640, 1005, p), y = lerp(370, 200, p) - Math.sin(p * Math.PI) * 120; r4_logo(x, y, 0.6, 1);
  if (h > 0.5) r4_confetti(c.t, 40, clamp((h - 0.5) / 0.3));
}, { push: [1.0, 1.03], focus: [640, 400] });
def('a4_top:stamp_5', c => {             // tight: $5 TRILLION in gold on "five"; OCT 2025
  r4_stampScene(c, 'five', '$5 TRILLION', GOLD, { hold: 35, early: 0.5 });
  r4_scr(() => tag(220, 170, 'OCT 2025', c.since('October') / 0.35, 32));
}, { push: [1.85, 1.95], focus: [640, 255], cam: c => ({ rot: 0.03 }) });
def('a4_top:lights_on', c => {           // the cold-open stage: the spotlights come on, row by row
  const L = Math.min(1, Math.floor(clamp(c.tc / (c.dur * 0.85)) * 6 + 1) / 6); op_stage(c.t, { lights: L, logo: 0.3 + 0.7 * L });
}, { push: [1.0, 1.03] });
def('a4_top:stage_full', c => {          // the stage full of light; Jensen with his arms wide
  op_stage(c.t, { lights: 1, logo: 1 }); const a = easeOutBack(clamp(c.since('closes') / 0.5)), s = 0.8, x = 640, y = 556, sh = y - 172 * s;
  shadowAt(x, y, 110); P('jnow', { x, y, s, t: c.t, f: 0, mouth: 'smile', eyes: a > 0.5 ? 'shut' : 'dot', L: [lerp(x - 30, x - 92, a), lerp(sh + 70, sh - 30, a)], R: [lerp(x + 30, x + 92, a), lerp(sh + 70, sh - 30, a)] });
  if (a > 0) r4_confetti(c.t, 60, clamp(c.since('closes') / 0.4));
  crowd(720, 16, c.t, '#05070a', 3);
}, { push: [1.0, 1.07], focus: [640, 320] });
def('a4_top:stage_logo', c => {          // the logo at full light: the same view as the cold open
  op_stage(c.t, { lights: 1, logo: 1 }); glow(640, 250, 300, 'rgba(255,255,255,A)', 0.2 + 0.1 * Math.sin(c.t * 5) + 0.3 * clamp(1 - Math.abs(c.since('number')) / 0.4));
}, { push: [1.45, 1.55], focus: [640, 250] });

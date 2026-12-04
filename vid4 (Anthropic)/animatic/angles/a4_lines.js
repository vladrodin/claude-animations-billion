// a4_lines.js (prefix rl_): Act IV, the Pentagon fight. Shots a4_lines, a4_raid, a4_demand, a4_side, a4_trump, a4_court.
// {serious} shots: calm, neutral faces on both sides, no gags, soft motion. The raid is told on a plain map only (REPORTED).
// Quote cards are engine overlays: during quote views the key picture stays above y 390. The Pentagon card stays up to the end of a4_side
// and the Trump card to the end of a4_trump, so those later views keep their key picture above y 460 too.

const RL_WALL = '#aeb4bc', RL_PANEL = '#c4c9cf', RL_FLOOR = '#6b7079', RL_WOOD = '#5d4a3a', RL_WOOD2 = '#4a3a2e', RL_STEEL = '#8d939b', RL_RED = '#c8322a';
const RL_CWALL = '#8a5a3a', RL_CPANEL = '#9b6a45', RL_CWOOD = '#7d4f30';
// camera: world point (px,py) sits at screen (sx,sy) at any zoom; shake(c) = shake amplitude
function rl_view(px, py, z0, z1, sx = 640, sy = 360, shake) {
  return { push: [z0, z1 ?? z0 * 1.04], focus: [sx, sy], cam: c => { const k = shake ? shake(c) : 0; return { x: sx - px + k * Math.sin(c.t * 90), y: sy - py + k * Math.cos(c.t * 77) }; } };
}
const rl_hit = (c, at, a = 6, d = 0.3) => (c.tc > at ? a * (1 - clamp((c.tc - at) / d)) : 0);
// a table-top insert in the same room: the room's wall above, the table surface filling the bottom
function rl_tableTop(t, col = RL_WOOD, top = 240, wall = RL_WALL, panel = RL_PANEL) {
  X.fillStyle = wall; X.fillRect(-300, -300, 1880, top + 320);
  for (let i = 0; i < 5; i++) { rr(-120 + i * 330, top - 210, 250, 180, 4); fs(panel, 3); }
  X.fillStyle = 'rgba(200,205,212,.25)'; X.fillRect(-300, -300, 1880, top + 300);
  X.fillStyle = col; X.fillRect(-300, top, 1880, 1000); line(-300, top, 1580, top, 4);
  for (let i = 1; i < 7; i++) line(-300, top + i * i * 12, 1580, top + i * i * 12 + 6, 2, 'rgba(0,0,0,.10)');
}
// the contract (a4_lines, a4_demand, a4_side). o.red = [u1,u2] red lines drawn, o.redA alpha, o.bold 'ANY LAWFUL USE' text, o.ul its underline, o.sign 0..1
const RL_REDY = [-36, 52];
function rl_contract(x, y, s = 1, rot = 0, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.save(); X.translate(9, 11); rr(-170, -220, 340, 440, 4); X.fillStyle = 'rgba(0,0,0,.22)'; X.fill(); X.restore();
  rr(-170, -220, 340, 440, 4); fs(PAPER, 3);
  txt(0, -186, 'CONTRACT', 36, INK); txt(0, -152, o.sub || 'CLAUDE · U.S. GOVERNMENT', 17, '#5a6270'); line(-140, -134, 140, -134, 2, '#9aa3ad');
  let ys = [-108, -84, -60, -12, 12, 76, 100, 124];
  if (o.bold) { txt(0, -88, 'ANY LAWFUL USE', 42, '#111'); if (o.ul > 0) line(-132, -60, lerp(-132, 132, clamp(o.ul)), -60, 5, '#111'); ys = [-20, 4, 28, 52, 76, 100, 124]; }
  ys.forEach((yy, i) => line(-140, yy, 140 - (i % 3) * 36, yy, 4, '#b6bcc6'));
  txt(-70, 176, 'SIGNED', 16, '#5a6270'); line(20, 182, 150, 182, 2.5, '#5a6270');
  if (o.sign > 0) { X.beginPath(); const n = Math.round(30 * clamp(o.sign)); for (let i = 0; i <= n; i++) { const xx = 26 + i * 4, yy = 170 + Math.sin(i * 1.3) * 9 - i * 0.2; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 3; X.strokeStyle = '#2b3a6b'; X.stroke(); }
  if (o.red) RL_REDY.forEach((yy, k) => { const u = clamp(o.red[k]); if (u <= 0) return; X.save(); X.globalAlpha = o.redA ?? 1; X.lineCap = 'round'; X.lineWidth = 9; X.strokeStyle = RL_RED; X.beginPath();
    for (let i = 0; i <= 20; i++) { const xx = lerp(-150, 150, u * i / 20), y2 = yy + Math.sin(i * 0.7 + k) * 1.5; i ? X.lineTo(xx, y2) : X.moveTo(xx, y2); } X.stroke(); X.restore(); });
  X.restore();
}
// a pen whose tip is at (x,y), body up and to the right
function rl_pen(x, y, s = 1, col = RL_RED) { X.save(); X.translate(x, y); X.rotate(0.7); X.scale(s, s); poly([[0, 0], [24, -7], [24, 7]]); fs('#e8e2d3', 2.5); rr(22, -9, 130, 18, 7); fs(col, 3); rr(124, -10, 34, 20, 6); fs('#2b2f3a', 2.5); X.restore(); }
// a hand at (x,y); the arm comes in from the direction opposite to ang
function rl_hand(x, y, ang, sleeve = '#5d6470', cuff = '#ffffff', s = 1) { X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); rr(-600, -28, 570, 56, 12); fs(sleeve, 3); rr(-40, -30, 22, 60, 6); fs(cuff, 3); ell(14, 0, 34, 27); fs(FIG.HEAD, 3); line(26, -14, 44, -16, 3); line(28, 0, 48, 0, 3); X.restore(); }
function rl_penHand(x, y, s = 1, col = RL_RED, sleeve = '#2f3540') { rl_pen(x, y, s, col); rl_hand(x + Math.cos(0.7) * 112 * s, y + Math.sin(0.7) * 112 * s, 0.7 + Math.PI, sleeve, '#ffffff', 0.8 * s); }
// a person seen from behind (head of hair, shoulders): over-the-shoulder views and the court gallery
function rl_back(x, y, s, k) { const L = LOOK[k]; X.save(); X.translate(x, y); X.scale(s, s);
  rr(-112, -118, 224, 260, 64); fs(L.col, 3.5); rr(-22, -150, 44, 44, 10); fs(FIG.HEAD, 3); ell(-60, -205, 10, 16); fs(FIG.HEAD, 3); ell(60, -205, 10, 16); fs(FIG.HEAD, 3);
  circ(0, -205, 60); fs(L.hairCol, 3.5); if (L.hair === 'curly') for (let i = 0; i < 9; i++) { const a = Math.PI * (0.95 + i * 0.14); circ(Math.cos(a) * 56, -205 + Math.sin(a) * 56, 16); fs(L.hairCol, 2.5); }
  if (L.hair === 'bob') { rr(-64, -215, 128, 62, 24); fs(L.hairCol, 3); }
  X.restore(); }
function rl_redX(x, y, r, u) { if (u <= 0) return; const k = 1 + 0.25 * (1 - easeOutBack(clamp(u * 2)));
  X.save(); X.translate(x, y); X.scale(k, k); for (const [a, b] of [[clamp(u * 2), 1], [clamp(u * 2 - 1), -1]]) { if (a <= 0) continue; X.lineCap = 'round';
    const x0 = -r * b, x1 = lerp(-r, r, a) * b, y0 = -r, y1 = lerp(-r, r, a); X.lineWidth = 46; X.strokeStyle = INK; X.beginPath(); X.moveTo(x0, y0); X.lineTo(x1, y1); X.stroke(); X.lineWidth = 34; X.strokeStyle = RL_RED; X.stroke(); }
  X.restore(); }
function rl_iconBg(top, bot) { sky(top, bot); X.save(); X.globalAlpha = 0.18; for (let i = 0; i < 14; i++) line(i * 100, -200, i * 100, 920, 2, '#ffffff'); for (let i = 0; i < 9; i++) line(-200, i * 100, 1480, i * 100, 2, '#ffffff'); X.restore(); }
function rl_dots(pts, u, col = INK, lw = 5, off = 0) { const n = pts.length - 1; if (u <= 0) return; X.save(); X.setLineDash([14, 12]); X.lineDashOffset = -off; X.lineCap = 'round';
  X.beginPath(); const m = u * n; for (let i = 0; i <= Math.floor(m); i++) i ? X.lineTo(...pts[i]) : X.moveTo(...pts[i]);
  if (m < n) { const i = Math.floor(m), f = m - i; X.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); } X.lineWidth = lw; X.strokeStyle = col; X.stroke(); X.restore(); }
function rl_curve(a, b, bend, n = 24) { const out = []; for (let i = 0; i <= n; i++) { const u = i / n, mx = (a[0] + b[0]) / 2 + bend[0], my = (a[1] + b[1]) / 2 + bend[1];
  out.push([(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1]]); } return out; }
// a rubber stamp; the pad's bottom edge is at (x,y)
function rl_rubber(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-150, -14, 300, 14, 3); fs('#a8322a', 3); rr(-160, -64, 320, 52, 6); fs('#5a3a22', 3.5); rr(-18, -150, 36, 90, 8); fs('#6b4a2a', 3); circ(0, -170, 42); fs('#7a4a2a', 3.5); X.restore(); }
function rl_dust(x, y, k) { if (k <= 0 || k >= 1) return; X.save(); X.globalAlpha = 0.5 * (1 - k); for (let i = -4; i <= 4; i++) { circ(x + i * 50 * (0.6 + k), y - 6 - Math.abs(i) * 2 - k * 20, 10 + k * 12); X.fillStyle = '#e8e4da'; X.fill(); } X.restore(); }

// ======================= a4_lines (the two red lines) =======================
def('a4_lines:contract', c => {           // the contract slides onto the table; a hand signs; SINCE 2024 on "since"
  rl_tableTop(c.t); const p = ease(clamp(c.tc / 0.6)), x = lerp(1500, 600, p), rot = lerp(0.3, -0.04, p);
  const sg = clamp(c.since('military') / 0.7); rl_contract(x, 405, 0.95, rot, { sign: sg });
  if (c.since('military') > -0.6 && c.since('military') < 1.6) { const k = clamp(c.since('military') / 0.7), px = 600 + 0.95 * (30 + 120 * k), py = 405 + 0.95 * (166 + Math.sin(k * 40) * 6);
    const away = ease(clamp((c.since('military') - 0.9) / 0.6)), come = ease(clamp((c.since('military') + 0.6) / 0.5)), ox = (1 - come) * 300 + away * 360, oy = (1 - come) * 260 + away * 300;
    rl_penHand(px + ox, py + oy, 0.9, '#2b2f3a', '#5d6470'); }
  tag(990, 300, 'SINCE 2024', c.since('since') / 0.35, 34);
}, { push: [1.0, 1.06], focus: [620, 380] });
def('a4_lines:first_badge', c => {        // a badge printed CLAUDE rises and clips onto the lanyard on "first"
  X.fillStyle = RL_WALL; X.fillRect(-300, -300, 1880, 1320); for (let i = 0; i < 5; i++) { rr(-120 + i * 330, 120, 250, 360, 4); fs(RL_PANEL, 3); }
  X.fillStyle = 'rgba(200,205,212,.35)'; X.fillRect(-300, -300, 1880, 1320);
  const land = c.w('first') - c.start, p = ease(clamp(c.tc / Math.max(0.3, land))), sw = c.tc > land ? Math.sin((c.tc - land) * 9) * 0.08 * Math.exp(-(c.tc - land) * 2.5) : 0;
  for (const k of [-1, 1]) { X.save(); X.lineCap = 'round'; X.lineWidth = 26; X.strokeStyle = INK; X.beginPath(); X.moveTo(640 + k * 130, -40); X.lineTo(640 + k * 14, 190); X.stroke(); X.lineWidth = 20; X.strokeStyle = '#3a5a8a'; X.stroke(); X.restore(); }
  rr(618, 180, 44, 40, 8); fs('#9aa3ad', 3); rr(632, 214, 16, 44, 4); fs('#c9ced6', 3);
  X.save(); X.translate(640, lerp(820, 255, p)); X.rotate(sw); rr(-120, 0, 240, 320, 16); fs('#ffffff', 4); rr(-28, 14, 56, 12, 6); fs('#9aa3ad', 2);
  rr(-120, 36, 240, 56, 0); fs('#3a5a8a', 0); line(-120, 36, 120, 36, 3); line(-120, 92, 120, 92, 3); txt(0, 64, 'SECURITY BADGE', 24, '#fff');
  txt(0, 160, 'CLAUDE', 62, INK); txt(0, 214, 'U.S. GOVERNMENT', 18, '#5a6270'); for (let i = 0; i < 18; i++) line(-90 + i * 10, 250, -90 + i * 10, 290, i % 3 ? 3 : 6, INK); X.restore();
  if (c.tc > land && c.tc < land + 0.25) { const k = (c.tc - land) / 0.25; X.save(); X.globalAlpha = 1 - k; for (const a of [-2.4, -0.7, 0.7, 2.4]) line(640 + Math.cos(a) * 50, 236 + Math.sin(a) * 30, 640 + Math.cos(a) * (70 + 40 * k), 236 + Math.sin(a) * (44 + 20 * k), 5, '#fff'); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 300] });
def('a4_lines:classified_desk', c => {    // a desk behind glass in the same building; a CLAUDE window opens on the screen
  BG.pentagon(c.t); monitor(300, 290, 240, 150, '#10161f', (x, y, w, h) => { const k = easeOutBack(clamp((c.tc - 0.08) / 0.35)); if (k <= 0) return;
    X.save(); X.translate(x + w / 2, y + h / 2); X.scale(k, k); X.translate(-(x + w / 2), -(y + h / 2)); chatWin(x + 8, y + 8, w - 16, h - 16, 'CLAUDE', ['Ready.'], clamp((c.tc - 0.4) / 0.3)); X.restore(); });
  glow(420, 365, 220, 'rgba(150,200,255,A)', 0.25);
  X.fillStyle = 'rgba(185,215,232,.24)'; X.fillRect(-300, -300, 1880, 1320);
  for (const x of [40, 760]) { rr(x - 8, -300, 16, 1320, 2); fs('#5d646e', 3); }
  rr(-300, 560, 1880, 16, 2); fs('#5d646e', 3);
  X.save(); X.globalAlpha = 0.35; X.fillStyle = '#fff'; const o = c.tc * 60; poly([[90 + o, -100], [160 + o, -100], [-40 + o, 560], [-110 + o, 560]]); X.fill(); poly([[540 + o, -100], [570 + o, -100], [370 + o, 560], [340 + o, 560]]); X.fill(); X.restore();
  rr(130, 160, 170, 40, 6); fs('#b03a2e', 3); txt(215, 180, 'RESTRICTED', 22, '#fff');
}, rl_view(420, 360, 1.5, 1.56, 640, 340));
def('a4_lines:badge_door', c => {         // the heavy CLASSIFIED door at the end of the grey corridor swings shut (lands on "work")
  BG.corridor(c.t); const sh = ease(clamp((c.tc - 0.15) / 0.8)), k = lerp(0.18, 1, sh);
  rr(556, 166, 168, 214, 2); fs('#2b2f3a', 3); X.save(); X.globalAlpha = 1 - sh; rr(560, 170, 160, 210, 0); X.fillStyle = '#f4e7b0'; X.fill(); X.restore();
  X.save(); X.globalAlpha = 0.35 * (1 - sh); X.fillStyle = '#fff3c8'; poly([[560 + 160 * k, 380], [720, 380], [800, 470], [560 + 160 * k + 40, 470]]); X.fill(); X.restore();
  X.save(); X.translate(560, 170); X.transform(k, (1 - k) * 0.12, 0, 1, 0, 0); rr(0, 0, 160, 210, 2); fs('#6b727c', 3); rr(12, 12, 136, 186, 2); fs('#7d848e', 2);
  rr(28, 40, 104, 30, 4); fs('#b03a2e', 2.5); txt(80, 55, 'CLASSIFIED', 17, '#fff'); circ(136, 115, 7); fs('#c9ced6', 2.5); X.restore();
}, rl_view(640, 285, 1.9, 1.95, 640, 340, c => rl_hit(c, 0.95, 3, 0.25)));
def('a4_lines:red_lines', c => {          // close on the contract: a red pen draws two lines across it ("two red lines")
  rl_tableTop(c.t); const u1 = clamp((c.tc - 0.05) / 0.45), u2 = clamp((c.tc - 0.6) / 0.45), s = 1.35, cx = 640, cy = 355;
  rl_contract(cx, cy, s, 0, { red: [u1, u2] });
  const act = u1 < 1 ? 0 : 1, u = act ? u2 : u1, px = cx + s * lerp(-150, 150, u), py = cy + s * RL_REDY[act];
  const out = ease(clamp((c.tc - 1.15) / 0.4)); rl_penHand(px + out * 300, py + out * 260, 1.2);
}, { push: [1.0, 1.03], focus: [640, 380] });
function rl_tinyCrowd(t) { const cols = ['#4f7cac', '#b5838d', '#d0a24a', '#6f8a4a', '#8e5c74', '#5c8a8a', '#a0584a', '#5b6b4a'];
  for (let r = 0; r < 5; r++) for (let i = 0; i < 17; i++) { const x = 150 + i * 61 + (r % 2) * 30 + (rnd(r * 17 + i) - 0.5) * 14, y = 410 + r * 44, b = Math.abs(Math.sin(twos(t) * 2 + i + r)) * 2;
    rr(x - 12, y - 26 - b, 24, 30, 10); fs(cols[(r * 17 + i) % cols.length], 2); circ(x, y - 38 - b, 10); fs(FIG.HEAD, 2); } }
def('a4_lines:camera_crowd', c => {       // a camera icon sweeps over a whole crowd of tiny people; a red X after "Americans"
  rl_iconBg('#e6ebf1', '#d4dce5'); const a = Math.sin(c.t * 1.6) * 0.32;
  X.save(); X.translate(640, 150); X.rotate(a); X.globalAlpha = 0.22; X.fillStyle = '#ffe27a'; poly([[0, 70], [-300, 470], [300, 470]]); X.fill(); X.restore();
  rl_tinyCrowd(c.t);
  X.save(); X.translate(640, 150); line(0, -120, 0, -40, 12, '#4a505c'); X.rotate(a); rr(-58, -50, 116, 110, 22); fs('#4a505c', 4); rr(-40, 46, 80, 30, 10); fs('#3a3f4a', 3); circ(0, 70, 26); fs('#1b1c26', 3); circ(-8, 62, 7); X.fillStyle = '#9fd3ef'; X.fill();
  circ(34, -26, 7); X.fillStyle = Math.sin(c.t * 8) > 0 ? '#ff4d4d' : '#702020'; X.fill(); X.restore();
  rl_redX(640, 330, 230, (c.tc - 1.1) / 0.45);
}, { push: [1.0, 1.04], focus: [640, 330] });
function rl_drone(x, y, s, t, seatOnly) { X.save(); X.translate(x, y); X.scale(s, s);
  for (const k of [-1, 1]) { line(k * 90, -6, k * 200, -44, 12, '#7d848f'); rr(k * 200 - 8, -64, 16, 24, 4); fs('#3a3f4a', 2.5); const w = 70 + Math.sin(t * 55 + k) * 14;
    ell(k * 200, -66, w, 9); X.fillStyle = 'rgba(60,66,80,.35)'; X.fill(); line(k * 200 - w * 0.9, -66, k * 200 + w * 0.9, -66, 3, 'rgba(40,44,55,.6)'); }
  line(-70, 40, -90, 70, 5, '#5d646e'); line(70, 40, 90, 70, 5, '#5d646e'); line(-110, 70, -60, 70, 6, '#5d646e'); line(60, 70, 110, 70, 6, '#5d646e');
  ell(0, 4, 150, 46); fs('#e6e8ec', 4); rr(-150, 0, 300, 10, 4); X.fillStyle = 'rgba(0,0,0,.08)'; X.fill();
  rr(-46, -76, 40, 66, 10); fs('#2b2f3a', 3); rr(-56, -20, 74, 18, 6); fs('#2b2f3a', 3);
  X.save(); X.beginPath(); X.ellipse(-16, -18, 80, 62, 0, Math.PI, 0); X.closePath(); X.fillStyle = 'rgba(150,205,235,.45)'; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  X.globalAlpha = 0.6; line(-60, -60, -30, -72, 5, '#ffffff'); X.restore(); X.restore(); }
def('a4_lines:drone', c => {              // a plain drone icon with an empty pilot seat hovers in; a red X after "weapons"
  rl_iconBg('#dbe9f3', '#c9dbe8'); for (let i = 0; i < 3; i++) { const x = ((i * 470 + c.t * 25) % 1700) - 200; ell(x, 140 + i * 60, 120, 26); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); }
  const p = ease(clamp(c.tc / 0.8)), x = lerp(-250, 640, p), y = 330 + Math.sin(c.t * 2.4) * 10;
  ell(640, 560, 200 * p, 18); X.fillStyle = 'rgba(0,0,0,.10)'; X.fill();
  rl_drone(x, y, 1.6, c.t); tag(640, 110, 'NO PILOT', (c.tc - 0.5) / 0.35, 30);
  rl_redX(640, 330, 230, (c.since('weapons') - 0.35) / 0.45);
}, { push: [1.0, 1.04], focus: [640, 330] });
def('a4_lines:empty_chair', c => {        // inside the canopy: the empty pilot seat, its loose straps swaying; the stick nudges on its own
  rl_iconBg('#cfe3f0', '#bcd4e6'); X.save(); circ(640, 330, 300); X.clip(); X.fillStyle = '#9fc0d6'; X.fillRect(300, 0, 700, 700);
  rr(520, 70, 240, 90, 30); fs('#2b2f3a', 4); rr(500, 150, 280, 330, 46); fs('#3a3f4a', 4); rr(490, 450, 300, 80, 24); fs('#2b2f3a', 4);
  for (const k of [-1, 1]) { const sw = Math.sin(c.t * 2.2 + k) * 0.08; X.save(); X.translate(640 + k * 70, 170); X.rotate(sw * k); rr(-12, 0, 24, 230, 6); fs('#6b5a3a', 3); rr(-18, 220, 36, 26, 4); fs('#c9ced6', 3); X.restore(); }
  const st = Math.sin(c.tc * 3.1) * 14; line(860, 560, 860 + st, 430, 12, '#2b2f3a'); circ(860 + st, 424, 18); fs('#1b1c26', 3);
  X.globalAlpha = 0.35; X.fillStyle = '#fff'; const o = c.tc * 120; poly([[300 + o, 0], [360 + o, 0], [160 + o, 700], [100 + o, 700]]); X.fill(); X.restore();
  circ(640, 330, 300); X.lineWidth = 28; X.strokeStyle = '#d8dbe0'; X.stroke(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  tag(1000, 520, 'NO HUMAN', (c.since('human') - 0.1) / 0.35, 28);
}, { push: [1.0, 1.05], focus: [640, 330] });

// ======================= a4_raid (the raid report; serious) =======================
function rl_newsBg(z = 1.3, top = 470) { plBg('newsroom', z, 640, 330, 4, 0.2); X.fillStyle = '#7a5a3e'; X.fillRect(-300, top, 1880, 800); line(-300, top, 1580, top, 4); X.fillStyle = 'rgba(0,0,0,.12)'; X.fillRect(-300, top + 14, 1880, 800); }
def('a4_raid:paper_slide', c => {         // a newspaper slides onto the news desk, its headline blurred; tags name it and the month
  rl_newsBg(1.25, 430); const p = ease(clamp(c.tc / 0.8)), x = lerp(1600, 560, p), rot = lerp(0.25, -0.05, p);
  X.save(); X.translate(x + 14, 360 + 16); X.rotate(rot); rr(-160, -200, 320, 400, 3); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill(); X.restore();
  paperFront(x, 360, 0.8, 'WALL STREET JOURNAL', '', rot);
  X.save(); X.translate(x, 360); X.rotate(rot); X.scale(0.8, 0.8); X.filter = 'blur(6px)'; rr(-170, -168, 340, 46, 6); X.fillStyle = '#2a2a2a'; X.fill(); rr(-120, -114, 240, 22, 6); X.fillStyle = '#555'; X.fill(); X.restore();
  tag(990, 200, 'FEBRUARY 2026', c.since('February') / 0.35, 32);
  tag(930, 560, 'WALL STREET JOURNAL · NEWSPAPER', c.since('Wall') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [600, 360] });
const RL_OFFICE = [60, 20], RL_BASE = [330, 72], RL_CAR = rl_curve(RL_BASE, [700, 488], [-60, -40]);
function rl_officeIcon(x, y) { rr(x - 26, y - 56, 52, 56, 3); fs('#e8e2d3', 2.5); for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { rr(x - 18 + k * 13, y - 50 + r * 12, 8, 7, 1); X.fillStyle = '#7d8a9a'; X.fill(); } }
function rl_baseIcon(x, y) { rr(x - 40, y - 22, 80, 22, 3); fs('#8a9a7a', 2.5); line(x + 30, y - 22, x + 30, y - 66, 3); rr(x + 31, y - 66, 26, 16, 2); fs('#e8e2d3', 2); for (let i = 0; i < 9; i++) line(x - 50 + i * 12.5, y + 6, x - 50 + i * 12.5, y - 4, 2, '#6b6b6b'); line(x - 50, y, x + 50, y, 2, '#6b6b6b'); }
def('a4_raid:map_ven2', c => {            // a plain map: a dotted line crosses the Caribbean
  BG.maps('caribbean', c.t); rl_dots(RL_CAR, clamp(c.tc / 0.75), '#7a2a1f', 5, c.t * 20);
}, rl_view(520, 280, 1.35, 1.4, 640, 360));
def('a4_raid:map_ven', c => {             // wide: Venezuela outlined; REPORTED
  BG.maps('caribbean', c.t); rl_dots(RL_CAR, 1, '#7a2a1f', 5, c.t * 20); mapVenezuela(clamp((c.since("Venezuela's") + 0.2) / 0.8));
  tag(1000, 400, 'REPORTED', (c.tc - 0.7) / 0.35, 36, '#c0392b');
}, rl_view(640, 400, 0.92, 0.95, 640, 360));
def('a4_raid:contractor', c => {          // close on the northern coast: a line from a contractor's office to a military base; PALANTIR
  BG.maps('caribbean', c.t);
  rl_officeIcon(...RL_OFFICE); rl_baseIcon(...RL_BASE); txt(RL_BASE[0], RL_BASE[1] + 22, 'MILITARY BASE', 13, '#3a4a2a');
  rl_dots(rl_curve([RL_OFFICE[0] + 30, RL_OFFICE[1] - 20], [RL_BASE[0] - 44, RL_BASE[1] - 12], [0, -40]), clamp((c.tc - 0.1) / 0.8), INK, 3.5, c.t * 14);
  tag(RL_OFFICE[0], RL_OFFICE[1] - 78, 'PALANTIR', c.since('Palantir') / 0.35, 15);
  if (c.since('contractor') > 0) txt(RL_OFFICE[0], RL_OFFICE[1] + 16, 'CONTRACTOR', 13, '#3a4a2a');
}, rl_view(195, 40, 2.0, 2.06, 640, 360));
def('a4_raid:question_tag', c => {        // closer on the same line: a tag pinned to it, HOW? UNKNOWN
  BG.maps('caribbean', c.t); rl_officeIcon(...RL_OFFICE); rl_baseIcon(...RL_BASE);
  rl_dots(rl_curve([RL_OFFICE[0] + 30, RL_OFFICE[1] - 20], [RL_BASE[0] - 44, RL_BASE[1] - 12], [0, -40]), 1, INK, 3.5, c.t * 14);
  const u = c.since('Exactly') / 0.35; if (u > 0) { line(195, 2, 195, 18, 2, '#6b5a3a'); circ(195, 2, 3); fs('#c0392b', 1.5); }
  tag(195, 30, 'HOW? UNKNOWN', u, 13);
}, rl_view(195, 30, 2.8, 2.95, 640, 340));
def('a4_raid:no_comment', c => {          // a card flips up on the news desk: NO COMMENT
  rl_newsBg(1.6, 520); const k = easeOutBack(clamp(c.since("won't") / 0.4));
  X.save(); X.translate(640, 330); X.scale(1, Math.max(0.02, k)); X.rotate(-0.03); rr(-280, -140, 560, 280, 10); fs('#fbfaf6', 4); txt(0, -72, 'ANTHROPIC', 28, '#5a6270'); line(-200, -46, 200, -46, 2, '#b6bcc6'); txt(0, 30, 'NO COMMENT', 92, INK); X.restore();
}, { push: [1.0, 1.04], focus: [640, 330] });

// ======================= a4_demand (the demand and the refusal; serious) =======================
const RL_DX = 280, RL_HX = 1000;
function rl_pentPair(t, o = {}) { const dar = { x: RL_DX, y: 560, s: 0.85, f: 1, t, mouth: 'flat', eyes: o.dEyes || 'dot', look: o.dLook ?? 1, L: [RL_DX + 60, 476], R: [RL_DX + 80, 474], elbow: 0.3 };
  const heg = { x: RL_HX, y: 560, s: 0.85, f: -1, t, mouth: 'flat', eyes: 'dot', pose: o.hPose, rise: o.rise ?? 0, L: o.rise > 0.3 ? null : [RL_HX - 60, 476], R: o.hR || (o.rise > 0.3 ? null : [RL_HX - 80, 474]), elbow: 0.3 };
  P('dario26', { ...dar, rise: 0 }); P('hegseth', heg); pentTable(); if (o.folder !== undefined) { rr(o.folder - 46, PENT.table - 8, 92, 10, 2); fs(PAPER, 2.5); }
  P('dario26', { ...dar, rise: 0, only: 'arms' }); P('hegseth', { ...heg, only: 'arms' }); }
def('a4_demand:table_long', c => {        // wide: the long table, Dario at one end, Hegseth at the head; FEBRUARY 24, 2026
  BG.pentagon(c.t); const p = ease(clamp((c.tc - 0.3) / 0.9)), fx = lerp(RL_HX - 90, RL_HX - 190, p);
  rl_pentPair(c.t, { folder: fx, hR: [fx + 30, 466] });
  tag(640, 190, 'FEBRUARY 24, 2026', (c.tc - 0.15) / 0.35, 34);
}, { push: [1.0, 1.03], focus: [640, 420] });
def('a4_demand:new_contract', c => {      // insert: the new contract slides across, ANY LAWFUL USE; underlined on "lawful"
  rl_tableTop(c.t); const p = ease(clamp(c.tc / 0.6)), x = lerp(1500, 600, p), out = ease(clamp((c.tc - 1.4) / 0.6));
  rl_contract(x, 400, 0.95, lerp(0.2, 0.03, p), { bold: 1, ul: clamp(c.since('lawful') / 0.4) });
  rl_hand(x + 175 + out * 520, 420, Math.PI, '#26324a', '#ffffff');
}, { push: [1.0, 1.07], focus: [600, 330] });
def('a4_demand:hegseth', c => {           // medium on the man at the head of the table, flags behind him; name tags
  BG.pentagon(c.t); rl_pentPair(c.t, { hPose: 'nod', folder: RL_HX - 190 });
  tag(800, 330, 'PETE HEGSETH', (c.tc - 0.05) / 0.35, 16); tag(800, 362, 'DEFENSE SECRETARY', (c.tc - 0.3) / 0.35, 13);
}, rl_view(RL_HX, 420, 1.8, 1.86, 700, 470));
def('a4_demand:hegseth_stand', c => {     // Hegseth stands, the meeting over; Dario stays seated and looks up
  BG.pentagon(c.t); const r = ease(clamp((c.since('meeting') + 0.05) / 0.5)); rl_pentPair(c.t, { rise: r, folder: RL_HX - 190, dLook: 1 });
}, rl_view(640, 430, 1.35, 1.38, 640, 400));
def('a4_demand:scissors', c => {          // close: scissors hover over a chain of supplier tags; one says ANTHROPIC
  X.fillStyle = RL_WALL; X.fillRect(-300, -300, 1880, 1320); for (let i = 0; i < 5; i++) { rr(-120 + i * 330, 80, 250, 440, 4); fs(RL_PANEL, 3); }
  X.fillStyle = 'rgba(200,205,212,.35)'; X.fillRect(-300, -300, 1880, 1320);
  line(-100, 240, 1380, 240, 5, '#6b5a3a'); for (let i = 0; i < 5; i++) line(250 + i * 195, 240, 250 + i * 195, 272, 3, '#6b5a3a');
  chain(250, 240, 5, 1.3, ['CHIPS', 'CLOUD', 'ANTHROPIC', 'DATA', 'POWER'], 1);
  const p = ease(clamp(c.tc / 0.45)), op = 0.32 + 0.12 * Math.sin(twos(c.t) * 7), sx = lerp(1150, 742, p), sy = lerp(60, 256, p) + Math.sin(c.t * 3) * 4;
  X.save(); X.translate(sx, sy); X.scale(1.1, 1.1); for (const k of [1, -1]) { X.save(); X.rotate(k * op / 2); poly([[0, -7], [-180, -2], [-180, 3], [0, 9]]); fs('#c9ced6', 3); X.restore(); }
  for (const k of [1, -1]) { X.save(); X.rotate(-k * op / 2); line(0, 0, 56, 0, 12, '#2b2f3a'); X.beginPath(); X.ellipse(84, k * 4, 30, 20, 0, 0, Math.PI * 2); X.lineWidth = 12; X.strokeStyle = '#2b2f3a'; X.stroke(); X.restore(); }
  circ(0, 0, 7); fs('#9aa3ad', 2.5); X.restore();
}, { push: [1.0, 1.05], focus: [640, 280] });
function rl_officeDesk(dx, dy, s, R, eyes, t, look) {   // Dario at his desk in the Anthropic office (letter)
  const dar = { x: 640, y: 565, s, t, f: 0, mouth: 'flat', eyes, look: look ?? 0, R, L: [585, 470], elbow: 0.4 };
  P('dario26', { ...dar, rise: 0 });
  poly([[370, 452], [910, 452], [940, 492], [340, 492]]); fs('#c79a6b', 3); deskTable(340, 940, 492); mug(860, 470, 1.0, t); deskLamp(420, 462, 0.6, 1, 1);
  poly([[575, 458], [705, 458], [716, 486], [564, 486]]); fs(PAPER, 2); for (let i = 0; i < 3; i++) line(590 + i * 2, 464 + i * 6, 690 - i * 10, 464 + i * 6, 2, '#9aa3ad');
  P('dario26', { ...dar, rise: 0, only: 'arms' }); }
def('a4_demand:letter', c => {            // two days later: Dario at his desk writes and signs a short letter
  BG.office(c.t); const k = c.tc, wx = 600 + ((k * 0.9) % 1) * 90, wy = 466 + Math.floor((k * 0.9) % 3) * 6, sg = c.since('says');
  const R = sg > 0 ? [660 + clamp(sg / 0.8) * 40 + Math.sin(sg * 30) * 4, 480] : [wx, wy];
  rl_officeDesk(640, 452, 0.9, R, 'down', c.t);
  if (sg > 0) { X.beginPath(); for (let i = 0; i <= 12 * clamp(sg / 0.8); i++) { const xx = 662 + i * 3.4, yy = 480 + Math.sin(i * 1.4) * 2.5; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 1.5; X.strokeStyle = '#2b3a6b'; X.stroke(); }
  X.save(); X.translate(R[0], R[1]); X.rotate(-0.9); rr(0, -3, 34, 6, 3); fs('#2b2f3a', 1.5); X.restore();
  tag(640, 260, 'FEBRUARY 26, 2026', c.since('Two') / 0.35, 24);
}, { push: [1.45, 1.5], focus: [640, 430] });
def('a4_demand:quote_dario', c => {       // close on Dario at his desk, calm; he looks up from the letter (the quote card types on below)
  plBg('open_office', 1.6, 640, 330, 3, 0.05); const look = c.tc > 0.7, R = [720, 402], L = [560, 402];
  const dar = { x: 640, y: 560, s: 1.8, t: c.t, f: 0, mouth: 'flat', eyes: look ? 'dot' : 'down', pose: look ? 'nod' : 'stand', R, L, elbow: 0.4 };
  P('dario26', { ...dar, rise: 0 }); rr(-300, 392, 1880, 400, 0); fs('#c79a6b', 4); poly([[560, 398], [720, 398], [740, 430], [540, 430]]); fs(PAPER, 2.5);
  P('dario26', { ...dar, rise: 0, only: 'arms' });
}, { push: [1.0, 1.03], focus: [640, 250] });

// ======================= a4_side (the Pentagon's side; serious) =======================
// the same room seen from the other end: the wall mirrored (flags now on the left), the table running away to the official
function rl_revRoom(t) {
  X.save(); X.beginPath(); X.rect(-300, -300, 1880, 764); X.clip(); X.translate(1280, 0); X.scale(-1, 1); BG.pentagon(t); X.restore();
  X.fillStyle = RL_WALL; X.fillRect(-300, 460, 1880, 140); X.fillStyle = RL_FLOOR; X.fillRect(-300, 600, 1880, 500); line(-300, 600, 1580, 600, 3);
  for (let i = 0; i < 4; i++) line(300 - i * 70, 466, 300 - i * 70, 560, 5, '#c9a24a');
}
function rl_revTable() { poly([[470, 452], [810, 452], [1380, 780], [-100, 780]]); fs(RL_WOOD, 4); rr(470, 446, 340, 14, 4); fs(RL_WOOD2, 3);
  for (let i = 1; i < 4; i++) line(lerp(470, -100, i / 4) + 60, lerp(452, 780, i / 4), lerp(810, 1380, i / 4) - 60, lerp(452, 780, i / 4), 2, 'rgba(0,0,0,.12)'); }
function rl_official(t, o = {}) { const of = { x: 640, y: 530, s: 0.72, t, f: o.f ?? 0, mouth: 'flat', eyes: o.eyes || 'dot', pose: o.pose, rise: o.rise ?? 0, L: (o.rise ?? 0) > 0.3 ? null : [612, 466], R: o.R || ((o.rise ?? 0) > 0.3 ? null : [668, 466]), elbow: 0.3 };
  P('official', of); rl_revTable(); if (o.paper) { poly([[606, 462], [690, 462], [698, 478], [598, 478]]); fs(PAPER, 2); line(620, 468, 676, 468, 1.5, RL_RED); }
  P('official', { ...of, only: 'arms' }); }
def('a4_side:reverse', c => {             // reverse view from behind Dario: the official across the table
  rl_revRoom(c.t); rl_official(c.t, { paper: 1 }); rl_back(250, 740, 1.5, 'dario26');
  tag(860, 360, 'PENTAGON OFFICIAL', (c.tc - 0.1) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a4_side:law_book', c => {            // a thick law book thumps onto the table on "law"; a policy binder lands on top on "policies"
  rl_tableTop(c.t); rl_contract(250, 455, 0.7, -0.15, { red: [1, 1] });
  const L1 = c.w('law') - c.start, L2 = c.w('policies') - c.start, f1 = clamp((c.tc - (L1 - 0.28)) / 0.28), f2 = clamp((c.tc - (L2 - 0.25)) / 0.25);
  ell(700, 520, 230 * (0.4 + 0.6 * f1), 24); X.fillStyle = 'rgba(0,0,0,.2)'; X.fill();
  if (c.tc > L1 - 0.28) { const y = lerp(190, 430, f1 * f1) - (c.tc > L1 ? Math.max(0, Math.sin((c.tc - L1) * 18)) * 6 * Math.exp(-(c.tc - L1) * 8) : 0);
    X.save(); X.globalAlpha = clamp(f1 * 3); X.translate(700, y); rr(-220, 30, 440, 60, 6); fs('#f1ead8', 3.5); for (let i = 0; i < 5; i++) line(-210, 42 + i * 10, 210, 42 + i * 10, 1.5, '#b8ab8a');
    rr(-230, -100, 460, 134, 10); fs('#2f4a3a', 4); rr(-210, -84, 420, 102, 6); fs(null, 2); X.strokeStyle = '#c9a24a'; X.stroke(); txt(0, -32, 'LAW', 64, '#e4c56a'); X.restore(); }
  rl_dust(700, 520, (c.tc - L1) / 0.6);
  if (c.tc > L2 - 0.25) { const y = lerp(150, 340, f2 * f2); X.save(); X.globalAlpha = clamp(f2 * 3); X.translate(690, y); X.rotate(0.05); rr(-170, 20, 340, 22, 4); fs('#e8e4da', 3); rr(-180, -70, 360, 92, 8); fs('#4a5a7a', 4); txt(0, -24, 'POLICIES', 46, '#fff'); X.restore(); }
}, rl_view(640, 360, 1.0, 1.03, 640, 360, c => rl_hit(c, c.w('law') - c.start, 5, 0.25) + rl_hit(c, c.w('policies') - c.start, 3, 0.2)));
def('a4_side:official_point', c => {      // medium on the official: he taps the contract in front of him on "one" and "principle"
  rl_revRoom(c.t); const b = Math.max(0, 1 - Math.abs(c.since('one') - 0.05) / 0.12, 1 - Math.abs(c.since('principle') - 0.1) / 0.12);
  rl_official(c.t, { paper: 1, R: [664, 470 - 12 * (1 - b)], eyes: 'down' });
}, rl_view(640, 430, 2.0, 2.06, 640, 340));
def('a4_side:quote_pentagon', c => {      // close on the official's calm face (the quote card types on below)
  rl_revRoom(c.t); rl_official(c.t, { paper: 1, pose: c.tc > 0.9 ? 'nod' : 'stand' });
}, rl_view(640, 392, 2.7, 2.8, 640, 230));
def('a4_side:official_flags', c => {      // the official stands and turns toward the flags
  rl_revRoom(c.t); const r = ease(clamp((c.tc - 0.05) / 0.5)); rl_official(c.t, { paper: 1, rise: r, f: c.tc > 0.55 ? -1 : 0 });
}, rl_view(470, 400, 1.6, 1.64, 640, 300));
def('a4_side:flag_room', c => {           // wide: the official stands by the row of flags
  BG.pentagon(c.t); shadowAt(1228, 600, 90); P('official', { x: 1228, y: 600, s: 0.85, t: c.t, f: -1, mouth: 'flat', pose: 'nod' });
}, rl_view(760, 440, 1.0, 1.03, 640, 330));
function rl_box(x, y, w, h, col, label, jig = 0) { rr(x - w / 2, y - h / 2 + jig, w, h, 8); fs(col, 3); if (label) txt(x, y + jig, label, 20, INK); else for (let i = -1; i <= 1; i += 2) { X.save(); X.translate(x + i * 16, y + jig); poly([[0, -10], [3, -3], [10, -3], [4, 2], [6, 10], [0, 5], [-6, 10], [-4, 2], [-10, -3], [-3, -3]]); fs(GOLD, 1.5); X.restore(); } }
def('a4_side:chain', c => {               // a chain-of-command chart; a small SUPPLIER box tries to slot in and is pushed back out
  X.fillStyle = RL_WALL; X.fillRect(-300, -300, 1880, 1320); X.fillStyle = RL_FLOOR; X.fillRect(-300, 600, 1880, 500);
  whiteboard(200, 130, 880, 330); const si = c.since('insert'), bump = si > 0.3 && si < 0.6 ? Math.sin((si - 0.3) * 30) * 3 : 0;
  line(640, 182, 640, 238, 4); line(440, 238, 840, 238, 4); line(440, 238, 440, 262, 4); line(840, 238, 840, 262, 4);
  line(440, 300, 440, 330, 4); line(340, 330, 540, 330, 4); line(840, 300, 840, 330, 4); line(740, 330, 940, 330, 4);
  for (const x of [340, 540, 740, 940]) line(x, 330, x, 368, 4);
  rl_box(640, 162, 160, 44, '#3a4a6b', '', bump); rl_box(440, 280, 140, 40, '#3a4a6b', '', bump); rl_box(840, 280, 140, 40, '#3a4a6b', '', bump);
  for (const x of [340, 540, 740, 940]) rl_box(x, 392, 110, 40, '#55607a', '', bump);
  const a = ease(clamp(c.tc / 2.0)), b = ease(clamp(si / 0.25)), o = ease(clamp((si - 0.35) / 0.45));
  let x = lerp(1180, 760, a), y = lerp(330, 210, a), r = 0; x = lerp(x, 668, b); x = lerp(x, 1060, o); y = lerp(y, 320, o); r = o * 0.5;
  X.save(); X.translate(x, y); X.rotate(r); rr(-66, -20, 132, 40, 8); fs(AMBER, 3); txt(0, 0, 'SUPPLIER', 22, INK); X.restore();
  if (si > 0.3 && si < 0.6) { X.save(); X.globalAlpha = 1 - (si - 0.3) / 0.3; for (const d of [-14, 0, 14]) line(600, 210 + d, 620, 210 + d, 4, '#fff'); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 290] });
def('a4_side:contract_clean', c => {      // close: the contract, its red lines fading away
  rl_tableTop(c.t, RL_WOOD, 170); rl_contract(640, 330, 1.45, 0, { red: [1, 1], redA: 1 - ease(clamp((c.tc - 0.1) / 0.6)) });
}, { push: [1.0, 1.03], focus: [640, 300] });

// ======================= a4_trump (the order and the label; serious) =======================
function rl_post(x, y, w, u, t, text) {   // a generic post inside a phone screen (no app branding): grey avatar, name bars, words or typed bars
  rr(x + 10, y + 40, w - 20, 300, 10); fs('#ffffff', 2); circ(x + 36, y + 70, 16); fs('#c9ced6', 2); rr(x + 60, y + 60, 90, 9, 4); X.fillStyle = '#9aa3ad'; X.fill(); rr(x + 60, y + 74, 60, 7, 3); X.fillStyle = '#c9ced6'; X.fill();
  if (text) quoteType(x + 20, y + 140, text, u, 17, INK, w - 40, 'left', 'Hand');
  else for (let i = 0; i < 5; i++) { const k = clamp(u * 5 - i); if (k <= 0) continue; rr(x + 20, y + 104 + i * 22, (w - 40 - (i % 2) * 40) * k, 10, 5); X.fillStyle = '#7d848f'; X.fill(); } }
def('a4_trump:phone_post', c => {         // insert: a phone screen; a new post slides up; FEBRUARY 27
  rl_tableTop(c.t, RL_WOOD, 520); const p = ease(clamp((c.tc - 0.3) / 0.4));
  phoneScreen(640, 320, 1.1, (x, y, w, h) => { X.fillStyle = '#eef0f3'; X.fillRect(x, y, w, h); X.save(); X.globalAlpha = p; X.translate(0, (1 - p) * 60); rl_post(x, y, w, clamp((c.tc - 0.7) / 0.8), c.t); X.restore();
    for (let i = 0; i < 2; i++) { rr(x + 10, y + 350 + i * 70 + (1 - p) * 60, w - 20, 60, 8); fs('#ffffff', 1.5); } });
  rl_hand(790, 470, -2.5, '#5d6470');
  tag(990, 300, 'FEBRUARY 27', c.since('February') / 0.35, 34);
}, { push: [1.0, 1.05], focus: [640, 320] });
function rl_whiteHouse(t, off) {
  sky('#8fc0e6', '#dcecf6'); for (let i = 0; i < 3; i++) { const x = ((i * 520 + t * 14) % 1800) - 250; ell(x, 90 + i * 45, 110, 24); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); }
  for (const x of [60, 160, 1120, 1230]) { line(x, 470, x, 390, 10, '#6b4a2a'); circ(x, 360, 64); fs('#4f7a45', 3); }
  X.fillStyle = '#8fbf6a'; X.fillRect(-300, 470, 1880, 500); line(-300, 470, 1580, 470, 3);
  poly([[560, 720], [720, 720], [680, 490], [600, 490]]); X.fillStyle = '#e8e2d3'; X.fill();
  rr(250, 262, 780, 208, 2); fs('#f4f2ec', 4); rr(236, 246, 808, 20, 3); fs('#e8e4da', 3); for (let i = 0; i < 40; i++) line(244 + i * 20, 230, 244 + i * 20, 246, 3, '#d8d4cc'); line(236, 230, 1044, 230, 3);
  let n = 0; for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const x = 276 + i * 64; if (x > 470 && x < 800) continue; const on = n++ >= off; rr(x, 290 + r * 90, 32, 50, 2); fs(on ? '#ffd98a' : '#4a5260', 2.5); if (on) glow(x + 16, 315 + r * 90, 40, 'rgba(255,210,120,A)', 0.25); }
  poly([[470, 246], [810, 246], [640, 170]]); fs('#f4f2ec', 4); rr(480, 262, 320, 208, 0); X.fillStyle = '#e4e0d6'; X.fill();
  for (let i = 0; i < 6; i++) { const x = 496 + i * 58; rr(x, 262, 18, 208, 3); fs('#fbfaf6', 3); }
  rr(470, 464, 340, 10, 2); fs('#e8e4da', 2.5); rr(456, 472, 368, 10, 2); fs('#e8e4da', 2.5);
  line(640, 172, 640, 90, 4, '#555'); X.save(); X.translate(642, 92); const w = Math.sin(t * 3) * 4; poly([[0, 0], [62, 4 + w], [62, 40 + w], [0, 36]]); fs('#f4f2ec', 2.5);
  for (let i = 0; i < 4; i++) { poly([[0, i * 9], [62, i * 9 + 4 + w], [62, i * 9 + 8.5 + w], [0, i * 9 + 4.5]]); X.fillStyle = '#c0392b'; X.fill(); } rr(0, 0, 26, 18, 0); X.fillStyle = '#2b4a8a'; X.fill(); X.restore(); }
def('a4_trump:white_house', c => {        // wide: a white columned building; PRESIDENT DONALD TRUMP; its windows go dark one by one on "stop using"
  rl_whiteHouse(c.t, Math.floor(clamp(c.since('stop') / 1.4) * 16));
  tag(640, 560, 'PRESIDENT DONALD TRUMP', (c.since('President') + 0.1) / 0.35, 34);
}, { push: [1.0, 1.05], focus: [640, 330] });
const RL_TRUMP = "We don't need it, we don't want it, and will not do business with them again!";
def('a4_trump:post_quote', c => {         // close on the phone: the post's words type on (the quote card types on below)
  rl_tableTop(c.t, RL_WOOD, 392); phoneScreen(640, 196, 0.84, (x, y, w, h) => { X.fillStyle = '#eef0f3'; X.fillRect(x, y, w, h); rl_post(x, y, w, clamp((c.tc - 0.1) / 1.6), c.t, RL_TRUMP); });
}, { push: [1.0, 1.03], focus: [640, 230] });
def('a4_trump:file', c => {               // a file folder marked ANTHROPIC set on a grey desk; a rubber stamp drifts in on "labels"
  rl_tableTop(c.t, RL_STEEL, 190); const p = ease(clamp(c.tc / 0.35));
  X.save(); X.globalAlpha = p; ell(650, 432, 190, 16); X.fillStyle = 'rgba(0,0,0,.15)'; X.fill(); courtFile(640, 310, lerp(1.35, 1.2, p), 'ANTHROPIC', -0.04); X.restore();
  const sl = ease(clamp(c.since('labels') / 0.6)); if (sl > 0) rl_rubber(lerp(1100, 700, sl), lerp(-120, 110, sl) + Math.sin(c.t * 3) * 4, 0.75);
  tag(250, 150, 'MARCH 5, 2026', c.since('March') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 300] });
def('a4_trump:stamp_risk', c => {         // close: the stamp slams SUPPLY CHAIN RISK on "risk"; the desk shakes
  rl_tableTop(c.t, RL_STEEL, 110); courtFile(640, 300, 1.7, 'ANTHROPIC', -0.04);
  const L = c.w('risk') - c.start, f = clamp((c.tc - (L - 0.25)) / 0.25), up = ease(clamp((c.tc - L - 0.3) / 0.45));
  if (c.tc > L) stamp(640, 330, 'SUPPLY CHAIN RISK', (c.tc - L) * 2.5, '#c0392b', 50);
  if (c.tc > L - 0.25) rl_rubber(640, lerp(-200, 352, f * f) - up * 600, 1.05);
}, rl_view(640, 300, 1.0, 1.03, 640, 300, c => rl_hit(c, c.w('risk') - c.start, 9, 0.35)));
function rl_flag(x, y, i) { const P2 = [['#3c5a8a', '#f4f2ec', '#c0392b'], ['#2e7a4a', '#f4f2ec', '#e8862a'], ['#1b1c26', '#c0392b', '#e8b33a'], ['#c0392b', '#f4f2ec', '#c0392b'], ['#2b4a8a', '#e8b33a', '#2b4a8a'], ['#f4f2ec', '#3a8a5a', '#f4f2ec']][i % 6];
  for (let k = 0; k < 3; k++) { if (i % 2) rr(x - 13 + k * 8.7, y - 8, 8.7, 16, 0); else rr(x - 13, y - 8 + k * 5.33, 26, 5.33, 0); X.fillStyle = P2[k]; X.fill(); } rr(x - 13, y - 8, 26, 16, 1); fs(null, 1.5); }
function rl_cabinet(x, open = 0) { rr(x - 150, 170, 300, 440, 4); fs(RL_STEEL, 4); for (let i = 1; i < 4; i++) { rr(x - 134, 170 + i * 108, 268, 92, 4); fs('#9aa0a8', 2.5); rr(x - 30, 210 + i * 108, 60, 12, 5); fs('#c9ced6', 2); }
  if (open <= 0) { rr(x - 134, 182, 268, 92, 4); fs('#9aa0a8', 2.5); rr(x - 30, 222, 60, 12, 5); fs('#c9ced6', 2); return; }
  rr(x - 140, 180, 280, 100, 2); fs('#3a3f4a', 2); for (let i = 0; i < 9; i++) { const tx = x - 120 + i * 30; rr(tx - 14, 232 - 50 * open, 30, 60, 3); fs('#d9b77a', 2); rl_flag(tx + 1, 252 - 50 * open, i); }
  const fy = lerp(182, 300, open), s = lerp(1, 1.12, open); rr(x - 134 * s, fy, 268 * s, 92 * s, 4); fs('#a4aab2', 3); rr(x - 30, fy + 40, 60, 12, 5); fs('#c9ced6', 2); }
def('a4_trump:file_drawer', c => {        // wide: a drawer of old files, all foreign flags; the ANTHROPIC file sits alone on top
  wallRoom(RL_WALL, RL_FLOOR, 610); rl_cabinet(250, 0); rl_cabinet(1030, 0); rl_cabinet(640, ease(clamp(c.tc / 0.6)));
  courtFile(640, 112, 0.55, 'ANTHROPIC', -0.05); X.save(); X.translate(640, 140); X.rotate(-0.05); X.scale(0.55, 0.55); stamp(0, 0, 'SUPPLY CHAIN RISK', 1, '#c0392b', 34); X.restore();
  tag(290, 110, 'FIRST AMERICAN COMPANY', c.since('American') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 250] });
def('a4_trump:hegseth_post', c => {       // a second phone, held up: a new post types on (THE PENTAGON)
  X.fillStyle = RL_WALL; X.fillRect(-300, -300, 1880, 1320); for (let i = 0; i < 5; i++) { rr(-120 + i * 330, 100, 250, 300, 4); fs(RL_PANEL, 3); } X.fillStyle = 'rgba(200,205,212,.35)'; X.fillRect(-300, -300, 1880, 1320);
  const p = ease(clamp(c.tc / 0.4)); phoneScreen(560, 300 + (1 - p) * 80, 0.78, (x, y, w, h) => { X.fillStyle = '#eef0f3'; X.fillRect(x, y, w, h); rl_post(x, y, w, clamp((c.tc - 0.3) / 1.6), c.t); });
  rl_hand(650, 420 + (1 - p) * 80, -2.4, '#26324a');
  tag(900, 230, 'THE PENTAGON', c.since('Pentagon', c.start) / 0.35, 32);
}, { push: [1.0, 1.04], focus: [600, 300] });
def('a4_trump:deadline', c => {           // close: the wall calendar, LATE AUGUST circled in red
  X.fillStyle = RL_WALL; X.fillRect(-300, -300, 1880, 1320); X.fillStyle = 'rgba(200,205,212,.3)'; X.fillRect(-300, -300, 1880, 1320);
  line(640, 20, 640, 46, 3); circ(640, 20, 6); fs('#7d848f', 2); wallCal(640, 225, 1.2, 'AUGUST 2026', -1, 1);
  const u = clamp(c.since('late') / 0.5); if (u > 0) { X.save(); X.translate(640, 225 + 93 * 1.2); X.beginPath(); X.ellipse(0, 0, 170 * 1.2, 52 * 1.2, -0.03, -1.2, -1.2 + Math.PI * 2.1 * u); X.lineWidth = 9; X.strokeStyle = '#c0392b'; X.stroke(); X.restore(); }
  tag(1010, 300, 'LATE AUGUST', (c.since('late') - 0.2) / 0.35, 30, '#c0392b');
}, { push: [1.0, 1.04], focus: [640, 300] });

// ======================= a4_court (the judge) =======================
function rl_court(t, o = {}) { BG.court(t); P('lin', { x: COURT.judge[0], y: COURT.judge[1], s: COURT.judgeS, t, rise: 0, mouth: 'flat', eyes: o.eyes || 'dot', pose: o.pose }); courtBench();
  if (o.file !== undefined) courtFile(o.file, 532, 0.32, 'ANTHROPIC', -0.05);
  rl_back(260, 690, 0.62, 'lawyer1'); rl_back(1020, 690, 0.62, 'lawyer2'); }
def('a4_court:court_again', c => {        // wide: the courtroom again; MARCH 26, 2026; Anthropic's lawyer sets down the case file on "sues"
  const p = ease(clamp(c.since('sues') / 0.5)); rl_court(c.t, { eyes: 'down', file: c.since('sues') > 0 ? lerp(330, 240, p) : undefined });
  tag(250, 230, 'MARCH 26, 2026', (c.tc - 0.15) / 0.35, 32); tag(860, 200, 'RITA LIN', (c.tc - 1.9) / 0.35, 28);
}, { push: [1.0, 1.03], focus: [640, 380] });
def('a4_court:judge_lin', c => {          // medium: the judge on the bench looks up; name tag RITA LIN
  rl_court(c.t, { eyes: c.tc > 0.25 ? 'dot' : 'down' }); tag(790, 230, 'RITA LIN', 2, 16);
}, rl_view(640, 300, 1.6, 1.65, 640, 360));
def('a4_court:stamp_blocked', c => {      // close on the file: a stamp BLOCKED lands over SUPPLY CHAIN RISK
  rl_tableTop(c.t, RL_CWOOD, 110, RL_CWALL, RL_CPANEL); courtFile(640, 300, 1.7, 'ANTHROPIC', -0.04); stamp(640, 330, 'SUPPLY CHAIN RISK', 1, '#c0392b', 50);
  const L = 0.45, f = clamp((c.tc - (L - 0.25)) / 0.25), up = ease(clamp((c.tc - L - 0.3) / 0.45));
  if (c.tc > L) { X.save(); X.translate(640, 340); X.rotate(0.22); stamp(0, 0, 'BLOCKED', (c.tc - L) * 2.5, '#1f3f7a', 80); X.restore(); }
  if (c.tc > L - 0.25) rl_rubber(640, lerp(-200, 380, f * f) - up * 650, 0.9);
}, rl_view(640, 300, 1.0, 1.05, 640, 300, c => rl_hit(c, 0.45, 7, 0.3)));
def('a4_court:quote_lin', c => {          // close on Judge Lin, calm, reading (the quote card types on below)
  rl_court(c.t, { eyes: c.tc < 0.5 ? 'down' : 'dot', pose: c.tc > 0.5 ? 'nod' : 'stand' }); circ(640, 400, 33); X.fillStyle = '#6b4228'; X.fill();
}, rl_view(640, 300, 1.85, 1.92, 640, 325));
def('a4_court:calendar_week', c => {      // close: a desk calendar flips; seven days are ticked off one by one
  rl_tableTop(c.t, RL_CWOOD, 270, RL_CWALL, RL_CPANEL); const kk = clamp(c.tc / 1.3) * 7, fr = kk - Math.floor(kk), k = Math.floor(kk) + (fr < 0.65 ? 0 : 0.35 + (fr - 0.65) / 0.35 * 0.65);
  const pages = [['MAR', '26'], ['MAR', '27'], ['MAR', '28'], ['MAR', '29'], ['MAR', '30'], ['MAR', '31'], ['APR', '1'], ['APR', '2']];
  deskCal(640, 175, 1.1, pages, Math.min(7, k));
  for (let i = 0; i < 7; i++) { const x = 640 + (i - 3) * 62; rr(x - 25, 296, 50, 40, 6); fs('#fbf7ee', 3); if (kk > i + 0.5) { const u = clamp((kk - i - 0.5) * 3); X.save(); X.lineCap = 'round'; X.lineWidth = 6; X.strokeStyle = '#c0392b'; X.beginPath(); X.moveTo(x - 12, 316); X.lineTo(x - 3, 326); if (u > 0.4) X.lineTo(x - 3 + (u - 0.4) / 0.6 * 17, 326 - (u - 0.4) / 0.6 * 22); X.stroke(); X.restore(); } }
}, { push: [1.0, 1.04], focus: [640, 260] });

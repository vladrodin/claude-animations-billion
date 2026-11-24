// a5: ACT V (the fall) + End (shots a5_card, a5_report, a5_email, a5_resign, a5_number, a5_thirty, end_recap, end_booth, end_question). Prefix f5_.
// Act V is told straight: no gags; the two women are faceless silhouettes (f5_sil) with REPORTED / NOT PROVEN tape; the spying claim only ever as a suspicion.
// Sets written once and reused: f5_news (newsroom at night), f5_desk (top-down desk), f5_board (boardroom), f5_office (NVIDIA open office), f5_lab (the Act I lab at night),
// f5_wall (booth wall extras: plaque / bare patch / note) over op_booth from a0_open.js.

LOOK.f5_kress = { hair: 'bob', hairCol: '#d9b56c', col: '#3d4a5c', col2: '#ffffff' };
const F5_RED = '#c0392b';

// ---------- helpers ----------
function f5_tint(a, col = '8,12,26') { X.fillStyle = `rgba(${col},${a})`; X.fillRect(-400, -400, 2080, 1520); }
function f5_spot(x, fy, a = 1, w = 170) {   // a soft top light onto the floor at x
  X.save(); X.globalAlpha = 0.13 * a; X.fillStyle = '#fff'; poly([[x - 26, -40], [x + 26, -40], [x + w, fy], [x - w, fy]]); X.fill(); X.restore();
  ell(x, fy, w * 0.85, 18); X.fillStyle = `rgba(255,255,255,${0.1 * a})`; X.fill();
}
// a faceless standing silhouette, feet at y (never a face). hair: 'long' | 'bun' | 'short'
function f5_sil(x, y, s = 1, hair = 'long', t = 0, col = '#14171e') {
  const b = Math.sin(twos(t) * 2.2 + x) * 1.5;
  const shape = () => {
    rr(-25, -104, 21, 104, 9); X.fill(); rr(4, -104, 21, 104, 9); X.fill();
    rr(-38, -204 + b, 76, 116, 28); X.fill(); rr(-50, -192 + b, 19, 100, 9); X.fill(); rr(31, -192 + b, 19, 100, 9); X.fill();
    rr(-10, -222 + b, 20, 26, 6); X.fill(); circ(0, -248 + b, 46); X.fill();
    if (hair === 'long') { rr(-54, -298 + b, 108, 124, 42); X.fill(); }
    if (hair === 'bun') { circ(0, -300 + b, 22); X.fill(); }
    if (hair === 'short') { rr(-50, -296 + b, 100, 56, 26); X.fill(); }
  };
  X.save(); X.translate(x, y); X.scale(s, s); X.save(); X.translate(-4, -4); X.fillStyle = '#56607a'; shape(); X.restore(); X.fillStyle = col; shape(); X.restore();
  shadowAt(x, y + 2, 120 * s, 0.4);
}
// a newspaper front page. mast in a serif, headline in Anton, a faceless photo box
function f5_paper(x, y, s = 1, rot = 0, head = 'NVIDIA', sub = '', o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 18 * (o.lift || 0.3); X.shadowOffsetY = 10 * (o.lift || 0.3); rr(-180, -230, 360, 460, 3); X.fillStyle = '#efeadb'; X.fill(); X.restore();
  rr(-180, -230, 360, 460, 3); fs(null, 2.5);
  rr(-160, -218, 320, 8, 2); fs('#111', 0); txt(0, -192, o.mast || 'NEWS', 34, '#111');
  line(-160, -172, 160, -172, 2); txt(-160, -160, o.date || '', 13, '#555', 'left', 'Georgia'); line(-160, -150, 160, -150, 2);
  txt(0, -112, head, head.length > 14 ? 34 : 46, '#111'); if (sub) txt(0, -70, sub, 20, '#444', 'center', 'Georgia');
  rr(-160, -48, 150, 130, 2); fs('#c9c2ae', 2); X.save(); X.beginPath(); X.rect(-160, -48, 150, 130); X.clip(); X.fillStyle = '#4b4f5a'; circ(-85, 0, 26); X.fill(); rr(-125, 26, 80, 70, 26); X.fill(); X.restore();
  for (let i = 0; i < 8; i++) line(8, -42 + i * 16, 160 - (i % 3) * 18, -42 + i * 16, 3, 'rgba(0,0,0,.3)');
  for (let i = 0; i < 7; i++) line(-160, 102 + i * 17, 160 - (i % 4) * 22, 102 + i * 17, 3, 'rgba(0,0,0,.3)');
  X.restore();
}
// a rubber stamp seen from the side, its foot at (x, y); h = lift height
function f5_rubber(x, y, h, col) {
  X.save(); X.translate(x, y - h); rr(-80, -26, 160, 26, 4); fs('#3a2a1e', 3); rr(-84, -6, 168, 8, 2); fs(col, 2.5); rr(-14, -76, 28, 52, 6); fs('#6b4a32', 3); ell(0, -92, 36, 22); fs('#8a5a33', 3); X.restore();
}
function f5_mitt(x, y, s = 1, ang = 0, sleeve = '#5c8a8a') {   // a plain hand + sleeve (no face) coming in from off-screen
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); rr(-200, -18, 190, 36, 14); fs(sleeve, 3); circ(0, 0, 22); fs(FIG.HEAD, 3); X.restore();
}
// green "envy" irises over a fig head drawn with P(k, {x, y, s, look, eyes:'wide'}) (front-facing, no lean)
function f5_greenEyes(k, x, y, s0, look, rise = 1, a = 1) {
  const s = s0 * (LOOK[k].s || 1), hy = y + (rise ? -240 : -198) * s - 2 * s;
  for (const e of [-1, 1]) { const ex = x + (look * 14 + e * 18) * s; glow(ex, hy, 26 * s, 'rgba(118,230,60,A)', 0.5 * a); circ(ex + look * 2 * s, hy, 5.5 * s); X.fillStyle = `rgba(80,200,40,${a})`; X.fill(); }
}

// ---------- sets ----------
function f5_news(t, dim = 0.45) {   // the newsroom at night: wall of screens, a desk row
  BG.newsroom(t); f5_tint(dim);
  for (let i = 0; i < 4; i++) { glow(230 + i * 280, 160, 170, 'rgba(110,150,220,A)', 0.22 + 0.06 * Math.sin(t * 3 + i * 2)); rr(128 + i * 280, 98, 204, 124, 3); X.fillStyle = 'rgba(120,160,230,.18)'; X.fill();
    if (Math.sin(twos(t) * 2 + i) > 0.2) { circ(310 + i * 280, 112, 5); X.fillStyle = '#e74c3c'; X.fill(); } }
}
function f5_newsDesk(t) { deskTable(60, 1220, 520, '#3c414d'); }
function f5_desk(t) {   // top-down desk (paper_land, paper_cu, paper2, not_proven)
  X.fillStyle = '#3a2d22'; X.fillRect(-300, -300, 1880, 1320); for (let i = 0; i < 26; i++) line(-300, i * 34 - 60 + (i % 3) * 6, 1580, i * 34 - 40 + (i % 2) * 8, 2, 'rgba(0,0,0,.18)');
  glow(200, 120, 520, 'rgba(255,214,140,A)', 0.22);
  circ(1120, 560, 46); fs('#e9e4d8', 3); circ(1120, 560, 34); fs('#4a2c18', 2);
  X.save(); X.translate(140, 560); X.rotate(-0.5); rr(-90, -7, 180, 14, 6); fs('#20242f', 2.5); X.restore();
}
function f5_board(t, night = 0, empty = true, people = true) {   // boardroom, front-on: window, long table, members seated, the tall head chair in the middle
  wallRoom(night ? '#5c5244' : '#d9cbb5', night ? '#2f271f' : '#6d5a46');
  windowCity(60, 80, 300, 230, t, night); windowCity(920, 80, 300, 230, t, night);
  if (night) { f5_tint(0.35); glow(640, 120, 380, 'rgba(255,214,140,A)', 0.35); rr(600, 60, 80, 22, 6); fs('#2b2f3a', 2); line(640, 0, 640, 60, 3, '#2b2f3a'); }
  const m = [['suit', { x: 250, look: 0.5 }], ['suit2', { x: 440, look: 0.5 }], ['staff', { x: 840, look: -0.5 }], ['suit', { x: 1030, look: -0.5, seed: 9 }]];
  rr(568, 268, 144, 250, 34); fs('#2a2018', 4); rr(586, 290, 108, 200, 26); fs('#3a2a1e', 3);
  if (people) seated(m.map(([k, o]) => [k, { ...o, y: 650, s: 1.1, f: 0, mouth: 'flat', eyes: night ? 'down' : 'dot', t, L: [o.x - 34, 562], R: [o.x + 34, 562], elbow: 0.4 }]), () => deskTable(140, 1140, 560, '#5a4636')); else deskTable(140, 1140, 560, '#5a4636');
  if (night) f5_tint(0.12);
}
function f5_office(t) {   // NVIDIA open office: two desk rows of staff behind laptops
  wallRoom('#dfe3e6', '#9aa4ad'); rr(1000, 90, 120, 34, 6); fs('#2b2f3a', 3); txt(1060, 108, 'NVIDIA', 22, GREEN);
  for (let i = 0; i < 3; i++) windowCity(80 + i * 290, 70, 230, 150, t);
}
function f5_lab(t) {   // the Act I lab at night: whiteboard, calendar, clock, desks
  BG.lab(t);
  whiteboard(560, 140, 360, 220, (x, y) => { X.save(); X.globalAlpha = 0.45; txt(x + 180, y + 110, '30', 150, '#c0392b'); X.restore(); for (let i = 0; i < 60; i++) { X.fillStyle = 'rgba(150,140,120,.3)'; X.fillRect(x + rnd(i) * 340, y + rnd(i + 3) * 200, 6, 3); } });
  f5_calendar(1080, 250, 0.62);
  clockWall(420, 210, 46, 0); deskTable(140, 460, 470, '#b8a88f'); monitor(200, 350, 150, 100, '#0f1a2a');
  deskTable(820, 1180, 470, '#b8a88f');
}
function f5_calendar(cx, cy, s = 1, ring = 1) {   // the old Act I calendar: 30 days, the 30th circled (cx, cy = centre)
  X.save(); X.translate(cx, cy); X.scale(s, s); rr(-150, -160, 300, 320, 8); fs('#f3ead2', 4); rr(-150, -160, 300, 64, 8); fs('#b23a2e', 4); txt(0, -128, 'DAYS LEFT', 36, '#fff');
  for (let i = 0; i < 30; i++) { const gx = -120 + (i % 6) * 48, gy = -64 + Math.floor(i / 6) * 46; txt(gx, gy, String(i + 1), 26, '#4a4033', 'center', 'Hand'); if (i < 29) line(gx - 14, gy - 12, gx + 14, gy + 12, 3, 'rgba(160,40,30,.55)'); }
  if (ring > 0) { X.beginPath(); X.arc(120, 120, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ring); X.lineWidth = 5; X.strokeStyle = F5_RED; X.stroke(); }
  for (let i = 0; i < 40; i++) { X.fillStyle = 'rgba(120,100,70,.18)'; X.fillRect(-150 + rnd(i + 40) * 290, -160 + rnd(i + 70) * 310, 7, 4); }
  X.restore();
}
// the booth wall extras (above the booth, under the lamp): plaque 1 | patch | patch + note
const F5_PQ = [615, 232];
function f5_plaque(x, y, s = 1, glint = -1, words = 99) {
  X.save(); X.translate(x, y); X.scale(s, s); rr(-110, -40, 220, 80, 6); fs('#c9a227', 4); rr(-100, -31, 200, 62, 4); fs('#e2c35a', 2);
  const W = ['THE', 'BOOTH', 'THAT', 'LAUNCHED', 'A', 'TRILLION-DOLLAR', 'COMPANY']; txt(0, -12, W.slice(0, Math.min(words, 4)).join(' '), 15, '#4a3a10'); txt(0, 12, W.slice(4, Math.max(4, words)).join(' '), 15, '#4a3a10');
  for (const [a, b] of [[-96, -28], [96, -28], [-96, 28], [96, 28]]) { circ(a, b, 4); fs('#8a7020', 1.5); }
  if (glint >= 0 && glint <= 1) { X.save(); X.beginPath(); X.rect(-110, -40, 220, 80); X.clip(); X.globalAlpha = 0.6; X.fillStyle = '#fff'; poly([[-160 + glint * 340, -40], [-130 + glint * 340, -40], [-170 + glint * 340, 40], [-200 + glint * 340, 40]]); X.fill(); X.restore(); }
  X.restore();
}
function f5_patch(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-110, -40, 220, 80, 6); X.fillStyle = 'rgba(255,240,215,.35)'; X.fill(); X.setLineDash([8, 7]); X.lineWidth = 2; X.strokeStyle = 'rgba(80,60,40,.5)'; X.stroke(); X.setLineDash([]);
  for (const [a, b] of [[-96, -28], [96, -28], [-96, 28], [96, 28]]) { circ(a, b, 4); X.fillStyle = '#3a2a1e'; X.fill(); } X.restore(); }
function f5_note(x, y, s = 1, rot = -0.08) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.save(); X.shadowColor = 'rgba(0,0,0,.3)'; X.shadowBlur = 6; X.shadowOffsetY = 3; rr(-60, -44, 120, 88, 2); X.fillStyle = '#ffe873'; X.fill(); X.restore();
  rr(-60, -44, 120, 88, 2); fs(null, 2); rr(-30, -52, 60, 16, 2); X.fillStyle = 'rgba(230,225,200,.85)'; X.fill(); txt(0, -10, 'BACK', 28, '#2b2f3a', 'center', 'Hand'); txt(0, 22, 'SOON', 28, '#2b2f3a', 'center', 'Hand'); X.restore(); }
function f5_wall(state) { if (state === 1) f5_plaque(F5_PQ[0], F5_PQ[1]); if (state >= 2) f5_patch(F5_PQ[0], F5_PQ[1]); if (state >= 3) f5_note(F5_PQ[0] + 6, F5_PQ[1] + 2, 0.55); }
function f5_booth(t, state = 3) { op_booth(t); f5_wall(state); }
// the 1993 trio at the booth (faint)
function f5_trio(t, a) {
  X.save(); X.globalAlpha = a;
  const pp = [['j93', { x: 420, y: 500, s: 1.25, look: 0.5, L: [390, 372], R: [455, 372], elbow: 0.4 }], ['chris', { x: 615, y: 500, s: 1.25, look: 0, L: [585, 372], R: [645, 372], elbow: 0.4 }], ['curtis', { x: 810, y: 500, s: 1.25, look: -0.5, L: [780, 372], R: [840, 372], elbow: 0.4 }]];
  seated(pp.map(([k, o]) => [k, { ...o, f: 0, t, mouth: 'smile' }]), () => { boothTable(); for (const x of [470, 615, 760]) mug(x, 372, 1.1, t); });
  X.restore();
}

// ================= a5_card =================
def('a5_card:lights_off', c => {         // the act card; the stage lights go off one by one
  op_stage(c.t, { lights: 1 - clamp(c.tc / (c.dur * 0.85)), logo: 0.8 * (1 - clamp(c.tc / c.dur)) });
}, { push: [1.0, 1.03], focus: [640, 300] });
def('a5_card:newsroom', c => {           // newsroom at night, screens on; one reporter types, the screens flip to NVIDIA on "reported"
  f5_news(c.t); const on = c.since('reported') > 0;
  if (on) for (let i = 0; i < 4; i++) { rr(128 + i * 280, 98, 204, 124, 3); X.fillStyle = '#1c2635'; X.fill(); txt(230 + i * 280, 145, 'NVIDIA', 34, GREEN); line(160 + i * 280, 185, 300 + i * 280, 185, 5, '#5d6b82'); }
  seated([['staff2', { x: 400, y: 600, f: 0, t: c.t, look: 0.2, mouth: 'flat', eyes: 'down', L: [370 + Math.sin(twos(c.t) * 14) * 6, 525], R: [430 - Math.sin(twos(c.t) * 13) * 6, 525], elbow: 0.4 }],
          ['staff', { x: 880, y: 600, f: 0, t: c.t, look: -0.3, mouth: 'flat', eyes: on ? 'wide' : 'dot', L: [850, 525], R: [910, 525], elbow: 0.4 }]], () => { f5_newsDesk(c.t); for (const x of [400, 880]) { rr(x + 70, 486, 110, 34, 4); fs('#9aa3ad', 3); glow(x + 125, 486, 90, 'rgba(160,200,255,A)', 0.25); } });
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a5_card:two_stamps', c => {         // two rubber stamps come down on "which": REPORTED, then PROVEN
  X.fillStyle = '#1a1d26'; X.fillRect(-300, -300, 1880, 1320); X.fillStyle = '#3a2d22'; X.fillRect(-300, 330, 1880, 700); line(-300, 330, 1580, 330, 3);
  glow(640, 300, 600, 'rgba(255,214,140,A)', 0.18); X.save(); X.translate(640, 480); X.rotate(-0.02); rr(-420, -120, 840, 250, 4); fs('#f4efe2', 3); X.restore();
  const w1 = c.w('which'), w2 = c.w('which', w1 + 0.1), d = [[380, w1, 'REPORTED', '#d68910'], [900, w2, 'PROVEN', F5_RED]];
  for (const [x, w, word, col] of d) { const s = c.t - w; if (s > 0) stamp(x, 470, word, s); const h = s < -0.15 ? 150 : s < 0 ? 150 * (-s / 0.15) : s < 0.15 ? 0 : Math.min(240, (s - 0.15) * 600);
    f5_rubber(x, 470 + 46, h, col); }
}, { push: [1.0, 1.02], focus: [640, 420] });

// ================= a5_report =================
def('a5_report:paper_land', c => {       // top-down: the paper drops onto the desk; OCT 2026
  f5_desk(c.t); const u = ease(clamp((c.tc - 0.15) / 0.45)), s = lerp(1.5, 1.05, u);
  X.save(); X.globalAlpha = clamp(u * 3); f5_paper(lerp(700, 640, u), 360, s, lerp(-0.3, -0.05, u), 'NVIDIA', 'A buyer of its chips, a report', { lift: 1 - u, date: 'OCTOBER 2026' }); X.restore();
  tag(1000, 520, 'OCT 2026', (c.tc - 0.7) / 0.35, 30); tag(250, 200, 'NEW YORK TIMES', (c.tc - 0.9) / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a5_report:silhouette', c => {       // a woman's silhouette in a pool of light; ALICE HUANG on "Alice"
  X.fillStyle = '#12151c'; X.fillRect(-300, -300, 1880, 1320); X.fillStyle = '#1d212b'; X.fillRect(-300, 600, 1880, 400); line(-300, 600, 1580, 600, 3, '#2a2f3d');
  const a = ease(clamp(c.tc / 0.6)); f5_spot(640, 600, a, 200); f5_sil(640, 600, 1.15, 'long', c.t);
  tag(640, 190, 'ALICE HUANG', c.since('alice') / 0.35, 34);
}, { push: [1.0, 1.06], focus: [640, 380] });
def('a5_report:megaspeed', c => {        // the silhouette beside a company building; a box of NVIDIA chips slides in at the door on "buys"
  sky('#2a3346', '#4a5670'); X.fillStyle = '#2a2d33'; X.fillRect(-300, 600, 1880, 400); line(-300, 600, 1580, 600, 3);
  rr(560, 170, 560, 430, 6); fs('#7d8794', 4); for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { rr(590 + k * 88, 250 + r * 66, 60, 42, 3); fs((r + k) % 3 ? '#e9d98a' : '#3d4a5c', 2.5); }
  rr(700, 150, 280, 50, 8); fs('#20242f', 3); txt(840, 176, 'MEGASPEED', 30, '#e8eef5');
  rr(790, 500, 100, 100, 3); fs('#2b2f3a', 3);
  const u = ease(clamp(c.since('buys') / 1.0)), bx = lerp(1360, 840, u), gone = clamp(c.since('buys') / 1.0 - 1.1);
  if (gone < 1) { X.save(); X.globalAlpha = 1 - gone; rr(bx - 60, 520, 120, 80, 4); fs('#c79a6b', 3); rr(bx - 46, 538, 92, 30, 3); fs('#20242f', 2); txt(bx, 554, 'NVIDIA', 20, GREEN); shadowAt(bx, 602, 130); X.restore(); }
  f5_sil(340, 600, 1.05, 'long', c.t);
  tag(340, 210, 'EXECUTIVE', c.since('executive') / 0.35, 28);
  tag(840, 450, 'BUYS NVIDIA CHIPS', c.since('chips') / 0.35, 24);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a5_report:no_relation', c => {      // two name plates, ALICE HUANG and JENSEN HUANG; the not-equal sign drops in on "related"
  X.fillStyle = '#1a1d26'; X.fillRect(-300, -300, 1880, 1320); glow(640, 330, 520, 'rgba(255,214,140,A)', 0.15);
  for (const [x, n] of [[330, 'ALICE'], [950, 'JENSEN']]) { rr(x - 210, 250, 420, 130, 10); fs('#efeadb', 4); txt(x, 290, n, 34, '#5a5f6a'); txt(x, 340, 'HUANG', 46, INK); }
  const u = easeOutBack(clamp(c.since('related') / 0.35)); if (u > 0) { X.save(); X.translate(640, 315); X.scale(u, u); line(-46, -16, 46, -16, 12, F5_RED); line(-46, 16, 46, 16, 12, F5_RED); line(-24, 44, 24, -44, 12, F5_RED); X.restore(); }
  tag(640, 490, 'NO RELATION TO JENSEN', (c.since('related') - 0.15) / 0.35, 34);
}, { push: [1.0, 1.04] });
def('a5_report:paper_cu', c => {         // close on the front page; REPORTED tape on "reports"
  f5_desk(c.t); f5_paper(640, 380, 1.45, -0.05, 'U.S. SUSPICIONS', 'about an NVIDIA chip buyer', { date: 'OCTOBER 2026' });
  tag(820, 200, 'REPORTED', (c.tc - 0.3) / 0.35, 40, F5_RED); tag(230, 330, 'NEW YORK TIMES', c.tc / 0.35, 28);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('a5_report:intel', c => {            // a closed door: US INTELLIGENCE and a question mark; SUSPICION on "suspects"
  wallRoom('#3b4252', '#2b303b'); f5_tint(0.2); for (let i = 0; i < 7; i++) line(i * 200 + 40, 0, i * 200 + 40, 600, 3, 'rgba(0,0,0,.15)');
  rr(480, 140, 320, 460, 6); fs('#5d4a3a', 5); rr(510, 170, 260, 180, 4); fs('#6e5a48', 3); rr(510, 380, 260, 190, 4); fs('#6e5a48', 3); circ(750, 400, 12); fs(GOLD, 3);
  rr(530, 200, 220, 56, 4); fs('#e9eef2', 3); txt(640, 228, 'US INTELLIGENCE', 26, INK);
  const fl = 0.35 + 0.2 * Math.sin(c.t * 7) * Math.sin(c.t * 2.3); X.fillStyle = `rgba(255,236,170,${fl})`; X.fillRect(484, 596, 312, 6); ell(640, 610, 200, 10); X.fillStyle = `rgba(255,236,170,${fl * 0.4})`; X.fill();
  const q = easeOutBack(clamp((c.tc - 0.3) / 0.4)), wob = Math.sin(twos(c.t) * 3) * 0.08; X.save(); X.translate(640, 330); X.rotate(wob); X.scale(q, q); otxt(0, 0, '?', 150, GOLD, 'center', 12); X.restore();
  tag(1000, 330, 'SUSPICION', c.since('suspects') / 0.35, 40, F5_RED);
  tag(290, 330, 'NOT PROVEN', c.since('china') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [640, 360] });
def('a5_report:statement', c => {        // a screen with NVIDIA's statement; NVIDIA REJECTS IT types on "rejects"
  wallRoom('#2b303b', '#22262f'); deskTable(260, 1020, 560, '#3c414d');
  monitor(330, 120, 620, 360, '#f4f6f8', (x, y, w, h) => { X.fillStyle = GREEN; X.fillRect(x, y, w, 60); txt(x + 30, y + 31, 'NVIDIA  STATEMENT', 30, '#fff', 'left');
    const s = 'NVIDIA REJECTS IT', n = Math.floor(clamp(c.since('rejects') / 0.6) * s.length); txt(x + w / 2, y + 150, s.slice(0, n), 52, INK);
    for (let k = 0; k < 4; k++) line(x + 60, y + 220 + k * 24, x + w - 60 - (k % 2) * 80, y + 220 + k * 24, 5, '#c5ccd3'); });
}, { push: [1.0, 1.08], focus: [640, 300] });
def('a5_report:not_proven', c => {       // a stamp slams NOT PROVEN onto the report on "nothing"
  f5_desk(c.t); f5_paper(640, 380, 1.3, -0.04, 'U.S. SUSPICIONS', 'about an NVIDIA chip buyer', { date: 'OCTOBER 2026' });
  tag(230, 300, 'NEW YORK TIMES', c.tc / 0.35, 26); const s = c.since('nothing'); if (s > 0) stamp(640, 400, 'NOT PROVEN', s, F5_RED);
  const h = s < -0.15 ? 260 : s < 0 ? 260 * (-s / 0.15) : s < 0.15 ? 0 : Math.min(400, (s - 0.15) * 900);
  X.save(); X.translate(640, 400 - h); X.scale(1.6, 1.6); rr(-90, -60, 180, 120, 10); fs('#3a2a1e', 4); circ(0, 0, 40); fs('#8a5a33', 4); X.restore();
}, { push: [1.0, 1.03], focus: [640, 380] });
def('a5_report:two_sil', c => {          // her silhouette and Jensen far apart; REPORTED between them
  X.fillStyle = '#12151c'; X.fillRect(-300, -300, 1880, 1320); X.fillStyle = '#1d212b'; X.fillRect(-300, 600, 1880, 400); line(-300, 600, 1580, 600, 3, '#2a2f3d');
  f5_spot(270, 600, 1, 170); f5_spot(1010, 600, 1, 170);
  f5_sil(270, 600, 1.0, 'long', c.t);
  shadowAt(1010, 602, 130); P('jnow', { x: 1010, f: -1, t: c.t, look: -0.6, eyes: c.since('close') > 0 ? 'down' : 'dot', mouth: 'flat' });
  line(380, 470, 900, 470, 3, 'rgba(255,255,255,.25)'); tag(640, 400, 'REPORTED', (c.tc - 0.25) / 0.35, 36, F5_RED);
  tag(640, 300, 'GREW CLOSE', c.since('close') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 400] });

// ================= a5_email =================
def('a5_email:send', c => {              // a laptop email window; the cursor presses SEND on "sends"; NOV 8
  X.fillStyle = '#20242f'; X.fillRect(-300, -300, 1880, 1320);
  rr(200, 70, 880, 520, 16); fs('#2b2f3a', 5); rr(230, 100, 820, 460, 4); fs('#f4f6f8', 3);
  rr(230, 100, 820, 50, 4); fs('#d5dbe1', 2); txt(260, 126, 'NEW MESSAGE', 24, INK, 'left');
  txt(260, 186, 'TO:  ALL NVIDIA STAFF', 28, '#3a3f4a', 'left'); line(250, 214, 1030, 214, 2, '#c5ccd3'); txt(260, 240, 'FROM:  JENSEN', 28, '#3a3f4a', 'left'); line(250, 268, 1030, 268, 2, '#c5ccd3');
  for (let k = 0; k < 5; k++) line(270, 300 + k * 30, 900 - (k % 3) * 120, 300 + k * 30, 6, '#c5ccd3');
  const s = c.since('sends'), dn = s > 0 && s < 0.18; rr(840, 470, 170, 64, 10); fs(dn ? '#1f5fa8' : '#2b7bd6', 3); txt(925, 502, s > 0.2 ? 'SENT' : 'SEND', 30, '#fff');
  const u = ease(clamp((c.tc) / Math.max(0.3, c.w('sends') - c.start))), cx = lerp(640, 930, u), cy = lerp(420, 506, u);
  X.save(); X.translate(cx, cy); X.scale(dn ? 0.85 : 1, dn ? 0.85 : 1); poly([[0, 0], [0, 40], [11, 30], [20, 50], [28, 46], [19, 27], [34, 27]]); fs('#fff', 3); X.restore();
  tag(330, 470, 'NOV 8', c.since('november') / 0.35, 34);
}, { push: [1.0, 1.06], focus: [900, 470] });
def('a5_email:laptops_email', c => {     // rows of staff behind laptops; one envelope lands on every laptop at once; they read in silence
  f5_office(c.t); const land = clamp((c.tc - 0.2) / 0.35), read = c.tc > 0.6;
  const rowB = [240, 520, 800, 1080], rowF = [140, 440, 760, 1080];
  seated(rowB.map((x, i) => [['staff', 'staff2', 'gamer', 'suit2'][i], { x, y: 470, s: 0.72, f: 0, t: c.t, eyes: read ? 'down' : 'dot', mouth: 'flat', L: [x - 22, 392], R: [x + 22, 392], elbow: 0.4 }]),
    () => { deskTable(60, 1220, 392, '#c9ced4'); for (const x of rowB) { rr(x - 44, 352, 88, 40, 3); fs('#9aa3ad', 2.5); } });
  seated(rowF.map((x, i) => [['suit', 'staff', 'staff2', 'gamer'][i], { x, y: 630, s: 0.98, f: 0, t: c.t + 1, eyes: read ? 'down' : 'dot', mouth: 'flat', L: [x - 30, 560], R: [x + 30, 560], elbow: 0.4, seed: i + 3 }]),
    () => { deskTable(20, 1260, 560, '#c9ced4'); for (const x of rowF) { rr(x - 60, 524, 120, 36, 3); fs('#9aa3ad', 2.5); } });
  for (const [x, y, s] of [...rowB.map(x => [x, 342, 0.7]), ...rowF.map(x => [x, 512, 1])]) { if (land >= 1 && c.tc > 1.2) continue; const yy = lerp(y - 160, y, ease(land));
    X.save(); X.globalAlpha = c.tc > 0.9 ? clamp(1 - (c.tc - 0.9) / 0.3) : 1; X.translate(x, yy); X.scale(s, s); rr(-34, -22, 68, 44, 4); fs('#fff', 3); X.beginPath(); X.moveTo(-34, -22); X.lineTo(0, 4); X.lineTo(34, -22); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.restore(); }
}, { push: [1.0, 1.03], focus: [640, 420] });
def('a5_email:reader', c => {            // one employee reading, very still; the screen glow on her face, eyes lift on "affair"
  wallRoom('#c9ced4', '#8a949d'); f5_tint(0.25); const af = c.since('affair') > 0;
  seated([['staff2', { x: 640, y: 760, s: 2.0, f: 0, t: c.t, look: 0, eyes: af ? 'wide' : 'down', mouth: 'flat', L: [560, 600], R: [720, 600], elbow: 0.3 }]], () => {
    glow(640, 380, 300, 'rgba(170,210,255,A)', 0.28 + 0.04 * Math.sin(c.t * 9)); rr(380, 470, 520, 190, 10); fs('#b8bfc6', 4); circ(640, 560, 26); fs('#dfe3e6', 3); rr(300, 640, 680, 30, 6); fs('#8a949d', 3); });
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a5_email:reporters', c => {         // reporters typing at desks, side-on; their screens show ALICE HUANG on "identify"
  f5_news(c.t, 0.35); const on = c.since('identify') > 0;
  const xs = [150, 560, 970];
  seated(xs.map((x, i) => [['staff', 'suit2', 'gamer'][i], { x, y: 630, f: 1, t: c.t + i, look: 1, mouth: 'flat', L: [x + 120 + Math.sin(twos(c.t) * 15 + i) * 5, 510], R: [x + 150 - Math.sin(twos(c.t) * 13 + i) * 5, 514] }]),
    () => { deskTable(40, 1260, 520, '#3c414d'); for (const x of xs) { monitor(x + 150, 370, 170, 112, '#1c2635', (mx, my, mw, mh) => { if (on) { X.fillStyle = '#14171e'; circ(mx + 34, my + 34, 16); X.fill(); rr(mx + 18, my + 52, 32, 30, 10); X.fill(); txt(mx + 100, my + 34, 'ALICE', 20, '#fff'); txt(mx + 100, my + 60, 'HUANG', 20, '#fff'); }
      else for (let k = 0; k < 3; k++) line(mx + 12, my + 20 + k * 22, mx + mw - 20, my + 20 + k * 22, 5, '#5d6b82'); }); rr(x + 100, 506, 90, 12, 3); fs('#9aa3ad', 2); } });
}, { push: [1.0, 1.04], focus: [640, 420] });
def('a5_email:board_folder', c => {      // the boardroom; a folder INVESTIGATION slides along the table on "orders"
  f5_board(c.t, 0);
  const u = ease(clamp(c.since('orders') / 0.7)), x = lerp(1380, 640, u);
  X.save(); X.translate(x, 548); X.rotate(lerp(0.3, -0.03, u)); rr(-130, -26, 260, 40, 4); fs('#d9a441', 3); rr(-90, -40, 80, 18, 4); fs('#d9a441', 3); txt(0, -6, 'INVESTIGATION', 24, INK); X.restore();
}, { push: [1.0, 1.05], focus: [640, 440] });

// ================= a5_resign =================
def('a5_resign:paper2', c => {           // top-down: a second paper lands on the first; NOV 11; REPORTED
  f5_desk(c.t); f5_paper(560, 380, 1.0, -0.12, 'U.S. SUSPICIONS', '', { date: 'OCTOBER 2026' });
  const u = ease(clamp((c.tc - 0.15) / 0.45)); X.save(); X.globalAlpha = clamp(u * 3); f5_paper(lerp(820, 720, u), 350, lerp(1.45, 1.0, u), lerp(0.25, 0.06, u), 'A SECOND AFFAIR', 'NVIDIA vice president', { lift: 1 - u, date: 'NOVEMBER 11' }); X.restore();
  tag(1010, 230, 'NOV 11', (c.tc - 0.7) / 0.35, 30); tag(1010, 520, 'REPORTED', c.since('reports') / 0.35, 34, F5_RED); tag(1010, 375, 'NEW YORK TIMES', c.since('times') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a5_resign:vp_sil', c => {           // a second faceless silhouette; REPORTED; VICE PRESIDENT on "vice"
  X.fillStyle = '#12151c'; X.fillRect(-300, -300, 1880, 1320); X.fillStyle = '#1d212b'; X.fillRect(-300, 600, 1880, 400); line(-300, 600, 1580, 600, 3, '#2a2f3d');
  f5_spot(640, 600, ease(clamp(c.tc / 0.6)), 200); f5_sil(640, 600, 1.15, 'bun', c.t);
  tag(640, 170, 'NVIDIA VICE PRESIDENT', c.since('vice') / 0.35, 28); tag(940, 420, 'REPORTED', (c.tc - 0.3) / 0.35, 34, F5_RED);
}, { push: [1.0, 1.06], focus: [640, 380] });
def('a5_resign:boardroom_night', c => {  // the boardroom at night; members silent; the head chair empty
  f5_board(c.t, 1);
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a5_resign:chair', c => {            // close on the empty chair and the table edge only; the lamp over it dims on "resignation"
  f5_board(c.t, 1, true, false); f5_tint(0.45 * clamp(c.since('resignation') / 0.8));
}, { push: [2.15, 2.25], focus: [640, 410] });
def('a5_resign:release', c => {          // a press release on a screen: CEO TRANSITION types on "announces"
  wallRoom('#2b303b', '#22262f'); deskTable(260, 1020, 560, '#3c414d');
  monitor(330, 120, 620, 360, '#f4f6f8', (x, y, w, h) => { X.fillStyle = GREEN; X.fillRect(x, y, w, 60); txt(x + 30, y + 31, 'NVIDIA  PRESS RELEASE', 30, '#fff', 'left');
    const s = 'CEO TRANSITION', n = Math.floor(clamp(c.since('announces') / 0.6) * s.length); txt(x + w / 2, y + 140, s.slice(0, n), 60, INK);
    for (let k = 0; k < 4; k++) line(x + 60, y + 210 + k * 24, x + w - 60 - (k % 2) * 80, y + 210 + k * 24, 5, '#c5ccd3'); });
  glow(640, 300, 420, 'rgba(255,255,255,A)', 0.08);
}, { push: [1.0, 1.08], focus: [640, 300] });
def('a5_resign:no_reason', c => {        // close on the release text: REASON: and a blank line, a cursor blinks there; it is boxed on "no reason"
  X.fillStyle = '#f4f6f8'; X.fillRect(-300, -300, 1880, 1320);
  txt(160, 140, 'CEO TRANSITION', 64, INK, 'left'); for (let k = 0; k < 3; k++) line(160, 230 + k * 40, 1100 - (k % 2) * 160, 230 + k * 40, 8, '#c5ccd3');
  txt(160, 420, 'REASON:', 54, INK, 'left'); line(400, 446, 1000, 446, 4, '#9aa3ad');
  if (Math.floor(c.t * 2.5) % 2) line(410, 390, 410, 440, 5, INK);
  const s = c.since('no'); if (s > 0) { X.save(); X.globalAlpha = clamp(s / 0.3); rr(380, 370, 640, 100, 10); X.lineWidth = 6; X.strokeStyle = F5_RED; X.setLineDash([16, 10]); X.stroke(); X.setLineDash([]); X.restore(); }
  tag(1000, 540, 'NO REASON GIVEN', (s - 0.3) / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('a5_resign:kress', c => {            // morning: Colette Kress walks into the boardroom with a folder; name tag on "Colette"
  const u = clamp(c.tc / 2.0), x = lerp(1180, 760, u), walking = u < 1;
  wallRoom('#d9cbb5', '#6d5a46'); windowCity(60, 80, 300, 230, c.t); windowCity(920, 80, 300, 230, c.t);
  rr(568, 268, 144, 250, 34); fs('#2a2018', 4); rr(586, 290, 108, 200, 26); fs('#3a2a1e', 3);
  P('f5_kress', { x, f: walking ? -1 : 0, walk: walking, t: c.t, look: walking ? -1 : 0, mouth: 'flat', R: [x - 40, 440], holdR: (hx, hy) => { rr(hx - 14, hy - 50, 60, 76, 3); fs('#d9a441', 2.5); } });
  const m = [['suit', { x: 250, look: 0.6 }], ['suit2', { x: 440, look: 0.8 }], ['staff', { x: 1030, look: walking ? 0.6 : -0.6 }]];
  seated(m.map(([k, o]) => [k, { ...o, y: 650, s: 1.1, f: 0, mouth: 'flat', t: c.t, L: [o.x - 34, 562], R: [o.x + 34, 562], elbow: 0.4 }]), () => deskTable(140, 1140, 560, '#5a4636'));
  const tx = Math.min(x, 1000); tag(tx, 200, 'COLETTE KRESS', c.since('colette') / 0.35, 30); tag(tx, 255, 'INTERIM CEO', (c.since('becomes')) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 400] });

// ================= a5_number =================
def('a5_number:results', c => {          // a results sheet; green ticks land one by one: BEAT; NOV 17
  f5_desk(c.t); X.save(); X.translate(640, 380); X.rotate(-0.03); rr(-300, -270, 600, 540, 4); fs('#fbf7ee', 3); txt(0, -220, 'NVIDIA  RESULTS', 40, INK);
  const rows = ['REVENUE', 'PROFIT', 'DATA CENTRE'];
  rows.forEach((r, i) => { const y = -120 + i * 110; txt(-250, y, r, 34, '#3a3f4a', 'left'); const u = clamp((c.tc - 0.5 - i * 0.4) / 0.25);
    if (u > 0) { X.save(); X.globalAlpha = u; X.lineWidth = 12; X.lineCap = 'round'; X.strokeStyle = GREEN; X.beginPath(); X.moveTo(110, y); X.lineTo(140, y + 26); X.lineTo(190, y - 30); X.stroke(); txt(250, y, 'BEAT', 30, GREEN); X.restore(); } });
  X.restore(); tag(330, 120, 'NOV 17', c.since('november') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a5_number:forecast', c => {         // two bars: FORECAST and RESULTS; the results bar shoots past it on "beat"
  X.fillStyle = '#10141c'; X.fillRect(-300, -300, 1880, 1320); line(300, 560, 980, 560, 5, '#9aa3ad');
  rr(400, 300, 160, 260, 6); fs('#5d6b82', 4); txt(480, 600, 'FORECAST', 30, '#cfd8dc'); line(380, 300, 940, 300, 3, 'rgba(255,255,255,.35)');
  const u = easeOutBack(clamp(c.since('beat') / 0.6)), h = lerp(40, 380, u); rr(720, 560 - h, 160, h, 6); fs(GREEN, 4); txt(800, 600, 'RESULTS', 30, '#a6e35a');
  if (u > 0.9) tag(800, 560 - h - 50, 'BEAT', (c.since('beat') - 0.6) / 0.35, 32, '#3a8a2a');
}, { push: [1.0, 1.04], focus: [640, 420] });
def('a5_number:ticker_red', c => {       // the exchange screens turn red on "falls"
  BG.exchange(c.t); const r = clamp(c.since('falls') / 0.4);
  rr(300, 360, 680, 110, 10); fs('#0b0f1a', 4); txt(640, 415, r > 0 ? 'NVDA  ▼' : 'NVDA  ▲', 64, r > 0 ? '#ff6b6b' : '#7bed9f');
  if (r > 0) { X.save(); X.globalAlpha = 0.35 * r; X.fillStyle = '#c0392b'; X.fillRect(40, 140, 880, 180); X.fillRect(300, 360, 680, 110); X.restore(); glow(640, 300, 600, 'rgba(255,60,50,A)', 0.2 * r); }
  crowd(720, 12, c.t, '#151a28');
}, { push: [1.0, 1.04], focus: [640, 360] });
function f5_chart(t, brk, labels = 1) {   // the thumbnail chart on its own board: green line up to the top, then a red break down. brk 0..1
  X.fillStyle = '#10141c'; X.fillRect(-300, -300, 1880, 1320); X.fillStyle = '#1a1f2a'; X.fillRect(-300, 600, 1880, 400);
  rr(150, 110, 980, 470, 12); fs('#0b0f1a', 5); for (let k = 1; k < 4; k++) line(180, 120 + k * 110, 1100, 120 + k * 110, 2, '#1f2a44');
  line(260, 580, 230, 640, 8, '#3a3f4a'); line(1020, 580, 1050, 640, 8, '#3a3f4a');
  const pts = [[200, 540], [330, 520], [440, 480], [560, 400], [660, 300], [740, 200], [800, 160]];
  X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.lineWidth = 12; X.lineJoin = 'round'; X.strokeStyle = GREEN; X.stroke();
  if (brk > 0) { const dn = [[800, 160], [850, 260], [880, 230], [940, 360], [980, 340], [1060, 430]], n = brk * (dn.length - 1), k = Math.floor(n);
    X.beginPath(); X.moveTo(dn[0][0], dn[0][1]); for (let i = 1; i <= k; i++) X.lineTo(dn[i][0], dn[i][1]); if (k < dn.length - 1) X.lineTo(lerp(dn[k][0], dn[k + 1][0], n - k), lerp(dn[k][1], dn[k + 1][1], n - k));
    X.strokeStyle = '#e74c3c'; X.stroke(); X.save(); X.translate(800, 160); line(-14, -18, 6, 0, 6, '#fff'); line(6, 0, -6, 12, 6, '#fff'); line(-6, 12, 10, 26, 6, '#fff'); X.restore(); }
  circ(800, 160, 12); fs(GOLD, 3);
}
def('a5_number:chart', c => {            // the thumbnail chart; the line breaks downward on "counter"
  const s = c.since('counter'); f5_chart(c.t, clamp(s / 1.8));
  if (s > 0) tag(980, 520, '$3.65 TRILLION', (s - 1.4) / 0.35, 28, F5_RED);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a5_number:gap', c => {              // close on the drop: a bracket -$2 TRILLION on "two", 6 WEEKS on "six"
  f5_chart(c.t, 1); const u = ease(clamp(c.since('two') / 0.5));
  X.save(); X.globalAlpha = u; line(1110, 160, 1110, lerp(160, 430, u), 6, GOLD); line(1095, 160, 1125, 160, 6, GOLD); line(1095, lerp(160, 430, u), 1125, lerp(160, 430, u), 6, GOLD);
  line(800, 160, 1100, 160, 3, 'rgba(255,216,74,.5)'); X.restore();
  tag(920, 300, '-$2 TRILLION', (c.since('two') - 0.3) / 0.35, 34, F5_RED); tag(930, 470, '6 WEEKS', c.since('six') / 0.35, 28);
}, { push: [1.35, 1.42], focus: [900, 320] });

// ================= a5_thirty =================
// the Act I lab (t1_lab from a1_thirty.js) at night with its "30" board faded and dusty; falls back to f5_lab if Act I's file is missing
const F5_T1 = () => typeof t1_lab === 'function' && typeof t1_board30 === 'function';
function f5_oldLab(t, o = {}) {
  if (!F5_T1()) { f5_lab(t); f5_tint(0.45); return; }
  t1_lab(t, { night: 1, board: (x, y, s) => { t1_board30(x, y, s, o.fade ?? 0.4, 1); X.save(); X.translate(x, y); X.scale(s, s); for (let i = 0; i < 70; i++) { X.fillStyle = 'rgba(150,140,120,.32)'; X.fillRect(-195 + rnd(i) * 380, -125 + rnd(i + 3) * 250, 7, 3); } X.restore(); }, secs: o.secs });
  if (typeof t1_desk === 'function') { t1_desk(40, 330, { night: 1, t, lamp: 0 }); t1_desk(880, 1120, { night: 1, t, mon: false }); }
  f5_tint(0.2);
}
const F5_BD = () => F5_T1() ? [640, 345] : [740, 250], F5_CL = () => F5_T1() ? [960, 300] : [1080, 250], F5_CK = () => F5_T1() ? [1195, 240, 34] : [420, 210, 46];
def('a5_thirty:board_dusty', c => {      // the old whiteboard with the faded 30, dust drifting; a car's light sweeps across it; the 30 warms on "thirty"
  f5_oldLab(c.t); const [bx, by] = F5_BD();
  const sw = (c.tc / c.dur) * 1.4 - 0.2; X.save(); X.globalAlpha = 0.18; X.fillStyle = '#fff3c8'; poly([[bx - 240 + sw * 600, by - 110], [bx - 120 + sw * 600, by - 110], [bx - 180 + sw * 600, by + 110], [bx - 300 + sw * 600, by + 110]]); X.fill(); X.restore();
  for (let i = 0; i < 26; i++) { const x = bx - 150 + rnd(i) * 300 + Math.sin(c.t * 0.7 + i) * 14, y = by - 100 + ((rnd(i + 5) * 200 + c.t * 9) % 200); circ(x, y, 2); X.fillStyle = 'rgba(255,240,200,.55)'; X.fill(); }
  const g = clamp(c.since('thirty') / 0.6) * (1 - clamp((c.since('thirty') - 1.2) / 0.8)); glow(bx, by, 200, 'rgba(255,90,70,A)', 0.25 * g);
}, { push: c => F5_T1() ? [1.75, 1.82] : [1.45, 1.52], focus: [640, 345] });
def('a5_thirty:calendar_old', c => {     // close on the old calendar, thirty days circled; the ring glows on "thirty"; a dangling page edge flutters
  f5_oldLab(c.t); const [cx, cy] = F5_CL(), s = c.since('thirty'), g = clamp(s / 0.4) * (1 - clamp((s - 1.4) / 0.8));
  if (!F5_T1()) f5_calendar(cx, cy, 0.62, s > 0 ? ease(clamp(s / 0.7)) : 1);
  glow(cx, cy + 25, 120, 'rgba(255,80,60,A)', 0.4 * g);
  for (let i = 0; i < 12; i++) { const x = cx - 60 + rnd(i + 20) * 120 + Math.sin(c.t + i) * 6, y = cy - 70 + ((rnd(i + 9) * 150 + c.t * 6) % 150); circ(x, y, 1.2); X.fillStyle = 'rgba(255,240,200,.6)'; X.fill(); }
}, { push: [2.2, 2.28], focus: [640, 360], cam: c => { const [x, y] = F5_CL(); return { x: 640 - x, y: 360 - y }; } });
def('a5_thirty:lab_empty', c => {        // the empty lab at night; a leather jacket over a chair; a standby light blinks
  f5_oldLab(c.t); f5_tint(0.15); const jx = 410;
  X.save(); X.translate(jx, 600); rr(-50, -110, 100, 14, 5); fs('#3a3f4a', 3); line(-40, -96, -40, 0, 6, '#3a3f4a'); line(40, -96, 40, 0, 6, '#3a3f4a'); rr(-46, -230, 92, 124, 16); fs('#3a3f4a', 3);
  rr(-58, -236, 116, 120, 16); fs('#17181c', 3); rr(-50, -116, 34, 70, 10); fs('#17181c', 3); rr(16, -116, 34, 70, 10); fs('#17181c', 3); line(0, -232, 0, -120, 2.5, '#5a5d66'); poly([[-30, -236], [0, -200], [30, -236]]); fs('#26272c', 2.5);
  X.save(); X.globalAlpha = 0.25; X.fillStyle = '#fff'; rr(-48, -226, 10, 90, 5); X.fill(); X.restore(); X.restore(); shadowAt(jx, 602, 140);
  if (Math.floor(c.t * 1.5) % 2) { circ(300, 455, 5); X.fillStyle = '#ffb347'; X.fill(); glow(300, 455, 30, 'rgba(255,180,70,A)', 0.6); }
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a5_thirty:clock_stop', c => {       // the lab's wall clock: the second hand ticks, then stops dead on "ran"
  const stopT = c.w('ran'), tt = Math.min(c.t, stopT), secs = 23 * 3600 + 58 * 60 + 56 + Math.floor(tt - c.start);
  f5_oldLab(c.t, { secs }); const [kx, ky, kr] = F5_CK();
  if (!F5_T1()) { circ(kx, ky, kr); fs('#fbf7ee', 4); const a = -Math.PI / 2 + (secs % 60) * Math.PI / 30; line(kx, ky, kx + Math.cos(a) * kr * 0.85, ky + Math.sin(a) * kr * 0.85, 2, F5_RED); }
  if (c.t > stopT) glow(kx, ky, kr * 1.6, 'rgba(255,90,70,A)', 0.25 * (1 - clamp((c.t - stopT) / 0.6)));
}, { push: c => F5_T1() ? [5.2, 5.4] : [4.0, 4.2], focus: [640, 360], cam: c => { const [x, y] = F5_CK(); return { x: 640 - x, y: 360 - y }; } });

// ================= end_recap =================
const F5_HIST = [[0, 0.02], [0.08, 0.05], [0.14, 0.03], [0.2, 0.08], [0.3, 0.12], [0.38, 0.06], [0.46, 0.13], [0.55, 0.1], [0.62, 0.2], [0.7, 0.26], [0.78, 0.5], [0.86, 0.72], [0.92, 1.0], [1.0, 0.66]];
def('end_recap:r_line', c => {           // the stage screen draws the counter's whole history as one line; each rescue lights up
  op_stage(c.t, { lights: 0.8, logo: 0 }); const u = clamp(c.tc / (c.dur * 0.85)), x0 = 240, x1 = 1040, y0 = 410, y1 = 90;
  const P2 = ([a, b]) => [lerp(x0, x1, a), lerp(y0, y1, Math.sqrt(b))];
  X.save(); X.beginPath(); X.rect(x0 - 10, 50, (x1 - x0 + 20) * u + 10, 400); X.clip(); X.beginPath(); F5_HIST.forEach((p, i) => { const [x, y] = P2(p); i ? X.lineTo(x, y) : X.moveTo(x, y); }); X.lineWidth = 8; X.lineJoin = 'round'; X.strokeStyle = GREEN; X.stroke(); X.restore();
  const R = [[0.14, 'SEGA'], [0.38, 'CUDA'], [0.55, 'CRYPTO'], [0.62, 'AI']];
  for (const [a, lab] of R) { const p = F5_HIST.find(q => q[0] === a), [x, y] = P2(p), on = clamp((u - a) / 0.06); if (on <= 0) continue;
    glow(x, y, 60, 'rgba(255,216,74,A)', 0.6 * on); circ(x, y, 12 * on); fs(GOLD, 3); txt(x, y + 40, lab, 24, '#fff'); }
}, { push: [1.0, 1.04], focus: [640, 250] });
function f5_nv1Box(x, y, w = 150, h = 100) { if (typeof t1_pbox === 'function') { t1_pbox(x, y, w, h, 'nv1'); return; } box(x - w / 2, y - h, w, h, '#d35400', 'NV1', '#fff', 40); line(x - w / 2, y - h + 18, x + w / 2, y - h + 18, 3); }
def('end_recap:r_nv1', c => {            // the NV1 boxes in a bin; the lid swings shut on "kills"
  BG.stage(c.t); const s = c.since('kills'), a = s < 0.1 ? -1.9 : -1.9 * (1 - ease(clamp((s - 0.1) / 0.3)));
  X.save(); X.beginPath(); X.rect(0, -100, 1280, 400); X.clip(); const sink = ease(clamp(s / 0.25)) * 260; for (const [x, y, r] of [[560, 330, -0.15], [720, 320, 0.12], [640, 250, 0.05]]) { X.save(); X.translate(x, y + sink); X.rotate(r); f5_nv1Box(0, 0); X.restore(); } X.restore();
  rr(440, 300, 400, 260, 14); fs('#5f6b76', 5); for (let k = 0; k < 5; k++) line(500 + k * 70, 330, 500 + k * 70, 530, 5, '#4c5761');
  X.save(); X.translate(430, 296); X.rotate(a); rr(0, -24, 420, 28, 10); fs('#71808c', 5); rr(170, -44, 80, 22, 8); fs('#4c5761', 4); X.restore();
  shadowAt(640, 562, 440);
  if (s > 0.2) tag(980, 260, 'WRONG CHIP', (s - 0.2) / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('end_recap:r_cuda', c => {           // the blank CUDA chart; a line starts to climb on "CUDA"
  const u = clamp(c.since('cuda') / 2.0); let ax = [360, 920, 470, 180];
  if (typeof w2_board === 'function') { w2_board(c.t); ax = [392, 836, 297, 150]; } else { BG.stage(c.t); rr(300, 110, 680, 420, 10); fs('#fbf7ee', 4); txt(640, 150, 'CUDA REVENUE', 34, INK); line(360, 470, 940, 470, 5); line(360, 470, 360, 180, 5); }
  X.beginPath(); for (let k = 0; k <= 60 * u; k++) { const a = k / 60, x = lerp(ax[0], ax[1], a), y = ax[2] - (ax[2] - ax[3]) * (a < 0.7 ? a * 0.1 : 0.07 + Math.pow((a - 0.7) / 0.3, 2) * 0.9); k ? X.lineTo(x, y) : X.moveTo(x, y); } X.lineWidth = 7; X.lineJoin = 'round'; X.strokeStyle = GREEN; X.stroke();
  tag(560, 250, '6 LEAN YEARS', c.since('six') / 0.35, 22);
}, { push: c => typeof w2_board === 'function' ? [1.75, 1.82] : [1.0, 1.05], focus: [640, 360], cam: c => typeof w2_board === 'function' ? { x: 25, y: 145 } : {} });
def('end_recap:r_cards', c => {          // the two gaming cards, then the signed DGX-1 rolls in beside them on "AI"
  BG.stage(c.t); deskTable(120, 1160, 470, '#2b2f3a');
  if (typeof ai3_bigCard === 'function') { ai3_bigCard(330, 330, 0.55, c.t * 6); ai3_bigCard(330, 455, 0.55, c.t * 6 + 1); } else { card(260, 400, 1.6, -0.05); card(520, 400, 1.6, 0.04); }
  const u = ease(clamp(c.since('ai') / 0.6)), x = lerp(1450, 880, u);
  if (typeof ai3_dgx === 'function') ai3_dgx(x, 470, 1.15, 1, c.t);
  else { X.save(); X.translate(x, 470); rr(-130, -220, 260, 220, 10); fs('#c9a227', 5); for (let k = 0; k < 5; k++) { X.fillStyle = '#2c2f36'; X.fillRect(-100, -195 + k * 36, 200, 16); }
    txt(0, -250, 'DGX-1', 34, '#fff'); X.beginPath(); for (let k = 0; k < 26; k++) X.lineTo(-80 + k * 6, -24 + Math.sin(k * 1.3) * 8); X.lineWidth = 3; X.strokeStyle = '#fff'; X.stroke(); X.restore(); }
  tag(330, 180, '2 GAMING CARDS', (c.tc - 0.2) / 0.35, 24);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('end_recap:r_ages', c => {           // Jensen at each age in a row; a light finds each one in turn
  op_stage(c.t, { lights: 0.4, logo: 0 }); const xs = [240, 500, 780, 1060], ks = ['jkid', 'jteen', 'j93', 'jnow'], ag = ['9', '15', '30', 'TODAY'];
  xs.forEach((x, i) => { const on = clamp((c.tc - i * 0.35) / 0.25); glow(x, 400, 200, 'rgba(255,240,200,A)', 0.25 * on); f5_spot(x, 560, on, 120); shadowAt(x, 562, 110);
    P(ks[i], { x, y: 560, f: 0, t: c.t + i, look: i < 3 ? 0.4 : -0.3, mouth: 'smile', pose: on > 0.9 && c.tc - i * 0.35 < 0.9 ? 'nod' : 'stand' });
    tag(x, 160, ag[i], (c.tc - i * 0.35) / 0.35, 26); });
}, { push: [1.0, 1.03], focus: [640, 380] });
def('end_recap:r_now', c => {            // close on today's Jensen standing in the light; a small smile on "standing"
  op_stage(c.t, { lights: 0.6, logo: 0.3 }); f5_spot(640, 560, 0.6 + 0.4 * ease(clamp(c.tc / 0.6)), 170); shadowAt(640, 562, 130);
  P('jnow', { x: 640, y: 560, s: 1.25, f: 0, t: c.t, look: 0, mouth: c.since('standing') > 0 ? 'smile' : 'flat' });
}, { push: [1.0, 1.06], focus: [640, 330] });

// ================= end_booth =================
def('end_booth:booth_today', c => {      // the booth today with its plaque; a waitress passes with a coffee pot; 2023
  f5_booth(c.t, 1); const x = lerp(1380, -100, c.tc / 3.2);
  shadowAt(x, 682, 120); P('waitress', { x, y: 680, s: 1.05, f: -1, walk: true, t: c.t, look: -1, R: [x - 50, 520], holdR: (hx, hy) => { rr(hx - 18, hy, 36, 44, 8); fs('#3a3f4a', 2.5); rr(hx - 12, hy + 6, 24, 20, 4); fs('#5a3a22', 0); } });
  tag(250, 160, '2023', c.since('2023') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [615, 330] });
def('end_booth:plaque', c => {           // close on the plaque above the booth; a glint runs across it
  op_booth(c.t); f5_plaque(F5_PQ[0], F5_PQ[1], 1, clamp((c.tc - 0.3) / 0.8));
}, { push: [2.2, 2.3], focus: [615, 250] });
def('end_booth:plaque_words', c => {     // extreme close: the plaque's words appear one at a time with the narration
  X.fillStyle = '#e2a453'; X.fillRect(-300, -300, 1880, 1320);
  rr(90, 130, 1100, 420, 20); fs('#c9a227', 8); rr(130, 170, 1020, 340, 12); fs('#e2c35a', 4);
  for (const [a, b] of [[160, 200], [1120, 200], [160, 480], [1120, 480]]) { circ(a, b, 14); fs('#8a7020', 3); line(a - 8, b, a + 8, b, 3, '#5a4a10'); }
  const W = [['THE', 'the'], ['BOOTH', 'booth'], ['THAT', 'that'], ['LAUNCHED', 'launched'], ['A', 'a'], ['TRILLION-DOLLAR', 'trillion'], ['COMPANY', 'company']];
  const row1 = W.slice(0, 4), row2 = W.slice(4); let from = c.start - 0.2;
  const shown = W.map(([, k]) => { const tt = c.w(k, from); if (tt < 1e8) from = tt + 0.05; return c.t >= tt; });
  X.font = '64px Anton'; const draw = (row, off, y) => { const full = row.map(r => r[0]).join(' '), wd = X.measureText(full).width; let x = 640 - wd / 2;
    row.forEach(([wrd], i) => { const ww = X.measureText(wrd + ' ').width; if (shown[off + i]) txt(x, y, wrd, 64, '#4a3a10', 'left'); x += ww; }); };
  draw(row1, 0, 290); draw(row2, 4, 390);
}, { push: [1.0, 1.05], focus: [640, 340] });
def('end_booth:plaque_off', c => {       // a staff member on a step stool unscrews the plaque; it comes off in their hands on "took", leaving a bare patch
  op_booth(c.t); const s = c.since('took'), off = ease(clamp(s / 0.7)), fx = 800, fy = 512;
  f5_patch(F5_PQ[0], F5_PQ[1]);
  const px = lerp(F5_PQ[0], 690, off), py = lerp(F5_PQ[1], 300, off);
  if (s > 0) { X.save(); X.translate(px, py); X.rotate(-0.08 * off); f5_plaque(0, 0); X.restore(); } else f5_plaque(F5_PQ[0], F5_PQ[1]);
  shadowAt(fx, 642, 170); X.save(); X.translate(fx, 640); rr(-70, -128, 140, 18, 4); fs('#c0392b', 3); line(-56, -110, -66, 0, 7, '#8a8f97'); line(56, -110, 66, 0, 7, '#8a8f97'); line(-60, -56, 60, -56, 6, '#8a8f97'); X.restore();
  const tw2 = Math.sin(twos(c.t) * 10) * 6;
  const R = s > 0 ? [px + 100 * Math.cos(0.08 * off), py] : [F5_PQ[0] + 96 + tw2 * 0.3, F5_PQ[1] - 22 + tw2];
  const L = s > 0 ? [px + 60, py + 34] : [F5_PQ[0] + 92, F5_PQ[1] + 30];
  P('staff', { x: fx, y: fy, s: 1.25, f: -1, t: c.t, look: -1, mouth: 'flat', L, R, holdR: s > 0 ? null : (hx, hy) => { X.save(); X.translate(hx, hy); X.rotate(-2.6); rr(-6, -6, 46, 12, 4); fs('#e67e22', 2.5); rr(40, -3, 40, 6, 2); fs('#c0c6cc', 2); X.restore(); } });
}, { push: [1.0, 1.04], focus: [700, 380] });
def('end_booth:plaque_note', c => {      // close on the bare patch; a note slaps on: BACK SOON
  op_booth(c.t); f5_patch(F5_PQ[0], F5_PQ[1]); const s = c.since('promised') + 0.4;
  if (s > 0) { const k = 1 + 0.6 * (1 - easeOutBack(clamp(s / 0.25))); f5_note(F5_PQ[0] + 6, F5_PQ[1] + 2, 0.55 * k); }
}, { push: [2.5, 2.6], focus: [615, 240] });
def('end_booth:booth_ghost', c => {      // the three from 1993, faint, at the booth with their coffee
  op_booth(c.t); f5_wall(3); f5_trio(c.t, 0.25 + 0.3 * ease(clamp(c.tc / 1.2)));
  tag(250, 160, '1993', (c.tc - 0.4) / 0.35, 30);
}, { push: [1.0, 1.05], focus: [615, 340] });
def('end_booth:booth_cups', c => {       // close on the three cups and the bills; $40,000 on "forty"
  f5_booth(c.t, 3); cash(560, 360, 2); cash(680, 362, 3);
  tag(800, 300, '$40,000', c.since('forty') / 0.35, 30);
}, { push: [1.5, 1.6], focus: [615, 350] });
def('end_booth:envy_eyes', c => {        // diners at the next table glance across at the booth; their eyes go green on "envy"
  X.fillStyle = '#e2a453'; X.fillRect(-300, -300, 1880, 1320);
  X.save(); X.translate(360, 40); X.scale(0.9, 0.9); f5_booth(c.t, 3); X.restore();
  const g = clamp(c.since('envy') / 0.4), lk = ease(clamp((c.tc - 0.3) / 0.4));
  const d = [['staff', 210, 0.9], ['suit2', 480, 0.9]];
  seated(d.map(([k, x]) => [k, { x, y: 700, s: 1.4, f: 0, t: c.t, look: lk, eyes: lk > 0.5 ? 'wide' : 'dot', mouth: 'flat', L: [x - 40, 560], R: [x + 40, 560], elbow: 0.4 }]), () => { deskTable(40, 700, 560, '#cfd8d4'); mug(330, 560, 1.2, c.t); mug(620, 560, 1.2, c.t + 1); });
  if (g > 0) for (const [k, x] of d) f5_greenEyes(k, x, 700, 1.4, lk, 0, g);
}, { push: [1.0, 1.03], focus: [640, 400] });
def('end_booth:pullback', c => {         // pull back from the window: the diner, the street, the city lights
  nightSky('#0d1424', '#26324a', 30);
  for (let i = 0; i < 16; i++) { const bx = i * 86 - 20, bh = 120 + rnd(i * 5) * 200; rr(bx, 430 - bh, 80, bh + 10, 2); fs('#1d2840', 2); for (let k = 0; k < 8; k++) if (rnd(i * 13 + k) > 0.45) { X.fillStyle = Math.sin(c.t * 2 + i + k) > -0.6 ? '#ffd98a' : '#3a4560'; X.fillRect(bx + 12 + (k % 3) * 22, 430 - bh + 16 + Math.floor(k / 3) * 30, 10, 12); } }
  X.fillStyle = '#1a1e28'; X.fillRect(-300, 560, 1880, 400); line(-300, 560, 1580, 560, 3, '#2a2f3d');
  rr(380, 330, 520, 230, 8); fs('#c9b48a', 4); rr(360, 310, 560, 30, 6); fs('#8a3b2a', 4);
  for (let i = 0; i < 3; i++) { rr(410 + i * 160, 380, 140, 110, 4); fs('#ffd98a', 3); glow(480 + i * 160, 435, 120, 'rgba(255,200,110,A)', 0.25); }
  for (const x of [600, 640, 680]) { rr(x - 6, 450, 12, 14, 2); fs('#f4f1ea', 1.5); }
  line(1000, 560, 1000, 340, 10, '#555'); rr(925, 255, 150, 86, 16); fs('#f2c230', 5); glow(1000, 298, 170, 'rgba(255,210,60,A)', 0.35); txt(1000, 298, "DENNY'S", 32, '#c0392b');
  const cx = lerp(-300, 1600, (c.tc / 2.6) % 1); ell(cx, 610, 110, 18); X.fillStyle = 'rgba(255,240,180,.2)'; X.fill(); rr(cx - 80, 584, 160, 40, 12); fs('#3a4a6a', 3); for (const k of [-50, 50]) { circ(cx + k, 626, 13); fs('#111', 3); }
}, { push: [1.8, 1.0], focus: [640, 440] });

// ================= end_question =================
def('end_question:booth_push', c => {    // a slow push on the empty booth, three cups
  f5_booth(c.t, 3);
}, { push: [1.0, 1.12], focus: [615, 340] });
def('end_question:jacket_hook', c => {   // a leather jacket on the coat hook by the booth, swaying a little
  X.fillStyle = '#e2a453'; X.fillRect(-300, -300, 1880, 1320); X.fillStyle = '#b7782f'; X.fillRect(-300, 470, 1880, 600); line(-300, 470, 1580, 470, 4);
  for (let i = 0; i < 14; i++) line(i * 100, 470, i * 100, 1000, 3, 'rgba(0,0,0,.15)');
  glow(640, 140, 420, 'rgba(255,214,140,A)', 0.25);
  rr(560, 100, 160, 40, 6); fs('#8a6a2a', 3); circ(640, 120, 14); fs('#c9a227', 3);
  const sw = Math.sin(c.t * 1.6) * 0.025; X.save(); X.translate(640, 132); X.rotate(sw);
  line(0, 0, 0, 40, 8, '#c9a227');
  poly([[-30, 40], [30, 40], [150, 90], [170, 420], [-170, 420], [-150, 90]]); fs('#17181c', 4);
  poly([[-150, 90], [-200, 380], [-160, 400], [-120, 140]]); fs('#202126', 3); poly([[150, 90], [200, 380], [160, 400], [120, 140]]); fs('#202126', 3);
  poly([[-30, 40], [0, 120], [30, 40], [60, 60], [10, 170], [-10, 170], [-60, 60]]); fs('#26272c', 3);
  line(0, 170, 0, 410, 3, '#7a7d86'); rr(-170, 400, 340, 26, 6); fs('#202126', 3);
  X.globalAlpha = 0.18; X.fillStyle = '#fff'; rr(-130 + Math.sin(c.t) * 20, 110, 24, 260, 12); X.fill(); X.restore();
}, { push: [1.0, 1.06], focus: [640, 300] });
def('end_question:booth_end', c => {     // the booth; the counter holds at $40,000; slow push, steam rising
  op_booth(c.t); f5_wall(3);
}, { push: [1.0, 1.06], focus: [615, 340] });

// a1_brake.js (prefix bk_): shots a1_brake, a1_chatgpt, a1_ftx, a1_google, a2_card, a2_launch, a2_seriesC, a2_amazon.
// Places: BG.office (night for a1_brake / a1_chatgpt, day for a1_google / a2_launch / a2_seriesC), BG.crypto (a1_ftx, {serious}), BG.servers (a2_card, a2_amazon).
// Recurring props from the kit: brakeLever, releaseButton, chatWin, cheque, pieChart, paperFront, magazine, deskCal.
// Head of a standing figure: centre at y - 240*s (radius 58*s); seated (rise 0): centre at y - 198*s.

// ---------- shared helpers (this file) ----------
const BK_DARIO_SLEEVE = '#4a6a8a';
// the one Anthropic pie chart (Act I-II): FTX orange slice first (cracked after the collapse), then Google blue, then Amazon yellow
function bk_pie(x, y, r, o = {}) {
  const sl = [{ f: 0.14, col: FTX_OR, label: 'FTX', crack: o.crack ? 1 : 0 }];
  if (o.blue != null) sl.push({ f: 0.1 * clamp(o.blue), col: '#4f7cac', label: o.blue > 0.6 ? '~10%' : '' });
  if (o.yellow != null) sl.push({ f: 0.13 * clamp(o.yellow), col: '#f2c230', label: '' });
  pieChart(x, y, r, sl, o);
}
// the pie on its board (an easel card), in front of a backdrop drawn by back()
function bk_pieBoard(x, y, r) { rr(x - r - 40, y - r - 40, 2 * r + 80, 2 * r + 80, 14); fs('#f4efe2', 4); line(x - r * 0.6, y + r + 40, x - r * 0.9, y + r + 160, 10, '#6b5a3a'); line(x + r * 0.6, y + r + 40, x + r * 0.9, y + r + 160, 10, '#6b5a3a'); }
// top-down surfaces for inserts: the office table (wood) and a crate lid in the server hall (metal)
function bk_wood(t) { X.fillStyle = '#c38c58'; X.fillRect(-200, -200, 1680, 1120); for (let i = 0; i < 14; i++) line(-200, 20 + i * 58 + Math.sin(i) * 6, 1480, 30 + i * 58 + Math.cos(i * 1.7) * 8, 2, 'rgba(110,70,35,.25)'); vignette(0.35); }
function bk_metal(t) { X.fillStyle = '#5d6672'; X.fillRect(-200, -200, 1680, 1120); for (let i = 0; i < 8; i++) line(-200, 40 + i * 95, 1480, 40 + i * 95, 3, 'rgba(255,255,255,.06)'); for (const [x, y] of [[60, 60], [1220, 60], [60, 660], [1220, 660]]) { circ(x, y, 9); fs('#8a939e', 2); } glow(640, 360, 700, 'rgba(95,208,255,A)', 0.12); vignette(0.45); }
// office medium: the open_office plate pushed in and softened behind a table (day) — one look for every office medium
function bk_offMed(t, night = 0) {
  plBg('open_office', 1.55, 640, 260, 3, 0, 640, 250, night ? 'brightness(0.45) saturate(0.7)' : '');
  if (night) { X.save(); X.globalAlpha = 0.5; X.fillStyle = '#0b1430'; X.fillRect(-200, -200, 1680, 560); X.restore(); }
}
function bk_table(y = 480, col = '#d9a066') { rr(-60, y, 1400, 26, 4); fs(col, 3); X.fillStyle = '#3b3f47'; X.fillRect(-60, y + 26, 1400, 400); line(-60, y + 26, 1340, y + 26, 3); }
// the building across the street (OpenAI's offices), seen at dusk. lit 0..1 lights floors bottom->top; crowd 0..1; z scale; ox,oy offset
function bk_rival(t, lit = 0, crowdK = 0, o = {}) {
  const g = X.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#1b2350'); g.addColorStop(1, '#c9785a'); X.fillStyle = g; X.fillRect(-200, -200, 1680, 1120);
  for (let i = 0; i < 8; i++) { const bx = -100 + i * 200, bh = 200 + rnd(i * 3) * 160; rr(bx, 560 - bh, 150, bh + 200, 2); fs('#2a2f4a', 2); }
  const bx = 400, bw = 480, top = 90, base = 560, floors = 9, fh = (base - top - 40) / floors;
  rr(bx, top, bw, base - top + 10, 4); fs('#39415e', 4); rr(bx + 140, top - 40, 200, 40, 4); fs('#2b3150', 3); txt(640, top - 20, 'OPENAI', 26, '#c9cfe0');
  for (let f = 0; f < floors; f++) { const on = clamp(lit * (floors + 1) - f), y = base - 40 - (f + 1) * fh + 8;
    for (let c = 0; c < 6; c++) { rr(bx + 20 + c * 77, y, 62, fh - 16, 3); X.fillStyle = on > 0.5 ? '#ffd98a' : '#4a5372'; X.fill(); }
    if (on > 0.5) glow(640, y + fh / 2, 300, 'rgba(255,210,120,A)', 0.12); }
  rr(bx + 190, base - 40, 100, 50, 3); fs(lit > 0.1 ? '#ffe7a8' : '#4a5372', 3);
  X.fillStyle = '#2b2a35'; X.fillRect(-200, 560, 1680, 400); line(-200, 560, 1480, 560, 3); X.fillStyle = '#3d3c48'; X.fillRect(-200, 600, 1680, 400);
  if (crowdK > 0) { const n = Math.round(4 + 18 * clamp(crowdK)); crowd(640, n, t, '#1c1d28', 3, 640 - 40 * n / 2 - 60, 640 + 40 * n / 2 + 60); }
}
// a window frame over the outside view (mullions + sill), so it reads "through Anthropic's window"
function bk_winFrame() { X.fillStyle = '#20242c'; X.fillRect(-200, -200, 260, 1120); X.fillRect(1220, -200, 260, 1120); X.fillRect(-200, -200, 1680, 230); X.fillRect(-200, 650, 1680, 300);
  for (const x of [60, 1220]) line(x, 30, x, 650, 6, '#11131a'); line(60, 30, 1220, 30, 6, '#11131a'); rr(40, 640, 1200, 22, 4); fs('#4a4f5a', 3); }
// rows of desks at night with the team behind them: heads above partitions, monitor backs glowing. pop(i) 0..1 = how far person i has risen
function bk_team(t, o = {}) {
  const rows = [[430, 0.42, 11, 120], [505, 0.52, 9, 90], [600, 0.66, 7, 60]], looks = ['staff', 'staff2', 'staff3', 'staff4', 'staff5', 'researcher', 'prog', 'kaplan', 'daniela', 'analyst', 'worker'];
  let k = 0;
  rows.forEach(([py, s, n, pad], r) => {
    const x0 = pad + (o.pad || 0), x1 = 1280 - pad - (o.pad || 0);
    for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n + (r % 2 ? 20 : -20), id = k++, up = o.pop ? o.pop(id) : 1;
      const bright = o.bright && r === 1 && i === 4;
      if (up > 0) { const y = py + 40 * s + (1 - ease(up)) * 200 * s; P(looks[(id * 7) % looks.length], { x, y, s, rise: 0, t: t + id * 0.37, look: 0, eyes: bright ? 'wide' : 'dot', mouth: bright ? 'o' : 'flat' });
        glow(x, py - 40 * s, 70 * s, bright ? 'rgba(160,230,255,A)' : 'rgba(110,170,255,A)', bright ? 0.5 : 0.22); } }
    rr(-60, py, 1400, 22 * s + 6, 3); fs('#c9955e', 2.5); X.fillStyle = '#2a2e36'; X.fillRect(-60, py + 22 * s + 6, 1400, 200 * s); line(-60, py + 22 * s + 6, 1340, py + 22 * s + 6, 2);
    for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n + (r % 2 ? 20 : -20), bright = o.bright && r === 1 && i === 4;
      rr(x + 40 * s, py - 50 * s, 70 * s, 46 * s, 4); fs('#1d2028', 2); line(x + 75 * s, py - 6 * s, x + 75 * s, py, 6 * s, '#1d2028');
      if (bright) glow(x + 75 * s, py - 30 * s, 220 + 40 * Math.sin(t * 5), 'rgba(140,220,255,A)', 0.35 + 0.25 * clamp(o.bright)); }
  });
}

// ================= a1_brake (night, summer 2022) =================
def('a1_brake:team_night', c => {
  BG.office(c.t, { night: 1 });
  X.save(); X.globalAlpha = 0.35; X.fillStyle = '#05070f'; X.fillRect(-200, 380, 1680, 600); X.restore();
  bk_team(c.t, { bright: ease(clamp(c.tc / 2.2)) });
  tag(220, 170, 'SUMMER 2022', c.tc / 0.35, 28);
}, { push: [1.0, 1.06], focus: [600, 440] });
def('a1_brake:team_count', c => {
  BG.office(c.t, { night: 1 });
  X.save(); X.globalAlpha = 0.35; X.fillStyle = '#05070f'; X.fillRect(-200, 380, 1680, 600); X.restore();
  const st = c.w('about'), sp = 0.045;
  bk_team(c.t, { pop: i => clamp((c.t - st + 0.1 - ((i * 13) % 27) * sp) / 0.25), bright: 0.3, pad: 110 });
  if (c.since('fifty') > 0) tag(640, 300, '~50 PEOPLE', c.since('fifty') / 0.35, 40);
}, { push: [1.18, 1.22], focus: [640, 470] });
def('a1_brake:claude_screen', c => {
  X.fillStyle = '#0a0d16'; X.fillRect(-200, -200, 1680, 1120);
  rr(150, 40, 980, 560, 18); fs('#1d2028', 6); glow(640, 320, 700, 'rgba(140,220,255,A)', 0.25);
  const n = Math.round(clamp((c.since('Claude') + 0.25) / 0.45) * 6);
  chatWin(180, 70, 920, 500, 'CLAUDE'.slice(0, n) || ' ', ['Hello! I am Claude.', 'How can I help?'], clamp((c.tc - 0.2) / 0.7), {});
  if (n > 0 && n < 6) rr(640 + n * 7, 80, 4, 22, 1), fs('#fff', 0);
  otxt(640, 330, 'CLAUDE'.slice(0, n), 120, '#f2ede0', 'center', 10);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('a1_brake:button', c => {
  X.fillStyle = '#2a2e36'; X.fillRect(-200, -200, 1680, 1120); rr(-60, 300, 1400, 600, 0); fs('#c9955e', 0); vignette(0.5);
  releaseButton(640, 430, 2.2, 1, 0);
  const hy = lerp(-160, 70, ease(clamp(c.tc / 1.1))) + Math.sin(c.tc * 6) * 6;
  hand({ x: 660, y: hy, s: 1.3, rot: Math.PI, sleeve: BK_DARIO_SLEEVE });
}, { push: [1.0, 1.06], focus: [640, 380] });
def('a1_brake:brake', c => {
  BG.office(c.t, { night: 1 });
  const pull = ease(clamp(c.since('decides') / 0.55)), off = c.since('not') > 0;
  rr(140, 470, 520, 22, 4); fs('#c9955e', 3); X.fillStyle = '#2a2e36'; X.fillRect(160, 492, 480, 120); line(160, 492, 640, 492, 3);
  releaseButton(390, 452, 0.9, off ? 0 : 1, 0);
  const lx = 830, ly = 572, ls = 0.85, a = lerp(-0.45, 0.55, pull), kx = lx + ls * 206 * Math.sin(a), ky = ly - ls * 206 * Math.cos(a);
  shadowAt(lx, ly + 8, 150); brakeLever(lx, ly, ls, pull);
  shadowAt(1010, 612, 110);
  const grab = c.since('decides') > -0.35;
  P('dario', { x: 1010, y: 610, s: 1.0, f: -1, t: c.t, R: grab ? [kx, ky] : null, L: grab ? [kx + 6, ky + 14] : null, lean: 0.12 * pull, eyes: 'down', mouth: 'flat' });
}, { push: [1.0, 1.04], focus: [700, 450] });
def('a1_brake:tests', c => {
  BG.office(c.t, { night: 1 });
  X.save(); X.globalAlpha = 0.3; X.fillStyle = '#05070f'; X.fillRect(-200, -200, 1680, 1120); X.restore();
  const bx = 300, by = 110, bw = 560, bh = 330, items = ['HARMFUL ANSWERS', 'MAKES THINGS UP', 'JAILBREAKS', 'BIAS', 'DANGEROUS HELP'];
  whiteboard(bx, by, bw, bh, (x, y) => { txt(x + bw / 2, y + 34, 'SAFETY TESTS', 34, '#2b3a6b');
    items.forEach((it, i) => { const yy = y + 86 + i * 50; rr(x + 40, yy - 15, 30, 30, 4); fs('#fff', 3); txt(x + 90, yy, it, 26, '#2b3a6b', 'left', 'Hand'); }); });
  glow(580, 280, 420, 'rgba(255,240,200,A)', 0.18);
  const tick = i => clamp((c.tc - 0.15 - i * 0.26) / 0.18); let pen = [bx + 55, by + 86];
  items.forEach((_, i) => { const k = tick(i); if (k <= 0) return; const x = bx + 55, y = by + 86 + i * 50; X.save(); X.beginPath(); X.rect(x - 20, y - 30, 60 * k, 60); X.clip(); line(x - 10, y, x - 2, y + 10, 5, '#2e8b57'); line(x - 2, y + 10, x + 16, y - 14, 5, '#2e8b57'); X.restore(); pen = [x + lerp(-10, 16, k), y + lerp(0, -14, k)]; });
  shadowAt(240, 612, 100); P('researcher', { x: 240, y: 610, s: 1.0, f: 1, t: c.t, pose: 'write', R: pen, look: 1 });
  shadowAt(980, 612, 100); P('staff4', { x: 980, y: 610, s: 1.0, f: -1, t: c.t, pose: 'nod', look: -1 });
  shadowAt(1110, 612, 100); P('staff2', { x: 1110, y: 612, s: 0.95, f: -1, t: c.t + 1, look: -1, R: [1060, 470] });
  paperSheet(1050, 470, 70, 90, -0.1, 3);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a1_brake:dario_close', c => {
  BG.office(c.t, { night: 1 });
  X.save(); X.globalAlpha = 0.45; X.fillStyle = '#05070f'; X.fillRect(-200, -200, 1680, 1120); X.restore();
  X.save(); X.filter = 'blur(5px)'; releaseButton(260, 560, 1.1, c.tc < 0.4 ? 1 : 0, 0); X.restore();
  P('dario', { x: 720, y: 860, s: 2.2, f: -1, t: c.t, look: -0.7, eyes: 'down', mouth: 'flat' });
}, { push: [1.0, 1.05], focus: [660, 330] });
def('a1_brake:race_line', c => {
  X.fillStyle = '#2b2f38'; X.fillRect(-200, -200, 1680, 1120);
  for (let i = 0; i < 6; i++) line(-200, 140 + i * 110, 1480, 140 + i * 110, 2, 'rgba(255,255,255,.05)');
  rr(-100, 430, 1480, 34, 2); fs('#f2f2ea', 0); txt(640, 520, 'START', 60, 'rgba(242,242,234,.85)');
  for (let i = -6; i <= 6; i++) line(640 + i * 120, -100, 640 + i * 260, 820, 2, 'rgba(255,255,255,.05)');
  const lift = Math.sin(clamp((c.tc - 0.1) / 1.1) * Math.PI);
  [[290, 'dario', 0], [510, 'staff3', 1], [770, 'staff', 2], [990, 'daniela', 3]].forEach(([x, k, i]) => {
    const L0 = LOOK[k], up = i === 0 ? lift : 0, sway = Math.sin(twos(c.t) * 2 + i) * 3;
    ell(x, 392, 100, 14); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
    for (const d of [-36, 36]) { const mv = d > 0 ? up : 0, fy = 372 + mv * 30, fx = x + d + sway, sc = 1 + mv * 0.3, lifted = mv * 30;
      if (mv > 0.05) { ell(fx, 394 + mv * 20, 40, 9); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill(); }
      rr(fx - 24, -100, 48, fy - lifted + 100 - 14, 10); fs(L0.legCol || '#2b2f3a', 3);
      X.save(); X.translate(fx, fy - lifted); X.scale(sc, sc); rr(-30, -18, 60, 30, 14); fs('#2a2a2a', 3); rr(-32, 6, 64, 9, 4); fs('#111', 2); line(-10, -12, 10, -12, 2, '#555'); X.restore(); } });
}, { push: [1.0, 1.05], focus: [640, 400] });

// ================= a1_chatgpt (night, late 2022) =================
def('a1_chatgpt:window', c => {
  BG.office(c.t, { night: 1 });
  X.save(); X.beginPath(); X.rect(150, 92, 860, 283); X.clip(); X.translate(150, 92); X.scale(860 / 1280, 283 / 560); bk_rival(c.t, 0, 0); X.restore();
  for (const x of [235, 463, 774]) { rr(x - 6, 88, 12, 290, 2); fs('#1a1d24', 2); }
  shadowAt(860, 572, 90); P('dario', { x: 860, y: 570, s: 0.8, f: -1, t: c.t, look: -1, eyes: 'dot', mouth: 'flat' });
}, { push: [1.15, 1.2], focus: [640, 360] });
def('a1_chatgpt:rival_lights', c => {
  const lit = clamp((c.t - c.w('OpenAI')) / (c.w('ChatGPT') - c.w('OpenAI') + 0.2)), cr = clamp((c.t - c.w('launches')) / 1.6);
  bk_rival(c.t, lit, cr); bk_winFrame();
  if (c.since('ChatGPT') > 0) tag(640, 120, 'CHATGPT', c.since('ChatGPT') / 0.35, 44);
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a1_chatgpt:pistol', c => {
  bk_rival(c.t, 1, 1);
  const go = c.since('race') + 0.05;
  for (let i = 0; i < 5; i++) { const x = lerp(110, 1170, clamp((go - i * 0.12) / 0.9)); if (go - i * 0.12 <= 0 || go - i * 0.12 >= 0.9) continue;
    X.save(); X.globalAlpha = 0.5; for (let k = 1; k < 5; k++) { rr(x - 60 - k * 40, 470 + (i % 2) * 30, 60, 100, 20); X.fillStyle = 'rgba(30,32,44,.3)'; X.fill(); } X.restore();
    P(['staff', 'trader', 'staff3', 'analyst2', 'prog'][i], { x, y: 600 + (i % 2) * 20, s: 0.55, f: 1, walk: true, t: c.t, lean: 0.25, mouth: 'flat' }); }
  bk_winFrame();
  X.save(); X.translate(900, 470); X.rotate(-0.25); rr(-34, 0, 68, 400, 26); fs('#555b66', 3); rr(-46, -128, 36, 100, 6); fs('#2b2f38', 3); rr(-50, -136, 44, 16, 4); fs('#e8862a', 2.5); rr(-48, -40, 44, 70, 8); fs('#2b2f38', 3); rr(-30, -60, 70, 80, 26); fs(FIG.HEAD, 3); for (let k = 0; k < 3; k++) line(-26, -36 + k * 18, 30, -36 + k * 18, 2.5); X.restore();
  if (go > 0) for (let k = 0; k < 6; k++) { const p = clamp(go / 1.2), r = 20 + p * 80 + k * 10; X.save(); X.globalAlpha = 0.85 * (1 - p * 0.7); circ(830 + Math.sin(k * 2) * 40 * p, 300 - p * 120 - k * 20, r * (0.6 + 0.4 * rnd(k))); fs('#eeeeea', 3); X.restore(); }
}, { push: [1.0, 1.03], focus: [700, 360] });
// the night medium: Anthropic's window behind (the lit building across the street), Dario at his desk
function bk_nightDesk(t) { bk_rival(t, 1, 1); X.save(); X.globalAlpha = 0.25; X.fillStyle = '#0b1430'; X.fillRect(-200, -200, 1680, 1120); X.restore();
  X.fillStyle = '#20242c'; X.fillRect(-200, -200, 1680, 70); for (const x of [90, 1190]) { rr(x - 8, -200, 16, 700, 2); fs('#1a1d24', 2); } }
def('a1_chatgpt:time_page_in', c => {
  bk_nightDesk(c.t);
  const turn = c.tc > 0.45;
  P('dario', { x: 560, y: 650, s: 1.3, f: turn ? 0 : 1, look: turn ? 0.2 : 1, t: c.t, eyes: turn ? 'down' : 'dot', mouth: 'flat' });
  bk_table(470, '#c9955e');
  const k = ease(clamp(c.since('magazine') / 0.35)), my = lerp(-260, 500, k);
  if (k > 0) { X.save(); X.translate(830, my); X.scale(1, k < 1 ? 1 : 0.32); magazine(0, 0, 0.75, 'TIME', '', 0.05 - (1 - k) * 0.6, 'AI RACE'); X.restore(); }
  P('dario', { x: 560, y: 650, s: 1.3, f: turn ? 0 : 1, t: c.t, only: 'arms', L: [500, 478], R: [620, 478] });
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a1_chatgpt:time_page', c => {
  bk_wood(c.t);
  const k = ease(clamp(c.tc / 0.35)), s = lerp(1.6, 1.12, k);
  shadowAt(430 + 20, 360 + 200, 300 * k, 0.25); magazine(430, 340, s * k + 0.001, 'TIME', '', -0.05, '');
  tag(430, 90, 'TIME · NEWS MAGAZINE', (c.tc - 0.3) / 0.35, 32);
  rr(720, 170, 460, 300, 6); fs('#fbf7ee', 3); for (let i = 0; i < 3; i++) line(750, 400 + i * 22, 1150 - i * 60, 400 + i * 22, 3, '#c6ccd6');
  quoteType(950, 270, 'LIKELY COST … BILLIONS', clamp(c.since('likely') / 1.4), 44, '#7a1f1f', 400);
}, { push: [1.0, 1.04], focus: [640, 330] });
def('a1_chatgpt:quote_card', c => {
  bk_nightDesk(c.t);
  const q = twos(c.t), rub = Math.sin(q * 9) * 10;
  P('dario', { x: 640, y: 640, s: 1.4, f: 0, t: c.t, look: -0.3, eyes: 'down', mouth: 'flat', R: [640 + 62 * 1.4, 640 - 240 * 1.4 + 30 * 1.4 + rub] });
}, { push: [1.0, 1.03], focus: [640, 250] });

// ================= a1_ftx {serious} (November 2022) =================
// an empty desk chair on the crypto floor; roll = how far it has rolled (it stops at roll 1)
function bk_chair(x, y, s = 1, spin = 0) { X.save(); X.translate(x, y); X.scale(s, s); line(0, -10, 0, -70, 8, '#20222c'); for (const k of [-1, 1]) { line(0, -10, k * 50, 0, 6, '#20222c'); circ(k * 50, 4, 9); fs('#111', 2); }
  rr(-50, -100, 100, 30, 10); fs('#2a2838', 3); rr(-44, -210 + Math.sin(spin) * 2, 88, 114, 18); fs('#2a2838', 3); X.restore(); }
def('a1_ftx:screens_red', c => {
  const red = clamp((c.t - c.w('November') + 0.2) / 2.2);
  BG.crypto(c.t, { red });
  for (const x of [180, 640, 1100]) bk_chair(x + 60, 600, 0.75);
  tag(200, 300, 'NOVEMBER 2022', c.since('November') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 300], cam: () => ({ y: 60 }) });
def('a1_ftx:dark_floor', c => {
  BG.crypto(c.t, { red: 1, dark: clamp(c.tc / 0.35) });
  const k = ease(clamp(c.tc / 0.7)); bk_chair(lerp(420, 560, k), 600, 0.75, k * 4);
  bk_chair(1160, 600, 0.75);
}, { push: [1.35, 1.38], focus: [640, 440] });
def('a1_ftx:tape', c => {
  wallRoom('#0d0e14', '#121217', 600); rr(-200, 270, 1680, 14, 0); fs('#2a2440', 0);
  officeDoor(640, 600, 1.15, 1);
  for (const [a, b] of [[[480, 300], [800, 540]], [[800, 300], [480, 540]]]) { line(a[0], a[1], b[0], b[1], 30, '#c9b96a'); line(a[0], a[1], b[0], b[1], 2, 'rgba(0,0,0,.25)'); }
  const k = ease(clamp((c.since('bankruptcy') - 0.05) / 0.25));
  if (k > 0) { X.save(); X.translate(640, lerp(300, 380, k)); X.scale(lerp(1.3, 1, k), lerp(1.3, 1, k)); X.rotate(-0.04); rr(-170, -60, 340, 120, 6); fs('#f7f4ea', 3); txt(0, 4, 'BANKRUPT', 64, '#7a1f1f');
    if (c.since('bankruptcy') > 0.45) for (const x of [-140, 140]) { rr(x - 12, -52, 24, 6, 1); fs('#999', 1.5); } X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a1_ftx:pie_crack', c => {
  wallRoom('#0d0e14', '#121217', 640); glow(640, 330, 500, 'rgba(255,255,255,A)', 0.05);
  bk_pieBoard(640, 320, 220);
  const cr = c.since('backer') > 0;
  bk_pie(640, 320, 220, { crack: cr, pop: 0, k: cr ? 0.25 * ease(clamp(c.since('backer') / 0.6)) : 0 });
}, { push: [1.0, 1.06], focus: [640, 300] });

// ================= a1_google (February 2023, day) =================
def('a1_google:envelope', c => {
  bk_offMed(c.t);
  P('daniela', { x: 430, y: 640, s: 1.25, f: 1, look: 0.6, t: c.t, mouth: 'smile' });
  P('dario', { x: 850, y: 640, s: 1.25, f: -1, look: -0.6, t: c.t + 1, mouth: c.tc > 1.2 ? 'smile' : 'flat' });
  bk_table(480);
  const k = ease(clamp((c.tc - 0.2) / 0.9)), ex = lerp(1450, 640, k);
  shadowAt(ex, 560, 260, 0.25); X.save(); X.translate(ex, 540); X.rotate(-0.04 + (1 - k) * 0.1); rr(-140, -50, 280, 100, 6); fs('#f2ead8', 3); poly([[-140, -50], [0, 10], [140, -50]]); fs(null, 2.5); X.restore();
  P('daniela', { x: 430, y: 640, s: 1.25, f: 1, t: c.t, only: 'arms', R: [520, 500] });
  P('dario', { x: 850, y: 640, s: 1.25, f: -1, t: c.t + 1, only: 'arms', L: [760, 500] });
  tag(640, 130, 'FEBRUARY 2023', c.since('February') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a1_google:cheque_g', c => {
  bk_wood(c.t);
  shadowAt(650, 560, 640, 0.18); X.save(); X.translate(640, 440); rr(-330, -120, 660, 240, 8); fs('#e8dcc2', 3); X.restore();
  const k = ease(clamp(c.tc / 0.6));
  cheque(640, lerp(440, 250, k), 1.45, '$300,000,000', '', lerp(0.04, -0.03, k));
  X.save(); X.beginPath(); X.rect(-200, 410, 1680, 400); X.clip(); X.translate(640, 440); rr(-330, -120, 660, 240, 8); fs('#f2ead8', 3); poly([[-330, -30], [0, 60], [330, -30]]); fs(null, 2.5); X.restore();
  tag(1040, 170, 'GOOGLE', (c.tc - 0.35) / 0.35, 40);
}, { push: [1.0, 1.04], focus: [640, 340] });
// the pie backdrop in the office (day): the plate pushed and softened
function bk_pieOffice(t) { plBg('open_office', 1.3, 640, 300, 6, 0.15, 640, 330); }
def('a1_google:pie_blue', c => {
  bk_pieOffice(c.t); bk_pieBoard(640, 320, 220);
  bk_pie(640, 320, 220, { crack: 1, blue: clamp((c.since('tenth') + 0.1) / 0.5) });
}, { push: [1.0, 1.05], focus: [640, 300] });
def('a1_google:newspaper', c => {
  bk_wood(c.t);
  const k = ease(clamp(c.tc / 0.5));
  X.save(); X.translate(lerp(-300, 560, k), 340); X.rotate(lerp(-0.3, -0.04, k)); shadowAt(10, 260, 380, 0.2);
  paperFront(0, 0, 1.0, 'THE NEW YORK TIMES', '');
  const f = clamp(c.since('five') / 0.4); if (f > 0) { X.save(); X.beginPath(); X.rect(-190, -180, 380 * f, 90); X.clip(); txt(0, -136, '~$5 BILLION', 64, '#111'); X.restore(); }
  X.restore();
  tag(960, 180, 'THE NEW YORK TIMES · REPORTED', (c.since('New') - 0.1) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a1_google:tag_number', c => {
  bk_wood(c.t);
  X.save(); X.translate(560, 340); X.rotate(-0.04); shadowAt(10, 26, 420, 0.2); X.save(); X.beginPath(); X.rect(-260, -300, 520, 320); X.clip(); paperFront(0, 0, 1.0, 'THE NEW YORK TIMES', ''); X.restore(); rr(-200, 10, 400, 10, 2); fs('#d8d1bd', 2); txt(0, -136, '~$5 BILLION', 64, '#111');
  const u = clamp((c.since('only') + 0.1) / 1.4), a0 = Math.PI * 0.5, a1 = a0 + u * Math.PI * 4;
  if (u > 0) { X.beginPath(); for (let k = 0; k <= 60; k++) { const a = lerp(a0, a1, k / 60), r = 1 + 0.04 * Math.sin(a * 1.5); k ? X.lineTo(Math.cos(a) * 200 * r, -136 + Math.sin(a) * 58 * r) : X.moveTo(Math.cos(a) * 200 * r, -136 + Math.sin(a) * 58 * r); }
    X.lineWidth = 5; X.strokeStyle = 'rgba(60,60,70,.85)'; X.stroke(); }
  const pa = u > 0 ? a1 : a0, px = Math.cos(pa) * 200, py = -136 + Math.sin(pa) * 58;
  X.save(); X.translate(px, py); X.rotate(2.5); rr(-7, -150, 14, 150, 3); fs('#f2c230', 2.5); poly([[-7, 0], [7, 0], [0, 18]]); fs('#e8c9a0', 2); X.restore();
  X.restore();
}, { push: [1.45, 1.52], focus: [560, 180] });

// ================= a2_card =================
def('a2_card:servers_card', c => { BG.servers(c.t); glow(640, 340, 300, 'rgba(95,208,255,A)', 0.08 + 0.05 * Math.sin(c.t * 4)); }, { push: [1.0, 1.1], focus: [640, 350] });

// ================= a2_launch (March 2023, day) =================
// the big launch screen in the office; open 0..1 flips CLOSED TEST -> OPEN
function bk_launchScreen(x, y, w, h, open, t, o = {}) {
  rr(x - 14, y - 14, w + 28, h + 28, 12); fs('#22252c', 4); X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
  X.fillStyle = open > 0.5 ? '#123524' : '#2a1a1a'; X.fillRect(x, y, w, h);
  txt(x + w / 2, y + h * (o.wins ? 0.13 : 0.16), 'CLAUDE', h * 0.12, '#e8e2d3');
  const sc = Math.abs(Math.cos(clamp(open) * Math.PI)), word = open < 0.5 ? 'CLOSED TEST' : 'OPEN';
  X.save(); X.translate(x + w / 2, y + h * (o.wins ? 0.4 : 0.55)); X.scale(1, Math.max(0.02, sc)); txt(0, 0, word, h * (open < 0.5 ? 0.2 : (o.wins ? 0.24 : 0.32)), open < 0.5 ? '#ff8a7a' : '#7bed9f'); X.restore();
  if (open >= 1) glow(x + w / 2, y + h * 0.55, w * 0.6, 'rgba(120,240,160,A)', 0.2);
  if (o.wins) { chatWin(x + 40, y + h * 0.64, w * 0.5, 140, 'CLAUDE', ['Hi!'], clamp(o.wins), { dark: 1 }); chatWin(x + w * 0.62, y + h * 0.68, w * 0.32, 120, 'CLAUDE', ['Hello.'], clamp(o.wins * 2), { dark: 1 }); }
  X.restore(); }
def('a2_launch:launch_screen', c => {
  bk_offMed(c.t);
  const open = clamp((c.since('releases') - 0.15) / 0.35);
  bk_launchScreen(520, 70, 560, 330, open, c.t);
  if (open >= 1) for (const [x, k] of [[580, 'staff'], [790, 'staff3'], [1000, 'staff5']]) P(k, { x, y: 700, s: 0.95, f: 0, pose: 'cheer', t: c.t + x });
  rr(180, 420, 140, 200, 10); fs('#5d636b', 4); line(250, 620, 250, 640, 10, '#3a3f4a'); const sw = lerp(-0.35, 0.35, ease(clamp(c.since('releases') / 0.3)));
  X.save(); X.translate(250, 500); X.rotate(sw); rr(-11, -90, 22, 90, 6); fs('#9aa3ad', 3); circ(0, -94, 20); fs('#3ecf6e', 3); X.restore();
  const kx = 250 + Math.sin(sw) * 94, ky = 500 - Math.cos(sw) * 94;
  shadowAt(330, 652, 130); P('daniela', { x: 330, y: 650, s: 1.3, f: -1, lean: 0.15, t: c.t, R: [kx, ky], look: open > 0.5 ? 1 : -1, mouth: open > 0.5 ? 'smile' : 'flat' });
  tag(1110, 330, 'MARCH 2023', (c.tc - 0.8) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_launch:launch_tag', c => {
  bk_offMed(c.t); X.save(); X.globalAlpha = 0.3; X.fillStyle = '#000'; X.fillRect(-200, -200, 1680, 1120); X.restore();
  bk_launchScreen(100, 60, 1080, 520, 1, c.t, { wins: clamp(c.tc / 1.2) });
  tag(300, 140, 'MARCH 2023', c.since('March') / 0.35, 40);
}, { push: [1.0, 1.04], focus: [640, 320] });

// ================= a2_seriesC (May 2023) =================
// the Spark cheque: cheque() with an empty amount, then the amount drawn here so its zeros can fill in one by one (fill 0..7)
function bk_sparkCheque(x, y, s, rot, fill) { cheque(x, y, s, '', 'SPARK CAPITAL', rot); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const str = '$450,000,000'; X.font = '36px Anton'; let cx = -X.measureText(str).width / 2, z = 0;
  for (const ch of str) { const w = X.measureText(ch).width; let solid = true; if (ch === '0') { solid = z < fill; z++; }
    X.textAlign = 'left'; X.textBaseline = 'middle';
    if (solid) { X.fillStyle = INK; X.fillText(ch, cx, -3); } else { X.fillStyle = '#d3d6dc'; X.fillText(ch, cx, -3); }
    cx += w; } X.restore(); }
def('a2_seriesC:spark_cheque', c => {
  bk_wood(c.t);
  const k = ease(clamp(c.tc / 0.45)), s = lerp(2.0, 1.45, k);
  shadowAt(640, 450, 520 * k, 0.2); bk_sparkCheque(640, 330, s, lerp(0.2, -0.03, k), 0);
  tag(640, 120, 'MAY 2023', (c.tc - 0.2) / 0.35, 32);
  tag(640, 560, 'SPARK CAPITAL', c.since('Spark') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a2_seriesC:spark_cu', c => {
  bk_wood(c.t);
  const n = Math.floor(clamp((c.t - c.w('four') + 0.05) / (c.w('dollars') - c.w('four') + 0.1)) * 7.99);
  bk_sparkCheque(640, 330, 1.45, -0.03, n);
}, { push: [1.85, 1.95], focus: [640, 326] });
def('a2_seriesC:dario_shrug', c => {
  bk_offMed(c.t);
  const sh = ease(clamp((c.since('say') + 0.1) / 0.35)), q = twos(c.t), s = 1.3, x = 640, y = 640, shy = y - 172 * s;
  P('dario', { x, y, s, f: 0, t: c.t, look: 0, eyes: 'dot', mouth: sh > 0.5 ? 'flat' : 'smile', drop: 0,
    L: [x - lerp(30, 78, sh) * s, shy + lerp(70, 0, sh) * s], R: [x + lerp(30, 78, sh) * s, shy + lerp(70, 0, sh) * s] });
  bk_table(530);
  if (sh > 0.6) for (const k of [-1, 1]) { X.save(); X.translate(x + k * 110 * s, shy - 60 * s); txt(0, -20 - Math.sin(q * 6) * 4, '?', 40, '#3a3f4a'); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 340] });

// ================= a2_amazon (September 2023, the server hall) =================
// the far end of the hall (plate units): the loading door, around x 640, y 286-400
function bk_truckBack(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-120, -200, 240, 190, 6); fs('#e8e4da', 4); line(0, -196, 0, -14, 3);
  for (const k of [-1, 1]) { rr(k * 60 - 4, -110, 8, 30, 2); fs('#8a8f97', 2); } txt(0, -170, 'DELIVERY', 26, '#555');
  rr(-130, -14, 260, 20, 4); fs('#3a3f4a', 3); const blink = Math.floor(t * 3) % 2; for (const k of [-1, 1]) { rr(k * 100 - 14, -40, 28, 18, 4); fs(blink ? '#ffffff' : '#c0392b', 2.5); } for (const k of [-90, 90]) { circ(k, 14, 22); fs('#1a1a1e', 3); } X.restore(); }
def('a2_amazon:truck', c => {
  BG.servers(c.t);
  const op = ease(clamp(c.tc / 0.8)), back = ease(clamp((c.tc - 0.5) / 2.4));
  X.save(); X.beginPath(); X.rect(568, 286, 144, 116); X.clip(); X.fillStyle = '#c9b48a'; X.fillRect(560, 280, 160, 130); glow(640, 340, 160, 'rgba(255,230,170,A)', 0.4 * op);
  X.fillStyle = '#3a3a40'; X.fillRect(560, 380, 160, 30);
  bk_truckBack(640, lerp(378, 402, back), lerp(0.2, 0.6, back), c.t); X.restore();
  for (const k of [-1, 1]) { const w = 72 * (1 - op); X.fillStyle = '#2b3442'; X.fillRect(k < 0 ? 568 : 712 - w, 286, w, 116); line(k < 0 ? 568 + w : 712 - w, 286, k < 0 ? 568 + w : 712 - w, 402, 2); }
  tag(640, 470, 'SEPTEMBER 2023', c.since('September') / 0.35, 32);
}, { push: [1.05, 1.3], focus: [640, 360] });
def('a2_amazon:cheque_a', c => {
  bk_metal(c.t);
  const k = ease(clamp(c.tc / 0.45)), s = lerp(2.0, 1.5, k);
  shadowAt(640, 470, 560 * k, 0.25); cheque(640, 340, s, 'UP TO $4,000,000,000', '', lerp(-0.2, 0.03, k));
  tag(640, 120, 'AMAZON', (c.tc - 0.2) / 0.35, 40);
}, { push: [1.0, 1.04], focus: [640, 340] });
function bk_pieHall(t) { plBg('server_hall', 1.3, 640, 360, 6, 0.25, 640, 360); }
def('a2_amazon:pie_small', c => {
  bk_pieHall(c.t); bk_pieBoard(640, 320, 220);
  const y = clamp((c.since('minority') + 0.1) / 0.5);
  bk_pie(640, 320, 220, { crack: 1, blue: 1, yellow: y });
  if (y > 0) { const a = -Math.PI / 2 + (0.24 + 0.065) * Math.PI * 2; tag(640 + Math.cos(a) * 330, 320 + Math.sin(a) * 250, 'MINORITY', (c.since('minority') - 0.2) / 0.35, 34); }
}, { push: [1.0, 1.05], focus: [640, 300] });
// a server rack on wheels (wheeled in by the workers)
function bk_rack(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-55, -250, 110, 236, 6); fs('#262b35', 3.5);
  for (let i = 0; i < 9; i++) { rr(-45, -240 + i * 25, 90, 18, 2); fs('#323947', 1.5); if (Math.sin(t * 7 + i * 1.9 + x) > 0) { circ(30, -231 + i * 25, 3); X.fillStyle = '#5fd0ff'; X.fill(); } }
  for (const k of [-40, 40]) { circ(k, -6, 9); fs('#111', 2); } X.restore(); }
def('a2_amazon:racks_in', c => {
  plBg('server_hall', 1.35, 640, 420, 0, 0, 640, 360);
  const cab = clamp(c.tc / 2.4);
  for (const [y0, col, ph] of [[560, '#e0b84a', 0], [585, '#5fd0ff', 1], [610, '#c0392b', 2]]) { X.beginPath(); const n = Math.round(40 * cab); for (let i = 0; i <= n; i++) { const x = 1300 - i * 30, y = y0 + Math.sin(i * 0.5 + ph) * 12; i ? X.lineTo(x, y) : X.moveTo(x, y); } X.lineWidth = 7; X.strokeStyle = col; X.stroke(); }
  [[0, 'worker'], [1.3, 'staff']].forEach(([d, k], i) => { const x = lerp(1150, 560 + i * 340, ease(clamp((c.tc - d * 0.4) / 2.6))), y = 600 + i * 14;
    shadowAt(x - 78, y + 4, 140); bk_rack(x - 78, y, 0.95, c.t);
    shadowAt(x + 20, y + 4, 90); P(k, { x: x + 20, y, s: 0.95, f: -1, walk: true, lean: 0.2, t: c.t, L: [x - 30, y - 150], R: [x - 26, y - 140], mouth: 'flat' }); });
}, { push: [1.0, 1.03], focus: [640, 400] });
def('a2_amazon:deck', c => {
  bk_metal(c.t);
  for (let i = 0; i < 5; i++) { const d = clamp((c.tc - i * 0.18) / 1.1), x = 520 + i * 60 + Math.sin(c.tc * 4 + i) * 60 * (1 - d), y = lerp(-180, 360 + i * 10, ease(d)), r = (1 - d) * Math.sin(c.tc * 5 + i) * 0.5 + (i - 2) * 0.06;
    X.save(); X.translate(x, y); X.rotate(r); X.scale(1, d < 1 ? 0.75 + 0.25 * Math.abs(Math.cos(c.tc * 6 + i)) : 1); rr(-170, -100, 340, 200, 6); fs('#fbfbf8', 3); rr(-170, -100, 340, 36, 6); fs('#3a3f4a', 3);
    if (i === 4) txt(0, 10, 'PITCH DECK', 40, INK); else for (let k = 0; k < 3; k++) line(-130, -30 + k * 30, 120 - k * 30, -30 + k * 30, 4, '#b6bcc6'); X.restore(); }
  tag(640, 110, 'LEAKED TO TECHCRUNCH · TECH NEWS SITE', c.since('leaked') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a2_amazon:deck_slide', c => {
  bk_metal(c.t);
  rr(170, 80, 940, 520, 10); fs('#fbfbf8', 4); rr(170, 80, 940, 70, 10); fs('#3a3f4a', 4);
  const k = clamp((c.since('next') + 0.1) / 0.4); if (k > 0) { X.save(); X.beginPath(); X.rect(180, 160, 920 * k, 160); X.clip(); txt(640, 240, 'NEXT MODEL', 110, INK); X.restore(); }
  for (let i = 0; i < 4; i++) { const h = (40 + i * 55) * ease(clamp((c.tc - 0.3 - i * 0.12) / 0.3)); rr(420 + i * 120, 560 - h, 80, h, 4); fs(i === 3 ? '#c0392b' : '#9aa3ad', 3); }
  tag(330, 115, 'MAY 2023', c.tc / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 340] });
// one chip (dark square with gold pins), drawn at x,y, rot
function bk_chip(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); for (let k = -2; k <= 2; k++) { line(k * 9, -26, k * 9, 26, 3, '#d9b44a'); line(-26, k * 9, 26, k * 9, 3, '#d9b44a'); } rr(-20, -20, 40, 40, 4); fs('#23262e', 2.5); rr(-10, -10, 20, 20, 2); fs('#3a3f4a', 1.5); X.restore(); }
def('a2_amazon:chips', c => {
  bk_metal(c.t);
  const tip = ease(clamp((c.since('tens') + 0.1) / 0.5)), flow = clamp((c.since('tens') - 0.2) / 2.0);
  const N = 70; for (let i = 0; i < N; i++) { const st = i / N * 1.6, p = clamp((flow * 2 - st / 1.6 * 1.6) / 0.5); if (p <= 0) continue;
    const lx = 700 + (rnd(i) - 0.3) * 420, ly = 560 - rnd(i + 7) * 90 * (i / N) - (i / N) * 60, sx = 470, sy = 230, x = lerp(sx, lx, p), y = p < 1 ? lerp(sy, ly, p * p) : ly;
    bk_chip(x, y, 0.7, rnd(i + 3) * 3 + (1 - p) * 4); }
  X.save(); X.translate(380, 280); X.rotate(tip * 1.1); rr(-130, -110, 260, 200, 6); fs('#a77a46', 4); for (let i = 0; i < 3; i++) line(-130, -60 + i * 50, 130, -60 + i * 50, 3, '#7d5a32'); txt(0, 0, 'CHIPS', 44, '#5a3e20'); X.restore();
  tag(880, 200, 'TENS OF THOUSANDS', c.since('thousands') / 0.35, 32);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_amazon:meter', c => {
  X.fillStyle = '#4a515c'; X.fillRect(-200, -200, 1680, 1120); vignette(0.5);
  circ(640, 330, 260); fs('#2b2f38', 5); circ(640, 330, 230); fs('#e9ecef', 3); X.save(); X.globalAlpha = 0.25; ell(560, 230, 120, 50, -0.5); X.fillStyle = '#fff'; X.fill(); X.restore();
  txt(640, 160, 'COMPUTING POWER', 26, '#555');
  const v = ease(clamp((c.t - c.w('about', c.start) + 0.1) / (c.w('dollars', c.start) - c.w('about', c.start) + 0.4))), val = Math.round(v * 1e9);
  const s = '$' + val.toLocaleString('en-US'); rr(420, 230, 440, 80, 6); fs('#111318', 3); txt(640, 272, s, 52, '#ffd84a');
  const spin = c.t * (2 + v * 18); rr(460, 370, 320, 40, 6); fs('#8a8f97', 3); X.save(); X.beginPath(); X.rect(462, 372, 316, 36); X.clip(); for (let k = 0; k < 6; k++) { const x = 460 + ((k * 60 + spin * 80) % 360); rr(x, 372, 14, 36, 0); fs('#1b1c26', 0); } X.restore();
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a2_amazon:calendar_18', c => {
  plBg('server_hall', 1.5, 640, 400, 5, 0.3, 640, 360);
  shadowAt(640, 602, 640, 0.3); rr(330, 470, 620, 40, 6); fs('#7d848f', 3); X.fillStyle = '#5d636b'; X.fillRect(350, 510, 580, 90); line(350, 510, 930, 510, 3); line(350, 600, 930, 600, 3);
  const pages = [];
  const ML = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']; for (let i = 0; i < 19; i++) { const m = 4 + i; pages.push([ML[m % 12], String(2023 + Math.floor(m / 12))]); }
  const k0 = clamp((c.tc - 0.1) / 1.3) * 18, k = Math.min(18, Math.floor(k0) + clamp((k0 % 1 - 0.6) / 0.4)); deskCal(640, 360, 1.3, pages, k);
  tag(1010, 300, '18 MONTHS', c.since('eighteen') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_amazon:rent_sign', c => {
  X.fillStyle = '#3c4654'; X.fillRect(-200, -200, 1680, 1120); for (const x of [330, 640, 950]) line(x, -200, x, 920, 4, '#2a313c'); rr(560, 300, 160, 18, 4); fs('#8a939e', 3); glow(640, 0, 500, 'rgba(95,208,255,A)', 0.15);
  const sw = Math.sin(c.tc * 3.2) * 0.22 * Math.exp(-c.tc * 0.25) + (c.since('keeps') > 0 ? Math.sin(c.since('keeps') * 8) * 0.08 * Math.exp(-c.since('keeps') * 2) : 0);
  circ(640, 110, 8); fs('#8a939e', 2.5);
  X.save(); X.translate(640, 110); X.rotate(sw); line(0, 0, -150, 120, 3, '#6b5a3a'); line(0, 0, 150, 120, 3, '#6b5a3a'); rr(-230, 120, 460, 230, 10); fs('#f6e7b8', 4); txt(0, 210, 'RENT DUE', 88, '#7a1f1f');
  const up = clamp(c.since('up') / 0.4); if (up > 0) { X.save(); X.globalAlpha = up; poly([[0, 270], [40, 310], [16, 310], [16, 338], [-16, 338], [-16, 310], [-40, 310]]); fs('#c0392b', 3); X.restore(); }
  X.restore();
}, { push: [1.0, 1.04], focus: [640, 300] });

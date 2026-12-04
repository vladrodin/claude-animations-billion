// ANTHROPIC ANIMATIC KIT (24 Nov 2026). Shared by every angles/*.js file. Copied from the NVIDIA kit (vid1/animatic/kit.js: P(), LOOK, seated(),
// mug/stamp/cash, plBg, txt/otxt) and extended for this episode. Built on 2D/Heists/kit/flat.js (rr, fs, circ, ell, line, poly, glow, tag,
// shadowAt, calendar, clock, deskLamp, paper, nightSky, ease, lerp, clamp, easeOutBack, rnd, twos...) and 2D/Billion Counter/kit/fig.js (fig()).
// Layout: everything is drawn in 1280x720 units; the engine scales the canvas to 1920x1080 (1.5x).
//
// CAST: P(lookName, {x, y=600 floor, s, f facing -1/0/1, t, pose, walk, look, eyes, mouth, L, R, holdR, rise, only, k}). Mouths NEVER talk.
//   dario (2020-2023: curly dark hair, blue sweater) | dario26 (2026: same curls a little greyer, dark blazer) | daniela | tallinn | kaplan
//   coxon | hegseth | alsup (judge, white hair, glasses, robe) | lin (judge, robe) | official (grey suit) | trader trader2 analyst analyst2
//   prog (programmer) | author1 author2 author3 | lawyer1 lawyer2 | estate1 estate2 | worker (server tech) | staff staff2 staff3 staff4 staff5
//   banker | protester1 protester2 | researcher | anchor (newsreader). Co-founders as a group: FOUNDERS = 7 look names (dario, daniela + 5).
//   poses: wave cheer point gesture bow nod scrub push hold holdup slump clap write arms (see P()). Expressions: eyes 'dot'|'wide'|'shut'|'down',
//   mouth 'smile'|'flat'|'o' (surprise only), brow via eyes 'down'. sweat(x,y,s,t) adds a worry drop.
//   faceless(x, y, s, col, hair) = silhouette() — Sam Bankman-Fried is ALWAYS this (hair=1, a mop), never a face. Crowds: crowd(y, n, t, col, seed).
// seated(list, tableFn): bodies, then the table, then the arms over it.
//
// PLACES (one look per place — always use these, never redraw a place your own way):
//   BG.lab(t)        research_lab   : the 2020 OpenAI-era lab at NIGHT (NVIDIA plate openai_office, darkened; glowing screens, one desk lamp).
//                                     LAB.floor 600, desks at LAB.desk1 / LAB.desk2, window LAB.win. A drawn whiteboard: labBoard(x,y,w,h,draw).
//   BG.office(t, o)  anthropic_office: bright open-plan office (NVIDIA plate open_office). o.night = 1 for the 2022 night scenes. OFFICE.floor 610.
//   BG.boardroom(t)  boardroom (NVIDIA plate boardroom): the Long-Term Benefit Trust table and the ballot box (Act V votes).
//   BG.trading(t)    wall_street    : the trading floor (NVIDIA plate exchange_floor) with its big board: tradeBoard(text, u, o) draws on it.
//   BG.wallst(t)     wall_street    : outside, the exchange facade (NVIDIA plate wall_street), for establishing views only.
//   BG.servers(t)    server_hall    : NVIDIA plate server_hall, lights blink.
//   BG.newsdesk(t)   news_desk      : NVIDIA plate newsroom; its 4 wall TVs: NEWS.tv[i] = [x,y,w,h]; newsTV(i, drawFn) draws on one.
//   BG.sfstreet(t)   hq_street      : NVIDIA plate city_crowd (a San Francisco plaza outside the offices). officeDoor(x,y,s) draws the door.
//   BG.tower(t, o)   nasdaq_tower   : code-drawn Times Square tower, curved screen + ticker. o.mood 'day'|'dusk'|'night'|'dawn'|'grey'.
//                                     TOWER.glass = sticker spot on the glass, TOWER.board = [x,y,w,h] price board; towerBoard(text,u,col).
//   BG.crypto(t, o)  crypto_exchange: code-drawn glossy crypto floor, walls of coin charts. o.dark 0..1 (1 = bankrupt, screens off), o.red 0..1.
//   BG.court(t)      courtroom      : code-drawn wood-panelled courtroom, the bench at COURT.bench, two lawyer tables.
//   BG.pentagon(t)   pentagon_hall  : code-drawn grey conference room, long table, row of flags. PENT.table y.
//   BG.corridor(t)   pentagon_hall  : the long grey corridor with flags (act card, Act V unplug).
//   BG.studio(t)     record_studio  : code-drawn recording studio, gold records, mixing desk at STUDIO.desk.
//   BG.forum(t)      message_board  : code-drawn wall of message-board posts with ticking upvotes; forumPost(x,y,w,user,lines,votes).
//   BG.maps(kind)    plain maps (no explosions ever): 'caribbean' | 'gulf' | 'world'.
//
// PROPS (recurring across acts — use these so every act draws them the same):
//   cheque(x,y,s,amount,payer,rot)  priceTag(x,y,s,text,rot,col,swing)  sticker83(x,y,s,peel,text)  pieChart(x,y,r,slices,o)
//   flipText(x,y,text,u,size,col) split-flap letters flipping into place  tradeBoard / towerBoard (big boards)  shareCert(x,y,s,rot,gold)
//   magazine(x,y,s,name,kind,rot,line)  paperFront(x,y,s,name,headline,rot)  pressRelease(x,y,s,who,head,rot)  courtFile(x,y,s,label,rot)
//   notebook(x,y,s,valueText,u)  balance(x,y,s,tilt,leftFn,rightFn)  dial(x,y,r,label,frac,valueText)  chatWin(x,y,w,h,title,lines,u,o)
//   terminal(x,y,w,h,lines,u)  brakeLever(x,y,s,pull)  releaseButton(x,y,s,on,press)  quoteType(x,y,text,u,size,col,maxw) typed text
//   deskCal(x,y,s,top,big,flip) desk calendar flipping  wallCal(x,y,s,month,circle)  receipt(x,y,s,len,text)  padlock(x,y,s,shut)
//   pledgeFrame(x,y,s,lines,fade,long) the framed 2023 safety pledge (a4_rsp, a5_open)  cashCart(x,y,s,label) the estate's cash cart (a3_estate, end_ftx)
//   tv(x,y,w,h,drawFn)  phoneScreen(x,y,s,drawFn)  boxCarry(x,y,s) cardboard box  chain(x,y,n,s,labels,u)  mug/stamp/cash (NVIDIA)
// TEXT: txt(x,y,s,size,col,align,font) / otxt(...) outlined (Anton); flat.js tag(x,y,text,u,size,bg) pop-in tags (CAPITALS, 1-4 words).
// NO real logos or brand marks anywhere: company and outlet names are plain words in Anton, never a logo or its colours.
const GOLD = '#ffd84a', FTX_OR = '#e8862a', AMBER = '#f2a541', TEAL = '#3a9e8f', PAPER = '#fbf7ee';
const NV = encodeURI('../../vid1 (NVIDIA)/art/img/');
const PLATES = ['openai_office', 'open_office', 'boardroom', 'exchange_floor', 'wall_street', 'server_hall', 'newsroom', 'city_crowd'];
const IMG = {}; let loaded = 0; const want = PLATES.length;
for (const k of PLATES) { const im = new Image(); im.onload = im.onerror = () => loaded++; im.src = NV + k + '.jpg'; IMG[k] = im; }
window.platesReady = new Promise(r => { const iv = setInterval(() => { if (loaded === want) { clearInterval(iv); r(1); } }, 30); });
// draw plate `name` so its point (px,py) (1280x720 units) sits at screen point (sx,sy), zoomed z; optional blur (px), dim (0..1), filter string
function plBg(name, z = 1, px = 640, py = 360, blur = 0, dim = 0, sx = 640, sy = 360, filt = '') {
  X.save(); const f = []; if (blur) f.push(`blur(${blur}px)`); if (filt) f.push(filt); if (f.length) X.filter = f.join(' ');
  X.translate(sx, sy); X.scale(z, z); X.translate(-px, -py);
  X.drawImage(IMG[name], -12, -7, 1304, 734); X.restore(); if (dim) { X.fillStyle = `rgba(0,0,0,${dim})`; X.fillRect(-400, -400, 2080, 1520); } }
let REC = null; const recT = (x, y, s, size, align) => { if (!REC || size < 16) return; REC.s.push(String(s));
  if (REC.t) { X.font = X.font; const w = X.measureText(String(s)).width, x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, m = X.getTransform(), sc = typeof SC === 'number' ? SC : 1;
    const P4 = [[x0, y - size / 2], [x0 + w, y - size / 2], [x0, y + size / 2], [x0 + w, y + size / 2]].map(([px, py]) => [(m.a * px + m.c * py + m.e) / sc, (m.b * px + m.d * py + m.f) / sc]);
    REC.t.push({ s: String(s), x0: Math.min(...P4.map(q => q[0])), x1: Math.max(...P4.map(q => q[0])), y0: Math.min(...P4.map(q => q[1])), y1: Math.max(...P4.map(q => q[1])), a: X.globalAlpha }); } };   // reading-time probe (retime.py)
const txt = (x, y, s, size, col = INK, align = 'center', font = 'Anton') => { X.font = `${size}px ${font}`; recT(x, y, s, size, align); X.fillStyle = col; X.textAlign = align; X.textBaseline = 'middle'; X.fillText(s, x, y); };
const otxt = (x, y, s, size, col, align = 'center', sw = 10) => { X.font = `${size}px Anton`; recT(x, y, s, size, align); X.textAlign = align; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.lineWidth = sw; X.strokeStyle = INK; X.strokeText(s, x, y); X.fillStyle = col; X.fillText(s, x, y); };
const tw = (u, a, b) => clamp((u - a) / (b - a));

// ---------- cast ----------
const LOOK = {
  dario: { hair: 'curly', hairCol: '#3b2a20', col: '#4a6a8a', col2: '#dfe6ee' },
  dario26: { hair: 'curly', hairCol: '#55483f', col: '#2f3540', col2: '#e9edf2', legCol: '#2a2d33' },
  daniela: { hair: 'bob', hairCol: '#6b4423', col: '#8e5c74', col2: '#f3e6ec' },
  tallinn: { hair: 'default', hairCol: '#8a6a4a', glasses: 1, col: '#3d4a5c', col2: '#e8eef4' },
  kaplan: { hair: 'side', hairCol: '#3a2e26', glasses: 1, col: '#5c7a6a', col2: '#e6efe9' },
  coxon: { hair: 'default', hairCol: '#6b5a3a', col: '#7a6a5a', col2: '#efe8de' },
  hegseth: { hair: 'side', hairCol: '#6b4f35', col: '#26324a', col2: '#ffffff', legCol: '#1e2738' },
  alsup: { hair: 'side', hairCol: '#e0e0e0', glasses: 1, col: '#1b1c20', col2: '#2a2b30', legCol: '#1b1c20' },
  lin: { hair: 'bob', hairCol: '#1d1d22', col: '#1b1c20', col2: '#2a2b30', legCol: '#1b1c20' },
  official: { hair: 'default', hairCol: '#3a3a3a', col: '#5d6470', col2: '#ffffff', legCol: '#3d424b' },
  trader: { hair: 'default', hairCol: '#4a3826', col: '#2e5c8a', col2: '#f4f4f4' },
  trader2: { hair: 'bob', hairCol: '#2a2a2a', col: '#7a3b3b', col2: '#f4f4f4' },
  analyst: { hair: 'side', hairCol: '#2a2118', glasses: 1, col: '#3d4a5c', col2: '#ffffff' },
  analyst2: { hair: 'bob', hairCol: '#8a4b2a', col: '#5b6b4a', col2: '#ffffff' },
  prog: { hair: 'curly', hairCol: '#2a2118', col: '#5a6b7a', col2: '#9aa9b8' },
  author1: { hair: 'bob', hairCol: '#9a7b46', glasses: 1, col: '#a0584a', col2: '#f0e2c8' },
  author2: { hair: 'side', hairCol: '#d0d0d0', col: '#4f6d5a', col2: '#efe8de' },
  author3: { hair: 'curly', hairCol: '#1d1d22', col: '#6c5b7b', col2: '#efe8de' },
  lawyer1: { hair: 'default', hairCol: '#3a3a3a', col: '#2b2d42', col2: '#ffffff' },
  lawyer2: { hair: 'bob', hairCol: '#6b4423', col: '#3d4a5c', col2: '#ffffff' },
  estate1: { hair: 'side', hairCol: '#4a3826', col: '#6b6f78', col2: '#ffffff' },
  estate2: { hair: 'bob', hairCol: '#2a2a2a', col: '#55606e', col2: '#ffffff' },
  worker: { hair: 'default', hairCol: '#2a2a2a', col: '#3e6a8a', col2: '#9fc3dc' },
  staff: { hair: 'default', hairCol: '#4a3826', col: '#5c8a8a', col2: '#e8f0f0' },
  staff2: { hair: 'bob', hairCol: '#2a2a2a', col: '#b5838d', col2: '#f5e6e8' },
  staff3: { hair: 'side', hairCol: '#8a5a33', col: '#d0a24a', col2: '#fbf3df' },
  staff4: { hair: 'curly', hairCol: '#1d1d22', col: '#6f8a4a', col2: '#eef3e6' },
  staff5: { hair: 'bob', hairCol: '#c9a060', col: '#4f7cac', col2: '#e6eef6' },
  banker: { hair: 'side', hairCol: '#3a3a3a', col: '#22283a', col2: '#ffffff' },
  protester1: { hair: 'default', hairCol: '#5a3a22', col: '#8a3b3b', col2: '#e8d8d8' },
  protester2: { hair: 'bob', hairCol: '#2a2a2a', col: '#3b6e5a', col2: '#dfeee8' },
  researcher: { hair: 'side', hairCol: '#2a2a2a', glasses: 1, col: '#5c6b8a', col2: '#e8ecf4' },
  anchor: { hair: 'bob', hairCol: '#4a2e1e', col: '#3b4a6b', col2: '#ffffff' },
};
const FOUNDERS = ['dario', 'daniela', 'staff', 'staff3', 'staff4', 'kaplan', 'staff5'];   // the seven who leave in 2020 (only Dario and Daniela are named)
// one person. pose: stand | wave | cheer | point | arms | bow | nod | write | scrub | push | hold | holdup | slump | clap | gesture
function P(k, o) {
  if (REC && !o.only) { const s0 = (o.s || 1) * (LOOK[k].s || 1), y0 = o.y ?? 600, hy0 = y0 - 240 * s0 * (o.rise === 0 ? 0.8 : 1), m = X.getTransform(), sc = typeof SC === 'number' ? SC : 1;
    REC.f.push({ k, x: o.x, y: y0, s: s0, head: hy0, hx: (m.a * o.x + m.c * hy0 + m.e) / sc, hy: (m.b * o.x + m.d * hy0 + m.f) / sc, hr: 60 * s0 * Math.hypot(m.a, m.b) / sc }); }
  const L0 = LOOK[k], s = (o.s || 1) * (L0.s || 1), x = o.x, y = o.y ?? 600, f = o.f ?? 0, side = f || 1, t = o.t ?? 0, q = twos(t), sh = y - 172 * s;
  let L = null, R = null, lean = 0, sq = 1, eyes = o.eyes || 'dot', mouth = o.mouth ?? 'smile', drop = 0;
  if (mouth === 'talk') mouth = 'flat';   // narrator only: nobody's mouth ever talks
  const p = o.pose || 'stand';
  if (p === 'wave') R = [x + side * 70 * s, sh - 70 * s + Math.sin(q * 9) * 14 * s];
  if (p === 'cheer') { L = [x - 55 * s, sh - 90 * s + Math.sin(q * 8) * 8 * s]; R = [x + 55 * s, sh - 90 * s + Math.cos(q * 8) * 8 * s]; mouth = 'o'; eyes = o.eyes || 'wide'; }
  if (p === 'point') R = [x + side * 85 * s, sh - 20 * s];
  if (p === 'gesture') R = [x + side * 60 * s, sh + 20 * s + Math.sin(q * 3) * 10 * s];
  if (p === 'bow') lean = 0.55 * (o.k ?? 1);
  if (p === 'nod') drop = Math.abs(Math.sin(q * 4)) * 6;
  if (p === 'scrub') R = [x + side * 60 * s + Math.sin(q * 12) * 14 * s, y - 60 * s];
  if (p === 'push') { L = [x + side * 70 * s, sh + 30 * s]; R = [x + side * 74 * s, sh + 40 * s]; lean = 0.2; }
  if (p === 'hold') R = [x + side * 46 * s, sh + 30 * s];
  if (p === 'holdup') R = [x + side * 40 * s, sh - 40 * s];
  if (p === 'slump') { sq = 0.93; eyes = 'down'; mouth = 'flat'; }
  if (p === 'clap') { const c = Math.abs(Math.sin(q * 10)) * 14 * s; L = [x - c, sh + 30 * s]; R = [x + c, sh + 30 * s]; mouth = 'smile'; }
  if (p === 'write') R = o.R;
  if (o.L) L = o.L; if (o.R) R = o.R;
  fig({ x, y, s, f, rise: o.rise ?? 1, walk: o.walk, lean: o.lean ?? lean, sq, L, R, look: o.look ?? f, eyes, mouth, t: q, holdR: o.holdR, elbow: o.elbow, only: o.only, drop, seed: o.seed || x, ...L0 });
  if (p === 'arms') { X.save(); X.translate(x, y); X.scale(s, s); for (const k2 of [1, -1]) { X.save(); X.translate(0, -138 + k2 * 6); X.rotate(k2 * 0.18); rr(-44, -11, 88, 22, 11); fs(shadeCol(L0.col), 3.5); circ(k2 * 40, 0, 9); fs(FIG.HEAD, 2.5); X.restore(); } X.restore(); }
}
function shadeCol(c) { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * 0.82 + 12))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join(''); }
// seated behind a table: body first, the table, then the arms over it
function seated(list, tableFn) { for (const [k, o] of list) P(k, { ...o, rise: 0 }); tableFn(); for (const [k, o] of list) P(k, { ...o, rise: 0, only: 'arms' }); }
function sweat(x, y, s = 1, t = 0) { const k = (t * 1.3) % 1; X.save(); X.globalAlpha = 1 - k; X.translate(x, y + k * 30 * s); X.scale(s, s); X.beginPath(); X.moveTo(0, -12); X.quadraticCurveTo(9, 2, 0, 8); X.quadraticCurveTo(-9, 2, 0, -12); fs('#8fd3ff', 2); X.restore(); }
function silhouette(x, y, s = 1, col = '#2b2f3a', hair = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-34, -170, 68, 120, 26); X.fillStyle = col; X.fill(); rr(-24, -60, 20, 60, 8); X.fill(); rr(4, -60, 20, 60, 8); X.fill(); circ(0, -205, 46); X.fill(); if (hair) { X.beginPath(); X.ellipse(0, -226, 50, 34, 0, Math.PI, 2 * Math.PI); X.ellipse(0, -226, 50, 14, 0, 0, Math.PI); X.fill(); }   // 25 Nov: one smooth hair mass (the old 7 bumps read as bear ears)
  if (!silhouette.noArms) { rr(-50, -160, 18, 100, 9); X.fill(); rr(32, -160, 18, 100, 9); X.fill(); } X.restore(); }   // arms at the sides (callers that draw their own arm set silhouette.noArms)
const faceless = silhouette;
function crowd(y, n, t, col = '#20242e', seed = 1, x0 = 0, x1 = 1280) { for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n + (rnd(i + seed) - 0.5) * 30, b = Math.abs(Math.sin(twos(t) * 3 + i)) * 4; circ(x, y - 50 - b, 22); X.fillStyle = col; X.fill(); rr(x - 28, y - 30 - b, 56, 60, 18); X.fill(); } }

// ---------- NVIDIA props kept (same look) ----------
function mug(x, y, s = 1.2, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-16, -30, 32, 30, 5); fs('#f4f1ea', 2.5); rr(-16, -30, 32, 7, 3); fs('#5a3a22', 2);
  X.beginPath(); X.arc(17, -15, 8, -Math.PI / 2, Math.PI / 2); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  for (const d of [-6, 5]) { X.beginPath(); for (let k = 0; k <= 10; k++) { const yy = -36 - k * 4, xx = d + Math.sin(t * 3 + k * 0.7 + d) * 4; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 2.5; X.strokeStyle = 'rgba(255,255,255,.45)'; X.stroke(); } X.restore(); }
function deskTable(x0, x1, ty, col = '#c79a6b') { rr(x0, ty, x1 - x0, 18, 4); fs(col, 3); rr(x0 + 10, ty + 18, x1 - x0 - 20, 600 - ty - 18 + 40, 4); fs(shadeCol(col), 3); }
function box(x, y, w, h, col, label, lc = '#fff', ls = 20) { rr(x, y, w, h, 4); fs(col, 3); if (label) txt(x + w / 2, y + h / 2, label, ls, lc); }
function paperSheet(x, y, w, h, rot = 0, lines = 4, head) { X.save(); X.translate(x, y); X.rotate(rot); rr(-w / 2, -h / 2, w, h, 3); fs(PAPER, 3); if (head) txt(0, -h / 2 + 22, head, 22, INK);
  for (let i = 0; i < lines; i++) line(-w / 2 + 14, -h / 2 + 46 + i * 16, w / 2 - 14 - (i % 2) * 30, -h / 2 + 46 + i * 16, 3, '#9aa3ad'); X.restore(); }
function monitor(x, y, w, h, scr = '#123', draw) { rr(x, y, w, h, 6); fs('#2b2f3a', 3); rr(x + 8, y + 8, w - 16, h - 16, 3); fs(scr, 0); if (draw) { X.save(); X.beginPath(); X.rect(x + 8, y + 8, w - 16, h - 16); X.clip(); draw(x + 8, y + 8, w - 16, h - 16); X.restore(); } line(x + w / 2, y + h, x + w / 2, y + h + 26, 8); rr(x + w / 2 - 40, y + h + 24, 80, 8, 3); fs('#2b2f3a', 2); }
function whiteboard(x, y, w, h, draw) { rr(x, y, w, h, 4); fs('#fdfdfb', 4); if (draw) draw(x, y, w, h); rr(x, y + h, w, 8, 2); fs('#aab', 2); }
function cash(x, y, n = 3) { for (let i = 0; i < n; i++) { rr(x - 30 + i * 2, y - i * 7, 60, 12, 2); fs('#7fb069', 2.5); } }
function stamp(x, y, word, u, col = '#c0392b', size = 64) { if (u <= 0) return; const k = 1 + 1.4 * (1 - easeOutBack(clamp(u * 3))); X.save(); X.translate(x, y); X.rotate(-0.12); X.scale(k, k); X.globalAlpha = clamp(u * 4);
  X.font = `${size}px Anton`; const w = X.measureText(word).width + 40; rr(-w / 2, -size * 0.69, w, size * 1.38, 10); X.lineWidth = 8; X.strokeStyle = col; X.stroke(); txt(0, 4, word, size, col); X.restore(); }

// ---------- new recurring props ----------
function fmtMoney(s) { return s; }
// a cheque: amount '$124,000,000', payer e.g. 'SKYPE CO-FOUNDER' or 'GOOGLE'
function cheque(x, y, s = 1, amount = '$0', payer = '', rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-190, -80, 380, 160, 8); fs('#eef6ea', 3); rr(-190, -80, 380, 30, 8); fs('#bcd9b0', 3); txt(-170, -65, 'PAY TO: ANTHROPIC', 16, '#2d5a3a', 'left');
  rr(-170, -30, 340, 52, 6); fs('#ffffff', 2.5); txt(0, -3, amount, amount.length > 14 ? 30 : 36, INK);
  if (payer) txt(-170, 50, payer, 18, '#2d5a3a', 'left'); line(40, 56, 170, 56, 2, '#2d5a3a'); X.restore(); }
// a paper price tag on a string. swing: angle in radians (animate it). The hole/string at the top.
function priceTag(x, y, s = 1, text = '$ ???', rot = 0, col = '#f6e7b8', strLen = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if (strLen) line(0, -strLen, 0, -54, 3, '#6b5a3a');
  X.font = '44px Anton'; const w = Math.max(150, X.measureText(text).width + 70);
  poly([[-w / 2 + 30, -54], [w / 2 - 30, -54], [w / 2, -24], [w / 2, 54], [-w / 2, 54], [-w / 2, -24]]); fs(col, 3.5); circ(0, -30, 9); fs('#fff', 2.5);
  txt(0, 18, text, 44, INK); X.restore(); }
// the $83 IPO sticker on glass. peel 0..1 lifts the top-right corner.
function sticker83(x, y, s = 1, peel = 0, text = '$83') { X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-0.05);
  rr(-90, -60, 180, 120, 14); fs('#ffde59', 4); txt(0, -26, 'PRICE', 22, '#7a5a00'); txt(0, 18, text, 58, INK);
  if (peel > 0) { const p = clamp(peel); X.save(); X.beginPath(); X.moveTo(90 - 70 * p, -60); X.lineTo(90, -60); X.lineTo(90, -60 + 70 * p); X.closePath(); X.fillStyle = 'rgba(40,40,60,.55)'; X.fill();
    X.beginPath(); X.moveTo(90 - 70 * p, -60); X.lineTo(90 - 70 * p - 20 * p, -60 - 50 * p); X.lineTo(90 + 30 * p, -60 + 40 * p); X.lineTo(90, -60 + 70 * p); X.closePath(); fs('#f2cf3e', 3); X.restore(); }
  X.restore(); }
// a company pie chart. slices: [{f: fraction, col, label}] drawn clockwise from 12 o'clock; the rest is grey. o.pop = index of a slice pushed out (0..1 amount o.k)
function pieChart(x, y, r, slices = [], o = {}) { let a = -Math.PI / 2; circ(x, y, r); fs('#d9d4c7', 4);
  slices.forEach((sl, i) => { const a1 = a + sl.f * Math.PI * 2, mid = (a + a1) / 2, push = (o.pop === i ? (o.k ?? 1) * r * 0.18 : 0), cx = x + Math.cos(mid) * push, cy = y + Math.sin(mid) * push;
    X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, r, a, a1); X.closePath(); fs(sl.col, 4);
    if (sl.crack) { X.save(); X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, r, a, a1); X.closePath(); X.clip(); line(cx + Math.cos(mid) * r * 0.2, cy + Math.sin(mid) * r * 0.2, cx + Math.cos(mid + 0.1) * r * 0.55, cy + Math.sin(mid + 0.1) * r * 0.55, 4); line(cx + Math.cos(mid + 0.1) * r * 0.55, cy + Math.sin(mid + 0.1) * r * 0.55, cx + Math.cos(mid - 0.08) * r, cy + Math.sin(mid - 0.08) * r, 4); X.restore(); }
    if (sl.label) { const lx = cx + Math.cos(mid) * r * 0.62, ly = cy + Math.sin(mid) * r * 0.62; otxt(lx, ly, sl.label, Math.max(18, r * 0.2), '#fff', 'center', 6); }
    a = a1; }); }
// split-flap text: each letter flips (random letters) until u passes its slot. u 0..1 over the whole word
function flipText(x, y, text, u, size = 60, col = '#ffd84a', bg = '#111318', align = 'center') { X.font = `${size}px Anton`; const cw = size * 0.66, n = text.length, w = n * cw;
  let x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x; const R = '0123456789$.ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let i = 0; i < n; i++) { const cx = x0 + i * cw + cw / 2, done = u * (n + 2) - i > 1.5, ch = text[i];
    rr(cx - cw / 2 + 2, y - size * 0.62, cw - 4, size * 1.24, 5); X.fillStyle = bg; X.fill(); line(cx - cw / 2 + 4, y, cx + cw / 2 - 4, y, 1.5, 'rgba(255,255,255,.18)');
    const pool = /[0-9]/.test(ch) ? '0123456789' : /[A-Z]/.test(ch) ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : ch; const show = ch === ' ' ? ' ' : done ? ch : pool[Math.floor(rnd(i * 7 + Math.floor(u * 40)) * pool.length)]; txt(cx, y + 2, show, size, col); } }
// a share certificate (gold = the founders' special share)
function shareCert(x, y, s = 1, rot = 0, gold = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-80, -52, 160, 104, 4); fs(gold ? '#f2d060' : '#eef1e4', 3);
  rr(-70, -42, 140, 84, 3); fs(null, 2); txt(0, -22, gold ? 'FOUNDERS' : 'SHARE', 18, gold ? '#7a5a00' : '#3a5a4a'); line(-46, 4, 46, 4, 2, '#8a9a8a'); line(-46, 18, 30, 18, 2, '#8a9a8a'); circ(48, 26, 12); fs(gold ? '#c0392b' : '#b8a14a', 2); X.restore(); }
// a generic magazine (NO real logos): name in plain Anton (e.g. 'FORTUNE'), kind e.g. 'BUSINESS MAGAZINE'; line = big cover line
function magazine(x, y, s = 1, name = 'MAGAZINE', kind = '', rot = 0, coverLine = '') { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-130, -170, 260, 340, 4); fs('#f4efe6', 3); rr(-130, -170, 260, 70, 4); fs('#3a3f4a', 3); txt(0, -135, name, name.length > 8 ? 40 : 50, '#fff');
  rr(-110, -88, 220, 150, 3); fs('#c9cdd4', 2); circ(0, -30, 34); fs('#e8e2d3', 2); rr(-40, 4, 80, 58, 20); fs('#9aa3ad', 2);
  if (coverLine) txt(0, 96, coverLine, 26, INK); for (let i = 0; i < 3; i++) line(-100, 124 + i * 14, 100 - i * 30, 124 + i * 14, 3, '#9aa3ad');
  if (kind) { rr(-120, 182, 240, 34, 6); fs('#20242f', 0); txt(0, 199, kind, 18, CREAM); } X.restore(); }
// a generic newspaper front page (NO real masthead art): name e.g. 'THE NEW YORK TIMES' in plain type
function paperFront(x, y, s = 1, name = 'THE DAILY', headline = '', rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-200, -250, 400, 500, 3); fs('#efeadb', 3); txt(0, -218, name, name.length > 16 ? 28 : 34, '#222'); line(-180, -194, 180, -194, 2); line(-180, -188, 180, -188, 1);
  if (headline) txt(0, -140, headline, headline.length > 16 ? 38 : 50, '#111'); rr(-180, -96, 170, 130, 2); fs('#c9c2ae', 2);
  for (let i = 0; i < 9; i++) line(10, -90 + i * 15, 180, -90 + i * 15, 3, 'rgba(0,0,0,.28)'); for (let i = 0; i < 8; i++) line(-180, 56 + i * 20, 180 - (i % 3) * 40, 56 + i * 20, 3, 'rgba(0,0,0,.28)'); X.restore(); }
function pressRelease(x, y, s = 1, who = 'ANTHROPIC', head = 'PRESS RELEASE', rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-140, -180, 280, 360, 3); fs('#ffffff', 3);
  txt(-120, -150, who, 26, '#3a3f4a', 'left'); line(-120, -128, 120, -128, 2); txt(0, -96, head, head.length > 14 ? 24 : 30, INK); for (let i = 0; i < 9; i++) line(-120, -56 + i * 22, 120 - (i % 3) * 30, -56 + i * 22, 3, '#b6bcc6'); X.restore(); }
function courtFile(x, y, s = 1, label = 'ANTHROPIC', rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-150, -100, 300, 200, 6); fs('#d9b77a', 3); rr(-150, -118, 110, 28, 6); fs('#d9b77a', 3); txt(0, -40, label, 34, INK); line(-110, 10, 110, 10, 3, '#9b7a40'); line(-110, 34, 80, 34, 3, '#9b7a40'); X.restore(); }
// the investor's notebook: a line VALUE ____ ; valueText fills the blank (u 0..1 writes it on)
function notebook(x, y, s = 1, valueText = '', u = 1, doodle = 0) { X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-0.04); rr(-170, -120, 340, 240, 8); fs('#fdfbf2', 3); for (let i = 0; i < 6; i++) line(-150, -80 + i * 34, 150, -80 + i * 34, 1.5, '#b8cde0'); line(-120, -120, -120, 120, 2, '#e0a0a0');
  txt(-100, -10, 'VALUE', 40, '#2b3a6b', 'left', 'Hand'); line(30, 8, 150, 8, 3, '#2b3a6b');
  if (valueText) { X.save(); X.beginPath(); X.rect(30, -40, 130 * clamp(u), 60); X.clip(); txt(34, -12, valueText, 38, '#2b3a6b', 'left', 'Hand'); X.restore(); }
  if (doodle) { X.save(); X.translate(110, 70); X.globalAlpha = clamp(doodle); circ(0, -10, 14); fs(null, 2.5); line(-22, 10, -40, -6, 2.5); line(22, 10, 40, -6, 2.5); line(-40, -6, -46, -14, 2.5); line(40, -6, 46, -14, 2.5); X.restore(); }
  X.restore(); }
// a two-pan balance. tilt -1..1 (positive = right pan down). leftFn/rightFn(x,y) draw what sits on each pan.
function balance(x, y, s = 1, tilt = 0, leftFn, rightFn) { X.save(); X.translate(x, y); X.scale(s, s); const a = tilt * 0.28;
  rr(-60, 120, 120, 20, 6); fs('#7a6a4a', 3); line(0, 120, 0, -100, 10, '#7a6a4a'); circ(0, -100, 12); fs(GOLD, 3);
  for (const k of [-1, 1]) { const px = Math.cos(a) * 170 * k, py = -100 + Math.sin(a) * 170 * k; line(0, -100, px, py, 7, '#7a6a4a'); line(px, py, px - 50, py + 70, 2.5); line(px, py, px + 50, py + 70, 2.5);
    ell(px, py + 74, 70, 14); fs('#c9b48a', 3); const fn = k < 0 ? leftFn : rightFn; if (fn) fn(px, py + 66); }
  X.restore(); }
// a speedometer dial: frac 0..1 of the arc, label under it, valueText in the middle
function dial(x, y, r = 140, label = 'PER YEAR', frac = 0, valueText = '') { X.save(); X.translate(x, y); X.beginPath(); X.arc(0, 0, r, Math.PI, 0); X.closePath(); fs('#20242f', 4);
  for (let i = 0; i <= 10; i++) { const a = Math.PI + i * Math.PI / 10; line(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, 3, '#cfd6df'); }
  const a = Math.PI + clamp(frac) * Math.PI; line(0, 0, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, 8, '#ff6b4a'); circ(0, 0, 12); fs('#cfd6df', 3);
  if (valueText) txt(0, -r * 0.38, valueText, r * 0.3, '#fff'); txt(0, 34, label, 26, INK); X.restore(); }
// a chat window: title bar, lines of text that appear (u 0..1). o.dark, o.red (glows red), o.blur (lines are blurred bars)
function chatWin(x, y, w, h, title = 'CLAUDE', lines = [], u = 1, o = {}) { rr(x, y, w, h, 12); fs(o.dark ? '#1f2330' : '#fbfaf6', 3); rr(x, y, w, 40, 12); fs(o.red ? '#c0392b' : '#3a3f4a', 3);
  for (let i = 0; i < 3; i++) { circ(x + 22 + i * 18, y + 20, 5); X.fillStyle = ['#ff6b6b', '#ffd84a', '#7bed9f'][i]; X.fill(); } txt(x + w / 2, y + 21, title, 22, '#fff');
  const n = lines.length; lines.forEach((l, i) => { if (u * n < i + 0.2) return; const ly = y + 70 + i * 36;
    if (o.blur) { rr(x + 24, ly - 10, (w - 60) * (0.55 + 0.4 * rnd(i + 3)), 20, 10); X.fillStyle = 'rgba(120,130,150,.55)'; X.fill(); }
    else { const k = clamp(u * n - i); X.save(); X.beginPath(); X.rect(x + 20, ly - 18, (w - 40) * k, 36); X.clip(); txt(x + 24, ly, l, 22, o.dark ? '#e8eef4' : INK, 'left', 'Hand'); X.restore(); } });
  if (o.red) glow(x + w / 2, y + h / 2, Math.max(w, h) * 0.7, 'rgba(255,60,40,A)', 0.25); }
// a plain black terminal window (Claude Code). lines appear one by one with u; a cursor blinks
function terminal(x, y, w, h, lines = [], u = 1, t = 0) { rr(x, y, w, h, 10); fs('#0f1115', 3); rr(x, y, w, 30, 10); fs('#2a2e36', 3);
  const n = lines.length; let last = [x + 20, y + 60]; lines.forEach((l, i) => { const k = clamp(u * n - i); if (k <= 0) return; const ly = y + 60 + i * 30, s = l.slice(0, Math.round(l.length * k));
    txt(x + 20, ly, s, 22, i === 0 ? '#e8e2d3' : '#7bed9f', 'left', 'monospace'); X.font = '22px monospace'; last = [x + 22 + X.measureText(s).width, ly]; });
  if (Math.floor(t * 2.5) % 2 === 0) { rr(last[0] + 2, last[1] - 11, 12, 22, 1); X.fillStyle = '#e8e2d3'; X.fill(); } }
// the brake lever (2022, and the end): pull 0..1 (0 = forward, 1 = pulled back). Big green RELEASE button: on (light), press 0..1
function brakeLever(x, y, s = 1, pull = 0, dust = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-70, -20, 140, 40, 8); fs('#555b66', 3);
  X.save(); X.rotate(lerp(-0.45, 0.55, ease(pull))); rr(-10, -200, 20, 200, 6); fs('#9aa3ad', 3); circ(0, -206, 26); fs('#c0392b', 3.5); X.restore();
  rr(-56, 28, 112, 38, 6); fs('#f1e6c8', 3); txt(0, 47, 'BRAKE', 30, INK); if (dust) { X.globalAlpha = 0.35 * dust; for (let i = 0; i < 14; i++) { circ(-60 + rnd(i) * 120, -10 - rnd(i + 9) * 20, 2); X.fillStyle = '#ddd'; X.fill(); } X.globalAlpha = 1; } X.restore(); }
function releaseButton(x, y, s = 1, on = 1, press = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-120, -20, 240, 60, 10); fs('#3a3f4a', 3); ell(0, -4 + press * 8, 90, 34); fs(on ? '#3ecf6e' : '#2f5a3f', 4);
  if (on) glow(0, -10, 160, 'rgba(80,255,140,A)', 0.35); txt(0, -6 + press * 8, 'RELEASE', 32, on ? '#fff' : '#9ab3a3'); X.restore(); }
// typed-on text (u 0..1). Long text wraps at maxw.
function quoteType(x, y, text, u, size = 30, col = INK, maxw = 900, align = 'center', font = 'Anton') { X.font = `${size}px ${font}`; const words = text.split(' '), lines = []; let l = '';
  for (const w of words) { if (X.measureText(l + ' ' + w).width > maxw && l) { lines.push(l); l = w; } else l = l ? l + ' ' + w : w; } lines.push(l);
  let left = Math.round(text.length * clamp(u)); lines.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; if (s) txt(x, y + (i - (lines.length - 1) / 2) * size * 1.2, s, size, col, align, font); }); }
// desk calendar that flips through pages: pages = [['NOV','19'], ...], k = current page index (fractional = flipping)
function deskCal(x, y, s = 1, pages = [['NOV', '19']], k = 0) { X.save(); X.translate(x, y); X.scale(s, s); const i = Math.min(pages.length - 1, Math.floor(k)), f = k - Math.floor(k);
  rr(-90, -100, 180, 200, 10); fs('#f4efe2', 3); rr(-90, -100, 180, 54, 10); fs('#c0392b', 3); txt(0, -72, pages[i][0], 34, '#fff'); txt(0, 30, pages[i][1], pages[i][1].length > 3 ? 54 : 90, INK);
  if (f > 0 && i < pages.length - 1) { X.save(); X.scale(1, 1 - f); rr(-90, -100, 180, 200, 10); fs('#fbf7ee', 3); X.restore(); }
  for (const k2 of [-40, 40]) { circ(k2, -100, 9); fs('#888', 2.5); } X.restore(); }
function wallCal(x, y, s = 1, month = 'AUGUST', circle = -1, u = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-160, -150, 320, 300, 6); fs('#fbf7ee', 3); rr(-160, -150, 320, 50, 6); fs('#3a3f4a', 3); txt(0, -125, month, 30, '#fff');
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const n = r * 7 + c + 1; if (n > 31) continue; txt(-135 + c * 45, -75 + r * 48, String(n), 20, '#555');
    if (n === circle && u > 0) { X.beginPath(); X.ellipse(-135 + c * 45, -75 + r * 48, 22, 18, 0, 0, Math.PI * 2 * clamp(u)); X.lineWidth = 4; X.strokeStyle = '#c0392b'; X.stroke(); } } X.restore(); }
function receipt(x, y, s = 1, len = 1, text = '') { X.save(); X.translate(x, y); X.scale(s, s); const h = 60 + 400 * len; X.beginPath(); X.moveTo(-90, 0); X.lineTo(90, 0); X.lineTo(90, h);
  for (let i = 0; i <= 12; i++) X.lineTo(90 - i * 15, h + (i % 2 ? 8 : 0)); X.closePath(); fs('#fbfbf8', 2.5); for (let i = 0; i * 26 + 30 < h - 40; i++) line(-70, 30 + i * 26, 70 - (i % 3) * 25, 30 + i * 26, 2.5, '#b6bcc6');
  if (text && len > 0.5) txt(0, h - 30, text, 22, INK); X.restore(); }
function padlock(x, y, s = 1, shut = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.arc(0, -30 - (1 - shut) * 24, 34, Math.PI, 0); X.lineWidth = 14; X.strokeStyle = '#8a8f97'; X.stroke(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  rr(-50, -30, 100, 80, 10); fs('#d4a637', 3.5); circ(0, 0, 10); fs(INK, 0); rr(-4, 0, 8, 24, 2); fs(INK, 0); X.restore(); }
function tv(x, y, w, h, draw) { rr(x - 10, y - 10, w + 20, h + 20, 10); fs('#22252c', 3); X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); X.fillStyle = '#0d1117'; X.fillRect(x, y, w, h); if (draw) draw(x, y, w, h); X.restore(); }
function phoneScreen(x, y, s = 1, draw) { X.save(); X.translate(x, y); X.scale(s, s); rr(-120, -220, 240, 440, 30); fs('#16181d', 4); X.save(); rr(-104, -190, 208, 380, 8); X.fillStyle = '#f7f8fa'; X.fill(); X.clip(); if (draw) draw(-104, -190, 208, 380); X.restore(); rr(-30, -206, 60, 8, 4); X.fillStyle = '#333'; X.fill(); X.restore(); }
function boxCarry(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-44, -34, 88, 64, 4); fs('#c49a62', 3); line(-44, -20, 44, -20, 2, '#8a6a3a'); rr(-14, -34, 28, 10, 2); fs('#e7d3ae', 2); X.restore(); }
// a chain of labelled tags in a row (the supplier chain, the history string). labels: strings; u 0..1 reveals them left to right
function chain(x, y, n, s = 1, labels = [], u = 1) { for (let i = 0; i < n; i++) { const xx = x + i * 150 * s; if (i) line(xx - 150 * s + 50 * s, y, xx - 50 * s, y, 4 * s, '#6b5a3a'); if (u * n < i) continue; priceTag(xx, y + 60 * s, 0.7 * s, labels[i] || '', 0, '#f6e7b8', 60); } }

// the framed safety pledge on the office wall (a4_rsp: taken down, a longer one hung; a5_open: its words fade). lines: array of strings; fade 0..1; long = taller frame
function pledgeFrame(x, y, s = 1, lines = ['OUR SAFETY PLEDGE', 'NO TRAINING WITHOUT', 'SAFEGUARDS FIRST'], fade = 0, long = 0) { X.save(); X.translate(x, y); X.scale(s, s); const h = 220 + long * 140;
  rr(-150, -h / 2, 300, h, 6); fs('#8a6a3a', 5); rr(-132, -h / 2 + 18, 264, h - 36, 3); fs('#fbf7ee', 3); X.globalAlpha = 1 - 0.8 * clamp(fade);
  lines.forEach((l, i) => txt(0, -h / 2 + 50 + i * 36, l, i === 0 ? 26 : 22, i === 0 ? '#7a2a1f' : INK)); if (long) for (let i = 0; i < 6; i++) line(-110, -h / 2 + 50 + lines.length * 36 + i * 22, 110 - (i % 2) * 40, -h / 2 + 50 + lines.length * 36 + i * 22, 3, '#9aa3ad');
  X.restore(); }
// a flat cart stacked with cash (the FTX estate's sale, 2024; returns in end_ftx). label e.g. '~$1.3 BILLION'
function cashCart(x, y, s = 1, label = '') { X.save(); X.translate(x, y); X.scale(s, s); rr(-140, -40, 280, 24, 4); fs('#7d848f', 3); for (const k of [-100, 100]) { circ(k, -6, 16); fs('#2b2f3a', 3); }
  line(130, -40, 170, -150, 6, '#7d848f'); for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - (r > 1 ? 1 : 0); c++) { rr(-120 + c * 62 + r * 12, -66 - r * 26, 58, 26, 3); fs('#7fb069', 2.5); rr(-100 + c * 62 + r * 12, -66 - r * 26, 16, 26, 0); fs('#e8e2d3', 1.5); }
  if (label) txt(0, -200, label, 34, INK); X.restore(); }

// ---------- places ----------
function sky(top, bot) { const g = X.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, top); g.addColorStop(1, bot); X.fillStyle = g; X.fillRect(-200, -200, 1680, 1120); }
function wallRoom(wall, floor, fy = 600) { X.fillStyle = wall; X.fillRect(-200, -200, 1680, fy + 200); X.fillStyle = floor; X.fillRect(-200, fy, 1680, 520); line(-200, fy, 1480, fy, 3); }
const LAB = { floor: 600, desk1: [405, 330], desk2: [775, 330], win: [214, 60, 793, 240], lamp: [880, 372] };   // desk1/desk2 = the two monitors; lamp = the desk lamp's base
const OFFICE = { floor: 610, deskL: [180, 395], deskR: [1080, 395], win: [150, 92, 860, 280] };
const BOARD = { table: 410, chairs: [[440, 300], [560, 300], [690, 270], [860, 300], [985, 300]] };
const TRADE = { board: [328, 66, 764, 156], floor: 600, bell: [178, 214] };
const NEWS = { tv: [[277, 109, 170, 104], [461, 109, 166, 104], [644, 109, 168, 104], [828, 109, 170, 104]], floor: 600 };   // 25 Nov: measured on the newsroom plate (the old boxes sat above the painted TVs)
const TOWER = { glass: [640, 515], board: [470, 120, 340, 120], screen: [300, 290, 680, 100] };   // glass = the sticker spot on the ground-floor glass
const COURT = { bench: [640, 330], judge: [640, 385], judgeS: 0.9, floor: 600 };   // seat the judge at COURT.judge, s COURT.judgeS (rise 0), then courtBench() (a3_ruling's seat)
const PENT = { table: 470, flags: [920, 1180] };
const STUDIO = { desk: [640, 520] };
function labBoard(x, y, w, h, draw) { whiteboard(x, y, w, h, draw); }
function newsTV(i, draw) { const [x, y, w, h] = NEWS.tv[i]; X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); X.fillStyle = '#0d1117'; X.fillRect(x, y, w, h); if (draw) draw(x, y, w, h); X.restore(); }
function tradeBoard(text, u = 1, o = {}) { const [x, y, w, h] = TRADE.board; X.save(); X.beginPath(); X.rect(x + 6, y + 6, w - 12, h - 12); X.clip(); X.fillStyle = '#0c0f14'; X.fillRect(x, y, w, h);
  if (o.ticker !== false) { const off = (o.t || 0) * 50 % 300; for (let i = 0; i < 6; i++) txt(x + w - off - 60 + i * 150 - 300, y + h - 22, ['ANT', 'MKT', 'IDX', 'TECH', 'BOND', 'USD'][i] + (i % 2 ? ' ▼' : ' ▲'), 20, i % 2 ? '#ff7b7b' : '#7bed9f'); }
  if (o.label) txt(x + w / 2, y + 26, o.label, 22, '#9aa3ad');
  flipText(x + w / 2, y + h / 2 - (o.ticker === false ? 0 : 8), text, u, o.size || 64, o.col || GOLD, '#151922'); X.restore(); }
function towerBoard(text, u = 1, col = GOLD) { const [x, y, w, h] = TOWER.board; rr(x - 8, y - 8, w + 16, h + 16, 8); fs('#2b2f3a', 3); X.fillStyle = '#0c0f14'; X.fillRect(x, y, w, h); txt(x + w / 2, y + 18, 'ANT', 22, '#9aa3ad'); flipText(x + w / 2, y + h / 2 + 12, text, u, 60, col, '#151922'); }
function officeDoor(x, y, s = 1, shut = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-120, -330, 240, 330, 4); fs('#d8d4cc', 4); rr(-96, -300, 192, 300, 3); fs('#6b5a4a', 3); if (shut < 1) { rr(-96, -300, 192 * shut, 300, 3); fs('#7d6a58', 3); } circ(70, -150, 8); fs(GOLD, 2.5); X.restore(); }
function towerSet(t, mood) {
  const M = { day: ['#7fb8e8', '#cfe6f5', 0], dusk: ['#2b2a55', '#e88a5a', 0.45], night: ['#0b1026', '#25305a', 0.8], dawn: ['#41507a', '#f2b38a', 0.35], grey: ['#8d97a3', '#c3c9d0', 0.15] }[mood] || ['#7fb8e8', '#cfe6f5', 0];
  sky(M[0], M[1]);
  for (let i = 0; i < 9; i++) { const bx = -80 + i * 170, bh = 260 + rnd(i * 5) * 260; rr(bx, 640 - bh, 150, bh + 80, 2); fs(M[2] > 0.5 ? '#1f2740' : '#8fa1b8', 2.5);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) { if (rnd(i * 31 + r * 7 + c) > 0.55) { rr(bx + 14 + c * 34, 660 - bh + r * 30, 18, 14, 2); X.fillStyle = M[2] > 0.3 ? 'rgba(255,215,120,.85)' : 'rgba(255,255,255,.35)'; X.fill(); } } }
  for (const [bx, by, bw, bh, c] of [[40, 230, 200, 120, '#e8b33a'], [1030, 200, 210, 140, '#4fb0c6'], [60, 400, 170, 90, '#c0504d'], [1060, 380, 180, 100, '#7a5cff']]) { rr(bx, by, bw, bh, 6); fs(c, 3.5); glow(bx + bw / 2, by + bh / 2, bw, 'rgba(255,255,255,A)', 0.08 + M[2] * 0.12); rr(bx + 14, by + 14, bw * 0.5, 14, 4); X.fillStyle = 'rgba(255,255,255,.6)'; X.fill(); rr(bx + 14, by + 36, bw * 0.7, 10, 4); X.fill(); }
  // the tower: a tall glass block with a curved screen wrapped round its base and the price board above
  rr(330, -120, 620, 900, 6); fs(M[2] > 0.5 ? '#26324f' : '#5d7896', 4); for (let i = 0; i < 9; i++) line(330 + i * 69, -120, 330 + i * 69, 780, 2, 'rgba(255,255,255,.18)');
  for (let r = 0; r < 10; r++) line(330, -100 + r * 70, 950, -100 + r * 70, 2, 'rgba(255,255,255,.12)');
  const [sx, sy, sw, sh] = TOWER.screen; X.save(); X.beginPath(); X.moveTo(sx - 40, sy); X.quadraticCurveTo(640, sy - 34, sx + sw + 40, sy); X.lineTo(sx + sw + 40, sy + sh); X.quadraticCurveTo(640, sy + sh - 34, sx - 40, sy + sh); X.closePath(); fs('#0e1220', 4); X.clip();
  const off = t * 90 % 400; for (let i = 0; i < 6; i++) { const xx = sx - 40 + i * 200 - off + 200; txt(xx, sy + sh / 2 - 6, ['ANT ▲', 'TECH', 'NASDAQ', 'IPO', 'ANT', 'MKT ▲'][i], 34, i % 2 ? '#ffffff' : '#7bed9f'); }
  X.restore(); glow(640, sy + sh / 2, 420, 'rgba(120,200,255,A)', 0.12 + M[2] * 0.15);
  towerBoard('', 1); X.fillStyle = '#3a3f4a'; X.fillRect(-200, 640, 1680, 300); line(-200, 640, 1480, 640, 3); rr(-200, 600, 1680, 40, 0); fs('#6b7280', 3);
  for (let i = 0; i < 7; i++) { rr(400 + i * 72, 440, 60, 160, 3); fs(M[2] > 0.5 ? 'rgba(255,220,150,.35)' : 'rgba(200,230,255,.45)', 2.5); }   // ground-floor glass doors
}
function cryptoSet(t, o = {}) { const dark = o.dark || 0, red = o.red || 0;
  wallRoom(lerpCol('#1a1d2e', '#0b0c12', dark), lerpCol('#2a2440', '#121217', dark), 600);
  for (let i = 0; i < 4; i++) { const x = 60 + i * 300; rr(x, 70, 260, 170, 8); fs('#0a0b10', 4);
    if (dark < 0.99) { X.save(); X.globalAlpha = 1 - dark; X.beginPath(); X.rect(x + 8, 78, 244, 154); X.clip(); const isRed = red * 4 > i; X.fillStyle = isRed ? '#2a0f14' : '#0f1f1a'; X.fillRect(x, 70, 260, 170);
      X.beginPath(); for (let k = 0; k <= 12; k++) { const yy = isRed ? 110 + k * k * 0.75 + Math.sin(k * 1.7 + i) * 6 : 215 - k * 8 + Math.sin(k * 1.7 + i + t) * 8; k ? X.lineTo(x + 14 + k * 19.5, yy) : X.moveTo(x + 14, yy); }
      X.lineWidth = 5; X.strokeStyle = isRed ? '#ff4d5e' : '#2ee6a6'; X.stroke(); if (i < 3) txt(x + 40, 96, ['COIN', 'TOKEN', 'COIN', 'TOKEN'][i] + (isRed ? ' ▼' : ' ▲'), 20, isRed ? '#ff7b7b' : '#7bed9f', 'left'); X.restore();
      glow(x + 130, 155, 220, isRed ? 'rgba(255,60,80,A)' : 'rgba(60,255,180,A)', 0.14 * (1 - dark)); } }
  rr(-200, 270, 1680, 14, 0); fs(lerpCol('#7b5cff', '#2a2440', dark), 0);
  if (!dark) glow(640, 277, 700, 'rgba(140,100,255,A)', 0.12);
  for (const x of [180, 640, 1100]) { rr(x - 170, 430, 340, 22, 6); fs('#e9e6f2', 3); rr(x - 150, 452, 300, 150, 4); fs(lerpCol('#3a3550', '#1b1a22', dark), 3);
    monitor(x - 70, 340, 140, 86, dark > 0.5 ? '#050507' : '#14202a', dark > 0.5 ? null : (mx, my, mw, mh) => { line(mx + 8, my + mh - 12, mx + mw - 8, my + 14, 4, '#2ee6a6'); }); }
}
function lerpCol(a, b, u) { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), m = (s) => [(s >> 16) & 255, (s >> 8) & 255, s & 255], pa = m(A), pb = m(B); return '#' + pa.map((v, i) => Math.round(lerp(v, pb[i], clamp(u))).toString(16).padStart(2, '0')).join(''); }
function courtSet(t) { wallRoom('#8a5a3a', '#5b3a26', 600); for (let i = 0; i < 9; i++) { rr(-40 + i * 160, 60, 140, 400, 4); fs('#9b6a45', 3); } rr(-200, 460, 1680, 20, 0); fs('#6b4228', 3);
  rr(330, 60, 620, 90, 8); fs('#6b4228', 3); circ(640, 105, 34); fs('#c9a24a', 3); txt(640, 105, '⚖', 34, '#6b4228', 'center', 'sans-serif');
  for (const x of [120, 1160]) { line(x, 470, x, 150, 4, '#5a3a22'); X.save(); X.translate(x, 150); poly([[0, 0], [70 * (x < 640 ? 1 : -1), 10], [70 * (x < 640 ? 1 : -1), 90], [0, 80]]); fs(x < 640 ? '#3c5a8a' : '#8a3c3c', 3); X.restore(); }
  for (const x0 of [60, 840]) { rr(x0, 540, 380, 20, 5); fs('#7d4f30', 3); rr(x0 + 20, 560, 340, 60, 4); fs('#6b4228', 3); } }
// the judge's bench FRONT: draw it AFTER a seated judge (P(.., {x: 640, y: 385, s: 0.9, rise: 0})) so the judge sits behind it
function courtBench() { rr(380, 300, 520, 200, 6); fs('#6b4228', 4); rr(360, 288, 560, 26, 6); fs('#7d4f30', 3.5); circ(640, 400, 30); fs('#c9a24a', 3); }
function pentagonSet(t) { wallRoom('#aeb4bc', '#6b7079', 600); rr(-200, 60, 1680, 14, 0); fs('#8f959e', 0); for (let i = 0; i < 6; i++) { rr(-60 + i * 260, 120, 200, 240, 4); fs('#c4c9cf', 3); }
  for (let i = 0; i < 4; i++) { const x = 980 + i * 70; line(x, 560, x, 230, 5, '#c9a24a'); X.save(); X.translate(x, 236); const w = Math.sin(t * 2 + i) * 5; poly([[0, 0], [52, 8 + w], [52, 82 + w], [0, 74]]); fs(['#3c5a8a', '#8a3c3c', '#3c5a8a', '#e8e8e8'][i], 3); X.restore(); }
  pentTable(); }
// the long table: BG.pentagon draws it; to seat people BEHIND it use seated(list, pentTable) (people at y ~ 560, rise 0)
function pentTable() { rr(100, PENT.table, 1080, 30, 8); fs('#5d4a3a', 3.5); rr(140, PENT.table + 30, 1000, 130, 4); fs('#4a3a2e', 3); }
function corridorSet(t) { sky('#9aa1aa', '#7a8089'); X.fillStyle = '#6d727b'; poly([[-200, 720], [1480, 720], [760, 380], [520, 380]]); X.fill(); X.fillStyle = '#b8bec6'; poly([[-200, -100], [520, 140], [520, 380], [-200, 720]]); X.fill(); poly([[1480, -100], [760, 140], [760, 380], [1480, 720]]); X.fill();
  rr(520, 140, 240, 240, 0); fs('#8b919a', 3); for (let i = 0; i < 5; i++) { const k = i / 5, xl = lerp(-100, 500, k), xr = lerp(1380, 780, k), yt = lerp(40, 160, k), yb = lerp(640, 370, k); line(xl, yt, xl, yb, 3, '#8b919a'); line(xr, yt, xr, yb, 3, '#8b919a');
    X.save(); X.translate(xl + 30, yt + (yb - yt) * 0.25); const s = lerp(1, 0.3, k); X.scale(s, s); poly([[0, 0], [60, 8], [60, 90], [0, 82]]); fs(i % 2 ? '#8a3c3c' : '#3c5a8a', 3); X.restore(); }
  for (let i = 0; i < 6; i++) { const k = i / 6; rr(lerp(380, 600, k), lerp(20, 135, k), lerp(520, 80, k), 8, 3); X.fillStyle = 'rgba(255,255,240,.9)'; X.fill(); } }
function studioSet(t) { wallRoom('#3b3346', '#2a2430', 600); for (let r = 0; r < 4; r++) for (let c = 0; c < 18; c++) { rr(-40 + c * 76, 40 + r * 70, 70, 64, 2); fs(r % 2 === c % 2 ? '#463d52' : '#4f4560', 0); }
  for (let i = 0; i < 4; i++) { const x = 200 + i * 300; rr(x - 70, 330, 140, 150, 4); fs('#6b5a3a', 3); circ(x, 405, 52); fs('#e8c34a', 3); circ(x, 405, 12); fs('#3b3346', 2); }
  rr(240, 470, 800, 60, 8); fs('#2b2f3a', 3.5); for (let i = 0; i < 24; i++) { const x = 270 + i * 31; line(x, 482, x, 518, 3, '#555'); rr(x - 6, 488 + Math.abs(Math.sin(t * 2 + i)) * 20, 12, 8, 2); fs('#ddd', 1.5); }
  rr(280, 530, 720, 90, 4); fs('#22252c', 3); glow(640, 300, 500, 'rgba(255,180,90,A)', 0.08); }
function forumSet(t) { wallRoom('#e9ecf1', '#c9d1d8', 640); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) forumPost(40 + c * 245 + (r % 2) * 20, 30 + r * 150, 220, 'user_' + (r * 5 + c + 11), 2, Math.floor(40 + rnd(r * 5 + c) * 900 + t * (3 + c))); }
function forumPost(x, y, w, user = 'user', lines = 2, votes = 0) { rr(x, y, w, 130, 8); fs('#ffffff', 2.5); txt(x + 54, y + 22, user, 16, '#7a8494', 'left', 'Hand');
  X.fillStyle = '#ff7a45'; poly([[x + 24, y + 30], [x + 36, y + 46], [x + 12, y + 46]]); X.fill(); txt(x + 24, y + 62, String(votes), 15, '#ff7a45'); for (let i = 0; i < lines + 1; i++) line(x + 54, y + 52 + i * 22, x + w - 18 - (i % 2) * 40, y + 52 + i * 22, 4, '#c6ccd6'); }
function mapsSet(kind, t = 0) { sky('#bfe0f0', '#dcefff'); const land = '#cfe3b4', st = '#6e8f5a';
  if (kind === 'caribbean') { X.fillStyle = land; poly([[-200, 520], [300, 470], [520, 520], [700, 480], [980, 540], [1480, 500], [1480, 920], [-200, 920]]); fs(land, 3);
    poly([[-200, -100], [380, -100], [420, 80], [260, 140], [80, 120], [-200, 160]]); fs(land, 3); ell(760, 250, 150, 30, -0.1); fs(land, 3); ell(980, 300, 60, 18); fs(land, 3); ell(1080, 340, 34, 12); fs(land, 3);
    X.save(); X.globalAlpha = 0.5; txt(640, 380, 'CARIBBEAN SEA', 30, '#4a7fa0'); X.restore(); }
  else if (kind === 'gulf') { poly([[-200, 300], [200, 260], [420, 330], [560, 470], [700, 520], [900, 470], [1480, 380], [1480, 920], [-200, 920]]); fs(land, 3); poly([[300, -100], [1480, -100], [1480, 240], [1000, 300], [820, 230], [700, 150], [520, 60], [360, 40]]); fs(land, 3);
    X.save(); X.globalAlpha = 0.5; txt(760, 340, 'THE GULF', 30, '#4a7fa0'); X.restore(); }
  else { for (const [x, y, a, b] of [[250, 280, 190, 120], [330, 520, 90, 140], [660, 250, 120, 90], [700, 470, 100, 140], [980, 300, 230, 130], [1120, 560, 90, 50]]) { ell(x, y, a, b); fs(land, 3); } } }
// the Caribbean map's Venezuela outline (on the southern coast), u 0..1 draws it on; label under it
function mapVenezuela(u = 1, label = 'VENEZUELA') { const pts = [[560, 520], [640, 505], [700, 480], [800, 500], [900, 525], [960, 540], [930, 640], [800, 680], [640, 660], [570, 610]];
  X.save(); X.setLineDash([14, 10]); X.beginPath(); const n = Math.max(2, Math.round(pts.length * clamp(u))); pts.slice(0, n).forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); if (u >= 1) X.closePath(); X.lineWidth = 5; X.strokeStyle = '#c0392b'; X.stroke(); X.restore();
  if (u >= 1) txt(760, 590, label, 30, '#7a2a1f'); }
const BG = {
  lab(t) { plBg('openai_office', 1, 640, 360, 0, 0, 640, 360, 'brightness(0.42) saturate(0.65)'); X.save(); X.globalAlpha = 0.55; X.fillStyle = '#0b1430'; const [wx, wy, ww, wh] = LAB.win; X.fillRect(wx, wy, ww, wh); X.restore();
    { const [wx, wy, ww, wh] = LAB.win; for (let i = 0; i < 40; i++) { circ(wx + rnd(i) * ww, wy + wh * 0.55 + rnd(i + 50) * wh * 0.4, 2); X.fillStyle = 'rgba(255,220,140,.8)'; X.fill(); } }
    for (const [x, y] of [LAB.desk1, LAB.desk2]) { rr(x - 34, y - 26, 68, 42, 3); X.fillStyle = 'rgba(150,210,255,.75)'; X.fill(); glow(x, y - 10, 130, 'rgba(120,190,255,A)', 0.35 + 0.05 * Math.sin(t * 3 + x)); }
    deskLamp(LAB.lamp[0], LAB.lamp[1], 0.55, 1, -1); glow(LAB.lamp[0] - 20, LAB.lamp[1] - 30, 150, 'rgba(255,210,120,A)', 0.45); },
  office(t, o = {}) { if (o.night) { plBg('open_office', 1, 640, 360, 0, 0, 640, 360, 'brightness(0.45) saturate(0.7)'); X.save(); X.globalAlpha = 0.6; X.fillStyle = '#0b1430'; const [wx, wy, ww, wh] = OFFICE.win; X.fillRect(wx, wy, ww, wh); X.restore(); glow(170, 340, 140, 'rgba(120,190,255,A)', 0.3); glow(1100, 340, 140, 'rgba(120,190,255,A)', 0.3); }
    else plBg('open_office'); },
  boardroom(t) { plBg('boardroom'); },
  trading(t) { plBg('exchange_floor'); tradeBoard('', 1, { t }); },
  wallst(t) { plBg('wall_street'); },
  servers(t) { plBg('server_hall'); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const k = i < 3 ? -1 : 1, d = (i % 3) + r * 2, x = 640 + k * (190 + d * 65), y = 210 + d * 45;
    if (Math.sin(t * 6 + i * 2 + r) > 0.2) { circ(x, y, 4); X.fillStyle = '#5fd0ff'; X.fill(); } } },
  newsdesk(t) { plBg('newsroom'); },
  sfstreet(t) { plBg('city_crowd'); },
  tower(t, o = {}) { towerSet(t, o.mood || 'day'); },
  crypto(t, o = {}) { cryptoSet(t, o); },
  court(t) { courtSet(t); },
  pentagon(t) { pentagonSet(t); },
  corridor(t) { corridorSet(t); },
  studio(t) { studioSet(t); },
  forum(t) { forumSet(t); },
  maps(kind, t) { mapsSet(kind, t); },
};

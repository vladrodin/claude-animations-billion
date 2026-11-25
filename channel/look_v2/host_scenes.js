// The nine host stills: per style a host set, a story scene with the host in it, and a 12-expression sheet.
const SHEET = [['smirk', 'hips'], ['grin', 'thumbs'], ['excited', 'cheer'], ['shocked', 'whoa'], ['deadpan', 'crossed'], ['cringe', 'cringe'],
  ['confused', 'shrug'], ['thinking', 'chin'], ['fedup', 'hips'], ['laughing', 'clap'], ['sympathetic', 'chest'], ['whisper', 'whisper']];
const LABEL = { fedup: 'FED UP' };
const host = o => hostParts(o);

// ===== A  BOLD INK =====
function sceneA1() { const c = X;
  c.fillStyle = PA.teal; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) bshape(c, cc => rrect(cc, 40 + i * 275, 60, 235, 690, 20), PA.tealL, 5);
  bshape(c, cc => cc.rect(-10, 790, W + 20, 300), PA.apricot, 8);
  c.save(); c.globalAlpha = 0.3; c.strokeStyle = PA.ink; c.lineWidth = 4; for (const y of [850, 925, 1015]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore();
  // shelf of props (right wall)
  for (const bx of [1290, 1730]) bshape(c, cc => { cc.moveTo(bx, 496); cc.lineTo(bx + 40, 496); cc.lineTo(bx, 560); cc.closePath(); }, '#C9824F', 5);
  bshape(c, cc => rrect(cc, 1220, 470, 600, 28, 6), '#D9935F', 6);
  bshape(c, cc => { cc.moveTo(1262, 392); cc.lineTo(1352, 392); cc.lineTo(1340, 470); cc.lineTo(1274, 470); cc.closePath(); }, PA.tomato, 6);
  for (const [lx, ly, a] of [[1290, 350, -0.5], [1325, 340, 0.4], [1307, 320, 0]]) bshape(c, cc => cc.ellipse(lx, ly, 20, 46, a, 0, 7), PA.sage, 5);
  bshape(c, cc => { cc.ellipse(1470, 422, 66, 46, 0, 0, 7); }, '#F4A7A0', 6);
  for (const lx of [1430, 1500]) bshape(c, cc => rrect(cc, lx, 450, 22, 20, 5), '#F4A7A0', 5);
  bshape(c, cc => { cc.moveTo(1440, 384); cc.lineTo(1452, 352); cc.lineTo(1470, 380); }, '#F4A7A0', 5);
  bshape(c, cc => cc.ellipse(1534, 424, 14, 18, 0, 0, 7), '#F08F88', 5);
  bshape(c, cc => { cc.moveTo(1448, 394); cc.lineTo(1488, 394); }, null, 5); c.fillStyle = PA.ink; c.beginPath(); c.arc(1508, 412, 5, 0, 7); c.fill();
  for (let i = 0; i < 4; i++) bshape(c, cc => rrect(cc, 1584 + i * 3, 450 - i * 18, 130, 20, 4), PA.sage, 5);
  bshape(c, cc => cc.rect(1636, 396, 24, 74), PA.butter, 5);
  bshape(c, cc => { cc.moveTo(1748, 380); cc.lineTo(1808, 380); cc.quadraticCurveTo(1806, 430, 1778, 434); cc.quadraticCurveTo(1750, 430, 1748, 380); cc.closePath(); cc.rect(1770, 432, 16, 18); cc.rect(1754, 450, 48, 20); }, PA.butter, 5);
  // framed sketch + plant + side table (left)
  bshape(c, cc => rrect(cc, 1300, 580, 300, 190, 10), PA.butter, 7); bshape(c, cc => cc.rect(1322, 602, 256, 146), PA.cream, 4);
  bshape(c, cc => { cc.moveTo(1322, 748); cc.quadraticCurveTo(1420, 660, 1500, 720); cc.quadraticCurveTo(1540, 690, 1578, 710); cc.lineTo(1578, 748); cc.closePath(); }, PA.sage, 4);
  bshape(c, cc => cc.arc(1520, 646, 22, 0, 7), PA.tomato, 4);
  bshape(c, cc => { cc.moveTo(140, 760); cc.lineTo(260, 760); cc.lineTo(244, 880); cc.lineTo(156, 880); cc.closePath(); }, PA.plum, 6);
  for (const [lx, ly, a] of [[170, 650, -0.5], [230, 640, 0.5], [200, 600, 0], [150, 700, -1], [250, 700, 1]]) bshape(c, cc => cc.ellipse(lx, ly, 28, 74, a, 0, 7), PA.sage, 5);
  bshape(c, cc => rrect(cc, 360, 720, 170, 22, 6), '#D9935F', 6); bshape(c, cc => { cc.rect(380, 742, 16, 130); cc.rect(494, 742, 16, 130); }, '#C9824F', 5);
  bshape(c, cc => rrect(cc, 420, 672, 44, 50, 8), PA.cream, 5);
  bshape(c, cc => cc.ellipse(800, 905, 330, 50, 0, 0, 7), PA.plum, 6);
  shadowE(c, 800, 898, 170, 22, 0.3);
  paintFig(c, host({ x: 800, y: 895, H: 600, expr: 'grin', pose: 'wave', look: 0.5 }), PA, 'bold', { light: [-1, -0.6] });
  chapterA(c, 'PART 1', 'THE $40,000 IDEA');
  clickerA(c, '$40,000'); subtitle(c, "Hey guys! Let's talk about $40,000.");
}
function chapterA(c, small, big) { c.save(); c.translate(80, 80); c.rotate(-0.04); c.font = '66px Anton'; const w = c.measureText(big).width + 64;
  c.fillStyle = PA.ink; c.beginPath(); rrect(c, 12, 12, w, 140, 16); c.fill(); bshape(c, cc => rrect(cc, 0, 0, w, 140, 16), PA.butter, 7);
  c.font = '30px Anton'; c.fillStyle = PA.tomato; c.letterSpacing = '4px'; c.fillText(small, 32, 48); c.letterSpacing = '1px'; c.font = '66px Anton'; c.fillStyle = PA.ink; c.fillText(big, 32, 120); c.restore(); }
function sceneA2() { const c = X;
  c.fillStyle = PA.apricot; c.fillRect(0, 0, W, H); bshape(c, cc => cc.rect(-10, 760, W + 20, 330), '#C9895E', 8);
  bshape(c, cc => rrect(cc, 150, 120, 400, 350, 10), PA.cream, 8); bshape(c, cc => cc.rect(176, 146, 348, 298), '#8CC7C4', 5);
  bshape(c, cc => { cc.moveTo(350, 146); cc.lineTo(350, 444); cc.moveTo(176, 295); cc.lineTo(524, 295); }, null, 7);
  bshape(c, cc => { cc.moveTo(176, 444); cc.lineTo(176, 380); cc.lineTo(230, 330); cc.lineTo(290, 380); cc.lineTo(330, 350); cc.lineTo(350, 370); cc.lineTo(350, 444); cc.closePath(); }, PA.teal, 4);
  bshape(c, cc => rrect(cc, 640, 110, 540, 340, 10), '#FFFFFF', 8);
  c.save(); c.strokeStyle = '#3F7A7A'; c.lineWidth = 5; c.lineCap = 'round';
  for (const [x, y, w] of [[680, 160, 200], [680, 200, 140], [680, 240, 170]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); }
  c.strokeStyle = PA.tomato; c.strokeRect(940, 150, 90, 70); c.beginPath(); c.arc(1110, 190, 40, 0, 7); c.stroke(); c.beginPath(); c.moveTo(1030, 185); c.lineTo(1070, 190); c.stroke();
  c.strokeStyle = PA.plum; c.beginPath(); c.moveTo(700, 380); c.quadraticCurveTo(800, 300, 900, 390); c.quadraticCurveTo(980, 440, 1100, 360); c.stroke(); c.restore();
  for (let i = 0; i < 3; i++) bshape(c, cc => rrect(cc, 1330 + (i % 2) * 30, 830 - i * 110, 200, 110, 6), '#D9A465', 6);
  const fx = 880, FH = 520, F = figParts({ model: 'cartoon', x: fx, y: 960, H: FH, f: 1, P: [1110, 690] });
  paintFig(c, F, PA, 'bold', { light: [-1, -0.6], band: 0.16 });
  bshape(c, cc => { cc.moveTo(1060, 684); cc.lineTo(1215, 684); cc.lineTo(1215, 694); cc.lineTo(1060, 694); cc.closePath(); }, '#9AA3AE', 5);
  bshape(c, cc => { cc.moveTo(1205, 690); cc.lineTo(1240, 560); cc.lineTo(1252, 563); cc.lineTo(1218, 692); cc.closePath(); }, '#9AA3AE', 5);
  bshape(c, cc => cc.rect(480, 694, 900, 400), PA.plum, 8); bshape(c, cc => rrect(cc, 466, 680, 928, 30, 8), '#84506F', 7);
  for (const mx of [560, 620]) bshape(c, cc => { cc.rect(mx, 626, 44, 54); cc.moveTo(mx + 44, 640); cc.arc(mx + 52, 653, 13, -1.3, 1.3); }, PA.cream, 5);
  // the host pops in from the right edge
  c.save(); bshape(c, cc => { for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, rr = i % 2 ? 190 : 260; i ? cc.lineTo(1600 + Math.cos(a) * rr, 640 + Math.sin(a) * rr) : cc.moveTo(1600 + rr, 640); } cc.closePath(); }, PA.butter, 7); c.restore();
  const Hh = host({ x: 1700, y: 1190, H: 720, expr: 'deadpan', pose: 'crossed', look: -0.6 }); Hh.T.rot = -0.12;
  paintFig(c, Hh, PA, 'bold', { light: [-1, -0.6] });
  clickerA(c, '$40,000'); subtitle(c, '7 people. 1 tiny office.');
}
function sheet(mode) { const c = X, pal = { bold: PA, marker: PB, lit: PC }[mode];
  if (mode === 'bold') { c.fillStyle = PA.teal; c.fillRect(0, 0, W, H); }
  else if (mode === 'marker') paperB(c, 4);
  else { c.fillStyle = PC.teal; c.fillRect(0, 0, W, H); grain(c, 30000, 'rgba(0,0,0,0.06)', 3, 1.4); }
  SHEET.forEach(([e, p], i) => { const col = i % 6, row = Math.floor(i / 6), cx = 160 + col * 320, fy = row ? 1000 : 470, x0 = cx - 150, y0 = fy - 430, cw = 300, ch = 500;
    if (mode === 'bold') bshape(c, cc => rrect(cc, x0, y0, cw, ch, 22), PA.cream, 6);
    else if (mode === 'marker') mshape(c, cc => cc.ellipse(cx, fy - 160, 118, 168, 0, 0, 7), [PB.mint, PB.lavender, PB.marigold, PB.coral][i % 4], { line: false, seed: i });
    else { c.save(); c.beginPath(); rrect(c, x0, y0, cw, ch, 10); c.fillStyle = PC.cream; c.fill(); c.lineWidth = 8; c.strokeStyle = PC.walnut; c.stroke(); c.lineWidth = 2; c.strokeStyle = PC.brass; c.beginPath(); rrect(c, x0 + 8, y0 + 8, cw - 16, ch - 16, 6); c.stroke(); c.restore(); }
    shadowE(c, cx, fy, 80, 12, mode === 'marker' ? 0.12 : 0.18);
    paintFig(c, host({ x: cx, y: fy - 10, H: 330, expr: e, pose: p, look: 0.3 }), pal, mode, { light: mode === 'lit' ? [-1, -0.5] : [-1, -0.6], seed: i + 2 });
    const lab = LABEL[e] || e.toUpperCase();
    if (mode === 'marker') mtext(c, lab.toLowerCase(), cx, fy + 52, 40, null, { seed: i });
    else { c.save(); c.textAlign = 'center'; c.font = mode === 'bold' ? '34px Anton' : '700 30px "EB Garamond"'; c.letterSpacing = mode === 'bold' ? '2px' : '4px'; c.fillStyle = mode === 'bold' ? PA.ink : PC.walnutD; c.fillText(lab, cx, fy + 46); c.restore(); }
  });
}
// ===== B  MARKER SKETCHBOOK =====
function spiral(c) { for (let x = 80; x < W; x += 64) { c.save(); c.strokeStyle = '#8A8A92'; c.lineWidth = 5; c.beginPath(); c.ellipse(x, 10, 12, 22, 0, 0, 7); c.stroke(); c.restore(); } }
function sceneB1() { const c = X; paperB(c, 2); spiral(c);
  for (const [sx, sy, s] of [[1590, 300, 1], [860, 250, 0.7], [1700, 760, 0.8]]) mshape(c, cc => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = (i % 2 ? 14 : 34) * s; i ? cc.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr) : cc.moveTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } cc.closePath(); }, PB.marigold, { seed: sx });
  c.save(); c.strokeStyle = PB.coral; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); const r = rng(21);
  for (let i = 0; i <= 80; i++) { const a = -2.6 + i / 80 * Math.PI * 2.15, rx = 430 + r() * 8, ry = 160 + r() * 6; const x = 1240 + Math.cos(a) * rx, y = 500 + Math.sin(a) * ry; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
  mtext(c, '$40,000', 1240, 570, 190, PB.teal, { seed: 3, lw: 6 });
  c.save(); c.globalAlpha = 0.65; c.fillStyle = PB.lavender; c.beginPath(); wobble(c, [[1040, 700], [1440, 692], [1444, 742], [1036, 750], [1040, 700]], 9, 2); c.fill(); c.restore();
  mtext(c, '= about 1 used car', 1240, 738, 54, null, { seed: 4 });
  shadowE(c, 520, 935, 150, 18, 0.12);
  paintFig(c, host({ x: 520, y: 930, H: 640, expr: 'excited', pose: 'point', look: 0.6 }), PB, 'marker', { seed: 5 });
  c.save(); c.strokeStyle = PB.ink; c.lineWidth = 4; c.lineCap = 'round'; for (const [a, b, cc2, d] of [[800, 470, 830, 450], [806, 510, 842, 508], [800, 550, 830, 568]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(cc2, d); c.stroke(); } c.restore();
  columnB(c, ['$4,000', '$40,000']); subtitle(c, 'Hey guys! How big is $40,000, really?');
}
function sceneB2() { const c = X; paperB(c, 6); spiral(c);
  mshape(c, cc => cc.rect(640, 200, 1180, 560), '#CFEBDD', { seed: 1, dx: 9 });
  mshape(c, cc => { cc.moveTo(640, 760); cc.lineTo(1820, 760); cc.lineTo(1880, 900); cc.lineTo(580, 900); cc.closePath(); }, '#E3DAF2', { seed: 2 });
  mshape(c, cc => cc.rect(720, 260, 300, 230), PB.teal, { seed: 3 }); mshape(c, cc => { cc.moveTo(870, 260); cc.lineTo(870, 490); cc.moveTo(720, 375); cc.lineTo(1020, 375); }, null, { seed: 4 });
  mshape(c, cc => cc.rect(1100, 250, 420, 250), '#FFFFFF', { seed: 5 });
  c.save(); c.strokeStyle = PB.coral; c.lineWidth = 5; c.lineCap = 'round'; for (const [x, y, w] of [[1130, 300, 180], [1130, 340, 120], [1130, 380, 150]]) { c.beginPath(); wobble(c, [[x, y], [x + w, y + 2]], x + y); c.stroke(); }
  c.strokeStyle = PB.teal; c.beginPath(); c.arc(1440, 360, 44, 0, 7); c.stroke(); c.restore();
  for (let i = 0; i < 3; i++) mshape(c, cc => cc.rect(1600 + (i % 2) * 24, 690 - i * 100, 170, 100), PB.coral, { seed: 10 + i });
  paintFig(c, host({ x: 1180, y: 900, H: 500, expr: 'thinking', pose: 'type', look: 0.2, outfit: 'hoodie', hair: 'curly' }), castPal(PB, CAST.engineer), 'marker', { seed: 8 });
  mshape(c, cc => cc.rect(860, 720, 720, 230), PB.marigold, { seed: 14 });
  mshape(c, cc => { cc.moveTo(1120, 718); cc.lineTo(1132, 640); cc.lineTo(1240, 640); cc.lineTo(1250, 718); cc.closePath(); }, '#C9CED6', { seed: 13 });
  mshape(c, cc => { cc.rect(930, 668, 40, 50); }, '#FFFFFF', { seed: 15 });
  mtext(c, "the 'office'", 1110, 120, 64, null, { seed: 6 });
  c.save(); c.strokeStyle = PB.ink; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); wobble(c, [[1260, 120], [1330, 150], [1360, 210]], 7, 1); c.stroke();
  c.beginPath(); c.moveTo(1340, 196); c.lineTo(1360, 214); c.lineTo(1374, 190); c.stroke(); c.restore();
  shadowE(c, 330, 1010, 170, 20, 0.12);
  paintFig(c, host({ x: 330, y: 1005, H: 740, expr: 'grin', pose: 'present', look: 0.6 }), PB, 'marker', { seed: 9 });
  columnB(c, ['$4,000', '$40,000']); subtitle(c, "Here's the office. Yes, that's all of it.");
}
// ===== C  STUDIO SHOW =====
function sunsetWindow(c, x, y, w, h) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#B79BC9'); g.addColorStop(0.45, '#F49A7A'); g.addColorStop(0.8, '#FFC98A'); g.addColorStop(1, '#FFE2A0'); c.fillStyle = g; c.fillRect(x, y, w, h);
  c.fillStyle = '#FFF0C0'; c.beginPath(); c.arc(x + w * 0.62, y + h * 0.7, 46, 0, 7); c.fill();
  const r = rng(5); c.fillStyle = '#9A5A6A'; for (let bx = x; bx < x + w; bx += 40 + r() * 30) { const bh = 60 + r() * 120; c.fillRect(bx, y + h - bh, 36 + r() * 20, bh); }
  c.fillStyle = '#6E3F50'; for (let bx = x - 10; bx < x + w; bx += 60 + r() * 30) { const bh = 30 + r() * 70; c.fillRect(bx, y + h - bh, 50 + r() * 20, bh); } c.restore();
  c.save(); c.lineWidth = 22; c.strokeStyle = PC.walnut; c.strokeRect(x, y, w, h); c.lineWidth = 10; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h * 0.45); c.lineTo(x + w, y + h * 0.45); c.stroke();
  c.lineWidth = 4; c.strokeStyle = PC.ink; c.strokeRect(x - 11, y - 11, w + 22, h + 22); c.restore(); }
function studioRoom(c) {
  c.fillStyle = PC.teal; c.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 90) { c.fillStyle = PC.tealD; c.fillRect(x, 0, 4, 700); }
  c.fillStyle = PC.burgundy; c.fillRect(0, 700, W, 380); c.fillStyle = PC.brass; c.fillRect(0, 696, W, 8);
  // bookshelf
  bshape(c, cc => cc.rect(40, 80, 380, 620), PC.walnut, 5, PC.ink); bshape(c, cc => cc.rect(62, 100, 336, 580), PC.walnutD, 3, PC.ink);
  const r = rng(9), cols = ['#C8962E', '#7E2E3A', '#F3E6CC', '#335A5E', '#B5662E', '#5A6B3A'];
  for (let s = 0; s < 4; s++) { const sy = 100 + s * 145; bshape(c, cc => cc.rect(62, sy + 132, 336, 13), PC.walnut, 3, PC.ink);
    let bx = 72; while (bx < 380) { const bw = 18 + r() * 22, bh = 80 + r() * 44; if (bx + bw > 390) break; bshape(c, cc => cc.rect(bx, sy + 132 - bh, bw, bh), cols[Math.floor(r() * 6)], 3, PC.ink); bx += bw + 2; } }
  sunsetWindow(c, 520, 110, 520, 420);
}
function goldenTo(ctx, opt) { const save = X; X = ctx; drawGolden(0, opt); X = save; }
function retroTV(c, x, y, w, h) {
  c.save(); c.strokeStyle = PC.ink; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + w * 0.42, y + 4); c.lineTo(x + w * 0.28, y - 120); c.moveTo(x + w * 0.46, y + 4); c.lineTo(x + w * 0.62, y - 110); c.stroke(); c.restore();
  bshape(c, cc => rrect(cc, x, y, w, h, 36), PC.walnutL, 7, PC.ink);
  c.save(); c.beginPath(); rrect(c, x, y, w, h, 36); c.clip(); c.globalAlpha = 0.18; c.strokeStyle = PC.walnutD; c.lineWidth = 3; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(x, y + 20 + i * 30); c.bezierCurveTo(x + w * 0.3, y + 10 + i * 30, x + w * 0.6, y + 40 + i * 30, x + w, y + 20 + i * 30); c.stroke(); } c.restore();
  const sx = x + 34, sy = y + 34, sw = w * 0.74, sh = h - 68;
  bshape(c, cc => rrect(cc, sx - 10, sy - 10, sw + 20, sh + 20, 30), PC.cream, 5, PC.ink);
  const G = layer(); goldenTo(G.getContext('2d'), { model: 'cartoon', sub: '', noCounter: true });
  c.save(); c.beginPath(); rrect(c, sx, sy, sw, sh, 24); c.clip(); c.drawImage(G, 160, 40, 1600, 1000, sx, sy, sw, sh);
  c.globalAlpha = 0.12; c.fillStyle = '#000'; for (let yy = sy; yy < sy + sh; yy += 5) c.fillRect(sx, yy, sw, 2);
  c.globalAlpha = 1; const g = c.createRadialGradient(sx + sw * 0.3, sy + sh * 0.2, 10, sx + sw / 2, sy + sh / 2, sw * 0.7); g.addColorStop(0, 'rgba(255,255,255,0.22)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.35)');
  c.fillStyle = g; c.fillRect(sx, sy, sw, sh); c.restore();
  const kx = x + w * 0.74 + 40 + (w - w * 0.74 - 40) / 2 - 6;
  for (const ky of [y + 80, y + 170]) { bshape(c, cc => cc.arc(kx, ky, 26, 0, 7), PC.brass, 5, PC.ink); bshape(c, cc => { cc.moveTo(kx, ky); cc.lineTo(kx + 14, ky - 16); }, null, 5, PC.ink); }
  c.save(); c.fillStyle = PC.walnutD; for (let i = 0; i < 6; i++) c.fillRect(kx - 26, y + 240 + i * 16, 52, 6); c.restore();
}
function sceneC1() { const c = X; studioRoom(c);
  bshape(c, cc => cc.rect(1250, 700, 500, 380), PC.walnutD, 6, PC.ink);
  retroTV(c, 1240, 290, 520, 410);
  const g = c.createRadialGradient(380, 640, 20, 380, 640, 620); g.addColorStop(0, 'rgba(255,214,140,0.55)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5; c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
  paintFig(c, host({ x: 820, y: 1030, H: 600, expr: 'grin', pose: 'present', look: 0.6 }), PC, 'lit', { light: [-1, -0.5] });
  // desk (covers the legs), lamp, mug, papers
  bshape(c, cc => { cc.moveTo(160, 780); cc.lineTo(1480, 780); cc.lineTo(1520, 820); cc.lineTo(120, 820); cc.closePath(); }, PC.walnutL, 6, PC.ink);
  bshape(c, cc => cc.rect(120, 820, 1400, 280), PC.walnut, 6, PC.ink); c.fillStyle = PC.brass; c.fillRect(126, 830, 1388, 8);
  for (const px of [220, 820, 1420]) bshape(c, cc => rrect(cc, px - 90, 880, 180, 160, 10), PC.walnutD, 4, PC.ink);
  for (const px of [220, 820, 1420]) bshape(c, cc => cc.arc(px, 960, 10, 0, 7), PC.brass, 3, PC.ink);
  bshape(c, cc => { cc.ellipse(360, 772, 70, 14, 0, 0, 7); }, PC.brass, 5, PC.ink); bshape(c, cc => cc.rect(352, 650, 16, 120), PC.brass, 4, PC.ink);
  bshape(c, cc => { cc.moveTo(250, 670); cc.quadraticCurveTo(250, 600, 360, 598); cc.quadraticCurveTo(470, 600, 470, 670); cc.closePath(); }, PC.shade, 6, PC.ink);
  c.save(); c.globalCompositeOperation = 'lighter'; const lg = c.createLinearGradient(0, 670, 0, 790); lg.addColorStop(0, 'rgba(255,220,150,0.5)'); lg.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = lg;
  c.beginPath(); c.moveTo(256, 670); c.lineTo(464, 670); c.lineTo(540, 790); c.lineTo(180, 790); c.closePath(); c.fill(); c.restore();
  bshape(c, cc => { cc.rect(1330, 718, 56, 62); cc.moveTo(1386, 732); cc.arc(1396, 748, 14, -1.3, 1.3); }, PC.cream, 5, PC.ink);
  for (let i = 0; i < 3; i++) bshape(c, cc => { cc.moveTo(560 + i * 6, 776 - i * 7); cc.lineTo(700 + i * 4, 770 - i * 7); cc.lineTo(712 + i * 4, 778 - i * 7); cc.lineTo(572 + i * 6, 784 - i * 7); cc.closePath(); }, '#FFFFFF', 3, PC.ink);
  const v = c.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,10,5,0.35)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  flipC(c, '$40,000'); subtitle(c, "Welcome back! Let's open the books.");
}
function sceneC2() { const c = X;
  drawGolden(0, { model: 'cartoon', noCounter: true, sub: 'In 1993, the whole company fit on 1 floor.' });
  flipC(c, '$40,000', { s: 0.86, x: 1500, y: 34 });
  // reaction corner: the host watching from his studio
  const x0 = 50, y0 = 560, w = 430, h = 340;
  c.save(); c.beginPath(); rrect(c, x0, y0, w, h, 22); c.clip(); c.fillStyle = PC.teal; c.fillRect(x0, y0, w, h);
  for (let x = x0; x < x0 + w; x += 60) { c.fillStyle = PC.tealD; c.fillRect(x, y0, 3, h); }
  bshape(c, cc => cc.rect(x0 + 300, y0 + 20, 160, 360), PC.walnut, 4, PC.ink);
  const g = c.createRadialGradient(x0 + 60, y0 + 300, 10, x0 + 60, y0 + 300, 360); g.addColorStop(0, 'rgba(255,214,140,0.45)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(x0, y0, w, h);
  paintFig(c, host({ x: x0 + 215, y: y0 + 560, H: 540, expr: 'shocked', pose: 'whoa', look: 0.5 }), PC, 'lit', { light: [-1, -0.5] });
  c.restore();
  c.save(); c.beginPath(); rrect(c, x0, y0, w, h, 22); c.lineWidth = 14; c.strokeStyle = PC.brass; c.stroke(); c.lineWidth = 4; c.strokeStyle = PC.ink; c.beginPath(); rrect(c, x0 - 7, y0 - 7, w + 14, h + 14, 26); c.stroke(); c.restore();
}
// story people: built like the host (owner 25 Nov), told apart by skin, hair and clothes
const CAST = { founder: { skin: '#F2C7A5', hair: '#6B4A2E', top: '#2E8B8B', legs: '#4A4A57' }, engineer: { skin: '#8D5A3B', hair: '#2B1E1A', top: '#8FD1B0', legs: '#4A4A57' },
  investor: { skin: '#E0A27E', hair: '#A39A92', top: '#3C4A6B', tie: '#F26B5B' }, reporter: { skin: '#F5CBA7', hair: '#8A3B22', top: '#F26B5B', legs: '#F5CBA7', shoes: '#7A2E28' },
  intern: { skin: '#C68A5E', top: '#F7B32B', legs: '#2E8B8B', hat: '#9B8BC4' }, banker: { skin: '#B87452', hair: '#1E1717', top: '#9B8BC4', tie: '#F7B32B', legs: '#3E3A52' },
  accused: { skin: '#2E2B2A', top: '#6E6A72' } };
const CASTDEF = { founder: { outfit: 'sweater', hair: 'short', glasses: true }, engineer: { outfit: 'hoodie', hair: 'curly' }, investor: { outfit: 'suit', hair: 'none', beard: true, build: 'wide' },
  reporter: { outfit: 'dress', hair: 'long', build: 'petite' }, intern: { outfit: 'tee', hair: 'cap', build: 'petite' }, banker: { outfit: 'suit', hair: 'bun' }, accused: { outfit: 'suit', faceless: true, tie: false } };
const person = (k, o) => [host({ ...CASTDEF[k], ...o }), castPal(PB, CAST[k])];
function sceneB3() { const c = X; paperB(c, 8); spiral(c);       // a full-frame story shot: the host has stepped out
  mshape(c, cc => cc.rect(80, 150, 1760, 590), '#CFEBDD', { seed: 21, dx: 9 });
  mshape(c, cc => { cc.moveTo(80, 740); cc.lineTo(1840, 740); cc.lineTo(1900, 930); cc.lineTo(20, 930); cc.closePath(); }, '#E3DAF2', { seed: 22 });
  mshape(c, cc => cc.rect(150, 230, 320, 270), PB.teal, { seed: 23 });
  c.save(); c.fillStyle = '#23706F'; for (const [bx, bw, bh] of [[160, 60, 90], [230, 50, 140], [290, 70, 70], [370, 50, 120], [420, 46, 60]]) c.fillRect(bx, 500 - bh, bw, bh); c.restore();
  mshape(c, cc => { cc.moveTo(310, 230); cc.lineTo(310, 500); cc.moveTo(150, 365); cc.lineTo(470, 365); }, null, { seed: 24 });
  mshape(c, cc => cc.rect(560, 215, 420, 260), '#FFFFFF', { seed: 25 });
  c.save(); c.lineCap = 'round'; c.lineWidth = 5; c.strokeStyle = PB.teal; c.beginPath(); c.rect(600, 260, 90, 64); c.moveTo(690, 292); c.lineTo(760, 292); c.stroke();
  c.strokeStyle = PB.coral; c.beginPath(); c.arc(800, 292, 38, 0, 7); c.stroke(); c.strokeStyle = PB.lavender; c.beginPath(); wobble(c, [[610, 400], [700, 380], [790, 420], [900, 390]], 3); c.stroke(); c.restore();
  mtext(c, 'v1 ??', 900, 280, 40, null, { seed: 26 });
  for (let i = 0; i < 4; i++) mshape(c, cc => cc.rect(80 + (i % 2) * 26, 760 - i * 92, 170, 92), PB.coral, { seed: 30 + i });
  mshape(c, cc => { cc.moveTo(1760, 740); cc.lineTo(1830, 740); cc.lineTo(1820, 820); cc.lineTo(1770, 820); cc.closePath(); }, PB.coral, { seed: 40 });
  for (const [lx, ly, a] of [[1780, 690, -0.5], [1810, 680, 0.5], [1795, 650, 0]]) mshape(c, cc => cc.ellipse(lx, ly, 16, 42, a, 0, 7), PB.mint, { seed: lx });
  const shoot = (k, o, seed) => { const [F, pal] = person(k, o); shadowE(c, o.x, o.y + 4, 70, 10, 0.1); paintFig(c, F, pal, 'marker', { seed }); };
  shoot('founder', { x: 1060, y: 900, H: 460, f: -1, expr: 'excited', pose: 'pointup', look: 0.5 }, 41);
  shoot('reporter', { x: 420, y: 915, H: 400, expr: 'smirk', pose: 'carry', look: 0.6 }, 42);
  mshape(c, cc => cc.rect(352, 650, 136, 96), '#D9B98A', { seed: 43 }); mshape(c, cc => { cc.moveTo(352, 676); cc.lineTo(488, 676); }, null, { seed: 44 });
  shoot('engineer', { x: 1330, y: 880, H: 450, expr: 'thinking', pose: 'type', look: 0.1 }, 45);
  shoot('intern', { x: 1640, y: 880, H: 420, expr: 'grin', pose: 'type', look: -0.5 }, 46);
  for (const [dx, dw] of [[1200, 270], [1510, 270]]) { mshape(c, cc => cc.rect(dx, 720, dw, 200), PB.marigold, { seed: dx });
    mshape(c, cc => { cc.moveTo(dx + 75, 718); cc.lineTo(dx + 86, 646); cc.lineTo(dx + 186, 646); cc.lineTo(dx + 196, 718); cc.closePath(); }, '#C9CED6', { seed: dx + 1 }); }
  mshape(c, cc => { cc.rect(1235, 668, 34, 46); }, '#FFFFFF', { seed: 49 });
  mtext(c, 'year 1', 200, 110, 58, null, { seed: 50 });
  columnB(c, ['$4,000', '$40,000']); subtitle(c, '4 people, 2 desks, 1 whiteboard.');
}
function sceneB4() { const c = X; paperB(c, 10); spiral(c);       // the cast line-up: built like the host
  mtext(c, 'the cast: built like the host', 520, 120, 64, null, { seed: 60 });
  const row = [['host', 'the host', { expr: 'smirk', pose: 'hips' }], ['founder', 'founder', { expr: 'grin', pose: 'wave' }], ['engineer', 'engineer', { expr: 'thinking', pose: 'chin' }],
    ['investor', 'investor', { expr: 'smirk', pose: 'crossed' }], ['reporter', 'reporter', { expr: 'excited', pose: 'cheer' }], ['intern', 'intern', { expr: 'cringe', pose: 'cringe' }],
    ['banker', 'banker', { expr: 'deadpan', pose: 'hang' }], ['accused', 'under allegations', { expr: 'deadpan', pose: 'hang' }]];
  row.forEach(([k, lab, o], i) => { const x = 140 + i * 234, y = 780, base = { x, y, H: 440, look: 0.3, seed: i, ...o };
    mshape(c, cc => cc.ellipse(x, y - 210, 104, 196, 0, 0, 7), [PB.mint, PB.lavender, PB.marigold, PB.coral][i % 4], { line: false, seed: 70 + i });
    shadowE(c, x, y + 4, 70, 10, 0.1);
    if (k === 'host') paintFig(c, host(base), PB, 'marker', { seed: 80 }); else { const [F, pal] = person(k, base); paintFig(c, F, pal, 'marker', { seed: 80 + i }); }
    mtext(c, lab, x, y + 66, lab.length > 10 ? 32 : 40, null, { seed: 90 + i }); });
  mtext(c, 'same round head, dot eyes, simple body; skin, hair and clothes tell them apart', 960, 960, 38, null, { seed: 99 });
}
const SCENES = { a1: sceneA1, a2: sceneA2, as: () => sheet('bold'), b1: sceneB1, b2: sceneB2, b3: sceneB3, b4: sceneB4, bs: () => sheet('marker'), c1: sceneC1, c2: sceneC2, cs: () => sheet('lit') };

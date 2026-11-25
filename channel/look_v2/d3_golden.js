// Direction 3 — "GOLDEN HOUR" (v2 of "Backlit"): every place is caught in one warm light (late sun, a desk lamp, a
// diner's neon). Hazy layered depth, a warm rim of light on every edge that faces the source, full-colour characters with
// a soft shadow side. The company is one tower in the skyline whose floors light up as the value grows ("lit floors").
// v1 was dark silhouettes in dusk; the owner (25 Nov) asked for warmth, fuller palettes and visible characters.
// People under allegations stay as plain dark silhouettes (no colour, no face) — the one place the old look survives.
const T3 = { sky: [[0, '#C98AA6'], [0.3, '#EE9775'], [0.62, '#F7B66C'], [1, '#FDE5A6']], sun: '#FFF1C2',
  far: '#E9A38C', mid: '#C46A5A', tower: '#A9534A', roof: '#6E3B33', rim: '#FFDCA0', lit: '#FFD36E', dark: 'rgba(255,214,140,0.16)' };
const PAL3 = { skin: '#F0B48C', hair: '#3E2320', top: '#2F7D78', shirt: '#FBEBD0', bottom: '#4A3B5C', shoes: '#2A1A18', eye: '#2A1714',
  white: '#FFF8EA', blush: '#F08A78', nose: '#E39B78', line: '#3A1E1A', shadow: '#7A3B52', rim: '#FFE3A6' };
const SIZE3 = { chibi: 330, cartoon: 460, normal: 580 };

function skyline3(c, seed, yBase, hMin, hMax, col, litP, litCol, wMin = 60, wMax = 140) {
  const r = rng(seed); let x = -20;
  while (x < W + 20) { const w = wMin + r() * (wMax - wMin), h = hMin + r() * (hMax - hMin);
    c.fillStyle = col; c.fillRect(x, yBase - h, w, h + 400);
    if (r() < .3) c.fillRect(x + w * .4, yBase - h - 40, 5, 40);
    c.fillStyle = 'rgba(255,225,170,0.18)'; c.fillRect(x + w - 6, yBase - h, 6, h);           // sun-side edge of each building
    if (litP) { c.fillStyle = litCol; for (let yy = yBase - h + 16; yy < yBase - 10; yy += 20) for (let xx = x + 10; xx < x + w - 12; xx += 17) if (r() < litP) c.fillRect(xx, yy, 7, 9); }
    x += w + 4 + r() * 10; }
}
function rimShape(c, drawShape, col, rimCol, lx = 1, ly = -0.4, rimW = 4) {   // a flat shape with a warm rim on the lit side
  const A = layer(), a = A.getContext('2d'); a.fillStyle = '#000'; drawShape(a);
  const R = layer(), r = R.getContext('2d'); r.drawImage(A, 0, 0); r.globalCompositeOperation = 'destination-out'; r.drawImage(A, -lx * rimW, -ly * rimW);
  r.globalCompositeOperation = 'source-in'; r.fillStyle = rimCol; r.fillRect(0, 0, W, H);
  const B = layer(), b = B.getContext('2d'); b.drawImage(A, 0, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = col; b.fillRect(0, 0, W, H);
  c.drawImage(B, 0, 0); c.drawImage(R, 0, 0);
}
function bulbs(c, x0, y0, x1, y1, sag, n) {   // a string of warm bulbs
  c.save(); c.strokeStyle = '#3A1E1A'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); c.stroke();
  for (let i = 1; i < n; i++) { const u = i / n, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * (x0 + x1) / 2 + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (Math.max(y0, y1) + sag) + u * u * y1;
    const g = c.createRadialGradient(x, y + 10, 1, x, y + 10, 26); g.addColorStop(0, 'rgba(255,220,140,0.9)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(x - 26, y - 16, 52, 52);
    c.beginPath(); c.ellipse(x, y + 10, 5, 7, 0, 0, 7); c.fillStyle = '#FFF0C0'; c.fill(); }
  c.restore();
}

function drawGolden(t = 0, opt = {}) {
  const model = opt.model || 'normal', lit = opt.lit ?? 0.34;
  let g = X.createLinearGradient(0, 0, 0, 860); T3.sky.forEach(([o, col]) => g.addColorStop(o, col)); X.fillStyle = g; X.fillRect(0, 0, W, H);
  const sx = 1420, sy = 690;
  g = X.createRadialGradient(sx, sy, 30, sx, sy, 760); g.addColorStop(0, 'rgba(255,244,200,0.95)'); g.addColorStop(0.22, 'rgba(255,214,140,0.5)'); g.addColorStop(1, 'rgba(255,190,120,0)');
  X.fillStyle = g; X.fillRect(0, 0, W, H); X.beginPath(); X.arc(sx, sy, 118, 0, 7); X.fillStyle = T3.sun; X.fill();
  X.fillStyle = 'rgba(255,236,200,0.35)'; for (const [cx, cy, w] of [[420, 300, 560], [1520, 250, 680], [980, 400, 420]]) { X.beginPath(); rrect(X, cx - w / 2, cy, w, 12, 6); X.fill(); }
  skyline3(X, 21, 830, 120, 330, T3.far, 0.05, 'rgba(255,236,190,0.7)');
  skyline3(X, 34, 860, 80, 250, T3.mid, 0.14, T3.lit, 90, 170);
  // the company tower: floors light from the bottom up as the value grows
  const tx = 1180, tw = 150, th = 560, ty = 860 - th;
  X.fillStyle = T3.tower; X.fillRect(tx, ty, tw, th); X.beginPath(); X.moveTo(tx, ty); X.lineTo(tx + tw / 2, ty - 70); X.lineTo(tx + tw, ty); X.fill(); X.fillRect(tx + tw / 2 - 3, ty - 150, 6, 90);
  X.fillStyle = 'rgba(255,225,170,0.35)'; X.fillRect(tx + tw - 8, ty, 8, th);
  const floors = 26, fh = th / floors;
  for (let i = 0; i < floors; i++) { const y = 860 - (i + 1) * fh + 4, on = i < Math.round(lit * floors);
    X.fillStyle = on ? T3.lit : T3.dark; for (let k = 0; k < 6; k++) X.fillRect(tx + 12 + k * 22.5, y, 15, fh - 9); }
  X.save(); X.globalCompositeOperation = 'lighter'; g = X.createLinearGradient(0, 860 - lit * th, 0, 860); g.addColorStop(0, 'rgba(255,190,90,0)'); g.addColorStop(1, 'rgba(255,190,90,0.22)');
  X.fillStyle = g; X.fillRect(tx - 40, 860 - lit * th - 30, tw + 80, lit * th + 30); X.restore();
  X.strokeStyle = '#6E3B33'; X.lineWidth = 3; for (const [bx, by, s] of [[640, 300, 1], [690, 280, .8], [720, 320, .7]]) { X.beginPath(); X.moveTo(bx - 12 * s, by - 4 * s); X.quadraticCurveTo(bx - 4 * s, by - 10 * s, bx, by); X.quadraticCurveTo(bx + 4 * s, by - 10 * s, bx + 12 * s, by - 4 * s); X.stroke(); }
  // rooftop: warm brown, water tank, rail, a string of bulbs, a potted plant
  rimShape(X, a => {
    a.beginPath(); a.rect(0, 880, W, 200); a.fill();
    a.beginPath(); a.rect(150, 640, 210, 170); a.moveTo(130, 650); a.lineTo(255, 590); a.lineTo(380, 650); a.closePath(); a.fill();
    for (const lx of [170, 230, 290, 340]) a.fillRect(lx, 800, 10, 90);
    a.fillRect(0, 836, W, 7); for (let x = 20; x < W; x += 120) a.fillRect(x, 836, 7, 50);
  }, T3.roof, T3.rim, 1, -0.5, 3);
  X.fillStyle = 'rgba(255,200,140,0.18)'; for (let y = 900; y < H; y += 26) X.fillRect(0, y, W, 2);         // roof boards catching light
  rimShape(X, a => { a.beginPath(); a.moveTo(1640, 880); a.lineTo(1660, 800); a.lineTo(1740, 800); a.lineTo(1760, 880); a.fill(); }, '#B4583E', T3.rim);
  rimShape(X, a => { for (const [px, py, r] of [[1700, 760, 46], [1662, 735, 30], [1738, 728, 32], [1700, 700, 28]]) { a.beginPath(); a.arc(px, py, r, 0, 7); a.fill(); } }, '#5E7A44', T3.rim);
  bulbs(X, 40, 520, 980, 470, 80, 12);
  // the founder in the last sun, pointing toward the tower (body type = opt.model)
  const fx = { chibi: 760, cartoon: 720, normal: 690 }[model], Hh = SIZE3[model];
  X.save(); X.fillStyle = 'rgba(58,30,26,0.35)'; X.beginPath(); X.ellipse(fx - 40, 886, Hh * 0.3, 14, 0, 0, 7); X.fill(); X.restore();   // shadow falls away from the sun
  renderLit(X, figParts({ model, x: fx, y: 884, H: Hh, f: 1, P: opt.P || [fx + 500, 884 - Hh * POINT_AT[model] - 40] }), PAL3, [1, -0.4]);
  // tag on a small dark board with warm type, a line to the lit floors
  const tag = opt.tag || '1993 · DAY ONE', tn = opt.tagN ?? 99, ly = 860 - lit * th - 6;
  X.save(); X.strokeStyle = '#3A1E2A'; X.fillStyle = '#3A1E2A'; X.lineWidth = 4;
  X.beginPath(); X.arc(tx + tw / 2, ly, 8, 0, 7); X.fill(); X.beginPath(); X.moveTo(tx + tw / 2, ly); X.lineTo(1480, 430); X.stroke();
  X.font = '42px Anton'; X.letterSpacing = '5px'; const tw2 = X.measureText(tag).width + 44;
  X.beginPath(); rrect(X, 1470, 386, tw2, 70, 12); X.fill();
  X.shadowColor = T3.lit; X.shadowBlur = 12; X.fillStyle = '#FFE2A8'; X.textAlign = 'left'; X.fillText(typed(tag, tn), 1492, 438); X.restore();
  // counter: a small marquee board, the number lit by bulbs
  if (!opt.noCounter) {
  const cx = 1660, cy = 108, cw = 440, ch = 128;
  X.save(); X.beginPath(); rrect(X, cx - cw / 2, cy - ch / 2, cw, ch, 18); X.fillStyle = '#3A1E2A'; X.fill();
  for (let i = 0; i < 22; i++) { const u = i / 22, per = 2 * (cw + ch) - 40; let d = u * per, bx, by;
    if (d < cw - 20) { bx = cx - cw / 2 + 10 + d; by = cy - ch / 2 + 9; } else if ((d -= cw - 20) < ch - 20) { bx = cx + cw / 2 - 9; by = cy - ch / 2 + 10 + d; }
    else if ((d -= ch - 20) < cw - 20) { bx = cx + cw / 2 - 10 - d; by = cy + ch / 2 - 9; } else { d -= cw - 20; bx = cx - cw / 2 + 9; by = cy + ch / 2 - 10 - d; }
    X.beginPath(); X.arc(bx, by, 3.6, 0, 7); X.fillStyle = '#FFE3A0'; X.fill(); }
  X.textAlign = 'center'; X.fillStyle = 'rgba(255,226,170,0.85)'; X.font = '20px Anton'; X.letterSpacing = '6px'; X.fillText("THE COMPANY'S VALUE", cx, cy - 18);
  X.shadowColor = T3.lit; X.shadowBlur = 16; X.fillStyle = '#FFE2A8'; X.letterSpacing = '2px'; X.font = '60px Anton'; X.fillText(opt.value || '$40,000', cx, cy + 46);
  X.restore(); }
  grain(X, 22000, 'rgba(255,255,255,0.03)', 12, 1.3);
  if (opt.sub !== '') subtitle(X, opt.sub || 'In 1993, almost every floor is dark.');
}

// Direction 1 — "LEGAL TENDER" (v2, warm): a hand-tinted engraving, like an old stock certificate or a coloured banknote.
// Warm ink line work over soft watercolour-like tints; a gold guilloché frame; red serial-number ink for tags and stamps.
// v1 was one green ink on cream; the owner (25 Nov) asked for warmth and fuller palettes.
const T1 = {
  paper: '#F6EBD2', ink: '#3B2416', mid: '#9A6B45', red: '#B5382A', gold: '#C08A2E',
  wall: '#EFCBA2', wallTop: '#E2A784', sky0: '#F8C99B', sky1: '#FBE7B5', city: '#D9967F', cityLit: '#F6C55A',
  floor: '#D9A465', desk: '#A9623B', brass: '#C8962E', money: '#A8C08A', moneyEdge: '#7E9B6A', glow: 'rgba(255,214,140,0.45)',
};
const PAL1 = { skin: '#F2C29B', hair: '#4A2C1C', top: '#C8573A', shirt: '#FBF0DA', bottom: '#4C5C86', shoes: '#3A2418', eye: '#2B1A10',
  white: '#FFF9EC', blush: '#EE8E7A', nose: '#E8A782', line: '#3B2416', ink: '#3B2416' };

function tFrame(c) {             // guilloché border in gold and rose, corner rosettes
  const x0 = 26, y0 = 26, x1 = W - 26, y1 = H - 26, per = 2 * ((x1 - x0) + (y1 - y0));
  const at = u => { let d = u * per; const w = x1 - x0, h = y1 - y0;
    if (d < w) return [x0 + d, y0, 0, 1]; d -= w; if (d < h) return [x1, y0 + d, -1, 0]; d -= h;
    if (d < w) return [x1 - d, y1, 0, -1]; d -= w; return [x0, y1 - d, 1, 0]; };
  c.save(); c.fillStyle = T1.paper; c.fillRect(0, 0, W, 40); c.fillRect(0, H - 40, W, 40); c.fillRect(0, 0, 40, H); c.fillRect(W - 40, 0, 40, H);
  c.lineWidth = 1.2;
  for (let k = 0; k < 6; k++) { c.strokeStyle = k % 2 ? T1.gold : '#C9705A'; c.beginPath();
    for (let i = 0; i <= 2400; i++) { const u = i / 2400, [px, py, nx, ny] = at(u), o = 8 * Math.sin(u * per / 11 + k * Math.PI / 3);
      i ? c.lineTo(px + nx * o, py + ny * o) : c.moveTo(px + nx * o, py + ny * o); }
    c.stroke(); }
  c.lineWidth = 2.4; c.strokeStyle = T1.ink; c.strokeRect(x0 - 12, y0 - 12, x1 - x0 + 24, y1 - y0 + 24); c.lineWidth = 1.4; c.strokeRect(x0 + 12, y0 + 12, x1 - x0 - 24, y1 - y0 - 24);
  for (const [cx, cy] of [[x0, y0], [x0, y1], [x1, y1]]) rosette(c, cx, cy, 30, 18, 9, T1.gold);
  c.restore();
}
function rosette(c, cx, cy, R, a, n, col = T1.gold, rings = 14, lw = 0.9, bg = T1.paper) {
  c.save(); c.beginPath(); c.arc(cx, cy, R + a + 2, 0, 7); c.fillStyle = bg; c.fill(); c.strokeStyle = col; c.lineWidth = lw;
  for (let k = 0; k < rings; k++) { c.beginPath();
    for (let i = 0; i <= 360; i++) { const th = i / 360 * Math.PI * 2, r = R + a * Math.sin(n * th + k * Math.PI * 2 / rings) * 0.5 + a * 0.5 * Math.cos((n + 3) * th);
      const x = cx + Math.cos(th) * r, y = cy + Math.sin(th) * r; i ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke(); }
  c.restore();
}
function tCounter(c, label, value) {   // the note's denomination cartouche, gold-tinted (safe zone x>1440, y<188)
  const cx = 1655, cy = 112, w = 470, h = 126;
  c.save();
  c.beginPath(); rrect(c, cx - w / 2, cy - h / 2, w, h, 60); c.fillStyle = '#F8E2B0'; c.fill();
  clipDo(c, p => rrect(p, cx - w / 2, cy - h / 2, w, h, 60), () => {
    c.strokeStyle = 'rgba(192,138,46,0.55)'; c.lineWidth = 1;
    for (let k = 0; k < 9; k++) { c.beginPath(); for (let x = cx - w / 2; x <= cx + w / 2; x += 3) { const y = cy + 44 * Math.sin((x - cx) / 23 + k * 0.7) * Math.cos((x - cx) / 140); x === cx - w / 2 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } });
  c.lineWidth = 3; c.strokeStyle = T1.ink; c.beginPath(); rrect(c, cx - w / 2, cy - h / 2, w, h, 60); c.stroke();
  c.lineWidth = 1.2; c.strokeStyle = T1.red; c.beginPath(); rrect(c, cx - w / 2 + 8, cy - h / 2 + 8, w - 16, h - 16, 52); c.stroke();
  c.textAlign = 'center'; c.fillStyle = T1.red; c.font = '600 20px "EB Garamond"'; c.letterSpacing = '5px'; c.fillText(label, cx, cy - 22);
  c.fillStyle = T1.ink; c.letterSpacing = '1px'; c.font = '700 56px "EB Garamond"'; c.fillText(value, cx, cy + 34);
  c.restore();
}
function tSerialTag(c, x, y, tx, ty, text, n = 99) {
  c.save(); c.strokeStyle = T1.red; c.fillStyle = T1.red; c.lineWidth = 3;
  c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); c.beginPath(); c.moveTo(x, y); c.lineTo(tx + 40, ty + 30); c.stroke();
  c.font = '600 34px "EB Garamond"'; c.letterSpacing = '4px'; const s = typed(text, n), tw = c.measureText(text).width + 56;
  c.beginPath(); rrect(c, tx - 6, ty - 34, tw, 64, 8); c.fillStyle = '#FBEFD8'; c.fill(); c.lineWidth = 2.5; c.stroke();
  c.lineWidth = 1; c.beginPath(); rrect(c, tx, ty - 28, tw - 12, 52, 5); c.stroke();
  c.fillStyle = T1.red; c.textAlign = 'left'; c.fillText(s, tx + 22, ty + 11); c.restore();
}
function tStack(c, x, yBase, w, n, seed) {   // engraved notes, edge-on, sage-tinted; the top one seen from above
  const r = rng(seed); let y = yBase;
  for (let i = 0; i < n; i++) { const dx = (r() - .5) * 10, th = 7;
    c.beginPath(); c.rect(x + dx, y - th, w, th); c.fillStyle = i % 2 ? T1.money : '#B7CC98'; c.fill(); c.lineWidth = 1.3; c.strokeStyle = T1.ink; c.stroke();
    clipDo(c, p => p.rect(x + dx, y - th, w * 0.35, th), () => lines(c, 0, 2.4, .8, T1.moneyEdge));
    y -= th; }
  const dx = (r() - .5) * 10, top = y, td = 46;
  c.beginPath(); c.moveTo(x + dx, top); c.lineTo(x + dx + 26, top - td); c.lineTo(x + dx + w + 26, top - td); c.lineTo(x + dx + w, top); c.closePath();
  c.fillStyle = '#C9DBAA'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = T1.ink; c.stroke();
  c.save(); c.translate(x + dx + w / 2 + 13, top - td / 2); c.scale(1, .34); rosette(c, 0, 0, 34, 18, 7, '#5E7A4E', 10, 1.4, '#C9DBAA'); c.restore();
  return top - td;
}
const SIZE = { chibi: 360, cartoon: 500, normal: 620 };

function drawTender(t = 0, opt = {}) {
  const I = T1, model = opt.model || 'normal';
  X.fillStyle = I.paper; X.fillRect(0, 0, W, H);
  // wall: warm apricot wash, deeper toward the ceiling, with engraved tone lines over it
  let g = X.createLinearGradient(0, 0, 0, 770); g.addColorStop(0, I.wallTop); g.addColorStop(1, I.wall); X.fillStyle = g; X.fillRect(0, 0, W, 770);
  clipDo(X, p => p.rect(0, 0, W, 770), () => lines(X, 0, 6.5, 1, 'rgba(59,36,22,0.55)', (x, y) => lerp(1.7, 0.3, clamp(y / 770))));
  g = X.createRadialGradient(1520, 560, 20, 1520, 560, 520); g.addColorStop(0, 'rgba(255,226,160,0.75)'); g.addColorStop(1, 'rgba(255,226,160,0)'); X.fillStyle = g; X.fillRect(0, 0, W, 770);
  // window: a warm evening sky and a tinted engraved skyline
  const wx = 190, wy = 140, ww = 600, wh = 480;
  g = X.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, I.sky1); g.addColorStop(1, I.sky0); X.fillStyle = g; X.fillRect(wx, wy, ww, wh);
  clipDo(X, p => p.rect(wx, wy, ww, wh), () => {
    lines(X, 0, 9, .5, 'rgba(154,107,69,0.6)');
    X.beginPath(); X.arc(wx + 430, wy + 330, 70, 0, 7); X.fillStyle = '#FCE3A0'; X.fill();
    const r = rng(11); let bx = wx - 10;
    while (bx < wx + ww) { const bw = 50 + r() * 70, bh = 120 + r() * 260, by = wy + wh - bh;
      X.beginPath(); X.rect(bx, by, bw, bh); X.fillStyle = r() > .5 ? I.city : '#C98472'; X.fill();
      clipDo(X, p => p.rect(bx, by, bw, bh), () => lines(X, Math.PI / 2, 4.6, 1, 'rgba(59,36,22,0.65)'));
      X.fillStyle = I.cityLit; for (let yy = by + 14; yy < wy + wh - 10; yy += 22) for (let xx = bx + 9; xx < bx + bw - 12; xx += 16) if (r() > .5) X.fillRect(xx, yy, 7, 10);
      X.lineWidth = 1.6; X.strokeStyle = I.ink; X.strokeRect(bx, by, bw, bh); bx += bw + 6; }
  });
  X.lineWidth = 11; X.strokeStyle = '#7A4428'; X.strokeRect(wx, wy, ww, wh); X.lineWidth = 6; X.beginPath(); X.moveTo(wx + ww / 2, wy); X.lineTo(wx + ww / 2, wy + wh); X.moveTo(wx, wy + wh / 2); X.lineTo(wx + ww, wy + wh / 2); X.stroke();
  X.lineWidth = 1.6; X.strokeStyle = I.ink; X.strokeRect(wx - 6, wy - 6, ww + 12, wh + 12); X.strokeRect(wx - 18, wy - 18, ww + 36, wh + 36);
  // floor: honey boards to the vanishing point, ink tone
  X.fillStyle = I.floor; X.fillRect(0, 770, W, 310);
  clipDo(X, p => p.rect(0, 770, W, 310), () => {
    lines(X, 0, 5, 1, 'rgba(59,36,22,0.5)', (x, y) => lerp(0.3, 1.4, clamp((y - 770) / 300)));
    X.strokeStyle = I.ink; X.lineWidth = 1.6; for (let i = -14; i <= 14; i++) { X.beginPath(); X.moveTo(960 + i * 40, 770); X.lineTo(960 + i * 230, 1080); X.stroke(); }
  });
  X.lineWidth = 4; X.strokeStyle = I.ink; X.beginPath(); X.moveTo(0, 770); X.lineTo(W, 770); X.stroke();
  // walnut desk, brass lamp, the first cheque
  const dx = 1240, dy = 690;
  const wood = (x, y, w, h, ang) => { X.beginPath(); X.rect(x, y, w, h); X.fillStyle = I.desk; X.fill(); clipDo(X, p => p.rect(x, y, w, h), () => lines(X, ang, 3.4, 1.1, 'rgba(59,36,22,0.7)')); X.lineWidth = 3; X.strokeStyle = I.ink; X.strokeRect(x, y, w, h); };
  for (const lx of [dx + 24, dx + 420]) wood(lx, dy + 26, 26, 110, Math.PI / 2);
  wood(dx, dy, 470, 26, 0);
  X.lineWidth = 6; X.strokeStyle = I.brass; X.beginPath(); X.moveTo(dx + 380, dy); X.lineTo(dx + 360, dy - 130); X.lineTo(dx + 300, dy - 190); X.stroke();
  X.beginPath(); X.moveTo(dx + 250, dy - 220); X.lineTo(dx + 330, dy - 160); X.lineTo(dx + 280, dy - 130); X.closePath(); X.fillStyle = '#2F6B5A'; X.fill(); X.lineWidth = 2; X.strokeStyle = I.ink; X.stroke();
  X.save(); clipDo(X, p => { p.moveTo(dx + 280, dy - 140); p.lineTo(dx + 60, dy); p.lineTo(dx + 340, dy); p.closePath(); }, () => { X.fillStyle = I.glow; X.fillRect(0, 0, W, H); lines(X, -0.9, 7, .6, 'rgba(192,138,46,0.7)'); }); X.restore();
  X.save(); X.translate(dx + 170, dy - 8); X.rotate(-0.06); X.fillStyle = '#FBF0DA'; X.fillRect(-90, -16, 180, 16); X.lineWidth = 2; X.strokeStyle = I.ink; X.strokeRect(-90, -16, 180, 16); X.restore();
  // the stack of notes: the company's value as a physical height next to a person
  const top = tStack(X, 720, 900, 200, opt.bills ?? 64, 5);
  const shadow = (cx, w) => { X.save(); X.globalAlpha = .5; clipDo(X, p => p.ellipse(cx, 904, w, 15, 0, 0, 7), () => lines(X, 0.8, 3.5, 1.4, I.ink)); X.restore(); };
  shadow(830, 150);
  // the founder, pointing at the top of the stack (body type = opt.model)
  const fx = { chibi: 1035, cartoon: 1080, normal: 1110 }[model];      // small bodies stand closer so they can point
  shadow(fx - 10, SIZE[model] * 0.2);
  renderEngrave(X, figParts({ model, x: fx, y: 902, H: SIZE[model], f: -1, P: opt.P || [935, Math.max(top - 24, 902 - SIZE[model] * POINT_AT[model])] }), PAL1);
  tSerialTag(X, 880, top - 6, 400, top - 150, opt.tag || '№ 1993 · DAY ONE', opt.tagN ?? 99);
  tFrame(X);
  tCounter(X, "THE COMPANY'S VALUE", opt.value || '$40,000');
  if (opt.sub !== '') subtitle(X, opt.sub || '$40,000. That is the whole company.');
}

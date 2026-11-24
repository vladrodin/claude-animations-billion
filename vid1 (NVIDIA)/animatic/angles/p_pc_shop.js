// pc_shop plate overrides (colour pass): a3_crypto shop views on the painted computer shop (art/img/pc_shop.jpg).
// Not in the shop, left as they are in a3_ai.js: rigs, coin_crack, warehouse.
// Measured on the painting in engine units (plBg z=1 draws the 2688x1536 jpg over -12..1292 x -7..727):
const PCS = {
  wallFloor: 519,                 // back wall meets the tiled floor (baseboard top ~501)
  floor: 600,                     // where people stand (front of the room)
  shelfX: [270, 1008],            // three empty wooden shelves on the back wall, plank tops:
  shelfY: [184, 274, 360],        // ~90 apart, plank ~10 thick -> boxes up to ~74 tall; top shelf only 33 below the sign
  brackets: [307, 639, 973],
  sign: [315, 50, 650, 101],      // blank cream sign board (x, y, w, h)
  door: [0, 150],                 // glass door left, x 0..150, bottom ~552; doormat x 8..203, y 558..603
  plant: [144, 236, 535],         // potted plant x0, x1, pot bottom
  counter: 1025,                  // counter + till from x 1025 right; its base runs from y 532 (x 1025) down to ~641 (x 1292)
  s: 1.1,                         // adult scale at y 600 (~330 px with hat; lowest shelf ~0.9 m, door ~460 px)
};
function pcs_tint(fn) { X.save(); X.filter = 'brightness(0.92) saturate(0.9)'; fn(); X.restore(); }
// the painted shop, boxes on the painted shelves (stock 0..1), sign words on the painted sign
function pcs_shop(o = {}) {
  plBg('pc_shop', 1, 640, 360, 0, 0, 640, 360);
  const [sx, sy, sw, sh] = PCS.sign;
  if (o.sign !== false) txt(sx + sw / 2, sy + sh / 2 + 2, 'PC PARTS', 58, '#2b2f3a');
  const st = o.stock ?? 1, n = 10, w = 56, h = 66, gap = (PCS.shelfX[1] - PCS.shelfX[0]) / n;
  pcs_tint(() => { for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) { const idx = r * n + i; if (idx < Math.round(st * 30)) ai3_gpuBox(PCS.shelfX[0] + gap * (i + 0.5), PCS.shelfY[r], w, r ? h : 30); } });   // top shelf sits just under the sign: flat boxes there
}
function pcs_miner(o) { pcs_tint(() => { shadowAt(o.x, o.y ?? 600, 100 * (o.s || 1) / 0.92); ai3_miner(o); }); }

def('a3_crypto:miners_in', c => {       // wide: miners with pickaxes and headlamps march in through the glass door (over the doormat)
  pcs_shop({ stock: 1 }); const s = PCS.s;
  for (let i = 0; i < 4; i++) { const x = lerp(-150 - i * 250, 1000 - i * 250, clamp(c.tc / (c.dur + 0.5)));
    pcs_tint(() => { shadowAt(x, 600, 120); ai3_miner({ x, y: 600, f: 1, walk: true, t: c.t, pose: 'hold', seed: i * 7, s, holdR: (hx, hy) => ai3_pick(hx, hy, 1) }); }); }
  tag(640, 190, 'CRYPTO MINERS', ai3_sn(c, 'miners') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 400] });

def('a3_crypto:armfuls', c => {         // wide: miners stagger out (left, to the door) with towers of card boxes; the painted shelves empty
  const u = clamp(c.tc / c.dur); pcs_shop({ stock: 1 - u });
  for (let i = 0; i < 3; i++) { const f = -1, x = lerp(1180 + i * 250, 60 + i * 250, clamp(c.tc / (c.dur + 0.4))), s = PCS.s * 1.06, y = 640, sh = y - 172 * s, bx = x + f * 84;   // tower held out in front so the face stays clear
    pcs_tint(() => { shadowAt(x, y, 120); ai3_miner({ x, y, s, f, walk: true, t: c.t, pose: 'stand', seed: i, L: [bx - 31, sh + 50], R: [bx + 31, sh + 50], lamp: 0 });
      for (let k = 0; k < 4; k++) ai3_gpuBox(bx + Math.sin(c.t * 6 + i + k) * 3, sh + 76 - k * 48, 60, 48); circ(bx - 31, sh + 54, 9.5); fs(FIG.HEAD, 2.5); circ(bx + 31, sh + 54, 9.5); fs(FIG.HEAD, 2.5); }); }
  tag(640, 190, 'EVERY CARD', ai3_sn(c, 'every') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 400] });

def('a3_crypto:gamer_shelf', c => {     // close: a gamer stares at the empty painted shelf, SOLD OUT; a tumbleweed rolls along the lowest shelf
  const z = 2.4, px = 520, py = 290, sx = 560, sy = 330, Y = v => sy + (v - py) * z;   // crop of the shelves (left two bays)
  plBg('pc_shop', z, px, py, 0, 0, sx, sy);
  for (const r of [1, 2]) { const ty = Y(PCS.shelfY[r]) + 24; rr(300, ty, 80, 30, 2); fs('#fff', 2); txt(340, ty + 15, '$ ---', 16, '#c0392b'); line(320, Y(PCS.shelfY[r]) + 14, 320, ty, 2, '#555'); line(360, Y(PCS.shelfY[r]) + 14, 360, ty, 2, '#555'); }
  tag(330, 180, 'SOLD OUT', clamp(c.tc / 0.35), 34, '#7a1f1f');
  const shelf = Y(PCS.shelfY[2]), tx = lerp(-120, 900, clamp(c.tc / c.dur)), ty = shelf - 40 - Math.abs(Math.sin(c.tc * 5)) * 30;
  pcs_tint(() => { X.save(); X.translate(tx, ty); X.rotate(c.tc * 6); for (let i = 0; i < 9; i++) { X.beginPath(); X.ellipse(0, 0, 38, 14, i * 0.7, 0, Math.PI * 2); X.lineWidth = 3; X.strokeStyle = '#a07a40'; X.stroke(); } X.restore();
    P('gamer', { x: 1010, y: 820, s: 2.4, f: -1, t: c.t, look: -1, eyes: 'wide', mouth: c.tc > 1 ? 'flat' : 'o' }); });
}, { push: [1.0, 1.03], focus: [640, 360] });

def('a3_crypto:miner_cheer', c => {     // medium: miners cheer in the emptied shop; the coin price chart shoots up on the painted sign board
  pcs_shop({ stock: 0, sign: false }); const [bx, by, bw, bh] = PCS.sign;
  rr(bx + 6, by + 6, bw - 12, bh - 12, 4); fs('#0b0f1a', 0); txt(bx + 24, by + 22, 'COIN PRICE', 18, '#9aa3ad', 'left');
  const u = clamp(c.tc / (c.dur * 0.8)); X.beginPath(); for (let k = 0; k <= 30 * u; k++) { const x = bx + 150 + k * 11, y = by + bh - 16 - Math.pow(k / 30, 2.2) * (bh - 34) - Math.sin(k * 1.7) * 3; k ? X.lineTo(x, y) : X.moveTo(x, y); } X.lineWidth = 6; X.strokeStyle = GREEN; X.stroke();
  for (let i = 0; i < 3; i++) { const x = 400 + i * 240; pcs_tint(() => { shadowAt(x, 640, 130); ai3_miner({ x, y: 640, s: PCS.s * 1.06, f: 0, t: c.t + i * 0.3, pose: 'cheer', seed: i, lamp: 0 }); }); }
}, { push: [1.1, 1.14], focus: [640, 380] });

def('a3_crypto:miners_out', c => {      // wide: the miners drop their pickaxes with a clatter and trudge out the glass door
  pcs_shop({ stock: 0 }); const T = ai3_wv(c, 'stop') - c.start, s = PCS.s;
  for (let i = 0; i < 3; i++) { const d = c.tc - T - i * 0.15, x0 = 640 + i * 170, dropped = d > 0, x = dropped ? lerp(x0, x0 - 700, clamp((d - 0.4) / 2.6)) : x0;
    pcs_tint(() => { if (dropped) { const fu = clamp(d / 0.35); ai3_pick(x0 - 46 * s, lerp(600 - 142 * s, 560, fu * fu), -1, lerp(0, Math.PI / 2, fu)); }
      shadowAt(x, 600, 120); ai3_miner({ x, y: 600, s, f: -1, walk: dropped && d > 0.4, t: c.t, pose: dropped ? 'slump' : 'hold', seed: i, lamp: 0, holdR: dropped ? null : (hx, hy) => ai3_pick(hx, hy, -1) }); }); }
}, { push: [1.0, 1.04], focus: [640, 400] });

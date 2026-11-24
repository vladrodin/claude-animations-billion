// wall_street plate overrides (colour pass). Shot a2_crash02 (the dot-com bubble pops), 273.67-285.51 s.
// Coordinates below are PLATE units = where a point of the painting sits on screen when drawn at z=1 (plBg default: image at -12,-7, 1304x734).
// Each view sets a plate camera (Z, P -> S): plate point P lands on screen point S, zoomed Z. Figures/tiles are drawn in plate units
// inside that camera so they stay on the painted pavement at true scale; labels (tag) are drawn after, in screen units, crisp.
const WS = {
  screenL: [65, 154, 119, 205],     // left tower's blank dark screen (inner rect x, y, w, h)
  screenR: [1098, 160, 122, 200],   // right tower's blank dark screen
  stepsTop: 510, stepsFoot: 585,    // facade doors' sill / bottom step (steps span x 258-920 at the foot)
  doorH: 74,                        // painted door height at the facade (y 436-510)
  curb: 625,                        // pavement edge line; lower pavement band 628-727
  lamp: [92, 615], hydrant: [1171, 616],
  J: { x: 1030, y: 602, s: 0.55 },  // Jensen's mark: pavement right of the right plinth, ~150 tall (lamp post 256, door 74 further back)
  tileS: 0.7,
  // where each logo tile lands (x, y = tile centre, rot): scattered on the lower steps (y 548-580, between the plinths), clear of Jensen; kept above the subtitle bar
  land: [[460, 550, 0.2], [515, 580, -0.3], [880, 578, -0.25], [770, 580, 0.25], [395, 578, 0.25], [640, 574, 0.04], [720, 548, -0.3]],
  bub: [640, 290, 210],
};
function ws_cam(Z, P, S = [640, 360]) { X.save(); X.translate(S[0], S[1]); X.scale(Z, Z); X.translate(-P[0], -P[1]); }
function ws_plate(blur = 0, g = 0) {      // the painting at the current camera; g = 2002 crash grey (0 boom .. 1 grey)
  X.save(); const f = []; if (blur) f.push(`blur(${blur}px)`); if (g > 0) f.push(`saturate(${1 - 0.75 * g}) brightness(${1 - 0.14 * g})`); if (f.length) X.filter = f.join(' ');
  X.drawImage(IMG.wall_street, -12, -7, 1304, 734); X.restore();
  if (g > 0) { X.save(); X.globalAlpha = 0.12 * g; X.fillStyle = '#30343c'; X.fillRect(-20, -20, 1330, 770); X.restore(); } }
const ws_tint = g => `brightness(${0.92 - 0.04 * g}) saturate(${0.9 - 0.25 * g})`;
function ws_fig(g, fn) { X.save(); X.filter = ws_tint(g); fn(); X.restore(); }
function ws_screen([x, y, w, h], t, name, crash, seed) {   // tickers on a painted screen: name, arrow, mini chart, scrolling strip. crash = 0 (rising) .. 1 (crashed)
  X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); X.fillStyle = 'rgba(8,14,24,.9)'; X.fillRect(x, y, w, h);
  const down = crash > 0, col = down ? '#ff5b5b' : '#7bed9f', cx = x + w / 2;
  glow(cx, y + h / 2, w * 0.8, down ? 'rgba(255,80,80,A)' : 'rgba(120,240,160,A)', 0.12);
  txt(cx, y + 24, name, 22, '#fff');
  const ay = y + 70; if (!down) poly([[cx, ay - 26], [cx + 24, ay + 4], [cx + 10, ay + 4], [cx + 10, ay + 26], [cx - 10, ay + 26], [cx - 10, ay + 4], [cx - 24, ay + 4]]);
  else poly([[cx, ay + 26], [cx + 24, ay - 4], [cx + 10, ay - 4], [cx + 10, ay - 26], [cx - 10, ay - 26], [cx - 10, ay - 4], [cx - 24, ay - 4]]);
  X.fillStyle = col; X.fill();
  // mini chart: a rising line; on the crash its last part plunges
  const x0 = x + 10, x1 = x + w - 10, base = y + 160, top = y + 108, n = 10, pts = [];
  for (let k = 0; k <= n; k++) { const u = k / n; pts.push([lerp(x0, x1, u * 0.72), base - u * (base - top) + (k % 2 ? 6 : -4) * (k > 0 && k < n ? 1 : 0)]); }
  const peak = pts[n]; pts.push([lerp(peak[0], x1, crash), lerp(peak[1], base + 8, crash)]);
  X.beginPath(); pts.forEach(([px, py], i) => i ? X.lineTo(px, py) : X.moveTo(px, py)); X.lineWidth = 4; X.lineJoin = 'round'; X.strokeStyle = col; X.stroke();
  line(x0, base + 10, x1, base + 10, 1.5, 'rgba(255,255,255,.35)');
  const items = down ? ['.COM ▼', 'TECH ▼', 'NVDA ▼', 'WEB ▼'] : ['.COM ▲', 'TECH ▲', 'NVDA ▲', 'WEB ▲'], off = (t * 40 + seed * 50) % 280;
  for (let k = 0; k < 6; k++) txt(x + w - off + k * 70 - 70, y + h - 16, items[(k + seed) % 4], 15, col);
  X.restore(); }
function ws_screens(t, crash) { ws_screen(WS.screenL, t, 'NASDAQ', crash, 0); ws_screen(WS.screenR, t, 'NVDA', crash, 2); }
const WS_ORD = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => WS.land[a][1] - WS.land[b][1]);
function ws_tileLanded(i, g) { const [x, y, r] = WS.land[i]; ws_fig(g, () => w2_tile(x, y, WS.tileS, r, i)); }
function ws_bubble(t, cy, pop, g) {        // copy of w2_bubble in plate units: tiles fall to their WS.land marks
  const q = twos(t), [cx, , r] = WS.bub, S = WS.tileS;
  const order = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => WS.land[a][1] - WS.land[b][1]);
  for (const i of order) { const a = i * 0.9 + 0.3, rr0 = i === 5 ? 0 : r * 0.55, bx = cx + Math.cos(a) * rr0 + Math.sin(q * 1.3 + i) * 8, by = cy + Math.sin(a) * rr0 * 0.8 + Math.cos(q * 1.1 + i) * 8;
    ws_fig(g, () => { if (pop < 0) w2_tile(bx, by, S, Math.sin(q + i) * 0.1, i);
      else { const [lx, gy, lr] = WS.land[i], d = Math.max(0, pop - i * 0.05), y = Math.min(gy, by + d * d * 700), fl = y >= gy, k = clamp((y - by) / Math.max(1, gy - by));
        w2_tile(lerp(bx, lx, k), y, S, fl ? lr : d * (i % 2 ? 3 : -3), i); } }); }
  if (pop < 0) { const w = Math.sin(q * 3) * 8; ell(cx, cy, r + w, r - w); X.fillStyle = 'rgba(190,230,255,.22)'; X.fill(); X.lineWidth = 5; X.strokeStyle = 'rgba(255,255,255,.85)'; X.stroke();
    ell(cx - r * 0.45, cy - r * 0.5, r * 0.18, r * 0.08, -0.6); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); X.save(); X.globalAlpha = 0.35; ell(cx, cy, r + w - 10, r - w - 10); X.lineWidth = 8; X.strokeStyle = '#d6a2e8'; X.stroke(); X.restore(); }
  else if (pop < 0.5) { const p = pop / 0.5; for (let k = 0; k < 18; k++) { const a = k * Math.PI / 9; circ(cx + Math.cos(a) * r * (1 + p * 0.5), cy + Math.sin(a) * r * (1 + p * 0.5), 9 * (1 - p)); X.fillStyle = 'rgba(220,240,255,.9)'; X.fill(); }
    X.save(); X.globalAlpha = 1 - p; otxt(cx, cy - r + 60, 'POP!', 64, '#fff', 'center', 10); X.restore(); }
}

def('a2_crash02:bubble', c => {           // the boom: full-colour day, the bubble with tech logos floats over the exchange, screens rising
  ws_cam(1, [640, 360]); ws_plate(0, 0); ws_screens(c.t, 0); ws_bubble(c.t, WS.bub[1] - Math.sin(c.tc) * 10, -1, 0); X.restore();
  tag(640, 590, 'THE DOT-COM BOOM', c.since('dot') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a2_crash02:pop', c => {              // the bubble pops on "pops": logos fall onto the pavement, the street goes grey, screens crash red
  const sp = c.since('pops'), g = clamp(sp / 0.6), J = WS.J;
  ws_cam(1, [640, 360]); ws_plate(0, g); ws_screens(c.t, clamp(sp / 0.6)); ws_bubble(c.t, WS.bub[1], sp, g);
  shadowAt(J.x, J.y + 1, 60); ws_fig(g, () => w2_J({ x: J.x, y: J.y, s: J.s, f: -1, t: c.t, look: -0.6, eyes: sp > 0 ? 'wide' : 'dot', mouth: sp > 0 ? 'o' : 'smile' }));
  X.restore();
}, { push: [1.1, 1.15], focus: [700, 330] });
// close-up: plate zoomed 3.43x on the pavement in front of the bottom step (tile 0.7 plate = 2.4 screen), blurred; the NVIDIA tile lands on its pop mark
const WS_LB = { Z: 2.4 / 0.7, P: [WS.land[5][0], WS.land[5][1] + 28 * WS.tileS - 117 * 0.7 / 2.4], S: [640, 470] };
def('a2_crash02:logo_bounce', c => {      // the NVIDIA logo hits the pavement and bounces
  ws_cam(WS_LB.Z, WS_LB.P, WS_LB.S); ws_plate(3, 1); for (const i of WS_ORD) if (i !== 5) ws_tileLanded(i, 1); X.restore();
  const v = c.tc, ground = 520, fall = 0.45; let y, rot;
  if (v < fall) { y = lerp(-120, ground, (v / fall) ** 2); rot = (1 - v / fall) * 1.2; } else { const b = v - fall; y = ground - Math.abs(Math.sin(b * 7)) * 120 * Math.exp(-b * 2.2); rot = Math.sin(b * 7) * 0.12 * Math.exp(-b * 2); }
  shadowAt(640, ground + 62, 300 - (ground - y) * 0.8); ws_fig(1, () => w2_tile(640, y, 2.4, rot, 5));
  if (v > fall && v < fall + 0.5) { const p = (v - fall) / 0.5; for (let k = 0; k < 8; k++) { const a = Math.PI + k * Math.PI / 7; circ(640 + Math.cos(a) * (180 + p * 120), ground + 62 + Math.sin(a) * 40 * p, 24 * (1 - p)); X.fillStyle = 'rgba(240,240,240,.9)'; X.fill(); } }
}, { push: [1.0, 1.03], focus: [640, 450] });
def('a2_crash02:j_watch', c => {          // Jensen on his pavement mark, hands in pockets, looking down at the fallen logos (grey street)
  const J = WS.J, x = J.x, y = J.y, s = J.s;
  ws_cam(2, [880, 462]); ws_plate(0, 1); for (const i of WS_ORD) ws_tileLanded(i, 1);
  shadowAt(x, y + 1, 60); ws_fig(1, () => { w2_J({ x, y, s, f: 0, t: c.t, look: -0.5, eyes: 'down', mouth: 'flat', L: [x - 34 * s, y - 92 * s], R: [x + 34 * s, y - 92 * s] });
    rr(x - 44 * s, y - 104 * s, 22 * s, 18 * s, 4); fs('#2c3e50', 2.5 * s); rr(x + 22 * s, y - 104 * s, 22 * s, 18 * s, 4); fs('#2c3e50', 2.5 * s); });
  X.restore();
  tag(380, 200, '$1.2 BILLION', c.since('one', c.w('back')) / 0.35, 30, '#7a1f1f');
}, { push: [1.0, 1.04], focus: [700, 400] });
def('a2_crash02:j_shrug', c => {          // Jensen shrugs: close-up at true scale (plate 4.2x, blurred, grey) centred on his pavement mark
  const s = 2.1, x = 640, y = 330 + 240 * s, u = Math.sin(clamp((c.tc - 0.15) / 1.0) * Math.PI), sh = y - 172 * s, J = WS.J;
  ws_cam(s / J.s, [J.x, J.y - (y - 360) / (s / J.s)]); ws_plate(4, 1); X.restore();
  ws_fig(1, () => w2_J({ x, y: y - 10 * u, s, f: 0, t: c.t, eyes: u > 0.3 ? 'shut' : 'dot', mouth: 'smile', L: [x - lerp(30, 110, u) * s, sh + lerp(80, -10, u) * s], R: [x + lerp(30, 110, u) * s, sh + lerp(80, -10, u) * s] }));
}, { push: [1.0, 1.03], focus: [640, 340] });

// kit_b/checks.js: page checks that catch, before any render, the faults that cost full re-renders on the places demo (26 Nov).
// Load after host_outside.js (it reuses its RENDER / grab_ / diff_ machinery). Run them all with precheck.py, which also renders
// the stills sheets to look at before the full render. Each check returns rows; 0 rows = pass.
//
//   contactCheck(spec)  people touching: two story people whose drawings overlap (a hand on someone's mug or chest), or a background
//                       person (walker, standing extra) walking in FRONT of a story person (hides them) or passing behind their HEAD
//                       (reads as a two-headed figure); a short pass behind the body is ordinary life and passes. Each person is drawn
//                       alone, then with the background people, and the drawings compared.
//                       With size ({ name: mark H }) and mv (the camera move) it also fails a person peeking in at the bottom of the frame (in its lowest tenth, cut by the edge or by a desk) with
//                       under 45% of their height showing (frameCuts' body model missed a seated anchor cut at the mouth, 26 Nov).
//                       spec: { view(c, t), shot: [id, t0, t1], cast: [names], step (0.4 s), touch: [[a, b]] (pairs allowed to touch),
//                       crowd: false (skip background people), size, mv, keep: [[x0, y0, x1, y1, label]] (the shot's focus, page coordinates:
//                       a background person over more than 3% of it fails; 26 Nov a walker crossed the tower's sticker close-up) }
//   lineCheck(lines)    host lines against the picture: a line about an event never starts before the event is shown (after),
//                       a line sits wholly inside its shot (within: no subtitle running over a cut), and stays up long enough to
//                       read (>= 1 s, and 17 characters a second at most: the usual subtitle reading speed).
//                       lines: [{ t0, t1, text, after: <time the thing is shown>, within: [a, b] }] (page times)

const TOUCH_CELLS = 2, CROSS_CELLS = 6;    // 1 cell = 4x4 px at 1080p
function contactCheck(spec) { const out = [], step = spec.step || 0.4, base = { host: false, cast: 'none', extras: false, words: true };
  const ok = (a, b) => (spec.touch || []).some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  for (let t = spec.shot[1] + 0.05; t < spec.shot[2]; t += step) {
    const B0 = grab_(spec.view, t, base).img, M = {}, A = {}, bad = [];
    for (const who of spec.cast || []) { A[who] = grab_(spec.view, t, { ...base, cast: who }).img; M[who] = diff_(B0, A[who]); }
    const both = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] && b[i]) n++; return n; };
    const names = Object.keys(M);
    for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) { const n = both(M[names[i]], M[names[j]]);
      if (n > TOUCH_CELLS && !ok(names[i], names[j])) bad.push(names[i] + ' touches ' + names[j] + ' (' + n + ' cells)'); }
    if (spec.size && spec.mv) { const z = shotCam(spec.mv, spec.shot, t).z;     // pixel frame-cut: only the top of a head peeking in at the bottom edge
      for (const who of names) { const m = M[who]; let y0 = CH, y1 = -1; for (let i = 0; i < m.length; i++) if (m[i]) { const y = Math.floor(i / CW); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        const full = (spec.size[who] || 0) * z * CH / H; if (y1 >= CH * 0.9 && full && (y1 - y0 + 1) < 0.45 * full) bad.push('only the top of ' + who + ' shows at the bottom edge'); } }
    if (spec.crowd !== false) { const ex = diff_(B0, grab_(spec.view, t, { ...base, extras: true }).img);
      for (const who of names) { const m = M[who]; let y0 = CH, y1 = 0;
        for (let i = 0; i < m.length; i++) if (m[i]) { const y = Math.floor(i / CW); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        const yh = y0 + (y1 - y0) * 0.28, alone = A[who], withEx = grab_(spec.view, t, { ...base, cast: who, extras: true }).img;
        let front = 0, head = 0;
        const inner = i => m[i] && m[i - 1] && m[i + 1] && m[i - CW] && m[i + CW];   // inside the outline: an extra behind only touches edge cells
        for (let i = CW; i < m.length - CW; i++) if (m[i] && ex[i]) { const j = i * 4;
          if (inner(i) && Math.abs(alone[j] - withEx[j]) + Math.abs(alone[j + 1] - withEx[j + 1]) + Math.abs(alone[j + 2] - withEx[j + 2]) > 60) front++;
          else if (Math.floor(i / CW) <= yh) head++; }
        if (front > CROSS_CELLS) bad.push('a background person walks in front of ' + who + ' (' + front + ' cells)');
        else if (head > CROSS_CELLS) bad.push('a background person passes behind ' + who + "'s head (" + head + ' cells)'); }
      for (const [x0, y0, x1, y1, label] of spec.keep || []) { const [a, b2] = toScreen(spec.mv, spec.shot, t, x0, y0), [c2, d] = toScreen(spec.mv, spec.shot, t, x1, y1); let n = 0, tot = 0;
        for (let y = Math.max(0, Math.floor(b2 / 4)); y < Math.min(CH, Math.ceil(d / 4)); y++) for (let x = Math.max(0, Math.floor(a / 4)); x < Math.min(CW, Math.ceil(c2 / 4)); x++) { tot++; if (ex[y * CW + x]) n++; }
        if (tot && n / tot > 0.03) bad.push('a background person covers ' + label + ' (' + Math.round(100 * n / tot) + '%)'); } }
    if (bad.length) out.push([+t.toFixed(2), bad]); }
  return out; }

function lineCheck(lines) { const out = [];
  for (const l of lines) { const d = l.t1 - l.t0, need = Math.max(1, l.text.length / 17), bad = [];
    if (l.after != null && l.t0 < l.after - 0.05) bad.push('starts ' + (l.after - l.t0).toFixed(2) + ' s before the thing it talks about is shown');
    if (l.within && (l.t0 < l.within[0] - 0.01 || l.t1 > l.within[1] + 0.01)) bad.push('runs outside its shot (' + l.within.map(x => x.toFixed(2)).join('–') + ')');
    if (d < need - 0.01) bad.push('up ' + d.toFixed(2) + ' s, needs ' + need.toFixed(2) + ' s to read');
    if (bad.length) out.push([+l.t0.toFixed(2), l.text, bad]); }
  return out; }

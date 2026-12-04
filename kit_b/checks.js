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
//   layoutCheck(spec)   word overlays (cues, name tags, headers, the counter) against each other, the frame edge and the drawing under
//                       them (owner 27 Nov: "elements that overlap instead of being well laid out with some padding"; name tags "in places
//                       that we can read them well. There it overlaps with some graphs"). Every `step` s of every view the frame is drawn
//                       twice: with the overlays (layoutRec in core.js records their screen boxes) and without (RENDER.labels = false).
//                       A settled overlay fails when its box, padded by `pad` px, meets another overlay's; when it comes within `margin`
//                       px of the frame edge; or when the drawing under it is busy (outlines, graphs, people, the host): more than `busy`
//                       of the sampled pixels under it sit on a hard edge.
//                       spec: { shots, draw(t), canvas, step (0.25), pad (12), margin (24), busy (0.04), skip: { view: reason },
//                       allow: { view: { label: reason } } }. Rows: [view, t, label, problem], each problem once per view.

const TOUCH_CELLS = 2, CROSS_CELLS = 6;    // 1 cell = 4x4 px at 1080p
function contactCheck(spec) { const out = [], step = spec.step || 0.4, base = { host: false, cast: 'none', extras: false, words: true };
  const ok = (a, b) => (spec.touch || []).some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  for (let t = spec.shot[1] + 0.05; t < spec.shot[2]; t += step) {
    const B0 = grab_(spec.view, t, base).img, M = {}, A = {}, bad = [];
    for (const who of spec.cast || []) { A[who] = grab_(spec.view, t, { ...base, cast: who }).img; M[who] = diff_(B0, A[who]); }
    // 30 Nov (Anthropic Part 3, chairs_tag 80.75): drawing ANY one person made the GPU anti-alias a wall chart's top edge a shade
    // lighter, far from every person (it stays when the person is clipped to the lower frame), so all ten trustee pairs "touched" on
    // the same 71 cells. A cell that changes for EVERY one of 3+ people drawn alone is that side effect of "someone is drawn", never
    // one person's ink: drop it. Two-person casts keep every cell (there "every" is just the pair).
    if (Object.keys(M).length >= 3) { const ms = Object.values(M);
      for (let i = 0; i < ms[0].length; i++) if (ms.every(m => m[i])) for (const m of ms) m[i] = 0; }
    const both =(a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] && b[i]) n++; return n; };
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

function layoutCheck(spec) { const out = [], seen = new Set(), step = spec.step || 0.25, pad = spec.pad ?? 12, mg = spec.margin ?? 24, busyMax = spec.busy ?? 0.04;
  const ctx = spec.canvas.getContext('2d');
  for (const sh of spec.shots) { const id = sh[0]; if (id.includes(':') || (spec.skip || {})[id]) continue; const allow = (spec.allow || {})[id] || {};
    for (let t = sh[1] + 0.05; t < sh[2] - 0.02; t += step) {
      LAYOUT = []; spec.draw(t); const rec = LAYOUT; LAYOUT = null;
      // keep settled overlays that show in the frame (a box wholly off frame is not seen), the last record of each
      const B = []; for (const r of rec) { if (!r.settled || allow[r.label] || r.box[2] <= 0 || r.box[0] >= W || r.box[3] <= 0 || r.box[1] >= H) continue; const i = B.findIndex(b => b.kind === r.kind && b.label === r.label); if (i >= 0) B[i] = r; else B.push(r); }
      if (!B.length) continue;
      const bad = (lab, why) => { const key = id + '|' + lab + '|' + why.split(' (')[0]; if (seen.has(key)) return; seen.add(key); out.push([id, +t.toFixed(2), lab, why]); };
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i].box, b = B[j].box;
        if (a[0] - pad < b[2] + pad && b[0] - pad < a[2] + pad && a[1] - pad < b[3] + pad && b[1] - pad < a[3] + pad) bad(B[i].label, 'overlaps "' + B[j].label + '" (needs ' + 2 * pad + ' px between them)'); }
      for (const r of B) { const [x0, y0, x1, y1] = r.box; if (x0 < mg || y0 < mg || x1 > W - mg || y1 > H - mg) bad(r.label, 'within ' + mg + ' px of the frame edge (box ' + r.box.map(Math.round).join(',') + ')'); }
      RENDER = { host: true, cast: 'all', extras: true, words: true, labels: false }; try { spec.draw(t); } finally { RENDER = null; }
      const img = ctx.getImageData(0, 0, W, H).data, L = i => 0.3 * img[i] + 0.59 * img[i + 1] + 0.11 * img[i + 2];
      for (const r of B) { if (r.kind === 'counter') continue;
        const x0 = Math.max(0, Math.floor(r.box[0])), y0 = Math.max(0, Math.floor(r.box[1])), x1 = Math.min(W - 3, Math.ceil(r.box[2])), y1 = Math.min(H - 3, Math.ceil(r.box[3])); let n = 0, e = 0;
        for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) { const i = (y * W + x) * 4, l = L(i); n++; if (Math.abs(l - L(i + 8)) > 70 || Math.abs(l - L(i + 8 * W)) > 70) e++; }
        if (n && e / n > busyMax) bad(r.label, 'sits on busy drawing (' + Math.round(100 * e / n) + '% hard edges under it)'); } } }
  return out; }

// Billion Counter look test, style B Marker Sketchbook (approved 25 Nov 2026). 10.6 s, every frame = draw(t).
// Since 26 Nov this file holds only the look test's own content (timing, places, acting, camera keys, sounds); everything
// reusable is the channel kit in 2D/Billion Counter/kit_b/ (see its README). Kit changes must keep this video identical:
//   .venv/bin/python "2D/Billion Counter/kit_b/frame_hash.py" check "2D/Billion Counter/channel/look_test_b/lt.html" look_test_b
// The host says hello on his page, the page turns into a full-frame story (he steps out), then he leans back in.
const VO = { l1: 0.35, l2: 4.85, l3: 8.75 }, END = 10.6;
const WT = { hey: 0.35, forty: 1.85, became: 2.71, company: 3.43, year: 4.85, four: 5.39, two: 6.07, and: 6.75, busy: 7.31, white: 7.57, zero: 8.83, chairs: 9.03 };
const SHOTS = [['s1a', 0, 1.85], ['s1b', 1.85, 4.15], ['turn', 4.15, 4.75], ['s2a', 4.75, 6.75], ['s2b', 6.75, 8.6], ['s3', 8.6, END]];
const SUBS = [[0.35, 1.05, 'Hey guys!'], [1.07, 2.71, "Let's find out how $40,000"], [2.71, 4.1, 'became a company.'],
  [4.85, 6.75, 'Year 1. 4 people, 2 desks,'], [6.75, 8.5, 'and 1 very busy whiteboard.'], [8.75, 10.3, 'And 0 chairs.']];
const LEDGER_B = [{ v: '$0', strike: [1660, 1742] }, { v: '$40,000', t: WT.forty }];
const HOSTV = [[VO.l1, TALK.l1], [VO.l3, TALK.l3]];        // the lines the host says on screen (l2 is over the story)

// ---------- the host's page ----------
const NUM = { x: 1150, y: 470, size: 168 };
function pageHost(c, t) { const tc = twos(t);
  paperB(c, 2); spiral(c);
  for (const [sx, sy, s] of [[1650, 250, 1], [820, 230, 0.7], [1690, 760, 0.8]]) mshape(c, cc => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = (i % 2 ? 14 : 34) * s; i ? cc.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr) : cc.moveTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } cc.closePath(); }, PB.marigold, { seed: sx });
  // the number writes on at "$40,000", gets circled at "became", a company doodle at "company"
  writeOn(c, t, WT.forty, '$40,000', NUM.x, NUM.y, NUM.size, PB.teal, { rate: 25, seed: 3, lw: 5.5 });
  circleOn(c, t, WT.became, NUM.x, NUM.y - 60, 360, 140);
  const dp = drawOn(c, t, WT.company, [[1090, 690], [1090, 625], [1140, 595], [1190, 625], [1190, 690], [1090, 690]]);
  if (dp > 0) { if (dp > 0.6) { c.save(); c.globalAlpha = E((dp - 0.6) / 0.4); for (const [wx, wy] of [[1103, 632], [1153, 632], [1103, 660], [1153, 660]]) mshape(c, cc => cc.rect(wx, wy, 22, 20), PB.marigold, { seed: wx + wy, lw: 2.6, dx: 3, dy: 2 }); c.restore(); }
    popIn(c, t, WT.company + 0.25, 1215, 676, cc => mtext(cc, 'A COMPANY', 0, 0, 42, null, { seed: 77, align: 'left' }), { rot: -0.05 }); }
  const hp = exclaim(c, t, WT.hey + 0.05, 930, 300, 'HEY!', { size: 96, seed: 71, lw: 4, rot: -0.12, until: WT.forty });
  shoutLines(c, [[820, 250, 846, 232], [826, 296, 856, 296], [820, 340, 846, 358]], hp > 0 && t < WT.forty);
  mtext(c, 'ep. 1', 1500, 930, 44, null, { seed: 72 }); mshape(c, cc => { cc.moveTo(1445, 950); cc.lineTo(1560, 948); }, null, { seed: 73, lw: 3 });
  for (const [cx, cy] of [[300, 330], [1620, 700]]) { mshape(c, cc => cc.arc(cx, cy, 26, 0, 7), PB.marigold, { seed: cx, dx: 3, dy: 2, lw: 3 }); mtext(c, '$', cx, cy + 12, 32, null, { seed: cy }); }
  // the host: wave hello -> point at the number -> hands on hips
  const k = act([[0, 'smirk', 'hips'], [WT.hey - 0.05, 'excited', 'wave'], [WT.forty, 'grin', 'point'], [WT.company, 'smirk', 'hips']], tc);
  shadowE(c, 540, 935, 150, 18, 0.12);
  drawFig(c, hostFig({ x: 540, y: 930, H: 640, ...k, look: 0.55, talk: mouthAt(t, HOSTV) }, tc, 1, talkW(tc, HOSTV)), PB, 5);
}

// ---------- the story room (a full-frame story shot: the host has stepped out) ----------
const DESK = [[1130, 260], [1400, 260]];
function roomBack(c) { paperB(c, 8); spiral(c);
  mshape(c, cc => cc.rect(80, 150, 1760, 590), '#CFEBDD', { seed: 21, dx: 9 });
  mshape(c, cc => { cc.moveTo(80, 740); cc.lineTo(1840, 740); cc.lineTo(1900, 930); cc.lineTo(20, 930); cc.closePath(); }, '#E3DAF2', { seed: 22 });
  mshape(c, cc => cc.rect(150, 230, 320, 270), PB.teal, { seed: 23 });
  c.save(); c.fillStyle = '#23706F'; for (const [bx, bw, bh] of [[160, 60, 90], [230, 50, 140], [290, 70, 70], [370, 50, 120], [420, 46, 60]]) c.fillRect(bx, 500 - bh, bw, bh); c.restore();
  mshape(c, cc => { cc.moveTo(310, 230); cc.lineTo(310, 500); cc.moveTo(150, 365); cc.lineTo(470, 365); }, null, { seed: 24 });
  mshape(c, cc => cc.rect(560, 215, 420, 260), '#FFFFFF', { seed: 25 });
  c.save(); c.lineCap = 'round'; c.lineWidth = 5; c.strokeStyle = PB.teal; c.beginPath(); c.rect(600, 260, 90, 64); c.moveTo(690, 292); c.lineTo(760, 292); c.stroke();
  c.strokeStyle = PB.coral; c.beginPath(); c.arc(800, 292, 38, 0, 7); c.stroke(); c.restore();
  for (let i = 0; i < 4; i++) mshape(c, cc => cc.rect(80 + (i % 2) * 26, 760 - i * 92, 170, 92), PB.coral, { seed: 30 + i });
  mshape(c, cc => { cc.moveTo(1760, 740); cc.lineTo(1830, 740); cc.lineTo(1820, 820); cc.lineTo(1770, 820); cc.closePath(); }, PB.coral, { seed: 40 });
  for (const [lx, ly, a] of [[1780, 690, -0.5], [1810, 680, 0.5], [1795, 650, 0]]) mshape(c, cc => cc.ellipse(lx, ly, 16, 42, a, 0, 7), PB.mint, { seed: lx });
}
function boardScribbles(c, t) {   // "one very busy whiteboard": new marks pile on from "busy"
  fillMarks(c, t, WT.busy, [[PB.lavender, [[610, 400], [700, 380], [790, 420], [900, 390]]], [PB.teal, [[830, 250], [940, 250], [940, 320], [830, 320], [830, 250]]], [PB.coral, [[620, 350], [660, 440], [700, 350], [740, 440]]],
    [PB.ink, [[760, 360], [860, 360]]], [PB.marigold, [[700, 230], [720, 270], [740, 230], [760, 270], [780, 230]]], [PB.coral, [[880, 430], [950, 430]]]]);
  exclaim(c, t, WT.white, 1020, 262, '!!', { size: 52, seed: 61, rot: 0 });
  mtext(c, 'v1 ??', 900, 280, 40, null, { seed: 26 });
}
// the cast (built like the host): positions and acting per time
const REP = { x0: -140, x1: 420, t0: 4.75, t1: 6.15, H: 400, y: 915 };
function cast(c, t) { const tc = twos(t);
  // founder at the whiteboard: points up at "whiteboard"
  const fk = act([[0, 'thinking', 'chin'], [WT.white - 0.12, 'excited', 'pointup']], tc);
  castFig(c, 'founder', { x: 1000, y: 900, H: 460, f: -1, ...fk, look: 0.5 }, 41, tc);
  // reporter walks in with a box, on her steps (1.5 leg lengths a step, |sin| bob, small rock)
  if (tc >= REP.t0) { const wk = walkAt(tc, REP), x = wk.x;
    castFig(c, 'reporter', { x, y: REP.y + wk.bob, H: REP.H, expr: 'smirk', pose: 'carry', look: 0.6, walk: wk.moving ? wk.ph : null, rot: wk.rot }, 42, tc);
    c.save(); c.translate(x, REP.y + wk.bob); c.rotate(wk.rot + life(42, tc).rot); mshape(c, cc => cc.rect(-68, -0.45 * REP.H - 48, 136, 96), '#D9B98A', { seed: 43 }); mshape(c, cc => { cc.moveTo(-68, -0.45 * REP.H - 22); cc.lineTo(68, -0.45 * REP.H - 22); }, null, { seed: 44 }); c.restore(); }
  // two typists (hands tap on twos)
  const tap = (s) => 0.012 * Math.max(0, Math.sin(tc * 23 + s));
  const ik = act([[0, 'thinking', 'type'], [WT.chairs + 0.35, 'cringe', 'cringe']], tc);
  castFig(c, 'engineer', { x: 1260, y: 880, H: 450, expr: 'thinking', pose: 'type', look: tc > WT.zero ? 0.9 : 0.1, tapL: tap(0), tapR: tap(1.7) }, 45, tc);
  castFig(c, 'intern', { x: 1530, y: 880, H: 420, ...ik, look: tc > WT.zero ? 0.9 : -0.5, tapL: ik.pose2 === 'type' ? tap(0.8) : 0, tapR: ik.pose2 === 'type' ? tap(2.4) : 0 }, 46, tc);
  for (const [dx, dw] of DESK) { mshape(c, cc => cc.rect(dx, 720, dw, 200), PB.marigold, { seed: dx });
    mshape(c, cc => { cc.moveTo(dx + 70, 718); cc.lineTo(dx + 81, 646); cc.lineTo(dx + 181, 646); cc.lineTo(dx + 191, 718); cc.closePath(); }, '#C9CED6', { seed: dx + 1 }); }
  mshape(c, cc => { cc.rect(1165, 668, 34, 46); }, '#FFFFFF', { seed: 49 });
}
function storyMarks(c, t) {
  writeOn(c, t, WT.year, 'YEAR 1', 560, 192, 58, null, { rate: 34, pop: true, seed: 50, align: 'left' });                    // "Year 1" tag
  countHeads(c, t, WT.four, [[1000, 380], [walkAt(twos(t), REP).x, 455], [1260, 410], [1530, 440]], { until: 6.75 });          // "four people"
  DESK.forEach(([dx, dw], i) => circleOn(c, t, WT.two + i * 0.14, dx + dw / 2, 800, dw * 0.62, 105, { dur: 0.3, lw: 7, seed: 31 + i, until: 6.75 }));   // "two desks"
  swipeLabel(c, t, WT.chairs, 500, 830, 'CHAIRS: 0', { rot: -0.04, box: [-14, -50, 256, 18], tx: 120 });                        // "zero chairs"
}
function story(c, t, shot) { roomBack(c); boardScribbles(c, t); cast(c, t); storyMarks(c, t);
  if (shot === 's3') { const tc = twos(t), d = t - 8.6, s = springIn(d / 0.9 * 1.4);       // the host leans back in from the right edge
    const k = act([[0, 'deadpan', 'crossed'], [9.9, 'smirk', 'crossed']], tc);
    drawFig(c, hostFig({ x: lerp(2160, 1800, s), y: 1130, H: 700, ...k, look: -0.6, talk: mouthAt(t, HOSTV), rot: -0.05 }, tc, 3, talkW(tc, HOSTV)), PB, 9); }
}

// ---------- camera: [zoom, focus x, focus y] eased across each shot ----------
const CAM = { s1a: [[1.0, 960, 540], [1.035, 930, 535]], s1b: [[1.42, 900, 462], [1.46, 915, 455]], s2a: [[1.1, 900, 560], [1.13, 960, 555]],
  s2b: [[1.6, 830, 420], [1.64, 850, 412]], s3: [[1.0, 960, 540], [1.025, 990, 540]] };
function world(c, shot, t) { withCam(c, camAt(CAM[shot], SHOTS.find(x => x[0] === shot), t), cc => { if (shot[1] === '1') pageHost(cc, t); else story(cc, t, shot); }); }
function frame(c, t) { const sh = shotAt(SHOTS, t);
  if (sh[0] === 'turn') pageTurn(c, E((t - 4.15) / 0.6), a => world(a, 's1b', Math.min(t, 4.15)), b => world(b, 's2a', 4.75)); else world(c, sh[0], t); }
function draw(t) { drawVideo(X, t, { shots: SHOTS, frame, overlay: (c, tt) => ledger(c, tt, LEDGER_B), subs: SUBS }); }
// sound events (one per visible event, on its frame)
function events() { const ev = [];
  ev.push([WT.forty, SND.write, -8], [WT.forty + 0.3, SND.write, -12], [WT.became, SND.write, -9], [WT.company, SND.write, -10], [WT.company + 0.25, SND.pop, -12]);
  ev.push([4.15, SND.turn, -4], [WT.year, SND.pop, -10]);
  ev.push(...stepEvents(REP.t0, REP.t1, REP.x1 - REP.x0));
  for (let i = 0; i < 4; i++) ev.push([WT.four + i * 0.15, SND.badge, -12]);
  ev.push([WT.two, SND.write, -10], [WT.two + 0.14, SND.write, -12]);
  ev.push([WT.busy, SND.write, -9], [WT.busy + 0.33, SND.write, -11], [WT.white, SND.pop, -12]);
  ev.push([8.6, SND.swoosh, -10], [WT.chairs, SND.pop, -9]);
  return { events: ev, beds: [[SND.typing, 4.75, 6.75, -24], [SND.typing, 8.6, END, -26], [SND.office, 4.75, END, -26]] };
}

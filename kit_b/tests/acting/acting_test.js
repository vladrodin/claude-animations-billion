// Billion Counter kit B TEST (26-27 Nov 2026): acting.js, the owner's vid4 Part 1 notes 1 + 6 + 7 ("remove the subtitles", "still vibe",
// "more sound effects") and the 27 Nov follow-up ("emotion sounds", "have fun with the environment"). No subtitles, no voice: a 21.8 s
// stand-in office story where something happens about every second, each beat a small cause -> effect:
//   A wide   an investor walks in, offers a cheque, the founder takes it ("$124M"), gasps and jumps; that wakes the engineer asleep at
//            his desk in the back (Z's, snoring), who jolts and types like mad; the partner grabs the founder's arm and giggles
//   B insert the whiteboard: a checklist ticks in (MONEY, TEAM, PRICE ?), then "$ ???" slaps on and gets circled
//   C two    the founder scratches his head ("hmm", "ALL SLICES?"), she pokes his arm, he turns, nods ("mm-hmm"), points up: "aha!"
//   E med    the founders sign the contract on a clipboard and cheer ("SIGNED"); BEHIND them, small (owner 27 Nov: fun is background,
//            never the focus), the engineer throws a paper plane at the intern, it bonks his cap, he turns ("hmph"), she chuckles
//   D wide   three of them carry boxes out; the founder stops, looks back and sighs ("QUIT")
const VO = {}, END = 21.8, DT = 4.0;   // DT: shot D starts 4 s later than in the first test (shot E went in before it)
const SHOTS = [['A', 0, 5.6], ['B', 5.6, 9.8], ['C', 9.8, 13.4], ['E', 13.4, 17.4], ['D', 17.4, END]], shotOf = k => SHOTS.find(s => s[0] === k);
const OFFICE = { board: false, door: null, extras: false };   // no EXIT sign: they walk out the other way   // the place's own walkers off: our engineer is the background business
const SEEDS = { founder: 61, reporter: 62, investor: 63, engineer: 64, intern: 65 };
const CHQ = (c, x, y, rot = 0, s = 1) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => q.rect(-78, -36, 156, 72), '#FFF6D8', { seed: 801, dx: 2, dy: 2, lw: 2.6 }); mshape(c, q => q.rect(-78, -36, 156, 14), PB.mint, { seed: 802, dx: 1, dy: 1, lw: 2 });
  mtext(c, '$', -46, 22, 34, PB.teal, { seed: 803 }); mshape(c, q => { q.moveTo(-20, 18); q.lineTo(60, 18); }, null, { seed: 804, lw: 2.4 }); c.restore(); };

// ---------- A · the cheque ----------
const MVA = MOVE.push([1.12, 760, 560]);
const WALK_I = { x0: 1900, x1: 1060, t0: 0.2, t1: 1.5, H: 450 };
function peopleA(t) { const tc = twos(t), w = walkAt(tc, WALK_I);
  const inv = { x: w.x, y: 912, H: 450, f: -1, hop: w.bob, rot: w.rot, walk: w.moving ? w.ph : null, ...act([[0, 'grin', 'hang'], [1.6, 'grin', 'give'], [2.95, 'smirk', 'hang']], tc) };
  const invR = [['nod', 4.4, { vox: false }]];
  // the cheque: in the investor's hand, handed over 2.55-2.9, then in the founder's hand
  const fBase = { x: 720, y: 910, H: 440, f: 1, look: 0.5 }, invP = perform(inv, invR, tc), giveAt = handOf('investor', invP, 'r');
  reachPose('takeA', fBase, 'r', giveAt, 'open');
  const fo = { ...fBase, ...act([[0, 'smirk', 'hang'], [2.2, 'thinking', 'takeA'], [2.95, 'thinking', 'hold']], tc) };
  const fR = [['surprise', 3.15, { pose: 'whoa1' }], ['nudged', 3.8, { dir: -1 }]], fP = perform(fo, fR, tc), takeAt = handOf('founder', fP, 'r');
  const chq = tc < 2.55 ? [...giveAt, 0] : handOver(tc, 2.55, 0.35, giveAt, takeAt, 40);
  // the partner grabs his arm (her hand on his upper arm, wherever he is), then laughs
  // she steps in to grab his arm
  const dBase = { x: lerp(420, 530, E((tc - 3.4) / 0.28)), y: 915, H: 420, f: 1, look: 0.6 }, sh = [fP.x - 0.08 * fP.H, fP.y - 0.5 * fP.H + (fP.hop || 0)];
  reachPose('grabA', dBase, 'r', sh, 'open');
  const dn = { ...dBase, ...act([[0, 'grin', 'hang'], [3.7, 'excited', 'grabA'], [4.2, 'laughing', 'grabA'], [5.2, 'grin', 'hang']], tc) };
  // the engineer in the back is asleep at his desk; the founder's gasp (3.25) wakes him (3.5): he jolts, then types like mad
  const eg = { x: 1265, y: 880, H: 450, f: -1, ...(tc < 3.5 ? busy('sleep', tc, 3, 450) : tc < 4.4 ? { pose: 'whoa', expr: 'shocked' } : { ...busy('type', tc * 1.6, 3), expr: 'cringe' }) };
  return { inv, invR, fo, fR, dn, dR: [['laugh', 4.2, { pose: 'grabA' }]], eg, chq }; }   // she keeps hold of his arm while she laughs
function shotA(c, t) { const s = shotOf('A'), tc = twos(t), P = peopleA(t);
  drawShot(c, MVA, s, t, q => { drawPlace(q, 'office', t, OFFICE, {
    far: cc => { const p = actFig(cc, 'engineer', P.eg, SEEDS.engineer, tc, [['wake', 3.5]]); if (tc < 3.5) zzz(cc, t, 1250, 470); },
    near: cc => { carryClip(cc, P.dn, P.dR, tc); actFig(cc, 'reporter', P.dn, SEEDS.reporter, tc, P.dR); actFig(cc, 'founder', P.fo, SEEDS.founder, tc, P.fR); actFig(cc, 'investor', P.inv, SEEDS.investor, tc, P.invR);
      CHQ(cc, P.chq[0], P.chq[1] - 10, P.chq[2] - 0.08); } });
    cue(q, t, 3.05, '$124M', 960, 290, { size: 92, until: 5.3 }); }); }

// ---------- B · the checklist on the whiteboard ----------
const MVB = MOVE.push(frameOf('office', 'insert', 'board'));
const LIST = [{ t: 6.0, text: 'MONEY', mark: 'tick' }, { t: 6.7, text: 'TEAM', mark: 'tick' }, { t: 7.4, text: 'PRICE', mark: 'q', mt: 7.95 }];
function shotB(c, t) { drawShot(c, MVB, shotOf('B'), t, q => { drawPlace(q, 'office', t, OFFICE, {});
  checklist(q, t, 590, 300, LIST, { size: 44, gap: 1.32 }); cue(q, t, 8.3, '$ ???', 880, 395, { size: 50, rot: -0.08 }); circleOn(q, t, 8.75, 880, 380, 92, 44, { lw: 5 }); }); }

// ---------- C · head scratch, elbow, nod ----------
const MVC = MOVE.hand([1.6, 640, 680], { hand: 1.6 });
function shotC(c, t) { const tc = twos(t), s = shotOf('C');
  const fo = { x: 720, y: 910, H: 440, ...turnAt(tc, 11.25, 1, 1, -0.6), look: tc < 11.25 ? 0.5 : -0.6, ...act([[0, 'thinking', 'hang'], [11.6, 'grin', 'hang'], [12.25, 'excited', 'pointup']], tc) };   // nod, then "aha!"
  // she pokes his upper arm (10.9), he jolts, turns to her and nods
  const dBase = { x: 530, y: 915, H: 420, f: 1, look: 0.6 };   // still where she stepped in at the end of A
  reachPose('pokeC', dBase, 'r', [fo.x - 0.07 * fo.H, fo.y - 0.52 * fo.H], 'point');
  const dn = { ...dBase, ...act([[0, 'smirk', 'hang'], [10.9, 'smirk', 'pokeC'], [11.4, 'proud', 'hang']], tc) };
  drawShot(c, MVC, s, t, q => { drawPlace(q, 'office', t, OFFICE, {
    near: cc => { carryClip(cc, dn, [], tc); actFig(cc, 'reporter', dn, SEEDS.reporter, tc, []); actFig(cc, 'founder', fo, SEEDS.founder, tc, [['scratch', 10.0], ['nudged', 11.05, { dir: 1 }], ['nod', 11.7]]); } });
    cue(q, t, 10.15, 'ALL SLICES?', 1010, 430, { style: 'pop', size: 62, until: 12.9 }); exclaim(q, t, 12.3, 790, 430, '!', { size: 70 }); }); }

// ---------- E · signing, with office hours in the background ----------
// Owner 27 Nov: the fun is background the viewer may choose to watch, never the focus. The STORY is in front (the founders sign and
// cheer, "SIGNED"); the paper plane plays small at the desks behind, its sounds about 8 dB under the story's. The camera frames the pair.
const MVE = MOVE.push([1.3, 950, 600]), E0 = 13.4, GO = 0.9;                    // GO: the gag starts 0.9 s in, after the story beat has the eye
const HEAD_I = [1535, 880 - 420 + 0.2 * 420];                                    // the colleague's head (desk2, H 420)
const CLIP = (c, x, y) => { mshape(c, q => q.rect(x - 34, y - 50, 68, 92), '#FFFFFF', { seed: 811, dx: 2, dy: 1, lw: 2.4 }); mshape(c, q => q.rect(x - 14, y - 56, 28, 12), PT.steel, { seed: 812, dx: 1, dy: 1, lw: 2 });
  for (let k = 0; k < 3; k++) mshape(c, q => { q.moveTo(x - 22, y - 28 + k * 16); q.lineTo(x + 22, y - 28 + k * 16); }, null, { seed: 813 + k, lw: 1.8 }); };
// she carries the clipboard in her far hand: drawn BEFORE her, so her fist sits on top of its clip
const carryClip = (cc, o, list, tc) => { const h = handOf('reporter', perform({ ...o }, list, tc), 'l'); CLIP(cc, h[0], h[1] + 40); };
function shotE(c, t) { const tc = twos(t), u = tc - E0, g = u - GO;
  // in front: she holds out the contract on a clipboard, he turns, signs, they cheer
  // she steps back from where she poked him in C (530 -> 450) so the clipboard shows between them; she has carried the contract
  // (clipboard in her far hand) since shot A and now holds it out
  const st = E(clamp(u / 0.35)), dn = { x: lerp(530, 450, st), y: 915, H: 420, f: 1, look: 0.6, hop: -Math.sin(st * Math.PI) * 8, ...act([[0, 'grin', 'hold'], [1.6, 'laughing', 'hold'], [2.8, 'proud', 'hips']], u) };
  const dR = [['laugh', E0 + 1.8, { pose: 'hold' }]];
  const fB = { x: 720, y: 910, H: 440, ...turnAt(tc, E0 + 0.2, 1, -1, 0.5), look: 0.5 };
  const eg = { x: 1265, y: 880, H: 450, f: 1, look: 0.6, ...(g < 1.8 ? act([[-9, 'smirk', 'type'], [0, 'smirk', 'hold'], [0.6, 'smirk', 'pointup'], [1.0, 'grin', 'flick']], g) : { ...busy('type', tc * 1.5, 3), expr: g < 3.2 ? 'cringe' : 'grin', look: g < 3.2 ? -0.7 : 0.6 }) };
  if (g < 0) Object.assign(eg, busy('type', tc, 3), { expr: 'smirk' });
  const turned = g >= 1.75 && g < 3.0, fI = turned ? -1 : 1, sq = (Math.abs(g - 1.75) < 0.1 || Math.abs(g - 3.0) < 0.1) ? 0.96 : 1;
  const it = { x: 1535, y: 880, H: 420, f: fI, syR: sq, ...(g < 1.55 || g >= 3.2 ? busy('type', tc, 5) : { pose: 'hang', expr: 'fedup', look: 0.6 }) };
  const iR = [['flinch', E0 + GO + 1.55, { vox: false }], ['angry', E0 + GO + 1.85, { voice: 'f' }]];
  drawShot(c, MVE, shotOf('E'), t, q => { drawPlace(q, 'office', t, OFFICE, {
    far: cc => { const p = actFig(cc, 'engineer', eg, SEEDS.engineer, tc, []); actFig(cc, 'intern', it, SEEDS.intern, tc, iR);
      const hand = handOf('engineer', p, 'r'), pl = g < 1.0 ? null : thrown(tc, E0 + GO + 1.0, 0.55, hand, HEAD_I, 880, { arc: 80 });
      if (g >= 0 && !pl) paperPlane(cc, hand[0], hand[1] - 8, -0.4, 0.9); else if (pl) paperPlane(cc, pl.x, pl.y, pl.rot, 0.9); },
    near: cc => { const dP = actFig(cc, 'reporter', dn, SEEDS.reporter, tc, dR), cb = handOf('reporter', dP, 'r'), cp = [cb[0], cb[1] - 30];
      CLIP(cc, cp[0], cp[1]);
      const sg = u >= 0.5 && u < 1.4, wig = sg ? [Math.sin(u * 40) * 10, Math.sin(u * 23) * 6] : [0, 0];
      reachPose('signE', fB, 'r', [cp[0] + 8 + wig[0], cp[1] + 4 + wig[1]], 'fist');
      const fo = { ...fB, ...act([[0, 'excited', 'hang'], [0.3, 'thinking', 'signE'], [1.45, 'excited', 'hang'], [2.8, 'proud', 'hips']], u) };
      const fP = actFig(cc, 'founder', fo, SEEDS.founder, tc, [['cheer', E0 + 1.6]]);
      // the pen in his fist, tip on the paper
      if (u >= 0.3 && u < 1.45) { const [hx, hy] = handOf('founder', fP, 'r'); mshape(cc, q => { q.moveTo(hx + 4, hy - 30); q.lineTo(hx - 6, hy + 12); }, null, { seed: 815, lw: 6 }); } } });
    cue(q, t, E0 + 1.5, 'SIGNED', 625, 330, { size: 80, rot: -0.05, until: E0 + 3.7 }); }); }
const GB = -8;   // the background gag sits ~8 dB under the story's sounds
const E_EVENTS = () => [[E0 + 0.05, SND.step, -22], [E0 + 0.25, 'quick-swoosh-accent', -24], [E0 + 0.35, PROP_SND.grab, -22], [E0 + 0.5, PROP_SND.sign, -16], ...reactEvents([['cheer', E0 + 1.6]]),
  ...voxEvents([['cheer', E0 + 1.6]], 'm'), ...voxEvents([['laugh', E0 + 1.8]], 'f'), [E0 + 2.8, 'quick-swoosh-accent', -26],
  // background: the paper plane
  [E0 + GO + 0.6, 'sweep-small', -22 + GB], [E0 + GO + 1.0, PROP_SND.throw, -14 + GB], [E0 + GO + 1.55, PROP_SND.bonk, -10 + GB], [E0 + GO + 1.75, 'quick-swoosh-accent', -22 + GB],
  ...voxEvents([['angry', E0 + GO + 1.85]], 'f', -24 + GB), [E0 + GO + 2.1, 'vox-nervous-chuckle', voxGain('vox-nervous-chuckle', -24 + GB)],
  [E0 + GO + 3.0, 'quick-swoosh-accent', -24 + GB], ...busyEvents('type', E0, E0 + GO + 1.55, 5, { gain: -30 }), ...busyEvents('type', E0 + GO + 1.8, E0 + 4.0, 3, { gain: -30 })];

// ---------- D · the walk-out ----------
const MVD = MOVE.push([1.0, 960, 540]);
const WK = { intern: { x0: 790, x1: -260, t0: 13.6 + DT, t1: 15.8 + DT, H: 420 }, reporter: { x0: 1030, x1: -260, t0: 13.9 + DT, t1: 16.5 + DT, H: 420 }, founder: { x0: 1580, x1: 330, t0: 14.2 + DT, t1: 16.0 + DT, H: 440 } };   // start marks clear of the engineer at his desk (x 1265)
function shotD(c, t) { const tc = twos(t);
  drawShot(c, MVD, shotOf('D'), t, q => { drawPlace(q, 'office', t, OFFICE, { far: cc => actFig(cc, 'engineer', { x: 1265, y: 880, H: 450, f: -1, ...busy('type', tc, 3) }, SEEDS.engineer, tc, []), near: cc => {
    for (const k of ['intern', 'reporter', 'founder']) { const w = walkAt(tc, WK[k]), back = k === 'founder' ? turnAt(tc, 16.1 + DT, -1, 1) : { f: -1 };
      const o = { x: w.x, y: 912, H: WK[k].H, ...back, hop: w.bob, rot: w.rot, walk: w.moving ? w.ph : null, look: 0.5, ...act([[0, k === 'founder' ? 'deadpan' : 'deadpan', 'carry']], tc) };
      const p = actFig(cc, k, o, SEEDS[k], tc, k === 'founder' ? [['worry', 16.25 + DT, { pose: 'carry', D: 1.5 }]] : []);
      const [lx, ly] = handOf(k, p, 'l'), [rx, ry] = handOf(k, p, 'r'); PROPS.box(cc, (lx + rx) / 2, (ly + ry) / 2 + 40, { s: 0.85, seed: 190 + SEEDS[k] }); } } });
    cue(q, t, 14.0 + DT, 'QUIT', 1500, 300, { size: 120, until: 16.3 + DT }); }); }

// ---------- assembly ----------
const VIEW = { A: shotA, B: shotB, C: shotC, E: shotE, D: shotD };
function frame(c, t) { VIEW[shotAt(SHOTS, t)[0]](c, t); }
function draw(t) { drawVideo(X, t, { boil: BOIL_CALM, shots: SHOTS, frame }); }
const CUES = [{ t: 3.05 }, { t: 6.0, kind: 'list', items: LIST }, { t: 8.3 }, { t: 8.75, kind: 'tick' }, { t: 10.15, kind: 'pop' }, { t: E0 + 1.5 }, { t: 14.0 + DT }];
function events() { const ev = [...cueEvents(CUES),
    // A
    ...stepEvents(WALK_I.t0, WALK_I.t1, 840), [1.65, PROP_SND.paper, -16], [2.55, PROP_SND.cheque, -14], [3.4, SND.step, -20], [3.75, PROP_SND.grab, -18],
    ...reactEvents([['surprise', 3.15], ['nudged', 3.8], ['wake', 3.5]]), ...voxEvents([['surprise', 3.15]], 'm'), ...voxEvents([['laugh', 4.2]], 'f'),
    ...busyEvents('sleep', 0, 3.5), ...voxEvents([['wake', 3.5]], 'm'), ...busyEvents('type', 4.4, 5.6, 3),
    // C
    ...reactEvents([['nudged', 11.05]]), [10.95, PROP_SND.tap, -18], [12.3, SND.pop, -12], ...voxEvents([['scratch', 10.0], ['nod', 11.7]], 'm'),
    // E
    ...E_EVENTS(),
    // D
    [13.45 + DT, PROP_SND.box, -22], ...busyEvents('type', 17.4, END, 3, { gain: -30 }),
    ...stepEvents(WK.intern.t0, WK.intern.t1, 1050), ...stepEvents(WK.reporter.t0, WK.reporter.t1, 1290), ...stepEvents(WK.founder.t0, WK.founder.t1, 1250),
    [16.1 + DT, 'paper-flick', -22], ...voxEvents([['worry', 16.25 + DT]], 'm')];
  return { events: ev, beds: [['office-ambience', 0, END, bedGain('office-ambience', -39)]] }; }
// the "is it alive?" check (precheck.py runs it): no stretch over 1.8 s inside a shot without a visible, heard action
function CHECK_ALIVE() { return { test: aliveCheck(events().events, SHOTS) }; }

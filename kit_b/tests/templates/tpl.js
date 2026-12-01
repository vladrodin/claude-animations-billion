// kit_b templates demo (1-2 Dec 2026, TEMPLATES_PLAN.md step 6): the two templates block K does not use, on a minimal page, for the owner's
// sheet. No voice: times are plain seconds. Stills: render.py tests/templates/tpl.html --stills 3.2 8.6
const VO = {}, END = 10, SHOTS = [['doc', 0, 5], ['card', 5, END]];
const VIEWS = {}, EVENT_BLOCKS = [], HOSTS = {}, BEDS = [], SEED = {};
const V0 = id => SHOTS.find(s => s[0] === id)[1], V1 = id => SHOTS.find(s => s[0] === id)[2];
// DOC: a memo slides onto a desk, two lines write on, UNDER REVIEW slams down (Part 5 raid's review_memo, as a template)
const dDoc = tplDoc({ t0: 0.3, head: { text: 'MEMO', col: PB.teal }, lines: [[0.9, 'VENDOR REVIEW'], [1.5, 'ANTHROPIC PBC'], [0, ''], [0, ''], [0, '']],
  stamp: { t: 2.4, text: 'UNDER REVIEW' }, tag: { text: 'PENTAGON · MEMO', t: 1.0 }, cue: { text: 'REAL CONCERNS', t: 3.0, x: 450, y: 900 }, desk: { col: PT.woodDk }, seed: 9100 });
tplUse('doc', dDoc, { a: [1.0, 960, 560], b: [1.04, 975, 560], hits: [[2.4, 9]] });
// CARD: a reply card slides in over a wall, its lines write on, one word is underlined, a pin pops (Part 4 reddit's reply_card)
const dCard = tplCard({ t0: 5.4, lines: [[5.9, 'WE DISAGREE'], [6.5, 'WITH THESE'], [7.1, 'CLAIMS AND'], [7.7, 'WILL DEFEND', 50, PB.coral]], under: { t: 8.2, line: 3, word: 'DEFEND' }, pin: 8.4, x: 1100, seed: 9200 });
tplUse('card', { draw(c, t) { roomShell(c, { wall: '#E6E0F0', floor: PT.lav, wallPat: 'panels', seed: 9300 }); PROPS.window(c, 300, 260, 360, 300, { view: 'sky', seed: 9301 }); dCard.draw(c, t); }, ev: dCard.ev }, MOVE.push([1.0, 960, 540]));
function frame(c, t) { const sh = shotAt(SHOTS, t); drawShot(c, VIEWS[sh[0]].mv, sh, t, q => VIEWS[sh[0]].draw(q, t)); }
function draw(t) { drawVideo(X, t, { boil: BOIL_CALM, shots: SHOTS, frame }); }
function events() { const ev = [], add = (t, f, g) => ev.push([+t.toFixed(3), f, g]); EVENT_BLOCKS.forEach(f => f(add, ev, SND)); return { events: ev.sort((a, b) => a[0] - b[0]), beds: [] }; }

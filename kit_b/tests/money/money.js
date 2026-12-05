// kit_b money widgets test (4 Dec 2026, vid5 kit chat): the IN/OUT ledger, the runway clock and the burn meter on a plain page.
// No voice: times are plain seconds. Values are vid5's @counter chain as written in script.txt v1.2.
// Stills: render.py tests/money/money.html --stills ...   Video: render.py tests/money/money.html --preview
const VO = {}, END = 22, SHOTS = [['corner', 0, 8.5], ['big', 8.5, 12], ['clock', 12, 18], ['podium', 18, END]];
const LED = [{ v: '(empty)' }, { t: 1.0, v: 'RAISED $133.2M (gifts, 2015-2021)' }, { t: 2.2, v: 'RAISED +$1B Microsoft (2019)' }, { t: 3.4, v: 'RAISED $13B Microsoft, all in (its filing)' },
  { t: 4.6, v: 'SPEND $540M lost in 2022 (reported)' }, { t: 5.4, v: 'RAISED +$6.6B (Oct 2024)' }, { t: 6.2, v: 'SPEND $20.92B operating loss, 2025 (reported)' },
  { t: 6.9, v: 'RAISED $122B committed (Mar 2026)' }, { t: 7.5, v: 'RAISED +$11B first close (reported)' }, { t: 8.7, v: 'CASH LEFT $100B+ (Sep 2026, reported)' }];
const PROM = [{ t: 0.5, v: '$1B (pledge)' }, { t: 5.0, v: 'PROMISED: $500B (EXPECTED, REPORTED)' }];
const LO = { promised: PROM, big: { at: 8.6, y: 520, back: 11.4 } };
const BM = { on: 0.3, race: [[2.0, 3.2], [16.0, 16.8]], sticky: [3.6, 6.6], bolted: [18, END], big: 16.2, final: 17.0, end: 900 };   // end: a 15 min runtime
const CLK = { t0: 12.2, hands: 13.2, run: [13.8, 16.0], stop: 'JULY 2028' };
function frame(c, t) { paperB(c, 3); const sh = shotAt(SHOTS, t)[0];
  if (sh === 'clock') runwayClock(c, t, 960, 470, 300, CLK);
  if (sh === 'podium') { mshape(c, q => { q.moveTo(660, 1080); q.lineTo(720, 560); q.lineTo(1200, 560); q.lineTo(1260, 1080); q.closePath(); }, '#C9D6E8', { seed: 70 });
    burnMeter(c, t, BM, { scene: true, x: 795, y: 800, s: 1, bolts: true }); mtext(c, 'STARGATE', 960, 640, 56, null, { seed: 71 }); } }
function draw(t) { drawVideo(X, t, { boil: BOIL_CALM, shots: SHOTS, frame, overlay: (c, tt) => { ledger(c, tt, LED, LO); burnMeter(c, tt, BM); }, sharp: [] }); }
function events() { return { events: [...ledgerEvents(LED, LO), ...runwayClockEvents(CLK), ...burnMeterEvents(BM)].sort((a, b) => a[0] - b[0]), beds: [] }; }

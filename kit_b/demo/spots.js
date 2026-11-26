// kit_b spots check: every place (places.js) and its main variants, with a person standing on EVERY mark in PLACES[name].spots, labelled,
// so marks can be checked for collisions with furniture, cropped legs and scale. Entry i of VARIANTS is drawn at t = i + 0.5; render stills with
//   .venv/bin/python "2D/Billion Counter/kit_b/render.py" "2D/Billion Counter/kit_b/demo/spots.html" --stills 0.5 1.5 ... --out <dir>
// (each place's default first, then the variants; a variant's own marks only are filled when it lists them)
const VARIANTS = [...Object.keys(PLACES).map(n => [n, n === 'stage' ? { crowd: true } : {}]),
  ['office', { plants: true, screen: 'OPEN', pledge: 'OUR PLEDGE' }], ['office', { night: true, view: 'rival', lit: 0.5, screen: 'CLOSED TEST', screens: false }],
  ['lab', { bench: 'desks', door: '', board: true, night: true }, ['desk', 'door', 'left', 'mid', 'racks']], ['courtroom', { tables: true }],
  ['trading', { board: '$61.5B', label: 'VALUE', tv: 'NEWS', tone: 'green', door: '$1 TRILLION' }], ['govroom', { end: 'foot' }],
  ['exchange', { red: 0.4 }], ['exchange', { state: 'dark', taped: true, chair: 1250, table: false }, ['left', 'right']],
  ['tower', { time: 'morning', board: '$111.50' }], ['tower', { time: 'grey', board: '$82.78', sticker: '$83', peel: 0.6 }],
  ['serverhall', { racks: 0.2, door: 1, truck: 0.7, sign: 'RENT DUE', hallSign: 'MORE CHIPS' }], ['serverhall', { cage: true, cageLabel: 'MYTHOS', pen: true, penSign: 'PAUSED', cables: true }],
  ['boardroom', { tags: 3, locked: true }], ['forum', { title: 'TOP POSTS' }], ['officefront', { door: 'NO COMMENT' }], ['corridor', { labels: { 6: 'CLAUDE' }, off: [2] }]];
const VO = {}, END = VARIANTS.length, KEYS = ['founder', 'engineer', 'investor', 'reporter', 'intern', 'banker'];
function draw(t) { BOIL = 0; X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const [name, vo, only] = VARIANTS[Math.min(VARIANTS.length - 1, Math.floor(t))], P = PLACES[name], marks = Object.entries(P.spots).filter(([m]) => !only || only.includes(m));
  const fig = layer => c => marks.forEach(([m, [x, y, h, l]], i) => { if (l !== layer) return;
    castFig(c, KEYS[i % KEYS.length], { x, y, H: h, f: x < 960 ? 1 : -1, expr: 'smirk', pose: 'hang', look: 0.4 }, 70 + i, 0); });
  drawPlace(X, name, t, vo, { far: fig('far'), near: fig('near') });
  marks.forEach(([m, [x, y, h, l]]) => { X.save(); X.fillStyle = PB.coral; X.beginPath(); X.arc(x, y, 7, 0, 7); X.fill(); X.restore(); mtext(X, `${m} (${l})`, x, y - h - 18, 30, null, { seed: 9 }); });
  mtext(X, name.toUpperCase() + (Object.keys(vo).length ? '  ' + JSON.stringify(vo).slice(0, 70) : ''), 140, 120, 34, null, { seed: 8, align: 'left' }); }
function events() { return { events: [], beds: [] }; }

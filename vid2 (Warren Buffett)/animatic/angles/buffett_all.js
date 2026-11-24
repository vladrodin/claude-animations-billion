// BUFFETT SKETCH ANIMATIC — ALL 145 CUTS (Cold Open + Title + Acts I–V + Ending)
// Zero Mage gems: uses 13 free reused plates + clean flat-vector sketch backdrops + animated diagrams & cast.

// Helper: clean document/check/newspaper/quote panel
function paperDoc(x, y, w, h, hdr, lines, stamp = null, stampCol = RED) {
  X.save();
  rr(x, y, w, h, 10); X.fillStyle = '#faf6ec'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  X.fillStyle = '#222834'; X.fillRect(x + 18, y + 18, w - 36, 48);
  txt(x + w / 2, y + 43, hdr, 24, GOLD);
  lines.forEach((ln, i) => {
    X.font = i === 0 ? '36px Anton' : 'bold 26px Hand';
    X.fillStyle = INK; X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillText(ln, x + w / 2, y + 112 + i * 44);
  });
  if (stamp) {
    X.save(); X.translate(x + w - 120, y + h - 65); X.rotate(-0.18);
    rr(-105, -26, 210, 52, 8); X.strokeStyle = stampCol; X.lineWidth = 6; X.stroke();
    txt(0, 2, stamp, 26, stampCol);
    X.restore();
  }
  X.restore();
}

function drawFloatTank(u, mode = 'all') {
  BG.dark();
  txt(640, 70, 'THE SECRET ENGINE: INSURANCE FLOAT', 38, GOLD);
  // glass tank
  rr(420, 170, 440, 390, 18); X.fillStyle = '#1b2432'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#d4dee8'; X.stroke();
  // water/cash level
  const fillH = lerp(180, 310, ease(u));
  X.save();
  rr(426, 176, 428, 378, 14); X.clip();
  X.fillStyle = mode === 'invest' ? '#d4a238' : '#2e9e5b';
  X.fillRect(426, 554 - fillH, 428, fillH);
  txt(640, 554 - fillH / 2, 'FLOAT CASH POOL', 30, '#ffffff');
  X.restore();
  // top green inlet pipe
  if (mode === 'all' || mode === 'in' || mode === 'invest') {
    X.fillStyle = LIME; X.fillRect(590, 105, 100, 70); X.lineWidth = 4; X.strokeStyle = INK; X.strokeRect(590, 105, 100, 70);
    tag(260, 145, 'PREMIUMS PAID TODAY', '#1c3a28', LIME);
  }
  // bottom slow valve
  if (mode === 'all' || mode === 'out' || mode === 'invest') {
    X.fillStyle = RED; X.fillRect(622, 560, 36, 56); X.strokeRect(622, 560, 36, 56);
    tag(260, 575, 'CLAIMS PAID YEARS LATER', '#3a1c1c', '#ff8a8a');
  }
  // right golden invest pipe
  if (mode === 'invest') {
    X.fillStyle = GOLD; X.fillRect(860, 340, 180, 56); X.strokeRect(860, 340, 180, 56);
    tag(1060, 305, 'INVESTED FOR FREE!', '#2d2410', GOLD);
  }
}

// ==================== COLD OPEN & TITLE ====================
def('cold_1:house_wide', c => { BG.omaha_house(false); warren(290, 510, 0.9, 'old', { label: 'WARREN BUFFETT (95)' }); }, { push: [1, 1.08] });
def('cold_1:counter_zoom', c => { BG.dark(); cardBox(240, 200, 800, 290, 'BERKSHIRE HATHAWAY · 2026', '$1,220,000,000,000', LIME); }, { push: [0.96, 1.06] });
def('cold_1:tech_cross', c => {
  BG.dark();
  const items = [['MICROCHIP', 280], ['SMARTPHONE', 640], ['ROCKET SHIP', 1000]];
  items.forEach(([lbl, cx], i) => {
    rr(cx - 125, 200, 250, 260, 14); X.fillStyle = '#1b2230'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#3b4658'; X.stroke();
    txt(cx, 420, lbl, 26, '#c8d0da');
    if (c.u > i * 0.25) {
      X.strokeStyle = RED; X.lineWidth = 14; X.lineCap = 'round';
      X.beginPath(); X.moveTo(cx - 70, 240); X.lineTo(cx + 70, 360); X.moveTo(cx + 70, 240); X.lineTo(cx - 70, 360); X.stroke();
    }
  });
});
def('cold_1:house_tag', c => { BG.omaha_house(false); tag(640, 220, 'BOUGHT 1958 · $31,500', '#141820', GOLD); }, { push: [1.06, 1.15] });
def('cold_1:keys_hand', c => {
  BG.desk('rgba(0,0,0,0.22)');
  paperDoc(350, 170, 580, 340, 'BERKSHIRE HATHAWAY · 2026', ['HANDING OVER THE KEYS', 'CEO RETIREMENT AFTER 60 YEARS'], 'END OF AN ERA', GOLD);
});

def('cold_2:rewind', c => {
  BG.dark();
  const yr = Math.round(lerp(2026, 1936, ease(c.u)));
  otxt(640, 320, '◄◄  ' + yr + '  ◄◄', 110, GOLD, 'center', 12);
  txt(640, 440, 'REWINDING 90 YEARS...', 30, '#aab4c0');
});
def('cold_2:grocery_ext', c => { BG.buffett_grocery(); tag(640, 95, 'BUFFETT & SON GROCERY · OMAHA, 1936'); }, { push: [1, 1.07] });
def('cold_2:kid_counter', c => { BG.buffett_grocery(); warren(460, 540, 0.78, 'kid', { label: 'WARREN (AGE 6)' }); });
def('cold_2:quarter_drop', c => {
  BG.desk('rgba(0,0,0,0.2)');
  const y = lerp(160, 355, ease(clamp(c.u * 2)));
  X.beginPath(); X.arc(640, y, 92, 0, 7); X.fillStyle = '#d9dfe6'; X.fill(); X.lineWidth = 8; X.strokeStyle = INK; X.stroke();
  X.beginPath(); X.arc(640, y, 74, 0, 7); X.lineWidth = 3; X.strokeStyle = '#8b95a2'; X.stroke();
  txt(640, y + 6, '25¢', 64, INK);
  tag(640, 510, 'STARTING CAPITAL: $0.25', '#141820', LIME);
});
def('cold_2:six_pack', c => {
  BG.buffett_grocery(); warren(480, 520, 0.9, 'kid', { smile: 'smirk' });
  for (let i = 0; i < 6; i++) cokeBottle(690 + i * 44, 435, 0.85);
  tag(800, 315, '6-PACK OF COKE · 25¢');
});

def('title:title_wide', c => { BG.omaha_street(); });
def('title:snowball_roll', c => {
  BG.dark();
  // snowy hill
  X.beginPath(); X.moveTo(0, 220); X.lineTo(1280, 620); X.lineTo(1280, 720); X.lineTo(0, 720); X.closePath();
  X.fillStyle = '#243040'; X.fill();
  const bx = lerp(180, 980, ease(c.u)), by = lerp(245, 510, ease(c.u)), br = lerp(28, 120, ease(c.u));
  X.beginPath(); X.arc(bx, by, br, 0, 7); X.fillStyle = '#f7f9fc'; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
  txt(bx, by + 4, '$', Math.round(br * 0.9), GREEN);
});
def('title:ledger_pen', c => { BG.desk(); paperDoc(330, 160, 620, 360, 'THE SCOREKEEPER LEDGER', ['1936 → 2026', '90 YEARS OF COMPOUNDING'], 'TRACKED', LIME); });

// ==================== ACT I · THE PAPERBOY ====================
def('a1_card:omaha_dawn', c => { BG.omaha_street(); });

def('a1_coke:wagon_wide', c => {
  BG.omaha_street();
  const wx = lerp(320, 540, ease(c.u));
  warren(wx, 540, 0.78, 'kid', { label: 'WARREN (6)' });
  // red wagon
  rr(wx + 95, 550, 170, 56, 8); X.fillStyle = '#d93829'; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  for (let i = 0; i < 4; i++) cokeBottle(wx + 120 + i * 36, 520, 0.65);
  X.beginPath(); X.arc(wx + 125, 616, 18, 0, 7); X.arc(wx + 235, 616, 18, 0, 7); X.fillStyle = INK; X.fill();
});
def('a1_coke:door_trade', c => {
  BG.omaha_house(false); warren(460, 535, 0.85, 'kid');
  drawPerson(780, 490, 1.0, { suit: '#6c5ce7', tie: null, hair: '#4a3728', glasses: false, age: 'young', label: 'NEIGHBOR' });
  cokeBottle(620, 440, 0.9); tag(620, 340, '5¢ A BOTTLE', '#141820', LIME);
});
def('a1_coke:coin_math', c => {
  BG.dark();
  cardBox(150, 210, 280, 220, 'COST (6-PACK)', '25¢', '#aab4c0');
  cardBox(500, 210, 280, 220, 'SOLD (6 × 5¢)', '30¢', GOLD);
  cardBox(850, 210, 280, 220, 'PROFIT (20%)', '+5¢', LIME);
});
def('a1_coke:kid_grin', c => { BG.omaha_house(false); warren(640, 520, 1.15, 'kid', { smile: 'smirk' }); tag(640, 260, 'GROSS MARGIN: 20%', '#141820', GOLD); });

def('a1_first_stock:chalk_wide', c => {
  BG.dark();
  rr(120, 110, 1040, 420, 14); X.fillStyle = '#1b4332'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#7a5230'; X.stroke();
  txt(640, 170, 'OMAHA BROKERAGE · 1942', 30, '#c8e6c9');
  warren(340, 540, 0.85, 'kid', { label: 'WARREN (11)' });
  drawPerson(510, 515, 0.92, { suit: '#b56576', tie: null, hair: '#6b4728', glasses: false, age: 'young', label: 'DORIS' });
});
def('a1_first_stock:stock_ticket', c => {
  BG.desk();
  paperDoc(290, 150, 700, 380, 'STOCK CERTIFICATE · 1942', ['CITIES SERVICE PREFERRED', '3 SHARES @ $38.25 = $114.75'], 'BOUGHT', LIME);
});
def('a1_first_stock:chalk_drop', c => {
  BG.dark();
  drawChart(160, 150, 960, 400, [[0, 0.72], [0.3, 0.65], [0.65, 0.35], [1, 0.18]], RED, c.u);
  tag(640, 115, '$38.25 → $27.00 (DORIS IS NOT HAPPY)', '#3a1c1c', '#ff8a8a');
});
def('a1_first_stock:chalk_sell', c => {
  BG.dark();
  drawChart(160, 150, 960, 400, [[0, 0.72], [0.4, 0.22], [0.75, 0.55], [1, 0.78]], GOLD, c.u);
  tag(640, 115, 'SOLD IN RELIEF AT $40 (+$5 PROFIT)', '#2d2410', GOLD);
});
def('a1_first_stock:chalk_rocket', c => {
  BG.dark();
  drawChart(160, 150, 960, 400, [[0, 0.2], [0.3, 0.22], [0.6, 0.55], [1, 0.98]], LIME, c.u);
  tag(640, 115, 'MONTHS LATER: $202 A SHARE!!', '#1c3a28', LIME);
});

def('a1_hustle:bike_dawn', c => { BG.omaha_street(); warren(lerp(280, 620, ease(c.u)), 515, 0.9, 'teen', { label: 'WARREN (14)' }); tag(640, 120, 'WASHINGTON, D.C. · 5:00 AM'); });
def('a1_hustle:paper_stack', c => {
  BG.omaha_street(); warren(430, 520, 0.95, 'teen');
  for (let i = 0; i < 8; i++) {
    rr(620, 540 - i * 38, 220, 32, 4); X.fillStyle = '#f2efe6'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  }
  tag(730, 200, '500 WASHINGTON POSTS / DAY');
});
def('a1_hustle:barber_pinball', c => {
  BG.diner(); warren(420, 520, 0.95, 'teen');
  rr(660, 260, 240, 280, 16); X.fillStyle = '#2b3a67'; X.fill(); X.lineWidth = 5; X.strokeStyle = GOLD; X.stroke();
  txt(780, 330, 'PINBALL', 34, GOLD); txt(780, 390, '25¢ PLAY', 26, LIME);
  tag(780, 210, 'BARBERSHOP PINBALL HUSTLE');
});
def('a1_hustle:farm_deed', c => { BG.desk(); paperDoc(290, 150, 700, 380, 'NEBRASKA LAND DEED · 1945', ['40 ACRES OF FARMLAND', 'PAID IN FULL: $1,200'], 'AGE 15', LIME); });
def('a1_hustle:farm_wide', c => {
  BG.nebraska_farm(); warren(440, 520, 0.95, 'teen', { label: 'WARREN (15)' });
  drawPerson(760, 500, 1.0, { suit: '#4a6b3e', tie: null, hair: '#8a623c', glasses: false, age: 'young', label: 'LOCAL FARMER' });
});

def('a1_graham:harvard_no', c => { BG.desk(); paperDoc(300, 150, 680, 380, 'HARVARD BUSINESS SCHOOL', ['APPLICATION DECISION', '10-MINUTE INTERVIEW'], 'REJECTED', RED); });
def('a1_graham:book_open', c => {
  BG.dark();
  rr(390, 130, 500, 440, 14); X.fillStyle = '#1d4e89'; X.fill(); X.lineWidth = 6; X.strokeStyle = GOLD; X.stroke();
  txt(640, 250, 'THE INTELLIGENT', 44, '#fff'); txt(640, 305, 'INVESTOR', 52, GOLD);
  txt(640, 430, 'BENJAMIN GRAHAM', 28, '#c8d6e5');
});
def('a1_graham:value_diagram', c => {
  BG.dark();
  txt(640, 95, 'MARGIN OF SAFETY', 42, GOLD);
  rr(290, 190, 700, 300, 18); X.fillStyle = '#2e7d32'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#a5d6a7'; X.stroke();
  txt(640, 340, '$1.00 BUSINESS', 68, '#ffffff');
  X.save(); X.translate(880, 220); X.rotate(0.18);
  rr(-110, -42, 220, 84, 10); X.fillStyle = GOLD; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  txt(0, 4, 'SALE: 50¢', 34, INK); X.restore();
});
def('a1_graham:columbia_wide', c => {
  BG.lecture();
  drawPerson(420, 490, 1.0, { suit: '#3a3f47', tie: '#5a3d2b', hair: '#cfd4da', glasses: true, age: 'old', label: 'BENJAMIN GRAHAM' });
  warren(800, 510, 0.95, 'young', { label: 'WARREN (20)' });
});
def('a1_graham:grade_card', c => { BG.desk(); paperDoc(330, 150, 620, 380, 'COLUMBIA BUSINESS SCHOOL', ['VALUE INVESTING', 'ONLY ONE GRAHAM EVER GAVE'], 'A+', LIME); });

def('a1_geico_knock:train_dc', c => { BG.geico_hq(); tag(640, 105, 'WASHINGTON, D.C. · SATURDAY, JAN 1951'); warren(380, 520, 0.95, 'young'); });
def('a1_geico_knock:door_knock', c => { BG.geico_hq(); warren(570, 510, 1.05, 'young', { arm: 'wave' }); tag(640, 260, 'CLOSED SATURDAY', '#3a1c1c', '#ff8a8a'); });
def('a1_geico_knock:janitor_peek', c => { BG.geico_hq(); warren(480, 515, 1.0, 'young'); drawPerson(740, 505, 1.0, { suit: '#4a607a', tie: null, hair: '#888', glasses: false, age: 'young', label: 'JANITOR' }); });
def('a1_geico_knock:davidson_desk', c => {
  BG.boardroom();
  drawPerson(430, 500, 1.0, { suit: '#2c3e50', tie: '#2d6a4f', hair: '#a0a8b0', glasses: true, age: 'old', label: 'LORIMER DAVIDSON' });
  warren(830, 505, 0.95, 'young', { label: 'WARREN (20)' });
  tag(640, 120, 'GEICO DIRECT-TO-DRIVER MODEL');
});
def('a1_geico_knock:clock_spin', c => {
  BG.dark();
  X.beginPath(); X.arc(640, 340, 150, 0, 7); X.fillStyle = '#faf6ec'; X.fill(); X.lineWidth = 10; X.strokeStyle = GOLD; X.stroke();
  const ang = lerp(-Math.PI / 2, Math.PI * 1.5, c.u);
  X.strokeStyle = INK; X.lineWidth = 10; X.beginPath(); X.moveTo(640, 340); X.lineTo(640 + Math.cos(ang) * 110, 340 + Math.sin(ang) * 110); X.stroke();
  tag(640, 540, '4 STRAIGHT HOURS OF INSURANCE LESSONS');
});
def('a1_geico_knock:counter_columbia', c => { BG.geico_hq(); warren(640, 520, 1.05, 'young', { smile: 'smirk' }); tag(640, 130, 'HALF HIS NET WORTH INTO GEICO: $9,800', '#1c3a28', LIME); });

def('a1_omaha_return:omaha_train', c => { BG.omaha_street(); warren(640, 515, 1.0, 'young', { label: 'WARREN (25)' }); tag(640, 110, 'BACK HOME · OMAHA, NEBRASKA (1956)'); });
def('a1_omaha_return:savings_ledger', c => { BG.desk(); paperDoc(300, 150, 680, 380, 'PERSONAL SAVINGS · 1956', ['SAVED BY AGE 25', '$174,000'], 'OMAHA', LIME); });
def('a1_omaha_return:dining_table', c => {
  BG.diner(); warren(640, 495, 0.95, 'young', { label: 'BUFFETT PARTNERSHIP LTD.' });
  drawPerson(320, 510, 0.85, { suit: '#5c4b51', tie: null, hair: '#666', glasses: false, age: 'young' });
  drawPerson(960, 510, 0.85, { suit: '#4a607a', tie: '#333', hair: '#555', glasses: true, age: 'young' });
  tag(640, 115, '7 FAMILY & FRIENDS · $105,000 POOLED');
});
def('a1_omaha_return:hundred_bill', c => {
  BG.dark();
  cardBox(180, 210, 400, 250, '7 LIMITED PARTNERS', '$105,000', GOLD);
  cardBox(700, 210, 400, 250, 'WARREN (GENERAL PARTNER)', '$100', LIME);
  tag(640, 530, '0% MANAGEMENT FEE — ONLY PAID ABOVE 6% RETURN');
});
def('a1_omaha_return:house_movein', c => { BG.omaha_house(false); warren(640, 520, 0.95, 'young'); tag(640, 115, 'OMAHA HOME · 1958 · $31,500', '#141820', GOLD); });

// ==================== ACT II · THE SPITE BUY ====================
def('a2_card:mill_ext', c => { BG.berkshire_mill(false); });

def('a2_million:bedroom_stacks', c => { BG.omaha_office(); warren(560, 515, 0.98, 'young', { label: 'WARREN (30)' }); tag(640, 110, 'READING 6 HOURS A DAY IN OMAHA'); });
def('a2_million:chart_outperform', c => {
  BG.dark();
  drawChart(160, 150, 960, 400, [[0, 0.15], [0.25, 0.3], [0.5, 0.52], [0.75, 0.76], [1, 0.95]], LIME, c.u);
  tag(640, 110, 'BUFFETT PARTNERSHIP BEATS THE MARKET EVERY YEAR', '#1c3a28', LIME);
});
def('a2_million:counter_mil', c => { BG.dark(); cardBox(270, 200, 740, 280, 'AGE 30 · PERSONAL NET WORTH', '$1,000,000', GOLD); });
def('a2_million:oil_tank', c => {
  BG.dark();
  rr(420, 170, 440, 360, 18); X.fillStyle = '#21618c'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#d4dee8'; X.stroke();
  X.fillStyle = '#f4d03f'; X.fillRect(426, 176, 428, 42);
  txt(640, 198, '5% SALAD OIL', 22, INK); txt(640, 380, '95% SEAWATER', 40, '#fff');
  tag(640, 110, '1963 · THE SALAD OIL SCANDAL');
});

def('a2_salad_oil:salad_tank', c => {
  BG.dark();
  rr(380, 160, 520, 380, 18); X.fillStyle = '#21618c'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#d4dee8'; X.stroke();
  X.fillStyle = '#f4d03f'; X.fillRect(386, 166, 508, 48);
  txt(640, 192, 'THIN LAYER OF REAL SALAD OIL', 22, INK); txt(640, 385, 'MILLIONS IN FAKE COLLATERAL', 30, '#fff');
});
def('a2_salad_oil:amex_drop', c => {
  BG.wall_street('rgba(120,0,0,0.22)');
  drawChart(220, 160, 840, 360, [[0, 0.85], [0.35, 0.78], [0.7, 0.35], [1, 0.18]], RED, c.u);
  tag(640, 115, 'AMERICAN EXPRESS CRASHES -50%', '#3a1c1c', '#ff8a8a');
});
def('a2_salad_oil:steakhouse_watch', c => {
  BG.diner(); warren(390, 515, 0.95, 'young', { label: 'WARREN AT ROSS\'S STEAKHOUSE' });
  rr(660, 260, 320, 190, 14); X.fillStyle = '#1f7a5c'; X.fill(); X.lineWidth = 5; X.strokeStyle = GOLD; X.stroke();
  txt(820, 340, 'AMERICAN', 32, '#fff'); txt(820, 385, 'EXPRESS', 34, GOLD);
  tag(820, 215, 'EVERYONE STILL PAYS WITH AMEX!');
});
def('a2_salad_oil:amex_bet', c => {
  BG.dark();
  // pie chart 40%
  X.beginPath(); X.arc(640, 340, 160, 0, Math.PI * 2); X.fillStyle = '#2c3545'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  X.beginPath(); X.moveTo(640, 340); X.arc(640, 340, 160, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.4 * ease(c.u)); X.closePath();
  X.fillStyle = LIME; X.fill(); X.stroke();
  tag(640, 120, '40% OF ENTIRE PARTNERSHIP INTO AMEX', '#1c3a28', LIME);
});

def('a2_spite_buy:loom_floor', c => { BG.berkshire_mill(false); warren(420, 520, 0.95, 'young', { label: 'BERKSHIRE HATHAWAY · 1962' }); });
def('a2_spite_buy:cigar_diagram', c => {
  BG.dark();
  txt(640, 115, 'THE "CIGAR BUTT" PLAYBOOK', 40, GOLD);
  rr(360, 320, 440, 86, 20); X.fillStyle = '#6e472b'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  rr(760, 320, 60, 86, 10); X.fillStyle = '#d9534f'; X.fill();
  tag(640, 470, 'SOGGY MILL · ONE LAST FREE PUFF');
});
def('a2_spite_buy:stanton_shake', c => {
  BG.boardroom();
  warren(440, 510, 0.95, 'young', { label: 'WARREN' });
  drawPerson(840, 505, 0.98, { suit: '#2b2d42', tie: '#555', hair: '#c0c5ce', glasses: true, smile: 'frown', age: 'old', label: 'SEABURY STANTON (CEO)' });
  tag(640, 125, 'VERBAL AGREEMENT: $11.50 / SHARE', '#1c3a28', LIME);
});
def('a2_spite_buy:letter_open', c => {
  BG.desk();
  paperDoc(280, 150, 720, 380, 'WRITTEN TENDER OFFER · 1964', ['BERKSHIRE HATHAWAY INC.', '$11.375 PER SHARE'], '-12.5¢ SHAVED', RED);
});
def('a2_spite_buy:warren_glare', c => {
  BG.dark(); warren(640, 510, 1.35, 'young', { smile: 'frown' });
  tag(640, 130, 'CHEATED BY TWELVE AND A HALF CENTS', '#3a1c1c', '#ff8a8a');
});
def('a2_spite_buy:takeover_stamp', c => {
  BG.boardroom(); warren(460, 505, 1.0, 'young', { label: 'NEW OWNER · MAY 1965' });
  drawPerson(920, 515, 0.9, { suit: '#2b2d42', tie: '#555', hair: '#c0c5ce', glasses: true, smile: 'shock', age: 'old', label: 'FIRED!' });
  tag(640, 115, 'BUYS THE WHOLE COMPANY TO FIRE HIM', '#2d2410', GOLD);
});
def('a2_spite_buy:counter_berkshire', c => { BG.dark(); cardBox(240, 200, 800, 280, 'NEW SCOREBOARD: BERKSHIRE HATHAWAY', '$18,000,000', GOLD); });

def('a2_float:ni_sign', c => { BG.omaha_office(); warren(520, 515, 0.95, 'young'); tag(640, 120, 'NATIONAL INDEMNITY · OMAHA 1967 · $8.6M', '#1c3a28', LIME); });
def('a2_float:float_tank', c => drawFloatTank(c.u, 'all'));
def('a2_float:float_in', c => drawFloatTank(c.u, 'in'));
def('a2_float:float_out', c => drawFloatTank(c.u, 'out'));
def('a2_float:float_invest', c => drawFloatTank(c.u, 'invest'));
def('a2_float:float_grin', c => { BG.omaha_office(); warren(640, 515, 1.15, 'young', { smile: 'smirk' }); tag(640, 130, 'ZERO-INTEREST INVESTMENT ENGINE', '#1c3a28', LIME); });

def('a2_close_partner:ticker_crazy', c => {
  BG.exchange_floor('rgba(0,0,0,0.25)');
  drawChart(180, 170, 920, 350, [[0, 0.3], [0.2, 0.7], [0.4, 0.45], [0.6, 0.9], [0.8, 0.6], [1, 0.95]], GOLD, c.u);
  tag(640, 120, '1969 · SPECULATIVE MARKET MANIA', '#3a1c1c', '#ff8a8a');
});
def('a2_close_partner:letter_type', c => { BG.omaha_office(); warren(640, 515, 1.0, 'young'); tag(640, 125, 'CLOSING BUFFETT PARTNERSHIP LTD.'); });
def('a2_close_partner:partner_total', c => { BG.dark(); cardBox(170, 210, 410, 250, 'STARTED (1956)', '$105,000', '#aab4c0'); cardBox(700, 210, 410, 250, 'CLOSED (1969)', '$104,000,000', LIME); });
def('a2_close_partner:berkshire_key', c => { BG.desk(); paperDoc(300, 160, 680, 360, 'PERMANENT HOME · 1969', ['BERKSHIRE HATHAWAY', 'ALL CAPITAL MOVED INSIDE'], 'LOCKED IN', GOLD); });

// ==================== ACT III · CHARLIE AND THE PIVOT ====================
def('a3_card:sees_ext', c => { BG.sees_shop(); });

def('a3_charlie:charlie_intro', c => { BG.diner(); warren(430, 515, 0.95, 'mid', { label: 'WARREN' }); charlie(840, 515, 0.98); });
def('a3_charlie:omaha_map', c => { BG.omaha_street(); warren(440, 520, 0.9, 'mid'); charlie(820, 520, 0.92); tag(640, 115, 'BOTH FROM OMAHA · BOTH WORKED AT BUFFETT GROCERY'); });
def('a3_charlie:pad_cross', c => {
  BG.desk();
  paperDoc(280, 145, 720, 390, 'CHARLIE\'S NEW RULEBOOK', ['X  CHEAP BROKEN CIGAR BUTTS', '✓  WONDERFUL BUSINESSES'], 'THE PIVOT', LIME);
});
def('a3_charlie:two_chairs', c => { BG.omaha_office(); warren(450, 515, 0.95, 'mid'); charlie(830, 515, 0.98); tag(640, 115, 'A 50-YEAR PARTNERSHIP BEGINS', '#141820', GOLD); });

def('a3_sees:sees_counter', c => { BG.sees_shop(); warren(440, 520, 0.95, 'mid'); charlie(820, 520, 0.98); tag(640, 115, 'SEE\'S CANDIES · CALIFORNIA, 1972'); });
def('a3_sees:price_tag', c => { BG.sees_shop(); cardBox(300, 190, 680, 260, 'ASKING PRICE (3× NET ASSETS)', '$25,000,000', GOLD); });
def('a3_sees:charlie_nudge', c => { BG.sees_shop(); charlie(480, 515, 1.05, { smile: 'smirk' }); warren(800, 515, 1.0, 'mid'); tag(640, 115, 'CHARLIE TALKS HIM INTO PAYING UP', '#1c3a28', LIME); });
def('a3_sees:price_up', c => {
  BG.dark();
  cardBox(160, 210, 270, 220, 'YEAR 1', '$2.00 / BOX', '#aab4c0');
  cardBox(505, 210, 270, 220, 'YEAR 5', '$3.00 / BOX', GOLD);
  cardBox(850, 210, 270, 220, 'YEAR 10', '$4.00 / BOX', LIME);
  tag(640, 515, 'PRICING POWER: NOBODY LEAVES!');
});
def('a3_sees:moat_diagram', c => {
  BG.dark();
  txt(640, 82, 'THE ECONOMIC MOAT', 42, GOLD);
  // wide blue moat
  X.beginPath(); X.ellipse(640, 460, 420, 115, 0, 0, Math.PI * 2); X.fillStyle = '#1f6f9f'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#7ec8e3'; X.stroke();
  // castle in center
  X.fillStyle = '#d4d0c5'; X.fillRect(500, 230, 280, 200); X.lineWidth = 5; X.strokeStyle = INK; X.strokeRect(500, 230, 280, 200);
  X.fillRect(465, 190, 70, 240); X.strokeRect(465, 190, 70, 240);
  X.fillRect(745, 190, 70, 240); X.strokeRect(745, 190, 70, 240);
  txt(640, 320, 'GREAT BRAND', 30, INK);
  tag(640, 525, 'WIDE MOAT KEEPS COMPETITORS OUT', '#141820', '#7ec8e3');
});
def('a3_sees:sees_cash', c => { BG.dark(); cardBox(160, 200, 420, 260, 'PAID IN 1972', '$25,000,000', GOLD); cardBox(700, 200, 420, 260, 'CASH SENT BACK', '$2,000,000,000+', LIME); });

def('a3_washpost:crash_73', c => { BG.wall_street('rgba(110,0,0,0.28)'); cardBox(240, 200, 800, 260, '1973–1974 · OIL SHOCK & WATERGATE', 'MARKET CRASHES', RED); });
def('a3_washpost:berk_dip', c => { BG.dark(); drawChart(180, 160, 920, 380, [[0, 0.9], [0.35, 0.65], [0.7, 0.35], [1, 0.2]], RED, c.u); tag(640, 115, 'EVEN BERKSHIRE DROPS -50%', '#3a1c1c', '#ff8a8a'); });
def('a3_washpost:post_ext', c => { BG.newsroom(); warren(460, 515, 0.95, 'mid', { label: 'FORMER PAPERBOY RETURNS' }); tag(640, 110, 'THE WASHINGTON POST · 1973'); });
def('a3_washpost:post_scale', c => { BG.dark(); cardBox(160, 200, 420, 260, 'MARKET PRICE (PANIC)', '$80,000,000', RED); cardBox(700, 200, 420, 260, 'REAL VALUE (ASSETS)', '$400,000,000+', LIME); });
def('a3_washpost:post_check', c => {
  BG.newsroom(); warren(430, 515, 0.95, 'mid', { label: 'WARREN' });
  drawPerson(840, 510, 0.95, { suit: '#5b3a5c', tie: null, hair: '#888', glasses: false, age: 'old', label: 'KATHARINE GRAHAM' });
  tag(640, 120, '$10.6 MILLION INVESTED', '#1c3a28', LIME);
});
def('a3_washpost:post_grow', c => { BG.dark(); drawChart(180, 160, 920, 380, [[0, 0.12], [0.25, 0.08], [0.55, 0.38], [0.8, 0.72], [1, 0.96]], LIME, c.u); tag(640, 115, '$10.6M → OVER $1 BILLION', '#1c3a28', LIME); });

def('a3_billionaire:looms_off', c => { BG.berkshire_mill(true); tag(640, 130, '1985 · TEXTILE LOOMS SHUT DOWN FOREVER', '#2d2410', GOLD); });
def('a3_billionaire:mill_lock', c => { BG.berkshire_mill(true); cardBox(320, 210, 640, 250, '20 YEARS OF BLEEDING CASH', 'MILLS CLOSED · 1985', GOLD); });
def('a3_billionaire:counter_28b', c => { BG.dark(); cardBox(240, 200, 800, 280, 'BERKSHIRE HATHAWAY · 1985', '$2,800,000,000', LIME); });
def('a3_billionaire:cake_55', c => { BG.omaha_office(); warren(640, 515, 1.1, 'mid', { label: 'AGE 55 · FIRST BILLION' }); tag(640, 120, 'PERSONAL NET WORTH: $1,000,000,000', '#1c3a28', GOLD); });
def('a3_billionaire:compound_curve', c => {
  BG.dark();
  drawChart(160, 150, 960, 400, [[0, 0.03], [0.2, 0.04], [0.4, 0.05], [0.55, 0.08], [0.7, 0.22], [0.85, 0.56], [1, 0.98]], GOLD, c.u);
  tag(640, 110, '99% OF BUFFETT\'S WEALTH WAS MADE AFTER AGE 50', '#2d2410', GOLD);
});

def('a3_coke_bet:black_monday', c => { BG.exchange_floor('rgba(140,0,0,0.28)'); cardBox(240, 200, 800, 260, 'BLACK MONDAY · OCT 19, 1987', 'MARKET DROPS -22% IN ONE DAY', RED); });
def('a3_coke_bet:coke_can', c => { BG.omaha_office(); warren(480, 515, 1.0, 'mid'); cokeBottle(780, 415, 1.6); tag(780, 230, 'FULL CIRCLE FROM AGE 6'); });
def('a3_coke_bet:coke_buy', c => { BG.dark(); cardBox(240, 190, 800, 270, '1988 · THE COCA-COLA COMPANY', '$1,300,000,000 STAKE', RED); });
def('a3_coke_bet:coke_div', c => { BG.dark(); cardBox(220, 190, 840, 270, 'ANNUAL DIVIDENDS TODAY (NEVER SOLD A SHARE)', '$776,000,000+ / YEAR', LIME); });
def('a3_coke_bet:counter_54b', c => { BG.dark(); cardBox(240, 200, 800, 280, 'BERKSHIRE HATHAWAY', '$5,400,000,000', LIME); });

// ==================== ACT IV · THE GUARDIAN OF WALL STREET ====================
def('a4_card:capitol_wide', c => { BG.congress('rgba(0,0,0,0.25)'); });

def('a4_salomon:salomon_desk', c => { BG.exchange_floor('rgba(110,0,0,0.25)'); tag(640, 140, '1991 · SALOMON BROTHERS · ILLEGAL TREASURY BIDS', '#3a1c1c', '#ff8a8a'); });
def('a4_salomon:salomon_fire', c => { BG.newsroom(); paperDoc(280, 150, 720, 380, 'WALL STREET CRISIS · 1991', ['SALOMON SCANDAL', 'TREASURY BAN THREATENS COLLAPSE'], 'PANIC', RED); });
def('a4_salomon:warren_ny', c => { BG.boardroom(); warren(640, 510, 1.05, 'mid', { smile: 'frown', label: 'INTERIM CHAIRMAN ($1/YR SALARY)' }); });
def('a4_salomon:congress_seat', c => { BG.congress(); warren(640, 515, 1.05, 'mid', { smile: 'frown', label: 'CONGRESSIONAL TESTIMONY · SEP 1991' }); });
def('a4_salomon:quote_card', c => {
  BG.dark();
  rr(140, 175, 1000, 340, 16); X.fillStyle = '#18202c'; X.fill(); X.lineWidth = 5; X.strokeStyle = GOLD; X.stroke();
  txt(640, 265, '"LOSE MONEY FOR THE FIRM, AND I WILL BE UNDERSTANDING.', 28, '#fff');
  txt(640, 325, 'LOSE A SHRED OF REPUTATION FOR THE FIRM,', 28, GOLD);
  txt(640, 385, 'AND I WILL BE RUTHLESS."', 34, RED);
  txt(640, 460, '— WARREN BUFFETT, 1991', 22, '#9aa3ad');
});
def('a4_salomon:counter_10b', c => { BG.dark(); cardBox(240, 200, 800, 280, 'SALOMON SURVIVES · BERKSHIRE VALUE', '$10,000,000,000', LIME); });

def('a4_geico_buy:door_flash', c => { BG.geico_hq(); warren(560, 515, 1.0, 'young', { label: 'FLASHBACK · SATURDAY, 1951' }); });
def('a4_geico_buy:geico_1996', c => { BG.geico_hq(); warren(560, 515, 1.0, 'old', { label: '45 YEARS LATER · JAN 1996' }); tag(640, 120, '100% BERKSHIRE OWNED', '#1c3a28', LIME); });
def('a4_geico_buy:geico_check', c => { BG.desk(); paperDoc(280, 150, 720, 380, 'ACQUISITION · JANUARY 1996', ['GEICO (REMAINING 49%)', '$2,300,000,000'], 'PAID IN FULL', LIME); });
def('a4_geico_buy:counter_40b', c => drawFloatTank(c.u, 'invest'));

def('a4_dotcom:dotcom_mania', c => { BG.exchange_floor(); drawChart(180, 160, 920, 380, [[0, 0.15], [0.3, 0.3], [0.6, 0.6], [0.85, 0.88], [1, 0.99]], LIME, c.u); tag(640, 115, '1999 · DOT-COM BUBBLE MANIA', '#1c3a28', LIME); });
def('a4_dotcom:warren_shrug', c => { BG.omaha_office(); warren(640, 515, 1.08, 'old', { smile: 'smirk', label: '"I DON\'T UNDERSTAND IT — PASS."' }); });
def('a4_dotcom:counter_90b', c => { BG.dark(); cardBox(240, 200, 800, 280, 'BERKSHIRE LAGS THE BUBBLE (-20%)', '$90,000,000,000', RED); });
def('a4_dotcom:barrons_cover', c => { BG.desk(); paperDoc(310, 130, 660, 420, 'BARRON\'S · DEC 27, 1999', ['"WHAT\'S WRONG, WARREN?"', 'HAS THE 69-YEAR-OLD LOST HIS TOUCH?'], 'DINOSAUR?', RED); });
def('a4_dotcom:bubble_pop', c => { BG.exchange_floor('rgba(140,0,0,0.28)'); drawChart(180, 160, 920, 380, [[0, 0.95], [0.25, 0.85], [0.55, 0.42], [0.85, 0.18], [1, 0.12]], RED, c.u); tag(640, 115, '2000 · NASDAQ CRASHES -78%', '#3a1c1c', '#ff8a8a'); });
def('a4_dotcom:counter_115b', c => { BG.dark(); cardBox(240, 200, 800, 280, 'BERKSHIRE VINDICATED · 2000', '$115,000,000,000', LIME); });

def('a4_2008:lehman_fall', c => { BG.wall_street('rgba(20,30,50,0.45)'); cardBox(240, 200, 800, 260, 'SEPTEMBER 2008', 'LEHMAN BROTHERS COLLAPSES', RED); });
def('a4_2008:panic_screens', c => { BG.bank('rgba(120,0,0,0.25)'); cardBox(220, 200, 840, 260, 'GLOBAL FINANCIAL CRISIS', 'CREDIT MARKETS FREEZE', RED); });
def('a4_2008:goldman_deal', c => { BG.desk(); paperDoc(260, 150, 760, 380, 'LENDER OF LAST RESORT · 2008', ['GOLDMAN SACHS: $5,000,000,000', '10% DIVIDEND + WARRANTS'], 'BERKSHIRE TERMS', GOLD); });
def('a4_2008:ge_deal', c => { BG.desk(); paperDoc(260, 150, 760, 380, 'LIFELINE #2 · 2008', ['GENERAL ELECTRIC: $3,000,000,000', '10% DIVIDEND + WARRANTS'], 'SIGNED', GOLD); });
def('a4_2008:nyt_oped', c => { BG.newsroom(); paperDoc(270, 145, 740, 390, 'THE NEW YORK TIMES · OCT 16, 2008', ['"BUY AMERICAN. I AM."', 'BE GREEDY WHEN OTHERS ARE FEARFUL'], 'OP-ED', LIME); });
def('a4_2008:counter_150b', c => { BG.dark(); cardBox(240, 200, 800, 280, 'BERKSHIRE THROUGH THE STORM', '$150,000,000,000', GOLD); });

def('a4_million_bet:bet_table', c => { BG.desk(); paperDoc(280, 150, 720, 380, 'THE 10-YEAR WAGER · 2008–2017', ['$1,000,000 PUBLIC BET', 'S&P 500 INDEX vs. WALL STREET'], 'GAME ON', GOLD); });
def('a4_million_bet:bet_sides', c => {
  BG.dark();
  cardBox(130, 200, 450, 280, 'WARREN\'S PICK (0.04% FEE)', 'S&P 500 INDEX FUND', LIME);
  cardBox(700, 200, 450, 280, 'WALL STREET (HIGH FEES)', '5 ELITE HEDGE FUNDS', GOLD);
});
def('a4_million_bet:race_chart', c => {
  BG.dark();
  cardBox(150, 200, 430, 280, '5 ELITE HEDGE FUNDS', '+36.3%', RED);
  cardBox(700, 200, 430, 280, 'BORING S&P 500 INDEX', '+125.8%', LIME);
  tag(640, 115, '10-YEAR SCOREBOARD (2008–2017)', '#141820', GOLD);
});
def('a4_million_bet:charity_check', c => { BG.desk(); paperDoc(260, 150, 760, 380, 'WINNINGS DONATED · 2017', ['GIRLS INC. OF OMAHA', '$2,200,000'], 'WINNER', LIME); });

// ==================== ACT V · THE TRILLION-DOLLAR SNOWBALL ====================
def('a5_card:arena_wide', c => { BG.arena('rgba(0,0,0,0.2)'); });

def('a5_apple:iphone_look', c => { BG.omaha_office(); warren(640, 515, 1.1, 'old', { label: 'AGE 85 · 2016 PLOT TWIST' }); });
def('a5_apple:tech_no', c => { BG.desk(); paperDoc(300, 150, 680, 380, 'OLD BUFFETT RULEBOOK', ['NO TECHNOLOGY STOCKS', '50 YEARS OF SAYING NO'], 'REVISED', GOLD); });
def('a5_apple:coke_iphone', c => {
  BG.dark();
  cardBox(140, 195, 440, 280, '1988 MOAT', 'COCA-COLA', RED);
  cardBox(700, 195, 440, 280, '2016 MOAT', 'THE iPHONE', '#7ec8e3');
  tag(640, 535, 'NOT A TECH GADGET — A DAILY CONSUMER HABIT', '#141820', GOLD);
});
def('a5_apple:apple_stack', c => { BG.dark(); cardBox(150, 200, 430, 270, 'INVESTED (2016–18)', '$36,000,000,000', GOLD); cardBox(700, 200, 430, 270, 'PEAK VALUE', '$170,000,000,000+', LIME); });
def('a5_apple:counter_750b', c => { BG.dark(); cardBox(240, 200, 800, 280, 'BERKSHIRE HATHAWAY · 2023', '$750,000,000,000', LIME); });

def('a5_charlie_farewell:stage_two', c => { BG.stage(); warren(460, 515, 0.95, 'old', { smile: 'frown' }); charlie(820, 515, 0.98); tag(640, 115, '50 YEARS SIDE BY SIDE IN OMAHA'); });
def('a5_charlie_farewell:chair_empty', c => { BG.stage('rgba(0,0,0,0.45)'); warren(460, 515, 0.95, 'old', { smile: 'frown' }); tag(820, 360, 'CHARLIE MUNGER · 1924–2023', '#141820', '#c8d0da'); });
def('a5_charlie_farewell:quote_charlie', c => {
  BG.dark();
  rr(140, 185, 1000, 310, 16); X.fillStyle = '#161c26'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#6c7a89'; X.stroke();
  txt(640, 280, '"I WAS THE GENERAL CONTRACTOR.', 32, '#fff');
  txt(640, 350, 'CHARLIE WAS THE ARCHITECT OF BERKSHIRE HATHAWAY."', 30, GOLD);
  txt(640, 435, '— WARREN BUFFETT', 22, '#9aa3ad');
});

def('a5_trillion:trillion_club', c => {
  BG.dark();
  txt(640, 105, 'THE $1 TRILLION CLUB · AUGUST 2024', 36, GOLD);
  const names = ['APPLE', 'MICROSOFT', 'NVIDIA', 'AMAZON', 'ALPHABET', 'BERKSHIRE'];
  names.forEach((nm, i) => {
    const col = i === 5 ? LIME : '#3c485c', fg = i === 5 ? INK : '#fff';
    rr(110 + i * 180, 240, 160, 220, 12); X.fillStyle = col; X.fill(); X.lineWidth = 4; X.strokeStyle = i === 5 ? GOLD : '#5a687c'; X.stroke();
    txt(190 + i * 180, 350, nm, 22, fg);
  });
});
def('a5_trillion:date_stamp', c => { BG.dark(); cardBox(300, 200, 680, 270, '2 DAYS BEFORE HIS 94TH BIRTHDAY', 'AUGUST 28, 2024', GOLD); });
def('a5_trillion:counter_1t', c => { BG.dark(); cardBox(200, 195, 880, 290, 'FIRST NON-TECH U.S. COMPANY TO HIT', '$1,000,000,000,000', LIME); });

def('a5_handover:ovation_wide', c => { BG.arena(); warren(640, 515, 1.05, 'old', { arm: 'wave', label: 'STANDING OVATION · OMAHA' }); });
def('a5_handover:abel_shake', c => {
  BG.stage(); warren(450, 515, 1.0, 'old', { label: 'WARREN BUFFETT' });
  drawPerson(830, 510, 1.0, { suit: '#263849', tie: '#2980b9', hair: '#95a5a6', glasses: true, smile: 'smirk', age: 'old', label: 'GREG ABEL · CEO (JAN 2026)' });
});
def('a5_handover:howard_board', c => {
  BG.boardroom(); warren(450, 515, 0.98, 'old', { label: 'CHAIRMAN EMERITUS' });
  drawPerson(830, 510, 1.0, { suit: '#34495e', tie: '#7f8c8d', hair: '#bdc3c7', glasses: false, smile: 'smirk', age: 'old', label: 'HOWARD BUFFETT · BOARD CHAIR' });
});
def('a5_handover:counter_122t', c => { BG.dark(); cardBox(220, 200, 840, 280, 'BERKSHIRE HATHAWAY · 2026', '$1,220,000,000,000', LIME); });
def('a5_handover:charity_stack', c => { BG.dark(); cardBox(140, 200, 450, 270, 'WARREN\'S NET WORTH', '~$145 BILLION', GOLD); cardBox(690, 200, 450, 270, 'ALREADY GIVEN TO CHARITY', '$60+ BILLION', LIME); });

// ==================== ENDING ====================
def('end_1:porch_wide', c => { BG.omaha_house(true); warren(340, 520, 0.92, 'old'); tag(640, 115, 'STILL THE SAME $31,500 HOUSE IN OMAHA'); }, { push: [1, 1.05] });
def('end_1:coke_porch', c => {
  BG.omaha_house(true);
  cokeBottle(560, 440, 1.35);
  X.beginPath(); X.arc(700, 465, 42, 0, 7); X.fillStyle = '#d9dfe6'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  txt(700, 468, '25¢', 28, INK);
});
def('end_1:counter_rewind', c => { BG.dark(); cardBox(240, 200, 800, 280, 'BACK TO WHERE IT ALL STARTED', '$0.25', GOLD); });
def('end_1:street_sunset', c => { BG.omaha_house(true); }, { push: [1.06, 1.0] });

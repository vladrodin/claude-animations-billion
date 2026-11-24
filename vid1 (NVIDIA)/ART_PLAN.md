# NVIDIA: art plan for the colour pass (DRAFT, 20 Nov 2026, not approved, nothing generated)

Video: "The ENTIRE History of NVIDIA", 13.0 min, 285 views (cuts.json). Approved animatic: 2D/Billion Counter/vid1 (NVIDIA)/animatic/.

## Approach
- Same method as Brink's-Mat: **painted places replace the code-drawn rooms; everything that moves or carries words stays code on top.** Characters (fig.js round heads), props, logos, numbers, tags, newspapers, charts, maps and the value counter are code. No character sheets, no prop sheets.
- One painting per place, reused as hard as possible: the wide uses the whole plate; mediums and close-ups are zooms or crops of it, blurred behind close-ups (plBg(name, zoom, px, py, blur, dim), as in 2D/Heists/vid1 (Brinks-Mat)/animatic/angles/zz_plates.js). Code life on top (screen glow, lamp flicker, clock hands, snow, blinking racks).
- **Every view of a place uses the same painting**, so the props and lamps never change between angles. Light changes are code, not new plates: night in the 1993 office (Act I night, Act V callback), grey and dark Wall Street (2008, Act III card, 2022), the boardroom at night (Act V), the stage lights going on and off, daylight on the booth window (teen pour).
- Things that change in the story are never painted: whiteboard writing, calendars, clock hands, box stacks, shelf stock, shop sign words, screen contents. Plates have them BLANK (blank whiteboard, empty shelves, blank sign plates, blank screens), and code draws them. Their positions get measured on each finished painting into a PL table, like Brink's-Mat.
- Look: STYLE.md "flatter vector". Every image uses ONE reference, the style anchor `2D/Billion Counter/_archive/denny-test/art/img/st_flat.jpg` (37 gems). Prompt = the st_flat style sentence ("modern FLAT VECTOR illustration, simple geometric flat-colour shapes, clean thin dark outlines, one flat shadow tone per object, no texture, no hatching, smooth simple gradients only for lamp light") + "NO people, NO characters, NO readable text, NO logos" + the place line below.
- Staging rules for every interior plate: front-on, eye level, floor line near y 600 of 720 with an empty floor band for code figures; doors about 1.3x a standing adult (an adult at s=1 is ~260 px of 720); the focal furniture where the animatic already puts it, so the code staging survives.
- Two plates already exist and cost nothing: `st_flat` (the booth) and `st_flat_ext` (the Denny's outside at dusk).
- Grid images (four 16:9 cells, 1344 px each, 37 gems) take short glimpses and backgrounds that sit behind code; a few 4 s mediums are in grids too (flagged below).

## Classification of the 285 views

| kind | views | screen time |
|---|---|---|
| full place plate (the wide/held views of a painted place) | 73 | 189 s |
| reuse of a plate (crop, zoom or blur of the same place) | 89 | 236 s |
| grid cell | 34 | 92 s |
| stays code | 89 | 262 s |
| **all** | **285** | **779 s** |

So 55% of the screen time sits on 21 place paintings, 12% on grid cells, and a third stays code (it is a graphic-heavy format: charts, maps, stamps, screens, inserts).

## Plates per act
New plates are **bold**. Screen time is next cut's t minus this cut's t.

### Cold open (13 views, 38 s)

| plate | what it shows | views (~ = crop, zoom or blur of the plate) | count | s |
|---|---|---|---|---|
| **keynote_stage** NEW | Front-on keynote stage in a dark arena: a giant BLANK screen centre (top 60% of frame), a low stage lip at floor y~560, spotlight rigs on a truss above, speaker stacks at the sides, first rows of seats as dark shapes at the bottom edge. Logo, screen content, light beams and their on/off rows all in code. | `cold_1:stage_wide`, ~`cold_1:stage_screen`, ~`cold_1:stage_logo`, `cold_1:stage_lights`, ~`cold_1:stage_mic`, ~`cold_2:rewind` | 6 | 18.7 |
| st_flat_ext | EXISTS (0 gems): the roadside Denny's at dusk across the empty lot, blank yellow pole sign. Sign words, SAN JOSE tag, passing car lights in code. | `cold_2:dennys_ext` | 1 | 1.6 |
| st_flat | EXISTS (0 gems): the Denny's booth at night, front-on: long red bench, big window with the lot and pole sign, pendant lamp, coffee counter right. Day (1980s Portland pour) and "today" (2023) done in code: window colour, lamp glow, plaque/patch/note on the wall. | `cold_2:booth_wide`, ~`cold_2:booth_cups`, ~`cold_2:booth_window`, `title:booth_wide`, ~`title:booth_pad` | 5 | 13.6 |
| stays code | charts, maps, screens, prop inserts, graphic views | listed under Views that stay code | 1 | 3.8 |

### Act I (71 views, 182 s)

| plate | what it shows | views (~ = crop, zoom or blur of the plate) | count | s |
|---|---|---|---|---|
| **school_hills** NEW | Rolling green Kentucky hills under a soft blue sky, a plain strict red-brick boarding school with white windows and a small bell tower, a country road across the foreground, a lone tree. Bus, boys, suitcases, KENTUCKY tag in code. | `a1_card:school_gate`, `a1_kid:bus_stop`, ~`a1_kid:kid_close`, `a1_kid:school_hills` | 4 | 10.0 |
| **school_bathroom** NEW | Front-on old school washroom: pale blue-grey tiled walls, a row of four toilet stalls with one open, a high frosted window left, a long strip light, a bucket corner. Clean floor band in the bottom fifth. Day-tag flips and the scrubbing boy in code. | `a1_toilets:bath_wide`, ~`a1_toilets:bath_days`, ~`a1_toilets:bath_low`, ~`a1_toilets:bath_brush` | 4 | 9.0 |
| st_flat | (from Cold open) same painting | ~`a1_teen:pour`, `a1_meet:booth_wide`, ~`a1_meet:friends_in`, ~`a1_meet:booth_clock`, ~`a1_found:booth_shake`, `a1_found:booth_wide` | 6 | 13.2 |
| st_flat_ext | (from Cold open) same painting | `a1_meet:dennys_ext` | 1 | 3.6 |
| **office_1993** NEW | NVIDIA's tiny first rented office, front-on: cream walls, a window left onto a low 1990s city, a BLANK sign plate on the back wall, a big blank whiteboard right of centre, a wall clock and a blank wall calendar, three plain desks with beige CRT monitors, cardboard boxes stacked in a corner. Board writing, calendar, clock hands, boxes that pile up/leave, night (a5_thirty, lab_night) all in code. | `a1_name:office_wide`, ~`a1_name:name_board`, ~`a1_name:name_envy`, `a1_nv1:lab_wide`, ~`a1_nv1:tri_screens`, ~`a1_nv1:teapot`, ~`a1_nv1:j_uneasy`, `a1_flop:boxes_stack`, ~`a1_sega1:contract`, `a1_sega1:lab_cheer`, ~`a1_sega1:diagram`, ~`a1_sega1:dead_end`, `a1_thirty:lab_desks`, `a1_thirty:empty_desks`, ~`a1_thirty:calendar`, ~`a1_thirty:board_30`, `a1_thirty:years`, ~`a1_thirty:team_cu`, ~`a1_riva:lab_clock`, `a1_riva:lab_night`, ~`a1_riva:lab_breath` | 21 | 53.4 |
| **pc_shop** NEW | Inside a computer/game shop, front-on: three long EMPTY wooden shelves along the back wall (code fills them with NV1/RIVA/GPU/crypto-era boxes and empties them), a counter with a till right, a glass door left, a blank sign board above the shelves. One shop for 1995-2018; the sign word changes in code. | ~`a1_flop:nv1_talk`, `a1_flop:shop_shelf`, `a1_riva:shop_empty` | 3 | 8.4 |
| **sega_office** NEW | A long Tokyo executive office, front-on: floor-to-ceiling windows over a hazy city skyline, a long dark wooden desk right (Irimajiri sits behind it), a potted plant left, a wall clock right, grey carpet. Desk props, clock hands, cheque in code. | `a1_sega2:sega_wide`, ~`a1_sega2:bow`, ~`a1_sega2:iri_cu`, ~`a1_sega2:j_hand`, `a1_sega3:sega_wide`, ~`a1_sega3:iri_nod`, `a1_sega3:cheque_fly` | 7 | 15.1 |
| grid cells | see the grids below | `a1_kid:brothers` (school_low), `a1_kid:school_low` (school_low), `a1_teen:dennys_day` (dennys_day), `a1_teen:sink` (diner_kitchen), `a1_teen:lecture` (lecture_hall), `a1_teen:chip_desk` (engineer_desk), `a1_meet:napkin` (booth_tabletop), `a1_found:booth_cash` (booth_tabletop), `a1_found:calc` (booth_tabletop), `a1_sega2:sega_tower` (tokyo_tower), `a1_sega2:sega_ots` (sega_reverse) | 11 | 26.4 |
| stays code | charts, maps, screens, prop inserts, graphic views | listed under Views that stay code | 14 | 42.5 |

### Act II (51 views, 136 s)

| plate | what it shows | views (~ = crop, zoom or blur of the plate) | count | s |
|---|---|---|---|---|
| **wall_street** NEW | Wall Street at street level, front-on: the stock exchange's white column facade centre with steps, towers left and right, two big BLANK screens on the side buildings, wide pavement in the bottom fifth. Day plate; dark (Act III card) and grey 2008/2022 moods by code tint/desaturation; screens, bubble, confetti, arrows in code. | `a2_card:j_hungry`, `a2_peak01:street_crowd`, ~`a2_peak01:j_wave`, `a2_crash02:bubble`, ~`a2_crash02:pop`, `a2_crash02:j_watch`, ~`a2_crash02:j_shrug`, ~`a2_2008:skyline` | 8 | 19.3 |
| **exchange_floor** NEW | The stock exchange trading floor: navy hall, a huge BLANK ticker board across the back, a balcony with a brass bell left, rows of trader desks with blank monitors. Ticker text, red/green, confetti in code. | `a2_ipo:exchange_wide`, `a2_ipo:floor_cheer`, ~`a2_ipo:j_glance` | 3 | 7.6 |
| pc_shop | (from Act I) same painting | `a2_gpu:shop_gpu`, `a2_cuda3:shop_line` | 2 | 4.2 |
| **race_track** NEW | A stadium race track side-on: grandstand of empty seats along the top, green infield, a two-lane red running track across the lower half with white lines, a finish line gantry right. Crowd, flags, lane colours/labels, runners in code. | ~`a2_3dfx:stands`, `a2_3dfx:track_wide`, ~`a2_3dfx:relay`, ~`a2_3dfx:voodoo_tired`, `a2_3dfx:xbox`, `a2_3dfx:finish`, ~`a2_3dfx:flag_fold` | 7 | 19.4 |
| **nvidia_lab** NEW | The grown-up NVIDIA lab (2000s-2020s), front-on: same cream walls and left window as the first office but bigger and tidier, a long workbench, a parts shelf right (empty, code puts cards/chips on it), a blank whiteboard right, a blank sign plate on the back wall. Conveyor, banner, spool, DGX, AI sign in code. | ~`a2_cuda1:chip_zoom`, ~`a2_cuda1:j_diagram`, ~`a2_cuda1:scientist`, `a2_cuda2:banner`, `a2_cuda2:conveyor`, ~`a2_cuda2:cash_bin`, ~`a2_cuda3:lab_hug` | 7 | 18.5 |
| **boardroom** NEW | Front-on boardroom (also Jensen's office): warm tan walls, two windows onto a city, a long dark table across the lower third, a tall leather head chair in the middle, a blank chart board on the wall, a plant left, a small shelf. Night (Act V) by code tint and window lights; chart, jar, money bag, members in code. | `a2_cuda3:boardroom`, ~`a2_cuda3:j_smile`, ~`a2_2008:money_bag`, ~`a2_2008:cuda_jar` | 4 | 11.0 |
| grid cells | see the grids below | `a2_gpu:old_chips` (chip_museum), `a2_cuda3:gamer_meh` (gamer_room) | 2 | 5.0 |
| stays code | charts, maps, screens, prop inserts, graphic views | listed under Views that stay code | 18 | 51.1 |

### Act III (52 views, 151 s)

| plate | what it shows | views (~ = crop, zoom or blur of the plate) | count | s |
|---|---|---|---|---|
| wall_street | (from Act II) same painting | `a3_card:street_dark`, `a3_2022:street_grey`, ~`a3_2022:j_jacket`, ~`a3_2022:game_box` | 4 | 10.6 |
| **alex_room** NEW | A dark student bedroom in Toronto at night, front-on: deep blue walls, a window with falling snow, a bed left, a desk with a big PC tower and monitor right, a university pennant (blank). Screen glow and snow motion in code. | `a3_card:bedroom_wide`, ~`a3_alex:alex_desk`, ~`a3_alex:hinton` | 3 | 9.6 |
| nvidia_lab | (from Act II) same painting | ~`a3_dgx:jacket_on`, `a3_dgx:lab_turn`, ~`a3_mellanox:j_idea`, ~`a3_mellanox:mellanox`, `a3_mellanox:wires` | 5 | 15.3 |
| **openai_office** NEW | A small bright startup office, front-on: white walls, plants, a door on the left, a few desks with laptops, a corner where the DGX box will stand. Researchers, box, signature glint in code. | `a3_dgx:openai_door`, ~`a3_dgx:researchers` | 2 | 6.2 |
| pc_shop | (from Act I) same painting | `a3_crypto:miners_in`, `a3_crypto:armfuls`, ~`a3_crypto:gamer_shelf`, ~`a3_crypto:miner_cheer`, `a3_crypto:miners_out` | 5 | 12.4 |
| **arm_street** NEW | A London street at eye level: terraced stone buildings, a red phone box, a huge tower shaped like a smartphone rising out of the top of the frame behind (big scenic object: code draws it poorly), pavement in the bottom fifth. ARM label, Union flag, rival logos, cheque in code. | `a3_arm:j_look_up`, ~`a3_arm:offer`, `a3_arm:chain`, `a3_arm:j_walk` | 4 | 10.4 |
| grid cells | see the grids below | `a3_alex:uoft` (uoft_snow), `a3_win:conf` (conference_hall), `a3_win:gamer_night` (gamer_room), `a3_win:gamer_bow` (gamer_room), `a3_crypto:warehouse` (warehouse), `a3_arm:arm_bldg` (arm_tower_low) | 6 | 13.7 |
| stays code | charts, maps, screens, prop inserts, graphic views | listed under Views that stay code | 23 | 73.0 |

### Act IV (47 views, 137 s)

| plate | what it shows | views (~ = crop, zoom or blur of the plate) | count | s |
|---|---|---|---|---|
| openai_office | (from Act III) same painting | ~`a4_chatgpt:signed_dgx` | 1 | 3.3 |
| **server_hall** NEW | A dark data hall in one-point perspective: two rows of tall black server racks running to a vanishing point, cable trays above, a cool floor sheen. Blinking green lights, logos, the pull-back from the chat box in code. | `a4_chatgpt:hall`, `a4_chatgpt:racks`, ~`a4_chatgpt:rack_logos` | 3 | 7.9 |
| **shop_street** NEW | A city block corner by day: a small shop front with a door and a BLANK sign at right, pavement curving round the corner, tall buildings behind. The queue of silhouette bosses and the H100 sign in code. | `a4_h100:shop_queue`, `a4_deepseek:queue_back` | 2 | 6.8 |
| nvidia_lab | (from Act II) same painting | ~`a4_tsmc:blueprint` | 1 | 1.7 |
| **tsmc_fab** NEW | A giant white clean-room factory: long lines of white machines with blue windows, ceiling light panels, a conveyor running across. Workers in white suits, blueprints in, chips out, TSMC sign in code. | `a4_tsmc:fab_wide`, ~`a4_tsmc:chip_glow` | 2 | 5.8 |
| keynote_stage | (from Cold open) same painting | ~`a4_trillions:stamp_1`, ~`a4_trillions:stamp_2`, ~`a4_trillions:stamp_3`, ~`a4_deepseek:whale`, ~`a4_deepseek:crash`, ~`a4_deepseek:minus600`, ~`a4_top:stamp_4`, ~`a4_top:stamp_5`, `a4_top:lights_on`, `a4_top:stage_full`, ~`a4_top:stage_logo` | 11 | 33.2 |
| **keynote_arena** NEW | The reverse of the stage: from the stage lip looking out at a packed dark stadium bowl, tiers of seats rising, light truss overhead, a clear stage floor in the bottom third for Jensen. Crowd heads/phones and beams in code. | `a4_trillions:arena`, ~`a4_trillions:rock` | 2 | 5.0 |
| grid cells | see the grids below | `a4_chatgpt:crowd_phones` (city_crowd), `a4_h100:bank_counter` (bank_hall), `a4_h100:vault_card` (bank_vault), `a4_tsmc:no_factory` (nvidia_hq), `a4_tsmc:boy_shore` (taiwan_shore) | 5 | 17.8 |
| stays code | charts, maps, screens, prop inserts, graphic views | listed under Views that stay code | 20 | 55.1 |

### Act V (33 views, 89 s)

| plate | what it shows | views (~ = crop, zoom or blur of the plate) | count | s |
|---|---|---|---|---|
| keynote_stage | (from Cold open) same painting | `a5_card:lights_off` | 1 | 2.4 |
| **newsroom** NEW | A newsroom at night, front-on: a wall of four blank TV screens, a long desk row with chairs and lamps, blinds. Screen glow, red dots, reporters in code. | `a5_card:newsroom`, `a5_email:reporters` | 2 | 4.9 |
| boardroom | (from Act II) same painting | `a5_email:board_folder`, `a5_resign:boardroom_night`, ~`a5_resign:chair`, `a5_resign:kress` | 4 | 10.0 |
| exchange_floor | (from Act II) same painting | `a5_number:ticker_red` | 1 | 2.5 |
| office_1993 | (from Act I) same painting | ~`a5_thirty:board_dusty`, ~`a5_thirty:calendar_old`, `a5_thirty:lab_empty`, ~`a5_thirty:clock_stop` | 4 | 9.3 |
| grid cells | see the grids below | `a5_report:paper_land` (desk_topdown), `a5_report:megaspeed` (megaspeed_bldg), `a5_report:paper_cu` (desk_topdown), `a5_report:intel` (intel_door), `a5_report:not_proven` (desk_topdown), `a5_email:laptops_email` (open_office), `a5_email:reader` (open_office), `a5_resign:paper2` (desk_topdown), `a5_number:results` (desk_topdown) | 9 | 26.8 |
| stays code | charts, maps, screens, prop inserts, graphic views | listed under Views that stay code | 12 | 33.3 |

### End (18 views, 47 s)

| plate | what it shows | views (~ = crop, zoom or blur of the plate) | count | s |
|---|---|---|---|---|
| keynote_stage | (from Cold open) same painting | `end_recap:r_line`, ~`end_recap:r_nv1`, ~`end_recap:r_cuda`, ~`end_recap:r_cards`, `end_recap:r_ages`, ~`end_recap:r_now` | 6 | 18.2 |
| st_flat | (from Cold open) same painting | `end_booth:booth_today`, ~`end_booth:plaque`, ~`end_booth:plaque_off`, ~`end_booth:plaque_note`, `end_booth:booth_ghost`, ~`end_booth:booth_cups`, ~`end_booth:envy_eyes`, `end_question:booth_push`, ~`end_question:jacket_hook`, `end_question:booth_end` | 10 | 23.1 |
| grid cells | see the grids below | `end_booth:pullback` (san_jose_night) | 1 | 2.4 |
| stays code | charts, maps, screens, prop inserts, graphic views | listed under Views that stay code | 1 | 3.1 |

## The grid images (four 16:9 cells each, 1344 px per cell, 37 gems each)

| grid | cell | what it shows | views | s |
|---|---|---|---|---|
| grid_1 (Act I outside) | school_low | low angle up at the brick school and bell against the sky | `a1_kid:brothers`, `a1_kid:school_low` | 3.3 |
|  | dennys_day | a Denny's in daylight across a sunny lot (Portland) | `a1_teen:dennys_day` | 3.6 |
|  | lecture_hall | a university lecture hall: chalkboard and front-row benches | `a1_teen:lecture` | 2.9 |
|  | engineer_desk | an engineer's 1980s cubicle desk with a window | `a1_teen:chip_desk` | 2.3 |
| grid_2 (Act I interiors) | diner_kitchen | a diner kitchen sink wall with steel shelves | `a1_teen:sink` | 2.1 |
|  | booth_tabletop | the booth's formica table seen from straight above | `a1_meet:napkin`, `a1_found:booth_cash`, `a1_found:calc` | 8.2 |
|  | tokyo_tower | a tall Tokyo office tower at golden hour | `a1_sega2:sega_tower` | 2.2 |
|  | sega_reverse | the reverse of the Sega office: blank wall, door, plant (behind Irimajiri) | `a1_sega2:sega_ots` | 1.8 |
| grid_3 (Acts II-III) | chip_museum | a small museum gallery wall with empty display plinths | `a2_gpu:old_chips` | 3.5 |
|  | gamer_room | a gamer's purple bedroom at night: desk, monitor, posters (blank) | `a2_cuda3:gamer_meh`, `a3_win:gamer_night`, `a3_win:gamer_bow` | 5.8 |
|  | uoft_snow | a stone university hall with a tower in snow | `a3_alex:uoft` | 1.9 |
|  | conference_hall | a dark conference hall from the back: rows of chairs, a blank projection screen | `a3_win:conf` | 2.1 |
| grid_4 (Acts III-IV) | warehouse | an empty concrete warehouse with high windows | `a3_crypto:warehouse` | 3.5 |
|  | arm_tower_low | low angle up the phone-shaped tower into the sky | `a3_arm:arm_bldg` | 2.1 |
|  | city_crowd | a busy city plaza by day, buildings behind, open pavement | `a4_chatgpt:crowd_phones` | 3.6 |
|  | nvidia_hq | a dark triangular glass headquarters on green lawns, no chimneys | `a4_tsmc:no_factory` | 3.6 |
| grid_5 (Acts IV-V) | bank_hall | a marble bank hall with a teller counter and columns | `a4_h100:bank_counter` | 4.1 |
|  | bank_vault | inside a bank vault: round steel door ajar, steel walls | `a4_h100:vault_card` | 4.3 |
|  | taiwan_shore | a sunset island shore with distant factories | `a4_tsmc:boy_shore` | 2.2 |
|  | open_office | an open office: two rows of desks, windows on a city | `a5_email:laptops_email`, `a5_email:reader` | 4.6 |
| grid_6 (Act V and end, night) | desk_topdown | a dark wooden desk seen from straight above | `a5_report:paper_land`, `a5_report:paper_cu`, `a5_report:not_proven`, `a5_resign:paper2`, `a5_number:results` | 13.5 |
|  | megaspeed_bldg | a plain office building front at night, lit lobby door | `a5_report:megaspeed` | 4.2 |
|  | intel_door | a grey corridor ending in one heavy closed door | `a5_report:intel` | 4.4 |
|  | san_jose_night | a wide night view: the diner small in a street of city lights | `end_booth:pullback` | 2.4 |

## Views that stay code

| group | views | count | s |
|---|---|---|---|
| charts, tickers, pies, scoreboards, results bars | `title:title_strip`, `a2_ipo:pie`, `a2_ipo:ticker`, `a2_2008:ticker_drop`, `a2_2008:pie_lost`, `a3_win:score`, `a3_win:score_cu`, `a4_trillions:overtake`, `a4_trillions:counter_toy`, `a5_number:forecast`, `a5_number:chart`, `a5_number:gap` | 12 | 39.3 |
| maps | `a1_kid:plane_map`, `a4_chatgpt:users`, `a4_tsmc:island`, `a4_china:map`, `a4_china:wall`, `a4_china:shadow`, `a4_china:small_chip`, `a4_china:wall_taller`, `a4_china:reach` | 9 | 24.0 |
| screens and computer inserts (chat box, files, email, statements, keyboard, PC game) | `a1_meet:pc_game`, `a1_name:screen_files`, `a2_cuda2:keyboard`, `a3_imagenet:guess_screen`, `a3_alex:learn`, `a4_card:typing`, `a4_chatgpt:chat_box`, `a4_chatgpt:answer_cu`, `a5_report:statement`, `a5_email:send`, `a5_resign:release`, `a5_resign:no_reason` | 12 | 35.5 |
| prop close-ups and inserts on a plain or dark ground (cards, boxes, chips, letters, books, cheques, stamps, hourglass, calculator, tags) | `a1_meet:cpu_sweat`, `a1_name:latin_book`, `a1_nv1:nv1_card`, `a1_nv1:ms_letter`, `a1_sega1:console`, `a1_sega2:sinking`, `a1_sega3:cheque`, `a1_sega3:hourglass`, `a1_riva:want_icons`, `a1_riva:riva_box`, `a2_gpu:gf_box`, `a2_gpu:gpu_letters`, `a2_gpu:gpu_spell`, `a2_gpu:gpu_stamp`, `a2_crash02:logo_bounce`, `a2_cuda1:icons`, `a2_cuda1:disguise`, `a2_cuda2:cheap_chip`, `a2_2008:laptop`, `a2_2008:laptops`, `a2_2008:repair`, `a3_alex:cards_in`, `a3_alex:fans`, `a3_win:card_brain`, `a3_dgx:dgx`, `a3_dgx:sign_lid`, `a3_crypto:coin_crack`, `a3_mellanox:one_chip`, `a3_mellanox:price`, `a3_arm:denied`, `a3_2022:half`, `a4_h100:list`, `a4_trillions:blackwell`, `a4_deepseek:record_book`, `a5_card:two_stamps`, `a5_report:no_relation`, `end_booth:plaque_words` | 37 | 102.8 |
| graphic and abstract views (inside the chip, photo wall, puzzle, rigs, podiums, flags, phones, stacks, brain) | `a1_nv1:dx_sign`, `a2_cuda1:workers`, `a2_cuda1:pixels`, `a3_imagenet:photowall`, `a3_imagenet:photos_more`, `a3_imagenet:labels`, `a3_imagenet:crosses`, `a3_win:puzzle`, `a3_crypto:rigs`, `a3_mellanox:many_chips`, `a3_arm:phones`, `a3_arm:flags`, `a4_trillions:podium`, `a4_deepseek:ai_brain`, `a4_deepseek:stacks`, `a4_top:podium4` | 16 | 52.1 |
| spotlit silhouettes on black (no faces by design) | `a5_report:silhouette`, `a5_report:two_sil`, `a5_resign:vp_sil` | 3 | 8.2 |

## Plates by screen time

| plate | views | s |
|---|---|---|
| keynote_stage | 24 | 72.6 |
| office_1993 | 25 | 62.6 |
| st_flat | 21 | 49.9 |
| nvidia_lab | 13 | 35.5 |
| wall_street | 12 | 29.9 |
| pc_shop | 10 | 25.0 |
| boardroom | 8 | 21.0 |
| race_track | 7 | 19.4 |
| sega_office | 7 | 15.1 |
| arm_street | 4 | 10.4 |
| exchange_floor | 4 | 10.1 |
| school_hills | 4 | 10.0 |
| alex_room | 3 | 9.6 |
| openai_office | 3 | 9.5 |
| school_bathroom | 4 | 9.0 |
| server_hall | 3 | 7.9 |
| shop_street | 2 | 6.8 |
| tsmc_fab | 2 | 5.8 |
| st_flat_ext | 2 | 5.2 |
| keynote_arena | 2 | 5.0 |
| newsroom | 2 | 4.9 |
## Totals (full option)

| | images | gems |
|---|---|---|
| Place plates, new (19): keynote_stage, keynote_arena, school_hills, school_bathroom, office_1993, pc_shop, sega_office, wall_street, exchange_floor, race_track, nvidia_lab, boardroom, alex_room, openai_office, arm_street, server_hall, shop_street, tsmc_fab, newsroom | 19 | 703 |
| Place plates already made (st_flat, st_flat_ext) | 2 | 0 |
| Grid images (24 cells) | 6 | 222 |
| **Plan** | **25 new images** | **925** |
| Retry reserve (10%) | | 93 |
| **With reserve** | | **~1,018** |

**925 gems = 71 gems per finished minute (78 with the reserve)**, about half the 150/min guideline (1,950 for 13.0 min). Brink's-Mat spent 1,515 in total, with character and prop sheets; this video has none, which is where the saving comes from.

## Cheaper option: ~740 gems (814 with reserve, 57-63 per minute)
14 new plates + 6 grids = 20 images.
- **One NVIDIA lab for every era (-37):** drop `office_1993`; paint `nvidia_lab` once and dress it in code (Act I: three desks, boxes, a bare shelf; later acts: the shelf of cards, the workbench). The code already draws both rooms with the same wall, floor and window. Gives up the "tiny rented office grows into a real lab" read; the Act V callback still works (night tint).
- **No arena reverse (-37):** `arena` and `rock` become a low crop of `keynote_stage` with code crowd heads and phones. Gives up the one shot that shows the stadium full.
- **Three short places move into grid cells (-111):** `shop_street` (two 3-4 s wides), `tsmc_fab` (3.3 s wide), `newsroom` (two 2.5 s wides). Gives up sharpness on any push; these become flat-looking backdrops.
- **Three grid cells go back to code or to a crop, freeing the 3 cells those places need, so there is no 7th grid (0):** `chip_museum` stays code (it is a gag shelf), `sega_reverse` becomes a blurred crop of the sega_office window, `san_jose_night` becomes a slow push out on st_flat_ext with a code skyline added at the edges.
- Net: 19 → 14 plates, grids stay 6. **740 gems.** Saves 185 gems (~20%) for a visibly flatter Act I and IV.

## Test batch first (most screen time)
| plate | views | screen time | gems |
|---|---|---|---|
| keynote_stage | 24 | 72.6 s | 37 |
| office_1993 | 25 | 62.6 s | 37 |
| nvidia_lab | 13 | 35.5 s | 37 |
| wall_street | 12 | 29.9 s | 37 |
| pc_shop | 10 | 25.0 s | 37 |
| **5 plates** | **84 views** | **225.6 s (29% of the video)** | **185** |

Together with the free st_flat booth (21 views, 49.9 s) the test covers 35% of the video. Before the rest: re-stage one scene per plate on it (positions table, code life, figures dimmed to sit in the paint) and show a short clip. If the cheaper option is picked, skip `office_1993` (148 gems): the `nvidia_lab` test then decides whether one lab can carry Act I.

## Open questions and doubts
1. **Act I office vs later lab:** two plates (full option) or one lab dressed by code (cheaper)? The script calls Act I "a tiny rented office" and later "the lab"; the animatic already draws them alike.
2. **Four 4 s mediums on grid cells** (bank_hall 4.1 s, bank_vault 4.3 s, megaspeed_bldg 4.2 s, intel_door 4.4 s) and the top-down desk (5 views, 13.5 s, each under 3.5 s). They sit behind code props with small pushes (1.04-1.06), so 1344 px should hold; if the test shows softness, promote one to a plate (+37 each).
3. **Daylight Denny's (Portland, `a1_teen:dennys_day`)** is a grid cell; it could instead be st_flat_ext relit to day in code (0 gems) if that looks right. The teen `pour` uses the night booth plate with a day window in code.
4. **One shop for 1995-2018** (the code names it PC STORE, GAME SHOP, PC PARTS): one painting with a blank sign and empty shelves; the stock and the sign word change in code. If the shop should look different per era, that is +1-2 plates.
5. **The ARM tower** is painted into `arm_street` (a big scenic gag shape code draws poorly; the ARM label stays code). Its low angle is a grid cell.
6. **The race track** lanes are painted neutral red; NVIDIA green / VOODOO lane colours and labels are code.
7. Kept as code on purpose and worth a look: `a2_2008:laptops` (rows of failing laptops on a dark desk), `a3_crypto:rigs` (mining rigs, 4.5 s), `a2_gpu:old_chips` (in a grid cell in the full option, code in the cheaper one).

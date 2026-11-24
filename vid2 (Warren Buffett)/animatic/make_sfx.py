#!/usr/bin/env python3
"""Build Buffett sfx.json (music arc + counter dings + chapter/crash accents) for mix_animatic.py."""
import json, pathlib

H = pathlib.Path(__file__).resolve().parent
D = json.load(open(H / "cuts.json"))
events = []

# Music beds spanning the whole 18:40 episode (level-matched & ducked -8 dB under speech by mix_animatic.py)
events += [
    {"bed": "music/documentary-discover",         "from": "shot:cold_1",              "to": "shot:a2_card",              "gain": -15},
    {"bed": "music/driving-ambition",             "from": "shot:a2_card",             "to": "shot:a3_card",              "gain": -16},
    {"bed": "music/documentary-classical-vibes-2","from": "shot:a3_card",             "to": "shot:a4_card",              "gain": -15},
    {"bed": "music/documentary-echoes",           "from": "shot:a4_card",             "to": "shot:a5_card",              "gain": -15},
    {"bed": "music/driving-ambition",             "from": "shot:a5_card",             "to": "shot:a5_charlie_farewell",  "gain": -16},
    {"bed": "music/sad-piano-reflections",        "from": "shot:a5_charlie_farewell", "to": "shot:a5_trillion",          "gain": -14},
    {"bed": "music/documentary-classical-vibes-2","from": "shot:a5_trillion",         "to": "end:end_1",                 "gain": -14},
]

# Counter jumps: crisp coin-ding on upward moves, subtle impact on drops/rewinds
prev = None
for t, v in D["counter"]:
    if prev is None or v >= prev:
        events.append({"at": f"abs:{t:.2f}", "sfx": "coin-ding", "gain": -10, "len": 0.9})
    else:
        events.append({"at": f"abs:{t:.2f}", "sfx": "drum-impact-subtle", "gain": -8, "len": 1.0})
    prev = v

# Act cards & title card
for c in D["cards"]:
    events.append({"at": f"abs:{c['t']:.2f}", "sfx": "drum-impact-subtle", "gain": -9, "len": 1.1})

# Key dramatic moments
for anchor, sfx, gain in [
    ("cut:a1_first_stock:chalk_drop", "drum-impact-subtle", -9),
    ("cut:a1_graham:harvard_no",      "door-hard-shut",     -10),
    ("cut:a2_spite_buy:letter_open",  "drum-impact-subtle", -8),
    ("cut:a3_washpost:crash_73",      "drum-impact-subtle", -8),
    ("cut:a3_coke_bet:black_monday",  "drum-impact-subtle", -7),
    ("cut:a4_dotcom:bubble_pop",      "boom-epic-afar",     -9),
    ("cut:a4_2008:lehman_fall",       "boom-epic-afar",     -8),
    ("cut:a5_trillion:counter_1t",    "bonus-win",          -8),
]:
    events.append({"at": anchor, "sfx": sfx, "gain": gain, "len": 1.2})

json.dump({"events": events}, open(H / "sfx.json", "w"), indent=2)
print(f"Wrote {len(events)} sound events to sfx.json")

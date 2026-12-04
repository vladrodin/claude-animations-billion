"""Reading time (owner, 19 Nov: "make sure the visual cues have time to be seen and read; the video can be longer").
From text_probe.json (when each on-screen text first appears in each cut) decide how long each view must hold, and where the
narration pauses so it can: a pause of silence is inserted just before the NEXT cut, so the current view stays up longer.
Rules:
  - a text that pops in during the cut needs  pop_time + 0.8 s + 0.3 s per word  on screen (min 1.3 s) before the cut ends
  - the texts already there when the cut opens (signs, labels) need 0.6 s + 0.25 s per word in total (cap 3.5 s);
    texts that were on screen at the end of the previous cut are already read and don't count; calendar digits are ignored
  - every view holds at least 1.8 s
  - a breath at each change of scene (+0.2 s) and of chapter (+0.6 s)
  - (owner, 19 Nov: "the narration is a bit slow") a pause in the middle of a sentence is at most 0.55 s (a comma-length breath); longer holds only at a comma or full stop
Writes retime.json: [[orig_time, added_s], ...] (insertion points in ORIGINAL time). build_cuts.py applies it."""
import json, pathlib, re
H = pathlib.Path(__file__).resolve().parent
P = json.load(open(H / "text_probe.json")); C = json.load(open(H / "cuts_orig.json"))
W = C["words"]
def after_sentence(t):   # only insert reading pauses at true sentence ends (. ? !), NEVER mid-sentence or mid-clause
    prev = [w for w in W if w[1] < t - 0.05]
    return not prev or bool(re.search(r"[.?!][\"”’')]*$", prev[-1][0]))
MAXADD, MINVIEW, MIDMAX, CAP = 0.5, 1.85, 0.0, 0.8   # owner 25 Nov (2nd note): no breaths inside sentences (they sound like cuts); short pauses (Finn: 0.16 s, 0.5 s at chapters)   # owner 25 Nov: some cues too fast, some pauses too long
words = lambda s: max(1, len(re.findall(r"[A-Za-z0-9$%]+", s)))
junk = lambda s: bool(re.fullmatch(r"[\d.,:]{1,4}|[^A-Za-z0-9]+|[A-Z]", s)) or bool(re.search(r"[▲▼]", s))   # calendar digits, symbols, scrolling stock tickers
shot_of = {s["id"]: s for s in C["shots"]}
ins, report, prev_end = {}, [], set()
for k, c in enumerate(P):
    tx = {s: t for s, t in c["texts"].items() if not junk(s)}
    pops = {s: t for s, t in tx.items() if t > 0.15}
    start = [s for s, t in tx.items() if t <= 0.15 and s not in prev_end]
    need = max([MINVIEW] + [t + max(1.3, 0.8 + 0.3 * words(s)) for s, t in pops.items()] + [min(3.5, 0.6 + 0.25 * sum(words(s) for s in start))])
    add = round(min(MAXADD, max(0.0, need - c["dur"])), 2)
    prev_end = set(tx)
    if k + 1 < len(P):
        nxt = P[k + 1]; t_ins = nxt["t"]
        is_shot_change = nxt["shot"] != c["shot"]
        if not is_shot_change and not after_sentence(t_ins):
            add = round(min(MIDMAX, max(0.0, 1.45 - c["dur"])), 2)   # a short breath at the cut only where the view would flash by (< 1.45 s)
        if is_shot_change:
            add += 0.5 if shot_of[nxt["shot"]]["ch"] != shot_of[c["shot"]]["ch"] else 0.15
        if add > 0: ins[t_ins] = round(ins.get(t_ins, 0) + add, 2)
    report.append((add, c["shot"], c["angle"], c["dur"], round(need, 2)))
# Anthropic additions (24 Nov 2026):
# - quote cards (engine overlay, typed on at their view) stay up until the shot ends; if the shot ends before the quote can be read
#   (1.0 s + 0.25 s per word), a pause is added at the shot end (max 5 s). The card stays on screen through that pause.
# - lead_pauses.json (build_cuts.py): a 1 s silent lead where a shot's first cut phrase opens the shot.
qadd, QINS, QCAP = [], {}, 1.2   # a quote card the viewer must read gets up to 2.5 s of silence (owner 25 Nov: pauses not too long, cues not too fast)
for cd in C["cards"]:
    if not cd["text"].startswith('"') or not cd.get("end"): continue
    need = 1.0 + 0.2 * words(cd["text"]); avail = cd["end"] - cd["t"]; add = round(min(QCAP, max(0.0, need - avail)), 2)
    at = cd["end"]
    if not after_sentence(at):   # never inside a sentence: use the last sentence end before the card clears (owner 25 Nov: breaths mid-sentence sound like cuts)
        ends = [W[i + 1][1] for i in range(len(W) - 1) if W[i + 1][1] <= at and re.search(r"[.?!][\"”’')]*$", W[i][0]) and W[i + 1][1] >= cd["t"]]
        at = ends[-1] if ends else None
    if add > 0 and at is not None: QINS[at] = add; qadd.append((cd["shot"], add))
LEAD = json.load(open(H / "lead_pauses.json")) if (H / "lead_pauses.json").exists() else []
for t, a in LEAD: ins[t] = round(max(ins.get(t, 0), min(a, 0.5)), 2)   # not on top of the minimum-view pause already there
ins = {t: min(a, CAP) for t, a in ins.items()}   # no silence longer than CAP anywhere
for t, a in QINS.items(): ins[t] = round(max(ins.get(t, 0), a), 2)   # the quote's reading pause replaces (never stacks on) the one already there
print("quote reading pauses:", qadd, "; leads:", LEAD)
json.dump(sorted([[t, a] for t, a in ins.items()]), open(H / "retime.json", "w"))
tot = sum(ins.values())
print(f"{len(ins)} pauses, +{tot:.1f} s -> {C['duration'] + tot:.0f} s ({(C['duration'] + tot) / 60:.1f} min)")
print("views given extra reading time:", sum(1 for r in report if r[0] > 0.36))
for r in sorted(report, reverse=True)[:12]: print("  +%.2f %s:%s (was %.2f s, needs %.2f s)" % r)

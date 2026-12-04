"""Script -> Kokoro job (free draft voice, NVIDIA method: vid1 sketch/make_job.py). Spoken forms for names the TTS misreads.
Voice and speed from the script header: # VOICES: NARRATOR=am_michael@1.0"""
import sys, json, pathlib, re
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); import scriptfmt
SAY = [("GPT-3", "G P T three"), ("ChatGPT", "Chat G P T"), ("FTX's", "F T X's"), ("FTX", "F T X"), ("CEO", "C E O"), ("BBC", "B B C"),
       ("US", "U S"), ("IOUs", "I O Use"), ("TIME", "Time"), ("Claude 3", "Claude three"), ("Fable 5", "Fable five"), ("Amodei", "Ah-mo-day"),
       ("Nicolás", "Nicolas"), ("Jaan", "Yahn")]
def spoken(t):
    for a, b in SAY: t = re.sub(r'(?<![A-Za-z])' + re.escape(a) + r'(?![A-Za-z])', b, t)
    return t
S = scriptfmt.parse((H.parent / "script.txt").read_text())
m = re.search(r"#\s*VOICES:\s*NARRATOR=(\w+)@([\d.]+)", (H.parent / "script.txt").read_text()); VOICE = m.group(1)
SPEED = 1.27   # NVIDIA make_job.py: owner, 19 Nov "the narration is a bit slow" -> 1.27 (~157 wpm); the header's @1.0 reads ~124 wpm
job = []; n = 0
for s in S["shots"]:
    for k, it in s["items"]:
        if k == "line": n += 1; job.append([f"{s['id']}__{n:03d}", VOICE, SPEED, spoken(it["text"])])
if "--test" in sys.argv: job = [j for j in job if any(x in j[0] for x in sys.argv[sys.argv.index("--test") + 1].split(","))]
json.dump(job, open(H / "voice/job.json", "w"), indent=0); print(len(job), "lines,", VOICE, SPEED)

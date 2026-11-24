"""Script -> Kokoro job (free draft voice). Spoken forms for names the TTS misreads."""
import sys, json, pathlib, re
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); import scriptfmt
SAY = [("3dfx", "three D F X"), ("3D", "three D"), ("GeForce 256", "GeForce two fifty six"), ("DGX-1", "D G X one"), ("H100", "H one hundred"),
       ("RIVA 128", "Riva one twenty eight"), ("TSMC", "T S M C"), ("CUDA", "Cuda"), ("NVIDIA", "en vidia"), ("NV1", "N V one"), ("NV,", "N V,"),
       ("GPU", "G P U"), ("CEO", "C E O"), ("PCs", "P Cs"), ("AI", "A I"), ("ChatGPT", "Chat G P T"), ("DirectX", "Direct X"), ("Irimajiri", "Iri-ma-jiri")]
def spoken(t):
    for a, b in SAY: t = re.sub(r'(?<![A-Za-z])' + re.escape(a) + r'(?![A-Za-z])', b, t)
    return t
SPEED = 1.27   # owner, 19 Nov: "the narration is a bit slow", then "speed up voice" (Brink's-Mat pace ~155-165 wpm)
S = scriptfmt.parse((H.parent / "script.txt").read_text()); job = []; n = 0
for s in S["shots"]:
    for k, it in s["items"]:
        if k == "line": n += 1; job.append([f"{s['id']}__{n:03d}", "am_michael", SPEED, spoken(it["text"])])
json.dump(job, open(H / "voice/job.json", "w"), indent=0); print(len(job), "lines")

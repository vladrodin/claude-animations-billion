"""Spoken forms for what Kokoro misreads (names, years, acronyms): shared by make_voice.py and build_timeline.py."""
import re
SAY = [("GPT-3", "G P T three"), ("ChatGPT", "Chat G P T"), ("FTX's", "F T X's"), ("FTX", "F T X"), ("CEO", "C E O"), ("BBC", "B B C"),
       ("US", "U S"), ("TIME", "Time"), ("Claude 3", "Claude three"), ("Fable 5", "Fable five"), ("Amodei", "Ah-mo-day"),
       ("Nicolás", "Nicolas"), ("Jaan", "Yahn"), ("ANT", "A N T"), ("2019", "twenty nineteen"), ("2020", "twenty twenty"),
       ("2021", "twenty twenty-one"), ("2022", "twenty twenty-two"), ("2023", "twenty twenty-three"), ("2024", "twenty twenty-four"),
       ("2025", "twenty twenty-five"), ("2026", "twenty twenty-six")]
def spoken(t):
    for a, b in SAY: t = re.sub(r'(?<![A-Za-z0-9])' + re.escape(a) + r'(?![A-Za-z0-9])', b, t)
    return t

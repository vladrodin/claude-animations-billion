#!/bin/zsh
# Anthropic animatic: full build after the drawings are done (NVIDIA order). Run from this folder.
set -e
PY=../../../../.venv/bin/python
$PY build_cuts.py --no-retime && cp cuts.json cuts_orig.json      # cut list at the voice's own timing
$PY probe_text.py                                                # when each on-screen text appears in each cut
$PY retime.py                                                    # reading pauses (+ quote-card reading, + 1 s leads) -> retime.json
$PY build_cuts.py                                                # final timing: cuts.js / cuts.json / narration_long.wav
$PY sfx_plan.py && $PY mix_animatic.py                           # sound: beds + effects (no music), -14 LUFS master -> mix.wav
echo "now: $PY render.py --pages 2 --out anthropic_animatic_v1.mp4"

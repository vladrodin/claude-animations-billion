# Depth look test (6 Dec 2026)

Owner, after the papercraft review: "Test options 1 and 2". Two real vid5 stretches with the real act-take voice (Fish, from
`vid5 (OpenAI)/sketch/take/act3|act5/voice.wav`, cut, nothing re-voiced), drawn twice from the same drawings in `lt_depth.js`:

| Page | What it is |
|---|---|
| `flat/flat.html` | the kit as it is now (drawShot, popIn, the 2D runway clock) |
| `deep/deep.html` | option 1 (`kit_b/depth.js`: stacked sheets with parallax, warm cut-out shadows, lit edges, focus softness, hinge pop-ups, a soft foreground mug in the wide) + option 2 (`kit_b/popup3d.mjs`: the burn bars, the runway clock and the cash as 3D pop-up cards of our marker drawings, 15.05-26.17 s, with the presenter as a die-cut standee on the page floor: walks in on "Now take", points at the bars on "burn", flips to the clock on "With no new money", points at it on "cash runs out", hand on chest on "That's our maths"; the medium host shot is mirrored in deep so he stays on the clock's left) |

- A (0-14.45 s): act 3 take 0-14.45 s, c3_fired: call · plate · statement · blank · nothing.
- B (15.0-30.2 s): act 5 take 186.0-200.75 s, end_cash: burn_bars · clock_runs · clock_stop · host_hand. A page turn joins them.

Build (from `Animation/`): `render.py <page>` → `mix.py <folder> --name <flat|deep>` → `out/<name>.mp4`; the side-by-side is
`out_ab/ab_side_by_side.mp4`. Checks: `precheck.py <page>` (CHECK_LAYOUT 0 rows on both, no page errors).
Known limits: the 3D clock's own tag is inside the 3D card, so the layout check cannot see it (looked at by eye on the stills).

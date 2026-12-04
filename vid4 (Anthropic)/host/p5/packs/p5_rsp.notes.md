# p5_rsp (Part 5 block RSP / pledge wall) notes: film watch fix (2 Dec)
## Built from
Part 5 CONTINUITY row for the RSP block. Touch only how the EMPTY PLEDGE SPOT on the wall is drawn, in every view of that wall.
## To fix
none (clean 2 Dec)

## Fixed (2 Dec)
rpPatch in p5_rsp.js (the one shared function, called from rpWall in every wall view) now draws the empty spot as: paler mint fill, diagonal hatching clipped to it, a soft darker wobbly dust outline on all four sides (alpha .55), two faint shadow lines under the bottom edge, a faint dust streak from the nail down, and the nail. Box RP_PBOX = [1162,238,296,394] (was 1150-1470 x 232-652, wider than the frame): matches the old frame (1170,250,280,380) and the new frame (1170,196,280,440) now covers it. No timing/SHOTS change, no kit file touched. Final blockcheck (views pledge_wall pledge_down roadmap realistic quote_kaplan new_frame): 0 rows; sheets looked at; crops of roadmap (35.73) and quote_kaplan (41.08) show edge, hatching and shadow line.

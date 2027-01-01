# Song files

One song per file: `songs/artist-song-title.json`. `id` must equal the filename.
Types are in `src/schema/song.ts`; `npm run songs` validates every file.

- Each pattern is one bar. Each lane string has `subdivision × beats ÷ beat unit` steps (16 for 4/4 in 16ths, 14 for 7/8).
- Lanes: CC crash, RD ride, HH hi-hat, T1/T2 toms, SN snare, FT floor tom, BD kick, HF hi-hat foot.
- Symbols: x/o hit, X/O accent, g ghost, r rimshot, c cross-stick, - rest.
- Sticking: R, L or `.`, same length as the lanes.
- `status` stays `draft` until checked by ear.

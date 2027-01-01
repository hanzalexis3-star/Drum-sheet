import type { Section, Song } from '../schema/song';

export const barCount = (s: Section) => s.bars.reduce((n, b) => n + (b.repeat ?? 1), 0);

export const meters = (song: Song) => [
  ...new Set([song.timeSignature, ...Object.values(song.patterns).flatMap((p) => p.timeSignature ?? [])]),
];

export const difficulty = (song: Song) => {
  const d = song.difficulty;
  return Math.round((d.groove + d.speed + d.footwork + d.stamina) / 4);
};

/** Steps that make up one counted beat. 6/8, 9/8 and 12/8 group in threes. */
export function stepsPerBeat(meter: string, subdivision: number) {
  const [n, d] = meter.split('/').map(Number);
  const compound = d === 8 && n > 3 && n % 3 === 0;
  return Math.max(1, Math.round((subdivision / d) * (compound ? 3 : 1)));
}

/** Bar ranges for each block in a section, numbered across the whole song. */
export function barBlocks(song: Song, section: Section) {
  const before = song.sections.slice(0, song.sections.indexOf(section));
  let next = before.reduce((n, s) => n + barCount(s), 1);
  return section.bars.map((b) => {
    const repeat = b.repeat ?? 1;
    const block = { name: b.pattern, pattern: song.patterns[b.pattern], from: next, to: next + repeat - 1, repeat };
    next += repeat;
    return block;
  });
}

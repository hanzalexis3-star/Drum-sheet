export const LANES = ['CC', 'RD', 'HH', 'T1', 'T2', 'SN', 'FT', 'BD', 'HF'] as const;
export const SECTION_TYPES = ['intro', 'verse', 'prechorus', 'chorus', 'bridge', 'breakdown', 'solo', 'outro'] as const;
export const DYNAMICS = ['pp', 'p', 'mp', 'mf', 'f', 'ff'] as const;

export type Lane = (typeof LANES)[number];
export type SectionType = (typeof SECTION_TYPES)[number];
export type Dynamic = (typeof DYNAMICS)[number];
export type Rating = 1 | 2 | 3 | 4 | 5;

export type Pattern = {
  lanes: Partial<Record<Lane, string>>;
  sticking?: string;
  timeSignature?: string;
};

export type Section = {
  id: string;
  type: SectionType;
  label: string;
  bars: { pattern: string; repeat?: number }[];
  dynamic?: Dynamic;
  bpm?: number;
  youtubeStart?: number;
  note?: string;
};

export type Song = {
  schemaVersion: 1;
  id: string;
  title: string;
  artist: string;
  status: 'draft' | 'verified';
  bpm: number;
  timeSignature: string;
  subdivision: 8 | 12 | 16 | 32;
  youtubeId?: string;
  difficulty: { groove: Rating; speed: Rating; footwork: Rating; stamina: Rating };
  tags: string[];
  kit?: { snare?: string; cymbals?: string; muffling?: string; tuning?: string };
  patterns: Record<string, Pattern>;
  sections: Section[];
};

// Dependency-free so Node can run it directly (type stripping).
const LANE_NAMES = ['CC', 'RD', 'HH', 'T1', 'T2', 'SN', 'FT', 'BD', 'HF'];
const TYPES = ['intro', 'verse', 'prechorus', 'chorus', 'bridge', 'breakdown', 'solo', 'outro'];
const DYNS = ['pp', 'p', 'mp', 'mf', 'f', 'ff'];

export function validateSong(song: any, fileId: string): string[] {
  const errors: string[] = [];
  const need = (ok: unknown, msg: string) => { if (!ok) errors.push(msg); };

  need(song?.schemaVersion === 1, 'schemaVersion must be 1');
  need(song?.id === fileId, `id must match the filename "${fileId}"`);
  need(typeof song?.title === 'string' && song.title, 'title is required');
  need(typeof song?.artist === 'string' && song.artist, 'artist is required');
  need(['draft', 'verified'].includes(song?.status), 'status must be draft or verified');
  need(typeof song?.bpm === 'number' && song.bpm > 0, 'bpm must be a positive number');
  need([8, 12, 16, 32].includes(song?.subdivision), 'subdivision must be 8, 12, 16 or 32');
  need(Array.isArray(song?.tags), 'tags must be a list');
  for (const k of ['groove', 'speed', 'footwork', 'stamina']) {
    need([1, 2, 3, 4, 5].includes(song?.difficulty?.[k]), `difficulty.${k} must be 1-5`);
  }

  for (const [name, p] of Object.entries<any>(song?.patterns ?? {})) {
    const meter = String(p.timeSignature ?? song.timeSignature);
    const m = /^(\d+)\/(2|4|8|16)$/.exec(meter);
    if (!m) { errors.push(`${name}: bad time signature "${meter}"`); continue; }
    const steps = (song.subdivision * Number(m[1])) / Number(m[2]);
    need(Number.isInteger(steps), `${name}: subdivision does not fit ${meter}`);
    for (const [lane, grid] of Object.entries<any>(p.lanes ?? {})) {
      need(LANE_NAMES.includes(lane), `${name}: unknown lane ${lane}`);
      need(typeof grid === 'string' && grid.length === steps, `${name}.${lane}: needs ${steps} steps`);
      need(/^[xXoOgrc-]*$/.test(String(grid)), `${name}.${lane}: unknown symbol`);
    }
    if (p.sticking !== undefined) {
      need(p.sticking.length === steps && /^[RL.]*$/.test(p.sticking), `${name}: sticking needs ${steps} of R, L or .`);
    }
  }

  need(Array.isArray(song?.sections) && song.sections.length, 'at least one section is required');
  const seen = new Set<string>();
  for (const s of song?.sections ?? []) {
    need(s.id && !seen.has(s.id), `duplicate or missing section id "${s.id}"`);
    seen.add(s.id);
    need(TYPES.includes(s.type), `${s.id}: unknown type ${s.type}`);
    need(typeof s.label === 'string' && s.label, `${s.id}: label is required`);
    need(s.dynamic === undefined || DYNS.includes(s.dynamic), `${s.id}: unknown dynamic`);
    need(Array.isArray(s.bars) && s.bars.length, `${s.id}: needs bars`);
    for (const b of s.bars ?? []) {
      need(song.patterns?.[b.pattern], `${s.id}: missing pattern "${b.pattern}"`);
      need(b.repeat === undefined || (Number.isInteger(b.repeat) && b.repeat > 0), `${s.id}: repeat must be 1 or more`);
    }
  }
  return errors;
}

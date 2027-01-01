import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateSong } from '../src/schema/validate.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = readdirSync(join(root, 'songs')).filter((f) => f.endsWith('.json')).sort();
let failed = false;

for (const file of files) {
  let errors;
  try {
    const song = JSON.parse(readFileSync(join(root, 'songs', file), 'utf8'));
    errors = validateSong(song, file.replace(/\.json$/, ''));
  } catch (e) {
    errors = [e.message];
  }
  if (errors.length) {
    failed = true;
    console.error(`\n${file}\n  - ${errors.join('\n  - ')}`);
  }
}
if (failed) process.exit(1);

const imports = files.map((f, i) => `import s${i} from '../../songs/${f}';`).join('\n');
const list = files.map((_, i) => `s${i}`).join(', ');
mkdirSync(join(root, 'src/generated'), { recursive: true });
writeFileSync(
  join(root, 'src/generated/songIndex.ts'),
  `// Auto-generated. Do not edit.\nimport type { Song } from '../schema/song';\n${imports}\n\nexport const songs = [${list}] as unknown as Song[];\n`
);
console.log(`Indexed ${files.length} song(s).`);

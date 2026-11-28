// Dompet Keluarga — the hand-in program (Node 22, standard library only).
//
// What it does: it takes the site in app/ and the screenshots in screenshots/
// from next to this file, copies them into the output directory, and writes
// output/dossier.json there — the summary the judge reads — using the vendored
// make.fun helper in vendor/makefun-frontend.ts. That vendored file must stay
// exactly as the kit shipped it: the scorer checks the dossier byte for byte
// against what its own copy of the helper writes.
//
// Inside the grader the output directory is /output. Anywhere else, set
// MAKEFUN_OUTPUT_DIR to point at a folder instead:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(rootDir, 'screenshots');
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// shots.json records which view each screenshot shows; hand it in too when
// present, so the entry stays self-describing.
const shotsManifest = join(rootDir, 'shots.json');
if (existsSync(shotsManifest)) {
  cpSync(shotsManifest, join(outputDir, 'shots.json'));
}

// Caps mirror the scorer's own limits (reference/gate.json): at most 4
// screenshots and none over 256 KiB, app/ under 993 entries and 16 MiB, and the
// dossier's text budget. main.ts refuses an entry the scorer would refuse.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`Dompet Keluarga handed in: app/ + screenshots/ copied to ${outputDir}, dossier.json written (${dossier.length} bytes).`);

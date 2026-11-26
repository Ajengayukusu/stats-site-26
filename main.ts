// Nusantara in Numbers — hand-in program for make.fun (Node 22, standard
// library only). The site itself is the static app/ folder beside this file;
// this program's one job is to hand it in exactly as the bounty requires:
// copy app/ and screenshots/ into the output directory and write the
// dossier the judge reads, using the kit's vendored library
// (vendor/makefun-frontend.ts, kept unchanged — the scorer rebuilds the
// dossier with its own copy and compares byte for byte, so this file must
// call buildDossier with the same limits the starter documents).
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
const shotsDir = join(repoDir, 'screenshots');
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`handed in: app/ + screenshots/ + dossier.json (${dossier.length} bytes) -> ${outputDir}`);

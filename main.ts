// Paired Lantern Observatory — make.fun entry builder.
// Copies the static game and its screenshots into the output directory,
// then writes dossier.json through the vendored make.fun helper.
// Node 22, standard library only.

import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

async function main(): Promise<void> {
  // Fresh output every run: create the directory, then mirror the two
  // payload folders exactly as they sit beside this file in the repo.
  await mkdir(outputDir, { recursive: true });
  await cp(join(here, 'game'), join(outputDir, 'game'), { recursive: true });
  await cp(join(here, 'screenshots'), join(outputDir, 'screenshots'), {
    recursive: true,
  });

  const dossier = await buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  // buildDossier returns the dossier document as raw bytes.
  await writeFile(join(outputDir, 'dossier.json'), dossier);

  console.log(`Paired Lantern Observatory dossier written to ${outputDir}`);
}

try {
  await main();
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`Dossier error: ${error.message}`);
  } else if (error instanceof Error) {
    console.error(error.message);
  } else {
    console.error(String(error));
  }
  process.exitCode = 1;
}

// Starfall Survey — hand-in program.
//
// Running this file delivers the entry. It works in three moves:
//
//   1. Locate the entry: the game/ and screenshots/ folders sitting next
//      to this file are the payload, wherever the checkout happens to be.
//   2. Mirror both folders into the output directory, which is
//      $MAKEFUN_OUTPUT_DIR when that variable is set and /output when it
//      is not (the grader's container relies on the /output default).
//   3. Have the vendored make.fun library summarise the mirrored entry
//      into dossier.json, written beside the copies. That JSON is what
//      the judge reads, so it is produced from the copies, never from
//      the checkout, to keep the two in lockstep.
//
// Nothing here needs the network or a build step: Node's standard
// library and vendor/makefun-game.ts cover everything.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

// The limits this bounty judges by. They travel with the dossier call
// so an entry that breaks one fails loudly at hand-in time instead of
// quietly at scoring time.
const LIMITS: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1000,
};

const entryDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy one payload folder across. The destination is wiped first:
// cpSync merges into whatever is already there, so without the wipe a
// re-run into a previously used output directory would leave behind
// files the entry no longer ships, and the dossier — built from these
// copies — would describe them. With the wipe the mirror is exact.
// The destination is then recreated, so the mirror also works when
// the source folder is absent (an entry with no screenshots still
// hands in an empty screenshots/ shell, which buildDossier then
// refuses on its own terms).
function mirrorFolder(name: 'game' | 'screenshots'): void {
  const from = join(entryDir, name);
  const to = join(outputDir, name);
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
mirrorFolder('game');
mirrorFolder('screenshots');

try {
  const dossier = buildDossier(outputDir, LIMITS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // A refusal means no dossier was written; say why and fail the run
  // so the caller cannot mistake a refused hand-in for a delivered one.
  console.error(`hand-in refused: ${err.message}`);
  process.exitCode = 1;
}

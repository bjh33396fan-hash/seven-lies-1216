// CONTRABAND — Two suitcases through the X-ray. Seven things
// shouldn't be there. A spot-the-difference game at airport
// security: 12 suitcases (beach holiday, business trip, ski weekend,
// safari, touring musician, fishing trip, camping, wedding guest,
// space camp, travelling chef, photographer, pirate booty), each
// shown twice as a scanner X-ray side by side — the cleared bag and
// the flagged bag — with 18 glowing items packed inside (organic
// orange, metal blue, dense white, as a real scanner paints them).
// The flagged bag hides 7 tampers among the 216 items scanned, 84
// contraband swaps in all, every tamper kind used once per bag
// (vanish, recolour, grow, shrink, move, flip, swap — the swap
// always smuggles in contraband: a snake, a skull, a gold bar).
// Click either bag to flag a tamper; found ones get numbered coral
// rings on both X-rays and a huge counter shows how many remain.
// Four minutes a bag, three hints, stars and progress saved.
// Offline static files, mouse and keyboard, synthesized sound, no
// library.
//
// This entrypoint hands the game in: it copies game/ and screenshots/
// beside this file to /output and writes /output/dossier.json with the
// vendored make.fun library, under the scorer's caps below.
// Outside the grader: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, item for item as the kit starter states them:
// text_max_bytes shapes the dossier text; the rest refuse an entry the
// scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  process.exitCode = 1;
}

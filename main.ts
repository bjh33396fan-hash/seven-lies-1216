// FOSSIL BED — Two cliffs, one dig. Seven fossils moved in the
// night. A spot-the-difference game at a fossil dig: 12 digs
// (badlands, ammonite coast, dinosaur flats, amber forest,
// trilobite sea, egg nest, mammoth steppe, coral reef bed, fern
// gully, meteor crater, pottery mound, bone cave), each shown
// twice side by side — yesterday's cliff, logged, and this
// morning's cliff, disturbed — with 24 specimens buried in six
// wavy strata layers around one great beast's skeleton (cream
// bone, slate-teal mineral, glowing amber against warm earth).
// This morning's cliff hides 7 quiet overnight
// moves among the 288 specimens, 84 moved fossils in all, every
// move kind used once per cliff (vanish, recolour, grow, shrink,
// move, flip, swap — the swap always plants modern junk: a phone,
// a drinks can, a plastic dinosaur). Click either cliff to flag a
// moved fossil; found ones get numbered coral rings on both cliffs
// and a huge counter shows how many remain. Four minutes a cliff,
// three hints, stars and progress saved.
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

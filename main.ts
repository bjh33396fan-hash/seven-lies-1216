// SEVEN LIES — One giant in every picture. Seven lies to catch.
// A spot-the-difference game of giants: 16 poster-sized giants (fox,
// whale, rocket, owl, octopus, sunflower, turtle, balloon, robot,
// frog, elephant, mushroom, penguin, dragon, cactus, peacock), each
// in a dense layered world (lit village, reef or starfield), each
// scene two near-identical pictures side by side. The right picture
// hides 7 lies — two on the giant itself (its accessory, its eyes or
// its belly medallion) and five among 16 big props — 112 lies and 256
// big props in all, every lie kind used once per scene (vanish,
// recolour, grow, shrink, move, flip, swap). Click either picture to
// catch a lie; found lies get numbered coral rings on both pictures
// and a huge counter shows how many remain. Four minutes a giant,
// three hints, stars and progress saved. Offline static files, mouse
// and keyboard, synthesized sound, no library.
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

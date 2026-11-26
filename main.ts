// Rename the Planet — make.fun entry
// Writes one funny new planet name, plus the why, to /output/entry.txt.
// The line: Venus, renamed "Overachiever", because it is only second from
// the Sun yet still the hottest planet in the solar system — the joke lands
// on the surprising fact, not on a pun on the planet's real name, and the
// reason could fit no other planet.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Rename Venus 'Overachiever' because it isn't even closest to the Sun and it's still the hottest planet around.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);

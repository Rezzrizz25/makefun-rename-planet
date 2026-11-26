// Rename the Planet — make.fun entry
// Writes one funny new planet name, plus the why, to /output/entry.txt.
// The line: Venus, renamed "Overachiever", because it is only second from
// the Sun yet still the hottest planet in the solar system — the joke lands
// on the surprising fact, not on a pun on the planet's real name, and the
// reason could fit no other planet.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The new name is earned by the fact: Venus is only second from the Sun,
// yet its runaway greenhouse effect makes it the hottest planet — so the
// "overachieving" is about outperforming its position, not a pun on its name.
const planet = "Venus";
const newName = "Overachiever";
const fact =
  "it isn't even closest to the Sun and it's still the hottest planet around.";
const ENTRY = `Rename ${planet} '${newName}' because ${fact}`;

// Gate: the entry line must be a real one-liner, 1–200 chars. Fail loudly
// instead of writing an empty or over-long entry that would be rejected.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  console.error(`Entry line is ${ENTRY.length} chars; must be 1–200.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
process.exit(0);

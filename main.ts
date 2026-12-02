// Sell Sunscreen to a Vampire — make.fun entry
// Writes one original line to /output/entry.txt.
// Angle: a vampire dad who has missed every one of his daughter's
// daytime games for six centuries — sunscreen finally lets him sit
// in the stands. No coffin, mirror or garlic clichés.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 1–199 characters. Vampire and sunscreen both unmistakable.
const LINE =
  "You're a vampire, Dad — six centuries undead, and the sun has kept you from every one of your daughter's daytime games. SPF 50 today, and you finally sit in the stands.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);

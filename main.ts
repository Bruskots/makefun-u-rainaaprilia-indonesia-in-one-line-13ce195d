// Indonesia in One Line — make.fun bounty
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// Writes a single promotional line about Indonesia to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). The line is one concrete,
// first-hand-feeling moment — dawn on Mount Bromo — not a generic slogan.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At dawn on Mount Bromo, a sea of clouds burns gold beneath your feet while the volcano breathes smoke into the cold air — then you ride down for hot coffee and fried bananas with farmers who wave like old friends.";

function main(): void {
  const text = LINE.trim();
  if (text.length === 0 || text.length > 280) {
    throw new Error(`entry line must be 1-280 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
}

main();

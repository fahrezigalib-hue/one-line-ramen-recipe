// One-Line Recipe for the Perfect Bowl of Ramen — writes the entry line to entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Simmer chicken stock with ginger, garlic, soy, and sesame oil; boil ramen 2 minutes, add soft egg, scallions, chili crisp, and finish with a spoon of hot noodle water whipped into miso.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

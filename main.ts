import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mom vs. autocorrect: the soup/soul swap does the whole joke —
// she notices the glitch, then calmly gives fridge instructions for a soul.
const entry =
  "HONEY WHY DOES IT KEEP CHANGING 'SOUP' TO 'SOUL'?? Anyway your soul is in the fridge, heat it gently. Love, Mom";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

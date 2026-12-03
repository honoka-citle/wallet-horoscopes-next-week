// Wallet Horoscopes for Next Week (make.fun): one line, a wallet horoscope
// for your wallet next week, at most 140 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "This week: chart-checking at 3 a.m. disguised as research, one brave purchase at the top, zero lessons learned. As foretold.";

// Write the line verbatim so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);

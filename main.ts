import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mayo outside two 2cm sourdough slices edge-to-edge; American against bread, 50g grated sharp cheddar, 40g Gruyère; dry cast iron, lowest heat, lid first 2min, 4min/side, rest 1min, cut diagonal.";

const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.includes("\n")) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);

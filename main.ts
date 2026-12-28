// Sorry I'm late: the one-line excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry — I typed the whole reply in my head, felt great about it, and somehow never got my thumbs involved.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), excuse, "utf8");
}
console.log(excuse);
console.log(`(${excuse.length} characters)`);

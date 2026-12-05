import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, ≤280 chars, promoting Indonesia: a dawn in Ubud that makes
// a stranger want to book a flight.
const LINE =
  "Dawn in Ubud: mist lifts off green rice terraces, clove smoke curls from a roadside warung, a gamelan rings through the palms — and you'll be looking up flights back before you've even left.";

function main(): void {
  if (LINE !== LINE.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  const line = LINE.trim();
  if (line.length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.length > 280) {
    throw new Error(`entry line is ${line.length} chars, over the 280 limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  // Create the output dir; never delete it (the grader may mount it).
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();

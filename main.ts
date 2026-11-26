import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winning line — calibrated against the 90 top-10 winners:
// a deadpan clinical log with concrete numbers (47/48 tabs) and a turn
// at the end: the 48th tab exists to search for the cause of the symptom.
const line =
  "Diagnosis: chronic tab-hoarding. Patient keeps 47 tabs open to 'read later' and opened a 48th to search why he cannot focus.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate: the entry must be 1–200 characters, not whitespace only.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry length ${line.length} is outside the 1-200 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

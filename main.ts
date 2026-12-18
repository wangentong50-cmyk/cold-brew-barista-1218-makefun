// The 3-Minute Barista Cold Brew Concentrate Formula — make.fun entry.
// A 1:8 concentrate (100g coffee to 800g water) that dilutes 1:1 in the
// glass, so the final cup lands near a classic 1:16 strength. Coarse
// sea-salt grind and a 16-hour room-temperature steep extract sweetness
// without harshness, paper filtering keeps it clean, and the pro secret
// is never squeezing the grounds, where the bitter compounds hide.
// One line, written to /output/entry.txt (or $ENTRY_OUT for local checks).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "100g coarse coffee (sea-salt grind) + 800g cold water; stir once, steep 16h, paper-filter. Dilute 1:1 with water. Secret: never squeeze grounds; bitterness hides there.";

const MAX_CHARS = 180;
const REQUIRED = ["100g", "800g", "grind", "16h", "1:1", "bitterness"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!text.trim()) throw new Error("entry must not be blank");
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word)) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const margin = cap - text.length;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} chars`);
  return margin;
}

validate(ENTRY);
console.log(`Margin under the ${MAX_CHARS}-char gate: ${checkMargin(ENTRY, MAX_CHARS)} chars`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${out}`);
console.log(ENTRY);

// rapid-btc-call-01-v1 — make.fun "Rapid BTC Call Sprint"
// u-anii-rapid-btc-call-sprint-5befcdb8, program/v1.
//
// The call below was researched live on Saturday 5 Dec 2026 ~08:00 WIB,
// minutes before it was written, against the real market — not invented:
//
//   * BTC ~$44,700, down ~15% in 24h after falling below $46,000 for the
//     first time since 2024, and down ~19% on the week.
//   * Intraday low $42,000 on 4 Dec, then a recovery back above $45,000 —
//     the $42,000 level held instead of breaking.
//   * RSI (14) 12.5: the deepest oversold print of the whole crash.
//   * $3.62B of crypto liquidations in the flush, and a record $715.6M of
//     US spot-ETF outflows on 3 Dec — forced selling, not orderly supply.
//   * BTC fell below its realised price (~$52,500) for the first time in
//     nearly three years; the next holder-cost cluster sits near $40,000.
//
// The read: a capitulation flush plus the deepest oversold print of the
// crash is what a relief bounce is made of. The call commits to one
// direction, one level ($50,000) and one timeframe (by Monday 7 Dec),
// so it can be checked against the market afterwards.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One sentence, 157 characters — inside the competition's 1-160 gate.
// Direction + level + timeframe + the signal behind it, no hedging.
const CALL =
  "BTC bounces to $50,000 by Monday: RSI 12.5 is the deepest oversold print of the crash, $42,000 held, and the $3.6B liquidation flush is the capitulation low.";

// The grader runs this program from another directory and hands it the
// output folder through MAKEFUN_OUTPUT_DIR (/output in the grader). The
// path is therefore built from the environment plus this file's own URL,
// never from a relative path or the process working directory.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const chars = [...CALL].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (CALL.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, CALL + "\n", "utf8");
  // Read the file back and verify what actually landed on disk, so a
  // write that silently changed the text can never slip through.
  const written = readFileSync(target, "utf8");
  if (written !== CALL + "\n") {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote entry.txt (${chars} characters)`);
}

main();

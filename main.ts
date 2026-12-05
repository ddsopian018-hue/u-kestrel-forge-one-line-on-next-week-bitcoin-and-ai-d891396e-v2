// One line on next week: Bitcoin and AI agents.
// Role-reversal hinge: Bitcoin hires your AI agent.
// The joke flips the usual direction — the human is no longer the
// employer of the bot; Bitcoin is, and the bot's first act as an
// employee is to ask its human for a raise, in a payslip.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin hires your AI agent, pays it in satoshis, and it sends you a payslip — your rent, earned by a bot that finally stopped asking for your password and started asking for a raise.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const line = LINE.trim();
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line must be 1-280 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();

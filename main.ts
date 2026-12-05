// What Your Rice Cooker Has Been Waiting to Say — make.fun entry.
// A small deterministic program: writes one line in the rice cooker's own
// voice — the machine that watched the kitchen for years, finally speaking —
// to /output/entry.txt. No network, no randomness, no dependencies.
// Final text (134 chars, Hermes pick A, 6 Dec 2026, "still" trimmed for the
// 140-char gate): ten years of perfect rice, lid lifted mid-steam.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I've kept your rice perfect for ten years and you lift my lid mid-steam like I don't know what steam is — I'm staying on warm forever.";

// Validation guard: one line in the cooker's voice, 1–140 chars — the gate
// rejects anything outside that range.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `ENTRY must be 1–140 chars, got ${ENTRY.length} chars.`,
  );
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

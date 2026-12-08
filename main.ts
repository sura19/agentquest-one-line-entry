import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one idea: a reminder timed to each holder's own check-in
// hour, naming the milestone badge the next check-in mints, so the nudge
// sells the reward instead of nagging about the chore.
function buildEntry(): string {
  const parts = [
    "Send each holder one reminder at the hour they usually check in,",
    "naming the milestone badge tomorrow's check-in will mint,",
    "so the nudge sells the reward instead of nagging about the chore.",
  ];
  return parts.join(" ");
}

const ENTRY = buildEntry();

// Gate (competition.yaml): /output/entry.txt must be 1-240 UTF-8 chars,
// not only whitespace. Fail loudly here instead of shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

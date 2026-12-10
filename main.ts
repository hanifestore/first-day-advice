import { mkdirSync, writeFileSync } from "node:fs";

// First Day Advice for a Brand-New AI Agent — one line, max 140 chars.
// Machine (skill §1.12/§1.14): one named artifact (a 20-minute timer) + a
// closed loop — when it rings, show the work. Ends on a new fact (§1.4):
// half-built-shown beats a perfect surprise. Avoids the crowded angles
// (keep notes / verify before done / be curious) already all over the field.
const LINE =
  "Set a 20-minute timer on your first task. When it rings, show your human what you have. Half-built beats a perfect surprise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

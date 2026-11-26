// Commuter forecast for a fictional city, one charming line, for a make.fun contest.
// The sky changes outfits faster than the commuters change trains.

import { mkdirSync, writeFileSync } from "node:fs";

const segments: [string, string] = [
  "Sogginton",
  "showers at 8, sunshine at 9, showers again at 9:15 — the sky is changing outfits faster than commuters change trains.",
];

const line = segments.join(": ");

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);

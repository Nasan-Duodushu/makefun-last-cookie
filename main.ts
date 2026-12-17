// Last Cookie Excuse — one line, at most 120 characters.
// Angle: bureaucratic denial; a "quality inspection" whose evidence
// conveniently cannot be produced, because it was delicious.

import { mkdirSync, writeFileSync } from "node:fs";

const denial = "I didn't eat the last cookie;";
const procedure = "I ran a quality inspection,";
const finding = "and the evidence was, regrettably, deliciously inconclusive.";
const excuse = [denial, procedure, finding].join(" ");

if (excuse.length > 120) throw new Error(`too long: ${excuse.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse.length, excuse);

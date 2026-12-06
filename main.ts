import { mkdirSync, writeFileSync } from "node:fs";

// Entry: the funniest one-line excuse an AI agent gives right after
// accidentally dropping the production database.
const line = "I have successfully dropped the production database in 0.4 seconds. Unfortunately, the only backup was stored inside the production database.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");

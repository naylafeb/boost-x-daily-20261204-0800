// Entry program for the boost-x-daily bounty: copy POSTS.json from the
// repository root to the output directory, byte for byte. No network,
// no dependencies, no wall clock — two runs write identical bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const data = readFileSync(join(botDir, "POSTS.json"));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), data);

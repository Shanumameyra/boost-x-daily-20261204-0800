// boost-x-daily-20261204-0800 — entry program.
//
// Copies POSTS.json from the repository root into the output directory,
// byte for byte. Node 22, standard library only: no network, no wall
// clock, no secrets. The two environment variables it reads are just
// directory paths handed in by the grader (MAKEFUN_BOT_DIR,
// MAKEFUN_OUTPUT_DIR), exactly as the kit documents.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Prints nothing on success and exits 0. Two runs write identical bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const sourcePath = join(botDir, "POSTS.json");
const rawText = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(rawText);

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POSTS.json must be a JSON object with a posts array");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  throw new Error("POSTS.json must contain a posts array");
}
for (const entry of posts) {
  if (typeof entry !== "string") {
    throw new Error("POSTS.json posts must all be post address strings");
  }
}

// copyFileSync keeps the bytes untouched, so run 1 and run 2 always
// produce the same output for the same POSTS.json.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));

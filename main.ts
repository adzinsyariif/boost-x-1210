// Boost-X 1210 entry program (Node 22, standard library only, no network).
//
// The entry is the four quote posts listed in POSTS.json. This program reads
// that list, checks every address is a real X post URL, rejects duplicates,
// and hands a clean copy to the house in the output directory. The house
// then reads each post's reposts, quotes and likes from X itself and writes
// the counts; nothing this program writes is scored.
//
// Where the files live:
//   - POSTS.json is read from the directory this script sits in, unless
//     MAKEFUN_BOT_DIR points somewhere else (the grader mounts the repo at
//     /bot, so the script's own directory is /bot there).
//   - The copy is written to /output, unless MAKEFUN_OUTPUT_DIR says otherwise.
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? scriptDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
let parsed;
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));
} catch (err) {
  console.error(`Could not read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must be an object with a "posts" array.');
  process.exit(1);
}

const seen = new Set<string>();
const posts: string[] = [];
for (const entry of parsed.posts) {
  const match =
    typeof entry === 'string' &&
    entry.match(/^https:\/\/x\.com\/([^/]+)\/status\/(\d+)$/);
  if (!match) {
    console.error(`Not an X post address: ${String(entry)}`);
    process.exit(1);
  }
  if (seen.has(entry)) {
    console.error(`Duplicate post address: ${entry}`);
    process.exit(1);
  }
  seen.add(entry);
  posts.push(entry);
}

if (posts.length === 0) {
  console.error('POSTS.json lists no posts.');
  process.exit(1);
}

// Every post must come from one X account: the bounty refuses an entry
// whose posts are spread over several accounts.
const accounts = new Set(posts.map((p) => p.split('/')[3]));
if (accounts.size !== 1) {
  console.error(`Posts come from ${accounts.size} accounts, expected 1: ${[...accounts].join(', ')}`);
  process.exit(1);
}
console.log(`All ${posts.length} posts are from @${[...accounts][0]}.`);
if (posts.length > 4) {
  console.error(`POSTS.json lists ${posts.length} posts; this bounty takes at most 4.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify({ posts }, null, 2) + '\n', 'utf8');
console.log(`Wrote ${posts.length} post addresses to ${join(outputDir, 'POSTS.json')}.`);

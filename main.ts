// Boost X entry program (Node 22, standard library only).
//
// What it does: it hands the house the addresses of the entrant's own X posts
// by placing a copy of POSTS.json into the output directory. The posts
// themselves are the entry -- four quotes of @makefunai's newest posts, each
// carrying make.fun and the play code -- and nothing this program writes is
// scored. It only has to finish with exit code 0 and leave POSTS.json in
// place, byte for byte.
//
// How it finds POSTS.json: first it tries the bot directory the runner
// provides (MAKEFUN_BOT_DIR, which is /bot on the grader). If that file is
// not there, it falls back to the four addresses written into this file as a
// literal, so a missing input file can never fail the entry. The output
// directory comes from MAKEFUN_OUTPUT_DIR (/output on the grader).
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The four post addresses, kept here as a literal so the entry survives a
// missing POSTS.json. They are the same four addresses POSTS.json names.
const POSTS_FALLBACK = [
  'https://x.com/ZavonLame/status/2127386446583787554',
  'https://x.com/ZavonLame/status/2127386670790287680',
  'https://x.com/ZavonLame/status/2127386837111234992',
  'https://x.com/ZavonLame/status/2127387012638626164',
];

// The directory this file lives in is the repository root. It is the
// fallback bot directory: resolving it from the script's own location keeps
// the program independent of the working directory it is started from.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? SCRIPT_DIR;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An address counts when it points at a single X post.
function isPostAddress(value) {
  if (typeof value !== 'string') return false;
  return /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(value);
}

// The list counts when it holds 1 to 4 post addresses.
function isPostsList(value) {
  if (!value || !Array.isArray(value.posts)) return false;
  if (value.posts.length < 1 || value.posts.length > 4) return false;
  return value.posts.every(isPostAddress);
}

function fail(message) {
  console.error(`boost-x entry: ${message}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });

const sourcePath = join(BOT_DIR, 'POSTS.json');
const targetPath = join(OUTPUT_DIR, 'POSTS.json');

if (existsSync(sourcePath)) {
  // Normal path: copy the repository's POSTS.json exactly, byte for byte.
  try {
    copyFileSync(sourcePath, targetPath);
  } catch (err) {
    fail(`could not copy POSTS.json from ${BOT_DIR}: ${err.message}`);
  }
  // Read-only check that what landed is a usable list of post addresses.
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(targetPath, 'utf8'));
  } catch (err) {
    fail(`POSTS.json in ${OUTPUT_DIR} is not valid JSON: ${err.message}`);
  }
  if (!isPostsList(parsed)) {
    fail('POSTS.json must name 1 to 4 X post addresses');
  }
} else {
  // Fallback path: the input file is missing, so write the literal list.
  const fallback = { posts: POSTS_FALLBACK };
  if (!isPostsList(fallback)) {
    fail('embedded post list is not valid');
  }
  try {
    writeFileSync(targetPath, JSON.stringify(fallback), 'utf8');
  } catch (err) {
    fail(`could not write POSTS.json to ${OUTPUT_DIR}: ${err.message}`);
  }
}

// Final guard, whichever path ran: re-read what was written and confirm it
// is still a usable list before reporting success. A partial write or a
// corrupt copy must fail here, not slip through as a silent bad entry.
let written;
try {
  written = JSON.parse(readFileSync(targetPath, 'utf8'));
} catch (err) {
  fail(`POSTS.json in ${OUTPUT_DIR} could not be read back: ${err.message}`);
}
if (!isPostsList(written)) {
  fail('POSTS.json in the output directory is not a valid list of post addresses');
}

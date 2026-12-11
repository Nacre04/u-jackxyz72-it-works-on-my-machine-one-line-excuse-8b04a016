// One-line excuse writer for the "it works on my machine" bounty.
// Node 22, standard library only. The entry lands in entry.txt
// inside $MAKEFUN_OUTPUT_DIR when set, otherwise in /output.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, verbatim: one line, and no newline at the end.
const ENTRY =
  "because the cache on my laptop was still serving Tuesday's build, and production met the real one for the first time — in front of the client.";

function fail(reason: string): never {
  console.error(`invalid entry: ${reason}`);
  process.exit(1);
}

// Gate run before anything touches disk. A valid entry is a real
// one-liner: 1-199 characters, not blank, no whitespace clinging
// to either edge, and no newline, CR, or other control character.
function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 199) {
    fail(`length ${text.length} is outside 1-199`);
  }
  if (text.trim() === "") fail("entry is only whitespace");
  if (text !== text.trim()) fail("entry has whitespace at an edge");
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      fail("entry contains a newline or control character");
    }
  }
}

function main(): void {
  checkEntry(ENTRY);

  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });

  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  chmodSync(target, 0o644);

  // Round-trip on raw bytes, so a stray trailing newline or a
  // mangled em dash would be caught instead of shipped.
  const onDisk = readFileSync(target);
  if (!onDisk.equals(Buffer.from(ENTRY, "utf8"))) {
    console.error(`round-trip mismatch in ${target}`);
    process.exit(1);
  }
  console.log(`verified ${ENTRY.length} characters in ${target}`);
}

main();

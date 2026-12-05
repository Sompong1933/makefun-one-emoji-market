// One Emoji for the Market Today — make.fun entry.
// Writes exactly one emoji, the dodo, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No dependencies, Node 22 standard library only.
//
// The pick: 🦤 (U+1F9A4, DODO). The joke is deadpan — the market went
// extinct today. An extinct bird for a market that flatlined: specific,
// weird, and almost nobody else will submit a dodo, so it cannot collide
// with the hundreds of obvious chart/rocket/money emoji other entries use.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1F9A4}"; // DODO — the market went extinct today.

function isSingleEmoji(text: string): boolean {
  // Exactly one grapheme cluster, and that grapheme is a single emoji:
  // one code point, no ZWJ sequences, no variation selectors, no words.
  if ([...text].length !== 1) return false;
  const clusters = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)];
  if (clusters.length !== 1) return false;
  const glyph = clusters[0].segment;
  return /^\p{Extended_Pictographic}$/u.test(glyph);
}

const entry = EMOJI;
if (!isSingleEmoji(entry)) {
  throw new Error("entry is not exactly one emoji");
}
if (Buffer.byteLength(entry, "utf8") > 280 || entry.trim().length === 0) {
  throw new Error("entry fails the 1-280 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

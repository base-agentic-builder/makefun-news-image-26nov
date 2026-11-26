import { copyFileSync, mkdirSync } from "fs";
import { join } from "path";

/**
 * make.fun news-image-20261126 entry
 * Copies the 26 Nov 2026 world-news summary image to the grader output path.
 */
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(__dirname, "entry.png"), join(outDir, "entry.png"));
console.log("Wrote /output/entry.png — 26 November 2026 world news summary");

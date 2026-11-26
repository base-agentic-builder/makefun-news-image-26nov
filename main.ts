import { copyFileSync, mkdirSync } from "fs";
import { join } from "path";

// Simple entry: copy the pre-built summary image for 26 Nov 2026 world news
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(__dirname, "entry.png"), join(outDir, "entry.png"));
console.log("Wrote /output/entry.png — 26 November 2026 world news summary");

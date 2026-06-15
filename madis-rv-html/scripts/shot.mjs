/**
 * Screenshot helper for visual verification against Figma.
 *
 *   node scripts/shot.mjs <out.png> [clipTop] [clipHeight] [width]
 *
 * Assumes `npm run serve` is running on :3000. Loads home.html at the given
 * viewport width (default 1920), waits for includes + carousels, and writes
 * either a full-page screenshot or a vertical slice (clipTop..clipTop+height).
 */
import { chromium } from "playwright";

const [, , out = "shot.png", clipTop, clipHeight, width = "1920"] = process.argv;
const W = parseInt(width, 10);

// Tall viewport so below-the-fold clip regions are actually rendered.
const vh = clipTop !== undefined && clipHeight !== undefined
  ? parseInt(clipTop, 10) + parseInt(clipHeight, 10) + 100
  : 1080;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: vh }, deviceScaleFactor: 1 });
await page.goto(`http://localhost:3000/${process.env.PAGE || "home.html"}`, { waitUntil: "networkidle" });
await page.waitForTimeout(800); // allow includes + owl to settle

if (clipTop !== undefined && clipHeight !== undefined) {
  await page.screenshot({
    path: out,
    clip: { x: 0, y: parseInt(clipTop, 10), width: W, height: parseInt(clipHeight, 10) },
  });
} else {
  await page.screenshot({ path: out, fullPage: true });
}

await browser.close();
console.log(`wrote ${out}`);

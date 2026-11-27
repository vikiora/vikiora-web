/**
 * Generates web-optimised derivatives of the official VIKIORA logo files.
 *
 * The artwork itself is never altered: files are only resized, re-encoded,
 * or placed on a canvas matching the logo's own background colour (for the
 * Open Graph image). Source files live in /brand-assets/source and keep
 * their original filenames.
 *
 * Usage: npm run brand:assets
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const src = (f) => path.join(root, "brand-assets", "source", f);
const out = (...p) => path.join(root, ...p);

const SOURCES = {
  horizontal: src("Vikiora brand.png"), // Primary horizontal logo (symbol + wordmark + tagline)
  stacked: src("favicon new.png"), // Stacked logo (symbol above wordmark)
  symbol: src("favicon.jpg"), // V symbol only
};

await mkdir(out("public", "brand"), { recursive: true });
await mkdir(out("public", "icons"), { recursive: true });
await mkdir(out("src", "app"), { recursive: true });

/** Mean colour of a corner patch — used to extend canvases seamlessly. */
async function cornerColour(file) {
  const { channels } = await sharp(file).extract({ left: 0, top: 0, width: 40, height: 40 }).stats();
  const [r, g, b] = channels.map((c) => Math.round(c.mean));
  return { r, g, b };
}

// 1. Primary horizontal logo — header usage.
await sharp(SOURCES.horizontal).resize({ width: 1200 }).png({ compressionLevel: 9 }).toFile(out("public", "brand", "vikiora-brand.png"));

// 2. Stacked logo — footer / about usage.
await sharp(SOURCES.stacked).resize({ width: 1024 }).png({ compressionLevel: 9 }).toFile(out("public", "brand", "vikiora-logo-stacked.png"));

// 3. Symbol — hero core, compact branding, structured data logo.
await sharp(SOURCES.symbol).resize({ width: 1024 }).png({ compressionLevel: 9 }).toFile(out("public", "brand", "vikiora-symbol.png"));
await sharp(SOURCES.symbol).resize({ width: 512 }).png().toFile(out("public", "brand", "vikiora-symbol-512.png"));

// 4. App icons (file-convention icons in src/app and manifest icons).
await sharp(SOURCES.symbol).resize(512, 512).png().toFile(out("src", "app", "icon.png"));
await sharp(SOURCES.symbol).resize(180, 180).png().toFile(out("src", "app", "apple-icon.png"));
await sharp(SOURCES.symbol).resize(192, 192).png().toFile(out("public", "icons", "icon-192.png"));
await sharp(SOURCES.symbol).resize(512, 512).png().toFile(out("public", "icons", "icon-512.png"));

// 5. favicon.ico — PNG-compressed ICO containing 16, 32 and 48 px images.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(SOURCES.symbol).resize(s, s).ensureAlpha().png().toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return e;
});
await writeFile(out("src", "app", "favicon.ico"), Buffer.concat([header, ...entries, ...pngs]));

// 6. Open Graph image (1200×630): the unmodified horizontal logo centred on
//    a canvas filled with the logo's own background colour.
const bg = await cornerColour(SOURCES.horizontal);
const logo = await sharp(SOURCES.horizontal).resize({ width: 1200, height: 630, fit: "inside" }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: bg } })
  .composite([{ input: logo, gravity: "center" }])
  .png()
  .toFile(out("public", "brand", "og-image.png"));

console.log("Brand assets generated. Logo background colour:", bg);

// Generates brand assets in public/brand from the source logo JPEGs in the project root.
import sharp from "sharp";
import fs from "node:fs";

const SRC_MARK = "2stack-technologies-3.jpeg"; // square logo, light bg
const SRC_BANNER = "2stack-technologies_1.jpeg"; // wide banner
const OUT = "public/brand";
fs.mkdirSync(OUT, { recursive: true });

/** Turn the light, low-saturation backdrop into transparency with a soft edge. */
async function knockOut(input) {
  const { data, info } = await input.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const min = Math.min(r, g, b), max = Math.max(r, g, b);
    const sat = max - min;
    // backdrop: very light (min>=228) and nearly grey/lavender (sat<=28)
    const light = (min - 214) / (236 - 214); // 0..1
    const grey = 1 - Math.max(0, sat - 14) / 22; // 1 when sat<=14, 0 when sat>=36
    const bg = Math.max(0, Math.min(1, light)) * Math.max(0, Math.min(1, grey));
    data[i + 3] = Math.round(255 * (1 - bg));
  }
  return sharp(data, { raw: info }).png();
}

const meta = await sharp(SRC_MARK).metadata();
console.log("source", meta.width, meta.height);
const s = meta.width / 1600;
const box = (l, t, w, h) => ({ left: Math.round(l * s), top: Math.round(t * s), width: Math.round(w * s), height: Math.round(h * s) });

// Mark only (2S + stacked slabs + cubes)
const markBox = box(330, 220, 960, 880);

const mark = await knockOut(sharp(SRC_MARK).extract(markBox));
const markBuf = await mark.toBuffer();
await sharp(markBuf).resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${OUT}/logo-mark.png`);
await sharp(markBuf).resize(720, 720, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 80, alphaQuality: 90 }).toFile(`${OUT}/logo-mark.webp`);
await sharp(markBuf).resize(160, 160, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ palette: true, quality: 85, effort: 10 }).toFile(`${OUT}/logo-mark-160.png`);


// Hero artwork: transparent mark at large size already covered; banner for OG
await sharp(SRC_BANNER).resize(1200, 630, { fit: "cover", position: "centre" }).jpeg({ quality: 86 }).toFile(`${OUT}/og-image.jpg`);
await sharp(SRC_BANNER).resize({ width: 1600 }).webp({ quality: 82 }).toFile(`${OUT}/banner.webp`);

// Favicons / app icons: mark on white rounded tile for legibility
async function tile(size, file) {
  const pad = Math.round(size * 0.08);
  const inner = await sharp(markBuf).resize(size - pad * 2, size - pad * 2, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const r = Math.round(size * 0.22);
  const bg = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#ffffff"/></svg>`);
  const flat = await sharp(bg).composite([{ input: inner, left: pad, top: pad }]).png().toBuffer();
  // palette PNG keeps favicons tiny
  await sharp(flat).png({ palette: true, quality: 82, effort: 10, compressionLevel: 9 }).toFile(file);
}
await tile(192, "src/app/icon.png");
await tile(180, "src/app/apple-icon.png");
await tile(48, `${OUT}/favicon-48.png`);
console.log("done");

// Jednorazová optimalizácia fotiek: scripts/raw/*.jpg → public/images/<názov>-<šírka>.webp
// + manifest src/config/images.json + public/og-image.jpg
// Spustenie: npm run images
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rawDir = path.join(root, "scripts", "raw");
const outDir = path.join(root, "public", "images");
const WIDTHS = [640, 1080, 1600, 2400];

// Orezanie fotiek na výšku do pomeru 3:2 (pos = relatívna pozícia výrezu zhora 0–1)
const CROP = {
  elektroinstalacie: { ratio: 3 / 2, pos: 0.55 },
  revizie: { ratio: 3 / 2, pos: 0.55 },
  "realizacia-4": { ratio: 3 / 2, pos: 0.45 },
};

// Zrkadlové otočenie (iskry sprava, vľavo tma pre text)
const FLOP = new Set(["havaria"]);

fs.mkdirSync(outDir, { recursive: true });
const manifest = {};

for (const file of fs.readdirSync(rawDir).filter((f) => f.endsWith(".jpg"))) {
  const name = path.basename(file, ".jpg");
  let img = sharp(path.join(rawDir, file)).rotate();
  if (FLOP.has(name)) img = img.flop();
  const meta = await img.metadata();
  const w = meta.width;
  let h = meta.height;

  const crop = CROP[name];
  if (crop) {
    const ch = Math.round(w / crop.ratio);
    const top = Math.round((h - ch) * crop.pos);
    img = img.extract({ left: 0, top, width: w, height: ch });
    h = ch;
  }
  const buf = await img.toBuffer();

  const widths = WIDTHS.filter((x) => x < Math.min(w, 2400));
  widths.push(Math.min(w, 2400));
  for (const width of widths) {
    await sharp(buf)
      .resize({ width })
      .webp({ quality: 78, effort: 5 })
      .toFile(path.join(outDir, `${name}-${width}.webp`));
  }
  const maxW = widths[widths.length - 1];
  manifest[name] = { w: maxW, h: Math.round((h * maxW) / w), widths };
  console.log(name, `${w}x${h}`, widths.join("/"));
}

fs.writeFileSync(path.join(root, "src", "config", "images.json"), JSON.stringify(manifest, null, 2) + "\n");

// OG obrázok 1200×630 z hero-dom
const spark = "M7.4 0 1 9.1h4.2L3.9 16 11 6.3H6.7L7.4 0Z";
const overlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0E0E0E" stop-opacity="0.92"/>
      <stop offset="0.6" stop-color="#0E0E0E" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#0E0E0E" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g transform="translate(80 200)">
    <path d="${spark}" fill="#C9A46A" transform="translate(1 0) scale(3)"/>
    <rect x="6" y="70" width="13" height="46" fill="#F3F1EC"/>
    <text x="28" y="116" font-family="Montserrat, Arial, sans-serif" font-weight="600" font-size="96" fill="#F3F1EC" letter-spacing="-2">skrivo</text>
    <text x="4" y="162" font-family="Arial, sans-serif" font-size="18" fill="#C9A46A" letter-spacing="7">ELEKTRO SERVIS</text>
    <text x="0" y="262" font-family="Georgia, serif" font-size="46" fill="#F3F1EC">Elektrikár Bratislava · NONSTOP</text>
  </g>
</svg>`);
await sharp(path.join(rawDir, "hero-dom.jpg"))
  .resize(1200, 630, { fit: "cover", position: "right" })
  .composite([{ input: overlay }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path.join(root, "public", "og-image.jpg"));
console.log("og-image.jpg hotové");

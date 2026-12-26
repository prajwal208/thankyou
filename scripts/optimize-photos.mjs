// Turns the originals in /photos into responsive WebP files in /public/photos,
// plus a manifest with dimensions and blur previews. Runs before dev and build.
// File names carry a content hash, so a replaced photo is never served stale.
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { PHOTO_WIDTHS } from "./photo-widths.mjs";

const SOURCE = "photos";
const OUTPUT = path.join("public", "photos");
const MANIFEST = path.join("src", "lib", "photo-manifest.json");

await mkdir(OUTPUT, { recursive: true });
const existing = new Set(await readdir(OUTPUT));
const wanted = new Set(["share.jpg"]);
const manifest = {};

const files = (await readdir(SOURCE)).sort();
for (const file of files) {
  const { name, ext } = path.parse(file);
  if (/^\.hei[cf]$/i.test(ext)) {
    throw new Error(`${file}: HEIC is not supported. Export it as JPG and try again.`);
  }
  if (!/^\.(jpe?g|png|webp|avif)$/i.test(ext)) continue;
  if (manifest[name]) {
    throw new Error(`Two photos are named "${name}". Keep one of them in /photos.`);
  }

  const input = await readFile(path.join(SOURCE, file));
  const hash = createHash("sha256").update(input).digest("hex").slice(0, 8);
  const upright = await sharp(input).rotate().toBuffer({ resolveWithObject: true });
  const { width, height } = upright.info;

  await Promise.all(
    PHOTO_WIDTHS.map(async (w) => {
      const out = `${name}.${hash}-${w}.webp`;
      wanted.add(out);
      if (existing.has(out)) return;
      await sharp(upright.data)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 76 })
        .toFile(path.join(OUTPUT, out));
    }),
  );

  const blur = await sharp(upright.data).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    src: `${name}.${hash}`,
    width,
    height,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };

  if (name === "hero") {
    // Preview image for WhatsApp, iMessage and social links.
    await sharp(upright.data)
      .resize(1200, 630, { fit: "cover", position: "attention" })
      .jpeg({ quality: 82 })
      .toFile(path.join(OUTPUT, "share.jpg"));
  }
}

for (const required of ["hero", "message", "closing"]) {
  if (!manifest[required]) throw new Error(`Missing photo: add photos/${required}.jpg`);
}

await Promise.all([...existing].filter((f) => !wanted.has(f)).map((f) => rm(path.join(OUTPUT, f))));
await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Prepared ${Object.keys(manifest).length} photos.`);

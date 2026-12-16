// Optimised images: AVIF + WebP + JPG, 1x and 2x, into assets/img/.
// Sources live in src/images/ (Iva's photos re-encoded without metadata, case 1 screenshot from capture-case.mjs).
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const src = (f) => path.join(root, 'src/images', f);
const out = path.join(root, 'assets/img');

async function variants(input, name, sizes, { crop } = {}) {
  for (const [w, h] of sizes) {
    const base = () => {
      const img = sharp(input);
      return (crop ? img.extract(crop) : img).resize(w, h, { fit: 'cover', position: 'top' });
    };
    const files = [
      [`${name}-${w}.avif`, base().avif({ quality: 55, effort: 6 })],
      [`${name}-${w}.webp`, base().webp({ quality: 78 })],
      [`${name}-${w}.jpg`, base().jpeg({ quality: 80, mozjpeg: true })],
    ];
    for (const [file, pipeline] of files) {
      await pipeline.toFile(path.join(out, file));
      const { size } = await stat(path.join(out, file));
      console.log(`img: ${file} ${w}x${h} ${(size / 1024).toFixed(1)} KB`);
    }
  }
}

await mkdir(out, { recursive: true });
// Über mich: Hallstatt photo 900x1200 -> 4:5 crop (a little sky trimmed), shown at 340 px.
// Über mich: Hallstatt photo 900x1200 -> 4:5 crop (a little sky trimmed), shown at 340 px. Back by Iva's
// choice (29.10.2026, after Stage 6b); the #252 photo of Stage 6b is kept in src/_alt/stage6b/img/.
await variants(src('about-hallstatt.jpg'), 'about', [[340, 425], [680, 850]], { crop: { left: 0, top: 75, width: 900, height: 1125 } });
// Phones (Iva 16.12.2026): full content width, a closer 4:5 crop of the same photo: Iva large, church and lake stay in.
await variants(src('about-hallstatt.jpg'), 'about-m', [[400, 500], [640, 800]], { crop: { left: 50, top: 392, width: 640, height: 800 } });
// v9 (Iva 16.12.2026): the big photo of the first screen. 4:5 beside the text, 5:4 above it on phones; the face is large in
// both, the church of Hallstatt stays in. The source is 1440x1920, re-encoded without metadata.
await variants(src('hero-hallstatt.jpg'), 'hero-iva', [[560, 700], [1080, 1350]], { crop: { left: 260, top: 400, width: 1080, height: 1350 } });
await variants(src('hero-hallstatt.jpg'), 'hero-iva-m', [[400, 320], [800, 640]], { crop: { left: 270, top: 440, width: 1060, height: 848 } });
// Stage 6g, section 1a (Iva, 5.11.2026): the portrait at the lake in Hallstatt (573x768) is the only new
// photo: the contact block beside «Ich lese Ihre Anfrage selbst» (340 and 573 wide, never above the
// source) and the round badge below. The other AI portraits stay in input/ (sources in src/_alt/stage6g/).
await variants(src('iva-hallstatt-see.jpg'), 'contact-iva', [[340, 456], [573, 768]]);
// Hero chip and FAQ chat avatar: the smiling face, square, shown round at 44 / 36 px.
// Hero badge and FAQ: Iva's choice F1 (DSC01286, square face crop, 29.10.2026). Earlier ones:
// src/_alt/stage5/img/ (smiling), src/_alt/stage6b/img/ (#140).
// Stage 6g (1a): the round badge, a square face crop of the Hallstatt lake portrait.
await variants(src('iva-hallstatt-see.jpg'), 'avatar', [[44, 44], [88, 88], [128, 128]], { crop: { left: 135, top: 90, width: 300, height: 300 } });
// Case 1 screenshot 1440x900 (16:10), shown at up to 640 px.
await variants(src('case-alexandrafry.png'), 'case-alexandrafry', [[640, 400], [1280, 800]]);
// Stage 4: the long capture that scrolls inside the browser frame (capture-case.mjs --long).
await variants(src('case-alexandrafry-long.png'), 'case-alexandrafry-long', [[640, 1067], [1280, 2133]]);
await variants(src('case-claudia-long.png'), 'case-claudia-long', [[640, 1067], [1280, 2133]]);
await variants(src('alexandra-portrait.jpg'), 'alexandra-photo', [[56, 56], [112, 112]], { crop: { left: 390, top: 340, width: 470, height: 470 } });
await variants(src('project-ki-ui.png'), 'project-ki', [[400, 250], [800, 500]]);
// Referenz Claudia (25.11.2026, her selection): first screens 1440x900 (cropped in src/images), her logo, her photo «Holzwand».
for (const n of ['claudia-startseite', 'claudia-overlock', 'claudia-advent']) await variants(src(`${n}.png`), n, [[640, 400], [1280, 800]]);
await variants(src('claudia-holzwand.webp'), 'claudia-photo', [[56, 56], [112, 112]], { crop: { left: 220, top: 40, width: 460, height: 460 } });
// The logos keep their transparency: PNG instead of JPG as the fallback. v8.1 (Iva 16.12.2026): Alexandra's own file
// («Capture The Audience by Alexandra Fry»), only resized, as large to the eye as Claudia's (same area).
for (const [name, sizes] of [['claudia-logo', [[135, 48], [270, 96]]], ['alexandra-logo', [[107, 60], [214, 120]]]]) for (const [w, h] of sizes) {
  const base = () => sharp(src(`${name}.png`)).resize(w, h, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } });
  for (const [file, p] of [[`${name}-${w}.avif`, base().avif({ quality: 60 })], [`${name}-${w}.webp`, base().webp({ quality: 85 })], [`${name}-${w}.png`, base().png({ compressionLevel: 9 })]]) {
    await p.toFile(path.join(out, file));
    console.log(`img: ${file} ${w}x${h} ${((await stat(path.join(out, file))).size / 1024).toFixed(1)} KB`);
  }
}

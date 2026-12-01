import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/**
 * Genera versiones optimizadas (WebP) de las imágenes del portfolio.
 * Las fuentes viven en assets-src/public-unused y el resultado va a public/.
 *
 * Uso: npm run optimize:images
 */

const ORIGINALS = "assets-src/public-unused";

const targets = [
  { src: `${ORIGINALS}/yo5.png`, out: "public/yo5.webp", width: 720 },
  {
    src: `${ORIGINALS}/logo-zam-original.png`,
    out: "public/logo-zam.png",
    width: 256,
    format: "png",
  },
  {
    src: `${ORIGINALS}/images/Animazing1.PNG`,
    out: "public/images/animazing-1.webp",
    width: 960,
  },
  { src: `${ORIGINALS}/elcamino.PNG`, out: "public/elcamino.webp", width: 960 },
  { src: `${ORIGINALS}/p0.png`, out: "public/p0.webp", width: 960 },
  { src: `${ORIGINALS}/clonfb.PNG`, out: "public/clonfb.webp", width: 960 },
  {
    src: `${ORIGINALS}/images/Zam-App3D.PNG`,
    out: "public/images/zam-3d.webp",
    width: 960,
  },
  { src: `${ORIGINALS}/p4.png`, out: "public/p4.webp", width: 960 },
  { src: `${ORIGINALS}/p5.png`, out: "public/p5.webp", width: 960 },
  {
    src: `${ORIGINALS}/images/applibros.jpeg`,
    out: "public/images/animazing-app.webp",
    width: 720,
  },
];

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

for (const target of targets) {
  await mkdir(path.dirname(target.out), { recursive: true });

  const pipeline = sharp(target.src).resize({
    width: target.width,
    withoutEnlargement: true,
  });

  if (target.format === "png") {
    await pipeline.png({ quality: 90, compressionLevel: 9 }).toFile(target.out);
  } else {
    await pipeline.webp({ quality: 80 }).toFile(target.out);
  }

  const [before, after] = await Promise.all([
    stat(target.src),
    stat(target.out),
  ]);

  console.log(
    `${target.src} (${kb(before.size)}) -> ${target.out} (${kb(after.size)})`,
  );
}

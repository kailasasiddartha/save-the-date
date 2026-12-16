import sharp from "sharp";
import path from "node:path";

const ASSETS_DIR = path.resolve("public/assets");

const FILES = [
  { src: "radha-krishna.jpg", dst: "radha-krishna.png", tol: 36, feather: 18, removeEnclosed: false },
  { src: "raas-dancer-left.jpg", dst: "raas-dancer-left.png", tol: 36, feather: 18, removeEnclosed: false },
  { src: "raas-dancer-right.jpg", dst: "raas-dancer-right.png", tol: 36, feather: 18, removeEnclosed: false },
  { src: "mango-garland.jpg", dst: "mango-garland.png", tol: 40, feather: 20, removeEnclosed: true },
  { src: "peacock-feather.jpg", dst: "peacock-feather.png", tol: 36, feather: 18, removeEnclosed: false },
  { src: "sacred-cow.jpg", dst: "sacred-cow.png", tol: 36, feather: 18, removeEnclosed: false },
  { src: "diya-leaf.jpg", dst: "diya-leaf.png", tol: 36, feather: 18, removeEnclosed: false },
  { src: "hanging-matki.jpg", dst: "hanging-matki.png", tol: 36, feather: 18, removeEnclosed: true },
  { src: "reaching-hands.jpg", dst: "reaching-hands.png", tol: 30, feather: 24, removeEnclosed: false },
];

/**
 * Edge-connected flood-fill background removal with optional enclosed-pocket
 * cleanup for garlands and hanging ropes.
 */
async function removeBackground({ src, dst, tol, feather, removeEnclosed }) {
  const inputPath = path.join(ASSETS_DIR, src);
  const outputPath = path.join(ASSETS_DIR, dst);

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const buf = new Uint8Array(data);

  const corners = [
    0,
    (width - 1) * channels,
    (height - 1) * width * channels,
    ((height - 1) * width + (width - 1)) * channels,
  ];
  let bgR = 0, bgG = 0, bgB = 0;
  for (const idx of corners) {
    bgR += buf[idx];
    bgG += buf[idx + 1];
    bgB += buf[idx + 2];
  }
  bgR /= corners.length;
  bgG /= corners.length;
  bgB /= corners.length;

  const colorDist = (pIdx) => {
    const dr = buf[pIdx] - bgR;
    const dg = buf[pIdx + 1] - bgG;
    const db = buf[pIdx + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  const total = width * height;
  const visited = new Uint8Array(total);
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const pushIfBg = (x, y) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const pos = y * width + x;
    if (visited[pos]) return;
    visited[pos] = 1;
    const dist = colorDist(pos * channels);
    if (dist <= tol + feather) {
      bgMask[pos] = dist <= tol ? 2 : 1;
      queue[tail++] = pos;
    }
  };

  for (let x = 0; x < width; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    pushIfBg(0, y);
    pushIfBg(width - 1, y);
  }

  while (head < tail) {
    const pos = queue[head++];
    const x = pos % width;
    const y = (pos - x) / width;
    if (bgMask[pos] === 2) {
      pushIfBg(x + 1, y);
      pushIfBg(x - 1, y);
      pushIfBg(x, y + 1);
      pushIfBg(x, y - 1);
    }
  }

  for (let pos = 0; pos < total; pos++) {
    const pIdx = pos * channels;
    const dist = colorDist(pIdx);
    if (bgMask[pos] === 2 || (removeEnclosed && dist <= tol * 0.72)) {
      buf[pIdx + 3] = 0;
    } else if (bgMask[pos] === 1 || (removeEnclosed && dist <= tol * 0.72 + feather)) {
      const baseTol = bgMask[pos] === 1 ? tol : tol * 0.72;
      const t = Math.min(1, Math.max(0, (dist - baseTol) / feather));
      buf[pIdx + 3] = Math.round(t * 255);
    }
  }

  await sharp(buf, { raw: { width, height, channels } })
    .png({ compressionLevel: 9 })
    .toFile(outputPath);

  console.log(`Converted ${dst} (${width}x${height})`);
}

for (const item of FILES) {
  await removeBackground(item);
}

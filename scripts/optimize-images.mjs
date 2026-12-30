// 公開用画像を表示サイズに合わせて再書き出しする。
// 元ファイルは designs/assets-src/ へ退避し、public/ には配信用のみを置く。
import { mkdir, rename, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(root, "public");
const srcDir = path.join(root, "designs", "assets-src");

// og-card は最大 343 CSS px、phone は最大 168 CSS px で表示する。
// dpr 3 まで耐える幅を確保し、それ以上は持たない。
const targets = [
  { file: "projects/kondate-og.png", width: 1030, kind: "og" },
  { file: "projects/mado-og.jpg", width: 1030, kind: "og" },
  { file: "projects/montsuzuri-cover.png", width: 1030, kind: "og" },
  { file: "projects/kondate-school.png", width: 540, kind: "phone" },
  { file: "projects/kondate-menu.png", width: 540, kind: "phone" },
  { file: "projects/mado-suiban.png", width: 540, kind: "phone" },
  { file: "projects/mado-falls.png", width: 540, kind: "phone" },
  { file: "projects/montsuzuri-indigo.png", width: 540, kind: "phone" },
  { file: "projects/montsuzuri-theme.png", width: 540, kind: "phone" },
];

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

async function main() {
  await mkdir(path.join(srcDir, "projects"), { recursive: true });

  let before = 0;
  let after = 0;

  for (const target of targets) {
    const from = path.join(publicDir, target.file);
    const original = (await stat(from)).size;
    const out = from.replace(/\.(png|jpg)$/, ".webp");

    const { width, height } = await sharp(from).metadata();
    await sharp(from)
      .resize({ width: target.width, withoutEnlargement: true })
      .webp({ quality: target.kind === "og" ? 80 : 82, effort: 6 })
      .toFile(out);

    const size = (await stat(out)).size;
    before += original;
    after += size;

    const meta = await sharp(out).metadata();
    console.log(
      `${target.file}\n  ${width}x${height} ${kb(original)}` +
        ` -> ${meta.width}x${meta.height} ${kb(size)}`,
    );

    await rename(from, path.join(srcDir, target.file));
  }

  // OGP用の共有カードはページから読み込まないが、配信物なので圧縮する。
  const ogCard = path.join(publicDir, "og-rndesk-v4.png");
  const ogBefore = (await stat(ogCard)).size;
  const ogTmp = path.join(publicDir, "og-rndesk-v4.tmp.png");
  await sharp(ogCard).png({ quality: 82, effort: 9, palette: true }).toFile(ogTmp);
  const ogAfter = (await stat(ogTmp)).size;
  await rename(ogCard, path.join(srcDir, "og-rndesk-v4.png"));
  await rename(ogTmp, ogCard);
  console.log(`og-rndesk-v4.png\n  ${kb(ogBefore)} -> ${kb(ogAfter)}`);
  before += ogBefore;
  after += ogAfter;

  const remaining = await readdir(path.join(publicDir, "projects"));
  console.log(`\npublic/projects: ${remaining.join(", ")}`);
  console.log(
    `合計 ${kb(before)} -> ${kb(after)} (${Math.round((1 - after / before) * 100)}% 削減)`,
  );
}

await main();

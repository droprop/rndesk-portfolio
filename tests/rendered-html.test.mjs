import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the RN Desk portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="ja">/i);
  assert.match(html, /<title>RN Desk — R\.N\. \/ Software Engineer<\/title>/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/rndesk\.day\/"\/>/i);
  assert.match(html, /<meta property="og:site_name" content="RN Desk"\/>/i);
  assert.match(html, /https:\/\/rndesk\.day\/og-rndesk-v4\.png/i);
  assert.match(html, /<link rel="icon" href="https:\/\/rndesk\.day\/favicon\.svg" type="image\/svg\+xml"\/>/i);
  assert.match(html, /<link rel="apple-touch-icon" href="https:\/\/rndesk\.day\/apple-touch-icon\.png"/i);
  assert.match(html, /<link rel="manifest" href="https:\/\/rndesk\.day\/site\.webmanifest"\/>/i);
  assert.match(html, /<p class="location">rndesk\.day<\/p>/i);
  assert.doesNotMatch(html, /rndesk\.com/i);
  assert.match(html, /"@type":"ProfilePage"/i);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/ryonishizaki\//i);

  // 書体は環境依存にしない。<head> へ持ち上がっていることまで確認する。
  const head = html.slice(0, html.indexOf("</head>"));
  assert.match(head, /fonts\.googleapis\.com\/css2\?family=IBM\+Plex\+Sans\+JP/);
  assert.match(head, /family=IBM\+Plex\+Mono/);
  assert.match(head, /display=swap/);
  assert.match(head, /<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/);

  for (const project of ["こんだてボード", "Mado", "紋綴"]) {
    assert.match(html, new RegExp(project));
  }

  for (const url of [
    "https://kondateboard.rndesk.day/",
    "https://mado.rndesk.day/",
    "https://montsuzuri.rndesk.day/",
  ]) {
    assert.match(html, new RegExp(url.replaceAll(".", "\\.")));
  }
  assert.doesNotMatch(html, /kamon\.rndesk/i);
});

test("ships the public domain discovery files", async () => {
  const [robots, sitemap, manifest, favicon] = await Promise.all([
    readFile(new URL("../public/robots.txt", import.meta.url), "utf8"),
    readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8"),
    readFile(new URL("../public/site.webmanifest", import.meta.url), "utf8"),
    readFile(new URL("../public/favicon.svg", import.meta.url), "utf8"),
  ]);

  assert.match(robots, /Sitemap: https:\/\/rndesk\.day\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/rndesk\.day\/<\/loc>/);
  assert.equal(JSON.parse(manifest).name, "RN Desk");
  assert.match(favicon, /<title>RN Desk<\/title>/);
});

test("keeps shipped images small enough for a first visit on mobile", async () => {
  const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
  const entries = await readdir(publicDir, { recursive: true, withFileTypes: true });

  let total = 0;
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const { size } = await stat(path.join(entry.parentPath, entry.name));
    total += size;
    assert.ok(
      size <= 200 * 1024,
      `public/${entry.name} は ${Math.round(size / 1024)} KB。表示サイズに合わせて書き出す（scripts/optimize-images.mjs）`,
    );
  }

  assert.ok(
    total <= 900 * 1024,
    `public/ 合計 ${Math.round(total / 1024)} KB。900 KB 以内に保つ`,
  );
});

test("keeps product artwork and phone screens as separate responsive assets", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  for (const asset of [
    "/projects/kondate-og.webp",
    "/projects/kondate-school.webp",
    "/projects/kondate-menu.webp",
    "/projects/mado-og.webp",
    "/projects/mado-suiban.webp",
    "/projects/mado-falls.webp",
    "/projects/montsuzuri-cover.webp",
    "/projects/montsuzuri-indigo.webp",
    "/projects/montsuzuri-theme.webp",
  ]) {
    assert.match(page, new RegExp(asset.replaceAll(".", "\\.")));
  }

  assert.doesNotMatch(page, /portfolio-composite|portfolio-phone/i);
  assert.match(page, /className="phone-frame"/);
  assert.match(page, /R\.N\. <span>\/ Software Engineer<\/span>/);
  assert.match(page, /個人で作ったものと、そのとき使った技術/);
  assert.match(page, /id="about"/);
  assert.match(page, /問題や課題をはっきりさせ、そこから始める/);
  assert.match(page, /システムを作ることは解決方法のひとつ/);
  assert.match(page, /気になったものは実際に触り、使い心地や特徴を確かめる/);
  assert.match(page, /AIコーディングツールを実際に使うことを目的に/);
  assert.match(page, /Google、OpenAI、Anthropic/);
  assert.match(page, /プロジェクトごとに異なるサービスを選んでいます/);
  assert.doesNotMatch(page, /実際に使わないと分からない部分があるため/);
  assert.match(page, /画面を意識せず風景を眺められることにこだわっています/);
  assert.match(page, /Real-ESRGAN/);
  assert.doesNotMatch(page, /RIFE/);
  assert.match(page, /https:\/\/www\.linkedin\.com\/in\/ryonishizaki\//);
  assert.match(page, /https:\/\/github\.com\/droprop/);
  assert.match(page, /制作と公開/);
  assert.doesNotMatch(page, /Build details/);
  assert.match(page, /Selected Experience/);
  assert.match(page, /<strong>12\+ years<\/strong>/);
  assert.match(page, /System Design \/ GenAI/);
  assert.match(page, /DynamoDB/);
  assert.match(page, /JavaScript/);
  assert.match(page, /Shell Script/);
  assert.doesNotMatch(page, /Google Workspace/);
  assert.doesNotMatch(page, /Google Apps Script/);
  assert.doesNotMatch(page, /公開後の運用・保守・改善/);
  assert.doesNotMatch(page, /実用性はありません/);
  assert.match(page, /Gemini Neon/);
  assert.match(page, /WebGL2/);
  assert.doesNotMatch(page, /~\/desk\//);
  assert.doesNotMatch(page, /folder:/);
  assert.doesNotMatch(page, /visual-number|project-index|01 \/ 03/);
  assert.match(css, /\.project-media\s*\{/);
  assert.match(css, /aspect-ratio:\s*9 \/ 20/);
  assert.match(css, /\.project-file\s*\{[\s\S]*?font-size:\s*0\.75rem/);
  assert.match(css, /\.tool-list\s*\{[\s\S]*?font-size:\s*0\.72rem/);
  assert.match(css, /@media \(max-width:\s*720px\)/);
});

test("keeps body copy and labels above the readable floor", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  // rem 指定の font-size をすべて px 換算し、最小値を見張る。
  // 以前は 0.53rem（8.5px）まで下がっていた。
  const sizes = [...css.matchAll(/font-size:\s*([0-9.]+)rem/g)].map((m) => Number(m[1]) * 16);
  // clamp() は上限値（第3引数）が実際の最大表示サイズになる
  const clampCeilings = [
    ...css.matchAll(/font-size:\s*clamp\([^,]+,[^,]+,\s*([0-9.]+)rem\s*\)/g),
  ].map((m) => Number(m[1]) * 16);

  const smallest = Math.min(...sizes);
  assert.ok(smallest >= 11.5, `最小の固定 font-size が ${smallest}px。11.5px 以上に保つ`);

  // 本文は 14px 以上。読ませたい文章を注釈サイズへ落とさない。
  // 当初 15px としたが、IBM Plex Sans JP は Yu Gothic UI より漢字の字面が約4.7%大きく、
  // 15.2px では体感が過大だったため、実物を見て 14.4px（0.9rem）へ調整した。
  // Yu Gothic 換算で約15.1px相当で、13.6px まで下げると改善分が相殺される。
  for (const selector of [".about-copy > p", ".project-description"]) {
    const block = css.match(
      new RegExp(`\\${selector.replaceAll(" ", "\\s*")}\\s*\\{[\\s\\S]*?\\}`),
    );
    assert.ok(block, `${selector} が見つからない`);
    const size = Number(block[0].match(/font-size:\s*([0-9.]+)rem/)?.[1]) * 16;
    assert.ok(size >= 14, `${selector} が ${size}px。14px 以上に保つ`);
  }

  // 見出しと本文の差が開きすぎると中間の階層が消える。以前は 89.6px / 8.48px で10.6倍あった。
  const largest = Math.max(...clampCeilings, ...sizes);
  assert.ok(
    largest / smallest <= 6.5,
    `文字サイズの最大 ${largest}px と最小 ${smallest}px の比が ${(largest / smallest).toFixed(1)}倍。6.5倍以内に保つ`,
  );

  assert.doesNotMatch(css, /font-weight:\s*620/);
  assert.doesNotMatch(css, /\.principles/);

  // Webフォントを先頭に置く。OS標準は読み込み中のフォールバックとしてのみ使う。
  assert.match(css, /--sans:\s*"IBM Plex Sans JP"/);
  assert.match(css, /--mono:\s*"IBM Plex Mono"/);

  // 和文グリフを持たない等幅書体に日本語を当てない
  assert.match(css, /\.site-header nav a\s*\{[\s\S]*?font-family:\s*var\(--sans\)/);
});

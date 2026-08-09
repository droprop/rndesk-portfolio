# RN Desk

[rndesk.com](https://rndesk.com/) のソースコードです。

個人で制作したWebサービスと、各制作で試した技術をまとめたポートフォリオサイトです。

## このプロジェクトについて

現在のポートフォリオとしてだけでなく、将来は履歴書や職務経歴書も含め、自分の仕事と制作を整理する場所として育てていきます。

## 掲載しているもの

- こんだてボード
- Mado
- あなたの紋

## 技術構成

- Next.js / React / TypeScript
- vinext / Vite
- Cloudflare Workers

## ローカル開発

Node.js 22.13.0以上が必要です。

```bash
npm install
npm run dev
```

## 確認

```bash
npm test
npm run lint
```

## デプロイ

Cloudflareへのログイン後、次のコマンドでビルドから `rndesk.com` へのデプロイまで行います。

```bash
npm run deploy:rndesk
```

公開先: <https://rndesk.com/>

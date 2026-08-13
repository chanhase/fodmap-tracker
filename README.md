# おなか手帳

低FODMAP食からの再導入を、ゆるやかにサポートする個人用の食事・体調記録アプリです。

- **プラン**: 低FODMAP期間 → FODMAPグループごとの再導入テストを段階的に進行
- **記録**: 食べたものとガス・お腹の張り・腹痛・便通を記録
- **食品ガイド**: 高FODMAP／低FODMAP食品を検索・カテゴリ絞り込みで一覧
- **振り返り**: グループごとの反応判定と記録一覧

データはすべてブラウザの`localStorage`に保存されます（サーバーには送信されません）。

このアプリは記録の補助を目的としており、医学的な診断ではありません。症状が重い場合は医療機関にご相談ください。

## 開発

```sh
npm install
npm run dev      # 開発サーバー
npm run build    # 本番ビルド (dist/)
```

## デプロイ

`main`ブランチへのpushをトリガーに、GitHub Actions (`.github/workflows/deploy.yml`) が自動でビルドし、GitHub Pagesへデプロイします。

初回のみ、リポジトリの Settings → Pages で「Build and deployment」のSourceを **GitHub Actions** に設定してください。

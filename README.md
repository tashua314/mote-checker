# mote-checker

60 問のアンケートから 6 カテゴリのスコアを算出し、レーダーチャートと共有リンクを表示します。

## 開発と検証

Node.js 24.15 以降と Yarn Classic を使用します。

```bash
yarn install --frozen-lockfile
yarn dev
yarn lint
yarn playwright install chromium
yarn test
```

Google ログインには `GOOGLE_CLIENT_ID` と `GOOGLE_CLIENT_SECRET` を使います。Google の OAuth クライアントには本番の `https://mote-checker.techguide.jp/callback` を登録します。ローカル検証などで別の登録済み URL を使う場合は `GOOGLE_REDIRECT_URI` を指定します。

チェック結果の保存には `CLIENT_EMAIL`、`PRIVATE_KEY`、`YOUR_SPREADSHEET_ID` を使います。ブラウザテストは保存リクエストをモックします。

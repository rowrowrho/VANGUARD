# VANGUARD 公式サイト

GitHub Pages でそのまま動く、独立したLPです。

## 更新するとき
`js/config.js` だけを書きかえます。

- ロゴ：`assets/logo-v11.webp`（白背景用）と `assets/logo-v11-dark.webp`（黒背景用）。差しかえるときは同じ名前で上書き
- 応募フォーム：`formUrl` に回答用URLを入れる
- 公演：`events` に1件ずつ足す。未定の項目は空のまま

空の項目はサイトに表示されません。日付が過ぎた公演は「これまでの公演」に移ります。
このリポジトリは誰でも見られるので、編集用URLや未発表の情報はどこにも書かないでください。

注意事項は `guide/index.html` にあります。出演希望者向けなので、トップページからはリンクしません（URLは応募フォームで案内）。

## 公開するとき
`index.html` の `<meta name="robots" content="noindex">` を消します（下書きの間、検索に出さないための行です）。`guide/index.html` のほうは消しません。

# manabu

触って理解するための教材集。GitHub Pages で公開する静的サイト(ビルド不要)。

**公開ページ:** https://k-ohki.github.io/manabu/

- `index.html` … 教材を選ぶメニュー
- `josephson/` … ジョセフソン電流
- `phase-number/` … 位相と個数(ジョセフソン電流の続き。数学の構造)
- `spectra-to-spin/` … 線の数とスピン
- `spin-statistics/` … スピンと統計
- `quantum-supercomputer/` … 量子スーパーコンピュータのつくり方
- `s-parameter/` … Sパラメータ
- `microwave/` … マイクロ波を基板で学ぶ
- `symmetry/` … 結晶の対称性(ノイマンの原理とキュリーの原理)
- `toeic-part5/` … TOEIC Part 5(短文穴埋め)。問題は `questions.js` に追加する
- `toeic-part6/` … TOEIC Part 6(長文穴埋め)。問題は `questions.js` に追加する
- `toeic-part7/` … TOEIC Part 7(読解)。問題は `questions.js` に追加する
- `distillation/` … AIの蒸留攻撃を英語で読む(英語教材)
- `chunks/` … 英語はかたまりで話す(決まった言い回し80個)。表現は `chunks.js` に追加する
- `design-of-experiments/` … 実験計画法
- `rust/` … Rust ステップ学習(Python・C++・JSの経験者向け。付録に言語の歴史)
- `neko-narabe/` … ねこならべ(ゲーム。実験計画法の考え方が役に立つ)
- `neko-yatai/` … ねこ屋台よあけまで(ゲーム。味見で好みを探って稼ぐ。実験計画法の考え方が役に立つ)
- `neko-mekuri/` … ねこめくり(ゲーム。64匹から人気のねこを探す。実験計画法の考え方が役に立つ)

## 教材を増やすとき

1. 直下にフォルダを作り、`index.html` を置く
2. ルートの `index.html` にある `<li>` を1つ複製し、リンク先と説明を書き換える

## 公開設定(初回のみ)

Settings → Pages → Source を「Deploy from a branch」、Branch を `main` / `/ (root)` にする。

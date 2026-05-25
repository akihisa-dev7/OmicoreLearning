# OmicoreLearning — プログラミング学習アプリ

---

## 🚀 開き方（まずここを読んでね！）

### ブラウザにファイルをドラッグ＆ドロップするだけで始められます

特別なソフトのインストールや設定は **一切不要** です。

```
① 下の「主要ファイル一覧」から学びたいファイルを探す
        ↓
② そのファイルをマウスでつかむ
        ↓
③ Google Chrome や Edge などのブラウザの画面に
  そのままドラッグ＆ドロップ（引っ張って離す）
        ↓
④ アプリが開く！
```

> **ドラッグ＆ドロップとは？**
> ファイルをマウスでクリックしたまま（ドラッグ）、
> ブラウザの画面まで引っ張ってきて指を離す（ドロップ）操作のことです。

---

## 📁 主要ファイル一覧

| ファイルパス | 内容 | 対象レベル |
|---|---|---|
| `WebBiginner/LearnHtml/html_lesson.html` | HTML 入門 | 完全初心者 |
| `WebBiginner/LearnCss/css_lesson.html` | CSS 入門 | HTML を少し知っている人 |
| `WebBiginner/LearnJs/js_lesson.html` | JavaScript 入門 | HTML・CSS の基本を知っている人 |
| `Python/index.html` | Python 入門 | プログラミング未経験〜初心者 |

---

## 📚 各モジュールの説明

### 🌐 HTML 入門
`WebBiginner/LearnHtml/html_lesson.html`

Web ページの「骨格」を作る HTML を学ぶ。

- 10 枚のスライドで HTML の基本を解説
- 実際にコードを書いてリアルタイムプレビューで確認
- タグの使い方・見出し・リスト・リンク・フォームなど

---

### 🎨 CSS 入門
`WebBiginner/LearnCss/css_lesson.html`

Web ページの「見た目」を整える CSS を学ぶ。

- 10 枚のスライドで CSS の基本を解説
- セレクター・色・フォント・ボックスモデル・Flexbox・アニメーションなど
- 採点システムで自分のコードを自動チェック

---

### ⚡ JavaScript 入門
`WebBiginner/LearnJs/js_lesson.html`

Web ページに「動き」を与える JavaScript を学ぶ。

- 10 枚のスライドで JS の全体像を把握
- サイドバーでレッスンを自由に切り替えられる
- チャレンジ前に関連用語を自動表示（用語辞典つき）
- コンソール出力の採点 / DOM 操作の採点に両対応

| 章 | 内容 |
|---|---|
| 第1章 | console.log・変数・データ型・配列（基本） |
| 第2章 | 条件分岐・繰り返し |
| 第3章 | 関数・配列（発展）・オブジェクト |
| 第4章 | DOM操作・イベント |

---

### 🐍 Python 入門
`Python/index.html`

プログラミングの考え方を Python で学ぶ。

- 左サイドバーで問題を選択
- 右パネルの用語辞典で分からない言葉をすぐ調べられる
- Pyodide によりブラウザ上で Python コードを実際に実行

---

## 🗂️ フォルダ構成

```
OmicoreLearning/
├── README.md                   ← このファイル
│
├── WebBiginner/
│   ├── LearnHtml/
│   │   ├── html_lesson.html    ← HTML 入門（ここをブラウザで開く）
│   │   ├── style.css
│   │   └── js/
│   │
│   ├── LearnCss/
│   │   ├── css_lesson.html     ← CSS 入門（ここをブラウザで開く）
│   │   ├── style.css
│   │   └── js/
│   │
│   └── LearnJs/
│       ├── js_lesson.html      ← JavaScript 入門（ここをブラウザで開く）
│       ├── style.css
│       └── js/
│           ├── slides.js
│           ├── runner.js
│           ├── dictionary.js
│           ├── grader.js
│           ├── exercise.js
│           └── data/
│               └── lessons/    ← 各レッスンデータ
│
└── Python/
    └── index.html              ← Python 入門（ここをブラウザで開く）
```

---

## ✅ 動作確認済みブラウザ

- Google Chrome（推奨）
- Microsoft Edge
- Firefox

> Safari でも動作しますが、一部の機能が正しく動かない場合があります。

---

## 💡 うまく開けないときは

1. ファイルをダブルクリックしてみる（関連付けが Chrome の場合そのまま開く）
2. Chrome を先に起動してから、アドレスバーにファイルをドラッグ＆ドロップする
3. Chrome のアドレスバーに直接パスを入力する（例：`file:///C:/Users/名前/...`）

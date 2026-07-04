<div align="center">

# Cacao — Personal Introduction Website

A minimalist **black & white**, mobile-first single-page site with **full-page fade transitions**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Tailwind CDN](https://img.shields.io/badge/Tailwind-CDN-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)

![preview](sample_images/readme.png)

</div>

---

## Table of Contents

- [Page Structure](#page-structure)
- [Navigation & Transitions](#navigation--transitions)
- [Directory Layout](#directory-layout)
- [Getting Started](#getting-started)
- [Section Specs](#section-specs)
- [Tech Stack](#tech-stack)
- [Swapping Images](#swapping-images)

---

## Page Structure

| # | Section | Description |
|:-:|---------|-------------|
| 1 | **Top** | Minimal typographic hero — white background, black text |
| 2 | **Introduction** | Self-introduction with EN / JA toggle, portrait image to the right |
| 3 | **My Hobby** | 3×2 bento-grid hobby showcase |
| 4 | **Portfolio** | Stacked-card grid with fan-spread hover effect |
| 5 | **Achievement** | Career & milestone timeline |
| 6 | **My SNS** | X (Twitter) and Zenn link cards |

<details>
<summary>日本語で読む</summary>

| # | セクション | 概要 |
|:-:|-----------|------|
| 1 | **Top** | ミニマルなタイポグラフィのヒーロー（白背景・黒テキスト） |
| 2 | **Introduction** | 自己紹介文（英語 / 日本語 切替対応）＋右側にポートレート画像 |
| 3 | **My Hobby** | 趣味紹介（3×2 ベントグリッドレイアウト） |
| 4 | **Portfolio** | 制作物一覧（スタックカードホバーエフェクト） |
| 5 | **Achievement** | 経歴・実績タイムライン |
| 6 | **My SNS** | X（Twitter）・Zenn リンクカード |

</details>

---

## Navigation & Transitions

The page **does not scroll vertically**. Each section is a full-screen panel stacked in
the same place, and only one is shown at a time.

- Scrolling / swiping / arrow keys move between sections.
- On each move, the current screen **gradually fades to white**, an intermediate screen shows
  **only the next section's title** (small black text on white), then the next section **emerges**.
- You must accumulate a bit of scroll before the screen switches — a single small flick will not
  advance it.
- Sections taller than the viewport (e.g. My Hobby on mobile) scroll internally; the transition
  only triggers once you reach the panel's top/bottom edge.

Color scheme is strictly **black & white** for all UI (text, backgrounds, borders, icons);
**photographs keep their original color**. The SNS icons retain their brand colors.

<details>
<summary>日本語で読む</summary>

このサイトは**縦スクロールしません**。各セクションは同じ位置に重ねた全画面パネルで、
常に 1 画面だけが表示されます。

- スクロール / スワイプ / 矢印キーでセクションを移動します。
- 移動時、現在の画面が**徐々に白くフェード**し、間に**次セクションのタイトルだけ**を表示する
  中間画面（白背景・小さめの黒テキスト）を挟んでから、次の画面が**浮かび上がって**きます。
- 画面が切り替わるには少しスクロールを重ねる必要があり、わずかな操作では切り替わりません。
- ビューより縦に長いセクション（モバイルの My Hobby など）は内部スクロールし、パネルの端まで
  到達してから遷移が発生します。

UI（テキスト・背景・境界線・アイコン）は厳密に**モノクロ**、**写真は元の色のまま**です。
SNS のアイコンはブランドカラーを維持しています。

</details>

---

## Directory Layout

```
cacaoweb/
├── index.html                  # Main page (all sections + transition curtain)
├── css/
│   └── style.css               # All styles
├── js/
│   └── script.js               # Full-page fade controller & language toggle
├── sample_images/
│   ├── mymymymymy.png          # Introduction: portrait (right column)
│   ├── IMG_9048.jpg            # My Hobby: Golf
│   ├── IMG_5807.jpg            # My Hobby: Sauna
│   ├── IMG_7958.jpg            # My Hobby: Overseas travel
│   ├── dish_cacao.png          # (unused — legacy hero image)
│   └── readme.png              # README preview screenshot
├── documents/
│   └── 設計書.md               # Design specification document
├── package.json                # npm script definitions
├── start.sh                    # Local server launch script
└── README.md                   # This file
```

<details>
<summary>日本語で読む</summary>

```
cacaoweb/
├── index.html                  # メインページ（全セクション＋遷移カーテン）
├── css/
│   └── style.css               # 全スタイル定義
├── js/
│   └── script.js               # 全画面フェード制御・言語切替
├── sample_images/
│   ├── mymymymymy.png          # Introduction 右カラムのポートレート画像
│   ├── IMG_9048.jpg            # My Hobby: Golf 画像
│   ├── IMG_5807.jpg            # My Hobby: Sauna 画像
│   ├── IMG_7958.jpg            # My Hobby: Overseas travel 画像
│   ├── dish_cacao.png          # （未使用 — 旧ヒーロー画像）
│   └── readme.png              # README プレビュー画像
├── documents/
│   └── 設計書.md               # WEBサイト設計仕様書
├── package.json                # npm スクリプト定義
├── start.sh                    # ローカルサーバー起動シェルスクリプト
└── README.md                   # このファイル
```

</details>

---

## Getting Started

### Option 1 — Shell script *(recommended)*

Works on macOS / Linux with Python 3 pre-installed.

```bash
./start.sh
```

Then open your browser at `http://localhost:3000`.

### Option 2 — Python 3 directly

```bash
python3 -m http.server 3000
```

### Option 3 — npm *(requires Node.js)*

```bash
npm start
```

> `npm start` uses `npx serve` internally. On first run you may be prompted to install the `serve` package — enter `y` to proceed.

To stop the server, press `Ctrl + C` in the terminal.

If the server is still running in the background (e.g. the terminal was closed without stopping it), force-kill it with:

```bash
kill $(lsof -ti :3000)
```

<details>
<summary>日本語で読む</summary>

### 方法 1：シェルスクリプト（推奨）

Python3 が標準搭載の macOS / Linux で動作します。

```bash
./start.sh
```

起動後、ブラウザで `http://localhost:3000` にアクセスしてください。

### 方法 2：Python3 コマンド直接実行

```bash
python3 -m http.server 3000
```

### 方法 3：npm スクリプト（Node.js が必要）

```bash
npm start
```

> `npm start` は内部で `npx serve` を使用します。初回実行時に `serve` パッケージのインストール確認が表示される場合があります。`y` を入力してインストールを許可してください。

サーバーを停止するには、ターミナルで `Ctrl + C` を押してください。

ターミナルを閉じるなどしてサーバーがバックグラウンドで残っている場合は、以下のコマンドで強制終了してください。

```bash
kill $(lsof -ti :3000)
```

</details>

---

## Section Specs

### Top (Hero)

- White background, black text — minimal typographic layout
- `Hello, I'm` label → `Cacao` name → `AI Consultant & Developer` role → animated `Scroll ↓` cue
- No image or video

### Introduction

- Defaults to English text
- Clicking **"Translate into Japanese"** switches to Japanese (fade transition); click again to revert
- Portrait image (`sample_images/mymymymymy.png`) sits to the **right** of the text on desktop, and **stacks below** the text on mobile
- No surrounding box/border

### My Hobby

- 3-column × 2-row bento grid (→ 2 columns on tablet, 1 column on mobile)
- Image cells scale to `1.06` on hover
- Sauna text cell uses a dark (black) background

```
┌─────────────┬───────────────┬─────────────┐
│  Golf img   │  Golf text    │  Sauna img  │
├─────────────┼───────────────┼─────────────┤
│ Sauna text  │  Travel img   │ Travel text │
└─────────────┴───────────────┴─────────────┘
```

### Portfolio

- 2-column × 2-row grid (4 items total)
- Each item renders 3 stacked cards; hover spreads the stack in a fan-out animation
- Center label: `Coming Soon`

### Achievement

- Timeline layout: year label on the left, content on the right
- Current item highlighted in the accent color (black)

### My SNS

| Platform | URL | Icon color |
|----------|-----|-----------|
| X (Twitter) | https://x.com/cacaobucks | Black |
| Zenn | https://zenn.dev/cacao_devlog | `#3EA8FF` |

<details>
<summary>日本語で読む</summary>

### Top（ヒーロー）

- 白背景・黒テキストのミニマルなタイポグラフィ構成
- `Hello, I'm` ラベル → `Cacao` ネーム → `AI Consultant & Developer` 肩書き → アニメーションする `Scroll ↓` 表示
- 画像・動画なし

### Introduction

- デフォルトで英語テキストを表示
- **「Translate into Japanese」ボタン** をクリックすると日本語に切り替わる（フェード付き）。再クリックで英語に戻る
- ポートレート画像（`sample_images/mymymymymy.png`）は PC ではテキストの**右**に配置、モバイルではテキストの**下**にスタック
- 囲みのボックス（枠線）なし

### My Hobby

- 3 列 × 2 行のベントグリッド（タブレットで 2 列、モバイルで 1 列）
- 画像セルにマウスオーバーで `scale(1.06)` の拡大エフェクト
- Sauna テキストセルはダーク（黒）背景

```
[Golf 画像  ] [Golf テキスト ] [Sauna 画像 ]
[Sauna テキスト] [Overseas travel 画像] [Overseas travel テキスト]
```

### Portfolio

- 2 列 × 2 行のグリッド（計 4 アイテム）
- 各アイテムは 3 枚のカードをスタック表示。マウスオーバーで扇状に広がるホバーエフェクト
- 各カードの中央に `Coming Soon` を表示

### Achievement

- 左側に年表ラベル、右側に内容を配置するタイムライン形式
- 「Currently（現在）」のアイテムはアクセントカラー（黒）でハイライト

### My SNS

| プラットフォーム | URL | アイコン色 |
|----------------|-----|-----------|
| X（Twitter） | https://x.com/cacaobucks | 黒 |
| Zenn | https://zenn.dev/cacao_devlog | `#3EA8FF` |

</details>

---

## Tech Stack

| Layer | Detail |
|-------|--------|
| **HTML** | HTML5 semantic markup |
| **CSS** | CSS3 · Custom Properties · Grid · Flexbox · Keyframe Animations · full-screen stacked panels |
| **JavaScript** | Vanilla JS (ES2020) — custom full-page fade controller (wheel accumulation · touch · keyboard) + language toggle |
| **Utility CSS** | Tailwind CSS via CDN — only for the responsive nav show/hide toggles |
| **Font** | `-apple-system` (San Francisco on iOS / macOS) |
| **Icons** | Inline SVG |

<details>
<summary>日本語で読む</summary>

| 種別 | 内容 |
|------|------|
| **HTML** | HTML5 セマンティックマークアップ |
| **CSS** | CSS3 / Custom Properties / Grid / Flexbox / Keyframe Animation / 全画面スタックパネル |
| **JavaScript** | Vanilla JS（ES2020）— 全画面フェード制御（スクロール蓄積・タッチ・キーボード）＋言語切替 |
| **ユーティリティ CSS** | Tailwind CSS（CDN）— レスポンシブなナビ表示切替のみに使用 |
| **フォント** | `-apple-system`（iOS / macOS の San Francisco フォント） |
| **アイコン** | SVG インライン |

</details>

---

## Swapping Images

### Introduction portrait

Replace `sample_images/mymymymymy.png` with a file of the same name, or update the `src` attribute in `index.html`:

```html
<div class="intro__media">
  <img src="sample_images/mymymymymy.png" alt="Cacao">
</div>
```

### My Hobby images

| Section | Current file | Where to edit |
|---------|-------------|---------------|
| Golf | `IMG_9048.jpg` | `src` of `alt="Golf course"` in `index.html` |
| Sauna | `IMG_5807.jpg` | `src` of `alt="Sauna facility"` in `index.html` |
| Overseas travel | `IMG_7958.jpg` | `src` of `alt="Overseas travel"` in `index.html` |

### Adding Portfolio works

To replace a `Coming Soon` card, add content inside `.card--1` within the relevant `.card-stack` in `index.html`, then extend `.card__label` in `css/style.css`.

<details>
<summary>日本語で読む</summary>

### Introduction ポートレート画像の変更

`sample_images/mymymymymy.png` を同名の別ファイルに差し替えるか、`index.html` 内の `src` 属性を変更してください。

```html
<div class="intro__media">
  <img src="sample_images/mymymymymy.png" alt="Cacao">
</div>
```

### My Hobby セクションの画像変更

| セクション | 現在のファイル | 変更箇所 |
|-----------|--------------|----------|
| Golf | `IMG_9048.jpg` | `index.html` 内 `alt="Golf course"` の `src` 属性 |
| Sauna | `IMG_5807.jpg` | `index.html` 内 `alt="Sauna facility"` の `src` 属性 |
| Overseas travel | `IMG_7958.jpg` | `index.html` 内 `alt="Overseas travel"` の `src` 属性 |

### Portfolio の作品追加方法

`Coming Soon` カードに作品を追加する場合、`index.html` の各 `.card-stack` 内の `.card--1` にタイトルや画像を追加し、`css/style.css` の `.card__label` を拡張してください。

</details>

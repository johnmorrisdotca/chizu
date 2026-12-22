---
title: アクセシビリティ、ブラウザー、言語
section: explanation
order: 27
description: 使いやすさ、動く環境、対応する言語です。
---

## アクセシビリティ

- **読み上げに対応します。** 置いた地図はフォーカスできる領域で、「日本の地図」（英語では "Map of Japan"）という名前とキーの説明があります。下の行が選んだ場所か「何も選んでいません」を控えめに伝えます。「拡大」「縮小」「全体を表示」は本物のボタンで、今は使えないボタンは無効になります。
- **描画は内容を伝えます。** `drawChizu` は `role="img"` と地図の名前の `aria-label` を持つ `svg` を作り、地域ごとに名前の `<title>` があります。`interactive: true` では描画が `role="group"` になり、地域は名前をラベルにした `role="button"` になります。ページからフォーカスを移せます。
- **キーボードで移動と拡大縮小ができます。** Tab で地図に移り、矢印キーで表示範囲の 12% ずつ動かし、`+` と `-`（`=` と `_` も）で拡大縮小し、`0` で全体を表示します。フォーカス枠はアクセント色の3ピクセルです。ボタンは Tab で移り、Enter か Space で押します。
- **タッチ領域。** ボタンは 44×44 ピクセルです。ドラッグはページではなく地図を動かします（領域だけに `touch-action: none`）。地図の上のホイールは拡大縮小し、ほかではページがスクロールします。
- **動きを減らす設定。** このパッケージは何もアニメーションしないので、`prefers-reduced-motion` で変えるものはありません。
- **色。** 陸、海、6つの色指定は端末の明暗の設定に合わせます。色指定（`correct`、`wrong`、`selected`）は塗りの色と `data-tone` 属性だけなので、デモのクイズのように、ページでは言葉でも伝えます。[見た目の設定](reference.md#見た目の設定)の色の組み合わせは、WCAG のコントラスト比で測っていません。
- **地図の中のキー操作。** Shift と矢印キーで場所の間を移り、Enter で選び、Escape で地図に戻ります。`onHover` と `onFocus` が場所の名前を伝えます（[docs/embeds.md](../../embeds.md#hover-and-focus)）。
- **まだ：日本語とフランス語の母語話者の確認。** 言葉は英語と並べて [docs/strings-ja.md](../../strings-ja.md) と [docs/strings-fr.md](../../strings-fr.md) にあります（[言語](#言語)）。

## 対応するブラウザーと実行環境

ES2022 モジュール、ポインターイベント、CSS の `aspect-ratio` に対応したブラウザーを使います。置いた地図はページの DOM にそのまま描き、shadow DOM や、ページから変えられない CSS はありません。デモは Chromium（スマートフォンとパソコン、タッチ操作）と WebKit（スマートフォン）で操作しています。Firefox はその対象に入っていません。ページ以外のパッケージは DOM が不要で、Node 22 以降で動きます（CI は 22 と 24）。Deno と Bun はテストしていません。

## 言語

英語と日本語です。すべての国、ほぼすべての地域、ほとんどの海、湖、川の名前（kuni は Unicode CLDR と Wikidata、Natural Earth は Wikidata から。[docs/features.md](../../features.md)）、正式名と違う日常の短い名前（アメリカ）、すべての国と都道府県のかなの読み、描画と地図の言葉（`CHIZU_STRINGS`）、デモがあります。**日本語は入っていますが、母語話者の確認はまだです。直すところがあれば歓迎します**。読みは kuni のもので、kuni にない3か所だけは手書きです（`scripts/data-config.mjs` の `KANJI_READINGS`）。カタカナの名前はそのまま読みになります。画面の文字列は英語と並べて [docs/strings-ja.md](../../strings-ja.md) にあり、直すための [issue テンプレート](https://github.com/johnmorrisdotca/chizu/issues/new?template=fix-a-translation.md)があります。

**フランス語は、描画、置いた地図、埋め込みの言葉が入っています**（`language: "fr"` か要素の `lang="fr"`。`fr-CA` など `fr` のタグはすべて対象）。母語話者の確認はまだです。名前はまだ訳していないので、フランス語の地図でも地名は英語です。フランス語の文字列はすべて英語と並べて [docs/strings-fr.md](../../strings-fr.md) にあります。ほかの言語は、自分の表をこの3つに加えて渡します。Natural Earth には20を超える言語の名前があります。

<p align="center"><a href="https://johnmorrisdotca.github.io/chizu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/thumbnail.png" alt="Chizu: the world with Japan in the middle, each continent in a colour of its own, drawn as SVG from Natural Earth outlines." width="1200"></picture></a></p>

<h1 align="center">Chizu <sub>地図</sub> — SVG maps for JavaScript</h1>

<p align="center">JavaScript の SVG 地図</p>

<p align="center"><strong>The world as SVG maps for JavaScript and TypeScript, in English and Japanese.</strong><br>
The world and its 253 countries and territories, each on its own, drawn from Natural Earth (public domain), and the regions of 33 countries: US states, Canada's provinces and territories, China's provinces, Germany, Brazil, Mexico, Australia, France, the United Kingdom, Japan's 47 prefectures. Seas, lakes, rivers, mountains and capitals on request, country and region names in English and Japanese from kuni 国, with ISO 3166 codes where available, and the engine around them: framing, zoom, insets, quiz distractors and numbered callouts for printed maps. Drawn as SVG text, or dragged and zoomed in any page, as one call. No dependencies.</p>

<p align="center"><strong>世界を SVG の地図にする、JavaScript と TypeScript 向けのパッケージです。英語と日本語に対応しています。</strong><br>
世界全体、253 の国と地域それぞれ、33 か国の行政区画（アメリカの州、カナダの州と準州、中国の省、ドイツ、ブラジル、メキシコ、オーストラリア、フランス、イギリス、日本の47都道府県）を、Natural Earth（パブリックドメイン）から描きます。海、湖、川、山、首都は必要なときに追加でき、国と地域の英語名と日本語名は kuni 国 から取り、ある場合は ISO 3166 のコードも付きます。表示範囲、拡大縮小、インセット、クイズの誤答、印刷用の番号の丸を扱う機能もあります。SVG の文字列として描くことも、1回の呼び出しでどのページでもドラッグと拡大縮小ができる地図にすることもできます。依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/chizu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/chizu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/chizu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/chizu?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/chizu/docs/api/main/index.html"><img alt="23.0 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-23.0%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/chizu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/chizu/"><strong>Open the map →</strong></a> · <a href="https://johnmorrisdotca.github.io/chizu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/chizu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/chizu/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English, in Callouts mode: the world on green felt with twenty countries numbered by white circles in the sea, each with a thin leader line to its country, under the page header and the choice of map" width="600">
</picture>
<br><em>The demo on a desk: the world with twenty countries numbered.</em><br><em>机の上のデモ。20 か国に番号を付けた世界地図です。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: Germany's sixteen states on green felt, each numbered by a circle in the margin with a leader line, and the Japanese explanation under the map" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em><br><em>日本語表示のスマートフォン。端末の明るい表示と暗い表示に合わせます。</em>
</td>
</tr>
</table>

Chizu is the world as SVG, and the things a person does with a map: look for a country, say which country a shape is, put a number on each of twenty places so a printed sheet can name them. It began in the geography quizzes of [Itsutsu](https://itsutsu.com) and a Japanese study app. It runs in [the demo](https://johnmorrisdotca.github.io/chizu/).

Chizu は SVG の世界地図と、地図でよくすることをまとめたものです。国を探す、形を見てどの国かを答える、20 の場所に番号を付けて印刷物で名前を書く、といったことです。[Itsutsu](https://itsutsu.com) の地理クイズと日本語学習アプリから始まりました。[デモ](https://johnmorrisdotca.github.io/chizu/)で試せます。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/chizu
```

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { findQuestion, layoutCallouts, seededRandom } from "@johnmorrisdotca/chizu";

drawChizu(WORLD, { tones: { BR: "selected" }, language: "en" });   // the world as SVG text, Brazil lit, names in English

findQuestion(WORLD, "FR", seededRandom(7));
// { target: "FR", choices: ["BE", "FR", "DE", "CH"], answerIndex: 1 }: France among its look-alikes, the same every time

layoutCallouts(WORLD, { codes: ["JP", "BR", "EG", "AU"], radiusRatio: 0.02 });
// [{ code: "JP", number: 1, start: [455.6, 211], circle: [476.6, 268.1], radius: 20 }, …]
```

And in a page, a map to drag, zoom and press, by touch and mouse, with the keyboard to move and zoom it:

ページには、タッチとマウスでドラッグ、拡大縮小、選択ができ、キーボードで移動と拡大縮小ができる地図を置けます。

```ts no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";

mountChizu(document.getElementById("map")!, { map: WORLD, onSelect: (code) => console.log(code) });
```

## Who it is for / こんな方に

- **A site that shows the world**: where members live, a figure for every country. `projectPoint` puts a longitude and latitude on the canvas, and the world pans round without stopping.
  **世界を見せるサイト**。会員の住む場所や、国ごとの数字を示せます。`projectPoint` は経度と緯度を地図上の位置にし、世界地図は止まらずに回ります。
- **A site that shows a country's regions**: the states of the United States, Brazil or Germany, the provinces of Canada or China, the prefectures of Japan.
  **国の地域を見せるサイト**。アメリカ、ブラジル、ドイツの州、カナダや中国の省、日本の都道府県などです。
- **Geography quiz and study sites** that want "which country is this?" with look-alike wrong answers built in (neighbours first, then the same continent, then whatever is nearest), questions that come out the same from the same seed, and names in English and Japanese.
  **地理のクイズや学習サイト**。「この国はどれ」の問題に、似た誤答が付きます（隣の国、同じ大陸、次に近い国の順）。同じシードなら同じ問題になり、名前は英語と日本語です。
- **Printable sheets and worksheets**, with numbered circles and leader lines placed in the available space around the map.
  **印刷するプリント**。地図のまわりの空いた場所に、番号の丸と引き出し線を置きます。
- **Anyone who needs country and region outlines and names as plain data**, rebuilt from a public-domain source.
  **国と地域の輪郭と名前を、そのままのデータで使いたい人**。パブリックドメインの出典から作り直しています。

## Features / 特長

The world and 253 countries each on its own, the regions of 33 countries with ISO 3166-2 codes, seas, lakes, rivers, mountains and capitals, airports, harbours, volcanoes and bridges, the edges of the Earth's plates, names in English and Japanese, framing and ten steps of zoom, callouts, quiz distractors, a city scale, SVG text and a map to drag and zoom in any page. No required runtime dependencies. Each feature, with its code, is in [Features in code](docs/guides/features-in-code.md). Pictures: [What's in it](#whats-in-it--画面の中身).

世界全体と 253 の国それぞれ、ISO 3166-2 コードの付いた 33 か国の地域、海、湖、川、山、首都、空港と港、英語と日本語の名前、表示範囲と10段階の拡大、番号の丸、クイズの誤答、街の縮尺、SVG の文字列、どのページでもドラッグと拡大縮小ができる地図があります。実行に必要な依存はありません。特長ごとの説明とコードは[コードで見る特長](docs/guides/ja/features-in-code.md)にあります。画像は[画面の中身](#whats-in-it--画面の中身)をご覧ください。

### What's in it / 画面の中身

Each picture is the real map, drawn by the package and taken from [the demo](https://johnmorrisdotca.github.io/chizu/) with `pnpm screenshots:readme`, in light and dark.

どの画像も実際の地図です。パッケージが描いたものを、`pnpm screenshots:readme` で[デモ](https://johnmorrisdotca.github.io/chizu/)から明るい表示と暗い表示で撮っています。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/explore-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/explore-desk-light.webp" alt="The demo's Explore mode on a desk: the world, Japan filled yellow because it is chosen, zoom buttons and the words Japan chosen" width="400">
</picture>
<br><em><strong>Explore.</strong> The world is drawn round 155°E, so Japan and the Pacific are in the middle; press a country to choose it.</em><br><em><strong>探す。</strong> 世界地図は東経 155 度が中心なので、日本と太平洋が真ん中にあります。国を押すと選べます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/callouts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/callouts-desk-light.webp" alt="The demo's Callouts mode: Germany's sixteen states, each with a numbered circle in the margin and a thin leader line, none crossing" width="360">
</picture>
<br><em><strong>Callouts.</strong> Germany's sixteen states: every circle is in open water or the margin, and no two leaders cross.</em><br><em><strong>番号の丸。</strong> ドイツの16州。どの丸も海か余白にあり、引き出し線は交差しません。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/insets-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/insets-desk-light.webp" alt="The fifty states of the United States in the demo: the lower forty-eight large, Alaska and Hawaii in dashed boxes under the south-west" width="400">
</picture>
<br><em><strong>Insets.</strong> Alaska and Hawaii are drawn in boxes of their own, and everything that frames or numbers a map finds a region where it is drawn.</em><br><em><strong>インセット。</strong> アラスカとハワイは別の箱に描きます。表示範囲や番号付けは、描いた場所で地域を見つけます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/country-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/country-phone-light.webp" alt="Japan alone on a phone, with its seas named in blue italics, Lake Biwa and three rivers, and the words Nothing chosen under the map" width="240">
</picture>
<br><em><strong>One country alone</strong>, with its seas, lakes and rivers turned on. Each of 253 countries is a map of its own.</em><br><em><strong>1か国だけ</strong>の地図に、海、湖、川を表示したものです。253 の国それぞれに地図があります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/quiz-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/quiz-phone-light.webp" alt="The demo's Quiz mode on a phone: a world map with the Central African Republic lit among its neighbours and four answer buttons" width="240">
</picture>
<br><em><strong>Quiz.</strong> Rounds of ten from a seed, so a shared link asks the same ten; pick, type, read or find.</em><br><em><strong>クイズ。</strong> シードから10問を作るので、共有したリンクでは同じ10問になります。選ぶ、入力する、読む、地図で探す、の形式があります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/japan-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/chizu/main/docs/images/japan-desk-light.webp" alt="Japan's 47 prefectures in the demo's Colour mode, each of the eight regions in a colour of its own, Okinawa and the far islands in dashed boxes" width="400">
</picture>
<br><em><strong>Japan.</strong> The 47 prefectures coloured by region (<code>regionGroups</code>), the far islands in boxes each fills.</em><br><em><strong>日本。</strong> 47都道府県を地方ごとに色分けし（<code>regionGroups</code>）、離れた島は箱いっぱいに描きます。</em>
</td>
</tr>
</table>

[Build a map, locator or quiz embed](https://johnmorrisdotca.github.io/chizu/builder.html). The [embed guide](docs/embeds.md) covers attributes, properties, iframe parameters and event messages. Map/locator embeds support per-place `colors` and `capital="off"`; builder links retain both. See [colours and markers](docs/embeds.md#colours-and-capital-markers).

[地図、位置表示、クイズの埋め込みを作る](https://johnmorrisdotca.github.io/chizu/builder.html)。[埋め込みの説明](docs/embeds.md)には、属性、プロパティ、iframe のパラメーター、イベントのメッセージがあります。地図と位置表示の埋め込みは、場所ごとの `colors` と `capital="off"` に対応し、ビルダーのリンクにも残ります。[色と首都の印](docs/embeds.md#colours-and-capital-markers)をご覧ください。

## Use it in your project / プロジェクトで使う

Chizu is five things, each usable without the others: **the engine** (framing, zoom, insets, callouts, distractors, pasted names; plain functions over plain data), **the maps** (the world, a country alone, a country's regions: data, one file each), **the drawing** (SVG text), **the page** (a mounted map) and **the names** (every country in both languages, with no outlines). The table under [API](#api) says which entry holds which.

Chizu は5つの部分からなり、それぞれ単独で使えます。**計算部分**（表示範囲、拡大縮小、インセット、番号の丸、誤答、貼り付けた名前。データを受け取る関数だけ）、**地図**（世界、1か国、国の地域。データごとに1ファイル）、**描画**（SVG の文字列）、**ページ**（置いて使う地図）、**名前**（すべての国の2言語の名前。輪郭なし）です。どの入口に何があるかは [API](#api) にあります。

### Install under another name / 別の名前でインストールする

```sh
npm install maps@npm:@johnmorrisdotca/chizu
```

```ts no-check
import { wholeMapBox } from "maps";
import WORLD from "maps/world";
console.log(wholeMapBox(WORLD));
```

### Install / インストール

```sh
npm install @johnmorrisdotca/chizu
# or: pnpm add @johnmorrisdotca/chizu
# or: yarn add @johnmorrisdotca/chizu
```

It is ES modules only, with its types included, and needs Node 22 or later when it runs outside a browser. A page with no bundler imports from a CDN (`@2` selects the current major version): see the first example under [Examples](#examples--使用例).

ES モジュールだけで、型も含みます。ブラウザーの外で動かすには Node 22 以降が必要です。バンドラーのないページは CDN から読み込みます（`@2` は現在のメジャーバージョンです）。[使用例](#examples--使用例)の最初の例をご覧ください。

The engine on a server, one map in a page, bundlers and what a developer gets are in [Using Chizu in a project](docs/guides/using-chizu.md).

サーバーで計算部分を使う方法、ページに地図を1枚置く方法、バンドラー、開発者が使えるものは[プロジェクトで Chizu を使う](docs/guides/ja/using-chizu.md)にあります。

### In a framework / フレームワークで使う

One call takes an element and hands back an object with `destroy()`: mount when the page has the element, destroy when it lets it go. [docs/frameworks.md](./docs/frameworks.md) has it in React, Vue, Svelte and Angular.

1回の呼び出しに要素を渡すと、`destroy()` を持つオブジェクトが返ります。ページに要素ができたら置き、手放すときに壊します。React、Vue、Svelte、Angular の例は [docs/frameworks.md](./docs/frameworks.md) にあります。

Register a tag once and use it directly in React 19:

タグを一度登録すると、React 19 でそのまま使えます。

```jsx
import "@johnmorrisdotca/chizu/element/define";
export function Japan() { return <chizu-map region="divisions-jp" highlight="JP-13" />; }
```

Vue needs `isCustomElement: tag => tag.startsWith("chizu-")` in its template compiler options:

Vue では、テンプレートのコンパイラー設定に `isCustomElement: tag => tag.startsWith("chizu-")` が必要です。

```vue
<script setup>
import "@johnmorrisdotca/chizu/element/define";
</script>
<template><chizu-map region="world" /></template>
```

```svelte
<script>
  import "@johnmorrisdotca/chizu/element/define";
</script>
<chizu-quiz region="world" seed="7"></chizu-quiz>
```

## Use it anywhere / どこでも使う

The [demo](https://johnmorrisdotca.github.io/chizu/), the [docs](https://johnmorrisdotca.github.io/chizu/docs/) (English and Japanese) and the [embed page](https://johnmorrisdotca.github.io/chizu/embed/). Each way below is a tested file in [`examples/`](./examples) (`pnpm test:usage`).

[デモ](https://johnmorrisdotca.github.io/chizu/)、[ドキュメント](https://johnmorrisdotca.github.io/chizu/docs/)（英語と日本語）、[埋め込みページ](https://johnmorrisdotca.github.io/chizu/embed/)があります。次の使い方は、それぞれ [`examples/`](./examples) にテスト済みのファイルがあります（`pnpm test:usage`）。

Guides: [script tag](./docs/guides/html-and-cdn.md), [Vite and webpack](./docs/guides/bundlers.md), [React, Vue, Svelte, Angular](./docs/guides/frameworks.md), [iframe](./docs/guides/embed-maps.md), [TypeScript and Node](./docs/guides/typescript-and-node.md).

ガイド：[script タグ](./docs/guides/ja/html-and-cdn.md)、[Vite と webpack](./docs/guides/ja/bundlers.md)、[React、Vue、Svelte、Angular](./docs/guides/ja/frameworks.md)、[iframe](./docs/guides/ja/embed-maps.md)、[TypeScript と Node](./docs/guides/ja/typescript-and-node.md)。

## Examples / 使用例

CI runs the command-line examples against the built package and compares their fenced outputs (`pnpm test:readme`).

CI はビルドしたパッケージでコマンドラインの例を実行し、コードブロックの出力と比べます（`pnpm test:readme`）。

More examples, among them a look of your own and steering a map from your code, are in [More examples](docs/guides/more-examples.md).

自分の見た目にする方法やコードから地図を操作する方法などは、[その他の使用例](docs/guides/ja/more-examples.md)にあります。

### A map in a page, with no bundler / バンドラーなしで地図を置く

Save this as a file and open it: a world you can drag, zoom with the buttons, the wheel or a pinch, and press. The two modules come from a CDN using the `@2` version range.

これをファイルに保存して開くと、ドラッグし、ボタン、ホイール、ピンチで拡大縮小し、押して選べる世界地図が出ます。2つのモジュールは、CDN から `@2` のバージョン範囲で読み込みます。

```html
<!doctype html>
<meta charset="utf-8">
<title>A map</title>
<div id="map" style="height: 70vh"></div>
<script type="module">
  import WORLD from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/chizu@2/dist/world-entry.js";
  import { mountChizu } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/chizu@2/dist/mount-entry.js";

  const map = mountChizu(document.getElementById("map"), {
    map: WORLD,
    language: "en",
    onSelect: (code) => console.log("chosen:", code), // "JP", or null when the same place is pressed again
  });
  map.select("JP"); // choose Japan and zoom to it
</script>
```

### The world as an image, on a server / サーバーで世界地図の画像を作る

`drawChizu` is a string of SVG, so a server, a build step or an email can make a map with no browser. Here Japan is lit, the names are in Japanese, and the style travels inside the image.

`drawChizu` は SVG の文字列なので、サーバー、ビルド処理、メールで、ブラウザーなしに地図を作れます。ここでは日本を目立たせ、名前は日本語で、スタイルは画像の中に入ります。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";

const svg = drawChizu(WORLD, { tones: { JP: "selected" }, language: "ja", style: true });
console.log(svg.startsWith("<svg"), svg.includes('data-code="JP"'), svg.length > 100_000);
// await writeFile("japan.svg", svg);   // or hand it to a response, or put it in innerHTML
```

```text
true true true
```

### Frame a region and fit a group / 地域に合わせる、複数を収める

A window is a box in the map's own units. `regionBox` is tight on one shape, `zoomToFit` finds the closest of the ten zoom steps that holds a group, and `loadDivisions` fetches one country's regions only when they are asked for.

表示範囲は、地図の単位で表した長方形です。`regionBox` は1つの形にぴったりの範囲を返し、`zoomToFit` はまとまりが入る最も近い拡大の段階を10段階から選びます。`loadDivisions` は、求められたときだけ1か国の地域を取得します。

```ts
import { regionBox, zoomToFit } from "@johnmorrisdotca/chizu";
import { loadDivisions } from "@johnmorrisdotca/chizu/load";

const germany = (await loadDivisions("de"))!;   // 16 states, one file
const bavaria = regionBox(germany, "BY", 1.5);   // a window tight on Bavaria, 1.5 times as wide as tall
console.log(Math.round(bavaria.width), Math.round(bavaria.height));
console.log(zoomToFit(germany, ["BY", "BW"]));   // the closest step that holds both south-western states
```

```text
834 556
{ zoom: 1, centre: { x: 518.82, y: 868.1949999999999 } }
```

### Which country is this? / この国はどれ？

`findQuestion` makes a question: the target and three look-alikes, in an order the seed fixes, so a quiz can be replayed and a server can check an answer without keeping the question.

`findQuestion` は問題を作ります。正解と似た3つの国を、シードで決まる順に並べます。クイズを再現でき、サーバーは問題を保存せずに答えを確認できます。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { findQuestion, pickDistractors, seededRandom } from "@johnmorrisdotca/chizu";

const question = findQuestion(WORLD, "FR", seededRandom(7))!;
console.log(question);
console.log(question.choices[question.answerIndex] === question.target);
console.log(pickDistractors(WORLD, "DE", { count: 3 }));   // neighbours first
```

```text
{ target: 'FR', choices: [ 'BE', 'FR', 'DE', 'CH' ], answerIndex: 1 }
true
[ 'LU', 'NL', 'AT' ]
```

### Number twenty places for a printed sheet / 印刷用に20か所へ番号を付ける

`layoutCallouts` finds positions for numbered circles and leader lines. `drawChizu` puts them into one SVG.

`layoutCallouts` は番号の丸と引き出し線の位置を決め、`drawChizu` が1つの SVG に描きます。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { layoutCallouts } from "@johnmorrisdotca/chizu";

const codes = ["JP", "CN", "KR", "IN", "AU", "NZ", "US", "CA", "MX", "BR", "AR", "GB", "FR", "DE", "IT", "ES", "RU", "EG", "ZA", "KE"];
const spots = layoutCallouts(WORLD, { codes, radiusRatio: 0.016 });
console.log(spots.length, spots[0]!.code, spots[0]!.number, spots[19]!.code, spots[19]!.number);
const sheet = drawChizu(WORLD, { callouts: { codes, radiusRatio: 0.016 }, language: "en", style: true });
console.log(sheet.includes("cz-callout"));
```

```text
20 JP 1 KE 20
true
```

### Every country's name, in two languages / すべての国の名前を2言語で

The table of countries has no outlines, so a page that only needs names loads 57 kB minified (11 kB gzipped). `nameOf` picks the language; `reading` is the kana.

国の表には輪郭がないので、名前だけが必要なページは 57 kB（minify 後、gzip で 11 kB）を読み込みます。`nameOf` が言語を選び、`reading` はかなの読みです。

```ts
import { CHIZU_COUNTRIES, countryByCode } from "@johnmorrisdotca/chizu/names";

const japan = countryByCode("JP")!;
console.log(japan.name, japan.nameJa, japan.reading, japan.group);
console.log(CHIZU_COUNTRIES.length, CHIZU_COUNTRIES.filter((country) => country.hasDivisions).length);
```

```text
Japan 日本 にほん Asia
253 33
```

## Maps / 地図

There is the world, 253 countries and territories each alone, the regions of 33 countries, and named seas, lakes, rivers, mountains and capitals. Entries, sizes and codes are in [The maps and the codes](docs/guides/maps-and-codes.md).

世界全体、253 の国と地域それぞれ、33 か国の地域、名前の付いた海、湖、川、山、首都があります。入口、サイズ、コードは[地図とコード](docs/guides/ja/maps-and-codes.md)にあります。

The **33 countries with regions** are Argentina, Australia, Austria, Belgium, Brazil, Canada, Chile, China, Colombia, France, Germany, India, Ireland, Italy, Japan, Malaysia, Mexico, the Netherlands, New Zealand, Norway, Peru, the Philippines, Poland, Russia, South Korea, Spain, Sweden, Switzerland, Taiwan, Thailand, the United Kingdom, the United States and Vietnam.

**地域のある 33 か国**は、アルゼンチン、オーストラリア、オーストリア、ベルギー、ブラジル、カナダ、チリ、中国、コロンビア、フランス、ドイツ、インド、アイルランド、イタリア、日本、マレーシア、メキシコ、オランダ、ニュージーランド、ノルウェー、ペルー、フィリピン、ポーランド、ロシア、韓国、スペイン、スウェーデン、スイス、台湾、タイ、イギリス、アメリカ、ベトナムです。

The [ISO joins](docs/iso-codes.md) list the codes and exceptions; [map names](docs/names.md) list every name kept apart from kuni's, with its reason.

[ISO の対応](docs/iso-codes.md)にコードと例外が、[地図の名前](docs/names.md)に kuni と別にしている名前と理由があります。

## Numbered callouts / 番号の丸

`layoutCallouts(map, request)` puts a numbered circle for each region asked for in the open space around the land and gives back where each leader starts and where its circle sits. The request, the three things it weighs, `polish: true` for a printed sheet, and the lower levels (`placeCallouts`, `calloutSpaces`, `calloutFaults`) are in [Numbered callouts](docs/callouts.md).

`layoutCallouts(map, request)` は、指定した地域ごとに番号の丸を陸のまわりの空いた場所に置き、引き出し線の始点と丸の位置を返します。指定の方法、比べる3つの条件、印刷用の `polish: true`、低いレベルの関数（`placeCallouts`、`calloutSpaces`、`calloutFaults`）は[番号の丸](docs/callouts.md)にあります。

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Features in code](docs/guides/features-in-code.md)<br>[コードで見る特長](docs/guides/ja/features-in-code.md) | An example for each feature.<br>特長ごとの例。 |
| [Using Chizu in a project](docs/guides/using-chizu.md)<br>[プロジェクトで使う](docs/guides/ja/using-chizu.md) | The engine, a page, bundlers.<br>計算部分、ページ、バンドラー。 |
| [Working with maps](docs/guides/working-with-maps.md)<br>[地図を使いこなす](docs/guides/ja/working-with-maps.md) | Framing, quizzes, groups, pasted names, coordinates, cities, drawing and mounting.<br>表示範囲、クイズ、まとまり、貼り付けた名前、座標、街、描画、設置。 |
| [More examples](docs/guides/more-examples.md)<br>[その他の使用例](docs/guides/ja/more-examples.md) | Styling and steering a map.<br>見た目と地図の操作。 |
| [The maps and the codes](docs/guides/maps-and-codes.md)<br>[地図とコード](docs/guides/ja/maps-and-codes.md) | Entries, sizes and codes.<br>入口、サイズ、コード。 |
| [Entries, theming and limits](docs/guides/reference.md)<br>[入口、見た目、制限](docs/guides/ja/reference.md) | Every entry point, colour and limit.<br>すべての入口、色、制限。 |
| [Accessibility, browsers and languages](docs/guides/access.md)<br>[アクセシビリティ、ブラウザー、言語](docs/guides/ja/access.md) | Who can use it, and where.<br>使える人と環境。 |

## API

Every fixed map and feature import is listed in the [map-resource catalogue](docs/guides/map-resources.md).

固定の地図と地物の読み込みは、すべて[地図リソースの一覧](docs/guides/ja/map-resources.md)にあります。

The [documentation](https://johnmorrisdotca.github.io/chizu/docs/) supplies checked examples, bilingual guides and local search. The [API index](https://johnmorrisdotca.github.io/chizu/api.html) retains export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/chizu/docs/)には確認済みの例、英語と日本語のガイド、ページ内検索があります。[API の索引](https://johnmorrisdotca.github.io/chizu/api.html)は、エクスポートごとのアンカーを保っています。

The [API reference](https://johnmorrisdotca.github.io/chizu/api.html) lists every export of every entry point with its signature and its doc comment. It is made from the source by `pnpm site`, so it cannot fall behind the code.

[API リファレンス](https://johnmorrisdotca.github.io/chizu/api.html)には、すべての入口のすべてのエクスポートが、シグネチャと説明コメント付きであります。`pnpm site` がソースから作るので、コードとずれません。

The main entries are `@johnmorrisdotca/chizu` (the engine), `/world`, `/draw`, `/mount`, `/load` and `/names`; every entry is in [the reference](docs/guides/reference.md).

主な入口は `@johnmorrisdotca/chizu`（計算部分）、`/world`、`/draw`、`/mount`、`/load`、`/names` です。すべての入口は[リファレンス](docs/guides/ja/reference.md)にあります。

## Theming / 見た目の設定

The drawing and the mounted map are coloured by custom properties on `.chizu` and `.chizu-map`, follow the device's light or dark setting, and `data-theme` on `<html>` forces one. Every property and its two values are in [the reference](docs/guides/reference.md#theming).

描画と置いた地図の色は、`.chizu` と `.chizu-map` のカスタムプロパティで決まります。端末の明暗の設定に合わせ、`<html>` の `data-theme` でどちらかに固定できます。すべてのプロパティと2つの値は[リファレンス](docs/guides/ja/reference.md#見た目の設定)にあります。

## Limits / 制限

Ten zoom steps, a world of 173 countries, 253 countries alone and 33 with regions. Nothing runs on a timer. Every limit is in [the reference](docs/guides/reference.md#limits).

拡大は10段階、世界地図は 173 か国、単独の地図は 253、地域のある国は 33 です。タイマーで動くものはありません。すべての制限は[リファレンス](docs/guides/ja/reference.md#制限)にあります。

## Accessibility / アクセシビリティ

The mounted map is a named, focusable stage that the arrow keys move and `+`, `-` and `0` zoom, a polite line says what is chosen, and the zoom buttons are 44 pixels square. Details are in [Accessibility, browsers and languages](docs/guides/access.md).

置いた地図は、名前があってフォーカスできる領域で、矢印キーで動かし、`+`、`-`、`0` で拡大縮小します。選んだ場所は控えめに読み上げ、拡大縮小のボタンは44ピクセル四方です。詳しくは[アクセシビリティ、ブラウザー、言語](docs/guides/ja/access.md)をご覧ください。

## Browser and runtime support / 対応するブラウザーと実行環境

ES2022 modules, pointer events and CSS `aspect-ratio`; Chromium and WebKit are tested, Firefox is not in that run. Everything but the page runs in Node 22 or later. See [the details](docs/guides/access.md).

ES2022 モジュール、ポインターイベント、CSS の `aspect-ratio` が必要です。Chromium と WebKit でテストしています。Firefox はその対象に入っていません。ページ以外は Node 22 以降で動きます。[詳しい説明](docs/guides/ja/access.md)もご覧ください。

## Languages / 言語

English and Japanese names, words and demo, and French words for the drawing, the mounted map and the embed. **Japanese: included; not yet reviewed by a native reader. Corrections welcome.** The readings of three places kuni does not have are hand-written, 3 of them (`KANJI_READINGS` in `scripts/data-config.mjs`). To fix a string, use the [issue template](https://github.com/johnmorrisdotca/chizu/issues/new?template=fix-a-translation.md). See [the details](docs/guides/access.md#languages).

名前、言葉、デモは英語と日本語です。描画、置いた地図、埋め込みにはフランス語の言葉もあります。**日本語は入っていますが、母語話者の確認はまだです。直すところがあれば歓迎します**。kuni にない3か所の読みは手書きです（`scripts/data-config.mjs` の `KANJI_READINGS`）。文字列を直すときは [issue テンプレート](https://github.com/johnmorrisdotca/chizu/issues/new?template=fix-a-translation.md)を使ってください。[詳しい説明](docs/guides/ja/access.md#言語)もご覧ください。

## Roadmap / 今後の予定

What is planned and what is not: [docs/roadmap.md](./docs/roadmap.md).

予定していることと、していないことは [docs/roadmap.md](./docs/roadmap.md) にあります。

## Architecture / 構成

The engine, generated resources and browser layers are explained in the [architecture guide](docs/guides/architecture.md); its complete source tree and build description are preserved there.

計算部分、生成したデータ、ブラウザー向けの層の仕組みは[構成の説明](docs/guides/architecture.md)にあります。ソース一覧とビルドの説明もそこにあります。

<a name="the-name"></a>

## The name / 名前の由来

*Chizu* (地図) is Japanese for "map": the everyday word, read ちず, as in 世界地図 (*sekai chizu*), a map of the world. It is written with 地, "ground", and 図, "diagram", and said in two beats, *chi-zu*. A map here is what it is in the word: a picture of the ground. ([Wiktionary: 地図](https://en.wiktionary.org/wiki/地図), which gives ちず as "map".)

*Chizu*（地図）は「地図」を表す日常の言葉で、「ちず」と読みます。世界地図（せかいちず）のように使います。地は地面、図は図を表し、「ち・ず」の2拍です。ここでの地図も言葉のとおり、地面を描いた絵です。（[Wiktionary: 地図](https://en.wiktionary.org/wiki/地図) は ちず の意味を「map」としています。）

## Where it comes from, and where it is used / 出典と利用先

Chizu was built for [Itsutsu](https://itsutsu.com), a site for board, puzzle, card and dice games, and for UmaKuma, a Japanese study app by the same author, where the map engine began as a way to learn the prefectures and the countries and to print numbered map sheets. Both import it. [Tenka](https://github.com/johnmorrisdotca/tenka), the family's world-conquest game, draws a world of its own from the same Natural Earth file, by its own script.

Chizu は、ボード、パズル、カード、サイコロのゲームサイト [Itsutsu](https://itsutsu.com) と、同じ作者の日本語学習アプリのために作りました。地図の仕組みは、都道府県と国を覚える方法と、番号付きの地図プリントを印刷する方法として始まりました。どちらもこれを読み込んでいます。シリーズの世界征服ゲーム [Tenka](https://github.com/johnmorrisdotca/tenka) は、同じ Natural Earth のファイルから、独自のスクリプトで世界地図を描いています。

### Used by / 利用しているもの

- [Itsutsu](https://itsutsu.com), for its geography.
  地理の機能で使っています。
- UmaKuma, a Japanese study app by the same author, for its map sheets and its which-prefecture and which-country questions.
  同じ作者の日本語学習アプリで、地図プリントと、都道府県や国を当てる問題に使っています。
- **[REST in Pieces](https://github.com/spxis/rest-in-pieces)**, a fake-data REST service, draws `/maps/{code}.svg` with Chizu: any country or region outlined, coloured and with its capital, when Chizu is installed beside it.
  **ダミーデータを返す REST サービス** REST in Pieces は、Chizu が一緒にインストールされていると、`/maps/{code}.svg` で国や地域の輪郭を、色と首都付きで描きます。

Using Chizu in something? Open an *Add my project* issue and we will add you.

何かで Chizu を使っていたら、*Add my project* の issue を開いてください。追加します。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Chizu is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Chizu は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Chizu.** All the demos share one header and footer and link to each other.

**このパッケージは Chizu です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install
pnpm check          # Biome, strict types, build, Vitest coverage floors and package checks
pnpm lint           # Biome lint and format check
pnpm test:coverage  # Vitest with line, branch, function and statement floors
pnpm data           # make src/data again from Natural Earth (downloads once into .cache/)
pnpm test:package   # pack, install and import it as somebody who installed it would
CHIZU_TEST_PORT=8126 pnpm test:demo  # Playwright demo tests, screenshots and axe scans
CHIZU_TEST_PORT=8126 pnpm test:usage # browser examples using the packed package
pnpm site           # build the demo into site/, as the Pages workflow publishes it
pnpm docs:check    # typecheck and run the public API and guide examples
pnpm docs:site     # build the documentation and its local search index
pnpm screenshots:readme   # take the README's pictures from the built demo, in light and dark
pnpm test:readme    # run every example in the README against the built package
```

In a worktree, set `CHIZU_TEST_PORT` to its assigned port in the Chizu block. Public CI compares screenshots in Linux Chromium.

worktree では、`CHIZU_TEST_PORT` に Chizu の枠の中で割り当てたポートを指定します。公開 CI は Linux の Chromium でスクリーンショットを比べます。

## Contributing / 参加する

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)にあります。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make the callout placer or a parse of pasted names run for a very long time, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。番号の丸の配置や貼り付けた名前の解析がいつまでも終わらなくなる方法や、描画の外に出るマークアップは、公開の issue ではなく[セキュリティポリシー](./SECURITY.md)に従って知らせてください。

## Changes / 変更履歴

Every release, and what it adds, changes and fixes: [CHANGELOG.md](./CHANGELOG.md).

各リリースの追加、変更、修正は [CHANGELOG.md](./CHANGELOG.md) にあります。

## Licence / ライセンス

The code is [MIT](./LICENSE) © John Morris. The outlines and the names are data from other people, under their own terms, written out in full in [NOTICE.md](./NOTICE.md) (shipped in the package):

コードは [MIT](./LICENSE) © John Morris です。輪郭と名前はほかの方々のデータで、それぞれの条件に従います。全文は [NOTICE.md](./NOTICE.md)（パッケージに同梱）にあります。

| Data / データ | Made from / 元 | Terms / 条件 |
| --- | --- | --- |
| The outlines of the world, of each country and of 33 countries' regions; the seas, lakes, rivers, landforms and peaks <br>世界、各国、33 か国の地域の輪郭、海、湖、川、地形、山頂 | [Natural Earth](https://www.naturalearthdata.com/) 5.1.2, admin-0 countries at 1:110m, 1:50m and 1:10m, admin-1 states and provinces and the physical vectors at 1:10m | Public domain. Crediting the authors is unnecessary; it is done here anyway<br>パブリックドメイン。作者の表示は不要ですが、ここでは表示しています |
| England, Scotland and Wales on `gb-2025` <br>イングランド、スコットランド、ウェールズの `gb-2025` | [ONS](https://geoportal.statistics.gov.uk/datasets/ac443ef4c1de497a9675a6e72290f9cc) councils of December 2025, named on `CHIZU_SOURCE.ons` | OGL v3.0: "Source: Office for National Statistics licensed under the Open Government Licence v.3.0", "Contains OS data © Crown copyright and database right 2025"<br>OGL v3.0。表示文は英語のとおりです |
| The countries' names, short names, readings and continents; the regions' ISO 3166-2 codes; the names of Japan's prefectures and of the regions that are one ISO subdivision <br>国の名前、短い名前、読み、大陸、地域の ISO 3166-2 コード、日本の都道府県名と1つの ISO 区分にあたる地域の名前 | [kuni 国](https://github.com/johnmorrisdotca/kuni) 1.23.0, read at build time, whose names are [Unicode CLDR](https://cldr.unicode.org/)'s and Wikidata's | kuni: MIT. CLDR: Unicode-3.0, whose notice is in NOTICE.md. Wikidata: CC0<br>kuni は MIT。CLDR は Unicode-3.0（文面は NOTICE.md）。Wikidata は CC0 |
| The other regions' names in Japanese; the features' names <br>ほかの地域の日本語名と地物の名前 | Natural Earth's names, which are Wikidata's, and Wikidata's | CC0<br>CC0 |
| The readings of three places kuni does not have, and the names that tell two regions of one map apart <br>kuni にない3か所の読みと、1枚の地図の2つの地域を区別する名前 | Written for this package | MIT<br>MIT |

Natural Earth is made by volunteers and supported by the North American Cartographic Information Society; their work is why a map like this can be free. Thank you.

Natural Earth はボランティアが作り、North American Cartographic Information Society が支えています。こうした地図を無料にできるのは、その活動のおかげです。ありがとうございます。

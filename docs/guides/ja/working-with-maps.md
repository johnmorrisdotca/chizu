---
title: 地図を使いこなす
section: how-to
order: 25
description: 表示範囲、クイズ、まとまり、名前、座標、街、描画、設置です。
---

## 表示範囲

詳しい説明と例は、[表示範囲の説明](../../framing-a-map.md)にあります。

## この場所はどれ？

```ts no-check
import { findQuestion, pickDistractors, seededRandom } from "@johnmorrisdotca/chizu";

pickDistractors(WORLD, "DE", { count: 3 });    // ["LU", "NL", "AT"]: its neighbours first
pickDistractors(WORLD, "JP", { count: 3 });    // ["KP", "KR", "TW"]: nothing touches Japan, so whatever is nearest
findQuestion(WORLD, "FR", seededRandom(7));    // the target and its choices in an order the seed fixes
```

誤答の点数は、陸で隣り合う国が 100、同じまとまりが 60、近さで最大 40 です（`distractorScore`）。`random` を渡すと、点の高いものを混ぜて選ぶので、同じ国がいつも同じ組み合わせになりません。渡さなければ、点の高い順に `count` 個です。`among` で候補を限定できます。

## 大陸などのまとまり

まとまりはコードの一覧です。`groupMap`、`groupBox`、`groupTones` は地図を切り出し、表示範囲を合わせ、ほかを薄くします。大陸、国連 M49 の小地域、日本、カナダ、アメリカの地方、ページで決めた一覧に使えます。例と `CHIZU_CONTINENTS`、`CHIZU_SUBREGIONS`、`regionGroups(map)` は[大陸とまとまり](../../groups.md)にあります。

## 貼り付けた名前

`placesFromText(text, map.regions)` の例は[コードで見る特長](features-in-code.md)にあります。英語、日本語、日本語の短い名前、かなの読みを、大文字小文字や前後の空白に関係なく照合し、当てはまらないものも返します。読点や中黒は、名前の区切りにも、トリニダード・トバゴのように名前の一部にもなります。`optionalEnding` を使うと、都道府県の 県 や 府 を省けます（`/[県府都道]$/u`）。`countriesFromText` はすべての国の表を同じように探します。

## 経度と緯度

`projectPoint(WORLD, 139.69, 35.69)` は世界地図上の東京 `[457.5, 212.5]` で、`unprojectPoint` で戻せます。行政区画の地図とインセットでも使えます。アメリカとカナダの地点を1枚の地図に置くには `loadDivisions("us-ca")` を使います。[地図データの説明](../../map-data.md#longitude-and-latitude)をご覧ください。

`@johnmorrisdotca/chizu/world-geo` は投影前の同じ世界で、WGS84 の `[経度, 緯度]` の度を使う GeoJSON の `FeatureCollection`（177 件、Natural Earth 5.1.2、1:110m）です。d3-geo の `geoOrthographic` などの球の表示に使えます。`WORLD` の 173 か国と、含まれない4件（`AQ`、`TF`、`CYN`、`SOL`）です。専用の入口（minify 後 172 kB、gzip で 46 kB）なので、平面の地図は読み込みません。拡大用の `world-geo-detail`（1:50m）と `divisions-geo/<code>` も度のデータです：[docs/maps.md](../../maps.md)。`world-geo` と `world-geo-detail` の国には、ラベルを置く点の `labelLon` と `labelLat`、`nameJa` が長い場合の短い日本語名 `nameShortJa` があります。

```ts
import WORLD_GEO from "@johnmorrisdotca/chizu/world-geo";

const japan = WORLD_GEO.features.find((feature) => feature.properties.code === "JP")!;
console.log(WORLD_GEO.features.length, japan.properties.iso3, japan.properties.nameJa); // 177 JPN 日本
```

## 街の縮尺

Natural Earth の細かさは約1キロメートルまでです。その先は、`localMap` が渡した GeoJSON と画像から、場所を中心にした横メルカトルの街や会場の地図を作り（キャンバスの1単位は `metresPerUnit` メートルで、楕円体上の距離との差は 0.5% 以内）、`drawLocal` が描きます。何も取得せず、地図データも足しません。クレジットの行は自分で渡します。詳しくは [docs/city.md](../../city.md) にあります。

```ts
import { localMap } from "@johnmorrisdotca/chizu";
import { drawLocal } from "@johnmorrisdotca/chizu/draw";

const pitch = '<svg viewBox="0 0 100 60"><rect width="100" height="60" fill="#9bd18a"/></svg>';
const map = localMap({ centre: [139.7006, 35.7004], widthMetres: 300, markers: [{ at: [139.7006, 35.7004], svg: pitch, bearing: 30, name: "Pitch" }], credits: ["Pitch made up for this example"] });
console.log(drawLocal(map, { labels: true }).includes(">Pitch</text>"));
```

```text
true
```

## 地図を描く

```ts no-check
import { drawChizu } from "@johnmorrisdotca/chizu/draw";

drawChizu(map, {
  box,                                      // a window; default the whole map
  language: "ja",                           // names for a screen reader and the labels
  tones: { BY: "selected", NW: "correct" }, // selected, correct, wrong, hint, muted, faint, or any name x for the class cz-tone-x
  colors: { BY: "#2f6b4f", NW: "teal" },    // a fill of your own for a region; docs/colours.md
  callouts: ["BY", "NW", "SL"],             // or a full request, as layoutCallouts takes it
  labels: true,                             // names on the land, where they fit; or a list of codes
  interactive: true,                        // every region a thing to press
  cities: await loadKuniCities(),           // dots and names, more as the window closes in; from /cities
  cityOptions: { minPopulation: 500_000 },  // a fixed floor; labels: false draws the dots alone
  overlays: [{ kind: "mark", at: [35.68, 139.69], label: "Tokyo" }], // lines, marks and areas from lat/lon; docs/guides/overlays.md
  style: true,                              // carry CHIZU_STYLE inside, so the drawing stands alone as an image
});
```

結果は文字列なので、サーバー、ビルド処理、メール、`innerHTML` で使えます。地域は `<g class="cz-region" data-code="…">` で、`<title>` と、部分ごとの `<path class="cz-land">` があります。世界地図の継ぎ目をはみ出す表示範囲では、反対側の陸をもう一度描きます。

## ページで地図を操作する

```ts no-check
import { mountChizu } from "@johnmorrisdotca/chizu/mount";

const mount = mountChizu(element, { map, language: "ja", onSelect: (code) => …, onView: (view) => … });
mount.select("BY");   // choose a region and zoom to it
mount.show(["BY", "BW"]);   // look at these
mount.set({ tones: { BY: "correct" }, callouts: ["BY", "NW"] });
mount.setMap(otherMap);
mount.zoomBy(1);
mount.reset();
mount.destroy();
```

| 操作 | 働き |
| --- | --- |
| ドラッグ | 地図を動かします。端を越えるドラッグはそこで止まります（回る世界地図は止まりません） |
| `+`、`−`、`⌂` ボタン | 10段階で拡大縮小し、全体に戻します |
| 地図の上のホイール、ピンチ | ポインターを中心に1段階ずつ拡大縮小します。ほかの場所ではページがスクロールし、拡大が端に達した状態で始めたホイールもページをスクロールします |
| 押す | 地域を選びます（もう一度押すと解除） |
| 矢印キー、`+`、`-`、`0` | 地図にフォーカスがあるとき、移動、拡大縮小、全体表示をします |

`cities`、`cityOptions`、`overlays` は `drawChizu` と同じです（[都市](city-names.md)、[重ね描き](overlays.md)）。`selectable: false` は見るだけの地図にします。クイズ向けです。番号の丸は移動のたびに表示範囲に合わせて置き直し、ボタンの下を避けます。

---
title: コードで見る特長
section: how-to
order: 21
description: 主な特長と、そのコードです。
---

## 特長

- **世界全体と、253 の国それぞれ**。世界地図は 173 か国の1枚で、太平洋が切れないように東経 155 度が中心です。1:110m では小さすぎる 62 か国は、追加できる点です（`/small-states`）。253 の国と地域は、1:50m の輪郭から作った単独の地図もあります（小さい国は 1:10m なので、シンガポールやマルタは六角形ではなく本来の形です）。
- **33 か国の地域**は、国ごとに別のファイルで、全部で 1,378 あります。アメリカの50州とワシントンD.C.から日本の47都道府県までです（数は [docs/maps.md](../../maps.md) にあります）。
- **地域の ISO 3166-2 コード**（`CA-ON`、`US-TX`、`JP-13`）。1,378 のうち 1,371 に、ビルド時に kuni 国 から付けます。ISO コードをキーにした数字で地図に色を付けられます。コードのない 7 件は [docs/iso-codes.md](../../iso-codes.md) にあります。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { loadCountry, loadDivisions } from "@johnmorrisdotca/chizu/load";

console.log(WORLD.regions.length, (await loadCountry("sg"))!.name);   // 173 Singapore
const canada = (await loadDivisions("ca"))!;
console.log(canada.regions.length, canada.regions.find((region) => region.iso === "CA-ON")!.name);   // 13 Ontario
```

- **海、湖、川、山、首都**は、`features: ["water"]` のような追加のレイヤーです。地物には英語名があり、ある場合は日本語名とかなの読みもあります。ほかの場所と同じように、検索、表示範囲の指定、選択、番号付けができます。

```ts
import { loadFeatures } from "@johnmorrisdotca/chizu/load";
import { findFeatures } from "@johnmorrisdotca/chizu";

const [caspian] = findFeatures((await loadFeatures("world"))!.features, "Caspian");
console.log(caspian!.code, caspian!.name, caspian!.kind);   // Q5484 Caspian Sea sea
```

- **空港と港**。`ports` は利用の多い 600 の空港と 1,081 の港に印を付けます。それぞれ別の入口です。ほとんどに日本語名があり、拡大すると印が増えます。`runways` は実測の両端から滑走路を描きます。[docs/ports.md](../../ports.md)。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { AIRPORTS } from "@johnmorrisdotca/chizu/airports";
import { HARBOURS } from "@johnmorrisdotca/chizu/harbours";

const svg = drawChizu(WORLD, { ports: [...AIRPORTS, ...HARBOURS], language: "ja" });
console.log(AIRPORTS.length, HARBOURS.length, svg.includes('data-port="hnd"'));   // 600 1081 true
```

- **火山、橋、プレートの境界**。よく知られた 312 の火山（標高付き）と、有名な橋や特に長い橋 109 本（最大スパンと全長付き）も `ports` に渡せます。`PLATE_EDGES` は地球のプレートが接する線で、どちらのプレートが沈み込むかも分かります。[docs/volcanoes-bridges-plates.md](../../volcanoes-bridges-plates.md)。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { type ChizuOverlay } from "@johnmorrisdotca/chizu";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { VOLCANOES } from "@johnmorrisdotca/chizu/volcanoes";
import { BRIDGES } from "@johnmorrisdotca/chizu/bridges";
import { PLATE_EDGES } from "@johnmorrisdotca/chizu/plates";

const overlays: ChizuOverlay[] = PLATE_EDGES.flatMap((edge) =>
  edge.lines.map((line) => ({ kind: "line", points: line.map(([lon, lat]) => [lat, lon] as const) })),
);
const svg = drawChizu(WORLD, { ports: [...VOLCANOES, ...BRIDGES], overlays });
console.log(VOLCANOES.length, BRIDGES.length, svg.includes('data-port="mount-fuji"'));   // 312 109 true
```

- **名前は今、英語と日本語**です。すべての国に両方の名前、日常の短い呼び名（アメリカ合衆国なら アメリカ）、かなの読みがあり、1,378 のうち 1,377 の地域に日本語名があります（ビルド時に [kuni 国](https://github.com/johnmorrisdotca/kuni) から読みます）。**スペイン語、ドイツ語、中国語の名前は予定していますが、まだ始めていません**。ほかの言語は、自分の表を渡します（[言語](access.md#言語)）。

```ts
import { CHIZU_COUNTRIES, countryByCode } from "@johnmorrisdotca/chizu/names";

const brazil = countryByCode("BR")!;
console.log(CHIZU_COUNTRIES.length, brazil.name, brazil.nameJa);   // 253 Brazil ブラジル
```

- **表示範囲と10段階の拡大**。1倍から10倍まで、地域に合わせた表示範囲、アイコン用の正方形、複数の地域が入る範囲を作れます。箱に描いた地域は、太平洋の上ではなく**描いた場所**に合わせます。
- **回る世界地図**。東西は行き止まりになりません。表示範囲がはみ出したところには、地図をもう一度描きます。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { regionBox } from "@johnmorrisdotca/chizu";
import { loadDivisions } from "@johnmorrisdotca/chizu/load";

const hawaii = regionBox((await loadDivisions("us"))!, "HI", 1.5);
console.log(Math.round(hawaii.width), Math.round(hawaii.height));    // 228 152
const edge = drawChizu(WORLD, { box: { x: 700, y: 0, width: 600, height: 632 } });
console.log(edge.match(/data-code="RU"/g)!.length);                  // 2: Russia again, past the edge
```

- **番号の丸の配置**。結果はいつも同じで、海の上を選び、線の交差と陸の上を通る距離を減らします。
- **クイズの誤答**。「これはどれ」の誤答を、理由のある紛らわしさで選びます。同じシードなら同じです。
- **貼り付けた名前から場所へ**。人が入力した一覧を地域にし、当てはまらなかった名前も返します。
- **経度と緯度と地図上の位置の変換**。d3-geo と 100 分の 1 単位まで一致することをテストしています。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { layoutCallouts, pickDistractors, placesFromText, projectPoint } from "@johnmorrisdotca/chizu";

console.log(layoutCallouts(WORLD, { codes: ["BR", "US", "EG", "AU"], radiusRatio: 0.02 }).map((spot) => spot.code));
console.log(pickDistractors(WORLD, "DE", { count: 3 }));                // [ 'LU', 'NL', 'AT' ]: its neighbours first
console.log(placesFromText("Brazil, フランス\nNarnia", WORLD.regions));   // { codes: [ 'BR', 'FR' ], missing: [ 'Narnia' ] }
console.log(projectPoint(WORLD, -46.63, -23.55));                       // São Paulo on the canvas: [ 939.9, 382.7 ]
```

- **街の縮尺**。局所投影で、10倍の先の会場まで地図にできます。自分の GeoJSON、実寸の画像、番号の丸、縮尺のバーを使えます。[docs/city.md](../../city.md)。
- **SVG の文字列で描きます**。色の指定、地域ごとの好きな色、ラベル、インセット、番号の丸があり、サーバー、メール、ビルド処理、`innerHTML` で使えます。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { localMap } from "@johnmorrisdotca/chizu";
import { drawChizu, drawLocal } from "@johnmorrisdotca/chizu/draw";

console.log(drawChizu(WORLD, { tones: { BR: "selected" }, language: "en" }).includes('data-code="BR"'));   // true
console.log(drawLocal(localMap({ centre: [-0.1276, 51.5072], widthMetres: 300 }), {}).startsWith("<svg"));   // true
```

- **どのページでもドラッグと拡大縮小**。ドラッグ、ボタン、ホイールかピンチ、矢印キー、押して選ぶ操作があり、読み上げの言葉は英語、日本語、フランス語です。

```ts no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";

mountChizu(document.getElementById("map")!, { map: WORLD, onSelect: (code) => console.log(code) });
```

- **実行に必要な依存はありません**。固定の読み込みは、ファイルがあればオフラインで動きます。読み込み関数は、必要なファイルだけを取得します。

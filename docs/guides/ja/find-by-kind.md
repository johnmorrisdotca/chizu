---
title: 種類で場所を探す
section: how-to
order: 18
description: 地物、空港、港、国、地域、都市を、英語か日本語の種類で探します。
---

## 一覧を種類で探す

`findPlaces` には、このパッケージのどの一覧も渡せます。レイヤーは、ページが必要とするときだけ読み込みます。コード、名前、英語か日本語の種類で探せます。

```ts
import { loadFeatures } from "@johnmorrisdotca/chizu/load";
import { findPlaces, placeTags } from "@johnmorrisdotca/chizu/tags";

const japan = (await loadFeatures("divisions-jp"))!;
console.log(findPlaces(japan.features, "内陸の水域").map((one) => one.name).join(", "));
// Lake Biwa, Ishikari River, Tone River, Mogami River
console.log(placeTags(japan.features.find((one) => one.name === "Lake Biwa")!));
// [ 'inland-water', 'lake', 'water' ]
```

「港町」で `/harbours` の港を、「海峡」で地物レイヤーの海峡を探せます。`TAGS` には、すべての種類の名前と検索語があります。`tag` を指定すると、複数の種類のどれかに当たる場所だけを残せます。

## 種類の決め方

地物はNatural Earthの分類、空港・港・火山・橋はレイヤー、都市は首都かどうか、国はkuniで領土とされているかどうか、国の中の地域はNatural Earthの呼び方（省、州、県など）から種類を決めます。スペインの県やロシアの地方のように、その呼び方では誤解を招く場合は、種類を正しく直しています。専用の種類がない呼び方は行政区画のままです。高原や平野は地形の種類で、名前でも探せます。島と海岸は、データで区別できないため、種類がありません。

---
title: プロジェクトで Chizu を使う
section: how-to
order: 22
description: 計算部分、ページの地図、バンドラーです。
---

## サーバーで計算部分だけを使う

```ts
import { layoutCallouts, regionBox, zoomBox, zoomToFit } from "@johnmorrisdotca/chizu";
import { loadDivisions } from "@johnmorrisdotca/chizu/load";

const germany = (await loadDivisions("de"))!;               // 16 states, one file, fetched when asked for
regionBox(germany, "BY", 1.5);                              // a window tight on Bavaria, in a frame 1.5 times as wide as tall
zoomToFit(germany, ["BY", "BW"]);                           // { zoom: 1, centre: { x: 518.8, y: 868.2 } }
layoutCallouts(germany, { codes: germany.regions.map((r) => r.code) });   // sixteen numbered circles for a sheet
```

どの関数も地図を受け取って新しい値を返します。渡したものは変えず、ブラウザーも必要ありません。

## ページに地図を1枚置く

```ts no-run
import { mountChizu } from "@johnmorrisdotca/chizu/mount";
import { loadCountry } from "@johnmorrisdotca/chizu/load";

const map = await loadCountry("jp");                        // Japan alone, from 1:50m outlines
const mount = mountChizu(document.getElementById("map")!, { map: map!, language: "ja" });
mount.zoomBy(1);
```

## バンドラーとフレームワーク

国ごとの地図は別のファイルで、それぞれに動的な import があります（`@johnmorrisdotca/chizu/load` が国ごとに `import()` を持ちます）。バンドラーは国ごとにチャンクを作り、ページは描くものだけを取得します。世界地図は minify 後 180 kB（gzip で 61 kB）です。

## 開発者が使えるもの

- **ふつうのデータです。** `ChizuMap` は `{ id, kind, name, nameJa, width, height, wraps, projection, insets, regions }`、地域は `{ code, name, nameJa, reading, group, path, bbox, centroid, neighbors }` です。自分の地図（間取り図、ゲームの盤）も同じ形にすれば、計算部分のすべてが使えます。
- **見た目はカスタムプロパティ**（`--cz-*`、`--czm-*`）で決まります。明るい表示と暗い表示があり、特定のブランドの色はありません。
- **すべてに TypeScript の型**があり、各エクスポートに説明コメントがあります。

---
title: その他の使用例
section: how-to
order: 23
description: 見た目の変更と、コードからの操作です。
---

## 自分の見た目にする

描画と置いた地図の色はカスタムプロパティなので、JavaScript を変えずに CSS で変えられます。次は夜空の地図です。

```css
.chizu {
  --cz-sea: #101a2e;
  --cz-land: #2c3e5c;
  --cz-line: #6d86b0;
  --cz-selected: #ffd23f;
  --cz-ink: #e8eefc;
}
.chizu-map { --czm-accent: #ffd23f; }
```

## 自分のコードから地図を操作する

置いた地図はオブジェクトです。選ぶ、見せる、色を付ける、数える、すべての動きを受け取る、ができます。

```ts no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";

const mount = mountChizu(document.querySelector<HTMLElement>("#map")!, {
  map: WORLD,
  selectable: false,                                  // a quiz: looked at, not chosen
  onView: (view) => console.log(view.zoom, view.box),
});
mount.show(["FR", "DE"]);                             // zoom to a pair
mount.set({ tones: { FR: "correct", DE: "wrong" } }); // colour them
mount.zoomBy(1);                                      // one step in
mount.reset();                                        // the whole map again
mount.destroy();                                      // when the page lets it go
```

## 海、湖、川

`loadFeatures` は地図の名前付きの地物を取得します。`findFeatures` は英語、日本語、かなで探し、`drawChizu` は水を描いて目立たせ、`featureMap` はそのレイヤーを地図にするので、「この海はどれ」のクイズも作れます。例は [docs/features.md](../../features.md#seas-lakes-and-rivers-in-code) にあります。

## 国の地域を1つずつ

国ごとに別のファイルなので、1か国を描くページは他の国を読み込みません。`loadCountry` は1か国だけ、`loadDivisions` はその地域です。例は [docs/maps.md](../../maps.md#a-countrys-regions-one-at-a-time) にあります。

---
title: 領土が争われている場所を、ある国の立場のとおりに描く
section: how-to
order: 19
description: Natural Earthの線は、いま実際に支配している国を示します。立場を選ぶと、クリミアをウクライナに、北方領土を日本に描きます。
---

## 標準の描き方

Chizuは、固定した版のNatural Earthにある実効支配の境界をもとに、領土が争われている地域のガイドに沿って描きます。標準では、クリミアとセヴァストポリはロシア側に描きます。択捉島、国後島、色丹島、歯舞群島（北方領土）も、縮尺上表示できる地図ではロシア側に描きます。ウクライナの立場と日本の立場を、それぞれ選べます。詳しくは[領土が争われている地域](disputed-areas.md)を見てください。

## 2つの立場

| ID | 名前 | 変わるもの |
| --- | --- | --- |
| `ukr` | ウクライナの立場 | クリミアとセヴァストポリがウクライナ側に描かれます。世界、細かい世界、ウクライナの地図、ロシアの地図が変わり、ロシアの行政区画の地図から`UA-40`と`UA-43`が除かれます |
| `jpn` | 日本の立場 | 北方領土が日本側に描かれます。細かい世界、日本の地図、ロシアの地図が変わります。最も粗い世界地図（1:110m）では島が小さすぎて描けないため、変わりません |

どの立場も、標準の輪郭の一部を動かして描きます。動かす部分は、Natural Earthの`ne_10m_admin_0_countries_ukr`と`ne_10m_admin_0_countries_jpn`を使って見つけます。国のコード、名前、グループは同じです。ウクライナと日本の国別地図は、それぞれの立場を選ぶと、加わる部分が収まるようにキャンバスが広がります。ウクライナの立場では、`divisions-ru`から外れる2つの地域への参照も、隣接一覧から削除されます。

## 地図をページに表示する

`mountChizu`の`view`を指定すると、はじめて必要になったときに、その立場の輪郭を別のファイルとして読み込みます。地図はまず標準のまま表示し、読み込みが終わると立場に従って描き直します。`set({ view: null })`で標準に戻ります。

```ts no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";
import { CHIZU_VIEWS } from "@johnmorrisdotca/chizu/views";

const mount = mountChizu(document.querySelector("#map")!, { map: WORLD, view: "ukr" });
console.log(CHIZU_VIEWS.map((view) => view.name)); // 選択肢に使えます。それぞれ日本語と英語の説明があります
mount.set({ view: null });
```

## SVGを描く

`withView(map, view)`は、立場のとおりに描く地図を返します。`drawChizu`などに渡せます。`loadView(id)`は立場の輪郭を読み込みます。

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { drawChizu } from "@johnmorrisdotca/chizu/draw";
import { loadView, withView } from "@johnmorrisdotca/chizu/views";

const ukraine = withView(WORLD, await loadView("ukr"));
const svg = drawChizu(ukraine, { style: true });
console.log(svg.includes('data-code="UA"'), ukraine.regions.length === WORLD.regions.length);
// true true
```

どの立場で描いたかは、読む人に伝えてください。各立場には、地図の横に表示するための説明（`note`と`noteJa`）があります。デモの「領土の立場」の行が例です。

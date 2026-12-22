---
title: 番号付きの注記を作る
section: how-to
order: 5
description: 標準の番号付きの円を配置し、教材の番号を再現できるようにします。
---

## 教材の順にコードを指定する

```ts
import WORLD from "@johnmorrisdotca/chizu/world";
import { layoutCallouts, calloutFaults } from "@johnmorrisdotca/chizu";
const spots=layoutCallouts(WORLD,{codes:["JP","CA","GB"],numbering:"given",polish:false});
console.log(spots.map(spot=>[spot.code,spot.number]),calloutFaults(spots.map(spot=>({x:spot.circle[0],y:spot.circle[1],hx:spot.start[0],hy:spot.start[1]})),spots[0]?.radius??0));
```

`numbering:"given"`はコードの指定順です。表示範囲の外にある場所の番号は欠番になることがあります。`west-to-east`は、表示されている場所に、引き出し線の始点が描かれた位置の順（西から東）で番号を付けます。解答用紙を再利用するときは、地図、表示範囲、コードの順序、配置の設定をそろえてください。

## プレビューと完成用の出力

仕上げの処理は、よりよい配置を探すため、プレビューより時間がかかる場合があります。完成した教材を作るときは`polish:true`を選べます。地図が混み合うと、円が重なったり陸地にかかったりすることがあります。余裕を持たせるには、地域を減らすか、表示範囲を広げてください。

[READMEの例](../../../README.md#number-twenty-places-for-a-printed-sheet--印刷用に20か所へ番号を付ける)と[表示範囲のガイド](../../framing-a-map.md)に、形の扱いを残しています。保存や印刷には、スタイルを含めたSVGを使えます。

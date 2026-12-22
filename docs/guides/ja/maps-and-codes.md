---
title: 地図とコード
section: explanation
order: 24
description: 地図の入口、サイズ、コードです。
---

## 地図

| 地図 | 入口 | 内容 | サイズ |
| --- | --- | --- | --- |
| 世界 | `@johnmorrisdotca/chizu/world` | 173 か国。Natural Earth の 1:110m | 180 kB |
| 細かい世界地図 | `@johnmorrisdotca/chizu/load` の `loadWorldDetail()` | 同じキャンバスの同じ 173 か国を 1:50m で。拡大用（`mountChizu` の `detail`） | 1.3 MB（求められたときだけ取得） |
| 1か国だけ | `@johnmorrisdotca/chizu/countries/<code>` か `loadCountry("<code>")` | 253 の国と地域を 1:50m で（60,000 km² 未満は 1:10m）。長い辺が 1,000 の専用キャンバス | 日本 15 kB、カナダ 156 kB |
| 国の地域 | `@johnmorrisdotca/chizu/divisions/<code>` か `loadDivisions("<code>")` | 33 か国。Natural Earth の admin-1（1:10m）。年の付いた地図 `vn-2025`、`gb-2025`（[docs/maps.md](../../maps.md)） | ドイツ 203 kB、ロシア 1.8 MB |
| 日本の都道府県 | `divisions/jp` か `loadDivisions("jp")` | 47都道府県。Natural Earth の admin-1（1:10m）。沖縄と離島は箱に描きます | 187 kB |
| 地図の海、湖、川、山、首都 | `@johnmorrisdotca/chizu/features/<map>` か `loadFeatures("<map id>")` | 286 の地図の名前付き地物を、それぞれのキャンバスで（[docs/features.md](../../features.md)） | 世界 205 kB、日本の都道府県 29 kB |

コードは ISO 3166-1 alpha-2 で、ファイル名では小文字です（`fr`）。コードのないわずかな場所には、Natural Earth の3文字を使います。`@johnmorrisdotca/chizu/names` の `CHIZU_COUNTRIES` はすべての国と名前の一覧で、地域の地図がある国もわかります。

**地図についての注意**：日本の都道府県の番号、まとまり、箱の扱い、1か国の地図に含まないもの（フランスは本土とコルシカ）、世界地図に含まないものは、[docs/maps.md](https://github.com/johnmorrisdotca/chizu/blob/main/docs/maps.md) にあります。

## キャンバスとコード

[地図データの説明](../../map-data.md)に、キャンバス、パス、場所のコード、隣の一覧があります。

## ISO コード

[ISO の対応](../../iso-codes.md)にコードと例外が、[地図の名前](../../names.md)に kuni と別にしている名前と理由があります。[地図データの説明](../../map-data.md#iso-codes)には詳しい例もあります。

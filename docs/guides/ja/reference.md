---
title: 入口、見た目、制限
section: explanation
order: 26
description: すべての入口、色のプロパティ、制限です。
---

## 入口

| 入口 | 内容 |
| --- | --- |
| `@johnmorrisdotca/chizu` | 計算部分：`wholeMapBox`、`zoomBox`、`focusBox`、`regionBox`、`zoomToFit`、`shapeGlyphBox`、`MAP_ZOOM_LEVELS`、`insetFor`、`insetTransform`、`wrapOffsets`、`wrapIntoBox`、`overlaysSvg`、`mapOutlines`、`parseMapRings`、`landAnchor`、`pointInRing`、`layoutCallouts`、`placeCallouts`、`calloutFaults`、`findQuestion`、`pickDistractors`、`distractorScore`、`placesFromText`、`featureMap`、`featuresShown`、`findFeatures`、`featureKindName`、`featureKindOf`、`placeCities`、`cityPopulationFloor`、`windowKilometres`、`placePorts`、`portsInTier`、`portTierFor`、`portName`、`runwaysSvg`、`projectPoint`、`unprojectPoint`、`nameOf`、`chizuSay`、`CHIZU_STRINGS`、`seededRandom`、`shuffled`、`VERSION` |
| `@johnmorrisdotca/chizu/element` | 要素のクラスと登録の関数：`ChizuMapElement`、`ChizuLocator`、`ChizuQuiz`、`defineMap`、`defineLocator`、`defineQuiz`、`loadElementMap`、`readMapData`、`CHIZU_ELEMENT_OPTION_KEYS`、`ChizuElementOptions` |
| `@johnmorrisdotca/chizu/element/define` | 3つのタグを登録します |
| `@johnmorrisdotca/chizu/draw` | SVG に描きます：`drawChizu`、`CHIZU_STYLE` |
| `@johnmorrisdotca/chizu/mount` | ページに置く地図：`mountChizu`、`ensureChizuMapStyle`、`CHIZU_MAP_STYLE` |
| `@johnmorrisdotca/chizu/tags` | 種類で場所を探す：`TAGS`、`placeTags`、`findPlaces` |
| `@johnmorrisdotca/chizu/names` | 国の名前の表：`CHIZU_COUNTRIES`、`CHIZU_SOURCE`、`countryByCode`、`countriesFromText` |
| `@johnmorrisdotca/chizu/cities` | `drawChizu` の `cities` 用の kuni の都市（任意の peer `@johnmorrisdotca/kuni` 1.6.0 以降が必要。サイズは kuni 込み） |
| `@johnmorrisdotca/chizu/airports` | `drawChizu` の `ports` 用の空港 |
| `@johnmorrisdotca/chizu/harbours` | `ports` 用の港 |
| `@johnmorrisdotca/chizu/volcanoes` | `ports` 用の火山 |
| `@johnmorrisdotca/chizu/bridges` | `ports` 用の橋 |
| `@johnmorrisdotca/chizu/plates` | `overlays` 用のプレートの境界：`PLATE_EDGES`、`PLATE_NAMES`、`PLATES_CREDIT` |
| `@johnmorrisdotca/chizu/runways` | `drawChizu` の `runways` 用の滑走路 |
| `@johnmorrisdotca/chizu/load` | 必要なファイルを読み込みます：`loadCountry`、`loadDivisions`、`loadFeatures`、`loadWorldDetail`、`COUNTRY_CODES`、`DIVISIONS_CODES`、`FEATURE_MAPS` |
| `@johnmorrisdotca/chizu/world` | 世界地図（既定のエクスポートと `WORLD`） |
| `@johnmorrisdotca/chizu/world-1990` | 1990年1月1日の世界地図（`WORLD_1990`） |
| `@johnmorrisdotca/chizu/small-states` | 62 の小さい国を点で追加 |
| `@johnmorrisdotca/chizu/views` | 各国の見方 |
| `@johnmorrisdotca/chizu/views/*` | 1つの見方の変更点（`ukr`、`jpn`） |
| `@johnmorrisdotca/chizu/world-geo` | 球の投影用の、経度と緯度の GeoJSON の世界 |
| `@johnmorrisdotca/chizu/world-geo-detail` | 度で表した 1:50m の世界 |
| `@johnmorrisdotca/chizu/divisions-geo` | 度で表した地域の読み込み |
| `@johnmorrisdotca/chizu/divisions-geo/<code>` | 度で表した1か国の地域 |
| `@johnmorrisdotca/chizu/countries/<code>` | 1か国だけの地図 |
| `@johnmorrisdotca/chizu/divisions/<code>` | 1か国の地域の地図 |
| `@johnmorrisdotca/chizu/features/<map>` | 1枚の地図の海、湖、川、地形、山頂、首都 |

どの関数も純粋です。新しい値を返し、渡されたものは変えません。

## 見た目の設定

特定のブランドの色はありません。描画と置いた地図の色はカスタムプロパティで決まり、変えたいものだけを設定します。端末の明暗の設定に合わせ、`<html>` の `data-theme="light"` か `"dark"` で固定できます。

**描画**（`drawChizu`）のプロパティは `.chizu` に指定します。

| プロパティ | 色を付けるもの | 明るい | 暗い |
| --- | --- | --- | --- |
| `--cz-sea` | 海 | `#cfe3ee` | `#18303d` |
| `--cz-land` | 陸 | `#e9e1c8` | `#4a4a3d` |
| `--cz-line` | 境界線 | `#5d5a50` | `#aaa592` |
| `--cz-inset` | インセットの破線の枠 | `#7a766a` | `#8f8b7a` |
| `--cz-ink` | 印刷する名前 | `#1f2320` | `#ece8dc` |
| `--cz-selected` | 色指定 `selected` | `#ffd23f` | `#a8841a` |
| `--cz-correct` | 色指定 `correct` | `#9bd6a8` | `#2f6b45` |
| `--cz-wrong` | 色指定 `wrong` | `#f0a99b` | `#8a3a2c` |
| `--cz-hint` | 色指定 `hint` | `#b7dcf4` | `#2d5a78` |
| `--cz-muted` | 色指定 `muted` | `#d9d5c6` | `#3a3a30` |
| `--cz-faint` | 色指定 `faint` | `#f3efe4` | `#55554a` |
| `--cz-callout` | 番号の丸 | `#ffffff` | `#ece8dc` |
| `--cz-callout-ink` | 丸の中の番号 | `#1f2320` | 同じ |
| `--cz-leader` | 引き出し線と点 | `#3a3d38` | `#ece8dc` |
| `--cz-halo` | 名前のまわりの縁取り | `#f7f3e8` | `#1d201e` |
| `--cz-marine` | 陸の下に描く海 | `#cfe3ee` | `#18303d` |
| `--cz-water` | 湖と川 | `#a6cde6` | `#2f6283` |
| `--cz-water-ink` | 水の名前 | `#2b5d84` | `#9fcbe8` |
| `--cz-feature-line` | 地形の名前と輪郭、山頂 | `#6b5d45` | `#cdbd97` |
| `--cz-feature-selected` | 選んだ地物 | `#4f9bd6` | `#3f8cc6` |
| `--cz-airport` | 空港の印 | `#2f78b5` | `#7cc4ff` |
| `--cz-harbour` | 港の輪 | `#1f8a6a` | `#5fd3a6` |
| `--cz-volcano` | 火山の印 | `#c4472b` | `#ff8a66` |
| `--cz-bridge` | 橋の印 | `#7a4fa3` | `#c9a2f2` |
| `--cz-runway` | 滑走路 | `#4b4f58` | `#b9bdc7` |
| `--cz-font` | 名前と番号のフォント | システムのフォント（日本語は Hiragino と Noto Sans JP） | 同じ |

**置いた地図**（`mountChizu`）のプロパティは `.chizu-map` に指定します。

| プロパティ | 色を付けるもの | 明るい | 暗い |
| --- | --- | --- | --- |
| `--czm-ink` | ボタンの文字と言葉の行 | `#1f2320` | `#ece8dc` |
| `--czm-surface` | ボタン | `#fbf8f1` | `#1d201e` |
| `--czm-rule` | 枠とボタンの輪郭 | `#bdb6a4` | `#4a4d46` |
| `--czm-accent` | フォーカスの枠 | `#b5452c` | `#ff8a6b` |

プロパティで変えられない部分には、描画のクラス（`cz-region`、`cz-land`、`cz-sea`、`cz-inset`、`cz-label`、`cz-callout`、`cz-leader`、`cz-callout-circle`、`cz-callout-number`、`cz-tone-<name>`）を使います。デモのページが実例で、シリーズ共通のスタイル `@johnmorrisdotca/kazoku-ui/family.css` を使っています。

## 制限

どれもテストで確認していて、名前のあるものはエクスポートしています。

| 制限 | 値 | 場所 |
| --- | --- | --- |
| 拡大 | 10段階、1倍から10倍 | `MAP_ZOOM_LEVELS` |
| 世界地図 | 幅 1,000、高さ 489 のキャンバスに 173 か国 | `WORLD` |
| 単独の国 | 253。長い辺が 1,000 のキャンバス | `CHIZU_COUNTRIES` |
| 地域のある国 | 33 | `DIVISIONS_CODES` |
| 年の付いた地域の地図 | 2（`VN-2025`、`GB-2025`） | `DIVISIONS_CODES` |
| 番号の丸 | 指定がなければ表示範囲の幅の 3% | `CALLOUT_RADIUS_RATIO` |
| 線の交差 | テストが配置する地図と一覧ではなし（polish の有無を問わず） | `calloutFaults` |
| 誤答 | 指定がなければ 3。上位 `count + 3` から選びます | `pickDistractors` |
| 世界地図の繰り返し描画 | 表示範囲がどんな値でも最大 4 | `wrapOffsets` |

番号の丸の配置は、ノートパソコンで20か国が約 70 ミリ秒、フランスの96県が約 240 ミリ秒です。`polish: true` は最大で数秒増えます。タイマーで動くものはなく、置いた地図は、動かしたり拡大したり新しい指定を受けたりしたときだけ描きます。

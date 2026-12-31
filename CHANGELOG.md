# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- The demo opens on the United States, Japan and Italy side by side, each in its own colour, instead of Japan alone. Their 208 places work as one map: press, zoom, list, number, colour or quiz them. Japan's 47 prefectures are the next choice in the list, and older links still open Japan.
  デモの最初の地図を、日本だけの地図から、アメリカ・日本・イタリアを並べた地図に変えました。国ごとに色が違います。3 か国の 208 か所を一つの地図として、押して調べたり、拡大したり、一覧で見たり、番号や色を付けたり、クイズにしたりできます。日本の 47 都道府県は一覧の次の項目にあり、これまでのリンクは今までどおり日本の地図を開きます。
- The demo's description starts with the world, not Japan.
  デモの説明を、日本ではなく世界から始めるようにしました。

## [2.5.0] - 2026-12-30

### Added

- The demo has a Places row: airports, harbours, volcanoes, bridges or plate edges on the map, with where each list comes from.
  デモに「場所」の行を追加しました。空港、港、火山、橋、プレートの境界を地図に表示でき、データの出典も示します。
- Volcanoes and bridges as marks, in two new entries: `/volcanoes`, the 312 best known volcanoes with their height, and `/bridges`, 109 famous or very long bridges with their span and length. Hand them to `ports` beside the airports and harbours; a volcano is a triangle and a bridge an arch. Every one has an English and a Japanese name.
  火山と橋の印を追加しました。`/volcanoes` はよく知られた 312 の火山（標高付き）、`/bridges` は有名な橋や特に長い橋 109 本（最大スパンと全長付き）です。空港や港と同じように `ports` に渡すと、火山は三角、橋はアーチの印で表示されます。どれにも英語名と日本語名があります。
- The edges of the Earth's plates, in a new entry, `/plates`: the lines where two plates meet, which of them goes under, and the 52 plates' names (Peter Bird's PB2002, ODC-By 1.0: show `PLATES_CREDIT` with them).
  地球のプレートの境界を `/plates` に追加しました。2 つのプレートが接する線と、どちらが沈み込むかの情報、52 のプレートの名前が入っています（Peter Bird の PB2002、ODC-By 1.0。表示するときは `PLATES_CREDIT` も一緒に示してください）。
- `/tags` knows volcanoes and bridges as kinds.
  `/tags` の種類に火山と橋を追加しました。

### Fixed

- Marks for places are at least 9 pixels wide on a mounted map: on a phone they were too small to see. `portOptions` takes `shownWidth` for the same in `drawChizu`.
  ページに置いた地図では、場所の印の幅が 9 ピクセル以上になりました。これまでは、スマートフォンでは小さすぎて見えませんでした。`drawChizu` では、`portOptions` の `shownWidth` で同じようにできます。
- A tiny islet off Alaska in `divisions-geo` was inside out, so a globe took it for the whole Earth. It is left out, and a test looks for others.
  `divisions-geo` にあるアラスカ沖の小さな島は、形の内側と外側が逆になっていたため、地球儀では地球全体を覆う形として扱われていました。この島はデータから外し、ほかに同じ問題がないかをテストで確かめるようにしました。

## [2.4.3] - 2026-12-29

### Fixed

- When you switch points of view while the map is loading, the map keeps your latest choice on the next redraw even if the earlier view finishes loading last.
  地図の読み込み中に立場を切り替えたとき、前の立場の読み込みが後で終わっても、地図を描き直すと最後に選んだ立場のままになります。

## [2.4.2] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [2.4.1] - 2026-12-23

### Fixed

- Buttons, tabs and other controls are no longer selected as text when they are pressed or dragged.
  ボタンやタブなどを押したりドラッグしたりしても、文字が選択されなくなりました。

## [2.4.0] - 2026-12-23

### Added

- Places by kind, in a new entry, `/tags`: 27 kinds with English and Japanese names (`TAGS`), the kinds of any feature, airport, harbour, country, region or city (`placeTags`), and `findPlaces`, which finds them by code, name or kind, such as "inland waters", "port cities" or "sea passages". No map or layer is loaded by it, and the other entries are unchanged. Islands and coasts have no kind yet: the data does not say which places are either.
  種類で場所を探せるようになりました。新しい入口 `/tags` に、英語と日本語の名前を持つ 27 種類（`TAGS`）、地物・空港・港・国・地域・都市の種類を調べる `placeTags`、コード・名前・種類で探す `findPlaces` があります。他の入口は変わりません。島と海岸の種類は、データで区別できないため、まだありません。

### Changed

- The README is in English and Japanese, and the longer explanations have moved into guides in both languages.
  README を英語と日本語にし、詳しい説明を英語と日本語のガイドに移しました。

## [2.3.0] - 2026-12-15

### Added

- The words chizu says itself are also in French: `CHIZU_STRINGS.fr`, `language: "fr"` on `drawChizu` and `mountChizu`, and `lang="fr"` (any `fr` tag, such as `fr-CA`) on the map, locator and quiz elements and the embed page and builder. `ChizuLanguage` gains `"fr"` and `chizuLanguageOf` returns it for `fr` tags. The names of places are not translated: a French map reads them in English. Every line is listed in `docs/strings-fr.md`.

### Fixed

- Give the Japanese embed builder's code section a distinct landmark name for screen readers.
- Make the demo's scrollable code sample reachable by keyboard.

### Development

- Adopt the published family Biome settings and pnpm install policy. Require Vitest coverage and the packed-package check in the local gate, and compare demo screenshots and check accessibility with Playwright in CI.

## [2.2.0] - 2026-12-11

### Added

- `projectPoint` and `unprojectPoint` support every built-in subdivision map, including Alaska, Hawaii, Japan's island insets and the U.S. Minor Outlying Islands. `divisions/us-ca` and `loadDivisions("us-ca")` draw the United States and Canada together, with Alaska adjoining Canada and Hawaii in an inset.

## [2.1.3] - 2026-12-06

### Fixed

- Five harbours gain Japanese labels from Wikidata, including Antwerpen and New York. England Peak and Thudaka Peak use English fallback where Natural Earth supplied Japanese names for other places.

### Documentation

- The physical feature guides describe the coverage of Natural Earth's regional supplements. The ISO reference maps Vietnam's 34 domestic province and city codes to Chizu's map codes.
- The README and architecture guides name the pinned sources used by the map build.

## [2.1.2] - 2026-12-06

### Fixed

- Pasted names keep their punctuation, including middle dots in トリニダード・トバゴ (Trinidad and Tobago) and commas in Bournemouth, Christchurch and Poole. Unknown map and feature identifiers return `null` even when they match inherited object properties.
- The embed builder and elements can load all nine United States Minor Outlying Islands as individual insets using `divisions-um-islands`.
- Callout previews and downloads use the numbers from their drawings, including the gaps that can appear after zooming.
- Invalid callout radii and non-finite search grids report an error before placement.

### Documentation

- The README checks its fenced example output. The English and Japanese guides explain upgrading to 2.x, the available points of view and callout numbering.

## [2.1.1] - 2026-11-29

### Changed

- **The README names `labelLon`, `labelLat` and `nameShortJa`, and two of its examples moved to `docs/`.** The README was at 63,979 of its 64,000 characters, so the regions example moved to `docs/maps.md` and the seas, lakes and rivers example to `docs/features.md`, each linked from where it was. No code, data or size changes.

## [2.1.0] - 2026-11-29

### Added

- **`world-geo` and `world-geo-detail` give every country the point to put its label at, `labelLon` and `labelLat`, and a short Japanese name, `nameShortJa`, where the name is long** (MODULES-1156). A globe that prints names no longer has to guess the point from the outline: `labelLon` and `labelLat` are Natural Earth's own `LABEL_X` and `LABEL_Y`, in degrees, rounded to 0.01, the same in both files. `nameShortJa` is the everyday short name where `nameJa` is long, as the flat maps have: kuni's (アメリカ, パレスチナ, ミャンマー, コンゴ民主共和国, コンゴ共和国, 香港, マカオ), else Natural Earth's `NAME_JA` where that is shorter (バチカン, セントビンセント・グレナディーン), else one name written for this package (北キプロス for 北キプロス・トルコ共和国). A country whose name is short has no `nameShortJa`, and `nameJa` and `name` are as they were. Natural Earth's セントクリストファー・ネイビス is a spelling of kuni's name, not a shorter name, so St. Kitts and Nevis has none. `world-geo` grows by 5.6 kB minified (166.1 to 171.7 kB; 44.2 to 46.1 kB gzipped) and `world-geo-detail` by 8.8 kB (1,376.4 to 1,385.2 kB; 406.4 to 409.1 kB gzipped); no other entry changes. Tests: `src/world-geo.test.ts`, `src/world-geo-detail.test.ts`.

## [2.0.0] - 2026-11-26

### Breaking

- **Somaliland is drawn with Somalia and northern Cyprus with Cyprus, so `SO` and `CY` are drawn differently** (MODULES-1872). Natural Earth draws Somaliland (`SOL`) and Northern Cyprus (`CYN`, with the UN buffer zone `CNM`) as countries of their own, which chizu leaves off every map, so Somalia and Cyprus were drawn with a hole in the northwest of Somalia and in the north of Cyprus. That is not how the UN draws them, and not how most maps do. They are now joined to Somalia and to Cyprus along the borders they share (`JOINED_OUTLINES` in `scripts/data-config.mjs`), where the two are drawn apart, and are still not countries or regions of their own. CONTRIBUTING counts a change to how a region is drawn as a major change, so this is 2.0.0. **What moved**, exactly:
  - The outline (`path`) of `SO` and `CY` on `world`, `world-detail` and `world-1990` (the 1:110m world already had Somalia whole), and the outline of the one region on `countries/so` and `countries/cy`.
  - `SO`: `neighbors` is `["DJ", "ET", "KE"]` (was `["ET", "KE"]`) on all four maps; `centroid` is `[196.84, 299.16]` on `world` and `world-1990` (was `[196.49, 302.78]`), `[196.83, 299.1]` on `world-detail` (was `[196.43, 302.79]`) and `[355.07, 435.23]` on `countries/so` (was `[344.04, 530.69]`); the `bbox` of `countries/so` is `[0, 0, 754.85, 1000]` (was `[0, 0, 754.67, 1000]`).
  - `CY`: `bbox` is `[159.05, 212.58, 165.49, 216.04]` on `world` and `world-1990` (was `[159.05, 214.15, 163.9, 216.04]`), `[159.17, 212.61, 165.43, 216.05]` on `world-detail` (was `[159.17, 214.12, 164.03, 216.05]`); `centroid` is `[161.77, 214.55]` (was `[161.22, 214.99]`) on `world` and `world-1990` and `[161.72, 214.55]` (was `[161.13, 214.96]`) on `world-detail`. On `countries/cy` the island is taller by the north: the map is 1000 by 568.2 (was 1000 by 375.82), the `bbox` is `[0, 0, 1000, 568.2]` and the `centroid` `[411.27, 340.71]` (was `[392.68, 181.65]`).
  - `DJ`: `neighbors` is `["ER", "ET", "SO"]` (was `["ER", "ET"]`) on `world`, `world-detail`, `world-1990` and `countries/dj`; its outline, `bbox` and `centroid` are as they were.
  - The feature layers `features/country-so` and `features/country-cy` are drawn on the new canvas, so their shapes and points move with it: on Cyprus's map every feature is placed again on the taller map, and on Somalia's map the features shift by a fraction of a unit.
  - What did not move: the codes, names and groups of every region, the list of regions of every map, and every other country's outline. A seeded quiz asks about the same places, but its wrong answers are chosen with each place's centre and neighbours, so a round about Somalia, Djibouti, Cyprus or their neighbours can offer different choices.
  Tests: `src/joined-outlines.test.ts`.

### Changed

- **The Disputed areas guide gives every party's position and each side's own name for fifteen places** (English and Japanese). Each place has a section: the names each side uses in its own script (尖閣諸島 for Japan, 钓鱼岛 for China and 釣魚臺 for Taiwan; 竹島 for Japan and 독도 Dokdo for Korea; and the rest), who holds the place in practice, and one neutral line for each party, Russia, Israel and China included, with the UN's and ISO 3166's where they have spoken. Every line has a source (a government's or the UN's own document, or a standard reference), and the sources are named at the end. The name of the party whose view the map's default draws the place with comes first, and the others follow in the alphabetical order of their countries; the guide says so, and says that it is not a preference. The Senkaku Islands and Takeshima, which the guide only mentioned, now have rows of their own (15 places, were 13). For Northern Cyprus and Somaliland the guide says who holds them in practice and that the map draws them with Cyprus and Somalia. Tests: `src/disputed-docs.test.js`.
- The test deadlines are longer (15 s for the native tests, 60 s for the documentation's size measure), since the measure of about 590 entries sometimes ran out of 15 s on CI and the release waits for CI to be green.

## [1.19.0] - 2026-11-26

### Added

- **The world in 1990: `@johnmorrisdotca/chizu/world-1990`** (MODULES-1622). The world of 1 January 1990 on the world's own canvas, 154 countries: the Soviet Union (`SUHH`), Yugoslavia (`YUCS`) and Czechoslovakia (`CSHH`) are the union of today's countries along their shared borders (15, 7 and 2, so no new line is drawn), East Germany (`DDDE`) and West Germany (`DE`) and South Yemen (`YDYE`) and North Yemen (`YE`) the unions of today's regions (Natural Earth's 1:10m admin-1), keyed by the ISO 3166-3 codes kuni and hata know. Names in English and Japanese (kuni's for the ones ISO lists; 西ドイツ and 北イエメン written here), with kana readings; `neighbors` follow the new borders. Berlin is drawn whole with the east and the border between the Yemens is approximate (today's governorates), as docs/maps.md says. `WORLD_1990` is the default export of the entry; `world` is unchanged. Tests: `src/world-1990.test.ts`.
- **The United States Minor Outlying Islands, each place in a box: `divisions/um-islands`** (MODULES-1677). `countries/um` keeps only Palmyra, Kingman and Jarvis under the 9-degree rule. `@johnmorrisdotca/chizu/divisions/um-islands` (and `loadDivisions("um-islands")`; `DIVISIONS_CODES` has `UM-ISLANDS`) draws all nine places of ISO 3166-2:UM from Natural Earth's 1:10m map units: Johnston Atoll `67`, Midway `71`, Navassa `76`, Wake `79`, Baker `81`, Howland `84`, Jarvis `86`, Kingman Reef `89` and Palmyra Atoll `95`, each a region (`iso` `UM-67` and so on, names in English and Japanese from kuni) with an inset box of its own in a 3 by 3 grid, fitted to the box, so no two are at one scale. `countries/um` is unchanged. Like the dated maps it is beside the 33 countries' regions and not one of them, and it has no file in degrees and no features. The demo lists it under the country. Tests: `src/um-islands.test.ts`.

## [1.18.0] - 2026-11-26

### Added

- **A Disputed areas page, and a `disputed` flag on the regions** (MODULES-1612). [docs/guides/disputed-areas.md](./docs/guides/disputed-areas.md) (and its Japanese twin) lists 13 places whose status is disputed (Crimea and Sevastopol, the Northern Territories, Kashmir, Aksai Chin, Arunachal Pradesh, the Golan, Western Sahara, Northern Cyprus, Somaliland, Kosovo, Taiwan, Abkhazia and South Ossetia, Transnistria): Natural Earth's de facto rule, the UN or ISO position, and what chizu draws, with the code. Eight regions that are a place's own carry `disputed: true`, a one-line `disputedNote` and `disputedNoteJa` (new optional fields of `ChizuRegion`), on every map that draws them: `XK`, `TW` and `EH` on the world, the finer world and each one's own map; `UA-43` and `UA-40` on `divisions/ru`; `AR`, `JK` and `LA` on `divisions/in`. No outline, code or order changed. The demo's card says so beside the board. The page found that Somaliland and the north of Cyprus are missing from the 1:50m outlines (the finer world, Somalia's and Cyprus's own maps): filed as MODULES-1872, not changed here. The notes come from `DISPUTED_REGIONS` in `scripts/data-config/disputed.mjs`. Tests: `src/disputed.test.ts`, `e2e/views.demo.mjs`.
- **Points of view on disputed places** (MODULES-1614). `@johnmorrisdotca/chizu/views` has `CHIZU_VIEWS` (each view's name and note in English and Japanese, and the maps it changes), `loadView(id)` and `withView(map, view)`; `@johnmorrisdotca/chizu/views/<id>` is a view's changes. Two views: `ukr` draws Crimea and Sevastopol in Ukraine, as the UN General Assembly (resolution 68/262) and ISO 3166 have them, on the world, the finer world (`world-detail`), Ukraine's and Russia's own maps, and takes `UA-40` and `UA-43` off Russia's regions map; `jpn` draws the Northern Territories in Japan on the finer world and on Japan's and Russia's own maps (the 1:110m world is unchanged: the islands are too small to draw). `mountChizu` takes `view: "ukr" | "jpn" | null` (`ChizuViewId`), fetching the view as a chunk of its own, and `options.view` is the elements' host option. The default is as it was, Natural Earth's de facto lines, byte for byte: no map changed. A view moves pieces of the default outlines and changes nothing else; Natural Earth's point-of-view files (`ne_10m_admin_0_countries_ukr`, `_jpn`, pinned by SHA-256 in `scripts/data-config/views.mjs`) are only the ruler that says which pieces move, since they are made from another vintage of the data. Ukraine's and Japan's own maps get a larger canvas to hold what joins them, Russia's keep theirs. The demo has a "Point of view" row (`?view=ukr`). Guide: [docs/guides/points-of-view.md](./docs/guides/points-of-view.md). Tests: `src/views.test.ts`, `e2e/views.demo.mjs`.
- **`theme` and `keepSelection` on `mountChizu`, and the element's `mounted`** (MODULES-1864, for Kane's desk). `mountChizu` takes `theme` (`"auto"`, `"light"` or `"dark"`, type `ChizuTheme`): light or dark pins the map's palette, its buttons and its line whatever the page's own is, and `set({ theme })` changes it. `keepSelection: false` makes a press only call `onSelect` with the place's code, every time, and choose, tone and zoom to nothing. `<chizu-map>`, `<chizu-locator>` and `<chizu-quiz>` hand their `ChizuMount` to the page as `element.mounted` (null before the map is drawn), and `options.theme` and `options.keepSelection` are their host options (the `theme` attribute still wins). `onHover` and `onFocus`, the other part of the ticket, are in 1.13.0 (MODULES-1492). The palettes are the same CSS written once (`PALETTE_LIGHT`, `PALETTE_DARK` in `src/style.ts`), and the keys of a mounted map are in `src/mountKeys.ts`. Tests: `e2e/mount-options.demo.mjs`.

## [1.17.1] - 2026-11-26

- **The continents are written in one Japanese style, with no 大陸** (MODULES-1858). North America's `groupJa` was 北アメリカ大陸 (CLDR's name) while the other continents were アジア, アフリカ, ヨーロッパ, オセアニア and 南アメリカ. It is now 北アメリカ (きたあめりか) on the 59 countries and territories of the continent and in `CHIZU_CONTINENTS`, and UN M49's subregion Northern America, which kuni now calls 北部アメリカ (ほくぶあめりか) so the two are told apart, is that in `CHIZU_SUBREGIONS`. The data is built from kuni 1.17.2 (it was 1.6.0), so `scripts/data-config.mjs` reads that version and `GROUP_READINGS` has the readings. Test: `src/groups.test.ts`, which fails on the old data.

## [1.17.0] - 2026-11-19

### Added

- **`CHIZU_SOURCE` names the ONS** (MODULES-1676). Beside Natural Earth, `CHIZU_SOURCE.ons` names the Office for National Statistics (英国国家統計局) and quotes the attribution the Open Government Licence v3.0 requires, in the ONS's words: "Source: Office for National Statistics licensed under the Open Government Licence v.3.0" and "Contains OS data © Crown copyright and database right 2025". The same lines stay on the `gb-2025` map's `source` and in NOTICE.md. The guide "Load only the maps you need" says so in English and in Japanese.

## [1.16.1] - 2026-11-19

### Fixed

- **Vietnam's region groups** (MODULES-1675). Natural Earth 5.1.2's admin-1 file writes Thái Nguyên's region as `Ðông B?c` (Đông Bắc with two letters read as Latin-1 and one lost), and leaves six provinces with no region. The build now mends the garbled name and fills the blanks from Vietnam's Resolution 81/2023/QH15, in the spellings the file already uses: Thái Nguyên and Bắc Kạn are Đông Bắc (Northeast), Hưng Yên is Đồng Bằng Sông Hồng (Red River Delta), Quảng Nam is Nam Trung Bộ (South Central Coast), Đồng Nai is Đông Nam Bộ (Southeast), and Hậu Giang and Cần Thơ are đồng bằng sông Cửu Long (Mekong River Delta), lower case like the other eleven provinces of that group. Every province of both the 2025 and the earlier map now has a region.

## [1.16.0] - 2026-11-19

### Changed

- **Norway's regions are named as the 15 counties of 2024** (MODULES-1613). The shapes are still Natural Earth's pre-2020 counties, relabelled, not redrawn: Hedmark and Oppland are `Innlandet (Hedmark)` and `Innlandet (Oppland)` (`NO-34`), Aust- and Vest-Agder `Agder (...)` (`NO-42`), Hordaland and Sogn og Fjordane `Vestland (...)` (`NO-46`), Sør- and Nord-Trøndelag `Trøndelag (...)` (`NO-50`), with the county's name from kuni in English and Japanese and the old part in brackets, so no two regions share a name; their `code` and `iso` are unchanged. Svalbard and Bouvet Island are drawn as before but have `type` `territory`, so they are not counted as counties. The names come from `NAMED_AS_COUNTY_WITH_PART` and `TYPE_FIXES` in `scripts/data-config/names.mjs`; `src/data` is written again by `pnpm data`. Tests: `src/norway-names.test.js`.

## [1.15.0] - 2026-11-19

### Added

- **All five together, in numbers.** `DIVISIONS_CODES` and `DIVISIONS_GEO_CODES` have 35 entries (were 32): 33 countries, India among them, and two dated maps, `VN-2025` and `GB-2025`, beside `VN` and `GB`. `countries/<code>` has 253 countries (were 238) and `features/<map>` 286 maps (were 268). `pnpm data` reads 11 Natural Earth files pinned by SHA-256 (were 9) and the ONS's file; `pnpm data:ports` reads Natural Earth's ports and OurAirports.
- **Vietnam's 34 provinces and cities of 2025, as a map of their own: `divisions/vn-2025`** (MODULES-1615). Resolution 202/2025/QH15 of the National Assembly (passed 2025-06-12, Official Gazette issue 773+774; in force from 2025-07-01) merged the 63 into 34: 28 provinces and 6 cities (Huế a city since 2025-01-01, Resolution 175/2024/QH15). The build joins Natural Earth's 63 outlines along their shared borders into the 34 (`scripts/build-data/dissolve.mjs`, the table in `scripts/data-config/vietnam.mjs`), matching the old provinces on their ISO 3166-2 codes, since Natural Earth names VN-39, VN-53 and VN-66 after regions; it checks each union's area against its parts'. `loadDivisions("vn-2025")`, `DIVISIONS_CODES` (with `VN-2025`), `@johnmorrisdotca/chizu/divisions/vn-2025`, `divisions-geo/vn-2025` and `features/divisions-vn-2025`; `<chizu-map region="divisions-vn-2025">`; the demo lists it under Vietnam. **`divisions/vn` is unchanged** (the 63, byte for byte); it becomes the 34 in the next major version. The 11 units that were not merged keep their code and ISO code. Each of the 23 merged units keeps, as its `code`, the code of the old province whose name it took (Tuyên Quang `07`, made of Hà Giang `03` and Tuyên Quang `07`), and has no `iso`: ISO 3166-2:VN still lists the 63, so its codes are held until ISO updates, none is made up, and a figure keyed by ISO code does not colour them. Their names in English and Japanese are kuni's for that province; Huế is printed Huế. `type` is `province` or `city`. The seats are kuni's, matched to a merged unit by the code it kept. The guide "Load only the maps you need" says which map is current law. NOTICE.md credits both Resolutions. Tests: `src/vietnam.test.js`.
- **A map of its own for the fifteen ISO codes that had none** (MODULES-1617): Antarctica (`AQ`), the Caribbean Netherlands (`BQ`), Bouvet Island (`BV`), the Cocos Islands (`CC`), Christmas Island (`CX`), French Guiana (`GF`), Gibraltar (`GI`), Guadeloupe (`GP`), Martinique (`MQ`), Réunion (`RE`), Svalbard and Jan Mayen (`SJ`), the French Southern Lands (`TF`), Tokelau (`TK`), the US Minor Outlying Islands (`UM`) and Mayotte (`YT`). Each is cut from Natural Earth 5.1.2's admin-0 map units (two new files, pinned by SHA-256) or its admin-0 countries, at 1:50m or 1:10m by the usual 60,000 km² rule, so `countries/<code>` and `loadCountry` have 253 countries (were 238) and `CHIZU_COUNTRIES` lists them, with `onWorld: false`. The world, its quiz with or without the small states, `CHIZU_CONTINENTS` and `CHIZU_SUBREGIONS` are unchanged: Antarctica and the French Southern Lands are still off the world. Antarctica is centred on the South Pole with 0° up. The 9° rule keeps Kerguelen for `TF` and Palmyra, Kingman and Jarvis for `UM` (docs/maps.md). Brazil and Suriname now name French Guiana as a neighbour, and Spain Gibraltar.
- **India's 36 states and union territories** (MODULES-1620): `@johnmorrisdotca/chizu/divisions/in`, `loadDivisions("in")`, `loadDivisionsGeo("in")` and `features/divisions-in`, from Natural Earth 5.1.2's admin-1, which already has Ladakh and Jammu and Kashmir apart and Dadra and Nagar Haveli and Daman and Diu as one region (`IN-DH`). Four codes are the ones ISO 3166-2:IN has had since 2023-11-23 (`IN-OD`, `IN-CG`, `IN-TS`, `IN-UK`; the region's `code` stays Natural Earth's `OR`, `CT`, `TG`, `UT`). `type` is `state` for 28 and `union territory` for 8: Natural Earth has Himachal Pradesh wrong and Gujarat empty, which `TYPE_FIXES` in `scripts/data-config.mjs` corrects. The shapes are Natural Earth's de facto lines. The countries with regions are now 33, with 1,378 regions in all; their longitude-and-latitude files together are 1,016 kB gzipped, and the test's limit is 1.1 MB (it was 1.0 MB). The dated maps `vn-2025` and `gb-2025` are held to the 200 kB of any one file and are not in that total. Tests: `src/india.test.ts`.
- **`gb-2025`: the United Kingdom's councils of today, as a map of their own** (MODULES-1621). Natural Earth draws England's, Scotland's and Wales's councils as they were before the reforms of 2019 to 2023. `loadDivisions("gb-2025")` (`@johnmorrisdotca/chizu/divisions/gb-2025`, `divisions-geo/gb-2025`, `features/divisions-gb-2025`) draws all 207 from the Office for National Statistics' "Counties and Unitary Authorities (December 2025) Boundaries UK BGC" (Open Government Licence v3.0), pinned by SHA-256 like the Natural Earth files and simplified with shared borders kept one line: Cumberland and Westmorland and Furness (from Cumbria), North and West Northamptonshire, Bournemouth, Christchurch and Poole, and the unitary North Yorkshire, Somerset, Dorset and Buckinghamshire. Northern Ireland is drawn as on `gb` (Natural Earth's 26 districts of before 2015), pending a decision on Land and Property Services' terms. Cumberland and Westmorland and Furness, which ISO 3166-2 has not coded, have no `iso`, and their `code` is their ONS code (`E06000063`, `E06000064`); they and North and West Northamptonshire have no Japanese name until kuni has one. A region's `type` in England, Scotland and Wales is the ONS's kind (`unitary authority`, `metropolitan district`, `london borough`, `county`, `council area`). The map's `source` carries the ONS's two lines of attribution, and NOTICE.md says which shapes come from where. `DIVISIONS_CODES` and `DIVISIONS_GEO_CODES` list it as `GB-2025`; `<chizu-map region="divisions-gb-2025">` and the demo draw it. **`gb` is unchanged**, byte for byte; `gb-2025` takes its place at the next major release, since that drops `gb`'s codes `NTH`, `CMA`, `BMH` and `POL`. Tests: `src/gb-ons.test.js`.
- **Airports and harbours as map features** (MODULES-1580). `drawChizu` and `mountChizu` take `ports` (and `portOptions`: a `tier`, the `kinds`): an airport is a diamond and a harbour a ring, more of them as the window shows less ground (tier 1 across more than 3,000 km, 2 across more than 1,000 km, 3 below), the earlier in the list winning a crowded place, none printed (the name is the `<title>`). `@johnmorrisdotca/chizu/airports` is the 600 busiest airports by passengers a year (Wikidata, CC0; tiers end at the 150th, 300th and 600th), `@johnmorrisdotca/chizu/harbours` is Natural Earth's 1,081 ports (public domain) in its size order; both have English names and Japanese ones where Wikidata has a label (599 of 600 airports, 838 of 1,081 harbours) and a credit line in both languages. Each is its own entry with its own size in `docs/bundle-size.json` (149 kB and 157 kB minified), loaded only when imported. The engine has `placePorts`, `portsInTier`, `portTierFor` and `portName`; the drawing has `--cz-airport` and `--cz-harbour`. The data is written by `pnpm data:ports` from `scripts/data-wikidata-ports.json` (asked of Wikidata by `pnpm data:ports-wikidata`) and Natural Earth's `ne_10m_ports`, checked against a SHA-256, and is never made by `pnpm data`. [docs/ports.md](./docs/ports.md); `NOTICE.md` has each source and what its terms say.
- **Runways** (MODULES-1580). `drawChizu` and `mountChizu` take `runways`, and `@johnmorrisdotca/chizu/runways` is the open runways of 575 of the 600 airports (1,057), each from its two measured ends in degrees and its width in metres, from OurAirports (the Unlicense, taken at a pinned commit and checked by SHA-256; `NOTICE.md` records it). A runway is a line between its ends as wide on the ground as it is (never thinner than a hairline), drawn under the airport marks once it is at least 1.2% of the window's width long, so on a local map it lies where it does in a satellite picture. The engine has `runwaysSvg` and the types `ChizuRunway` and `ChizuRunways`; the drawing has `--cz-runway`; the entry is 47 kB as data and has its own size in `docs/bundle-size.json`. `pnpm data:ports` also makes `src/ports-data/runways.data.ts`.
- **Not in this change: the World Port Index.** NGA's page answered 503 on 2026-11-18, so its terms were not read and no file of it is used; a harbour's size is Natural Earth's rank.

### Changed

- The README's world-in-degrees paragraph and its "Where it comes from" opening are shorter, to make room under its size limit, and some of its detail has moved to the guides: the dated maps, each country's count of regions (docs/maps.md) and how each canvas is projected (docs/map-data.md).

## [1.14.0] - 2026-11-18

### Added

- **The world's 62 smallest countries, as dots, when asked for** (MODULES-1618). The flat world is 1:110m, which has no outline for Singapore, Malta, Bahrain, most of the Caribbean and most of the Pacific, so a world quiz never asked for them. `withSmallStates(WORLD)`, from the new entry `@johnmorrisdotca/chizu/small-states`, adds each as a small round region marked `small: true`, at the middle of its largest island or piece (read from the 1:50m outlines, put on the canvas at run time: no generated data changed), with its code, names, reading, continent and the countries it touches. Nothing adds them by itself: `WORLD` is still 173 regions, and `drawChizu`, `findQuestion` and `pickDistractors` are as before, so a seeded quiz asks the same questions for the same seed; give them `withSmallStates(WORLD)` for the dots, and a seed then gives different rounds. `mountChizu` takes `smallStates: true`, and `<chizu-map>` and `<chizu-quiz>` take `small-states` (off by default); they fetch the entry, as a chunk of its own, only when it is on. A quiz of Micronesia or Polynesia, which are all dots, works with them. The demo's quiz turns them on. Ashmore and Cartier, the Indian Ocean Territories and Siachen stay off. New: `ChizuRegion.small`, `ChizuMountOptions.smallStates`.

### Changed

- docs: the roadmap lists the outlines as longitude and latitude, cities on the maps and the `<chizu-map>` tag as shipped.
- **Siachen Glacier, Ashmore and Cartier Islands and the Indian Ocean Territories are no longer asked about in a quiz** (MODULES-1616). Natural Earth draws them as countries but they have no ISO 3166-1 code. `CHIZU_COUNTRIES` has a new field `kind`, `"country"` or `"territory-part"` (type `ChizuPlaceKind`); `KAS`, `ATC` and `IOA` are `"territory-part"`, every other place, Kosovo (`XK`) included, `"country"`. Their country maps keep their shapes and are drawn as before, and their region has `territoryPart: true`; `findQuestion` returns null for such a region and `pickDistractors` never offers it. `CHIZU_CONTINENTS` no longer lists the three (Asia 51 and Oceania 25, were 53 and 26); a country's `group` is unchanged. The build (`TERRITORY_PARTS` in `scripts/data-config.mjs`) stops if the places kuni has no code for are not exactly those three. The demo's quiz leaves them out. Tests: `src/territory-parts.test.ts`.

## [1.13.1] - 2026-11-18

### Changed

- **The README and the docs home read as a world package** (MODULES-1593). The opening, "Who it is for" and "Features" lead with the world and its 238 countries, then the regions of 32 countries with their counts from the data, and every feature has a short example the README check runs. They say plainly that names are English and Japanese today and that Spanish, German and Chinese are planned, not started. The docs home's one-line pitch says the same, in both languages. `docs/roadmap.md` lists the planned names. The two examples "Names pasted from a spreadsheet" and "Pin a member's town on the world" moved into Features as shorter ones, to keep the README under its size limit.

## [1.13.0] - 2026-11-17

### Added

- **`onHover` and `onFocus` for a place** (MODULES-1492, for hata's world map, MODULES-1430). `mountChizu` takes `onHover(code | null)` (a mouse or pen resting on a region or feature; null on leaving it or the map, and while a button is held to drag; never from a finger) and `onFocus(code | null)` (the keyboard reached a place). `<chizu-map>` sends `chizu-hover` and `chizu-focus` with `detail` `{ region, code }`. The regions stay out of the tab order: the map is the one tab stop, and with it focused Shift and an arrow key move the focus to the nearest place in that direction, Enter or Space presses it, Escape gives the focus back (the bare arrow keys still move the map). The focused place is outlined. The demo names the place at the pointer or under the keyboard when exploring (not in a quiz).

## [1.12.0] - 2026-11-14

### Added

- **The regions and the 1:50m world as longitude and latitude, for a globe** (MODULES-1142). `@johnmorrisdotca/chizu/divisions-geo/<code>` is each of the 32 countries' regions (Natural Earth admin-1 at 1:10m) as a GeoJSON `FeatureCollection` in WGS84 `[longitude, latitude]` degrees, no projection and no boxes, with `code` (the same as in `divisions/<code>`), `iso`, `name` and `nameJa`; `@johnmorrisdotca/chizu/divisions-geo` has `DIVISIONS_GEO_CODES` and `loadDivisionsGeo(code)`, one dynamic import for each country, so a page pays only for the countries it loads (and a page that imports none pays nothing); `@johnmorrisdotca/chizu/world-geo-detail` is the 1:50m world, 242 features (the 177 of `world-geo` with the same properties and the smaller ones the 1:110m file leaves off), as the default export and `WORLD_GEO_DETAIL`. Points are rounded to 0.01 degree and the lines simplified to 0.7 km (regions) and 0.3 km (world); the border two regions share is cut out and simplified once, so both have the same points on it. Packed and gzipped: each country 4 to 172 kB (Russia the largest), the 32 together 970 kB, the world 400 kB, the data a `JSON.parse` string; the tests hold them under 1.0 MB in all, 200 kB for any country and 0.45 MB. Types: `ChizuGeoCollection`, `ChizuGeoFeature`, `ChizuGeoProperties`. Natural Earth, public domain, from the same cached files as the rest (`pnpm data`; nothing new is fetched). Tests: `src/divisions-geo.test.ts`, `src/world-geo-detail.test.ts`, `src/geo-simplify.test.ts`, `src/geo-size.test.js`.

### Changed

- The must-have check is kazoku-ui's check-standard 2026-11-11b (`scripts/check-standard.mjs`, copied unchanged, its new hash recorded in `src/standard.test.js`). Its new item, `playwright-image`, holds CI's Playwright image to the version `pnpm-lock.yaml` pins for `@playwright/test`; here both are 1.63.0.
- **Every demo page says what it is and credits its data** (kazoku-ui's page frame, check-standard 2026-11-11). The demo and the embed builder each have a header line ("Chizu 地図: embed builder", with a way home) and a credit line above the footer (the outlines and features' names from Natural Earth, the countries' names from kuni and Wikidata, and a link to `NOTICE.md`), in English and Japanese, and a title of their own made from the same words. Each embed page has the small credit line in its corner. The builder's panel credit says the same.
- **The builder's code is in the family's embed panel** (kazoku-ui 0.38, family template 2026-11-11). The nine tabs, Copy, "Copy a link to this setup" and "Start again" are all kept, and the panel adds a link that opens the embed page with the choices, the embed guide in the page's language, and the credit for the outlines (Natural Earth) and the names (kuni). The tab chosen stays in the address.

## [1.11.0] - 2026-11-11

### Added

- **Overlays from latitude and longitude** (`overlays` in `drawChizu`, `mountChizu` and `<chizu-map>`'s options): a `line` through points, unbroken across the date line (each step the short way round); a `mark` at a point with an optional label; an `area` filled from a ring (the night side), its longitudes continuous. Widths and sizes are in pixels, so a 240 by 120 inset reads well. `map.set({ overlays })` on a mounted map, and the `overlays` property of `<chizu-map>`, draw only them again, not the land, and keep the zoom and the window; setting the element's `options` builds the map again. `overlaysSvg` draws them on their own. Chizu knows nothing of what they mean: it draws the numbers it is handed.

## [1.10.0] - 2026-11-11

### Added

- **A Cities switch in the embed builder** (map maker): the preview names kuni's cities, the module, React, Vue, Svelte and Angular code imports `loadKuniCities` from `@johnmorrisdotca/chizu/cities` with kuni's install line, the element code takes them from the CDN, and the iframe and link add `cities=1`, which the embed page reads.

## [1.9.1] - 2026-11-11

### Changed

- **City names in Japanese are the short form a map prints** where the list gives one (`name.jaShort`, from kuni 1.6.3): 東京 for 東京都, 大阪 for 大阪市, 札幌 for 札幌市. The full name stays as the dot's title. `ChizuCity.name` takes `jaShort`.

## [1.9.0] - 2026-11-11

### Added

- **City names on the map.** `drawChizu` takes `cities`: a dot and a name for each city a window has room for, more as it shows less ground (five million people and up on the whole world, down to 15,000 at 400 km across), the most populous first, each name right of its dot, else left, above or below, and a city left out when no side is free, so no city name covers another city's name or dot (they are not kept clear of the regions' names, the features' names or the callouts). English or Japanese. A map of one country alone names only its own cities; a map of a country's regions names none. Off by default: a map drawn without `cities` is unchanged. `mountChizu` and `<chizu-map>`'s `options` take `cities` too (a list, or a function called once), and `placeCities`, `cityPopulationFloor` and `windowKilometres` give the choices without drawing. Guide: docs/guides/city-names.md.
- **`@johnmorrisdotca/chizu/cities`**: `loadKuniCities` gives kuni's cities (every capital and every city of 100,000 or more by default) for the layer. kuni 1.6.0 or later is an optional peer, needed only by this entry.
- **The demo** has a Cities switch beside Features, kept in the address as `cities=on`.

### Changed

- The data build reads kuni 1.6.0 (from 1.1.0). No name, code or outline changes.

## [1.8.0] - 2026-11-04

### Changed

- **The wheel zooms the map.** The wheel over a mounted map now zooms it a step about the pointer, as a pinch (Ctrl or Command and the wheel) did; before, the wheel alone scrolled the page. With the pointer anywhere else the page scrolls, and a wheel that starts while the zoom is already at its end scrolls the page too, so the page is never trapped. A sideways swipe, or Shift and the wheel, is left to the page. The Help line for a screen reader (English and Japanese) says that the wheel zooms.
- Biome reports no warnings (the Help test reads the line under an option row with an optional chain); nothing a user of the package sees has changed.
- Source files over 500 lines are split by what they do (the mounted map, the outlines, the callouts, the data build scripts and the local-map tests), with the same exports and the same data: `pnpm data` writes the same files. `pnpm check` now runs `scripts/check-max-lines.mjs`, which fails a file over 500 lines.
- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

## [1.7.0] - 2026-11-02

The package is unchanged; the demo, the documentation and the release tooling follow the family.

### Added

- Usage, written and tested: `examples/` holds every way of using the package (a script tag from jsDelivr and unpkg, Vite, webpack, React with a server render, Vue, Svelte, Angular, an iframe of the embed page, TypeScript, Node), and `pnpm test:usage` builds or runs each against the package as npm packs it and opens the pages in a browser; CI runs it. Four new guides (plain HTML and CDNs, Vite and webpack, React, Vue, Svelte and Angular, TypeScript and Node) and an iframe section in the embed guide, each with its Japanese twin and holding the tested files word for word. `docs/roadmap.md` (moved out of the README, which is near npm's size limit).
- `scripts/check-standard.mjs`, kazoku-ui's must-have list for a package, and `src/standard.test.js`; `AGENTS.md` from the family template.
- `demo/index.html`: the demo page is now a file (the family's header and footer are still put in by `scripts/site.mjs`).

### Changed

- The demo, the builder, the API reference and the documentation use the family's shared language picker and theme switch (kazoku-ui 0.10.0, built into `kazoku-parts.js`) in place of the old language buttons. The family files are the template of 2026-11-02b (33 packages), and the documentation generator is `2026-11-02-kazoku-header`.
- The Release workflow makes the GitHub release page again (`github-release: true`; its notes are the CHANGELOG's), keeping the `ci-green` check.

## [1.6.1] - 2026-11-02

Tooling and tests only: nothing in the package changes.

### Changed

- The Release workflow refuses to run unless the CI workflow has succeeded on the commit it was started on (the `ci-green` job; it showed itself needed when 1.5.1 was published while CI's data check was failing). It now calls kazoku-ui's shared `reusable-release.yml` (pinned to v0.7.3) with this package's check, as senshu-jerseys, dougu-sports and meigen-sports do; the trusted-publisher entry on npmjs.com still names `release.yml`.
- The Release workflow no longer makes a GitHub release or attaches the tarball: nothing is made on GitHub but the tag.
- The size test (`src/docs-site.test.js`) compares the minified bytes exactly and the gzip bytes within 4 percent: a Mac's zlib gives gzip sizes up to 3.3 percent away from the CI runner's for the same input, so the test used to fail on an untouched checkout.
- Documented: `pnpm data` writes `world-geo.data.ts` unformatted on purpose (formatted it would be about 13,000 lines, larger on disk and in the bundle) in `scripts/build-data.mjs` and `docs/maps.md`.

## [1.6.0] - 2026-11-02

### Added

- `@johnmorrisdotca/chizu/world-geo`: the world as unprojected longitude/latitude GeoJSON (WGS84, `[longitude, latitude]` in degrees, rings whole through the date line and to the poles), for an orthographic globe or another spherical projection. It holds all 177 features of Natural Earth 5.1.2's 1:110m countries: the flat `world`'s 173, and the four it leaves out (Antarctica, the French Southern Lands, Northern Cyprus and Somaliland), so a globe loses nothing. Each feature has `code`, `iso3`, `name` (English) and `nameJa` (Japanese; kuni's, and Natural Earth's for the two places kuni lacks), plus `group` and `groupJa`; the collection has a `source`. No runtime dependency. 166 kB minified, 44 kB gzipped. The existing projected `world` export is unchanged.

### Fixed

- `pnpm data` now makes the committed maps byte for byte: it formats the tables the way the repository keeps them (the project's Biome settings leave `*.data.ts` out, so the writer applies them itself), and CI's data check, which had failed since the formatting commit of 1.5.1, passes.

## [1.5.1] - 2026-10-31

### Changed

- Biome replaces ESLint as the formatter and linter, with the family's shared settings in `scripts/biome-family.json`; `pnpm lint` checks formatting too, and `pnpm format` applies it. The code is formatted once to 120 columns. Nothing a user of the package sees has changed.
- TypeScript targets ES2022, treats an indexed read as possibly missing, and refuses switch fallthrough and unmarked overrides.
- `pnpm check` also holds every source file to at most 500 lines of code (`scripts/check-size.mjs`; blank lines, comments, tests and data files are not counted). The generated maps, feature layers and country table are `*.data.ts`, and the custom element's shared base is `element-base.ts`.

### Fixed

- The issue chooser's security link shows again: an unquoted colon had made `.github/ISSUE_TEMPLATE/config.yml` invalid YAML.

## [1.5.0] - 2026-10-14

Nothing exported has been removed or renamed, no type has lost a field, and every map drawn before is byte for byte as it was. Besides the city scale, the map, locator and quiz are custom elements with the family's standard embed attributes and a shared builder, and the package has an English and Japanese documentation site with a checked example for every export.

### Added

- **The city scale: `localMap` and `drawLocal`.** A map of a city or a single venue, past the 10× step and Natural Earth's kilometre, from GeoJSON and pictures the caller passes in. Nothing is fetched and no map data is added. A transverse Mercator on the WGS 84 ellipsoid centred on the place (Krüger's series, closed-form both ways, conformal) is the projection: a canvas unit is a stated `metresPerUnit` metres, and two points up to 50 km apart are within 0.5% of Vincenty's geodesic (in practice 0.02%). `ChizuProjection` gains `{ kind: "local" }` and `ChizuMap.kind` gains `"local"`, so `projectPoint`, `unprojectPoint` and every function of the engine (framing, zoom, `layoutCallouts`) take a local map; its polygons are its `regions`. See docs/city.md.
  - GeoJSON of Points, LineStrings, Polygons, their Multi forms and GeometryCollections, painted in the order given, with a look by `properties.kind` (`water`, `building`, `green`, `pitch`, `road`), by class or by id (`styles`: fill, stroke, a colour for the dark look, width in pixels or in metres, opacity, classes and custom properties of your own), tones, names in English and Japanese, and the callout placer. A shape that cannot be drawn is named in `problems`.
  - **A picture at a place**: SVG scaled to real metres, turned to a bearing from true north (less the grid's convergence there) about an anchor, cleaned of script, style sheets, images and outside references.
  - **Credits and a scale bar.** The caller's credit lines are printed, after Chizu's own Natural Earth line with `naturalEarth: true`, and a scale bar in metres; callouts keep out of that corner.
  - **The hand-over from a country's map**: `mapBoxMetres`, `localCanvasFromBox` and `mapBoxFromLocal`, plus `groundDistance` and `localConvergence`. `CHIZU_LOCAL_STYLE` is the look, in light and dark. The demo has a City scale section with a made-up ground (not OpenStreetMap data).
  - Two new words in `CHIZU_STRINGS`: `localMap` (Map of the area, {size} across: 周辺の地図、幅{size}) and `creditNaturalEarth` (Map data: Natural Earth, public domain: 地図データ：Natural Earth（パブリックドメイン）).
- Add bilingual documentation, checked public examples, paired guides, local search and machine-readable pages. Name the existing map/feature wildcard imports explicitly for reference discovery.
- Reconcile map embeds with released per-region colors, native selection/view callbacks and the capital/feature naming fixes.
- Add map, locator and seeded quiz elements, a shared embed builder and validated storage-free iframe pages.
- Support named water and capitals, coordinate pins, code-keyed figures and keyboard selection, with reflected properties and JSON-safe native events.
- Add per-place colours and capital-marker switches to map/locator embeds, the shared builder and validated frame links. Native SDK drawing defaults and quiz question pools are unchanged.
- Share a package-independent embed builder for option controls, preview adapters, code tabs and shareable links.

### Changed

- The numbered circles of a drawing are written by one function (`drawCallouts.ts`) that `drawChizu` and `drawLocal` share; `drawChizu`'s output is unchanged.
- README: the notes on Japan's and the countries' maps moved to docs/maps.md, to keep the README within npm's limit (it was 162 characters over).
- The API link in the header reads "API" in English, so that the header takes the same number of rows in English and in Japanese on a phone, as the demo's test of a language change asks.
- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Keep complete resource catalogues on the documentation entry index and the active resource beside core navigation; render valid default imports in HTML and Markdown.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.


## [1.4.0] - 2026-10-09

### Added

- **`featureKindOf(feature, language)`**: a feature's kind in words, with a word of its own in one country where the language has one. A region's seat is a 県庁所在地 (Prefectural capital) on a map of Japan's prefectures and a 行政の中心地 (Seat of government) elsewhere; the words are `kind.seat.JP` in `CHIZU_STRINGS`, and any `kind.<kind>.<COUNTRY>` is read the same way. The drawing's screen-reader labels and the demo use it.
- **Alaska's and Hawaii's capitals** (Juneau and Honolulu) are drawn inside their boxes on the United States map, each projected by its own state's projection as the state is. Juneau is written in the build because kuni has no capital for Alaska. The United States' features file now has 50 seats.
- **docs/upstream-name-issues.md** lists the names and facts that look wrong in the sources (港龍崗日, エルティシ川, the Canadian Shield as tundra, Alaska's missing capital) for fixing upstream, and says why a lagoon is 潟湖.

## [1.3.0] - 2026-10-09

### Added

- **A colour for each region.** `drawChizu` and `mountChizu` take `colors`, a colour by region code (`{ JP: "#2f6b4f", GB: "#8a3b3b" }`), for two or more places that must be told apart. A hex colour, a CSS colour name, `rgb()`, `hsl()` or `var(--name)` is the land's fill (over its tone's); any other text is ignored, so nothing from an address or a form can end the attribute. A region with a colour carries `data-color` and `--cz-color`; a map drawn without `colors` is byte for byte as before. `isChizuColour(text)` in `/draw` says whether a value will be drawn. See docs/colours.md, which also says how to show or hide the capitals' marks (the `capitals` feature, off until chosen).
- **The demo's lists also download as a Markdown table and as SQL**, beside CSV, JSON and text: the places, the features, a quiz round's results, the callouts' list and the figures. The Markdown is a GitHub table (`|` escaped, a line break `<br>`); the SQL is a `CREATE TABLE` and an `INSERT` a row, with double-quoted names, single-quoted text and NULL for what is missing, and runs in SQLite, PostgreSQL and MySQL (MySQL needs `ANSI_QUOTES` and `NO_BACKSLASH_ESCAPES`, which the file's second line says). The writers are `demo/downloads.js`, the same file in kuni, chizu and hata, held to one hash and tested by loading the SQL into SQLite.

## [1.2.0] - 2026-10-09

Nothing exported has been removed or renamed, and a map drawn without the new `features` option is drawn byte for byte as before. Names have changed where kuni 1.1.0 changed them: every change is listed below.

### Added

- **Seas, lakes, rivers, landforms, peaks and capitals: named features for every map.** `loadFeatures(mapId)` in `/load` (and `@johnmorrisdotca/chizu/features/<map>`, `FEATURE_MAPS`) gives a map's features on its own canvas: oceans, seas, gulfs, bays, straits, channels, sounds, fjords, inlets, lagoons and reefs from Natural Earth's marine areas; lakes and reservoirs; rivers; deserts, mountain ranges, plateaus, plains, peninsulas and the other landforms; peaks with their heights; and, from kuni 1.1.0's `/facts` and `/subdivision-facts`, each country's capital and, on a map of a country's regions, each region's seat (Naha drawn in Okinawa's box). The world has the top of each list (50 seas, 24 lakes, 47 rivers, 25 landforms, 22 peaks, 173 capitals); a country has the seas on its coast and the water, landforms and peaks on its land (Japan's prefectures: the Sea of Japan, the Seto Inland Sea, the Tsugaru Strait and seven more seas and straits, Lake Biwa, the Ishikari, Tone and Mogami Rivers, Mount Fuji and seven more peaks, Tokyo and 46 seats). 268 maps have a file, the world's 203 kB (66 kB gzipped) and Japan's 29 kB; none is in the default world import. Every feature has a stable `code` (its Wikidata item where it has one: `Q5484`, the Caspian Sea), a `kind` and `group`, English and Japanese names and a reading in kana where known, its rank, a box, a point for its name, the angle a river's name runs at, and the water it touches. Japanese names are Natural Earth's, else Wikidata's (CC0), else absent; rivers, which Natural Earth gives no Wikidata item, are matched to Wikidata by name and place. docs/features.md in the repository has the counts, the sources and what Natural Earth leaves out (Tokyo Bay and the Shinano River are not in its 1:10m data).
- **Drawn on request.** `drawChizu` and `mountChizu` take `features` (`["water"]`, `["all"]`, a group such as `["lakes", "peaks"]` or a kind such as `["strait"]`, default none) and `featureLayer` (`mountChizu` also takes `loadFeatures` itself, and fetches each map's layer when it is first wanted). Seas are drawn under the land in the sea's own colour, darker under the pointer and blue when chosen; lakes and rivers on it, a river's width by its rank and the same on the screen at every zoom; landforms only by name until chosen; peaks as triangles and capitals as dots. Names are placed so that no two overlap: italic for water, along the river for a river, centred in a sea and kept off a map's boxes. `featureLabels: false` draws none. A feature takes a tone by its code in `tones`, like a region, and a toned feature is drawn though its group is off. New colours `--cz-marine`, `--cz-water`, `--cz-water-ink`, `--cz-feature-line` and `--cz-feature-selected`.
- **Chosen, searched, asked about and numbered.** A mounted map's `select`, `show` and `selected` take a feature's code as a region's, a press on a sea or a lake chooses it, and `featureLayer()` gives the layer it has. `findFeatures(features, typed)` finds features by English, Japanese or kana, best first. `featureMap(map, layer, choices)` makes a layer a map of its own, so `focusBox`, `zoomToFit`, `findQuestion` ("which river is this?"), `pickDistractors` and `placesFromText` work on features. `layoutCallouts` takes `features`, and numbers a feature from where its name goes. `featuresShown`, `featureChosen`, `featureKindName`, `CHIZU_FEATURE_GROUPS`, `CHIZU_FEATURE_KINDS` and the types `ChizuFeature`, `ChizuFeatureLayer`, `ChizuFeatureKind`, `ChizuFeatureGroup` and `ChizuFeatureChoice`. `CHIZU_STRINGS` has each kind's name (`kind.strait`: Strait, 海峡) and `feature`.
- **The demo** has a Features switch (off, water, capitals, everything), a search for seas, lakes, rivers and mountains with a list that keeps one height and a card for the one chosen, a "Find the water" quiz (the water drawn with no names on it), and the map's features to download as CSV, JSON or text.

### Changed

- **kuni 1.1.0** (from 1.0.0). Every name, continent and correction Chizu kept in place of kuni's is now kuni's own, and the tables that kept them are empty (docs/names.md). What a map prints differs in these places:
  - `CG` English Republic of the Congo → Congo (on the world, Congo's own map and `CHIZU_COUNTRIES`).
  - Continents, by UN M49: `GS` South Georgia & South Sandwich Islands Antarctica → South America; `HM` Heard & McDonald Islands Antarctica → Oceania; `IO` British Indian Ocean Territory Asia → Africa. `CHIZU_CONTINENTS`' Antarctica now holds none of the countries drawn. Russia stays in Europe and Cyprus and Timor-Leste in Asia, now as kuni has them.
  - Russia's regions, in English: `AL` Altai → Altai Republic; `BU` Republic of Buryatia → Buryatia; `CE` Chechen Republic → Chechnya; `CU` Chuvash Republic → Chuvashia; `KC` Karachay-Cherkess → Karachay-Cherkessia; `KO` Komi → Komi Republic; `UD` Udmurt Republic → Udmurtia.
  - The Philippines' `COM` in Japanese ダバオ・デ・オロ → ダバオ・デ・オロ州.
  - **Norway's counties have ISO codes**: Natural Earth draws them as they were before the 2020 reform, and each now carries the code of the county of 2024 it lies in (Østfold `NO-31`, Akershus `NO-32`, Buskerud `NO-33`, Hedmark and Oppland `NO-34`, Vestfold `NO-39`, Telemark `NO-40`, Aust- and Vest-Agder `NO-42`, Hordaland and Sogn og Fjordane `NO-46`, Sør- and Nord-Trøndelag `NO-50`, Troms `NO-55`, Finnmark `NO-56`): 1,335 of the 1,342 regions have a code, up from 1,320.
  - Japan's eight regions are kuni's grouping `jp-regions-8`; Kinki's `groupAliases` gain "Kansai region".
  - Peterborough, Marlborough, Chiayi County and City, Bogotá, Davao de Oro (in English) and Cần Thơ print as before: kuni now has the names Chizu kept.
- The README's framework recipes (React, Vue, Svelte, Angular) moved to docs/frameworks.md in the repository, to keep the README within npm's limit.

## [1.1.0] - 2026-10-09

Nothing exported has been removed or renamed, and no type has lost a field. Names have changed, because they now come from kuni 国: every change is listed below.

### Added

- **Japan's 47 prefectures**, `@johnmorrisdotca/chizu/divisions/jp` and `loadDivisions("jp")`, from Natural Earth's admin-1 file at 1:10m (186 kB built, between Germany's 203 kB and South Korea's 66 kB). Codes are the prefecture numbers, `"1"` (Hokkaidō) to `"47"` (Okinawa); names in English and Japanese and readings in kana (東京都, とうきょうと) are kuni's; `group` is the region a Japanese school teaches (Hokkaido, Tohoku, Kanto, Chubu, Kinki, Chugoku, Shikoku, Kyushu); `type` is `prefecture`, `metropolis`, `urban prefecture` or `circuit`. The mainland is drawn in Mercator 1,000 across; the islands far from it are drawn in boxes, each holding its own part of the sea at a size it can be seen at: Okinawa's main islands large in the Sea of Japan with the Sakishima and Daito Islands beside them, Kagoshima's Tokara and Amami Islands north-east of them, and Tokyo's Ogasawara Islands, Volcano Islands and Minamitorishima at the bottom right. Natural Earth draws the Amami Islands inside Okinawa; the build gives them back to Kagoshima. Kinki (近畿地方) carries its other name, Kansai (関西), in `groupAliases`.
- **`iso` on every region of a country**: its ISO 3166-2 code in full (`JP-13`, `CA-ON`, `US-TX`), from kuni at build time, on 1,320 of the 1,342 regions. Where Natural Earth's code is out of date the build uses the current one (`FR-75C` for Paris, `PL-24` for Silesia, `MX-CMX`, `TW-NWT`); where Natural Earth draws one ISO subdivision as several regions, each carries the code of the one it lies in (County Dublin's four councils are `IE-D`). The 22 regions with no code are listed with the reason in `docs/iso-codes.md` in the repository; a test holds every region to a code or a reason. `code` is unchanged.
- `CHIZU_SOURCE.names`: kuni's package name, version and licence, beside Natural Earth's.
- **Continents and other groups.** `CHIZU_CONTINENTS` and `CHIZU_SUBREGIONS` in `/names`: kuni's seven continents (UN M49 by way of CLDR, the Americas as two) and the twenty-two UN M49 subregions, each with its English and Japanese names, reading and countries; every country is in exactly one continent. In the engine, `regionGroups(map)` lists a map's own groups (the continents on the world, Japan's eight regions, Canada's five, the Census regions of the United States); `groupMap(map, codes)` cuts a map down to a group, so a quiz or a callout sheet stays within it; `groupBox(map, codes, aspect)` frames a group, each member on its mainland; `groupTones(map, codes)` fades the rest. Any list of codes is a group, so a grouping kuni does not yet keep (the EU, the G7) is passed in. The type `ChizuGroup`.
- `groupJa` on a region: its group in Japanese (アジア, 関東地方, 南部); `groupAliases`, other names its group goes by (Kansai and 関西 for Kinki), also on `ChizuGroup` as `aliases`.
- **A region may be drawn in several boxes.** `ChizuInset.within` gives a box the region's pieces that lie in one part of the canvas, so a region scattered over a wide sea is drawn as a few boxes, each filled by its own islands; `insetsFor(map, code)` lists a region's boxes and `insetHoldsWhole(inset)` says whether one holds it whole. `mapRegionPieces` and the framing functions take every box a region has. Okinawa is three boxes, Tokyo's far islands three.
- `unnamed` on a region: a piece the map draws but does not name (Natural Earth's 38 km² of the Yamal coast on Russia's map, which has no name or code). It is drawn, so the coast has no hole, but `findQuestion` and `pickDistractors` never ask about it or offer it, and `regionGroups` leaves it out.
- **`loadWorldDetail()`** in `/load`: the world drawn finer, the same 173 countries on the same canvas and in the same projection, from Natural Earth's 1:50m outlines (1.3 MB, fetched only when asked for). `mountChizu` takes it as `detail` (a map, or a function that loads one) and draws it from `detailFrom` in (default 4×), so the coasts stay smooth at the deeper zoom steps; framing, choosing and callouts keep to the world itself. A detail is drawn only when its `id` is the map's with `-detail` after it.
- **The demo** opens on Japan's prefectures, and adds: a part of the map to look at (a continent or UN subregion of the world, one of a country's regions such as Japan's Kanto); four kinds of quiz question (pick the name, type the name in English or Japanese, type the reading in kana, find the place on the map), in rounds of ten made from a seed, so a shared link asks the same ten, with a streak and a best streak; the round's results, the list of places, the numbered list of callouts and the coloured figures to download as CSV, JSON or text, and the map and a printable callout sheet as SVG or PNG; a Colour mode that shades the map from pasted figures in five steps, or by part; a card for the chosen place that keeps one height, showing the map's parts to press when nothing is chosen; and the code for the map as it is, to copy. All of it runs in the browser.
- **An `@example` on every export of every entry point**, shown on the API reference page. `pnpm test:readme` type-checks and runs each one and compares what it prints with the comment that ends it; `pnpm check` fails on an export without one.

### Changed

- **The countries' names, short names, readings, continents and three-letter codes are kuni's** (`@johnmorrisdotca/kuni` 1.0.0, whose names are Unicode CLDR's and Wikidata's), read by `scripts/build-data.mjs` at build time, so Chizu and kuni never name a country two ways. kuni is a development dependency of the build script only: the package imports nothing at run time and still depends on nothing. NOTICE.md carries the Unicode licence. The three places Natural Earth draws that have no ISO code (Ashmore and Cartier Islands, the Indian Ocean Territories, the Siachen Glacier) keep Natural Earth's names, and now have readings.
- `nameShortJa` is now only kuni's everyday short name where it differs from the name: 中国, 韓国, 北朝鮮, 台湾, タイ, モンゴル and 南アフリカ are now the `nameJa` itself, so `nameShortJa` is gone from them and what `nameOf(…, "ja")` shows is unchanged. The United Kingdom keeps イギリス, not CLDR's written abbreviation 英国.
- Continents are kuni's (UN M49 by way of CLDR), so the islands Natural Earth put in "Seven seas (open ocean)" are in Africa, Asia or Antarctica. Russia stays in Europe and Cyprus and Timor-Leste in Asia, as UN M49 has them, where kuni 1.0.0 departs from it.
- **The name a map prints is kuni's short English name** where it has one (Bosnia, Hong Kong, Macao, Myanmar, Palestine, Pitcairn, Cocos Islands), but for the United States and the United Kingdom, whose short forms are the abbreviations US and UK; where kuni has only a name made for a list, Chizu writes one of its own: DR Congo (コンゴ民主共和国) for "Congo - Kinshasa", Republic of the Congo (コンゴ共和国) for "Congo - Brazzaville", ミャンマー for ミャンマー (ビルマ), ココス諸島 for ココス(キーリング)諸島. `docs/names.md` in the repository lists every name the map prints that is not kuni's, with the reason, for kuni to take over.
- **A region that is exactly one ISO subdivision takes kuni's names**, except where kuni 1.0.0's are wrong or read worse on a map, where Natural Earth's are kept (listed in `scripts/data-config.mjs` with the reason). This corrects regions Natural Earth had misnamed: on the United Kingdom's map Wirral was a second "Halton" and St Helens was "Merseyside"; on Italy's, Genoa was "Liguria" and South Tyrol "Trentino-South Tyrol"; on Vietnam's, three provinces carried the names of larger regions; on Russia's, Altai Krai was a second "Altai Republic".
- **No two regions of one map share a name**, in English or in Japanese (a test holds it): Cork City, Galway City, Limerick City and Waterford City beside their counties, North and South Tipperary, Chiayi City and County, Hsinchu County, Buenos Aires Province, the Lima Region, Moscow Province, Washington DC.
- **Zoom goes to 10×**: `MAP_ZOOM_LEVELS` is `[1, 2, …, 10]`, whole steps, and `MapZoom` is 1 to 10. `zoomToFit` and `focusRegionFit` fit a small place closer (Luxembourg and Qatar on the world, a city prefecture or a ward now at 10×). The first step is still 1× and the last the deepest, so code that reads `MAP_ZOOM_LEVELS[0]` and the last element for its buttons follows the new ladder; code that listed the five values by hand, or switched over every `MapZoom`, should read the array instead. The lines of the drawing keep their width on the screen at every step (`vector-effect: non-scaling-stroke`), and labels and callouts are sized from the window, so neither grows with the zoom.
- Canada's regions are grouped in its five regions (Atlantic, Central, Prairies, West Coast, North) in place of Natural Earth's three (Eastern, Western and Northern Canada), with their Japanese names.
- Framing a region whose outlying islands are drawn in a box (`regionBox`, `regionCentre`, `zoomToFit`) frames the part left in place, not the box: Tokyo is framed on Tokyo and the Izu Islands, not on Ogasawara's box. No map had such a region before Japan.

#### Every name that changed

Against 1.0.2. The English is the name the map prints.

- **Countries** (`CHIZU_COUNTRIES`, the world and each country alone, which agree): 66 countries.

  - `AG` English Antigua and Barb. → Antigua & Barbuda
  - `AS` Japanese アメリカ領サモア → 米領サモア; reading none → べいりょうさもあ
  - `ATC` reading none → あしゅもあかるてぃえしょとう
  - `AX` English Åland → Åland Islands; reading none → おーらんどしょとう
  - `BA` English Bosnia and Herz. → Bosnia
  - `BL` English St-Barthélemy → St. Barthélemy; Japanese サン・バルテルミー島 → サン・バルテルミー; reading none → サンバルテルミー
  - `BM` Japanese バミューダ諸島 → バミューダ; reading none → バミューダ
  - `CD` English Dem. Rep. Congo → DR Congo; Japanese コンゴ民主共和国 → コンゴ民主共和国(キンシャサ); short Japanese none → コンゴ民主共和国
  - `CF` English Central African Rep. → Central African Republic
  - `CG` English Congo → Republic of the Congo; Japanese コンゴ共和国 → コンゴ共和国(ブラザビル); short Japanese none → コンゴ共和国
  - `CI` English Côte d'Ivoire → Côte d’Ivoire
  - `CK` English Cook Is. → Cook Islands; reading none → くっくしょとう
  - `CN` Japanese 中華人民共和国 → 中国; short Japanese 中国 → none
  - `CV` English Cabo Verde → Cape Verde
  - `DM` reading none → どみにかこく
  - `DO` English Dominican Rep. → Dominican Republic
  - `EH` English W. Sahara → Western Sahara
  - `FK` English Falkland Is. → Falkland Islands
  - `FM` reading none → みくろねしあれんぽう
  - `FO` English Faeroe Is. → Faroe Islands; reading none → ふぇろーしょとう
  - `GQ` English Eq. Guinea → Equatorial Guinea
  - `GS` English S. Geo. and the Is. → South Georgia & South Sandwich Islands; reading none → さうすじょーじあさうすさんどうぃっちしょとう; continent Seven seas (open ocean) → Antarctica
  - `HK` Japanese 香港 → 中華人民共和国香港特別行政区; short Japanese none → 香港; reading none → ほんこん
  - `HM` English Heard I. and McDonald Is. → Heard & McDonald Islands; Japanese ハード島とマクドナルド諸島 → ハード島・マクドナルド諸島; reading none → はーどとうまくどなるどしょとう; continent Seven seas (open ocean) → Antarctica
  - `IM` reading none → まんとう
  - `IO` English Br. Indian Ocean Ter. → British Indian Ocean Territory; Japanese イギリス領インド洋地域 → 英領インド洋地域; reading none → えいりょういんどようちいき; continent Seven seas (open ocean) → Asia
  - `IOA` reading none → おーすとらりありょういんどようちいき
  - `KAS` reading none → しあちぇんひょうが
  - `KN` English St. Kitts and Nevis → St. Kitts & Nevis; Japanese セントクリストファー・ネイビス → セントクリストファー・ネーヴィス; reading セントクリストファーネイビス → セントクリストファーネーヴィス
  - `KP` Japanese 朝鮮民主主義人民共和国 → 北朝鮮; short Japanese 北朝鮮 → none
  - `KR` Japanese 大韓民国 → 韓国; short Japanese 韓国 → none
  - `KY` English Cayman Is. → Cayman Islands; reading none → けいまんしょとう
  - `LC` English Saint Lucia → St. Lucia
  - `MF` English St-Martin → St. Martin
  - `MH` English Marshall Is. → Marshall Islands; reading none → まーしゃるしょとう
  - `ML` Japanese マリ共和国 → マリ; reading まりきょうわこく → マリ
  - `MM` Japanese ミャンマー → ミャンマー (ビルマ); short Japanese none → ミャンマー
  - `MN` Japanese モンゴル国 → モンゴル; short Japanese モンゴル → none
  - `MO` Japanese マカオ → 中華人民共和国マカオ特別行政区; short Japanese none → マカオ
  - `MP` English N. Mariana Is. → Northern Mariana Islands; reading none → きたまりあなしょとう
  - `MU` continent Seven seas (open ocean) → Africa
  - `MV` continent Seven seas (open ocean) → Asia
  - `NF` reading none → のーふぉーくとう
  - `PF` English Fr. Polynesia → French Polynesia; Japanese フランス領ポリネシア → 仏領ポリネシア; reading none → ふつりょうぽりねしあ
  - `PM` English St. Pierre and Miquelon → St. Pierre & Miquelon; reading none → さんぴえーるとうみくろんとう
  - `PN` English Pitcairn Is. → Pitcairn; reading none → ぴとけあんしょとう
  - `PS` Japanese パレスチナ → パレスチナ自治区; short Japanese none → パレスチナ
  - `SB` English Solomon Is. → Solomon Islands
  - `SC` continent Seven seas (open ocean) → Africa
  - `SH` English Saint Helena → St. Helena; continent Seven seas (open ocean) → Africa
  - `SS` English S. Sudan → South Sudan
  - `ST` English São Tomé and Principe → São Tomé & Príncipe
  - `SZ` English eSwatini → Eswatini
  - `TC` English Turks and Caicos Is. → Turks & Caicos Islands; reading none → たーくすかいこすしょとう
  - `TH` Japanese タイ王国 → タイ; short Japanese タイ → none
  - `TR` English Turkey → Türkiye
  - `TT` English Trinidad and Tobago → Trinidad & Tobago
  - `TW` Japanese 中華民国 → 台湾; short Japanese 台湾 → none
  - `US` English United States of America → United States
  - `VA` English Vatican → Vatican City; Japanese バチカン → バチカン市国; reading バチカン → ばちかんしこく
  - `VC` English St. Vin. and Gren. → St. Vincent & Grenadines; Japanese セントビンセント・グレナディーン → セントビンセント及びグレナディーン諸島; reading セントビンセントグレナディーン → せんとびんせんとおよびぐれなでぃーんしょとう
  - `VG` English British Virgin Is. → British Virgin Islands; Japanese イギリス領ヴァージン諸島 → 英領ヴァージン諸島; reading none → えいりょうゔぁーじんしょとう
  - `VI` English U.S. Virgin Is. → U.S. Virgin Islands; Japanese アメリカ領ヴァージン諸島 → 米領ヴァージン諸島; reading none → べいりょうゔぁーじんしょとう
  - `WF` English Wallis and Futuna Is. → Wallis & Futuna
  - `XK` Japanese コソボ共和国 → コソボ; reading こそぼきょうわこく → コソボ; three-letter code KOS → XKK
  - `ZA` Japanese 南アフリカ共和国 → 南アフリカ; short Japanese 南アフリカ → none
- **Argentina** (`divisions/ar`): `B` English Buenos Aires → Buenos Aires Province
- **Belgium** (`divisions/be`): `BRU` English Brussels Capital → Brussels · `WLX` Japanese ルクセンブルク広域行政区 → リュクサンブール州
- **Brazil** (`divisions/br`): `DF` English Federal → Federal District · `SE` Japanese セルジペ州 → セルジッペ州
- **Canada** (`divisions/ca`): `NB` Japanese ニュー・ブランズウィック州 → ニューブランズウィック州
- **Switzerland** (`divisions/ch`): `GR` English Grisons → Graubünden
- **Chile** (`divisions/cl`): `BI` English Biobío → Bío Bío · `LI` English O'Higgins → Libertador General Bernardo O’Higgins · `MA` English Magellan and the Chilean Antarctic → Magallanes Region · `RM` English Santiago → Santiago Metropolitan
- **Germany** (`divisions/de`): `HB` English Free Hanseatic Bremen → Bremen · `MV` English Mecklenburg-Western Pomerania → Mecklenburg-Vorpommern
- **Spain** (`divisions/es`): `CS` Japanese カステリョン → カステリョン県 · `LO` English La Rioja → La Rioja Province · `M` English Community of Madrid → Madrid Province; Japanese マドリード州 → マドリード県 · `MU` Japanese ムルシア州 → ムルシア県 · `NA` English Navarre → Navarra · `O` English Asturias → Asturias Province · `PM` English Balearic Islands → Balears Province · `S` English Cantabria → Cantabria Province · `VI` English Araba / Álava → Álava
- **France** (`divisions/fr`): `22` English Côtes-d'Armor → Côtes-d’Armor · `64` English Pyrenees-Atlantics → Pyrénées-Atlantiques · `95` English Val-d'Oise → Val-d’Oise
- **United Kingdom** (`divisions/gb`): `GLS` Japanese グロスターシャー → グロスタシャー · `NWP` Japanese ニューポート → シティ・オヴ・ニューポート · `SHN` English Merseyside → Saint Helens; Japanese マージ―サイド → セントヘレンズ · `WRL` English Halton → Wirral; Japanese ハルトン → ウィラル · `ZET` English Shetland Islands → Shetland
- **Ireland** (`divisions/ie`): `CE` Japanese クレア県 → クレア州 · `CN` Japanese キャバン県 → キャバン州 · `CO` Japanese コーク県 → コーク州 · `CO_2` English Cork → Cork City; Japanese コーク県 → コーク市 · `CW` Japanese カーロウ県 → カーロウ州 · `D` English Dublin → Dublin City; Japanese ダブリン県 → ダブリン市 · `D_3` Japanese フィンガル市 → フィンガル · `DL` Japanese ドニゴール県 → ドニゴール州 · `G` Japanese ゴールウェイ県 → ゴールウェイ州 · `G_2` English Galway → Galway City; Japanese ゴールウェイ県 → ゴールウェイ市 · `KE` Japanese キルデア県 → キルデア州 · `KK` Japanese キルケニー県 → キルケニー州 · `KY` Japanese ケリー県 → ケリー州 · `LD` Japanese ロングフォード県 → ロングフォード州 · `LH` Japanese ラウス県 → ラウス州 · `LK` Japanese リムリック県 → リムリック州 · `LK_2` English Limerick → Limerick City; Japanese リムリック県 → リムリック市 · `LM` Japanese リートリム県 → リートリム州 · `LS` Japanese リーシュ県 → リーシュ州 · `MH` Japanese ミーズ県 → ミース州 · `MN` Japanese モナハン県 → モナハン州 · `MO` Japanese メイヨー県 → メイヨー州 · `OY` Japanese オファリー県 → オファリー州 · `RN` Japanese ロスコモン県 → ロスコモン州 · `SO` Japanese スライゴ県 → スライゴ州 · `TA` English Tipperary → North Tipperary; Japanese ティペラリー県 → ノース・ティペラリー · `TA_2` English Tipperary → South Tipperary; Japanese ティペラリー県 → サウス・ティペラリー · `WD` Japanese ウォーターフォード県 → ウォーターフォード州 · `WD_2` English Waterford → Waterford City; Japanese ウォーターフォード県 → ウォーターフォード市 · `WH` Japanese ウェストミーズ県 → ウェストミース州 · `WW` Japanese ウィックロー県 → ウィックロー州 · `WX` Japanese ウェックスフォード県 → ウェックスフォード州
- **Italy** (`divisions/it`): `AO` English Aosta → Aosta Valley; Japanese アオスタ → ヴァッレ・ダオスタ州 · `AQ` English L'Aquila → L’Aquila · `BZ` English Trentino-South Tyrol → South Tyrol; Japanese トレンティーノ＝アルト・アディジェ州 → ボルツァーノ自治県 · `GE` English Liguria → Genoa; Japanese リグーリア州 → ジェノヴァ · `MS` English Massa-Carrara → Massa and Carrara · `TN` Japanese トレン → トレント自治県
- **South Korea** (`divisions/kr`): `29` English Gwangju → Gwangju City · `42` Japanese 江原道 → 江原特別自治道 · `45` Japanese 全羅北道 → 全北特別自治道
- **Mexico** (`divisions/mx`): `DIF` English Mexico → Ciudad de Mexico · `MEX` English State of Mexico → Mexico State
- **Malaysia** (`divisions/my`): `04` English Melaka → Malacca
- **New Zealand** (`divisions/nz`): `BOP` Japanese ベイ・オブ・プレンティ → ベイ・オブ・プレンティ地方 · `HKB` English Hawke's Bay → Hawke’s Bay · `MWT` English Manawatū-Whanganui → Manawatu-Wanganui · `NSN` Japanese ネルソン → ネルソン地方
- **Peru** (`divisions/pe`): `ANC` English Áncash → Ancash · `CAL` English Callao → El Callao · `CUS` English Cusco Departament → Cusco · `HUC` English Huanuco → Huánuco · `LIM` English Lima → Lima Region; Japanese リマ郡 → リマ県
- **Philippines** (`divisions/ph`): `ABR` Japanese アブラ → アブラ州 · `AGN` Japanese 北アグサン → 北アグサン州 · `AGS` Japanese 南アグサン → 南アグサン州 · `AKL` Japanese アクラン → アクラン州 · `ALB` Japanese アルバイ → アルバイ州 · `ANT` Japanese アンティーケ → アンティーケ州 · `APA` Japanese アパヤオ → アパヤオ州 · `AUR` Japanese アウロラ → アウロラ州 · `BAN` Japanese バターン → バターン州 · `BAS` Japanese バシラン → バシラン州 · `BEN` Japanese ベンゲット → ベンゲット州 · `BIL` Japanese ビリラン → ビリラン州 · `BOH` Japanese ボホール → ボホール州 · `BTG` Japanese バタンガス → バタンガス州 · `BTN` Japanese バタネス → バタネス州 · `BUK` Japanese ブキドノン → ブキドノン州 · `BUL` Japanese ブラカン → ブラカン州 · `CAG` Japanese カガヤン → カガヤン州 · `CAM` Japanese カミギン → カミギン州 · `CAN` Japanese 北カマリネス → 北カマリネス州 · `CAP` Japanese カピス → カピス州 · `CAS` Japanese 南カマリネス → 南カマリネス州 · `CAT` Japanese カタンドゥアネス → カタンドゥアネス州 · `CAV` Japanese カヴィテ → カヴィテ州 · `CEB` Japanese セブ → セブ州 · `DAO` Japanese 東ダバオ → 東ダバオ州 · `DAS` Japanese 南ダバオ → 南ダバオ州 · `DAV` Japanese 北ダバオ → 北ダバオ州 · `EAS` Japanese 東サマル → 東サマル州 · `GUI` Japanese ギマラス → ギマラス州 · `IFU` Japanese イフガオ → イフガオ州 · `ILI` Japanese イロイロ → イロイロ州 · `ILN` Japanese 北イロコス → 北イロコス州 · `ILS` Japanese 南イロコス → 南イロコス州 · `ISA` Japanese イサベラ → イサベラ州 · `KAL` Japanese カリンガ → カリンガ州 · `LAG` Japanese ラグナ → ラグナ州 · `LAN` Japanese 北ラナオ → 北ラナオ州 · `LAS` Japanese 南ラナオ → 南ラナオ州 · `LEY` Japanese レイテ → レイテ州 · `LUN` Japanese ラウニオン → ラウニオン州 · `MAD` Japanese マリンドゥケ → マリンドゥケ州 · `MAS` Japanese マスバテ → マスバテ州 · `MDC` Japanese 西ミンドロ → 西ミンドロ州 · `MDR` Japanese 東ミンドロ → 東ミンドロ州 · `MSC` Japanese 西ミサミス → 西ミサミス州 · `MSR` Japanese 東ミサミス → 東ミサミス州 · `NCO` Japanese コタバト → コタバト州 · `NEC` Japanese 西ネグロス → 西ネグロス州 · `NER` Japanese 東ネグロス → 東ネグロス州 · `NSA` Japanese 北サマル → 北サマル州 · `NUE` Japanese ヌエヴァ・エシハ → ヌエヴァ・エシハ州 · `NUV` Japanese ヌエヴァ・ヴィスカヤ → ヌエヴァ・ヴィスカヤ州 · `PAM` Japanese パンパンガ → パンパンガ州 · `PAN` Japanese パンガシナン → パンガシナン州 · `PLW` Japanese パラワン → パラワン州 · `QUE` Japanese ケソン → ケソン州 · `QUI` Japanese キリノ → キリノ州 · `RIZ` Japanese リサール → リサール州 · `ROM` Japanese ロンブロン → ロンブロン州 · `SAR` Japanese サランガニ → サランガニ州 · `SCO` Japanese 南コタバト → 南コタバト州 · `SIG` Japanese シキホル → シキホル州 · `SLE` Japanese 南レイテ → 南レイテ州 · `SLU` Japanese スールー → スールー州 · `SOR` Japanese ソルソゴン → ソルソゴン州 · `SUK` Japanese スルタン・クダラット → スルタン・クダラット州 · `SUN` English Dinagat Islands → Surigao del Norte; Japanese ディナガット諸島 → 北スリガオ州 · `SUR` Japanese 南スリガオ → 南スリガオ州 · `TAR` Japanese タルラック → タルラック州 · `TAW` Japanese タウイタウイ → タウイタウイ州 · `WSA` Japanese サマル → サマル州 · `ZAN` Japanese 北サンボアンガ → 北サンボアンガ州 · `ZAS` Japanese 南サンボアンガ → 南サンボアンガ州 · `ZMB` Japanese サンバレス → サンバレス州 · `ZSI` Japanese サンボアンガ・シブガイ → サンボアンガ・シブガイ州
- **Poland** (`divisions/pl`): `DS` English Lower Silesian Voivodeship → Lower Silesia · `KP` English Kuyavian-Pomeranian Voivodeship → Kuyavia-Pomerania · `LB` English Lubusz Voivodeship → Lubusz · `LD` English Łódź Voivodeship → Łódź · `LU` English Lublin Voivodeship → Lublin · `MA` English Lesser Poland Voivodeship → Lesser Poland · `MZ` English Masovian Voivodeship → Mazovia · `OP` English Opole Voivodeship → Opole · `PD` English Podlaskie Voivodeship → Podlachia · `PK` English Podkarpackie Voivodeship → Subcarpathia · `PM` English Pomeranian Voivodeship → Pomerania · `SK` English Świętokrzyskie Voivodeship → Holy Cross · `SL` English Silesian Voivodeship → Silesia · `WN` English Warmian-Masurian Voivodeship → Warmia-Masuria · `WP` English Greater Poland Voivodeship → Greater Poland · `ZP` English West Pomeranian Voivodeship → West Pomerania
- **Russia** (`divisions/ru`): `AD` English Republic of Adygea → Adygea · `AL` English Altai Republic → Altai · `ALT` English Altai Republic → Altai Krai; Japanese アルタイ共和国 → アルタイ地方 · `CHU` English Chukotka Autonomous Okrug → Chukotka Okrug · `DA` English Republic of Dagestan → Dagestan · `IN` English Republic of Ingushetia → Ingushetia · `KC` English Karachay-Cherkess Republic → Karachay-Cherkess · `KHM` English Khanty-Mansi Autonomous Okrug → Khanty-Mansi · `KK` English Republic of Khakassia → Khakassia · `KL` English Republic of Kalmykia → Kalmykia · `KO` English Komi Republic → Komi · `ME` English Mari El Republic → Mari El · `MO` English Republic of Mordovia → Mordovia · `MOS` English Moscow → Moscow Province; Japanese モスクワ → モスクワ州 · `MOW` Japanese モスクワ州 → モスクワ · `NEN` English Nenets Autonomous Okrug → Nenets · `SA` English Sakha Republic → Sakha · `SE` English Republic of North Ossetia-Alania → North Ossetia-Alania · `TA` English Republic of Tatarstan → Tatarstan · `TY` English Tuva Republic → Tuva · `UA-43` English Autonomous Republic of Crimea → Crimea · `X01~` English X01~ → Unnamed piece of the Yamal coast · `YAN` English Yamalo-Nenets Autonomous Okrug → Yamalo-Nenets Okrug
- **Thailand** (`divisions/th`): `72` English Suphan Buri → Suphanburi
- **Taiwan** (`divisions/tw`): `CYI` English Chiayi → Chiayi City · `CYQ` English Chiayi → Chiayi County · `HSQ` English Hsinchu → Hsinchu County · `TXG` English Taichung City → Taichung
- **United States** (`divisions/us`): `DC` English Washington → Washington DC; Japanese ワシントンD.C. → コロンビア特別区
- **Vietnam** (`divisions/vn`): `26` English Thừa Thiên Huế → Thừa Thiên–Huế; Japanese トゥアティエン＝フエ省 → フエ市 · `39` English Đông Nam Bộ → Đồng Nai; Japanese 東南部 → ドンナイ省 · `43` English Bà Rịa-Vũng Tàu → Bà Rịa–Vũng Tàu · `53` English Northeast Vietnam → Bắc Kạn; Japanese 東北部 → バックカン省 · `66` English Red River Delta → Hưng Yên; Japanese 紅河デルタ → フンイエン省 · `SG` English Ho Chi Minh → Ho Chi Minh City

## [1.0.2] - 2026-10-06

Nothing that was exported has changed. The README is the family's one layout, in full.

### Added

- The README has a picture of the demo on a desk and on a phone, in light and dark, taken from the demo by `pnpm screenshots:readme` (the pictures are in `docs/images/` and are not in the package), a picture for each kind of map (explore, callouts, insets, one country alone, the quiz), an Examples section of eleven examples that run, examples for React, Vue, Svelte and Angular, and an Accessibility section.
- `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in the README against the built package, as a job of its own in CI; `src/readme.test.js` holds the README to the family's standard (sections in order, languages on code fences, pictures with alt text and a caption, no marketing words, version pins) in `pnpm check`; `pnpm test:package` fails if a picture or anything under `docs/` is in the packed package.

### Changed

- The README no longer says the mounted map can be pressed "by keyboard": the keyboard moves and zooms it, and choosing a place needs a pointer or a list of the page's own that calls `select` (the Accessibility section says so).
- `pnpm pictures` is `pnpm screenshots:readme`, and takes WebP pictures in light and dark under `docs/images/`; `docs/desktop.jpg` and `docs/phone.jpg` are gone.
- Repository only: the package and everything it exports are unchanged. `CONTRIBUTING.md` is the family's one text with a section of its own for Chizu, held to the master in johnmorrisdotca/.github by `src/family.test.js`; `ci.yml` and `pages.yml` are the family's one text (`pnpm check`, the demo, and the package on Linux, macOS and Windows), and any jobs of the package's own after them.

### Fixed

- The API reference page wraps a long entry path instead of running about 2 px wider than a 360 px screen. Nothing the package exports has changed.

## [1.0.1] - 2026-10-05

Nothing that was exported has changed.

### Added

- A test holds every `@johnmorrisdotca/chizu@N` version pin in the README to this package's major version.

### Changed

- The family's list, in the README and in the demo's footer, names all twenty-four packages, Karakuri and Houseki included.
- The npm description is one sentence of 250 characters or fewer, so npm and its search show it whole; it is also the repository's About text. `homepage` is the demo site and `author` is `"John Morris"`, the same in every package.
- The GitHub Actions workflows use the current versions of the actions (checkout 7, setup-node 7, pnpm/action-setup 6; configure-pages 6, upload-pages-artifact 5 and deploy-pages 5 for Pages), which clears GitHub's Node 20 deprecation warning.

## [1.0.0] - 2026-10-01

The map engine of a Japanese study app and the world of Itsutsu's geography, made into a package that both import.

- **Maps from Natural Earth** (public domain, release 5.1.2), made by `scripts/build-data.mjs`, which checks each file against its SHA-256 and writes the same bytes every time:
  `@johnmorrisdotca/chizu/world` (173 countries, one canvas, Miller's projection centred on 155°E), `countries/<code>` (238 countries
  each alone, 1:50m and 1:10m for the small ones), `divisions/<code>` (the regions of 31 countries, 1:10m), and `names` (every country
  in English and Japanese, with the everyday short name and the reading in kana).
- **`@johnmorrisdotca/chizu`**, the engine: windows, five zoom steps, fits and shape frames (`zoomBox`, `focusBox`, `regionBox`, `zoomToFit`,
  `shapeGlyphBox`); insets (Alaska and Hawaii in boxes of their own); a world that goes round (`wrapOffsets`, `wrapIntoBox`); outlines as
  rings with a point on each region's land; `layoutCallouts`, numbered circles in open water with leader lines that never cross, and its
  parts (`placeCallouts`, `calloutSpaces`, `calloutFaults`); `findQuestion` and `pickDistractors`; `placesFromText`; `projectPoint` and
  `unprojectPoint`, held to d3-geo's own; the words in English and Japanese.
- **`@johnmorrisdotca/chizu/draw`**: a map as SVG text, with tones, labels, insets in dashed frames and numbered callouts, in light and dark.
- **`@johnmorrisdotca/chizu/mount`**: `mountChizu`, a map to drag, zoom in five steps and press, by touch, mouse and keyboard, in English and Japanese.
- **`@johnmorrisdotca/chizu/load`**: `loadCountry` and `loadDivisions`, one dynamic import for each file.
- A demo with a map to explore, a which-one-is-this quiz and the callout placer, a Help switch, the cloth patches, and browser tests
  (`pnpm test:demo`) at a phone's width and a desk's, in Chromium and WebKit.

---
title: Accessibility, browsers and languages
section: explanation
order: 27
description: What a reader can do, where it runs and which languages it speaks.
---

## Accessibility

- **A screen reader hears the map.** The mounted map is a focusable stage with the name "Map of Japan" (in Japanese, 日本の地図) and a description of its keys. A polite line under it says what is chosen ("Japan chosen") or "Nothing chosen". The zoom buttons are real buttons labelled "Zoom in", "Zoom out" and "Show the whole map", and a button that cannot do anything now is disabled.
- **The drawing says what it is.** `drawChizu` makes an `svg` with `role="img"` and an `aria-label` naming the map; each region carries a `<title>` with its name. With `interactive: true` the drawing is a `role="group"` and every region a `role="button"` with its name as its label, for a page to hand focus to.
- **The keyboard moves and zooms the map.** Tab reaches the map, the arrow keys move it by 12 percent of the window, `+` and `-` zoom (`=` and `_` too) and `0` shows the whole map; the focus ring is three pixels in the accent colour. The zoom buttons are reached with Tab and pressed with Enter or Space.
- **Touch targets.** The zoom buttons are 44 by 44 pixels. A drag moves the map and not the page (`touch-action: none` on the stage only); the wheel over the map zooms it and anywhere else scrolls the page.
- **Reduced motion.** Nothing in the package animates, so there is nothing for `prefers-reduced-motion` to change.
- **Colour.** Land, sea and the six tones follow the device's light or dark setting. A tone (`correct`, `wrong`, `selected`) is a fill colour and a `data-tone` attribute and nothing more, so a page says so in words as well, as the demo's quiz does. The colour pairs in [Theming](reference.md#theming) have not been measured against WCAG contrast ratios.
- **Keyboard choice inside the map.** Shift and an arrow key move the focus between places, Enter chooses one, Escape returns to the map; `onHover` and `onFocus` name the place ([docs/embeds.md](../embeds.md#hover-and-focus)).
- **Not yet: Japanese and French read by a native reader.** The words are listed beside their English in [docs/strings-ja.md](../strings-ja.md) and [docs/strings-fr.md](../strings-fr.md) (see [Languages](#languages)).

## Browser and runtime support

Use a browser with ES2022 modules, pointer events and CSS `aspect-ratio`. The mounted map draws in the page's own DOM, with no shadow DOM and no CSS the page cannot reach. The demo is played in Chromium (phone and desk, with touch) and WebKit (phone); Firefox is not in that run. The package itself (everything but the page) needs no DOM: it runs in Node 22 or later (CI tests 22 and 24). Deno and Bun are not tested.

## Languages

English and Japanese: the names of every country, of nearly every region and of most seas, lakes and rivers (kuni's, from Unicode CLDR and Wikidata, and Natural Earth's, from Wikidata; [docs/features.md](../features.md)), the everyday short name where it is not the formal one (アメリカ), the reading in kana of every country and every prefecture, the words of the drawing and the mounted map (`CHIZU_STRINGS`), and the demo. **Japanese: included; not yet reviewed by a native reader. Corrections welcome.** The readings are kuni's, but for the three places kuni does not have, whose readings are hand-written, 3 of them (`KANJI_READINGS` in `scripts/data-config.mjs`); a name in katakana is its own reading. Every string of the board is listed beside its English in [docs/strings-ja.md](../strings-ja.md), and there is an [issue template](https://github.com/johnmorrisdotca/chizu/issues/new?template=fix-a-translation.md) for fixing one. **French: the words of the drawing, the mounted map and the embed are included (`language: "fr"`, or `lang="fr"` on an element; any `fr` tag such as `fr-CA` counts); not yet reviewed by a native reader.** The names are not translated yet, so a map in French reads its places in English. Every French string is listed beside its English in [docs/strings-fr.md](../strings-fr.md). Any other language is a table of your own, passed beside these three: Natural Earth carries names in more than twenty.

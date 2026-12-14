# Embed a map, a located place or a quiz

[Open the builder](https://johnmorrisdotca.github.io/chizu/builder.html) to preview each element and copy a custom element, iframe, ES module, React 19, Vue, Svelte, Angular, plain HTML block or iframe URL. The builder link carries its options. The iframe pages load built-in maps and named features from their own site, store nothing, and never contact a geocoding service. The npm pin comes from the current package major.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/chizu@2/dist/element-define.js"></script>
<chizu-map region="world" highlight="JP CA" labels></chizu-map>
<chizu-locator region="country-jp" place="Q200239"></chizu-locator>
<chizu-quiz region="divisions-jp" seed="7"></chizu-quiz>
```

The `@johnmorrisdotca/chizu/element` entry exports the three classes, `ChizuMapElement`, `ChizuLocator` and `ChizuQuiz`, and `defineMap(tag?)`, `defineLocator(tag?)` and `defineQuiz(tag?)` for standard or custom tags. A definition already registered is preserved, and importing either element entry on a server is safe. Custom map data stays on `options.map`.

| Shared attribute | Values and default |
| --- | --- |
| `region` | `world` (default), `country-<code>` or `divisions-<code>`; see `COUNTRY_CODES` and `DIVISIONS_CODES` in the load entry for choices such as `divisions-gb-2025` and `divisions-um-islands` |
| `lang` | `en`, `ja` or `fr`; defaults to the nearest language or the page language |
| `theme` | `light`, `dark`, `auto` (default); each element's own theme also works inside shadow DOM |
| `size` | `small`, `medium`, `large`; widths 320, 480 and 720 pixels, medium by default |
| `width` | explicit pixel width, fitting a narrower parent |
| `label` | optional spoken label; text rather than markup |
| `features` | `none` (default), `water` or `all`; host `options.features` can choose individual kinds |
| `labels` | print region names; off by default |
| `controls` | zoom buttons; on by default |

| Element | Additional attributes |
| --- | --- |
| `<chizu-map>` | `highlight`: codes or ISO codes separated by spaces; `zoom`: 1–10; `data`: JSON object of finite figures keyed by code or ISO code; `selectable`: on by default; `small-states`: the world's 62 smallest countries as dots, off by default |
| `<chizu-locator>` | `place`: a region/feature code on the map, such as `Q200239` (Lake Biwa) on `country-jp`, or a `latitude,longitude` pair; `zoom`: 1–10 for a coordinate pin |
| `<chizu-quiz>` | `seed`: integer 0–4294967295, default 1; each next question comes from the same seeded sequence; `small-states`: ask the world's smallest countries too, as dots; off by default, because the same seed then gives different questions |

Every observed attribute is reflected as a property. Native `lang` retains its browser property. Booleans accept `off`, `false`, `no` and `0`; assigning `false` writes the off value, and `null` or `undefined` removes an attribute. The host-only `options` property accepts existing mounted-map options and a `data` object; the builder lists every attribute or explains why an option belongs to host code. Assigning options or changing an attribute redraws the element. Disconnecting destroys the mounted map; a late map load cannot replace a newer configuration.

Figures use five equal intervals from the lowest to the highest value; equal figures use the middle shade. Unmatched codes are ignored. Labels and numbers remain available in text; colour is an additional cue. The map provides an ordinary select list for keyboard selection alongside the mounted map's existing pan and zoom keys. The quiz uses ordinary buttons and announces its answer. A locator pin takes coordinates supplied by the host; it never requests a visitor's location. Coordinate pins need a map that can place the point: the world, a country or a subdivision map. A point the map cannot place, such as one between the boxes of the United States Minor Outlying Islands map, is rejected. Named locators use existing framing and water layers.

The iframe routes are `embed/`, `embed/locator/` and `embed/quiz/`. Query keys are the attribute names. Choices, numbers, codes and figure objects are validated, and invalid parameters are ignored. A place not on the chosen map is reported plainly. The builder updates frame height once its map loads, so maps of different proportions keep their natural aspect ratio with no inner scrolling. The pages are transparent, `noindex`, and support light and dark colour schemes. Reduced motion is inherited from the static drawing and existing mounted-map controls.

| Event | JSON-safe detail |
| --- | --- |
| `chizu-load` | `{ kind, region, width, height }` |
| `chizu-error` | `{ kind, message }` |
| `chizu-select` | `{ region, code }`; null clears a selection |
| `chizu-view` | `{ region, zoom, centre, box }` |
| `chizu-hover` | `{ region, code }`; the place a mouse or pen rests on, null when it leaves; never from a finger |
| `chizu-focus` | `{ region, code }`; the place the keyboard has reached (Shift and an arrow key), null when it leaves |
| `chizu-locate` | `{ region, place, coordinates }`; coordinates are `{ latitude, longitude }` or null for a named place |
| `chizu-answer` | `{ region, target, answer, correct, seed, round }` |

All events bubble and cross shadow boundaries. The iframe forwards the identical detail in `{ type: event.type, detail: event.detail }`. A host must check both `event.origin === "https://johnmorrisdotca.github.io"` and `event.source === iframe.contentWindow` before using a message. No event includes visitor identity or persisted scores.

## Hover and focus

To show a place's name in a panel of your own, when the pointer rests on it or the keyboard has reached it, a mounted map takes `onHover` and `onFocus`; `<chizu-map>` sends `chizu-hover` and `chizu-focus` with the same code.

```ts no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";

mountChizu(document.querySelector<HTMLElement>("#map")!, {
  map: WORLD,
  onHover: (code) => console.log("pointer on", code), // a mouse or a pen; null on leaving, and while a button is held to drag
  onFocus: (code) => console.log("keyboard on", code), // null when the focus leaves the place
});
```

- **Pointer.** A mouse or pen resting on a region (or a drawn feature) says its code; null on leaving it, on leaving the map, and for as long as a button is held (a drag or a press). A finger never says anything, because touch has no hover: a page must also show what it needs on a press (`onSelect`).
- **Keyboard.** The regions are not in the tab order (a world has too many); the map is the one tab stop. With it focused, Shift and an arrow key move the focus to the nearest place in that direction, Enter or Space presses it (`onSelect`), Escape gives the focus back to the map, and the bare arrow keys still move the map. The focused place has a three-pixel accent outline, and a screen reader says its name. A focus that a click gave to a place is not reported.

## Theme, presses that keep nothing, and the mount

A mounted map follows the page's light or dark. `theme: "light"` or `"dark"` pins the map, its buttons and its line to that palette whatever the page does (a dark card on a light page), and `"auto"`, the default, follows the page again; `set({ theme })` changes it later. On `<chizu-map>` the `theme` attribute does the same, and `options.theme` is its host default.

`keepSelection: false` makes a press only tell: `onSelect` gets the place's code every time, even for the one pressed before, and nothing is chosen, coloured as chosen or zoomed to. A page that colours the map by its own rules (`tones`, `colors`) keeps its state itself. Default true: the press chooses the place, and pressing it again lets go (`onSelect(null)`).

`<chizu-map>`, `<chizu-locator>` and `<chizu-quiz>` hand their mount to the page as `element.mounted`: the `ChizuMount` (`select`, `show`, `set`, `view`, `zoomBy`) once the map is drawn, and null before that, while it loads and after it fails. A redraw makes a new one, so read it again after `chizu-load`.

```ts no-run
import { mountChizu } from "@johnmorrisdotca/chizu/mount";
import WORLD from "@johnmorrisdotca/chizu/world";

mountChizu(document.querySelector<HTMLElement>("#card")!, {
  map: WORLD,
  theme: "dark",
  keepSelection: false,
  onSelect: (code) => console.log("pressed", code),
});

const element = document.querySelector("chizu-map")!;
element.addEventListener("chizu-load", () => element.mounted?.select("FR"));
```

Native released options remain available through the host options property,
including colors, onSelect and onView. Callback details are the native values;
DOM events still bubble and compose with JSON-safe details. Map/feature labels
use the released country-specific kind names and capital-inset projection.

## Colours and capital markers

`colors="JP:#2f6b4f,GB:#8a3b3b"` uses native Chizu colours per region/ISO code. Commas inside `rgb()`/`hsl()` are retained; CSS names and `var(--name)` use the native colour validator. Invalid pairs are rejected, never inserted into a style. The host can still set `options.colors`; a present attribute overrides that map. `readMapColors(text)` returns the validated map or null.

Map and locator embeds now show capital markers by default. `capital="off"` (also false/no/0) removes their feature shapes even with `features="all"`; `capital="on"` adds them alongside water or other selected features. The property is boolean and reflected. `options.capital` supplies a host default. Native `drawChizu` and `mountChizu` keep their existing feature defaults; quiz question pools stay unchanged. Quiz colours remain available, while capital controls belong to map/locator builders. Frames validate both settings; builder code and copied links restore them.

```html
<chizu-map region="world" colors="JP:#2f6b4f,GB:#8a3b3b" capital="off"></chizu-map>
```

[Japanese colour/marker guide](embed-colours-ja.md).

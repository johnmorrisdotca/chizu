import type { ChizuCity, ChizuCityOptions } from "./cities.ts";
import type { ChizuDrawOptions } from "./draw.ts";
import type { ChizuFeatureChoice } from "./features.ts";
import type { MapZoom } from "./frame.ts";
import type { ChizuOverlay } from "./overlays.ts";
import type { ChizuPort, ChizuPortOptions } from "./ports.ts";
import type { ChizuRunways } from "./runways.ts";
import type { ChizuLanguage } from "./strings.ts";
import type { ChizuFeatureLayer, ChizuMap, MapBox } from "./types.ts";
import type { ChizuViewId } from "./views.ts";

/**
 * The palette of a mounted map: the page's own ("auto"), or the light or the dark one whatever the page does.
 *
 * @example
 * ```ts no-run
 * import WORLD from "@johnmorrisdotca/chizu/world";
 * import { mountChizu, type ChizuTheme } from "@johnmorrisdotca/chizu/mount";
 *
 * const theme: ChizuTheme = "dark";
 * mountChizu(document.querySelector<HTMLElement>("#map")!, { map: WORLD, theme });
 * ```
 */
export type ChizuTheme = "auto" | "light" | "dark";

/**
 * What a mounted map is told. Everything but `map` may be changed later with `set`.
 *
 * @example
 * ```ts no-run
 * import WORLD from "@johnmorrisdotca/chizu/world";
 * import { mountChizu, type ChizuMountOptions } from "@johnmorrisdotca/chizu/mount";
 *
 * const options: ChizuMountOptions = { map: WORLD, language: "ja", selected: "JP", onSelect: (code) => console.log(code) };
 * mountChizu(document.querySelector<HTMLElement>("#map")!, options);
 * ```
 */
export type ChizuMountOptions = {
  /** The map to show: `WORLD`, a country's own, or a country's regions. */
  map: ChizuMap;
  /** The language of the names and of the buttons. Default: the page's `lang`, or English. */
  language?: ChizuLanguage;
  /**
   * Draw the world's 62 smallest countries as dots (`withSmallStates` from `@johnmorrisdotca/chizu/small-states`), in the
   * finer drawing too. Their table is fetched, as a chunk of its own, only when this is on: the map is drawn at once
   * without them and again with them when they arrive. Only the world gets them. Default false.
   */
  smallStates?: boolean;
  /**
   * A point of view on a disputed place: `"ukr"` (Crimea and Sevastopol in Ukraine) or `"jpn"` (the Northern Territories in
   * Japan), drawn instead of Natural Earth's de facto lines on the maps the view changes (`CHIZU_VIEWS`): the world, its
   * finer drawing, and the two countries' own maps. The view's table is fetched, as a chunk of its own, only when this is
   * set: the map is drawn at once as it is and again with the view when it arrives. null or none: the default. Default none.
   */
  view?: ChizuViewId | null;
  /** The zoom step to start at (1 to 10). Default 1. */
  zoom?: MapZoom;
  /** Tones by code (`drawChizu`'s `tones`). The chosen region is `selected` unless it is given a tone here. */
  tones?: Readonly<Record<string, string>>;
  /** A colour for each region by code (`drawChizu`'s `colors`): two places told apart, or a map coloured your own way. */
  colors?: Readonly<Record<string, string>>;
  /** Numbered callouts (`drawChizu`'s `callouts`), placed for the window as it is after each move. */
  callouts?: ChizuDrawOptions["callouts"];
  /** Print names on the land. */
  labels?: ChizuDrawOptions["labels"];
  /** The chosen region's code, or null. */
  selected?: string | null;
  /**
   * The palette: `"light"` or `"dark"` pins the map, its buttons and its line to that palette whatever the page's own
   * is (a dark card on a light page), and `"auto"` follows the page's `data-theme` and its dark mode. Default `"auto"`.
   */
  theme?: ChizuTheme;
  /**
   * Whether a press chooses the place (and `selected`, its tone and the zoom to it follow). Off, a press only calls
   * `onSelect` with the place's code, again and again for the same place, and nothing is chosen: a page that colours the
   * map by its own rules keeps its state itself. Default true.
   */
  keepSelection?: boolean;
  /** Zoom in on a region when it is chosen. Default true. */
  fit?: boolean;
  /** Whether pressing a region chooses it. Off, a press does nothing and the map is only looked at (a quiz that asks the question itself). Default true. */
  selectable?: boolean;
  /** Show the zoom buttons and the zoom level. Default true. */
  controls?: boolean;
  /** A region was pressed (or its number): its code. Pressing the chosen one again passes null. */
  onSelect?: (code: string | null) => void;
  /**
   * The pointer came to rest on a place (a region, or a feature when features are drawn): its code; and null when it
   * leaves it, leaves the map, or a button is pressed to drag. A finger never calls it: touch has no hover, so a page
   * must show what it needs on a press (`onSelect`) as well.
   */
  onHover?: (code: string | null) => void;
  /**
   * The keyboard reached a place: its code; and null when the focus leaves it. The map is one tab stop (the regions
   * are not, there are too many): with it focused, Shift and an arrow key move the focus to the nearest place in that
   * direction, Enter or Space presses it (`onSelect`) and Escape gives the focus back to the map. The bare arrow keys
   * still move the map. A focus a click gave to a place is not reported.
   */
  onFocus?: (code: string | null) => void;
  /**
   * A finer drawing of the same map, drawn from `detailFrom` in, where the map's own outlines would look angular: the
   * world's is `loadWorldDetail` (pass the function, and it is fetched the first time it is wanted). It is used only
   * when its `id` is the map's with `-detail` after it, so a detail left over from another map is never drawn.
   * Framing, choosing and callouts keep to `map`. Default: none.
   */
  detail?: ChizuMap | (() => Promise<ChizuMap>);
  /** The zoom step the finer drawing starts at. Default 4. */
  detailFrom?: MapZoom;
  /** The view changed: after a zoom, and when a drag ends. */
  onView?: (view: ChizuView) => void;
  /** Which named features to draw (`drawChizu`'s `features`): `["water"]`, `["all"]`, a group or a kind. Default none. */
  features?: readonly ChizuFeatureChoice[];
  /**
   * The map's named features: a layer (`loadFeatures(map.id)`), or `loadFeatures` itself, which is called with each
   * map's id the first time its features are wanted, so a page that changes maps fetches each map's once. A feature can
   * then be pressed, chosen (`select`, `selected`) and shown (`show`) by its code, as a region is.
   */
  featureLayer?: ChizuFeatureLayer | null | ((mapId: string) => Promise<ChizuFeatureLayer | null>);
  /** Print the features' names. Default true. */
  featureLabels?: boolean;
  /**
   * Cities to name (`drawChizu`'s `cities`): a list, or a function that gives one (`loadKuniCities` from
   * `@johnmorrisdotca/chizu/cities`), called once, the first time the map is drawn with it. More are named as the map
   * is zoomed in. Default none.
   */
  cities?: readonly ChizuCity[] | null | (() => Promise<readonly ChizuCity[]>);
  /** How the cities are drawn (`drawChizu`'s `cityOptions`). */
  cityOptions?: ChizuCityOptions;
  /** Airports, harbours, volcanoes and bridges to mark (`drawChizu`'s `ports`): `@johnmorrisdotca/chizu/airports`, `/harbours`, `/volcanoes` and `/bridges` have lists. More are marked as the map is zoomed in. Default none. */
  ports?: readonly ChizuPort[] | null;
  /** How those places are chosen (`drawChizu`'s `portOptions`). */
  portOptions?: ChizuPortOptions;
  /** The runways of the airports in `ports`, by airport id (`drawChizu`'s `runways`). Default none. */
  runways?: ChizuRunways | null;
  /** Lines, marks and shaded areas given as latitude and longitude (`ChizuOverlay`). Setting them alone redraws only them, not the land. */
  overlays?: readonly ChizuOverlay[];
};

/**
 * Where a mounted map is looking.
 *
 * @example
 * ```ts no-run
 * import WORLD from "@johnmorrisdotca/chizu/world";
 * import { mountChizu, type ChizuView } from "@johnmorrisdotca/chizu/mount";
 *
 * const mount = mountChizu(document.querySelector<HTMLElement>("#map")!, { map: WORLD });
 * const view: ChizuView = mount.view();
 * console.log(view.zoom, view.box);
 * ```
 */
export type ChizuView = { zoom: MapZoom; centre: { x: number; y: number }; box: MapBox };

/**
 * The mounted native map’s drawing updates, selected region, framing, loaded features and cleanup handle.
 *
 *
 * @example
 * ```ts no-run
 * import WORLD from "@johnmorrisdotca/chizu/world";
 * import { mountChizu, type ChizuMount } from "@johnmorrisdotca/chizu/mount";
 *
 * const mount: ChizuMount = mountChizu(document.querySelector<HTMLElement>("#map")!, { map: WORLD });
 * mount.select("FR");
 * mount.destroy();
 * ```
 */
export type ChizuMount = {
  /** Change any of the options but `map`, and redraw. */
  set(patch: Partial<Omit<ChizuMountOptions, "map">>): void;
  /** Show another map, from its whole. */
  setMap(map: ChizuMap): void;
  /** Choose a region (or none), zooming to it unless `fit` is off. */
  select(code: string | null): void;
  /** Look at these regions, as close as will hold them all. */
  show(codes: readonly string[]): void;
  /** One step in or out, about the middle of the window. */
  zoomBy(by: 1 | -1): void;
  /** Back to the whole map. */
  reset(): void;
  /** Where the map is looking now. */
  view(): ChizuView;
  /** The features of the map shown now, once they are here; null before, and for a map with none. */
  featureLayer(): ChizuFeatureLayer | null;
  /** Take it out of the page. */
  destroy(): void;
};

export const DRAG_PIXELS = 5;
export const WHEEL_PAUSE_MS = 140;
/** Wheel steps closer together than this belong to one turn of the wheel, so a zoom that reaches its end part-way through does not hand the rest to the page. */
export const WHEEL_GESTURE_MS = 300;
/** How far the arrow keys move the window, as a share of it. */
export const KEY_STEP = 0.12;

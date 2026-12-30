import { type ChizuCity, type ChizuCityOptions, citiesSvg } from "./cities.ts";
import { calloutsSvg } from "./drawCallouts.ts";
import { featureLabels, featureShapes } from "./drawFeatures.ts";
import { type ChizuFeatureChoice, featuresShown } from "./features.ts";
import { wholeMapBox } from "./frame.ts";
import { insetTransformAttribute } from "./insets.ts";
import { type CalloutRequest, layoutCallouts } from "./layout.ts";
import { mapOutlines, mapRegionPieces } from "./outlines.ts";
import { type ChizuOverlay, overlaysSvg } from "./overlays.ts";
import { type ChizuPort, type ChizuPortOptions, portsSvg } from "./ports.ts";
import { type ChizuRunways, runwaysSvg } from "./runways.ts";
import { type ChizuLanguage, chizuSay, nameOf } from "./strings.ts";
import { CHIZU_STYLE } from "./style.ts";
import { escapeXml, num } from "./svgText.ts";
import type { ChizuFeature, ChizuFeatureGroup, ChizuFeatureLayer, ChizuInset, ChizuMap, MapBox } from "./types.ts";
import { mapWrapsAround, wrapOffsets } from "./wrap.ts";

/**
 * What a drawing shows beyond the map itself. Every part is optional: a map alone is its land on its sea.
 *
 * @example
 * ```ts
 * import WORLD from "@johnmorrisdotca/chizu/world";
 * import { drawChizu, type ChizuDrawOptions } from "@johnmorrisdotca/chizu/draw";
 *
 * const options: ChizuDrawOptions = { language: "ja", tones: { JP: "selected" }, style: true };
 * console.log(drawChizu(WORLD, options).includes('data-tone="selected"'));
 * // true
 * ```
 */
export type ChizuDrawOptions = {
  /** The window to show: a part of the map, as `focusBox`, `zoomBox` or `regionBox` frame it. Default: the whole map. */
  box?: MapBox;
  /** The language of the names a screen reader hears, and of the labels. Default `en`. */
  language?: ChizuLanguage;
  /** A tone for each region, by code: `selected`, `correct`, `wrong`, `hint`, `muted`, `faint`, or any name `x`, which is the class `cz-tone-x` for your own style. */
  tones?: Readonly<Record<string, string>>;
  /**
   * A colour for each region, by code: `{ JP: "#2f6b4f", GB: "#8a3b3b" }`, for two or more places that must be told
   * apart (a comparison, a choropleth you colour yourself). A hex colour (`#2f6b4f`, `#fc0`), a CSS colour name
   * (`teal`), `rgb()`, `hsl()` or a `var(--name)` is drawn as the land's fill, over its tone's; any other text is
   * ignored, so a value from an address or a form cannot put anything else into the drawing. A region not named
   * keeps the theme's land (or its tone's). The colour is the same in the light and dark looks. Default none.
   */
  colors?: Readonly<Record<string, string>>;
  /** Numbered circles in open water with leader lines to these regions (`layoutCallouts`): a list of codes, or a request. */
  callouts?: readonly string[] | Omit<CalloutRequest, "box">;
  /** Print the names on the land: all the regions that are big enough to hold theirs, or just these. */
  labels?: boolean | readonly string[];
  /** Draw a dashed frame round each inset. Default true. */
  insetFrames?: boolean;
  /** Give every region its `data-code` as a thing to press, with a pointer cursor, `role="button"` and `tabindex="-1"`, for a page to hand focus to. */
  interactive?: boolean;
  /** What a screen reader hears of the drawing, instead of "Map of the world". */
  label?: string;
  /** Put `CHIZU_STYLE` inside, so the drawing stands alone as an image. */
  style?: boolean;
  /**
   * Which named features to draw from `featureLayer`: `water` (seas, lakes and rivers), `all`, a group (`marine`,
   * `landforms`, `lakes`, `rivers`, `peaks`) or a kind (`strait`). Default none, so a map without them is drawn as it
   * always was. A feature takes a tone by its code in `tones`, like a region, and may be numbered in `callouts`; a
   * feature given a tone is drawn whether or not its group is chosen.
   */
  features?: readonly ChizuFeatureChoice[];
  /** The map's named features: `loadFeatures(map.id)`. Drawn only when its `map` is this map's id. */
  featureLayer?: ChizuFeatureLayer | null;
  /** Print the features' names. Default true. */
  featureLabels?: boolean;
  /**
   * Cities to name on the map: kuni's (`loadKuniCities` from `@johnmorrisdotca/chizu/cities`) or any list of the same
   * shape. More are named as the window shows less ground, the most populous first, each name beside its dot where it
   * covers no other city's name or dot; a city that does not fit is left out. City names are not kept clear of the
   * regions' names, the features' names or the callouts. Drawn only on a map that can place a point (the world, a country
   * alone, a local map), never on a country's regions. Where any city is named, the cities name the capitals, so the
   * features' `capitals` group is not drawn as well; a map that names none keeps it. Default none.
   */
  cities?: readonly ChizuCity[] | null;
  /** How the cities are drawn: a population floor, and whether their names are printed. */
  cityOptions?: ChizuCityOptions;
  /**
   * Airports, harbours, volcanoes and bridges to mark: `@johnmorrisdotca/chizu/airports`, `/harbours`, `/volcanoes` and
   * `/bridges` have them, or any list of the same shape, most important first. More are marked as the window shows less
   * ground, an airport as a diamond, a harbour as a ring, a volcano as a triangle and a bridge as an arch, each with its name as its title and none printed; a mark is left out where it would sit on one already
   * drawn. Drawn on a map that can place a point (the world, a country alone, a local map), never on a country's regions.
   * Default none.
   */
  ports?: readonly ChizuPort[] | null;
  /** How those places are chosen: a tier, and the kinds. */
  portOptions?: ChizuPortOptions;
  /**
   * The runways of the airports in `ports`, by airport id (`@johnmorrisdotca/chizu/runways`): each drawn from its two
   * measured ends, as wide as it is on the ground, and only once the window shows a few hundred kilometres or less. Default none.
   */
  runways?: ChizuRunways | null;
  /**
   * Lines, marks and shaded areas given as latitude and longitude (a satellite's track, a place, the night side), drawn over
   * the land in a group of their own (`cz-overlays`). The map draws what it is handed and knows nothing of what it means.
   */
  overlays?: readonly ChizuOverlay[];
};

/** A colour a drawing will carry: hex, a CSS name, `rgb()`, `hsl()` (and their `a` forms) or `var(--name)`. Nothing else, so none of it can end the attribute or the style it sits in. */
const SAFE_COLOUR = /^(#[0-9a-f]{3,8}|[a-z]{3,30}|(?:rgb|hsl)a?\([0-9a-z.,%\s/+-]{1,60}\)|var\(--[a-z0-9_-]{1,40}\))$/i;

/**
 * Whether `colour` is one `drawChizu`'s `colors` will draw.
 *
 * @example
 * ```ts
 * import { isChizuColour } from "@johnmorrisdotca/chizu/draw";
 *
 * console.log(isChizuColour("#2f6b4f"), isChizuColour("teal"), isChizuColour("red;x:y"));
 * // true true false
 * ```
 *
 * @param colour - A candidate region fill: hex, CSS name, rgb()/hsl() or a CSS variable.
 * @returns Whether `colour` is one `drawChizu`'s `colors` will draw.
 */
export const isChizuColour = (colour: string): boolean => SAFE_COLOUR.test(colour.trim());

const escapeHtml = escapeXml;

/** The label's font size, as a share of the window's width. */
const LABEL_RATIO = 0.016;

/**
 * A map as SVG text: the sea, every region's land with its tone, the frames of its insets, and optionally the names
 * and the numbered callouts. A string, so it works on a server, in a build step, in an email or in `innerHTML`; the
 * look comes from `CHIZU_STYLE` (set `style: true` to carry it inside).
 *
 * Each region is a `<g class="cz-region" data-code="…">` holding a `<path class="cz-land">` for each piece (an inset's
 * region is one piece moved into its box). On a map that wraps, a window that overhangs the cut draws the land again
 * on the other side.
 *
 * @example
 * ```ts
 * import WORLD from "@johnmorrisdotca/chizu/world";
 * import { drawChizu } from "@johnmorrisdotca/chizu/draw";
 * import { focusBox } from "@johnmorrisdotca/chizu";
 *
 * const svg = drawChizu(WORLD, { box: focusBox(WORLD, ["JP"]), tones: { JP: "selected" }, labels: ["JP"], language: "ja" });
 * console.log(svg.startsWith("<svg"), svg.includes("<title>日本</title>"));
 * // true true
 * ```
 *
 * @param map - The native map or map fields required by this signature; coordinates and region codes belong to its canvas.
 * @param options - The optional native drawing, matching, layout or quiz settings described by this signature.
 * @returns The SVG text of the native map, with the requested layers, tones, labels and callouts.
 */
export function drawChizu(map: ChizuMap, options: ChizuDrawOptions = {}): string {
  const language = options.language ?? "en";
  const box = options.box ?? wholeMapBox(map);
  const outlines = mapOutlines(map);
  const offsets = mapWrapsAround(map) ? wrapOffsets(box, map.width) : [0];
  const interactive = options.interactive === true;
  const tones = options.tones ?? {};
  const colors = options.colors ?? {};
  // The cities, placed first: where any is named they name the capitals, so the features' capitals are not drawn as well;
  // a map that names none (a country's regions) keeps its capitals and seats.
  const placedCities =
    options.cities && options.cities.length > 0
      ? citiesSvg(map, options.cities, box, offsets, { language, ...options.cityOptions })
      : "";
  const citiesNamed = placedCities !== "";
  // The features chosen, and any other that is given a tone: a sea chosen from a list is drawn though its group is off.
  const shown: ChizuFeature[] =
    options.featureLayer && options.featureLayer.map === map.id
      ? (() => {
          const chosen = new Set(featuresShown(options.featureLayer, options.features ?? []));
          return options.featureLayer.features.filter(
            (feature) =>
              (chosen.has(feature) || tones[feature.code] !== undefined) &&
              !(citiesNamed && feature.group === "capitals" && tones[feature.code] === undefined),
          );
        })()
      : [];
  const layerOf = (group: ChizuFeatureGroup) => {
    if (!shown.some((feature) => feature.group === group)) return "";
    const shapes = featureShapes(shown, group, box, { language, tones, interactive });
    return offsets
      .map(
        (offset) =>
          `<g class="cz-features" data-group="${group}"${offset === 0 ? "" : ` transform="translate(${num(offset)} 0)"`}>${shapes}</g>`,
      )
      .join("");
  };
  const insetOf = new Map<string, ChizuInset[]>();
  for (const inset of map.insets) insetOf.set(String(inset.code), [...(insetOf.get(String(inset.code)) ?? []), inset]);

  const regionGroup = (index: number) => {
    const region = map.regions[index]!;
    const tone = tones[region.code];
    const colour =
      Object.hasOwn(colors, region.code) &&
      typeof colors[region.code] === "string" &&
      isChizuColour(colors[region.code]!)
        ? colors[region.code]!.trim()
        : undefined;
    const pieces = mapRegionPieces(region, insetOf.get(String(region.code)) ?? null);
    const attributes = `class="cz-region${tone ? ` cz-tone-${escapeHtml(tone)}` : ""}" data-code="${escapeHtml(region.code)}"${tone ? ` data-tone="${escapeHtml(tone)}"` : ""}${colour ? ` data-color="${escapeHtml(colour)}" style="--cz-color:${escapeHtml(colour)}"` : ""}${interactive ? ` data-interactive="true" role="button" tabindex="-1" aria-label="${escapeHtml(nameOf(region, language))}"` : ""}`;
    const paths = pieces
      .map(
        (piece) =>
          `<path class="cz-land" d="${piece.d}"${piece.transform ? ` transform="${insetTransformAttribute(piece.transform)}"` : ""}/>`,
      )
      .join("");
    return `<g ${attributes}><title>${escapeHtml(nameOf(region, language))}</title>${paths}</g>`;
  };
  const land = map.regions.map((_, index) => regionGroup(index)).join("");

  const copies = offsets
    .map((offset) =>
      offset === 0
        ? `<g class="cz-land-copy">${land}</g>`
        : `<g class="cz-land-copy" transform="translate(${num(offset)} 0)">${land}</g>`,
    )
    .join("");

  const frames =
    options.insetFrames === false
      ? ""
      : map.insets
          .map(
            (inset) =>
              `<rect class="cz-inset" data-code="${escapeHtml(inset.code)}" x="${num(inset.box.x)}" y="${num(inset.box.y)}" width="${num(inset.box.width)}" height="${num(inset.box.height)}"/>`,
          )
          .join("");

  let labels = "";
  if (options.labels) {
    const size = box.width * LABEL_RATIO;
    const only = options.labels === true ? null : new Set(options.labels.map(String));
    const parts: string[] = [];
    for (const offset of offsets) {
      map.regions.forEach((region, index) => {
        if (only !== null && !only.has(region.code)) return;
        const outline = outlines[index]!;
        const at = outline.anchor ?? region.centroid;
        const name = nameOf(region, language);
        const widest = Math.max(0, ...outline.rings.map((ring) => ring.maxX - ring.minX));
        if (only === null && name.length * size * (language === "ja" ? 1 : 0.55) > widest * 1.15) return;
        const x = at[0] + offset;
        if (x < box.x || x > box.x + box.width || at[1] < box.y || at[1] > box.y + box.height) return;
        parts.push(
          `<text class="cz-label" x="${num(x)}" y="${num(at[1])}" font-size="${num(size)}" data-code="${escapeHtml(region.code)}">${escapeHtml(name)}</text>`,
        );
      });
    }
    labels = `<g class="cz-labels">${parts.join("")}</g>`;
  }

  let callouts = "";
  if (options.callouts) {
    const request = Array.isArray(options.callouts)
      ? { codes: options.callouts as readonly string[] }
      : (options.callouts as Omit<CalloutRequest, "box">);
    const spots = layoutCallouts(map, { features: shown, ...request, box });
    callouts = calloutsSvg(
      spots,
      (code) => map.regions.find((entry) => entry.code === code) ?? shown.find((entry) => entry.code === code),
      language,
      interactive,
    );
  }

  const label =
    options.label ?? chizuSay(language, "map", { name: language === "ja" ? (map.nameJa ?? map.name) : map.name });
  const style = options.style ? `<style>${CHIZU_STYLE}</style>` : "";
  // A sea is drawn where it is, so the boxes a map draws its far islands in are given the plain sea again over it.
  const boxSea = shown.some((feature) => feature.group === "marine")
    ? map.insets
        .map(
          (inset) =>
            `<rect class="cz-inset-sea" x="${num(inset.box.x)}" y="${num(inset.box.y)}" width="${num(inset.box.width)}" height="${num(inset.box.height)}"/>`,
        )
        .join("")
    : "";
  const named =
    shown.length > 0 && options.featureLabels !== false ? featureLabels(shown, box, offsets, { language, tones }) : "";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" class="chizu" viewBox="${num(box.x)} ${num(box.y)} ${num(box.width)} ${num(box.height)}" role="${interactive ? "group" : "img"}" aria-label="${escapeHtml(label)}" data-map="${escapeHtml(map.id)}">` +
    style +
    `<rect class="cz-sea" x="${num(box.x)}" y="${num(box.y)}" width="${num(box.width)}" height="${num(box.height)}"/>` +
    layerOf("marine") +
    boxSea +
    copies +
    layerOf("landforms") +
    layerOf("lakes") +
    layerOf("rivers") +
    layerOf("peaks") +
    layerOf("capitals") +
    frames +
    labels +
    named +
    placedCities +
    (options.ports && options.runways
      ? runwaysSvg(map, options.ports, options.runways, box, offsets, { ...options.portOptions })
      : "") +
    (options.ports && options.ports.length > 0
      ? portsSvg(map, options.ports, box, offsets, { language, ...options.portOptions })
      : "") +
    (options.overlays && options.overlays.length > 0 ? overlaysSvg(map, options.overlays, box) : "") +
    callouts +
    `</svg>`
  );
}

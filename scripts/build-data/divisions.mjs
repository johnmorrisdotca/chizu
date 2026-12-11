import { subdivisionByName } from "@johnmorrisdotca/kuni/subdivisions";
import {
  geoAlbers,
  geoArea,
  geoAzimuthalEqualArea,
  geoCentroid,
  geoConicEqualArea,
  geoContains,
  geoPath,
} from "d3-geo";
import { gapBetween, isoCodes, polygonsOf, regionFields, withRegionCodes } from "../build-data.mjs";
import { NATURAL_EARTH, ONS, ONS_ISO, ONS_TYPES, TERRITORY_PARTS } from "../data-config.mjs";
import { source } from "../natural-earth.mjs";
import { dissolve } from "./dissolve.mjs";
import { simplifyShared } from "./geo.mjs";
import {
  COUNTRY_SIDE,
  EARTH_RADIUS_KM,
  keepDegrees,
  keepScale,
  keepTranslate,
  NEAR_DEGREES,
  neighboursBySharedPoints,
  regionOf,
  SMALL_KM2,
} from "./geometry.mjs";
import { fittedProjection, insetProjection } from "./projection.mjs";
import { geoSources, identityOf, insetProjections, namesOf, projections } from "./world.mjs";

// ---- Each country alone -----------------------------------------------------------------------------------------

export const DEGREES = 180 / Math.PI;

/**
 * The pieces of a country that are drawn on its own map: its largest piece, and every piece within `NEAR_DEGREES`
 * of it, or of a piece that is. France's Corsica comes, its Guiana, Réunion and Pacific islands do not (they are on
 * the world map). A country that is one piece or a handful close together is drawn whole.
 */
export function corePieces(geometry) {
  const polygons = polygonsOf(geometry);
  const sizes = polygons.map((polygon) => geoArea({ type: "Polygon", coordinates: polygon }));
  const biggest = sizes.indexOf(Math.max(...sizes));
  const kept = new Set([biggest]);
  let grew = true;
  while (grew) {
    grew = false;
    for (let i = 0; i < polygons.length; i += 1) {
      if (kept.has(i)) continue;
      if ([...kept].some((k) => gapBetween(polygons[i], polygons[k]) <= NEAR_DEGREES)) {
        kept.add(i);
        grew = true;
      }
    }
  }
  return polygons.filter((_, i) => kept.has(i));
}

/** One country on its own canvas. A place cut from another file (`cutOutlines`) is drawn from that file as it is, its `__file` naming the layer and scale. */
export function buildCountry(feature, near, fine) {
  const p = feature.properties;
  const code = p.__code;
  const area = geoArea(feature) * EARTH_RADIUS_KM ** 2;
  const finer = !p.__file && area < SMALL_KM2 ? fine.get(p.ADM0_A3) : undefined;
  const [, scale, layer] = p.__file?.match(/^ne_(\d+m)_admin_0_(\w+)\.geojson$/) ?? [];
  const pieces = corePieces((finer ?? feature).geometry);
  const geometry = { type: "MultiPolygon", coordinates: pieces };
  // A country round the South Pole (Antarctica) is centred on it, 0° up, as polar maps draw it.
  const [lon, lat] = geoContains(geometry, [0, -90]) ? [0, -90] : geoCentroid(geometry);
  const projection = geoAzimuthalEqualArea()
    .rotate([-lon, -lat])
    .fitExtent(
      [
        [0, 0],
        [COUNTRY_SIDE, COUNTRY_SIDE],
      ],
      geometry,
    );
  const draw = geoPath(projection);
  const [[x0, y0], [x1, y1]] = draw.bounds(geometry);
  const [tx, ty] = projection.translate();
  projection.translate([tx - x0, ty - y0]);
  const width = Math.round(x1 - x0);
  const height = Math.round(y1 - y0);
  const shown = { ...feature, geometry };
  const region = regionOf(geoPath(projection), shown, {
    code,
    ...namesOf(p, code),
    ...identityOf(p, code),
    ...(TERRITORY_PARTS[code] ? { territoryPart: true } : {}),
    path: "",
    neighbors: near,
  });
  const names = namesOf(p, code);
  projections.set(`country-${code.toLowerCase()}`, projection);
  return {
    id: `country-${code.toLowerCase()}`,
    kind: "country",
    name: names.name,
    ...(names.nameJa ? { nameJa: names.nameShortJa ?? names.nameJa } : {}),
    regionName: "Country",
    regionNamePlural: "Countries",
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    wraps: false,
    projection: {
      kind: "azimuthal-equal-area",
      centre: [keepDegrees(lon), keepDegrees(lat)],
      scale: keepScale(projection.scale()),
      translate: projection.translate().map(keepTranslate),
    },
    insets: [],
    source: `Natural Earth ${NATURAL_EARTH.version} admin-0 ${layer ? layer.replace("_", " ") : "countries"}, ${scale ? `1:${scale}` : finer ? "1:10m" : "1:50m"}, Lambert azimuthal equal-area centred on the country, longer side ${COUNTRY_SIDE}`,
    regions: [region],
  };
}

// ---- Great Britain from the ONS ----------------------------------------------------------------------------------

/** Where `gb-2025`'s regions are drawn from, written on its maps: the ONS's two lines of attribution with it. */
export const GB_SOURCE = `${ONS.name}, simplified to ${ONS.simplify.toleranceKm} km, for England, Scotland and Wales (${ONS.attribution.join(". ")}); Natural Earth ${NATURAL_EARTH.version} admin-1 states and provinces, 1:10m, for Northern Ireland`;

/**
 * A geometry with each hole in the polygon around it. The ONS's file gives one hole (Nottingham's, in Nottinghamshire)
 * as a polygon of its own, wound as a hole, which d3-geo would draw as all the earth but Nottingham.
 */
function holesInPlace(geometry) {
  if (geometry.type !== "MultiPolygon") return geometry;
  const isHole = (polygon) => geoArea({ type: "Polygon", coordinates: [polygon[0]] }) > 2 * Math.PI;
  const outer = geometry.coordinates.filter((polygon) => !isHole(polygon)).map((polygon) => [...polygon]);
  for (const hole of geometry.coordinates.filter(isHole)) {
    const around = outer.find((polygon) => geoContains({ type: "Polygon", coordinates: [polygon[0]] }, hole[0][0]));
    if (!around) throw new Error("the ONS's file has a hole with no polygon around it");
    around.push(hole[0]);
  }
  return { type: "MultiPolygon", coordinates: outer };
}

/**
 * Natural Earth's admin-1 file with Great Britain's councils (England, Scotland and Wales) from the ONS added, for
 * `gb-2025` (data-config/ons.mjs): simplified with the borders kept one line, marked `ons`, and given the fields
 * Natural Earth's regions have but `iso_a2`, so that no other map takes them. A unit's ISO code is kuni's subdivision
 * of exactly its name, or ONS_ISO's; one with neither has none, and the build stops unless ISO_JOIN says why.
 */
export async function withOns(collection) {
  const ons = (await source(ONS.file)).features
    .filter((feature) => !feature.properties.CTYUA25CD.startsWith("N"))
    .map((feature) => ({ ...feature, geometry: holesInPlace(feature.geometry) }));
  const { geometries } = simplifyShared(ons, ONS.simplify);
  const britain = ons.map((feature, index) => {
    const { CTYUA25CD: code, CTYUA25NM: name } = feature.properties;
    const byName = subdivisionByName(name, { country: "GB", level: 2 });
    const type = ONS_TYPES[code.slice(0, 3)];
    if (!type) throw new Error(`${code} (${name}): no kind in ONS_TYPES`);
    return {
      type: "Feature",
      properties: {
        ons: true,
        adm1_code: code,
        iso_3166_2: ONS_ISO[code] ?? (byName?.name.en === name ? byName.code : null),
        name,
        name_en: name,
        type_en: type,
        geonunit: { E: "England", S: "Scotland", W: "Wales" }[code[0]],
      },
      geometry: geometries[index],
    };
  });
  return { ...collection, features: [...collection.features, ...britain] };
}

function regionsOf(draw, features, config) {
  const near = neighboursBySharedPoints(features, (feature) => feature.properties.__code);
  const isos = isoCodes(config.code, features);
  const regions = features.map((feature, index) =>
    regionOf(draw, feature, {
      ...regionFields(config, feature, isos[index].iso, isos[index].shared),
      neighbors: near[index],
    }),
  );
  regions.sort((a, b) => a.code.localeCompare(b.code));
  return regions;
}

/** A country's regions joined into the units of a reform (`config.units`, Vietnam's of 2025), matched on their codes. */
function joined(config, rawFeatures) {
  const { unchanged, merged, cities } = config.units;
  const units = [
    ...unchanged.map((code) => ({ code, from: [code] })),
    ...merged.map((unit) => ({ code: unit.code, from: unit.from.map(([code]) => code) })),
  ].map((unit) => ({ ...unit, properties: { type_en: cities.includes(unit.code) ? "City" : "Province" } }));
  return dissolve(rawFeatures.filter(config.filter), units, config.codeFn);
}

/**
 * One map of a country's regions. A dated map of a country that has one already (`key`, Vietnam's `vn-2025`; or a
 * `code` with the year and its `country`, the United Kingdom's `GB-2025`) is a file of its own, and its lines in
 * ISO_JOIN and NAME_FIXES are keyed by it (`VN-2025:07`, `GB-2025:E06000063`), not by the country's code.
 */
export function buildDivisions(config, rawFeatures, countryNames) {
  const key = config.key ?? config.code.toLowerCase();
  const id = `divisions-${key}`;
  const features = withRegionCodes(config, config.units ? joined(config, rawFeatures) : rawFeatures);
  if (features.length === 0) throw new Error(`no regions for ${config.code}`);
  geoSources.set(id, features);
  const projection = config
    .projection()
    .fitSize([config.width, config.height], { type: "FeatureCollection", features });
  const regions = regionsOf(geoPath(projection), features, { ...config, code: key.toUpperCase() });
  projections.set(id, projection);
  return {
    id,
    kind: "divisions",
    name: config.countryName,
    ...(countryNames.get(config.country ?? config.code)?.nameJa
      ? { nameJa: countryNames.get(config.country ?? config.code).nameJa }
      : {}),
    regionName: config.divisionTypeName,
    regionNamePlural: config.divisionTypePlural,
    viewBox: `0 0 ${config.width} ${config.height}`,
    width: config.width,
    height: config.height,
    wraps: false,
    projection: {
      kind: "other",
      description: `d3-geo ${config.projection
        .toString()
        .replace(/^\(\) => /, "")
        .replace(/\s+/g, " ")}, fitted to ${config.width}x${config.height}`,
      canvas: fittedProjection(config.projectionKind ?? "transverse-mercator", projection),
    },
    insets: [],
    source: `${config.code === "GB-2025" ? GB_SOURCE : `Natural Earth ${NATURAL_EARTH.version} admin-1 states and provinces, 1:10m`}, ${config.units ? `${config.units.note}, ` : ""}fitted to ${config.width}x${config.height}`,
    regions,
  };
}

function hawaiiProjection(scale) {
  return geoConicEqualArea().parallels([8, 18]).rotate([157, 0]).center([0, 20]).scale(scale).translate([0, 0]);
}

/**
 * The United States: the lower forty-eight and the District in an Albers equal-area conic, and Alaska and Hawaii each
 * in a conic of its own at the same scale, then drawn in boxes of their own under the lower forty-eight (the map's
 * `insets`), the way every published map of the country does it.
 */
export function buildUnitedStates(rawFeatures, countryNames) {
  const config = { code: "US", regionFn: (f) => f.properties.region || "United States" };
  const states = withRegionCodes(
    { filter: (f) => f.properties.iso_a2 === "US", codeFn: (f) => f.properties.postal },
    rawFeatures,
  );
  geoSources.set("divisions-us", states);
  const lower = states.filter((f) => f.properties.__code !== "AK" && f.properties.__code !== "HI");
  const width = 1000;
  const mainHeight = 600;
  const main = geoAlbers().fitExtent(
    [
      [0, 0],
      [width, mainHeight],
    ],
    { type: "FeatureCollection", features: lower },
  );
  const k = main.scale();
  const alaska = geoConicEqualArea().parallels([55, 65]).rotate([154, 0]).center([0, 62]).scale(k).translate([0, 0]);
  const hawaii = hawaiiProjection(k);
  const near = neighboursBySharedPoints(states, (feature) => feature.properties.__code);
  const isos = isoCodes(config.code, states);
  const regions = states.map((feature, index) => {
    const p = feature.properties;
    const projection = p.__code === "AK" ? alaska : p.__code === "HI" ? hawaii : main;
    return regionOf(geoPath(projection), feature, {
      ...regionFields(config, feature, isos[index].iso, isos[index].shared),
      neighbors: near[index],
    });
  });
  regions.sort((a, b) => a.code.localeCompare(b.code));
  projections.set("divisions-us", main);
  insetProjections.set("divisions-us", { AK: alaska, HI: hawaii });
  const height = 740;
  const insets = [
    { code: "AK", box: { x: 20, y: 610, width: 360, height: 120 } },
    { code: "HI", box: { x: 400, y: 640, width: 230, height: 90 } },
  ];
  return {
    id: "divisions-us",
    kind: "divisions",
    name: "United States",
    ...(countryNames.get("US")?.nameJa ? { nameJa: countryNames.get("US").nameJa } : {}),
    regionName: "State",
    regionNamePlural: "States",
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    wraps: false,
    projection: {
      kind: "other",
      description: `d3-geo geoAlbers for the lower 48, a conic equal-area of its own for Alaska and for Hawaii, at one scale; fitted to ${width}x${mainHeight}`,
      canvas: fittedProjection("conic-equal-area", main),
      insets: insets.map((inset) =>
        insetProjection(
          regions.find((region) => region.code === inset.code),
          inset,
          fittedProjection("conic-equal-area", inset.code === "AK" ? alaska : hawaii),
        ),
      ),
    },
    insets,
    source: `Natural Earth ${NATURAL_EARTH.version} admin-1 states and provinces, 1:10m; Alaska and Hawaii drawn in boxes under the lower 48`,
    regions,
  };
}

/** The US and Canada on one canvas, with Alaska adjoining Canada and Hawaii in a box in the Pacific. */
export function buildUnitedStatesCanada(us, ca) {
  const features = [...geoSources.get(us.id), ...geoSources.get(ca.id)];
  const codeOf = (feature) => feature.properties.__code;
  const names = new Map([...us.regions, ...ca.regions].map((region) => [region.code, region]));
  if (names.size !== features.length) throw new Error("US and Canada region codes must be unique on the combined map");
  const mainland = { type: "FeatureCollection", features: features.filter((feature) => codeOf(feature) !== "HI") };
  const width = 1000;
  const margin = 12;
  // The central meridian balances Alaska and the Atlantic. The parallels straddle the contiguous US and Canada.
  const main = geoAlbers()
    .parallels([35, 62])
    .rotate([110, 0])
    .center([0, 52])
    .fitWidth(width - 2 * margin, mainland);
  const [x, y] = main.translate();
  main.translate([x + margin, y + margin]);
  const drawMain = geoPath(main);
  const height = Math.ceil(drawMain.bounds(mainland)[1][1] + margin);
  const hawaii = hawaiiProjection(main.scale());
  const drawHawaii = geoPath(hawaii);
  const inset = { code: "HI", box: { x: margin, y: height - margin - 90, width: 230, height: 90 } };
  const near = neighboursBySharedPoints(features, codeOf);
  const regions = features.map((feature, index) => {
    const code = codeOf(feature);
    return regionOf(code === "HI" ? drawHawaii : drawMain, feature, { ...names.get(code), neighbors: near[index] });
  });
  regions.sort((a, b) => a.code.localeCompare(b.code));
  return {
    id: "divisions-us-ca",
    kind: "divisions",
    name: "United States and Canada",
    nameJa: "アメリカ合衆国とカナダ",
    regionName: "State, province or territory",
    regionNamePlural: "States, provinces and territories",
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    wraps: false,
    projection: {
      kind: "other",
      description:
        "Albers equal-area conic for the United States and Canada, with a separate equal-area conic for Hawaii",
      canvas: fittedProjection("conic-equal-area", main),
      insets: [
        insetProjection(
          regions.find((region) => region.code === inset.code),
          inset,
          fittedProjection("conic-equal-area", hawaii),
        ),
      ],
    },
    insets: [inset],
    source: `Natural Earth ${NATURAL_EARTH.version} admin-1 states and provinces, 1:10m; Hawaii drawn in a box`,
    regions,
  };
}

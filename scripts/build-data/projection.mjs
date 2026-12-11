import { mapRegionPieces, parseMapRings } from "../../src/outlines.ts";
import { fixed, keepDegrees } from "./geometry.mjs";

// Fit first in d3-geo. Keep the projected origin after d3's recentering, not its public translate setting.
const roundFit = fixed(6);

export function fittedProjection(formula, projection) {
  const [lon, lat] = projection.rotate();
  return {
    formula,
    meridian: keepDegrees(-lon),
    scale: roundFit(projection.scale()),
    translate: projection([-lon, -lat]).map(roundFit),
    ...(formula === "transverse-mercator" ? { latitude: keepDegrees(-lat) } : {}),
    ...(projection.parallels ? { parallels: projection.parallels().map(keepDegrees) } : {}),
  };
}

export function insetProjection(region, inset, data) {
  const piece = mapRegionPieces(region, inset).find((one) => one.transform);
  if (!piece) throw new Error(`no geometry in inset ${region.code}`);
  const { transform } = piece;
  const rings = parseMapRings(piece.d, transform);
  return {
    box: inset.box,
    bounds: [
      Math.min(...rings.map((ring) => ring.minX)),
      Math.min(...rings.map((ring) => ring.minY)),
      Math.max(...rings.map((ring) => ring.maxX)),
      Math.max(...rings.map((ring) => ring.maxY)),
    ].map(roundFit),
    projection: {
      ...data,
      scale: roundFit(data.scale * transform.scale),
      translate: [
        roundFit(data.translate[0] * transform.scale + transform.x),
        roundFit(data.translate[1] * transform.scale + transform.y),
      ],
    },
  };
}

// Spherical formulas from Snyder, Map Projections—A Working Manual (USGS Professional Paper 1395).
// The data build uses d3-geo. The fitted scale and origin place the same formulas on the SVG canvas.

type ConicFormula = "conic-equal-area" | "conic-conformal" | "conic-equidistant";

export type FittedProjection = {
  meridian: number;
  scale: number;
  translate: [number, number];
} & (
  | { formula: "mercator" }
  | { formula: "transverse-mercator"; latitude: number }
  | { formula: ConicFormula; parallels: [number, number] }
);

const RAD = Math.PI / 180;
const HALF_PI = Math.PI / 2;
const EPSILON = 1e-12;

/** The longitude relative to the central meridian, in [-180, 180). */
export function wrapLongitude(lon: number): number {
  return ((((lon + 180) % 360) + 360) % 360) - 180;
}

/** The signed radius and its offset are in units of the sphere's radius. */
function conic(formula: ConicFormula, parallels: [number, number]) {
  const a = parallels[0] * RAD;
  const b = parallels[1] * RAD;
  if (formula === "conic-equal-area") {
    const n = (Math.sin(a) + Math.sin(b)) / 2;
    const c = Math.cos(a) ** 2 + 2 * n * Math.sin(a);
    return {
      n,
      origin: Math.sqrt(c) / n,
      radius: (lat: number) => Math.sqrt(c - 2 * n * Math.sin(lat)) / n,
      latitude: (r: number) => {
        const sine = (c - (n * r) ** 2) / (2 * n);
        return Math.abs(sine) <= 1 + EPSILON ? Math.asin(Math.max(-1, Math.min(1, sine))) : NaN;
      },
    };
  }
  if (formula === "conic-conformal") {
    const tangent = (lat: number) => Math.tan(Math.PI / 4 + lat / 2);
    const n = a === b ? Math.sin(a) : Math.log(Math.cos(a) / Math.cos(b)) / Math.log(tangent(b) / tangent(a));
    const f = (Math.cos(a) * tangent(a) ** n) / n;
    return {
      n,
      origin: f,
      radius: (lat: number) => f / tangent(lat) ** n,
      latitude: (r: number) => 2 * Math.atan((f / r) ** (1 / n)) - HALF_PI,
    };
  }
  const n = a === b ? Math.sin(a) : (Math.cos(a) - Math.cos(b)) / (b - a);
  const g = Math.cos(a) / n + a;
  return { n, origin: g, radius: (lat: number) => g - lat, latitude: (r: number) => g - r };
}

/** Easting and northing in units of the sphere's radius. */
function fittedRaw(p: FittedProjection, lon: number, lat: number): [number, number] {
  if (p.formula === "mercator") return [lon, Math.asinh(Math.tan(lat))];
  if (p.formula === "transverse-mercator") {
    const tilt = p.latitude * RAD;
    const x = Math.cos(lat) * Math.cos(lon);
    const z = Math.sin(lat);
    // Rotate the origin's latitude to the equator, then put the Mercator cylinder on its side.
    return [
      Math.atanh(Math.cos(lat) * Math.sin(lon)),
      Math.atan2(z * Math.cos(tilt) - x * Math.sin(tilt), x * Math.cos(tilt) + z * Math.sin(tilt)),
    ];
  }
  const { n, origin, radius } = conic(p.formula, p.parallels);
  if (p.formula === "conic-conformal" && lat * n < 0 && Math.abs(lat) === HALF_PI) return [NaN, NaN];
  const r = radius(lat);
  return [r * Math.sin(n * lon), origin - r * Math.cos(n * lon)];
}

export function projectFitted(p: FittedProjection, lon: number, lat: number): [number, number] | null {
  if (!Number.isFinite(lon) || !Number.isFinite(lat) || Math.abs(lat) > 90) return null;
  if (p.formula === "mercator" && Math.abs(lat) === 90) return null;
  const [x, y] = fittedRaw(p, wrapLongitude(lon - p.meridian) * RAD, lat * RAD);
  return Number.isFinite(x) && Number.isFinite(y) ? [p.translate[0] + p.scale * x, p.translate[1] - p.scale * y] : null;
}

function unfittedRaw(p: FittedProjection, x: number, y: number): [number, number] {
  if (p.formula === "mercator") return [x, Math.atan(Math.sinh(y))];
  if (p.formula === "transverse-mercator") {
    const tilt = p.latitude * RAD;
    const east = Math.tanh(x);
    const along = 1 / Math.cosh(x);
    const lon = Math.atan2(east, along * Math.cos(y + tilt));
    const lat = Math.atan2(along * Math.sin(y + tilt), Math.hypot(east, along * Math.cos(y + tilt)));
    return [lon, lat];
  }
  const { n, origin, latitude } = conic(p.formula, p.parallels);
  const sign = Math.sign(n);
  const north = origin - y;
  return [Math.atan2(sign * x, sign * north) / n, latitude(sign * Math.hypot(x, north))];
}

export function unprojectFitted(p: FittedProjection, x: number, y: number): [number, number] | null {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  const [lon, lat] = unfittedRaw(p, (x - p.translate[0]) / p.scale, (p.translate[1] - y) / p.scale);
  if (!(Math.abs(lon) <= Math.PI + EPSILON && Math.abs(lat) <= HALF_PI + EPSILON)) return null;
  return [wrapLongitude(p.meridian + lon / RAD), lat / RAD];
}

// The demo's Places row: airports, harbours, volcanoes, bridges or the edges of the Earth's plates over the map, one at
// a time, each list fetched the first time it is asked for and kept in the address as places=….
import { $, language, live, remember, say, state } from "./demo-core.js";
import { overlayOptions } from "./demo-overlays.js";

const LISTS = {
  airports: () => import("./dist/airports-entry.js").then((m) => ({ ports: m.AIRPORTS, credit: m.AIRPORTS_CREDIT })),
  harbours: () => import("./dist/harbours-entry.js").then((m) => ({ ports: m.HARBOURS, credit: m.HARBOURS_CREDIT })),
  volcanoes: () =>
    import("./dist/volcanoes-entry.js").then((m) => ({ ports: m.VOLCANOES, credit: m.VOLCANOES_CREDIT })),
  bridges: () => import("./dist/bridges-entry.js").then((m) => ({ ports: m.BRIDGES, credit: m.BRIDGES_CREDIT })),
  plates: () =>
    import("./dist/plates-entry.js").then((m) => ({ overlays: m.PLATE_EDGES.flatMap(lines), credit: m.PLATES_CREDIT })),
};

let credit;

export const PLACES = ["off", ...Object.keys(LISTS)];

/** An edge of two plates as lines: thick and red where one goes under the other. */
const lines = (edge) =>
  edge.lines.map((line) => ({
    kind: "line",
    points: line.map(([lon, lat]) => [lat, lon]),
    color: edge.under ? "var(--cz-volcano)" : "var(--cz-bridge)",
    width: edge.under ? 2.5 : 1.5,
    id: edge.id,
  }));

/** Puts the chosen places on the map, beside the page's own overlays, with their credit under it. */
export async function showPlaces() {
  const asked = state.places;
  const found = asked === "off" ? {} : await LISTS[asked]();
  if (state.places !== asked) return;
  state.placeLines = found.overlays ?? [];
  credit = found.credit;
  live.mount.set({ ports: found.ports ?? null });
  live.mount.set(overlayOptions(state.overlays));
  showPlacesNote();
}

/** Under the map: whose list it is, or that a map of regions has none of them. */
export function showPlacesNote() {
  const note = $("places-credit");
  note.hidden = state.places === "off";
  note.textContent = state.mapKey.startsWith("divisions:") ? say("placesNone") : (credit?.[language.lang] ?? "");
}

export function choosePlaces(value, drawn) {
  state.places = value;
  remember({ places: value === "off" ? null : value });
  drawn();
  void showPlaces();
}

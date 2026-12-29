import { afterEach, describe, expect, it, vi } from "vitest";
import { loadCountry } from "./load-entry.ts";
import { mapSource } from "./mountSource.ts";
import type { ChizuMap } from "./types.ts";
import { type ChizuViewData, type ChizuViewId, withView } from "./views.ts";
import * as viewLoader from "./viewsLoad.ts";
import WORLD from "./world-entry.ts";

afterEach(() => vi.restoreAllMocks());

describe("a mounted map's optional layers", () => {
  it("draws the default immediately, then applies a requested point of view when it arrives", async () => {
    let view: ChizuViewId | null = "ukr";
    let displayed: ChizuMap = WORLD;
    const expected = withView(WORLD, await viewLoader.loadView("ukr"));
    const loadView = vi.spyOn(viewLoader, "loadView");
    const source = mapSource(
      () => ({ view }),
      () => {
        displayed = source.dotted(WORLD);
      },
    );
    source.load();
    source.sync();
    expect(displayed).toBe(WORLD);

    await vi.dynamicImportSettled();
    expect(loadView).toHaveBeenCalledExactlyOnceWith("ukr");
    expect(displayed).toEqual(expected);

    view = null;
    source.sync();
    expect(displayed).toBe(WORLD);
  });

  it("keeps Japan's outline of Russia on a redraw after Ukraine's view arrives late", async () => {
    const russia = (await loadCountry("ru"))!;
    const ukr = await viewLoader.loadView("ukr");
    const jpn = await viewLoader.loadView("jpn");
    const expected = withView(russia, jpn).regions[0]!.path;
    expect(expected).not.toBe(russia.regions[0]!.path);

    let finishUkraine: (data: ChizuViewData) => void = vi.fn();
    let finishJapan: (data: ChizuViewData) => void = vi.fn();
    const ukraine = new Promise<ChizuViewData>((resolve) => {
      finishUkraine = resolve;
    });
    const japan = new Promise<ChizuViewData>((resolve) => {
      finishJapan = resolve;
    });
    const loadView = vi.spyOn(viewLoader, "loadView").mockReturnValueOnce(ukraine).mockReturnValueOnce(japan);
    let view: ChizuViewId = "ukr";
    const redraw = vi.fn();
    const source = mapSource(() => ({ view }), redraw);
    source.load();
    await vi.dynamicImportSettled();
    expect(loadView).toHaveBeenCalledExactlyOnceWith("ukr");

    view = "jpn";
    source.sync();
    await vi.dynamicImportSettled();
    expect(loadView).toHaveBeenLastCalledWith("jpn");
    finishJapan(jpn);
    await vi.dynamicImportSettled();
    expect(source.dotted(russia).regions[0]!.path).toBe(expected);

    // One redraw when the choice changed, one when its outlines arrived.
    expect(redraw).toHaveBeenCalledTimes(2);

    finishUkraine(ukr);
    await vi.dynamicImportSettled();
    expect(redraw).toHaveBeenCalledTimes(2);
    expect(source.dotted(russia).regions[0]!.path).toBe(expected);
  });

  it("allows a failed view load to be retried on the same map", async () => {
    let displayed: ChizuMap = WORLD;
    const loadView = vi.spyOn(viewLoader, "loadView").mockRejectedValueOnce(new Error("chunk unavailable"));
    const source = mapSource(
      () => ({ view: "ukr" }),
      () => {
        displayed = source.dotted(WORLD);
      },
    );
    source.load();
    await vi.dynamicImportSettled();
    expect(displayed).toBe(WORLD);

    source.sync();
    await vi.dynamicImportSettled();
    expect(loadView).toHaveBeenCalledTimes(2);
    expect(displayed).not.toBe(WORLD);
  });

  it("keeps a disabled layer off when the data requested before the toggle arrives", async () => {
    let smallStates = true;
    const redraw = vi.fn();
    const source = mapSource(() => ({ smallStates }), redraw);
    source.load();
    smallStates = false;
    await vi.dynamicImportSettled();
    expect(redraw).not.toHaveBeenCalled();
    expect(source.dotted(WORLD)).toBe(WORLD);

    smallStates = true;
    source.sync();
    expect(redraw).toHaveBeenCalledTimes(1);
    expect(source.dotted(WORLD).regions.map(({ code }) => code)).toContain("SG");
    expect(WORLD.regions.map(({ code }) => code)).not.toContain("SG");
  });

  it("does not redraw a map destroyed while its view and dots are loading", async () => {
    const redraw = vi.fn();
    const source = mapSource(() => ({ view: "ukr", smallStates: true }), redraw);
    source.load();
    source.stop();
    await vi.dynamicImportSettled();
    expect(redraw).not.toHaveBeenCalled();
  });
});

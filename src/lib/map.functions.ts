import { createServerFn } from "@tanstack/react-start";
import { identifyParcel, loadTerrainGrid, queryViewport } from "@/lib/pa-map.server";
import { cacheStats } from "@/lib/tile-cache.server";

export const getTerrainGrid = createServerFn({ method: "GET" }).handler(async () => {
  return loadTerrainGrid();
});

export const getMapViewport = createServerFn({ method: "POST" })
  .validator((input: { west: number; south: number; east: number; north: number; zoom: number }) => input)
  .handler(async ({ data }) => queryViewport(data));

export const identifyMapParcel = createServerFn({ method: "POST" })
  .validator((input: { lng: number; lat: number }) => input)
  .handler(async ({ data }) => identifyParcel(data.lng, data.lat));

export const getTileCacheStats = createServerFn({ method: "GET" }).handler(async () => cacheStats());

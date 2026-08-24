import type { MapBBox } from "./types";

export function lonLatToTile(lng: number, lat: number, z: number) {
  const n = 2 ** z;
  const x = Math.floor(((lng + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
  return { x: Math.max(0, Math.min(n - 1, x)), y: Math.max(0, Math.min(n - 1, y)) };
}

export function tileToLng(x: number, z: number) {
  return (x / 2 ** z) * 360 - 180;
}

export function tileToLat(y: number, z: number) {
  const n = Math.PI - (2 * Math.PI * y) / 2 ** z;
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}

export function tileBBox(x: number, y: number, z: number): MapBBox {
  return {
    west: tileToLng(x, z),
    east: tileToLng(x + 1, z),
    north: tileToLat(y, z),
    south: tileToLat(y + 1, z),
  };
}

export function xyzUrl(z: number, x: number, y: number, topo: boolean) {
  const service = topo ? "World_Topo_Map" : "World_Imagery";
  return `https://server.arcgisonline.com/ArcGIS/rest/services/${service}/MapServer/tile/${z}/${y}/${x}`;
}

export function zoomForBbox(bbox: MapBBox, maxTiles = 5) {
  const span = Math.max(bbox.east - bbox.west, bbox.north - bbox.south);
  let z = 7;
  while (z < 16) {
    const deg = 360 / 2 ** (z + 1);
    if (span / deg > maxTiles) break;
    z += 1;
  }
  return z;
}

export type RasterTileRef = { z: number; x: number; y: number; url: string; bbox: MapBBox };

export function tilesCovering(bbox: MapBBox, topo: boolean, limit = 36): RasterTileRef[] {
  let z = zoomForBbox(bbox, 6);
  for (let guard = 0; guard < 10; guard++) {
    const a = lonLatToTile(bbox.west, bbox.north, z);
    const b = lonLatToTile(bbox.east, bbox.south, z);
    const minX = Math.min(a.x, b.x);
    const maxX = Math.max(a.x, b.x);
    const minY = Math.min(a.y, b.y);
    const maxY = Math.max(a.y, b.y);
    const count = (maxX - minX + 1) * (maxY - minY + 1);
    if (count > limit && z > 6) {
      z -= 1;
      continue;
    }
    let x0 = minX;
    let x1 = maxX;
    let y0 = minY;
    let y1 = maxY;
    if (count > limit) {
      const takeC = Math.max(1, Math.ceil(Math.sqrt(limit)));
      const takeR = Math.max(1, Math.floor(limit / takeC));
      const cx = Math.floor((minX + maxX) / 2);
      const cy = Math.floor((minY + maxY) / 2);
      x0 = cx - Math.floor(takeC / 2);
      x1 = x0 + takeC - 1;
      y0 = cy - Math.floor(takeR / 2);
      y1 = y0 + takeR - 1;
    }
    const out: RasterTileRef[] = [];
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        out.push({ z, x, y, url: xyzUrl(z, x, y, topo), bbox: tileBBox(x, y, z) });
      }
    }
    return out;
  }
  return [];
}

const TEX_ORDER: string[] = [];
const TEX = new Map<string, { tex: import("three").Texture; refs: number }>();

export function rememberTexture(url: string, tex: import("three").Texture) {
  const hit = TEX.get(url);
  if (hit) {
    hit.refs += 1;
    if (hit.tex !== tex) tex.dispose();
    return hit.tex;
  }
  TEX.set(url, { tex, refs: 1 });
  TEX_ORDER.push(url);
  while (TEX_ORDER.length > 80) {
    const key = TEX_ORDER.shift();
    if (!key) break;
    const entry = TEX.get(key);
    if (!entry || entry.refs > 0) continue;
    entry.tex.dispose();
    TEX.delete(key);
  }
  return tex;
}

export function quantizeBbox(b: MapBBox, zoom: number) {
  const step = zoom >= 15 ? 0.008 : zoom >= 13 ? 0.016 : zoom >= 11 ? 0.04 : 0.1;
  const q = (n: number) => Math.floor(n / step) * step;
  return {
    west: q(b.west),
    south: q(b.south),
    east: q(b.east) + step,
    north: q(b.north) + step,
    zoom,
  };
}

export function releaseTexture(url: string) {
  const hit = TEX.get(url);
  if (!hit) return;
  hit.refs = Math.max(0, hit.refs - 1);
}

export function rasterCacheStats() {
  return { textures: TEX.size, queued: TEX_ORDER.length };
}

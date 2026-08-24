import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";

const ROOT = join(process.cwd(), ".data", "tile-cache");
const MAX_MEM = 160;
const MAX_DISK_JSON = 360;

export const TTL = {
  terrain: 7 * 86_400_000,
  dem: 30 * 86_400_000,
  counties: 86_400_000,
  viewport: 8 * 60_000,
  identify: 15 * 60_000,
  hpi: 24 * 60 * 60_000,
  macro: 6 * 60 * 60_000,
};

type Entry<T> = { exp: number; v: T };

const mem = new Map<string, Entry<unknown>>();
let hits = 0;
let misses = 0;

function ensureDir(path: string) {
  mkdirSync(path, { recursive: true });
}

function jsonPath(key: string) {
  const h = createHash("sha1").update(key).digest("hex");
  return join(ROOT, "json", h.slice(0, 2), `${h}.json`);
}

function evictMem() {
  while (mem.size > MAX_MEM) {
    const first = mem.keys().next().value;
    if (!first) break;
    mem.delete(first);
  }
}

function pruneDisk() {
  const root = join(ROOT, "json");
  if (!existsSync(root)) return;
  const files: Array<{ p: string; m: number }> = [];
  for (const a of readdirSync(root)) {
    const dir = join(root, a);
    try {
      for (const b of readdirSync(dir)) {
        const p = join(dir, b);
        files.push({ p, m: statSync(p).mtimeMs });
      }
    } catch {
      /* skip */
    }
  }
  if (files.length <= MAX_DISK_JSON) return;
  files.sort((x, y) => x.m - y.m);
  for (const f of files.slice(0, files.length - MAX_DISK_JSON)) {
    try {
      unlinkSync(f.p);
    } catch {
      /* skip */
    }
  }
}

export function cacheStats() {
  const total = hits + misses;
  return {
    hits,
    misses,
    mem: mem.size,
    hitRate: total ? Math.round((hits / total) * 100) : 0,
  };
}

export function cacheGet<T>(key: string): T | null {
  const now = Date.now();
  const m = mem.get(key);
  if (m) {
    if (m.exp > now) {
      hits += 1;
      return m.v as T;
    }
    mem.delete(key);
  }
  try {
    const p = jsonPath(key);
    if (!existsSync(p)) {
      misses += 1;
      return null;
    }
    const raw = JSON.parse(readFileSync(p, "utf8")) as Entry<T>;
    if (raw.exp < now) {
      unlinkSync(p);
      misses += 1;
      return null;
    }
    mem.set(key, raw);
    hits += 1;
    return raw.v;
  } catch {
    misses += 1;
    return null;
  }
}

export function cacheSet<T>(key: string, value: T, ttlMs: number) {
  const entry: Entry<T> = { exp: Date.now() + ttlMs, v: value };
  mem.set(key, entry);
  evictMem();
  try {
    const p = jsonPath(key);
    ensureDir(dirname(p));
    writeFileSync(p, JSON.stringify(entry));
    if (Math.random() < 0.04) pruneDisk();
  } catch {
    /* disk full / sandbox */
  }
}

export async function cacheWrap<T>(key: string, ttlMs: number, fn: () => Promise<T>): Promise<{ value: T; cached: boolean }> {
  const hit = cacheGet<T>(key);
  if (hit !== null && hit !== undefined) return { value: hit, cached: true };
  const value = await fn();
  cacheSet(key, value, ttlMs);
  return { value, cached: false };
}

export function cacheBinGet(parts: string[]): Buffer | null {
  const p = join(ROOT, ...parts);
  try {
    if (!existsSync(p)) {
      misses += 1;
      return null;
    }
    hits += 1;
    return readFileSync(p);
  } catch {
    misses += 1;
    return null;
  }
}

export function cacheBinSet(parts: string[], buf: Buffer) {
  try {
    const p = join(ROOT, ...parts);
    ensureDir(dirname(p));
    writeFileSync(p, buf);
  } catch {
    /* skip */
  }
}

export function quantizeViewport(
  b: { west: number; south: number; east: number; north: number },
  zoom: number,
) {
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

export function viewportCacheKey(b: { west: number; south: number; east: number; north: number }, zoom: number) {
  const q = quantizeViewport(b, zoom);
  return `vp:${q.zoom}:${q.west.toFixed(3)}:${q.south.toFixed(3)}:${q.east.toFixed(3)}:${q.north.toFixed(3)}`;
}

export function identifyCacheKey(lng: number, lat: number) {
  return `id:${lng.toFixed(4)}:${lat.toFixed(4)}`;
}

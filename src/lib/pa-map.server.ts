import { PNG } from "pngjs";
import { PA_BOUNDS, YORK_BOUNDS, inBounds } from "@/app/geo";
import type { MapLine, MapPoly, MapViewport, ParcelIdentify, TerrainGrid } from "@/app/types";
import { emptyUsgs, mscSearchHref, queryUsgsSite } from "@/lib/desk-feeds.server";
import {
  TTL,
  cacheBinGet,
  cacheBinSet,
  cacheGet,
  cacheSet,
  cacheWrap,
  identifyCacheKey,
  viewportCacheKey,
} from "@/lib/tile-cache.server";

const PASDA = "https://mapservices.pasda.psu.edu/server/rest/services/pasda";
const PA_PARCELS = "https://apps.pasda.psu.edu/arcgis/rest/services/PA_Parcels/MapServer";
const YORK = `${PASDA}/YorkCounty/MapServer`;
const YCPC = "https://arcweb1.ycpc.org/server/rest/services/OPEN_DATA/Parcels/FeatureServer/0";
const NHD = "https://hydro.nationalmap.gov/arcgis/rest/services/NHDPlus_HR/MapServer";
const SODA_MUNI = "https://data.pa.gov/resource/ednf-5bi6.geojson";
const TERRARIUM = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium";

type Attrs = Record<string, unknown>;

function str(v: unknown): string | null {
  if (v === null || v === undefined) return null;
  const s = String(v).trim();
  return s === "" || s === "null" ? null : s;
}

function num(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

function pick(attrs: Attrs | undefined, keys: string[]): string | null {
  if (!attrs) return null;
  for (const key of keys) {
    const hit = str(attrs[key]);
    if (hit) return hit;
  }
  return null;
}

async function getJson(url: string, timeoutMs = 12000): Promise<unknown> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

type Feat = { attributes: Attrs; geometry?: { rings?: number[][][]; paths?: number[][][] } };

async function queryEnvelope(
  url: string,
  bbox: { west: number; south: number; east: number; north: number },
  extra: Record<string, string> = {},
  timeoutMs = 10000,
): Promise<Feat[]> {
  const geometry = JSON.stringify({
    xmin: bbox.west,
    ymin: bbox.south,
    xmax: bbox.east,
    ymax: bbox.north,
    spatialReference: { wkid: 4326 },
  });
  const p = new URLSearchParams({
    f: "json",
    geometry,
    geometryType: "esriGeometryEnvelope",
    inSR: "4326",
    outSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    returnGeometry: extra.returnGeometry ?? "true",
    outFields: extra.outFields ?? "*",
    resultRecordCount: extra.resultRecordCount ?? "80",
    ...extra,
  });
  try {
    const json = (await getJson(`${url}/query?${p.toString()}`, timeoutMs)) as {
      features?: Feat[];
    };
    return json.features ?? [];
  } catch {
    return [];
  }
}

async function queryPoint(
  url: string,
  lng: number,
  lat: number,
  extra: Record<string, string> = {},
  timeoutMs = 9000,
): Promise<Feat[]> {
  const geometry = JSON.stringify({ x: lng, y: lat, spatialReference: { wkid: 4326 } });
  const p = new URLSearchParams({
    f: "json",
    geometry,
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    outSR: "4326",
    spatialRel: extra.spatialRel ?? "esriSpatialRelIntersects",
    returnGeometry: extra.returnGeometry ?? "false",
    outFields: extra.outFields ?? "*",
    resultRecordCount: extra.resultRecordCount ?? "4",
    ...extra,
  });
  try {
    const json = (await getJson(`${url}/query?${p.toString()}`, timeoutMs)) as { features?: Feat[] };
    return json.features ?? [];
  } catch {
    return [];
  }
}

function simplifyRing(ring: number[][], maxPts = 28): Array<[number, number]> {
  if (ring.length <= maxPts) {
    return ring.map((p) => [p[0], p[1]] as [number, number]);
  }
  const step = Math.ceil(ring.length / maxPts);
  const out: Array<[number, number]> = [];
  for (let i = 0; i < ring.length; i += step) out.push([ring[i][0], ring[i][1]]);
  const last = ring[ring.length - 1];
  const first = out[0];
  if (last && first && (last[0] !== first[0] || last[1] !== first[1])) out.push([last[0], last[1]]);
  return out;
}

function polysFrom(
  features: Feat[],
  idKey: string[],
  color: string,
  heightAttr?: string,
): MapPoly[] {
  const out: MapPoly[] = [];
  features.forEach((f, i) => {
    const rings = (f.geometry?.rings ?? []).map((r) => simplifyRing(r));
    if (!rings.length) return;
    const id = pick(f.attributes, idKey) ?? `${color}-${i}`;
    const h = heightAttr ? num(f.attributes[heightAttr]) : null;
    out.push({
      id,
      rings,
      color,
      height: h && h > 0 ? Math.min(h * 3.2, 48) : undefined,
      label: pick(f.attributes, ["PROPADR", "ZNAME", "MUNICIPAL1", "COUNTY_NAM", "MUSYM"]) ?? undefined,
    });
  });
  return out.slice(0, 90);
}

function linesFrom(features: Feat[], idKey: string[]): MapLine[] {
  const out: MapLine[] = [];
  features.forEach((f, i) => {
    const paths = f.geometry?.paths ?? [];
    paths.forEach((path, pi) => {
      if (path.length < 2) return;
      out.push({
        id: `${pick(f.attributes, idKey) ?? i}-${pi}`,
        path: simplifyRing(path, 40),
      });
    });
  });
  return out.slice(0, 120);
}

function ringFromGeoJson(geom: { type?: string; coordinates?: unknown }): number[][][] {
  if (!geom?.coordinates) return [];
  if (geom.type === "Polygon") return geom.coordinates as number[][][];
  if (geom.type === "MultiPolygon") return (geom.coordinates as number[][][][]).flat();
  return [];
}

async function loadSodaMunis(bbox: { west: number; south: number; east: number; north: number }): Promise<Feat[]> {
  try {
    const where = `within_box(the_geom,${bbox.north},${bbox.west},${bbox.south},${bbox.east})`;
    const url = `${SODA_MUNI}?$where=${encodeURIComponent(where)}&$limit=40`;
    const json = (await getJson(url, 8000)) as {
      features?: Array<{ properties?: Attrs; geometry?: { type?: string; coordinates?: unknown } }>;
    };
    return (json.features ?? []).map((f, i) => ({
      attributes: { ...(f.properties ?? {}), MUNICIPAL1: pick(f.properties, ["municipal1", "municipal_"]) ?? `muni-${i}` },
      geometry: { rings: ringFromGeoJson(f.geometry ?? {}) },
    }));
  } catch {
    return [];
  }
}

export async function queryViewport(input: {
  west: number;
  south: number;
  east: number;
  north: number;
  zoom: number;
}): Promise<MapViewport> {
  const { value } = await cacheWrap(viewportCacheKey(input, input.zoom), TTL.viewport, () => queryViewportLive(input));
  return value;
}

async function queryViewportLive(input: {
  west: number;
  south: number;
  east: number;
  north: number;
  zoom: number;
}): Promise<MapViewport> {
  const bbox = {
    west: Math.max(PA_BOUNDS.west, input.west),
    south: Math.max(PA_BOUNDS.south, input.south),
    east: Math.min(PA_BOUNDS.east, input.east),
    north: Math.min(PA_BOUNDS.north, input.north),
  };
  const zoom = input.zoom;
  const yorkish = inBounds((bbox.west + bbox.east) / 2, (bbox.south + bbox.north) / 2, YORK_BOUNDS);
  const span = Math.max(bbox.east - bbox.west, bbox.north - bbox.south);

  const countiesP = cacheWrap("counties:pa:v1", TTL.counties, () =>
    queryEnvelope(`${PA_PARCELS}/0`, PA_BOUNDS, {
      outFields: "COUNTY,COUNTY_NAM,NAME",
      resultRecordCount: "70",
    }),
  ).then((r) => r.value);

  const muniP =
    zoom >= 8
      ? queryEnvelope(`${PASDA}/PennDOT/MapServer/10`, bbox, {
          outFields: "COUNTY_NAM,MUNICIPAL1,CLASS_OF_M",
          resultRecordCount: "40",
        })
      : Promise.resolve([] as Feat[]);

  const parcelP =
    zoom >= 14 && span < 0.08
      ? yorkish
        ? queryEnvelope(YCPC, bbox, {
            outFields: "PIDN,PROPADR,OWNER_FULL,ACRES,NUM_STORIE,CLASS",
            resultRecordCount: "70",
          })
        : queryEnvelope(`${PA_PARCELS}/1`, bbox, {
            outFields: "PIN,Source",
            resultRecordCount: "70",
          })
      : Promise.resolve([] as Feat[]);

  const yorkParcelP =
    yorkish && zoom >= 14 && span < 0.08
      ? queryEnvelope(`${YORK}/31`, bbox, {
          outFields: "PIDN,PROPADR,OWNER_FULL,ACRES,NUM_STORIE,CLASS",
          resultRecordCount: "40",
        })
      : Promise.resolve([] as Feat[]);

  const zoningP =
    yorkish && zoom >= 12
      ? queryEnvelope(`${YORK}/36`, bbox, {
          outFields: "ZNAME,ZCODE,DISTRICT,MIN_FRONT,MIN_SIDE,MAX_BLDG_H",
          resultRecordCount: "40",
        })
      : Promise.resolve([] as Feat[]);

  const soilsP =
    zoom >= 11
      ? yorkish
        ? queryEnvelope(`${YORK}/33`, bbox, { outFields: "MUSYM,MUKEY,OBJECTID", resultRecordCount: "30" })
        : queryEnvelope(`${PASDA}/Soils_PA/MapServer/0`, bbox, {
            outFields: "MUSYM,MUKEY",
            resultRecordCount: "30",
          })
      : Promise.resolve([] as Feat[]);

  const floodP =
    zoom >= 11
      ? queryEnvelope(`${PASDA}/FEMA_NationalFloodHazardLayer_PA/MapServer/0`, bbox, {
          outFields: "FLD_ZONE,SFHA_TF",
          resultRecordCount: "40",
        })
      : Promise.resolve([] as Feat[]);

  const wetP =
    zoom >= 11
      ? queryEnvelope(`${PASDA}/NWI2009/MapServer/4`, bbox, {
          outFields: "WETLAND_TY,ATTRIBUTE",
          resultRecordCount: "30",
        })
      : Promise.resolve([] as Feat[]);

  const lakesP =
    zoom >= 11
      ? yorkish
        ? queryEnvelope(`${YORK}/41`, bbox, { outFields: "OBJECTID", resultRecordCount: "40" })
        : queryEnvelope(`${NHD}/9`, bbox, { outFields: "GNIS_NAME,OBJECTID", resultRecordCount: "30" })
      : Promise.resolve([] as Feat[]);

  const roadsP =
    zoom >= 12
      ? yorkish
        ? queryEnvelope(`${YORK}/18`, bbox, { outFields: "OBJECTID", resultRecordCount: "90" })
        : queryEnvelope(`${PASDA}/PennDOT/MapServer/4`, bbox, {
            outFields: "ST_RT_NO",
            resultRecordCount: "70",
          })
      : Promise.resolve([] as Feat[]);

  const localRoadsP =
    zoom >= 14 && !yorkish
      ? queryEnvelope(`${PASDA}/PennDOT/MapServer/3`, bbox, {
          outFields: "ST_RT_NO,OBJECTID",
          resultRecordCount: "50",
        })
      : Promise.resolve([] as Feat[]);

  const railsP =
    zoom >= 10
      ? yorkish
        ? queryEnvelope(`${YORK}/20`, bbox, { outFields: "OBJECTID", resultRecordCount: "40" })
        : queryEnvelope(`${PASDA}/PennDOT/MapServer/22`, bbox, {
            outFields: "OBJECTID",
            resultRecordCount: "40",
          })
      : Promise.resolve([] as Feat[]);

  const streamsP =
    zoom >= 11
      ? yorkish
        ? queryEnvelope(`${YORK}/16`, bbox, { outFields: "OBJECTID", resultRecordCount: "80" })
        : queryEnvelope(`${NHD}/3`, bbox, {
            outFields: "GNIS_NAME,OBJECTID",
            resultRecordCount: "50",
          })
      : Promise.resolve([] as Feat[]);

  const yorkMuniP =
    yorkish && zoom >= 10
      ? queryEnvelope(`${YORK}/30`, bbox, { outFields: "MUNI_NAME,MUNICIPAL1,NAME", resultRecordCount: "40" })
      : Promise.resolve([] as Feat[]);

  const sodaP =
    zoom >= 8 && zoom < 14
      ? loadSodaMunis(bbox)
      : Promise.resolve([] as Feat[]);

  const [
    counties,
    muni,
    parcels,
    yorkParcels,
    zoning,
    soils,
    flood,
    wet,
    lakes,
    roads,
    localRoads,
    rails,
    streams,
    yorkMuni,
    sodaMuni,
  ] = await Promise.all([
    countiesP,
    muniP,
    parcelP,
    yorkParcelP,
    zoningP,
    soilsP,
    floodP,
    wetP,
    lakesP,
    roadsP,
    localRoadsP,
    railsP,
    streamsP,
    yorkMuniP,
    sodaP,
  ]);

  const parcelFeats = parcels.length ? parcels : yorkParcels;

  return {
    counties: polysFrom(counties, ["COUNTY_NAM", "NAME", "COUNTY"], "#3d6ad4"),
    municipalities: [
      ...polysFrom(muni, ["MUNICIPAL1"], "#8f9194"),
      ...polysFrom(yorkMuni, ["MUNI_NAME", "MUNICIPAL1", "NAME"], "#8f9194"),
      ...polysFrom(sodaMuni, ["municipal1", "MUNICIPAL1"], "#8f9194"),
    ].slice(0, 90),
    parcels: polysFrom(parcelFeats, ["PIDN", "PIN"], "#69ff87"),
    zoning: polysFrom(zoning, ["ZCODE", "ZNAME"], "#22c8e5"),
    soils: polysFrom(soils, ["MUSYM"], "#7a5a32"),
    flood: polysFrom(
      flood.filter((f) => pick(f.attributes, ["SFHA_TF"]) === "T" || /A|V/.test(pick(f.attributes, ["FLD_ZONE"]) ?? "")),
      ["FLD_ZONE"],
      "#3d8bff",
    ),
    wetlands: polysFrom(wet, ["ATTRIBUTE", "WETLAND_TY"], "#1f6b45"),
    lakes: polysFrom(lakes, ["OBJECTID", "GNIS_NAME"], "#1c4f8a"),
    roads: [...linesFrom(roads, ["OBJECTID", "ST_RT_NO"]), ...linesFrom(localRoads, ["OBJECTID", "ST_RT_NO"])].slice(0, 140),
    rails: linesFrom(rails, ["OBJECTID"]),
    streams: linesFrom(streams, ["OBJECTID", "GNIS_NAME"]),
  };
}

export async function identifyParcel(lng: number, lat: number): Promise<ParcelIdentify> {
  const { value } = await cacheWrap(identifyCacheKey(lng, lat), TTL.identify, () => identifyParcelLive(lng, lat));
  return value;
}

async function identifyParcelLive(lng: number, lat: number): Promise<ParcelIdentify> {
  const yorkish = inBounds(lng, lat, YORK_BOUNDS);
  const nearby = { distance: "40", units: "esriSRUnit_Meter", returnGeometry: "false" };

  const [ycpc, yorkParcel, pasdaParcel, zoning, flood, soil, wet, muni, school, usgsPack] = await Promise.all([
    yorkish
      ? queryPoint(YCPC, lng, lat, {
          outFields:
            "PIDN,PROPADR,OWNER_FULL,ACRES,CLASS,LUC,YRBLT,NUM_STORIE,STYLE,RES_LIVING_AREA,APRTOTAL,PRICE,SALEDT,SCHOOL_DIS,CLEAN_GREEN,DEED_BK,DEED_PG",
          ...nearby,
        })
      : Promise.resolve([] as Feat[]),
    yorkish
      ? queryPoint(`${YORK}/31`, lng, lat, {
          outFields:
            "PIDN,PROPADR,OWNER_FULL,ACRES,CLASS,LUC,YRBLT,NUM_STORIE,STYLE,RES_LIVING,APRTOTAL,PRICE,SALEDT,SCHOOL_DIS,CLEAN_GREE,DEED_BK,DEED_PG",
          ...nearby,
        })
      : Promise.resolve([] as Feat[]),
    queryPoint(`${PA_PARCELS}/1`, lng, lat, { outFields: "PIN,Source,Date", returnGeometry: "true" }),
    yorkish
      ? queryPoint(`${YORK}/36`, lng, lat, {
          outFields:
            "ZNAME,ZCODE,DISTRICT,ZONE_TYPE,MIN_FRONT,MIN_SIDE,MIN_LOT_SI,MAX_BLDG_H,MAX_LOT_CO,USE_AG,USE_SINGLE,USE_TWO_FA,USE_MULTI_,USE_RETAIL,USE_INDUST,USE_OTHER",
        })
      : Promise.resolve([] as Feat[]),
    queryPoint(`${PASDA}/FEMA_NationalFloodHazardLayer_PA/MapServer/0`, lng, lat, {
      outFields: "FLD_ZONE,ZONE_SUBTY,SFHA_TF",
    }),
    queryPoint(`${PASDA}/Soils_PA/MapServer/0`, lng, lat, { outFields: "MUSYM,MUKEY" }),
    queryPoint(`${PASDA}/NWI2009/MapServer/4`, lng, lat, { outFields: "WETLAND_TY,ATTRIBUTE" }),
    queryPoint(`${PASDA}/PennDOT/MapServer/10`, lng, lat, { outFields: "COUNTY_NAM,MUNICIPAL1,CLASS_OF_M" }),
    queryPoint(`${PASDA}/PennDOT/MapServer/11`, lng, lat, { outFields: "SCHOOL_NAM,SCHOOL_DIS" }),
    queryUsgsSite(lng, lat).catch(() => ({
      usgs: emptyUsgs(lat, lng),
      sources: [],
    })),
  ]);

  const p = ycpc[0]?.attributes ?? yorkParcel[0]?.attributes ?? pasdaParcel[0]?.attributes;
  const z = zoning[0]?.attributes;
  const fl = flood[0]?.attributes;
  const sl = soil[0]?.attributes;
  const w = wet[0]?.attributes;
  const m = muni[0]?.attributes;
  const sch = school[0]?.attributes;
  const sfha = pick(fl, ["SFHA_TF"]) === "T";

  const uses: string[] = [];
  if (z) {
    const yes = (k: string) => {
      const v = pick(z, [k]);
      return !!v && /^(y|yes|1|t|true)$/i.test(v);
    };
    if (yes("USE_AG")) uses.push("Ag");
    if (yes("USE_SINGLE")) uses.push("SFR");
    if (yes("USE_TWO_FA")) uses.push("Two-family");
    if (yes("USE_MULTI_")) uses.push("Multifamily");
    if (yes("USE_RETAIL")) uses.push("Retail");
    if (yes("USE_INDUST")) uses.push("Industrial");
    if (yes("USE_OTHER")) uses.push("Other");
  }

  const flags: string[] = [];
  if (sfha) flags.push(`SFHA flood zone ${pick(fl, ["FLD_ZONE"]) ?? ""}`.trim());
  if (wet.length) flags.push(`Wetland (${pick(w, ["WETLAND_TY", "ATTRIBUTE"]) ?? "present"})`);
  if (pick(p, ["CLEAN_GREEN", "CLEAN_GREE"])) flags.push("Clean & Green");

  const rings = pasdaParcel[0]?.geometry?.rings;
  let lotSf: number | null = null;
  if (rings?.[0]) {
    let area = 0;
    const ring = rings[0];
    for (let i = 0; i < ring.length - 1; i++) area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
    const deg2 = Math.abs(area) / 2;
    const m2 = deg2 * 111_320 * 111_320 * Math.cos((lat * Math.PI) / 180);
    if (m2 > 5) lotSf = Math.round(m2 * 10.7639);
  }

  const acres = num(p?.ACRES);
  const saleMs = num(p?.SALEDT);
  const saleDate =
    saleMs && saleMs > 1e11 ? new Date(saleMs).toISOString().slice(0, 10) : saleMs ? String(saleMs) : null;

  return {
    lng,
    lat,
    source: ycpc.length || yorkParcel.length
      ? "York County Assessment / YCPC parcels (Hub 803b4da3)"
      : "PASDA Pennsylvania Parcels",
    parcel: {
      pin: pick(p, ["PIDN", "PIN"]),
      address: pick(p, ["PROPADR"]),
      owner: pick(p, ["OWNER_FULL"]),
      acres,
      lotSf: acres ? Math.round(acres * 43560) : lotSf,
      classCode: pick(p, ["CLASS"]),
      landUse: pick(p, ["LUC"]),
      yearBuilt: num(p?.YRBLT),
      stories: num(p?.NUM_STORIE),
      style: pick(p, ["STYLE"]),
      livingArea: num(p?.RES_LIVING_AREA) ?? num(p?.RES_LIVING),
      assessed: num(p?.APRTOTAL),
      salePrice: num(p?.PRICE),
      saleDate,
      school: pick(p, ["SCHOOL_DIS"]) ?? pick(sch, ["SCHOOL_NAM", "SCHOOL_DIS"]),
      cleanGreen: pick(p, ["CLEAN_GREEN", "CLEAN_GREE"]),
      deed: [pick(p, ["DEED_BK"]), pick(p, ["DEED_PG"])].filter(Boolean).join("/") || null,
    },
    zoning: {
      district: pick(z, ["DISTRICT", "ZCODE"]),
      name: pick(z, ["ZNAME", "GZ_NAME"]),
      type: pick(z, ["ZONE_TYPE"]),
      minFrontFt: num(z?.MIN_FRONT),
      minSideFt: num(z?.MIN_SIDE),
      minLotSf: num(z?.MIN_LOT_SI),
      maxHeightFt: num(z?.MAX_BLDG_H),
      maxCoveragePct: num(z?.MAX_LOT_CO),
      uses,
    },
    jurisdiction: {
      county: pick(m, ["COUNTY_NAM"]),
      municipality: pick(m, ["MUNICIPAL1"]),
      class: pick(m, ["CLASS_OF_M"]),
      schoolDistrict: pick(sch, ["SCHOOL_NAM", "SCHOOL_DIS"]),
    },
    flood: { zone: pick(fl, ["FLD_ZONE"]), sfha, subtype: pick(fl, ["ZONE_SUBTY"]) },
    soils: { musym: pick(sl, ["MUSYM"]), mukey: pick(sl, ["MUKEY"]) },
    wetlands: { present: wet.length > 0, type: pick(w, ["WETLAND_TY", "ATTRIBUTE"]) },
    elevFt: usgsPack.usgs.elevFt,
    mscHref: mscSearchHref(lat, lng, pick(p, ["PROPADR"])),
    nlcdClass: usgsPack.usgs.nlcdClass,
    huc12: usgsPack.usgs.huc12,
    hucName: usgsPack.usgs.hucName,
    flags,
  };
}

function lonLatToTile(lng: number, lat: number, z: number) {
  const n = 2 ** z;
  const x = Math.floor(((lng + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
  return { x, y };
}

function tileToLng(x: number, z: number) {
  return (x / 2 ** z) * 360 - 180;
}

function tileToLat(y: number, z: number) {
  const n = Math.PI - (2 * Math.PI * y) / 2 ** z;
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}

export async function loadTerrainGrid(): Promise<TerrainGrid> {
  const cached = cacheGet<TerrainGrid>("terrain:pa:v1");
  if (cached?.heights?.length) return cached;

  const z = 7;
  const a = lonLatToTile(PA_BOUNDS.west, PA_BOUNDS.north, z);
  const b = lonLatToTile(PA_BOUNDS.east, PA_BOUNDS.south, z);
  const minX = Math.min(a.x, b.x);
  const maxX = Math.max(a.x, b.x);
  const minY = Math.min(a.y, b.y);
  const maxY = Math.max(a.y, b.y);

  const tiles: Array<{ x: number; y: number; png: PNG }> = [];
  for (let x = minX; x <= maxX; x++) {
    for (let y = minY; y <= maxY; y++) {
      try {
        let buf = cacheBinGet(["dem", String(z), String(x), `${y}.png`]);
        if (!buf) {
          const res = await fetch(`${TERRARIUM}/${z}/${x}/${y}.png`);
          if (!res.ok) continue;
          buf = Buffer.from(await res.arrayBuffer());
          cacheBinSet(["dem", String(z), String(x), `${y}.png`], buf);
        }
        const png = PNG.sync.read(buf);
        tiles.push({ x, y, png });
      } catch {
        /* skip missing tile */
      }
    }
  }

  const west = tileToLng(minX, z);
  const east = tileToLng(maxX + 1, z);
  const north = tileToLat(minY, z);
  const south = tileToLat(maxY + 1, z);
  const cols = 160;
  const rows = 112;
  const heights = new Array<number>(cols * rows).fill(180);

  function sample(lng: number, lat: number): number {
    if (!tiles.length) {
      const ridge = Math.sin(((lng + 77.5) / 2.2) * Math.PI) * 220;
      const valley = Math.cos(((lat - 40.2) / 1.1) * Math.PI) * 140;
      return 160 + ridge + valley;
    }
    const n = 2 ** z;
    const fx = ((lng + 180) / 360) * n;
    const latRad = (lat * Math.PI) / 180;
    const fy = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;
    const tx = Math.floor(fx);
    const ty = Math.floor(fy);
    const tile = tiles.find((t) => t.x === tx && t.y === ty);
    if (!tile) return 180;
    const px = Math.min(tile.png.width - 1, Math.max(0, Math.floor((fx - tx) * tile.png.width)));
    const py = Math.min(tile.png.height - 1, Math.max(0, Math.floor((fy - ty) * tile.png.height)));
    const idx = (tile.png.width * py + px) << 2;
    const r = tile.png.data[idx];
    const g = tile.png.data[idx + 1];
    const bch = tile.png.data[idx + 2];
    return r * 256 + g + bch / 256 - 32768;
  }

  for (let row = 0; row < rows; row++) {
    const lat = north + ((south - north) * row) / (rows - 1);
    for (let col = 0; col < cols; col++) {
      const lng = west + ((east - west) * col) / (cols - 1);
      const h = sample(lng, lat);
      heights[row * cols + col] = Number.isFinite(h) ? Math.max(0, Math.min(1200, h)) : 180;
    }
  }

  const grid = { west, south, east, north, cols, rows, heights };
  cacheSet("terrain:pa:v1", grid, TTL.terrain);
  return grid;
}

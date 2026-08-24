import type { DataSourceHit, HousingIntel } from "@/app/types";
import { TTL, cacheWrap } from "@/lib/tile-cache.server";

const HUD = "https://services.arcgis.com/VTyQ9soqVukalItT/arcgis/rest/services";
const HPI_METRO = "https://www.fhfa.gov/hpi/download/quarterly_datasets/hpi_at_metro.txt";
const HPI_STATE = "https://www.fhfa.gov/hpi/download/quarterly_datasets/hpi_po_state.txt";

type Attrs = Record<string, unknown>;
type Feat = { attributes: Attrs };

function str(v: unknown): string | null {
  if (v === null || v === undefined) return null;
  const s = String(v).trim();
  return s === "" || s === "null" ? null : s;
}

function num(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v.replace(/[(),%\s]/g, ""));
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

/** HUD LAI hh1_* fields are sometimes 0–1 shares. */
function asPct(v: number | null): number | null {
  if (v == null) return null;
  if (v >= 0 && v <= 1.5) return Math.round(v * 1000) / 10;
  return v;
}

function pick(attrs: Attrs | undefined, keys: string[]): string | null {
  if (!attrs) return null;
  for (const key of keys) {
    const hit = str(attrs[key]);
    if (hit) return hit;
  }
  return null;
}

function yn(v: unknown): boolean {
  const s = str(v);
  return s === "Y" || s === "1" || s === "true" || s === "T";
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

async function getText(url: string, timeoutMs = 20000): Promise<string> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

function source(id: string, label: string, url: string, features: number, error?: string, emptyNote?: string): DataSourceHit {
  if (error) return { id, label, url, status: "error", note: error };
  if (features === 0) return { id, label, url, status: "ok", note: emptyNote ?? "Not designated at this point" };
  return { id, label, url, status: "ok", note: `${features} feature${features === 1 ? "" : "s"}` };
}

async function queryHud(
  path: string,
  params: Record<string, string>,
  timeoutMs = 12000,
): Promise<{ features: Feat[]; error?: string }> {
  try {
    const p = new URLSearchParams({ f: "json", returnGeometry: "false", resultRecordCount: "8", ...params });
    const json = (await getJson(`${HUD}/${path}/query?${p.toString()}`, timeoutMs)) as {
      features?: Feat[];
      error?: { message?: string };
    };
    if (json.error?.message) return { features: [], error: json.error.message };
    return { features: json.features ?? [] };
  } catch (error) {
    return { features: [], error: error instanceof Error ? error.message : "query_failed" };
  }
}

function pointGeom(lng: number, lat: number) {
  return JSON.stringify({ x: lng, y: lat, spatialReference: { wkid: 4326 } });
}

function envelopeGeom(lng: number, lat: number, deg = 0.035) {
  return JSON.stringify({
    xmin: lng - deg,
    ymin: lat - deg,
    xmax: lng + deg,
    ymax: lat + deg,
    spatialReference: { wkid: 4326 },
  });
}

const COUNTY_METRO: Record<string, string> = {
  york: "York-Hanover, PA",
  adams: "Gettysburg, PA",
  lancaster: "Lancaster, PA",
  dauphin: "Harrisburg-Carlisle, PA",
  cumberland: "Harrisburg-Carlisle, PA",
  perry: "Harrisburg-Carlisle, PA",
  lebanon: "Lebanon, PA",
  franklin: "Chambersburg, PA",
  berks: "Reading, PA",
  lehigh: "Allentown-Bethlehem-Easton, PA-NJ",
  northampton: "Allentown-Bethlehem-Easton, PA-NJ",
  allegheny: "Pittsburgh, PA",
  philadelphia: "Philadelphia, PA (MSAD)",
};

type HpiRow = { metro: string; year: number; qtr: number; index: number; yoy: number | null };

function parseMetroHpi(text: string): HpiRow[] {
  const rows: HpiRow[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line || line.startsWith("metro") || line.startsWith("cbsa")) continue;
    const parts = line.split("\t");
    if (parts.length < 5) continue;
    const metro = parts[0].replace(/^"|"$/g, "");
    const year = Number(parts[2]);
    const qtr = Number(parts[3]);
    const index = Number(parts[4]);
    if (!metro || !Number.isFinite(year) || !Number.isFinite(index)) continue;
    const yoy = num(parts[5]);
    rows.push({ metro, year, qtr, index, yoy });
  }
  return rows;
}

async function loadMetroHpi(): Promise<HpiRow[]> {
  const { value } = await cacheWrap("fhfa:hpi:metro:v1", TTL.hpi, async () => {
    const rows = parseMetroHpi(await getText(HPI_METRO, 45000));
    if (rows.length < 1000) throw new Error(`hpi_too_small ${rows.length}`);
    return rows;
  });
  return value;
}

function summarizeHpi(rows: HpiRow[], metro: string): HousingIntel["fhfa"] {
  const series = rows.filter((r) => r.metro === metro).sort((a, b) => a.year - b.year || a.qtr - b.qtr);
  const latest = series[series.length - 1];
  if (!latest) return { metro, period: null, index: null, yoy: null, qoq: null, fiveYear: null };
  const prev = series[series.length - 2];
  const five = series.find((r) => r.year === latest.year - 5 && r.qtr === latest.qtr);
  const qoq = prev ? (latest.index / prev.index - 1) * 100 : null;
  const fiveYear = five ? (latest.index / five.index - 1) * 100 : null;
  return {
    metro,
    period: `${latest.year} Q${latest.qtr}`,
    index: latest.index,
    yoy: latest.yoy,
    qoq,
    fiveYear,
  };
}

async function fhfaForCounty(county: string | null): Promise<{ fhfa: HousingIntel["fhfa"]; error?: string }> {
  try {
    const rows = await loadMetroHpi();
    const key = (county ?? "").replace(/ County$/i, "").toLowerCase().trim();
    const metro = COUNTY_METRO[key] ?? null;
    if (metro) return { fhfa: summarizeHpi(rows, metro) };
    const { value: pa } = await cacheWrap("fhfa:hpi:state:pa:v1", TTL.hpi, async () => {
      const text = await getText(HPI_STATE);
      const out: Array<{ year: number; qtr: number; index: number }> = [];
      for (const line of text.split(/\r?\n/)) {
        const p = line.split("\t");
        if (p[0] !== "PA") continue;
        const year = Number(p[1]);
        const qtr = Number(p[2]);
        const index = Number(p[3]);
        if (Number.isFinite(index)) out.push({ year, qtr, index });
      }
      return out;
    });
    const latest = pa[pa.length - 1];
    const prev = pa[pa.length - 2];
    const five = pa.find((r) => latest && r.year === latest.year - 5 && r.qtr === latest.qtr);
    return {
      fhfa: {
        metro: "Pennsylvania (state purchase-only)",
        period: latest ? `${latest.year} Q${latest.qtr}` : null,
        index: latest?.index ?? null,
        yoy: latest && pa.length > 4 ? ((latest.index / pa[pa.length - 5].index - 1) * 100) : null,
        qoq: latest && prev ? (latest.index / prev.index - 1) * 100 : null,
        fiveYear: latest && five ? (latest.index / five.index - 1) * 100 : null,
      },
    };
  } catch (error) {
    return {
      fhfa: { metro: null, period: null, index: null, yoy: null, qoq: null, fiveYear: null },
      error: error instanceof Error ? error.message : "hpi_failed",
    };
  }
}

export async function queryHudFhfa(
  lng: number,
  lat: number,
  tract: string | null,
  county: string | null,
): Promise<{ housing: HousingIntel; sources: DataSourceHit[] }> {
  const pt = {
    geometry: pointGeom(lng, lat),
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
  };
  const env = {
    geometry: envelopeGeom(lng, lat),
    geometryType: "esriGeometryEnvelope",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
  };

  const qctUrl = `${HUD}/QUALIFIED_CENSUS_TRACTS_2026/FeatureServer/0`;
  const ddaUrl = `${HUD}/Difficult_Development_Areas_2026/FeatureServer/0`;
  const ozUrl = `${HUD}/Opportunity_Zones/FeatureServer/13`;
  const lihtcUrl = `${HUD}/LIHTC/FeatureServer/0`;
  const mfUrl = `${HUD}/HUD_Insured_Multifamily_Properties/FeatureServer/0`;
  const fhaUrl = `${HUD}/FHA_Insurance_in_Force_by_Tract/FeatureServer/0`;
  const hcvUrl = `${HUD}/Housing_Choice_Vouchers_by_Tract/FeatureServer/0`;
  const laiUrl = `${HUD}/Location_Affordability_Index_v3/FeatureServer/0`;

  const [qctQ, ddaQ, ozQ, lihtcQ, mfQ, fhaQ, hcvQ, laiQ, hpi] = await Promise.all([
    queryHud("QUALIFIED_CENSUS_TRACTS_2026/FeatureServer/0", { ...pt, outFields: "GEOID,NAME,TRACT" }),
    queryHud("Difficult_Development_Areas_2026/FeatureServer/0", { ...pt, outFields: "ZCTA5,DDA_CODE,DDA_TYPE,DDA_NAME" }),
    queryHud("Opportunity_Zones/FeatureServer/13", { ...pt, outFields: "GEOID10,TRACT,STATE_NAME,Rural" }),
    queryHud("LIHTC/FeatureServer/0", {
      ...env,
      outFields: "PROJECT,PROJ_ADD,PROJ_CTY,N_UNITS,LI_UNITS,YR_PIS,QCT,DDA",
      resultRecordCount: "6",
    }),
    queryHud("HUD_Insured_Multifamily_Properties/FeatureServer/0", {
      ...env,
      outFields: "PROPERTY_NAME_TEXT,ADDRESS_LINE1_TEXT,STD_CITY,TOTAL_UNIT_COUNT,TOTAL_ASSISTED_UNIT_COUNT,IS_SEC8_IND,IS_INSURED_IND",
      resultRecordCount: "6",
    }),
    tract
      ? queryHud("FHA_Insurance_in_Force_by_Tract/FeatureServer/0", {
          where: `GEOID='${tract}'`,
          outFields: "GEOID,NAME,IIF_CNT,ORIG_MRTG_AMT_SUM,UNPD_BAL_SUM",
        })
      : Promise.resolve({ features: [] as Feat[], error: undefined }),
    tract
      ? queryHud("Housing_Choice_Vouchers_by_Tract/FeatureServer/0", {
          where: `GEOID='${tract}'`,
          outFields: "GEOID,HCV_PUBLIC,HCV_PUBLIC_PCT",
        })
      : Promise.resolve({ features: [] as Feat[], error: undefined }),
    tract
      ? queryHud("Location_Affordability_Index_v3/FeatureServer/0", {
          where: `GEOID='${tract}'`,
          outFields:
            "GEOID,median_hh_income,area_median_hh_income,hh1_h,hh1_t,hh1_ht,renter_occupied_hu,owner_occupied_hu,median_commute,pct_renter_occupied_hu",
        })
      : Promise.resolve({ features: [] as Feat[], error: undefined }),
    fhfaForCounty(county),
  ]);

  const qct = qctQ.features[0]?.attributes;
  const dda = ddaQ.features[0]?.attributes;
  const oz = ozQ.features[0]?.attributes;
  const fha = fhaQ.features[0]?.attributes;
  const hcv = hcvQ.features[0]?.attributes;
  const lai = laiQ.features[0]?.attributes;

  const housing: HousingIntel = {
    tract,
    qct2026: qctQ.features.length > 0,
    qctName: pick(qct, ["NAME", "GEOID"]),
    dda2026: ddaQ.features.length > 0,
    ddaName: pick(dda, ["DDA_NAME"]),
    ddaType: pick(dda, ["DDA_TYPE"]),
    opportunityZone: ozQ.features.length > 0,
    ozRural: oz ? yn(oz.Rural) || str(oz.Rural) === "Yes" : null,
    fhaIifCount: num(fha?.IIF_CNT),
    fhaOrigSum: num(fha?.ORIG_MRTG_AMT_SUM),
    fhaUpbSum: num(fha?.UNPD_BAL_SUM),
    hcvCount: num(hcv?.HCV_PUBLIC),
    hcvPct: num(hcv?.HCV_PUBLIC_PCT),
    laiMedianIncome: num(lai?.median_hh_income),
    laiAmi: num(lai?.area_median_hh_income),
    laiHousingPct: asPct(num(lai?.hh1_h)),
    laiTransportPct: asPct(num(lai?.hh1_t)),
    laiHtPct: asPct(num(lai?.hh1_ht)),
    laiRenterPct: asPct(num(lai?.pct_renter_occupied_hu)),
    laiCommute: num(lai?.median_commute),
    lihtcNearby: lihtcQ.features.map((f) => ({
      name: pick(f.attributes, ["PROJECT"]) ?? "LIHTC property",
      address: pick(f.attributes, ["PROJ_ADD"]) ?? "",
      city: pick(f.attributes, ["PROJ_CTY"]),
      units: num(f.attributes.N_UNITS),
      liUnits: num(f.attributes.LI_UNITS),
      yearPis: pick(f.attributes, ["YR_PIS"]),
    })),
    hudMfNearby: mfQ.features.map((f) => ({
      name: pick(f.attributes, ["PROPERTY_NAME_TEXT"]) ?? "HUD multifamily",
      address: pick(f.attributes, ["ADDRESS_LINE1_TEXT"]) ?? "",
      units: num(f.attributes.TOTAL_UNIT_COUNT),
      assisted: num(f.attributes.TOTAL_ASSISTED_UNIT_COUNT),
      sec8: yn(f.attributes.IS_SEC8_IND),
      insured: yn(f.attributes.IS_INSURED_IND),
    })),
    fhfa: hpi.fhfa,
  };

  const sources: DataSourceHit[] = [
    source("hud-qct", "HUD 2026 Qualified Census Tracts", qctUrl, qctQ.features.length, qctQ.error, "Not a 2026 QCT"),
    source("hud-dda", "HUD 2026 Difficult Development Areas", ddaUrl, ddaQ.features.length, ddaQ.error, "Not a 2026 DDA"),
    source("hud-oz", "HUD Opportunity Zones", ozUrl, ozQ.features.length, ozQ.error, "Not an Opportunity Zone"),
    source("hud-lihtc", "HUD LIHTC properties (~2 mi)", lihtcUrl, lihtcQ.features.length, lihtcQ.error, "No LIHTC within ~2 miles"),
    source("hud-mf", "HUD insured multifamily (~2 mi)", mfUrl, mfQ.features.length, mfQ.error, "No HUD-insured MF within ~2 miles"),
    source(
      "hud-fha-iif",
      "HUD FHA insurance in force (tract)",
      fhaUrl,
      fhaQ.features.length,
      fhaQ.error,
      tract ? "No FHA IIF row for this tract" : "Need census tract",
    ),
    source("hud-hcv", "HUD Housing Choice Vouchers (tract)", hcvUrl, hcvQ.features.length, hcvQ.error, "No HCV row for this tract"),
    source("hud-lai", "HUD Location Affordability Index v3", laiUrl, laiQ.features.length, laiQ.error, "No LAI row for this tract"),
    source(
      "fhfa-hpi",
      "FHFA House Price Index (all-transactions metro)",
      HPI_METRO,
      hpi.fhfa.index != null ? 1 : 0,
      hpi.error,
      "Metro series not in file",
    ),
    source("fhfa-pudb", "FHFA Public Use Database (GSE tape)", "https://www.fhfa.gov/data/pudb", 0, undefined, "Annual download — not a live loan API"),
  ];

  return { housing, sources };
}

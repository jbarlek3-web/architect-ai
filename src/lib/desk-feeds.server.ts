import type { DataSourceHit, FemaDisaster, FemaMsc, MacroTape, UsgsSite } from "@/app/types";
import { TTL, cacheWrap } from "@/lib/tile-cache.server";

const FRED_CSV = "https://fred.stlouisfed.org/graph/fredgraph.csv";
const PMMS = "https://www.freddiemac.com/pmms";
const SOFR = "https://markets.newyorkfed.org/api/rates/secured/sofr/last/1.json";
const EPQS = "https://epqs.nationalmap.gov/v1/json";
const TNM = "https://tnmaccess.nationalmap.gov/api/v1/products";
const NFHL = "https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer";
const OPENFEMA = "https://www.fema.gov/api/open";
const WBD = "https://hydro.nationalmap.gov/arcgis/rest/services/wbd/MapServer";
const NHD = "https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer";
const MRLC_WMS = "https://www.mrlc.gov/geoserver/mrlc_display/wms";

type Attrs = Record<string, unknown>;
type FredObs = { date: string; value: number; history: Array<{ date: string; value: number }> };

const NLCD_CLASS: Record<number, string> = {
  11: "Open water",
  12: "Perennial ice/snow",
  21: "Developed, open space",
  22: "Developed, low intensity",
  23: "Developed, medium intensity",
  24: "Developed, high intensity",
  31: "Barren land",
  41: "Deciduous forest",
  42: "Evergreen forest",
  43: "Mixed forest",
  52: "Shrub/scrub",
  71: "Grassland",
  81: "Pasture/hay",
  82: "Cultivated crops",
  90: "Woody wetlands",
  95: "Emergent herbaceous wetlands",
};

const NHD_FCODE: Record<string, string> = {
  "33600": "Canal / ditch",
  "33400": "Connector",
  "42800": "Pipeline",
  "46000": "Stream / river",
  "46003": "Intermittent stream",
  "46006": "Perennial stream",
  "55800": "Artificial path",
  "56600": "Coastline",
};

function num(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v.replace(/[(),%\s]/g, ""));
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

function str(v: unknown): string | null {
  if (v == null) return null;
  const s = String(v).trim();
  return s === "" || s === "null" ? null : s;
}

function norm(s: string | null | undefined): string {
  return (s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

async function fetchText(url: string, timeoutMs: number, headers: Record<string, string> = {}): Promise<string> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": "ArchitectAI/1.0 (PA underwrite desk)", ...headers },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

async function fetchJson(url: string, timeoutMs: number): Promise<unknown> {
  const text = await fetchText(url, timeoutMs);
  return JSON.parse(text) as unknown;
}

function source(id: string, label: string, url: string, hits: number, error?: string, emptyNote?: string): DataSourceHit {
  if (error) return { id, label, url, status: "error", note: error };
  if (hits === 0) return { id, label, url, status: "ok", note: emptyNote ?? "No observation" };
  return { id, label, url, status: "ok", note: `${hits} observation${hits === 1 ? "" : "s"}` };
}

function parseFredBundle(csv: string, ids: string[]): Record<string, FredObs | { error: string }> {
  const out: Record<string, FredObs | { error: string }> = {};
  const lines = csv.split(/\r?\n/).filter((l) => l && !l.startsWith("#"));
  const header = lines[0];
  if (!header || csv.trimStart().startsWith("<") || !header.toUpperCase().startsWith("DATE")) {
    for (const id of ids) out[id] = { error: "FRED returned HTML, not CSV" };
    return out;
  }
  const cols = header.split(",").map((c) => c.trim());
  const histories: Record<string, Array<{ date: string; value: number }>> = {};
  for (const id of ids) histories[id] = [];
  for (const line of lines.slice(1)) {
    const parts = line.split(",");
    const date = parts[0]?.trim();
    if (!date) continue;
    for (let i = 1; i < cols.length; i++) {
      const id = cols[i];
      const raw = parts[i];
      if (!id || raw == null || raw === "." || raw === "") continue;
      const value = Number(raw);
      if (!Number.isFinite(value)) continue;
      histories[id]?.push({ date, value });
    }
  }
  for (const id of ids) {
    const history = (histories[id] ?? []).slice(-24);
    const last = history[history.length - 1];
    out[id] = last ? { date: last.date, value: last.value, history } : { error: "FRED CSV empty" };
  }
  return out;
}

async function fredBundle(ids: string[]): Promise<Record<string, FredObs | { error: string }>> {
  try {
    const csv = await fetchText(`${FRED_CSV}?id=${ids.join(",")}`, 14000);
    return parseFredBundle(csv, ids);
  } catch (error) {
    const msg = error instanceof Error ? error.message : "fred_timeout";
    const out: Record<string, FredObs | { error: string }> = {};
    for (const id of ids) out[id] = { error: msg };
    return out;
  }
}

function fredVal(obs: FredObs | { error: string } | undefined): FredObs | null {
  return obs && "value" in obs ? obs : null;
}

function parsePmms(html: string): { mortgage30: number | null; mortgage15: number | null; asOf: string | null } {
  const week = html.match(/this week at\s+(\d+\.\d{2})\s*%/i);
  const m15 =
    html.match(/15-year[^%]{0,90}?(\d+\.\d{2})\s*%/i) ??
    html.match(/(\d+\.\d{2})\s*%[^%]{0,50}15-year/i);
  const asOf =
    html.match(/week\s+(?:ending|of)\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})/i)?.[1] ??
    html.match(/as of\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})/i)?.[1] ??
    null;
  return {
    mortgage30: week ? Number(week[1]) : null,
    mortgage15: m15 ? Number(m15[1]) : null,
    asOf,
  };
}

export async function loadMacroTape(): Promise<MacroTape> {
  const { value } = await cacheWrap("macro:v2", TTL.macro, loadMacroTapeLive);
  return value;
}

async function loadMacroTapeLive(): Promise<MacroTape> {
  const rates = ["MORTGAGE30US", "MORTGAGE15US", "MORTGAGE5US", "DGS10", "DPRIME"];
  const housing = ["HOUST", "HOUST1F", "PERMIT", "MSACSR", "SHTSAUS", "PAURN", "YORK642URN", "WPU081", "WPUSI012011"];
  const regional = ["PASTHPI", "ATNHPIUS49620Q", "YRKPOP", "PABPPRIVSA", "MEDDAYONMAR49620"];

  const [rateBundle, housingBundle, regionalBundle, sofrJ, pmmsHtml] = await Promise.all([
    fredBundle(rates),
    fredBundle(housing),
    fredBundle(regional),
    fetchJson(SOFR, 8000).catch((e) => ({ error: e instanceof Error ? e.message : "sofr_failed" })),
    fetchText(PMMS, 10000).catch(() => ""),
  ]);

  const all = { ...rateBundle, ...housingBundle, ...regionalBundle };
  const pmms = typeof pmmsHtml === "string" && pmmsHtml ? parsePmms(pmmsHtml) : { mortgage30: null, mortgage15: null, asOf: null };
  const sofrRow = (sofrJ as { refRates?: Array<{ percentRate?: number; effectiveDate?: string }> })?.refRates?.[0];

  const m30 = fredVal(all.MORTGAGE30US);
  const m15 = fredVal(all.MORTGAGE15US);
  const m5 = fredVal(all.MORTGAGE5US);
  const dgs = fredVal(all.DGS10);
  const prime = fredVal(all.DPRIME);
  const houst = fredVal(all.HOUST);
  const houst1 = fredVal(all.HOUST1F);
  const permit = fredVal(all.PERMIT);
  const supply = fredVal(all.MSACSR);
  const mh = fredVal(all.SHTSAUS);
  const paur = fredVal(all.PAURN);
  const yorkUr = fredVal(all.YORK642URN);
  const lumber = fredVal(all.WPU081);
  const materials = fredVal(all.WPUSI012011);
  const paHpi = fredVal(all.PASTHPI);
  const yorkHpi = fredVal(all.ATNHPIUS49620Q);
  const yorkPop = fredVal(all.YRKPOP);
  const paPermits = fredVal(all.PABPPRIVSA);
  const yorkDom = fredVal(all.MEDDAYONMAR49620);

  const mortgage30 = m30?.value ?? pmms.mortgage30;
  const mortgage30Date = m30?.date ?? pmms.asOf;
  const mortgage30Source: MacroTape["mortgage30Source"] = m30 ? "fred" : pmms.mortgage30 != null ? "pmms" : null;

  const fredMeta: Array<[string, string, string, FredObs | { error: string } | undefined, string]> = [
    ["fred-m30", "FRED MORTGAGE30US (Freddie Mac 30-year)", "https://fred.stlouisfed.org/series/MORTGAGE30US", all.MORTGAGE30US, "FRED CSV unreachable — see Freddie Mac PMMS fallback"],
    ["fred-m15", "FRED MORTGAGE15US (15-year)", "https://fred.stlouisfed.org/series/MORTGAGE15US", all.MORTGAGE15US, "15-year not in this session"],
    ["fred-arm", "FRED MORTGAGE5US (5/1 ARM)", "https://fred.stlouisfed.org/series/MORTGAGE5US", all.MORTGAGE5US, "ARM not in this session"],
    ["fred-dgs10", "FRED DGS10 10-year Treasury", "https://fred.stlouisfed.org/series/DGS10", all.DGS10, "10-year not in this session"],
    ["fred-dprime", "FRED DPRIME bank prime", "https://fred.stlouisfed.org/series/DPRIME", all.DPRIME, "Prime not in this session"],
    ["fred-houst", "FRED HOUST housing starts (SAAR, thousands)", "https://fred.stlouisfed.org/series/HOUST", all.HOUST, "Starts not in this session"],
    ["fred-houst1f", "FRED HOUST1F single-family starts", "https://fred.stlouisfed.org/series/HOUST1F", all.HOUST1F, "SF starts not in this session"],
    ["fred-permit", "FRED PERMIT building permits (Census BPS)", "https://fred.stlouisfed.org/series/PERMIT", all.PERMIT, "Permits not in this session"],
    ["fred-msacsr", "FRED MSACSR months' supply of new houses", "https://fred.stlouisfed.org/series/MSACSR", all.MSACSR, "Supply not in this session"],
    ["fred-mh", "FRED SHTSAUS manufactured home shipments", "https://fred.stlouisfed.org/series/SHTSAUS", all.SHTSAUS, "MH shipments not in this session"],
    ["fred-paurn", "FRED PAURN Pennsylvania unemployment", "https://fred.stlouisfed.org/series/PAURN", all.PAURN, "PA unemployment not in this session"],
    ["fred-york-ur", "FRED YORK642URN York-Hanover unemployment", "https://fred.stlouisfed.org/series/YORK642URN", all.YORK642URN, "York MSA unemployment not in this session"],
    ["fred-lumber", "FRED WPU081 lumber PPI", "https://fred.stlouisfed.org/series/WPU081", all.WPU081, "Lumber PPI not in this session"],
    ["fred-materials", "FRED WPUSI012011 construction materials PPI", "https://fred.stlouisfed.org/series/WPUSI012011", all.WPUSI012011, "Materials PPI not in this session"],
    ["fred-pasthpi", "FRED PASTHPI Pennsylvania house-price index", "https://fred.stlouisfed.org/series/PASTHPI", all.PASTHPI, "PA HPI not in this session"],
    ["fred-york-hpi", "FRED ATNHPIUS49620Q York-Hanover HPI", "https://fred.stlouisfed.org/series/ATNHPIUS49620Q", all.ATNHPIUS49620Q, "York HPI not in this session"],
    ["fred-york-pop", "FRED YRKPOP York-Hanover resident population", "https://fred.stlouisfed.org/series/YRKPOP", all.YRKPOP, "York population not in this session"],
    ["fred-pa-permits", "FRED PABPPRIVSA Pennsylvania building permits", "https://fred.stlouisfed.org/series/PABPPRIVSA", all.PABPPRIVSA, "PA permits not in this session"],
    ["fred-york-dom", "FRED MEDDAYONMAR49620 York-Hanover median days on market", "https://fred.stlouisfed.org/series/MEDDAYONMAR49620", all.MEDDAYONMAR49620, "York days-on-market not in this session"],
  ];

  const sources: DataSourceHit[] = [
    ...fredMeta.map(([id, label, url, obs, empty]) =>
      source(id, label, url, obs && "value" in obs ? 1 : 0, obs && "error" in obs ? obs.error : undefined, empty),
    ),
    source("pmms", "Freddie Mac Primary Mortgage Market Survey", PMMS, pmms.mortgage30 != null ? 1 : 0, pmms.mortgage30 == null ? "Could not parse PMMS page" : undefined),
    source(
      "sofr",
      "NY Fed Secured Overnight Financing Rate",
      "https://www.newyorkfed.org/markets/reference-rates/sofr",
      sofrRow?.percentRate != null ? 1 : 0,
      (sofrJ as { error?: string }).error,
    ),
  ];

  return {
    mortgage30,
    mortgage30Date,
    mortgage30Source,
    mortgage15: m15?.value ?? pmms.mortgage15,
    mortgage15Date: m15?.date ?? null,
    mortgage5: m5?.value ?? null,
    mortgage5Date: m5?.date ?? null,
    sofr: sofrRow?.percentRate ?? null,
    sofrDate: sofrRow?.effectiveDate ?? null,
    prime: prime?.value ?? null,
    primeDate: prime?.date ?? null,
    tenYear: dgs?.value ?? null,
    tenYearDate: dgs?.date ?? null,
    housingStarts: houst?.value ?? null,
    housingStartsDate: houst?.date ?? null,
    sfStarts: houst1?.value ?? null,
    sfStartsDate: houst1?.date ?? null,
    permits: permit?.value ?? null,
    permitsDate: permit?.date ?? null,
    monthsSupply: supply?.value ?? null,
    monthsSupplyDate: supply?.date ?? null,
    mhShipments: mh?.value ?? null,
    mhShipmentsDate: mh?.date ?? null,
    paUnemployment: paur?.value ?? null,
    paUnemploymentDate: paur?.date ?? null,
    yorkUnemployment: yorkUr?.value ?? null,
    yorkUnemploymentDate: yorkUr?.date ?? null,
    lumberPpi: lumber?.value ?? null,
    lumberPpiDate: lumber?.date ?? null,
    materialsPpi: materials?.value ?? null,
    materialsPpiDate: materials?.date ?? null,
    paHpi: paHpi?.value ?? null,
    paHpiDate: paHpi?.date ?? null,
    yorkHpi: yorkHpi?.value ?? null,
    yorkHpiDate: yorkHpi?.date ?? null,
    paPermits: paPermits?.value ?? null,
    paPermitsDate: paPermits?.date ?? null,
    yorkDom: yorkDom?.value ?? null,
    yorkDomDate: yorkDom?.date ?? null,
    yorkPop: yorkPop?.value ?? null,
    yorkPopDate: yorkPop?.date ?? null,
    history: m30?.history ?? [],
    mhHistory: mh?.history ?? [],
    sources,
  };
}

export function mscSearchHref(lat: number, lng: number, address?: string | null): string {
  const q = address && address.length > 8 ? address : `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  return `https://msc.fema.gov/portal/search?AddressQuery=${encodeURIComponent(q)}`;
}

export function earthExplorerHref(lat: number, lng: number): string {
  return `https://earthexplorer.usgs.gov/#map/15/${lat.toFixed(5)}/${lng.toFixed(5)}`;
}

export function emptyUsgs(lat: number, lng: number): UsgsSite {
  return {
    elevFt: null,
    elevM: null,
    resolutionM: null,
    lidar1m: false,
    productTitle: null,
    epqsHref: `${EPQS}?x=${lng}&y=${lat}&wkid=4326&units=Feet`,
    earthExplorerHref: earthExplorerHref(lat, lng),
    tnmHref: "https://apps.nationalmap.gov/downloader/",
    naipHref: "https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer",
    nlcdCode: null,
    nlcdClass: null,
    huc12: null,
    hucName: null,
    hucAcres: null,
    streamName: null,
    streamFcode: null,
    streamKm: null,
  };
}

function esriDay(ms: unknown): string | null {
  const n = num(ms);
  if (n == null || n < 1e11 || n > 2e13) return null;
  return new Date(n).toISOString().slice(0, 10);
}

async function nfhlQuery(
  layer: number,
  lng: number,
  lat: number,
  extra: Record<string, string> = {},
): Promise<{ features: Array<{ attributes: Attrs }>; error?: string }> {
  const geometry = JSON.stringify({ x: lng, y: lat, spatialReference: { wkid: 4326 } });
  const p = new URLSearchParams({
    f: "json",
    geometry,
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    returnGeometry: "false",
    outFields: extra.outFields ?? "*",
    resultRecordCount: extra.resultRecordCount ?? "2",
    ...extra,
  });
  try {
    const json = (await fetchJson(`${NFHL}/${layer}/query?${p.toString()}`, 10000)) as {
      features?: Array<{ attributes: Attrs }>;
      error?: { message?: string };
    };
    if (json.error?.message) return { features: [], error: json.error.message };
    return { features: json.features ?? [] };
  } catch (error) {
    return { features: [], error: error instanceof Error ? error.message : "nfhl_failed" };
  }
}

type FemaGeo = {
  countyName?: string | null;
  municipality?: string | null;
  countyFips?: string | null;
};

export async function queryFemaMsc(
  lng: number,
  lat: number,
  address?: string | null,
  geo?: FemaGeo,
): Promise<{ msc: FemaMsc; sources: DataSourceHit[] }> {
  const key = `nfhl:v2:${lng.toFixed(4)}:${lat.toFixed(4)}:${geo?.countyFips ?? ""}:${norm(geo?.municipality)}`;
  const { value } = await cacheWrap(key, TTL.identify, () => queryFemaMscLive(lng, lat, address, geo));
  return value;
}

async function queryOpenFema(geo?: FemaGeo): Promise<{
  communityName: string | null;
  communityCid: string | null;
  nfipParticipating: boolean | null;
  crsClass: string | null;
  mapDate: string | null;
  countyNfipCount: number | null;
  countyNfipParticipating: number | null;
  penetrationSfha: number | null;
  penetrationCounty: number | null;
  contractsSfha: number | null;
  disasters: FemaDisaster[];
  sources: DataSourceHit[];
}> {
  const empty = {
    communityName: null as string | null,
    communityCid: null as string | null,
    nfipParticipating: null as boolean | null,
    crsClass: null as string | null,
    mapDate: null as string | null,
    countyNfipCount: null as number | null,
    countyNfipParticipating: null as number | null,
    penetrationSfha: null as number | null,
    penetrationCounty: null as number | null,
    contractsSfha: null as number | null,
    disasters: [] as FemaDisaster[],
    sources: [] as DataSourceHit[],
  };
  const fips = geo?.countyFips?.replace(/\D/g, "") ?? "";
  const stateFips = fips.length >= 5 ? fips.slice(0, 2) : "42";
  const county3 = fips.length >= 5 ? fips.slice(2, 5) : "";
  const countyLabel = (geo?.countyName ?? "").replace(/\s+county$/i, "").trim();
  const csbCounty = countyLabel ? `${countyLabel.toUpperCase()} COUNTY` : "";

  const penUrl = fips.length >= 5 ? `${OPENFEMA}/v1/NfipResidentialPenetrationRates?$filter=${encodeURIComponent(`fipsCode eq '${fips}'`)}&$top=1` : null;
  const csbUrl = csbCounty
    ? `${OPENFEMA}/v1/NfipCommunityStatusBook?$filter=${encodeURIComponent(`state eq 'PA' and county eq '${csbCounty.replace(/'/g, "''")}'`)}&$top=80&$select=communityIdNumber,communityName,participatingInNFIP,classRating,currentlyEffectiveMapDate,county`
    : null;
  const disUrl = county3
    ? `${OPENFEMA}/v2/DisasterDeclarationsSummaries?$filter=${encodeURIComponent(`fipsStateCode eq '${stateFips}' and fipsCountyCode eq '${county3}'`)}&$orderby=declarationDate desc&$top=6&$select=declarationDate,declarationTitle,incidentType,disasterNumber,fyDeclared`
    : null;

  const [penJ, csbJ, disJ] = await Promise.all([
    penUrl ? fetchJson(penUrl, 10000).catch((e) => ({ error: e instanceof Error ? e.message : "pen_failed" })) : Promise.resolve(null),
    csbUrl ? fetchJson(csbUrl, 10000).catch((e) => ({ error: e instanceof Error ? e.message : "csb_failed" })) : Promise.resolve(null),
    disUrl ? fetchJson(disUrl, 10000).catch((e) => ({ error: e instanceof Error ? e.message : "dis_failed" })) : Promise.resolve(null),
  ]);

  const penRow = (penJ as { NfipResidentialPenetrationRates?: Attrs[] } | null)?.NfipResidentialPenetrationRates?.[0];
  const csbRows = (csbJ as { NfipCommunityStatusBook?: Attrs[] } | null)?.NfipCommunityStatusBook ?? [];
  const disRows = (disJ as { DisasterDeclarationsSummaries?: Attrs[] } | null)?.DisasterDeclarationsSummaries ?? [];

  const muni = norm(geo?.municipality);
  const csbHit =
    csbRows.find((row) => {
      const name = norm(str(row.communityName));
      if (!muni || !name) return false;
      return name.includes(muni) || muni.includes(name.replace(/ of$/, ""));
    }) ?? csbRows[0];

  const participating = csbRows.filter((r) => r.participatingInNFIP === true).length;
  const disasters: FemaDisaster[] = disRows.map((d) => ({
    fy: num(d.fyDeclared),
    date: str(d.declarationDate)?.slice(0, 10) ?? null,
    title: str(d.declarationTitle) ?? "FEMA declaration",
    type: str(d.incidentType),
    number: num(d.disasterNumber),
  }));

  const toPct = (v: unknown): number | null => {
    const n = num(v);
    if (n == null) return null;
    return n <= 1.5 ? Math.round(n * 1000) / 10 : n;
  };

  empty.communityName = str(csbHit?.communityName);
  empty.communityCid = str(csbHit?.communityIdNumber);
  empty.nfipParticipating = csbHit ? csbHit.participatingInNFIP === true : null;
  empty.crsClass = str(csbHit?.classRating);
  empty.mapDate = str(csbHit?.currentlyEffectiveMapDate);
  empty.countyNfipCount = csbRows.length ? csbRows.length : null;
  empty.countyNfipParticipating = csbRows.length ? participating : null;
  empty.penetrationSfha = toPct(penRow?.resPenetrationRateSfha);
  empty.penetrationCounty = toPct(penRow?.resPenetrationRate);
  empty.contractsSfha = num(penRow?.resContractsInForceSfha);
  empty.disasters = disasters;
  empty.sources = [
    source(
      "openfema-penetration",
      "OpenFEMA NFIP residential penetration (county)",
      penUrl ?? `${OPENFEMA}/v1/NfipResidentialPenetrationRates`,
      penRow ? 1 : 0,
      (penJ as { error?: string } | null)?.error,
      "No NFIP take-up row for this county FIPS",
    ),
    source(
      "openfema-csb",
      "OpenFEMA NFIP Community Status Book",
      csbUrl ?? `${OPENFEMA}/v1/NfipCommunityStatusBook`,
      csbRows.length,
      (csbJ as { error?: string } | null)?.error,
      "No NFIP community at this county",
    ),
    source(
      "openfema-disasters",
      "OpenFEMA disaster declarations (county)",
      disUrl ?? `${OPENFEMA}/v2/DisasterDeclarationsSummaries`,
      disasters.length,
      (disJ as { error?: string } | null)?.error,
      "No Stafford Act declarations on file for this county",
    ),
  ];
  return empty;
}

async function queryFemaMscLive(
  lng: number,
  lat: number,
  address?: string | null,
  geo?: FemaGeo,
): Promise<{ msc: FemaMsc; sources: DataSourceHit[] }> {
  const nearby = { distance: "80", units: "esriSRUnit_Meter" };
  const [zoneQ, panelQ, lomrQ, lomaQ, open] = await Promise.all([
    nfhlQuery(28, lng, lat),
    nfhlQuery(3, lng, lat),
    nfhlQuery(1, lng, lat, nearby),
    nfhlQuery(34, lng, lat, nearby),
    queryOpenFema(geo),
  ]);
  const zoneHits = zoneQ.features.map((f) => f.attributes);
  const sfha = zoneHits.find((a) => str(a.SFHA_TF) === "T") ?? zoneHits[0];
  const subtype = str(sfha?.ZONE_SUBTY);
  const floodway = /floodway/i.test(subtype ?? "") || str(sfha?.FLD_ZONE) === "FLOODWAY";
  const bfe = num(sfha?.STATIC_BFE);
  const panel = panelQ.features[0]?.attributes;
  const lomr = lomrQ.features[0]?.attributes;
  const loma = lomaQ.features[0]?.attributes;
  const msc: FemaMsc = {
    zone: str(sfha?.FLD_ZONE),
    subtype,
    sfha: str(sfha?.SFHA_TF) === "T",
    floodway,
    staticBfe: bfe != null && bfe > -100 ? bfe : null,
    firmPanel: str(panel?.FIRM_PAN),
    firmEffective: esriDay(panel?.EFF_DATE),
    dfirmId: str(panel?.DFIRM_ID) ?? str(sfha?.DFIRM_ID),
    mscSearchHref: mscSearchHref(lat, lng, address),
    nfhlHref: `${NFHL}/28`,
    lomaCase: str(loma?.CASE_NO) ?? str(loma?.STATUS) ?? (lomaQ.features.length ? "LOMA at pin" : null),
    lomrCase: str(lomr?.CASE_NO) ?? str(lomr?.STATUS) ?? (lomrQ.features.length ? "LOMR at pin" : null),
    communityName: open.communityName,
    communityCid: open.communityCid,
    nfipParticipating: open.nfipParticipating,
    crsClass: open.crsClass,
    mapDate: open.mapDate,
    countyNfipCount: open.countyNfipCount,
    countyNfipParticipating: open.countyNfipParticipating,
    penetrationSfha: open.penetrationSfha,
    penetrationCounty: open.penetrationCounty,
    contractsSfha: open.contractsSfha,
    disasters: open.disasters,
  };
  const sources: DataSourceHit[] = [
    source("fema-nfhl-official", "FEMA NFHL Flood Hazard Zones (official)", `${NFHL}/28`, zoneQ.features.length, zoneQ.error, "No NFHL zone at point"),
    source("fema-firm-panel", "FEMA NFHL FIRM panels", `${NFHL}/3`, panelQ.features.length, panelQ.error, "No printed FIRM panel at point"),
    source("fema-lomr", "FEMA NFHL Letters of Map Revision", `${NFHL}/1`, lomrQ.features.length, lomrQ.error, "No LOMR within 80 m"),
    source("fema-loma", "FEMA NFHL Letters of Map Amendment", `${NFHL}/34`, lomaQ.features.length, lomaQ.error, "No LOMA within 80 m"),
    source("fema-msc", "FEMA Map Service Center", msc.mscSearchHref, 1),
    ...open.sources,
  ];
  return { msc, sources };
}

async function queryNlcd(lng: number, lat: number): Promise<{ code: number | null; label: string | null; error?: string }> {
  const pad = 0.0005;
  const p = new URLSearchParams({
    SERVICE: "WMS",
    VERSION: "1.3.0",
    REQUEST: "GetFeatureInfo",
    LAYERS: "NLCD_2021_Land_Cover_L48",
    QUERY_LAYERS: "NLCD_2021_Land_Cover_L48",
    CRS: "EPSG:4326",
    BBOX: `${lat - pad},${lng - pad},${lat + pad},${lng + pad}`,
    WIDTH: "101",
    HEIGHT: "101",
    I: "50",
    J: "50",
    INFO_FORMAT: "application/json",
    FEATURE_COUNT: "1",
  });
  try {
    const json = (await fetchJson(`${MRLC_WMS}?${p.toString()}`, 10000)) as {
      features?: Array<{ properties?: Attrs }>;
    };
    const props = json.features?.[0]?.properties ?? {};
    const code = num(props.PALETTE_INDEX) ?? num(props.GRAY_INDEX) ?? num(props.Gray_Index);
    if (code == null) return { code: null, label: null };
    return { code, label: NLCD_CLASS[code] ?? `NLCD ${code}` };
  } catch (error) {
    return { code: null, label: null, error: error instanceof Error ? error.message : "nlcd_failed" };
  }
}

async function queryHydro(lng: number, lat: number): Promise<{
  huc12: string | null;
  hucName: string | null;
  hucAcres: number | null;
  streamName: string | null;
  streamFcode: string | null;
  streamKm: number | null;
  wbdError?: string;
  nhdError?: string;
  wbdHits: number;
  nhdHits: number;
}> {
  const geometry = JSON.stringify({ x: lng, y: lat, spatialReference: { wkid: 4326 } });
  const base: Record<string, string> = {
    f: "json",
    geometry,
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    returnGeometry: "false",
    outFields: "*",
    resultRecordCount: "1",
  };
  const wbdUrl = `${WBD}/6/query?${new URLSearchParams(base).toString()}`;
  const nhdUrl = `${NHD}/6/query?${new URLSearchParams({
    ...base,
    distance: "400",
    units: "esriSRUnit_Meter",
    outFields: "gnis_name,ftype,fcode,lengthkm,reachcode",
  }).toString()}`;
  const [wbdJ, nhdJ] = await Promise.all([
    fetchJson(wbdUrl, 10000).catch((e) => ({ error: e instanceof Error ? e.message : "wbd_failed" })),
    fetchJson(nhdUrl, 10000).catch((e) => ({ error: e instanceof Error ? e.message : "nhd_failed" })),
  ]);
  const wbdFeat = (wbdJ as { features?: Array<{ attributes: Attrs }>; error?: string }).features?.[0]?.attributes;
  const nhdFeat = (nhdJ as { features?: Array<{ attributes: Attrs }>; error?: string }).features?.[0]?.attributes;
  const fcode = str(nhdFeat?.fcode);
  return {
    huc12: str(wbdFeat?.huc12),
    hucName: str(wbdFeat?.name),
    hucAcres: num(wbdFeat?.areaacres),
    streamName: str(nhdFeat?.gnis_name) ?? (fcode ? NHD_FCODE[fcode] ?? `NHD ${fcode}` : null),
    streamFcode: fcode,
    streamKm: num(nhdFeat?.lengthkm),
    wbdError: (wbdJ as { error?: string }).error,
    nhdError: (nhdJ as { error?: string }).error,
    wbdHits: (wbdJ as { features?: unknown[] }).features?.length ?? 0,
    nhdHits: (nhdJ as { features?: unknown[] }).features?.length ?? 0,
  };
}

export async function queryUsgsSite(lng: number, lat: number): Promise<{ usgs: UsgsSite; sources: DataSourceHit[] }> {
  const { value } = await cacheWrap(`usgs:v2:${lng.toFixed(4)}:${lat.toFixed(4)}`, TTL.identify, () => queryUsgsSiteLive(lng, lat));
  return value;
}

async function queryUsgsSiteLive(lng: number, lat: number): Promise<{ usgs: UsgsSite; sources: DataSourceHit[] }> {
  const pad = 0.01;
  const [epqs, tnm, nlcd, hydro] = await Promise.all([
    fetchJson(`${EPQS}?x=${lng}&y=${lat}&wkid=4326&units=Feet`, 10000).catch((e) => ({ error: e instanceof Error ? e.message : "epqs_failed" })),
    fetchJson(
      `${TNM}?bbox=${(lng - pad).toFixed(4)},${(lat - pad).toFixed(4)},${(lng + pad).toFixed(4)},${(lat + pad).toFixed(4)}&max=8`,
      12000,
    ).catch((e) => ({ error: e instanceof Error ? e.message : "tnm_failed" })),
    queryNlcd(lng, lat),
    queryHydro(lng, lat),
  ]);

  const elevFt = num((epqs as { value?: unknown }).value);
  const items = ((tnm as { items?: Array<{ title?: string; datasets?: string }> }).items ?? []) as Array<{
    title?: string;
    datasets?: string;
  }>;
  const lidarHit = items.find((it) => /S1M|1.?meter|lidar|1m DEM/i.test(`${it.title ?? ""} ${it.datasets ?? ""}`));
  const first = items[0];

  const usgs: UsgsSite = {
    elevFt: elevFt != null && elevFt > -1000 ? Math.round(elevFt * 10) / 10 : null,
    elevM: elevFt != null && elevFt > -1000 ? Math.round(elevFt * 0.3048 * 10) / 10 : null,
    resolutionM: num((epqs as { resolution?: unknown }).resolution),
    lidar1m: Boolean(lidarHit),
    productTitle: lidarHit?.title ?? first?.title ?? null,
    epqsHref: `${EPQS}?x=${lng}&y=${lat}&wkid=4326&units=Feet`,
    earthExplorerHref: earthExplorerHref(lat, lng),
    tnmHref: "https://apps.nationalmap.gov/downloader/",
    naipHref: "https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer",
    nlcdCode: nlcd.code,
    nlcdClass: nlcd.label,
    huc12: hydro.huc12,
    hucName: hydro.hucName,
    hucAcres: hydro.hucAcres,
    streamName: hydro.streamName,
    streamFcode: hydro.streamFcode,
    streamKm: hydro.streamKm,
  };

  const sources: DataSourceHit[] = [
    source("usgs-epqs", "USGS Elevation Point Query Service (3DEP)", usgs.epqsHref, usgs.elevFt != null ? 1 : 0, (epqs as { error?: string }).error, "No elevation at point"),
    source(
      "usgs-tnm",
      "USGS The National Map / 3DEP products",
      TNM,
      items.length,
      (tnm as { error?: string }).error,
      "No 3DEP products in the pin envelope",
    ),
    source(
      "usgs-nlcd",
      "USGS NLCD 2021 land cover (MRLC / EarthExplorer product)",
      "https://www.mrlc.gov/viewer/",
      usgs.nlcdCode != null ? 1 : 0,
      nlcd.error,
      "No NLCD class at point",
    ),
    source("usgs-wbd", "USGS Watershed Boundary Dataset HUC12", `${WBD}/6`, hydro.wbdHits, hydro.wbdError, "No HUC12 at point"),
    source("usgs-nhd", "USGS National Hydrography Dataset flowline", `${NHD}/6`, hydro.nhdHits, hydro.nhdError, "No NHD flowline within 400 m"),
    source("usgs-earthexplorer", "USGS EarthExplorer (bulk scenes, account)", usgs.earthExplorerHref, 1, undefined, "Portal — login required for scene download"),
  ];
  return { usgs, sources };
}

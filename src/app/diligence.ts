import type { PaReport, ParcelIdentify } from "./types";

export type SchemeId = "a" | "b" | "c";
export type DiligenceSiteId = string;
export type Verdict = "GO" | "CONDITIONAL" | "NO-GO";

export type SiteScheme = {
  id: SchemeId;
  name: string;
  product: string;
  units: number;
  stories: number;
  salePrice: number;
  irrKnown?: number | null;
  npvKnown?: number | null;
  note: string;
};

export type DiligenceSite = {
  id: DiligenceSiteId;
  name: string;
  address: string;
  municipality: string;
  county: string;
  acres: number;
  lotSf: number;
  zoning: string;
  lat: number;
  lng: number;
  slopeAvgPct: number;
  steepShare: number;
  floodShare: number;
  wetlandShare: number;
  canopyPct: number;
  soilGroup: "A" | "B" | "C" | "D";
  mined: boolean;
  utilitiesFt: number;
  frontageFt: number;
  existingCover: "woods" | "ag" | "urban" | "meadow";
  pins: string[];
  notes: string[];
  schemes: SiteScheme[];
};

export type DiligenceTweaks = {
  scheme: SchemeId;
  units: number;
  slopePct: number;
  utilityFt: number;
};

export type StormRow = {
  name: string;
  pIn: number;
  preIn: number;
  postIn: number;
  preAcFt: number;
  postAcFt: number;
  peakPreCfs: number;
  peakPostCfs: number;
};

export type RiskRow = {
  factor: string;
  score: number;
  weight: number;
  note: string;
};

export type DiligencePack = {
  site: DiligenceSite;
  scheme: SiteScheme;
  tweaks: DiligenceTweaks;
  acres: number;
  buildableAc: number;
  netYieldAc: number;
  slope: {
    avgPct: number;
    steepShare: number;
    classes: Array<{ label: string; share: number; note: string }>;
    padAc: number;
  };
  earthworks: {
    cutCy: number;
    fillCy: number;
    exportCy: number;
    importCy: number;
    cost: number;
    rockCy: number;
  };
  hydro: {
    cnPre: number;
    cnPost: number;
    tcMin: number;
    storms: StormRow[];
    detentionCy: number;
    detentionCost: number;
    ms4: boolean;
  };
  civil: {
    streetLf: number;
    sewerLf: number;
    waterLf: number;
    stormLf: number;
    offsiteLf: number;
    streetCost: number;
    wetCost: number;
    total: number;
  };
  market: {
    asp: number;
    monthsSupply: number;
    countyAttachedMo: number;
    projectMo: number;
    selloutMo: number;
    absorption: Array<{ month: string; project: number; market: number }>;
    flag: string | null;
  };
  money: {
    gdv: number;
    vertical: number;
    sitework: number;
    soft: number;
    land: number;
    profit: number;
    margin: number;
    irr: number;
    npv: number;
  };
  risk: {
    score: number;
    verdict: Verdict;
    rows: RiskRow[];
    flags: string[];
  };
};

const CN_PRE: Record<DiligenceSite["existingCover"], Record<DiligenceSite["soilGroup"], number>> = {
  woods: { A: 30, B: 55, C: 70, D: 77 },
  meadow: { A: 30, B: 58, C: 71, D: 78 },
  ag: { A: 67, B: 77, C: 83, D: 87 },
  urban: { A: 77, B: 85, C: 90, D: 92 },
};

const CN_POST: Record<string, number> = {
  TH: 90,
  SFR: 75,
  MF: 85,
  MIX: 92,
  "Infill TH": 90,
};

/** NOAA Atlas 14-class 24-hr depths, York County PA (in). */
const STORMS: Array<{ name: string; pIn: number }> = [
  { name: "2-yr", pIn: 2.85 },
  { name: "10-yr", pIn: 4.55 },
  { name: "25-yr", pIn: 5.6 },
  { name: "100-yr", pIn: 7.2 },
];

/** 2026 south-central PA civil benchmarks. */
const RATES = {
  cutCy: 14,
  fillCy: 18,
  exportCy: 28,
  importCy: 32,
  rockCy: 48,
  streetLf: 440,
  sewerLf: 185,
  waterLf: 95,
  stormLf: 140,
  offsiteLf: 310,
  detentionCy: 11,
  verticalSf: 145,
  softPct: 0.12,
};

export const DILIGENCE_SITES: DiligenceSite[] = [
  {
    id: "spartan",
    name: "Spartan assemblage",
    address: "Springwood Rd & Camp Betty Washington Rd",
    municipality: "York Township",
    county: "York",
    acres: 116.87,
    lotSf: 5_090_857,
    zoning: "RH / MRC",
    lat: 39.9328,
    lng: -76.682,
    slopeAvgPct: 6.2,
    steepShare: 0.12,
    floodShare: 0.04,
    wetlandShare: 0.03,
    canopyPct: 38,
    soilGroup: "C",
    mined: false,
    utilitiesFt: 420,
    frontageFt: 1840,
    existingCover: "ag",
    pins: [
      "54000IJ026300",
      "54000IJ0263B0",
      "54000IJ0264C0",
      "54000IJ026900",
      "54000IJ026500",
      "54000IJ026600",
      "54000II0026A0",
      "54000II002600",
    ],
    notes: [
      "Eight-PIN assemblage. Core 69.60 ac RH on 54000IJ026300.",
      "YCPC is the zoning desk — York is not in the municipal CSV.",
      "Scenario 1 townhomes is the pinned HBU in the Notion memo.",
    ],
    schemes: [
      {
        id: "a",
        name: "550 high-end townhomes",
        product: "TH",
        units: 550,
        stories: 3,
        salePrice: 425_000,
        irrKnown: 36.46,
        npvKnown: 12_640_000,
        note: "Pinned HBU. IRR 36.46% / NPV $12.64M on $167.72M GDV.",
      },
      {
        id: "b",
        name: "280 detached move-up",
        product: "SFR",
        units: 280,
        stories: 2,
        salePrice: 485_000,
        note: "Lower density, heavier street lf/unit, slower sellout. Use when attached absorption is the constraint.",
      },
      {
        id: "c",
        name: "Mixed-use lifestyle center",
        product: "MIX",
        units: 220,
        stories: 3,
        salePrice: 410_000,
        irrKnown: -5.97,
        npvKnown: -4_200_000,
        note: "Retail + 220 TH. Notion memo: not feasible (IRR −5.97%).",
      },
    ],
  },
  {
    id: "central",
    name: "1205 N. Central Ave",
    address: "1205 N. Central Ave",
    municipality: "York",
    county: "York",
    acres: 0.101,
    lotSf: 4400,
    zoning: "R-3",
    lat: 39.9546,
    lng: -76.751,
    slopeAvgPct: 2.4,
    steepShare: 0,
    floodShare: 0,
    wetlandShare: 0,
    canopyPct: 8,
    soilGroup: "C",
    mined: false,
    utilitiesFt: 40,
    frontageFt: 40,
    existingCover: "urban",
    pins: [],
    notes: [
      "Vacant 40′ × 110′ infill. West sewer easement requires 10′ foundation clearance.",
      "HBU 3-unit townhome series inside the 35′ envelope.",
    ],
    schemes: [
      {
        id: "a",
        name: "3-unit townhome series",
        product: "Infill TH",
        units: 3,
        stories: 3,
        salePrice: 385_000,
        note: "As-of-right inside R-3 after easement setback. Green light.",
      },
      {
        id: "b",
        name: "Duplex",
        product: "SFR",
        units: 2,
        stories: 2,
        salePrice: 410_000,
        note: "Conservative. Leaves residual on the table; easier lender box.",
      },
      {
        id: "c",
        name: "4-unit overbuild",
        product: "MF",
        units: 4,
        stories: 4,
        salePrice: 320_000,
        note: "Breaks the 35′ height envelope. Entitlement risk — not recommended.",
      },
    ],
  },
  {
    id: "springwood",
    name: "2605 Springwood Road",
    address: "2605 Springwood Road",
    municipality: "York Township",
    county: "York",
    acres: 7.36,
    lotSf: 320_602,
    zoning: "RH (confirm)",
    lat: 39.9284,
    lng: -76.6768,
    slopeAvgPct: 5.1,
    steepShare: 0.08,
    floodShare: 0.02,
    wetlandShare: 0.05,
    canopyPct: 52,
    soilGroup: "C",
    mined: false,
    utilitiesFt: 280,
    frontageFt: 410,
    existingCover: "woods",
    pins: [],
    notes: ["Separate 7.36 ac memo on Springwood — not part of the 116.87 ac Spartan assemblage."],
    schemes: [
      {
        id: "a",
        name: "28 townhomes",
        product: "TH",
        units: 28,
        stories: 3,
        salePrice: 405_000,
        note: "Clustered TH, woods retained on steep/wet edges.",
      },
      {
        id: "b",
        name: "12 estate lots",
        product: "SFR",
        units: 12,
        stories: 2,
        salePrice: 560_000,
        note: "On-lot septic if public sewer offsite is long. Soil group C is a flag.",
      },
      {
        id: "c",
        name: "Domance glamp test",
        product: "MIX",
        units: 24,
        stories: 1,
        salePrice: 180_000,
        note: "Canopy >50% helps; 7.36 ac fails the 50–100 ac Domance box.",
      },
    ],
  },
  {
    id: "elm",
    name: "1428 Elm Street",
    address: "1428 Elm Street",
    municipality: "York",
    county: "York",
    acres: 0.18,
    lotSf: 7840,
    zoning: "R1",
    lat: 39.962,
    lng: -76.734,
    slopeAvgPct: 3.1,
    steepShare: 0,
    floodShare: 0,
    wetlandShare: 0,
    canopyPct: 22,
    soilGroup: "B",
    mined: false,
    utilitiesFt: 20,
    frontageFt: 60,
    existingCover: "urban",
    pins: [],
    notes: ["SFR flip DD. Civil is maintenance, not subdivision. Comps: 1432 Elm sold $850k."],
    schemes: [
      {
        id: "a",
        name: "Renovate in place",
        product: "SFR",
        units: 1,
        stories: 2,
        salePrice: 845_000,
        note: "ARV $845k. MAO ~$562k at 70% minus rehab.",
      },
      {
        id: "b",
        name: "Add ADU",
        product: "SFR",
        units: 2,
        stories: 2,
        salePrice: 845_000,
        note: "Rear ADU if zoning and parking hold. Confirm R1 accessory rules.",
      },
      {
        id: "c",
        name: "Teardown / 2 new",
        product: "SFR",
        units: 2,
        stories: 2,
        salePrice: 620_000,
        note: "Only if land residual beats renovate. Unlikely at this basis.",
      },
    ],
  },
  {
    id: "highland",
    name: "2844 Highland Ave",
    address: "2844 Highland Ave",
    municipality: "York",
    county: "York",
    acres: 0.29,
    lotSf: 12_630,
    zoning: "R3",
    lat: 39.948,
    lng: -76.742,
    slopeAvgPct: 2.8,
    steepShare: 0,
    floodShare: 0,
    wetlandShare: 0,
    canopyPct: 12,
    soilGroup: "C",
    mined: false,
    utilitiesFt: 30,
    frontageFt: 80,
    existingCover: "urban",
    pins: [],
    notes: ["Fourplex value-add. Civil DD is capital reserve + parking, not earthworks."],
    schemes: [
      {
        id: "a",
        name: "Stabilize 4 units",
        product: "MF",
        units: 4,
        stories: 2,
        salePrice: 1_250_000,
        note: "Mark 2BR to $2,850 / 1BR to $2,100. Entry cap ~7.5%.",
      },
      {
        id: "b",
        name: "Add 2 units (6 total)",
        product: "MF",
        units: 6,
        stories: 3,
        salePrice: 1_250_000,
        note: "Parking and height are the gates. Conditional.",
      },
      {
        id: "c",
        name: "Condo conversion",
        product: "MF",
        units: 4,
        stories: 2,
        salePrice: 365_000,
        note: "Legal + HOA cost. Only if for-sale spread beats hold.",
      },
    ],
  },
];

export const CATALOG_SITE_IDS = new Set(DILIGENCE_SITES.map((s) => s.id));

export function isCatalogSite(id: string): boolean {
  return CATALOG_SITE_IDS.has(id);
}

function makeSiteId(seed: string): string {
  const base = seed.replace(/[^a-zA-Z0-9]+/g, "").slice(0, 28) || "site";
  return `dd-${base}`;
}

function defaultSchemes(acres: number, zoning: string): SiteScheme[] {
  const z = zoning.toLowerCase();
  const attached = /r-?3|r-?4|multi|th|town|rh|mrc|apartment/.test(z);
  if (acres >= 20) {
    const units = Math.max(40, Math.round(acres * 4.5));
    return [
      {
        id: "a",
        name: `${units} townhomes`,
        product: "TH",
        units,
        stories: 3,
        salePrice: 395_000,
        note: "Attached program. Desk HBU until IC revises.",
      },
      {
        id: "b",
        name: `${Math.round(units * 0.45)} detached`,
        product: "SFR",
        units: Math.round(units * 0.45),
        stories: 2,
        salePrice: 465_000,
        note: "Lower density, heavier street lf/unit.",
      },
      {
        id: "c",
        name: "Mixed-use test",
        product: "MIX",
        units: Math.round(units * 0.4),
        stories: 3,
        salePrice: 380_000,
        note: "Retail + TH. Usually fails HBU in this market.",
      },
    ];
  }
  if (acres >= 1) {
    const units = Math.max(4, Math.round(acres * 5));
    return [
      {
        id: "a",
        name: `${units} townhomes`,
        product: "TH",
        units,
        stories: 3,
        salePrice: 385_000,
        note: "Clustered TH.",
      },
      {
        id: "b",
        name: `${Math.max(2, Math.round(acres * 1.6))} lots`,
        product: "SFR",
        units: Math.max(2, Math.round(acres * 1.6)),
        stories: 2,
        salePrice: 520_000,
        note: "Detached lots.",
      },
      {
        id: "c",
        name: "Hold / ag",
        product: "SFR",
        units: 1,
        stories: 1,
        salePrice: Math.max(180_000, Math.round(acres * 45_000)),
        note: "Land hold — no vertical until a program clears.",
      },
    ];
  }
  if (attached) {
    return [
      {
        id: "a",
        name: "Townhome series",
        product: "Infill TH",
        units: 3,
        stories: 3,
        salePrice: 375_000,
        note: "As-of-right attached test.",
      },
      { id: "b", name: "Duplex", product: "SFR", units: 2, stories: 2, salePrice: 410_000, note: "Conservative." },
      {
        id: "c",
        name: "Fourplex",
        product: "MF",
        units: 4,
        stories: 3,
        salePrice: 320_000,
        note: "Height / parking gate.",
      },
    ];
  }
  return [
    { id: "a", name: "Renovate / hold", product: "SFR", units: 1, stories: 2, salePrice: 420_000, note: "SFR box." },
    { id: "b", name: "Add ADU", product: "SFR", units: 2, stories: 2, salePrice: 420_000, note: "Accessory if zoning allows." },
    {
      id: "c",
      name: "Duplex conversion",
      product: "MF",
      units: 2,
      stories: 2,
      salePrice: 390_000,
      note: "Entitlement path.",
    },
  ];
}

export function siteFromParcel(hit: ParcelIdentify): DiligenceSite {
  const acres =
    hit.parcel.acres && hit.parcel.acres > 0
      ? hit.parcel.acres
      : hit.parcel.lotSf
        ? hit.parcel.lotSf / 43560
        : 0.25;
  const zoning = hit.zoning.district || hit.zoning.name || "—";
  const name = hit.parcel.address || hit.parcel.pin || "Map parcel";
  const id = makeSiteId(hit.parcel.pin || `${hit.lat.toFixed(5)}${hit.lng.toFixed(5)}`);
  return {
    id,
    name,
    address: hit.parcel.address || `${hit.lat.toFixed(5)}, ${hit.lng.toFixed(5)}`,
    municipality: hit.jurisdiction.municipality ?? "—",
    county: (hit.jurisdiction.county ?? "York").replace(/ County$/i, ""),
    acres,
    lotSf: hit.parcel.lotSf ?? Math.round(acres * 43560),
    zoning,
    lat: hit.lat,
    lng: hit.lng,
    slopeAvgPct: acres > 5 ? 5.5 : 2.6,
    steepShare: acres > 10 ? 0.08 : 0,
    floodShare: hit.flood.sfha ? 0.18 : 0,
    wetlandShare: hit.wetlands.present ? 0.08 : 0,
    canopyPct: acres > 5 ? 32 : 10,
    soilGroup: "C",
    mined: false,
    utilitiesFt: acres > 5 ? 380 : 40,
    frontageFt: acres > 5 ? 420 : 50,
    existingCover: acres > 5 ? "ag" : "urban",
    pins: hit.parcel.pin ? [hit.parcel.pin] : [],
    notes: [
      `Added from PA Map identify (${hit.source}).`,
      ...hit.flags,
      hit.zoning.minFrontFt != null
        ? `Setbacks F ${hit.zoning.minFrontFt}′ / S ${hit.zoning.minSideFt ?? "—"}′ · max height ${hit.zoning.maxHeightFt ?? "—"}′.`
        : "",
    ].filter(Boolean),
    schemes: defaultSchemes(acres, zoning),
  };
}

export function siteFromReport(report: PaReport): DiligenceSite {
  const acres =
    report.parcel.lotAcres && report.parcel.lotAcres > 0
      ? report.parcel.lotAcres
      : report.parcel.lotSf
        ? report.parcel.lotSf / 43560
        : 0.25;
  const name = report.matchedAddress || report.parcel.pin || "PASDA underwrite";
  const id = makeSiteId(report.parcel.pin || `${report.lat.toFixed(5)}${report.lng.toFixed(5)}`);
  return {
    id,
    name,
    address: report.matchedAddress || name,
    municipality: report.jurisdiction.municipality ?? "—",
    county: (report.jurisdiction.county ?? "York").replace(/ County$/i, ""),
    acres,
    lotSf: report.parcel.lotSf ?? Math.round(acres * 43560),
    zoning: "—",
    lat: report.lat,
    lng: report.lng,
    slopeAvgPct: acres > 5 ? 5.5 : 2.6,
    steepShare: acres > 10 ? 0.08 : 0,
    floodShare: report.flood.sfha ? 0.18 : 0,
    wetlandShare: report.wetlands.present ? 0.08 : 0,
    canopyPct: acres > 5 ? 32 : 10,
    soilGroup: "C",
    mined: report.mining.underground,
    utilitiesFt: acres > 5 ? 380 : 40,
    frontageFt: acres > 5 ? 420 : 50,
    existingCover: acres > 5 ? "ag" : "urban",
    pins: report.parcel.pin ? [report.parcel.pin] : [],
    notes: [
      `Added from live PASDA underwrite (${report.sources.filter((s) => s.status === "ok").length} layers).`,
      ...report.flags,
    ],
    schemes: defaultSchemes(acres, "—"),
  };
}

export function siteFromManual(input: {
  name: string;
  address: string;
  municipality: string;
  county: string;
  acres: number;
  zoning: string;
  lat?: number;
  lng?: number;
}): DiligenceSite {
  const acres = Math.max(0.05, input.acres);
  const id = makeSiteId(input.name || input.address || `${Date.now()}`);
  return {
    id,
    name: input.name.trim() || input.address.trim() || "Custom site",
    address: input.address.trim() || input.name.trim(),
    municipality: input.municipality.trim() || "—",
    county: input.county.trim() || "York",
    acres,
    lotSf: Math.round(acres * 43560),
    zoning: input.zoning.trim() || "—",
    lat: input.lat ?? 39.9546,
    lng: input.lng ?? -76.751,
    slopeAvgPct: acres > 5 ? 5.5 : 2.6,
    steepShare: acres > 10 ? 0.08 : 0,
    floodShare: 0,
    wetlandShare: 0,
    canopyPct: acres > 5 ? 32 : 10,
    soilGroup: "C",
    mined: false,
    utilitiesFt: acres > 5 ? 380 : 40,
    frontageFt: acres > 5 ? 420 : 50,
    existingCover: acres > 5 ? "ag" : "urban",
    pins: [],
    notes: ["Manually added to the diligence desk. Run PASDA identify to replace assumptions."],
    schemes: defaultSchemes(acres, input.zoning),
  };
}

export function siteById(id: string, extra: DiligenceSite[] = []): DiligenceSite {
  return extra.find((s) => s.id === id) ?? DILIGENCE_SITES.find((s) => s.id === id) ?? DILIGENCE_SITES[0];
}

function nrcsRunoffIn(pIn: number, cn: number): number {
  if (cn <= 0) return 0;
  const s = 1000 / cn - 10;
  const ia = 0.2 * s;
  if (pIn <= ia) return 0;
  return ((pIn - ia) ** 2) / (pIn + 0.8 * s);
}

function peakCfs(qIn: number, acres: number, tcMin: number): number {
  const tcHr = Math.max(tcMin, 6) / 60;
  return 1.008 * qIn * acres * (0.7 / Math.sqrt(tcHr));
}

function clamp(n: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, n));
}

function applyLive(site: DiligenceSite, live?: PaReport | null): DiligenceSite {
  if (!live) return site;
  const acres = live.parcel.lotAcres || (live.parcel.lotSf ? live.parcel.lotSf / 43560 : site.acres);
  return {
    ...site,
    acres,
    lotSf: live.parcel.lotSf ?? site.lotSf,
    floodShare: live.flood.sfha ? Math.max(site.floodShare, 0.15) : site.floodShare,
    wetlandShare: live.wetlands.present ? Math.max(site.wetlandShare, 0.08) : site.wetlandShare,
    mined: live.mining.underground || site.mined,
    municipality: live.jurisdiction.municipality ?? site.municipality,
    county: live.jurisdiction.county ?? site.county,
    address: live.matchedAddress || site.address,
    lat: live.lat,
    lng: live.lng,
    pins: live.parcel.pin ? [live.parcel.pin] : site.pins,
    notes: [
      ...site.notes,
      `Live PASDA underwrite merged (${live.sources.filter((s) => s.status === "ok").length} layers).`,
      live.housing?.qct2026 ? "HUD 2026 QCT — LIHTC 30% eligible-basis boost at this tract." : "",
      live.housing?.dda2026 ? `HUD 2026 DDA${live.housing.ddaName ? ` (${live.housing.ddaName})` : ""}.` : "",
      live.housing?.opportunityZone ? "Qualified Opportunity Zone." : "",
      live.housing?.laiHtPct != null && live.housing.laiHtPct >= 45
        ? `HUD LAI H+T ${live.housing.laiHtPct.toFixed(0)}% of income (45% affordability screen).`
        : "",
      live.housing?.fhaIifCount != null
        ? `HUD FHA IIF ${live.housing.fhaIifCount.toLocaleString()} loans in this tract.`
        : "",
      live.housing?.fhfa.index != null
        ? `FHFA HPI ${live.housing.fhfa.metro} ${live.housing.fhfa.period} YoY ${live.housing.fhfa.yoy?.toFixed(1) ?? "—"}%.`
        : "",
    ].filter(Boolean),
  };
}

export function defaultTweaks(site: DiligenceSite, scheme: SchemeId = "a"): DiligenceTweaks {
  const sc = site.schemes.find((s) => s.id === scheme) ?? site.schemes[0];
  return {
    scheme: sc.id,
    units: sc.units,
    slopePct: site.slopeAvgPct,
    utilityFt: site.utilitiesFt,
  };
}

export function composeDiligence(
  raw: DiligenceSite,
  tweaks: DiligenceTweaks,
  live?: PaReport | null,
): DiligencePack {
  const site = applyLive(raw, live);
  const scheme = site.schemes.find((s) => s.id === tweaks.scheme) ?? site.schemes[0];
  const acres = site.acres;
  const slopePct = clamp(tweaks.slopePct, 0.5, 28);
  const steepShare = clamp(site.steepShare * (slopePct / Math.max(site.slopeAvgPct, 0.1)), 0, 0.6);
  const floodShare = site.floodShare;
  const wetlandShare = site.wetlandShare;
  const unbuildable = floodShare * 0.85 + wetlandShare * 0.9 + steepShare * 0.55;
  const buildableAc = Math.max(acres * (1 - unbuildable), acres * 0.12);
  const saldo = acres > 5 ? 0.22 : acres > 0.5 ? 0.12 : 0.08;
  const netYieldAc = buildableAc * (1 - saldo);
  const padAc = netYieldAc * (slopePct > 8 ? 0.82 : 0.92);

  const runFt = acres > 10 ? 280 : acres > 1 ? 140 : 55;
  const avgCutFt = (slopePct / 100) * runFt * 0.32;
  const cutCy = (padAc * 43560 * avgCutFt) / 27;
  const fillCy = cutCy * (slopePct > 7 ? 0.62 : 0.78);
  const swell = 1.12;
  const exportCy = Math.max(0, cutCy - fillCy * swell);
  const importCy = Math.max(0, fillCy * swell - cutCy);
  const rockCy = site.mined ? cutCy * 0.18 : slopePct > 12 ? cutCy * 0.06 : 0;
  const earthCost =
    cutCy * RATES.cutCy +
    fillCy * RATES.fillCy +
    exportCy * RATES.exportCy +
    importCy * RATES.importCy +
    rockCy * RATES.rockCy;

  const cnPre = CN_PRE[site.existingCover][site.soilGroup];
  const cnPost = CN_POST[scheme.product] ?? 88;
  const tcMin = clamp(8 + Math.sqrt(Math.max(acres, 0.05)) * 3.2 - slopePct * 0.4, 6, 45);
  const storms: StormRow[] = STORMS.map((st) => {
    const preIn = nrcsRunoffIn(st.pIn, cnPre);
    const postIn = nrcsRunoffIn(st.pIn, cnPost);
    return {
      name: st.name,
      pIn: st.pIn,
      preIn,
      postIn,
      preAcFt: (preIn / 12) * acres,
      postAcFt: (postIn / 12) * acres,
      peakPreCfs: peakCfs(preIn, acres, tcMin),
      peakPostCfs: peakCfs(postIn, acres, tcMin),
    };
  });
  const hun = storms[3];
  const detentionAcFt = Math.max(0, (hun.postAcFt - hun.preAcFt) * 0.92);
  const detentionCy = detentionAcFt * 1613.3;
  const detentionCost = detentionCy * RATES.detentionCy;
  const ms4 = site.existingCover === "urban" || acres > 1;

  const units = Math.max(1, Math.round(tweaks.units));
  const interiorLf =
    acres > 2 ? Math.sqrt(netYieldAc) * 520 : acres > 0.4 ? Math.sqrt(netYieldAc) * 280 : 0;
  const streetLf = interiorLf + (acres > 2 ? site.frontageFt * 0.15 : 0);
  const sewerLf = streetLf * 0.92 + Math.max(0, tweaks.utilityFt);
  const waterLf = streetLf * 0.88 + Math.max(0, tweaks.utilityFt * 0.7);
  const stormLf = streetLf * 0.8;
  const offsiteLf = Math.max(0, tweaks.utilityFt - 80);
  const streetCost = streetLf * RATES.streetLf;
  const wetCost =
    sewerLf * RATES.sewerLf + waterLf * RATES.waterLf + stormLf * RATES.stormLf + offsiteLf * RATES.offsiteLf;
  const civilTotal = streetCost + wetCost + detentionCost + earthCost;

  const sfPer = scheme.product === "TH" || scheme.product === "Infill TH" ? 1680 : scheme.product === "MF" ? 980 : 2200;
  const gdv =
    scheme.product === "MIX" && site.id === "spartan"
      ? 167_720_000 * 0.72
      : scheme.product === "MF" && site.id === "highland" && scheme.id === "a"
        ? 0
        : units * scheme.salePrice;
  const vertical = units * sfPer * RATES.verticalSf * (scheme.stories >= 3 ? 1.06 : 1);
  const sitework = acres > 0.4 ? civilTotal : civilTotal * 0.15 + 18_000;
  const land = acres * (acres > 20 ? 28_000 : acres > 5 ? 55_000 : acres > 0.5 ? 180_000 : 420_000);
  const gdvUse =
    gdv > 0
      ? gdv
      : site.id === "highland"
        ? 1_250_000
        : units * scheme.salePrice;
  const soft = gdvUse * RATES.softPct;
  const profit = gdvUse - vertical - sitework - soft - (site.id === "highland" || site.id === "elm" ? 0 : land);
  const basis = vertical + sitework + soft + (site.id === "highland" || site.id === "elm" ? (site.id === "elm" ? 562_500 : 1_250_000) : land);
  const margin = gdvUse > 0 ? (profit / gdvUse) * 100 : 0;
  const irrComputed = clamp(margin * 0.85 + (units > 100 ? 4 : 8), -18, 42);
  const irr = scheme.irrKnown ?? irrComputed;
  const npv = scheme.npvKnown ?? profit * 0.62;

  const countyAttachedMo = 9.4;
  const projectMo = acres > 5 ? Math.max(units / 48, 4.5) : Math.max(units / 10, 0.4);
  const selloutMo = projectMo > 0 ? units / projectMo : 0;
  const monthsSupply = 5.2;
  const asp = scheme.salePrice;
  const marketFlag =
    scheme.product === "TH" && projectMo > countyAttachedMo * 1.15
      ? `Project pace ${projectMo.toFixed(1)}/mo vs county attached ~${countyAttachedMo}/mo — absorption risk.`
      : scheme.id === "c" && site.id === "spartan"
        ? "Lifestyle-center retail has no local tape to support the basis."
        : null;

  const absorption = Array.from({ length: 8 }, (_, i) => ({
    month: `M${(i + 1) * 6}`,
    project: Math.round(Math.min(units, projectMo * (i + 1) * 6)),
    market: Math.round(countyAttachedMo * (i + 1) * 6),
  }));

  const riskRows: RiskRow[] = [
    {
      factor: "Flood / SFHA",
      score: floodShare > 0.2 ? 82 : floodShare > 0.05 ? 48 : 12,
      weight: 0.22,
      note: floodShare ? `${(floodShare * 100).toFixed(0)}% of site in or near SFHA.` : "Outside SFHA at the pin.",
    },
    {
      factor: "Wetlands",
      score: wetlandShare > 0.1 ? 70 : wetlandShare > 0.03 ? 36 : 8,
      weight: 0.12,
      note: wetlandShare ? `${(wetlandShare * 100).toFixed(0)}% wetland — buffer and NPDES.` : "No wetland flag.",
    },
    {
      factor: "Slope / earthworks",
      score: slopePct > 12 ? 74 : slopePct > 8 ? 46 : 18,
      weight: 0.14,
      note: `Avg slope ${slopePct.toFixed(1)}%. Cut ${Math.round(cutCy).toLocaleString()} cy.`,
    },
    {
      factor: "Mining / geo",
      score: site.mined ? 78 : 10,
      weight: 0.12,
      note: site.mined ? "Underground mining nearby — geotech + PA noncoal." : "No mine flag on file.",
    },
    {
      factor: "Soils / septic",
      score: site.soilGroup === "D" ? 64 : site.soilGroup === "C" && tweaks.utilityFt > 800 ? 52 : 22,
      weight: 0.1,
      note: `Hydrologic group ${site.soilGroup}. Public sewer ${Math.round(tweaks.utilityFt)} ft.`,
    },
    {
      factor: "Entitlement",
      score: scheme.id === "c" && (site.id === "central" || site.id === "spartan") ? 80 : site.id === "spartan" ? 38 : 24,
      weight: 0.16,
      note: site.id === "spartan" ? "YCPC + York Twp SALDO. RH core is the path." : scheme.note,
    },
    {
      factor: "Market / absorption",
      score: marketFlag ? 68 : 22,
      weight: 0.14,
      note: marketFlag ?? `${monthsSupply.toFixed(1)} months supply. Attached pace supports the box.`,
    },
  ];
  const riskScore = Math.round(riskRows.reduce((s, r) => s + r.score * r.weight, 0));
  const flags = [
    floodShare > 0.05 ? "Floodplain share requires a CLOMR/LOMR path or lot layout pullback." : null,
    wetlandShare > 0.03 ? "Wetland delineation before sketch plan." : null,
    site.mined ? "Geotech for mined ground before grading plan." : null,
    marketFlag,
    scheme.id === "c" && site.id === "central" ? "4-story overbuild exceeds 35′ height envelope." : null,
    scheme.id === "c" && site.id === "spartan" ? "Mixed-use lifestyle center fails HBU (IRR −5.97%)." : null,
    site.notes.find((n) => n.toLowerCase().includes("easement")) ?? null,
  ].filter((x): x is string => Boolean(x));

  let verdict: Verdict = "GO";
  if (irr < 12 || riskScore >= 58 || (scheme.irrKnown != null && scheme.irrKnown < 0)) verdict = "NO-GO";
  else if (irr < 20 || riskScore >= 40 || flags.length >= 2) verdict = "CONDITIONAL";

  return {
    site,
    scheme,
    tweaks: { ...tweaks, units },
    acres,
    buildableAc,
    netYieldAc,
    slope: {
      avgPct: slopePct,
      steepShare,
      classes: [
        { label: "0–5% pad", share: clamp(0.55 - slopePct * 0.02, 0.15, 0.7), note: "Building pads" },
        { label: "5–8% street", share: 0.22, note: "Public street max without design exception" },
        { label: "8–15% limited", share: clamp(steepShare + 0.08, 0.05, 0.35), note: "Cut/fill or walls" },
        { label: ">15% constrained", share: steepShare, note: "Open space / woodland" },
      ],
      padAc,
    },
    earthworks: { cutCy, fillCy, exportCy, importCy, cost: earthCost, rockCy },
    hydro: { cnPre, cnPost, tcMin, storms, detentionCy, detentionCost, ms4 },
    civil: { streetLf, sewerLf, waterLf, stormLf, offsiteLf, streetCost, wetCost, total: civilTotal },
    market: { asp, monthsSupply, countyAttachedMo, projectMo, selloutMo, absorption, flag: marketFlag },
    money: { gdv: gdvUse, vertical, sitework, soft, land, profit, margin, irr, npv },
    risk: { score: riskScore, verdict, rows: riskRows, flags },
  };
}

export function packBrief(pack: DiligencePack): string {
  const { site, scheme, money, risk, earthworks, hydro, civil, market } = pack;
  return [
    `Site: ${site.name}, ${site.address}, ${site.municipality}, ${site.county} County.`,
    `Acres ${pack.acres.toFixed(2)}. Zoning ${site.zoning}. Scheme ${scheme.name} (${scheme.product}, ${pack.tweaks.units} units).`,
    `Verdict ${risk.verdict}. Risk ${risk.score}/100. IRR ${money.irr.toFixed(2)}%. NPV ${Math.round(money.npv)}. GDV ${Math.round(money.gdv)}.`,
    `Earthworks cut ${Math.round(earthworks.cutCy)} cy, fill ${Math.round(earthworks.fillCy)} cy, cost ${Math.round(earthworks.cost)}.`,
    `NRCS CN pre ${hydro.cnPre} / post ${hydro.cnPost}. 100-yr detention ${Math.round(hydro.detentionCy)} cy.`,
    `Streets ${Math.round(civil.streetLf)} lf. Civil total ${Math.round(civil.total)}.`,
    `Market months supply ${market.monthsSupply}. Project pace ${market.projectMo.toFixed(1)}/mo vs county attached ${market.countyAttachedMo}/mo.`,
    `Flags: ${risk.flags.join(" | ") || "none"}.`,
    `Notes: ${site.notes.join(" ")}`,
  ].join("\n");
}

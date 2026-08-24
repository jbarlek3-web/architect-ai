import { findCounty, findMuni } from "@/app/knowledge";
import type { DiligencePack } from "@/app/diligence";
import type { PaReport } from "@/app/types";

export type GroundKind = "live" | "corpus" | "engine" | "office" | "standard" | "market";

export type GroundSource = {
  id: string;
  title: string;
  /** Public URL. Omit rather than invent one. */
  href?: string;
  /** In-app route when the origin is the desk itself. */
  path?: "/" | "/diligence" | "/feasibility" | "/residential" | "/multifamily" | "/map";
  kind: GroundKind;
  claim: string;
  tags: string[];
};

export type GroundedAnswer = {
  text: string;
  sources: GroundSource[];
};

export const GROUND_CATALOG: GroundSource[] = [
  {
    id: "pasda",
    title: "PASDA — Pennsylvania Spatial Data Access",
    href: "https://www.pasda.psu.edu/",
    kind: "live",
    claim: "Statewide GIS catalog: parcels, soils, wetlands, mines, schools, municipalities.",
    tags: ["pasda", "parcel", "pin", "gis", "pennsylvania", "underwrite", "live"],
  },
  {
    id: "pasda-parcels",
    title: "PASDA Pennsylvania Parcels",
    href: "https://apps.pasda.psu.edu/arcgis/rest/services/PA_Parcels/MapServer/1",
    kind: "live",
    claim: "PIN and parcel geometry used on identify and address underwrite.",
    tags: ["parcel", "pin", "acres", "lot", "assessed", "owner", "spartan", "assemblage"],
  },
  {
    id: "ycpc",
    title: "York County Planning Commission",
    href: "https://www.ycpc.org/",
    kind: "office",
    claim: "Zoning / SALDO desk for York County. Municipal CSV does not cover York.",
    tags: ["york", "ycpc", "zoning", "saldo", "pritchard", "township", "contact", "entitlement", "sketch"],
  },
  {
    id: "ycpc-zoning",
    title: "YCPC zoning districts (York County GIS layer 36)",
    href: "https://mapservices.pasda.psu.edu/server/rest/services/pasda/YorkCounty/MapServer/36",
    kind: "live",
    claim: "Setbacks MIN_FRONT / MIN_SIDE / MIN_LOT_SI / MAX_BLDG_H on map click.",
    tags: ["york", "zoning", "setback", "ycpc", "layer"],
  },
  {
    id: "ycpc-parcels",
    title: "YCPC open parcels (ArcGIS)",
    href: "https://arcweb1.ycpc.org/server/rest/services/OPEN_DATA/Parcels/FeatureServer/0",
    kind: "live",
    claim: "York County parcel identify used on the PA Map.",
    tags: ["york", "ycpc", "parcel", "pin", "map"],
  },
  {
    id: "fema-nfhl",
    title: "FEMA National Flood Hazard Layer",
    href: "https://www.fema.gov/flood-maps/national-flood-hazard-layer",
    kind: "live",
    claim: "SFHA, flood zone, BFE on live underwrite and hydrology risk.",
    tags: ["flood", "sfha", "fema", "nfhl", "bfe", "zone", "clomr", "risk"],
  },
  {
    id: "nri",
    title: "FEMA National Risk Index",
    href: "https://hazards.fema.gov/nri/",
    kind: "live",
    claim: "Census-tract risk score, expected annual loss, SoVI, resilience.",
    tags: ["nri", "risk", "sovi", "wildfire", "landslide", "riverine"],
  },
  {
    id: "ssurgo",
    title: "USDA Web Soil Survey (SSURGO)",
    href: "https://websoilsurvey.nrcs.usda.gov/",
    kind: "live",
    claim: "Map unit and hydrologic soil group for CN, septic, and earthwork.",
    tags: ["soil", "ssurgo", "hsg", "septic", "infiltration", "musym"],
  },
  {
    id: "nwi",
    title: "USFWS National Wetlands Inventory",
    href: "https://www.fws.gov/program/national-wetlands-inventory",
    kind: "live",
    claim: "NWI wetland presence, type, and acreage at the pin.",
    tags: ["wetland", "nwi", "delineation", "npdes", "buffer"],
  },
  {
    id: "tr55",
    title: "NRCS TR-55 Urban Hydrology for Small Watersheds",
    href: "https://www.nrcs.usda.gov/conservation-basics/water/nrcs-hh-tools-models",
    kind: "standard",
    claim: "Runoff Q = (P−0.2S)² / (P+0.8S), S = 1000/CN − 10. Curve numbers by cover × HSG.",
    tags: ["nrcs", "tr-55", "tr55", "runoff", "cn", "curve", "hydrology", "detention", "storm"],
  },
  {
    id: "atlas14",
    title: "NOAA Atlas 14 precipitation frequency (PA)",
    href: "https://hdsc.nws.noaa.gov/pfds/pfds_map_cont.html?bkmrk=pa",
    kind: "standard",
    claim: "York County 24-hr depths used on the desk: 2.85 / 4.55 / 5.6 / 7.2 in.",
    tags: ["atlas", "noaa", "rainfall", "precipitation", "york", "storm", "2-yr", "100-yr"],
  },
  {
    id: "census-geocoder",
    title: "U.S. Census Bureau geocoder",
    href: "https://geocoding.geo.census.gov/geocoder/",
    kind: "live",
    claim: "Address match that seeds PASDA point queries.",
    tags: ["address", "geocode", "census", "locator"],
  },
  {
    id: "pa-income",
    title: "data.pa.gov ACS income & poverty",
    href: "https://data.pa.gov/resource/6npu-erdk.json",
    kind: "live",
    claim: "County median household income, per capita, poverty rate.",
    tags: ["income", "acs", "poverty", "market", "county"],
  },
  {
    id: "pa-pop",
    title: "data.pa.gov Census population estimates",
    href: "https://data.pa.gov/resource/hv5f-e4e3.json",
    kind: "live",
    claim: "County population vintage used on the live underwrite.",
    tags: ["population", "census", "county", "market"],
  },
  {
    id: "dep-mines",
    title: "PASDA DEP digitized mined areas",
    href: "https://mapservices.pasda.psu.edu/server/rest/services/pasda/DEP2/MapServer/1",
    kind: "live",
    claim: "Underground mined ground flag and nearby wells / tanks.",
    tags: ["mine", "mining", "dep", "geotech", "noncoal", "well", "tank"],
  },
  {
    id: "mpc",
    title: "Pennsylvania Municipalities Planning Code (Act 247)",
    href: "https://www.legis.state.pa.us/cfdocs/legis/LI/uconsCheck.cfm?txtType=HTM&yr=1968&sessInd=0&smthLwInd=0&act=247",
    kind: "standard",
    claim: "SALDO / zoning enabling statute for sketch plan and subdivision.",
    tags: ["saldo", "mpc", "act 247", "subdivision", "ordinance", "entitlement"],
  },
  {
    id: "opensite-engine",
    title: "Architect AI civil engine (OpenSite analog)",
    path: "/diligence",
    kind: "engine",
    claim: "Slope classes, cut/fill, street & utility takeoff, massing. Not a Bentley license.",
    tags: ["opensite", "openroads", "earthwork", "cut", "fill", "street", "utility", "civil", "diligence"],
  },
  {
    id: "civil-2026",
    title: "2026 south-central PA civil benchmarks (desk)",
    path: "/diligence",
    kind: "engine",
    claim: "Cut $14/cy, fill $18, export $28, rock $48, street $440/lf, sewer $185, water $95, storm $140.",
    tags: ["cost", "civil", "price", "2026", "street", "sewer", "takeoff"],
  },
  {
    id: "spartan-hbu",
    title: "Spartan assemblage HBU memo (internal corpus)",
    path: "/diligence",
    kind: "corpus",
    claim: "116.87 ac, 8 PINs, 550 townhomes IRR 36.46% / NPV $12.64M. Mixed-use IRR −5.97% not feasible.",
    tags: ["spartan", "springwood", "betty", "hbu", "irr", "npv", "townhome", "550", "assemblage", "116"],
  },
  {
    id: "springwood-hbu",
    title: "2605 Springwood Road memo (internal corpus)",
    path: "/diligence",
    kind: "corpus",
    claim: "Separate 7.36 ac memo — not part of the 116.87 ac Spartan assemblage.",
    tags: ["springwood", "7.36", "2605"],
  },
  {
    id: "buybox-drb",
    title: "DRB Homes buy box (internal corpus)",
    kind: "corpus",
    claim: "≥10 ac, flood <20%, utilities 1,000 ft, GM ≥20%, unlevered IRR ≥20%.",
    tags: ["drb", "buy box", "buybox", "irr", "margin"],
  },
  {
    id: "buybox-hov",
    title: "K. Hovnanian buy box (internal corpus)",
    kind: "corpus",
    claim: "Land-light option control, eight product boxes, entitlement ≤18 months.",
    tags: ["hovnanian", "townhome", "option", "product"],
  },
  {
    id: "buybox-dom",
    title: "Domance glamping buy box (internal corpus)",
    kind: "corpus",
    claim: "50–100 ac, <60 min MSA, slope <5%, canopy >60%, flood <10%.",
    tags: ["domance", "glamp", "glamping", "canopy"],
  },
  {
    id: "market-analog",
    title: "South-central PA absorption analog (desk)",
    path: "/diligence",
    kind: "market",
    claim: "County attached ~9.4/mo, months supply 5.2. Not a licensed Zonda or MetroStudy pull.",
    tags: ["zonda", "metrostudy", "absorption", "sellout", "market", "attached"],
  },
  {
    id: "elm-comps",
    title: "1428 Elm Street comps (internal tape)",
    path: "/residential",
    kind: "corpus",
    claim: "ARV $845k. 1432 Elm sold $850k (14 days). MAO ~$562k at 70% ARV minus rehab.",
    tags: ["elm", "sfr", "arv", "mao", "comp", "flip"],
  },
  {
    id: "highland-tape",
    title: "2844 Highland Ave rent tape (internal)",
    path: "/multifamily",
    kind: "corpus",
    claim: "Fourplex $1.25M. Mark-to-market 2BR $2,850 / 1BR $2,100, 5% vacancy, mid-7 cap.",
    tags: ["highland", "fourplex", "cap", "noi", "rent", "multifamily"],
  },
  {
    id: "central-hbu",
    title: "1205 N. Central Ave HBU (desk)",
    path: "/feasibility",
    kind: "corpus",
    claim: "4,400 sf R-3 infill, west sewer easement, 3-unit townhome series, 3,200 sf, green light.",
    tags: ["central", "infill", "easement", "r-3", "townhome"],
  },
  {
    id: "ogc",
    title: "Open Geospatial Consortium",
    href: "https://www.ogc.org/",
    kind: "standard",
    claim: "WMS / WFS / OGC API Features — how PASDA and FEMA layers are consumed.",
    tags: ["ogc", "wms", "wfs"],
  },
  {
    id: "nhd",
    title: "USGS National Hydrography Dataset",
    href: "https://www.usgs.gov/national-hydrography/national-hydrography-dataset",
    kind: "live",
    claim: "Streams and hydrography on the PA Map.",
    tags: ["hydro", "stream", "nhd", "drainage"],
  },
  {
    id: "hud-qct",
    title: "HUD 2026 Qualified Census Tracts",
    href: "https://hudgis-hud.opendata.arcgis.com/datasets/HUD::qualified-census-tracts-2026/about",
    kind: "live",
    claim: "LIHTC QCT — 30% eligible-basis boost for new construction / rehab in the tract.",
    tags: ["qct", "lihtc", "tax credit", "basis", "affordable", "hud", "qualified census"],
  },
  {
    id: "hud-dda",
    title: "HUD 2026 Difficult Development Areas",
    href: "https://hudgis-hud.opendata.arcgis.com/datasets/HUD::difficult-development-areas-2026/about",
    kind: "live",
    claim: "Small/metro DDA — same 30% LIHTC basis boost, zip-based for 2026 small DDAs.",
    tags: ["dda", "lihtc", "difficult development", "hud", "basis"],
  },
  {
    id: "hud-oz",
    title: "HUD Opportunity Zones",
    href: "https://hudgis-hud.opendata.arcgis.com/",
    kind: "live",
    claim: "Qualified Opportunity Zone tract from HUD GIS.",
    tags: ["opportunity zone", "oz", "qoz", "tax", "hud"],
  },
  {
    id: "hud-lihtc",
    title: "HUD LIHTC property inventory",
    href: "https://hudgis-hud.opendata.arcgis.com/",
    kind: "live",
    claim: "Placed-in-service LIHTC projects near the pin (units, allocation year).",
    tags: ["lihtc", "tax credit", "affordable", "multifamily", "hud"],
  },
  {
    id: "hud-fha",
    title: "HUD FHA insurance in force by tract",
    href: "https://hudgis-hud.opendata.arcgis.com/",
    kind: "live",
    claim: "Count and unpaid principal of FHA-insured single-family loans in the census tract.",
    tags: ["fha", "iif", "mortgage", "origination", "hud", "insured"],
  },
  {
    id: "hud-lai",
    title: "HUD Location Affordability Index v3",
    href: "https://hudgis-hud.opendata.arcgis.com/",
    kind: "live",
    claim: "Typical household housing + transportation cost as % of income; renter share; commute.",
    tags: ["lai", "affordability", "h+t", "rent", "commute", "hud"],
  },
  {
    id: "fhfa-hpi",
    title: "FHFA House Price Index (metro all-transactions)",
    href: "https://www.fhfa.gov/data/hpi",
    kind: "live",
    claim: "Repeat-sales index for York-Hanover and other PA metros. Not Case-Shiller.",
    tags: ["fhfa", "hpi", "house price", "appreciation", "york-hanover", "metro"],
  },
  {
    id: "fhfa-pudb",
    title: "FHFA Public Use Database",
    href: "https://www.fhfa.gov/data/pudb",
    kind: "market",
    claim: "Annual Fannie/Freddie public tape at census tract — LTV, DTI, occupancy, purpose. No live API; ~100 MB download.",
    tags: ["pudb", "gse", "fannie", "freddie", "ltv", "dti", "fhfa", "enterprise"],
  },
  {
    id: "hud-hcv",
    title: "HUD Housing Choice Vouchers by tract",
    href: "https://hudgis-hud.opendata.arcgis.com/",
    kind: "live",
    claim: "Public-housing-authority HCV count and share of occupied units in the tract.",
    tags: ["hcv", "voucher", "section 8", "housing choice", "hud"],
  },
  {
    id: "hud-mf",
    title: "HUD insured multifamily properties",
    href: "https://hudgis-hud.opendata.arcgis.com/",
    kind: "live",
    claim: "FHA-insured or Section 8 multifamily properties near the pin.",
    tags: ["hud multifamily", "section 8", "insured", "fha mf"],
  },
  {
    id: "fred",
    title: "FRED — Federal Reserve Bank of St. Louis",
    href: "https://fred.stlouisfed.org/",
    kind: "live",
    claim: "Canonical 30-year mortgage (MORTGAGE30US), 15-year, 5/1 ARM, housing starts, Census permits, manufactured-home shipments (SHTSAUS), lumber PPI, PA/York unemployment, PA/York HPI, York-Hanover days on market.",
    tags: ["fred", "mortgage", "rate", "housing starts", "permit", "treasury", "unemployment", "macro", "manufactured", "mh", "lumber", "york-hanover", "days on market"],
  },
  {
    id: "freddie-pmms",
    title: "Freddie Mac Primary Mortgage Market Survey",
    href: "https://www.freddiemac.com/pmms",
    kind: "live",
    claim: "Weekly 30-year / 15-year survey. FRED MORTGAGE30US republishes this series.",
    tags: ["pmms", "freddie", "mortgage", "30-year", "rate"],
  },
  {
    id: "sofr",
    title: "NY Fed SOFR",
    href: "https://www.newyorkfed.org/markets/reference-rates/sofr",
    kind: "live",
    claim: "Secured Overnight Financing Rate — construction / floating-rate complement, not a 30-year mortgage.",
    tags: ["sofr", "fed", "floating", "construction loan"],
  },
  {
    id: "fema-msc",
    title: "FEMA Map Service Center",
    href: "https://msc.fema.gov/portal/home",
    kind: "live",
    claim: "Official FIRM / FIRMette search. Deep-linked from the pin. NFHL REST is the GIS behind the portal. OpenFEMA adds NFIP take-up, Community Status Book, and Stafford Act declarations.",
    tags: ["msc", "firm", "firmette", "flood map", "fema", "panel", "nfip", "crs", "loma", "lomr", "disaster"],
  },
  {
    id: "usgs-epqs",
    title: "USGS Elevation Point Query Service (3DEP)",
    href: "https://epqs.nationalmap.gov/v1/json",
    kind: "live",
    claim: "Bare-earth elevation in feet at the coordinate from The National Map.",
    tags: ["usgs", "3dep", "elevation", "epqs", "dem", "lidar"],
  },
  {
    id: "usgs-nlcd",
    title: "USGS National Land Cover Database (NLCD 2021)",
    href: "https://www.mrlc.gov/viewer/",
    kind: "live",
    claim: "30 m Landsat land-cover class at the pin. Same product catalogued on EarthExplorer; queried live via MRLC WMS.",
    tags: ["nlcd", "land cover", "landsat", "canopy", "wetland", "usgs", "mrlc"],
  },
  {
    id: "usgs-wbd",
    title: "USGS Watershed Boundary Dataset (HUC12)",
    href: "https://www.usgs.gov/national-hydrography/watershed-boundary-dataset",
    kind: "live",
    claim: "12-digit hydrologic unit (subwatershed) containing the pin — receiving waters for NPDES / MS4.",
    tags: ["huc", "watershed", "wbd", "npdes", "ms4", "usgs"],
  },
  {
    id: "usgs-nhd",
    title: "USGS National Hydrography Dataset",
    href: "https://www.usgs.gov/national-hydrography/national-hydrography-dataset",
    kind: "live",
    claim: "NHD flowline within 400 m of the pin (named stream or perennial/intermittent code).",
    tags: ["nhd", "stream", "hydrography", "usgs", "flowline"],
  },
  {
    id: "usgs-earthexplorer",
    title: "USGS EarthExplorer",
    href: "https://earthexplorer.usgs.gov/",
    kind: "office",
    claim: "Bulk Landsat / NAIP / lidar scene catalog. Account required to download. Not a live classify API.",
    tags: ["earthexplorer", "landsat", "naip", "scene", "usgs"],
  },
  {
    id: "deal-scale",
    title: "Awesome Real Estate Investing (Deal-Scale)",
    href: "https://github.com/Deal-Scale/awesome-real-estate-investing",
    kind: "market",
    claim: "Curated investor directory. Open feeds we actually wire: FRED/Census BPS, FEMA OpenFEMA, USGS NLCD/NHD. ATTOM / RentCast / HouseCanary / Gridics are licensed APIs — not wired here.",
    tags: ["attom", "rentcast", "housecanary", "gridics", "deal-scale", "listing api"],
  },
  {
    id: "polyhaven",
    title: "Poly Haven",
    href: "https://polyhaven.com/",
    kind: "standard",
    claim: "CC0 PBR textures, modular apartment/factory facade meshes, site props, and HDRI used in the 3D district and massing — not a photogrammetry survey of the pin.",
    tags: ["polyhaven", "3d", "mesh", "texture", "hdri", "gltf", "pbr", "massing"],
  },
];

const CATALOG_INDEX = new Map(GROUND_CATALOG.map((s) => [s.id, s]));

export function sourceById(id: string): GroundSource | undefined {
  return CATALOG_INDEX.get(id);
}

export function sourcesByIds(ids: string[]): GroundSource[] {
  const out: GroundSource[] = [];
  const seen = new Set<string>();
  for (const id of ids) {
    const s = CATALOG_INDEX.get(id);
    if (s && !seen.has(s.id)) {
      seen.add(s.id);
      out.push(s);
    }
  }
  return out;
}

function tokens(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9.%]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

function officeSource(county: string | null | undefined, muni?: string | null): GroundSource | null {
  const office = findCounty(county);
  if (!office) return null;
  const muniRec = findMuni(county, muni);
  const href = muniRec?.zoningUrl || office.url;
  return {
    id: `office-${office.county.toLowerCase().replace(/\s+/g, "-")}`,
    title: `${office.county} County · ${office.dept}`,
    href,
    kind: "office",
    claim: [office.officer, office.phone, office.email].filter(Boolean).join(" · ") || "Planning / zoning contact on file.",
    tags: [office.county.toLowerCase(), "zoning", "contact"],
  };
}

function liveHits(report: PaReport | null | undefined): GroundSource[] {
  if (!report) return [];
  return report.sources
    .filter((s) => s.status === "ok" && s.url)
    .slice(0, 8)
    .map((s) => ({
      id: `live-${s.id}`,
      title: s.label,
      href: s.url,
      kind: "live" as const,
      claim: s.note ?? "Live layer hit at this point.",
      tags: [s.id],
    }));
}

export type RetrieveOpts = {
  county?: string | null;
  municipality?: string | null;
  live?: PaReport | null;
  siteId?: string | null;
  intent?: "diligence" | "concierge" | "underwrite" | "feasibility" | "hydro" | "market" | "risk" | "civil";
  limit?: number;
};

export function retrieveSources(query: string, opts: RetrieveOpts = {}): GroundSource[] {
  const q = tokens(`${query} ${opts.intent ?? ""} ${opts.siteId ?? ""} ${opts.county ?? ""} ${opts.municipality ?? ""}`).join(" ");
  const scored: Array<{ src: GroundSource; score: number }> = [];
  for (const src of GROUND_CATALOG) {
    let score = 0;
    for (const tag of src.tags) {
      if (q.includes(tag)) score += tag.length > 5 ? 3 : 2;
    }
    if (opts.intent === "hydro" && ["tr55", "atlas14", "ssurgo", "fema-nfhl", "fema-msc", "nwi", "usgs-nhd", "usgs-wbd"].includes(src.id)) score += 4;
    if (opts.intent === "civil" && ["opensite-engine", "civil-2026", "mpc"].includes(src.id)) score += 4;
    if (opts.intent === "market" && ["market-analog", "pa-income", "pa-pop", "fhfa-hpi", "fhfa-pudb", "hud-lai", "fred", "freddie-pmms", "sofr", "deal-scale"].includes(src.id)) score += 4;
    if (opts.intent === "risk" && ["fema-nfhl", "fema-msc", "nwi", "dep-mines", "nri", "ssurgo", "hud-qct", "hud-lai", "usgs-nlcd"].includes(src.id)) score += 4;
    if (opts.intent === "diligence" && ["opensite-engine", "tr55", "atlas14", "pasda", "ycpc", "hud-qct", "fhfa-hpi", "fred", "usgs-epqs", "usgs-nlcd", "fema-msc"].includes(src.id)) score += 3;
    if (opts.intent === "underwrite" && ["pasda", "pasda-parcels", "fema-nfhl", "fema-msc", "ssurgo", "census-geocoder", "hud-qct", "hud-dda", "hud-oz", "hud-lihtc", "hud-lai", "fhfa-hpi", "usgs-epqs"].includes(src.id)) score += 3;
    if (opts.siteId === "spartan" && src.id === "spartan-hbu") score += 8;
    if (opts.siteId === "springwood" && src.id === "springwood-hbu") score += 8;
    if (opts.siteId === "elm" && src.id === "elm-comps") score += 8;
    if (opts.siteId === "highland" && src.id === "highland-tape") score += 8;
    if (opts.siteId === "central" && src.id === "central-hbu") score += 8;
    if (score > 0) scored.push({ src, score });
  }
  scored.sort((a, b) => b.score - a.score);
  const picked: GroundSource[] = [];
  const seen = new Set<string>();
  const push = (s: GroundSource | null | undefined) => {
    if (!s || seen.has(s.id)) return;
    seen.add(s.id);
    picked.push(s);
  };
  for (const row of scored) push(row.src);
  push(officeSource(opts.county, opts.municipality));
  for (const s of liveHits(opts.live)) push(s);
  const limit = opts.limit ?? 10;
  return picked.slice(0, limit);
}

export function groundForPack(pack: DiligencePack, live?: PaReport | null): GroundSource[] {
  const ids = [
    "pasda",
    "pasda-parcels",
    "opensite-engine",
    "tr55",
    "atlas14",
    "ssurgo",
    "fema-nfhl",
    "civil-2026",
    "market-analog",
    "mpc",
    "hud-qct",
    "fhfa-hpi",
    "fred",
    "fema-msc",
    "usgs-epqs",
    "usgs-nlcd",
    "usgs-wbd",
  ];
  if (pack.site.county.toLowerCase() === "york") ids.splice(2, 0, "ycpc", "ycpc-parcels", "ycpc-zoning");
  if (pack.site.id === "spartan") ids.push("spartan-hbu");
  if (pack.site.id === "springwood") ids.push("springwood-hbu");
  if (pack.site.id === "central") ids.push("central-hbu");
  if (pack.site.id === "elm") ids.push("elm-comps");
  if (pack.site.id === "highland") ids.push("highland-tape");
  if (pack.site.wetlandShare > 0 || pack.risk.flags.some((f) => /wetland/i.test(f))) ids.push("nwi");
  if (pack.site.mined) ids.push("dep-mines");
  if (live?.housing?.qct2026 || live?.housing?.dda2026) ids.push("hud-qct", "hud-dda", "hud-lihtc");
  if (live?.housing?.opportunityZone) ids.push("hud-oz");
  if (live?.housing?.laiHtPct != null) ids.push("hud-lai");
  const base = sourcesByIds(ids);
  const office = officeSource(pack.site.county, pack.site.municipality);
  const liveSrc = liveHits(live);
  const out: GroundSource[] = [];
  const seen = new Set<string>();
  for (const s of [...base, office, ...liveSrc]) {
    if (!s || seen.has(s.id)) continue;
    seen.add(s.id);
    out.push(s);
  }
  return out.slice(0, 18);
}

export function cite(sources: GroundSource[], id: string): string {
  const i = sources.findIndex((s) => s.id === id);
  return i >= 0 ? `[${i + 1}]` : "";
}

export function withSources(ids: string[], write: (c: (id: string) => string) => string): GroundedAnswer {
  const sources = sourcesByIds(ids);
  return { text: write((id) => cite(sources, id)), sources };
}

export function groundingPrompt(sources: GroundSource[]): string {
  if (!sources.length) return "";
  const lines = sources.map((s, i) => {
    const loc = s.href ?? (s.path ? `in-app ${s.path}` : "internal corpus — no public URL");
    return `[${i + 1}] ${s.title} — ${loc} — ${s.claim}`;
  });
  return [
    "Grounding sources. Cite every zoning, hydrology, HBU, civil, or market claim with [n] matching this list. Do not invent URLs, contacts, or sources. Licensed Bentley / Zonda / MetroStudy / ENVI are analogs — never cite them as live pulls.",
    ...lines,
    "End the answer with a single line: CITED: 1,2,5 (the numbers you used).",
  ].join("\n");
}

export function parseGrounded(text: string, retrieved: GroundSource[]): GroundedAnswer {
  const raw = text.trim();
  const citedLine = raw.match(/\nCITED:\s*([0-9, ]+)\s*$/i);
  const body = citedLine ? raw.slice(0, citedLine.index).trim() : raw;
  const fromLine = citedLine
    ? citedLine[1]
        .split(/[,\s]+/)
        .map(Number)
        .filter((n) => n > 0)
    : [];
  const fromBody = [...body.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]));
  const nums = [...new Set([...fromLine, ...fromBody])].sort((a, b) => a - b);
  if (!nums.length) return { text: body, sources: retrieved };
  const picked: GroundSource[] = [];
  const remap = new Map<number, number>();
  for (const n of nums) {
    const src = retrieved[n - 1];
    if (!src || remap.has(n)) continue;
    remap.set(n, picked.length + 1);
    picked.push(src);
  }
  const renumbered = body.replace(/\[(\d+)\]/g, (_, d) => {
    const next = remap.get(Number(d));
    return next ? `[${next}]` : "";
  });
  return { text: renumbered, sources: picked.length ? picked : retrieved };
}


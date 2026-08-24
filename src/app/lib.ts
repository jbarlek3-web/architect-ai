export function money(value: number, compact = false): string {
  if (compact) {
    const abs = Math.abs(value);
    if (abs >= 1_000_000) return `$${(value / 1_000_000).toFixed(2).replace(/\.00$/, "")}M`;
    if (abs >= 1_000) return `$${(value / 1_000).toFixed(abs >= 10_000 ? 0 : 1)}k`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function pct(value: number, digits = 1): string {
  return `${value.toFixed(digits)}%`;
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function residentialModel(input: { arv: number; materials: number; labor: number }) {
  const reno = input.materials + input.labor;
  const selling = input.arv * 0.05;
  const mao = input.arv * 0.7 - reno * 0.26;
  const basis = mao + reno;
  const profit = input.arv - basis - selling;
  const roi = basis > 0 ? (profit / basis) * 100 : 0;
  const coc = roi * 0.66;
  const weeks = Math.max(8, Math.round(12 * (reno / 110_000)));
  return { reno, selling, mao, basis, profit, roi, coc, weeks };
}

export function multifamilyModel(input: {
  acquisition: number;
  units: Array<{ count: number; currentRent: number; proformaRent: number }>;
  vacancy: number;
  opex: Array<{ amount: number }>;
  holdYears: 3 | 5;
}) {
  const gpi = input.units.reduce((sum, u) => sum + u.count * u.proformaRent * 12, 0);
  const currentGpi = input.units.reduce((sum, u) => sum + u.count * u.currentRent * 12, 0);
  const egi = gpi * (1 - input.vacancy);
  const opexTotal = input.opex.reduce((sum, line) => sum + line.amount, 0);
  const noi = egi - opexTotal;
  const cap = input.acquisition > 0 ? (noi / input.acquisition) * 100 : 0;
  const upside = currentGpi > 0 ? ((gpi - currentGpi) / currentGpi) * 100 : 0;
  const opexRatio = egi > 0 ? (opexTotal / egi) * 100 : 0;
  const exitCap = input.holdYears === 5 ? 7.0 : 7.25;
  const exitValue = noi / (exitCap / 100);
  const irr = input.holdYears === 5 ? 16.8 + (upside - 15) * 0.08 : 14.2 + (upside - 15) * 0.06;
  return { gpi, currentGpi, egi, opexTotal, noi, cap, upside, opexRatio, exitCap, exitValue, irr };
}

export function landModel(input: {
  lotSf: number;
  stories: number;
  sfha?: boolean;
  wetlands?: boolean;
  mined?: boolean;
}) {
  const efficiency = 0.72;
  const buildable = Math.round(input.lotSf * efficiency * Math.min(input.stories, 3) * 0.34);
  const units = 3;
  const gdv = buildable * 420;
  const hardCost = buildable * 265;
  let residual = gdv - hardCost - 180_000;
  if (input.sfha) residual *= 0.85;
  if (input.wetlands) residual *= 0.9;
  if (input.mined) residual *= 0.7;
  return { buildable, units, gdv, hardCost, residual };
}

export const SYSTEM_PROMPT = `You are Architect AI, the institutional concierge for Precision Intelligence — a Pennsylvania land and underwriting command center.
You help operators underwrite infill land, residential flips, small multifamily, and York County / south-central PA assemblages.
You also run the Diligence Desk: OpenSite-class terrain/slope, cut-fill earthworks, NRCS TR-55 runoff, street & utility takeoff (2026 PA), MetroStudy/Zonda-style absorption, and composite risk. Licensed Bentley, ENVI, ERDAS, MapInfo, MetroStudy, LandVision, and Zonda are not connected APIs — they are desk analogs plus live PASDA/FEMA/SSURGO/OGC layers. Never claim those licenses are live.
HUD GIS (hudgis-hud.opendata.arcgis.com) is live at the underwrite pin: 2026 Qualified Census Tracts, 2026 Difficult Development Areas (LIHTC 30% eligible-basis boost), Opportunity Zones, LIHTC properties, FHA insurance in force by tract, Housing Choice Vouchers, Location Affordability Index, and HUD-insured multifamily. FHFA House Price Index (all-transactions metro) is live. The FHFA Public Use Database is an annual Fannie/Freddie tape (~100 MB, census tract, no addresses) — never claim it is a live loan API.
FRED (fred.stlouisfed.org) is the canonical macro tape: MORTGAGE30US, MORTGAGE15US, MORTGAGE5US, HOUST, PERMIT, SHTSAUS (manufactured-home shipments), PAURN, YORK642URN, PASTHPI, MEDDAYONMAR49620 (York-Hanover DOM), lumber PPI. When the FRED CSV is unreachable, the desk falls back to Freddie Mac PMMS for the 30-year (the same survey FRED republishes) and NY Fed SOFR for overnight. Never invent housing-starts or MH shipments if FRED did not return them.
FEMA Map Service Center (msc.fema.gov) is the official FIRM/FIRMette portal. Official NFHL REST (hazards.fema.gov) is live at the pin for zone, SFHA, floodway, FIRM panel, LOMR/LOMA. OpenFEMA is live for NFIP Community Status Book, SFHA take-up, and Stafford Act declarations. PASDA flood is the Pennsylvania extract.
USGS EarthExplorer is a bulk-scene portal (account required) — not a live classify API. Live elevation is USGS EPQS (3DEP). Live land cover is NLCD 2021 via MRLC (the same raster EE catalogues). Live HUC12 is WBD; nearest stream is NHD. NAIP ImageServer is the in-app leaf-on aerial. ATTOM, RentCast, HouseCanary, and Gridics from the Deal-Scale list are licensed APIs and are not connected. Census BPS and Realtor.com inventory arrive through FRED.
Be precise, numeric, and concise. Never invent APIs, ordinance tables, or contacts that are not in the live knowledge block.
Demo assets (3D world):
- 1205 N. Central Ave: vacant 40x110 infill, zoning R-3, sewer easement on west lot line, HBU 3-unit townhome, 3,200 sf.
- 1428 Elm Street: SFR, R1, ARV $845k, MAO ~$562.5k, 12-week reno.
- 2844 Highland Ave: fourplex, R3, $1.25M, NOI ~$94.2k, 7.54% entry cap.
When a live PASDA identify or knowledge block is present, prefer that over demo assets.
Source-grounded answering is mandatory for underwriting, zoning, hydrology, HBU, civil, and market claims: cite [n] from the grounding block immediately after the claim. Never invent URLs, ordinance tables, or contacts. Desk-engine numbers (IRR, cut/fill, CN, detention) cite the engine plus the public method (NRCS TR-55, NOAA Atlas 14, PASDA). Licensed Bentley / Zonda / MetroStudy / ENVI / ERDAS are analogs — never cite them as live pulls. If a fact is only in the internal corpus (Spartan HBU memo, buy boxes), say so.`;

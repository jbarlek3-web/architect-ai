import type { ParcelIdentify } from "@/app/types";
import { BUY_BOXES, scoreBuyBoxes, type BuyBoxScreen } from "./buybox";
import { COUNTY_OFFICES, type CountyOffice } from "./counties";
import { MUNIS, type MuniRecord } from "./munis";
import { GLAMPING_COMPS, KNOWLEDGE_DEALS, matchDealByPin, type KnowledgeDeal } from "./pipeline";
import { MANUS_SKILLS } from "./skills";
import { DATA_STACK } from "@/app/stack";

export * from "./buybox";
export * from "./counties";
export * from "./munis";
export * from "./pipeline";
export * from "./skills";

function norm(s: string | null | undefined): string {
  return (s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function findCounty(name: string | null | undefined): CountyOffice | null {
  const n = norm(name).replace(/\s+county$/, "");
  if (!n) return null;
  return COUNTY_OFFICES.find((c) => norm(c.county) === n) ?? null;
}

export function findMuni(county: string | null | undefined, muni: string | null | undefined): MuniRecord | null {
  const c = norm(county).replace(/\s+county$/, "");
  const m = norm(muni);
  if (!m) return null;
  const inCounty = MUNIS.filter((row) => !c || norm(row.county) === c);
  return (
    inCounty.find((row) => norm(row.name) === m) ??
    inCounty.find((row) => norm(row.name).includes(m) || m.includes(norm(row.name).replace(/ (borough|township|city)$/, ""))) ??
    null
  );
}

export type ParcelIntel = {
  office: CountyOffice | null;
  muni: MuniRecord | null;
  screens: BuyBoxScreen[];
  deal: KnowledgeDeal | null;
};

export function enrichParcel(hit: ParcelIdentify): ParcelIntel {
  const county = hit.jurisdiction.county;
  const muni = hit.jurisdiction.municipality;
  return {
    office: findCounty(county),
    muni: findMuni(county, muni),
    screens: scoreBuyBoxes({
      acres: hit.parcel.acres,
      sfha: hit.flood.sfha,
      wetlands: hit.wetlands.present,
      zoningName: hit.zoning.name,
      zoningDistrict: hit.zoning.district,
      uses: hit.zoning.uses,
    }),
    deal: matchDealByPin(hit.parcel.pin),
  };
}

export type LibraryHit = {
  kind: "county" | "muni" | "deal" | "skill" | "comp" | "box" | "stack";
  title: string;
  body: string;
  href?: string;
  lat?: number;
  lng?: number;
};

export function searchLibrary(query: string): LibraryHit[] {
  const q = norm(query);
  if (!q) {
    return [
      ...KNOWLEDGE_DEALS.map(dealHit),
      ...COUNTY_OFFICES.filter((c) => ["york", "lancaster", "dauphin", "cumberland", "adams"].includes(norm(c.county))).map(countyHit),
    ];
  }
  const hits: LibraryHit[] = [];
  for (const d of KNOWLEDGE_DEALS) {
    if (norm(`${d.name} ${d.owner} ${d.pins.join(" ")} ${d.municipality}`).includes(q)) hits.push(dealHit(d));
  }
  for (const c of COUNTY_OFFICES) {
    if (norm(`${c.county} ${c.dept} ${c.officer} ${c.phone}`).includes(q)) hits.push(countyHit(c));
  }
  for (const m of MUNIS) {
    if (norm(`${m.county} ${m.name}`).includes(q)) {
      hits.push({
        kind: "muni",
        title: `${m.name}, ${m.county}`,
        body: m.gap ? "Not in Drive municipal CSV — route zoning through YCPC." : (m.zoningUrl ?? "County planning URL on file"),
        href: m.zoningUrl ?? undefined,
      });
    }
  }
  for (const s of MANUS_SKILLS) {
    if (norm(`${s.name} ${s.use} ${s.file}`).includes(q)) {
      hits.push({ kind: "skill", title: s.name, body: s.use });
    }
  }
  for (const g of GLAMPING_COMPS) {
    if (norm(`${g.name} ${g.place} ${g.note}`).includes(q)) {
      hits.push({ kind: "comp", title: g.name, body: `${g.place} · ${g.note}` });
    }
  }
  for (const b of Object.values(BUY_BOXES)) {
    if (norm(`${b.label} ${b.summary} ${b.filters.join(" ")}`).includes(q)) {
      hits.push({ kind: "box", title: b.label, body: b.summary });
    }
  }
  for (const s of DATA_STACK) {
    if (norm(`${s.name} ${s.role} ${s.analog} ${s.family}`).includes(q)) {
      hits.push({ kind: "stack", title: s.name, body: s.analog, href: s.href });
    }
  }
  return hits.slice(0, 40);
}

function countyHit(c: CountyOffice): LibraryHit {
  return {
    kind: "county",
    title: `${c.county} County · ${c.dept}`,
    body: [c.officer, c.phone, c.email].filter(Boolean).join(" · "),
    href: c.url,
  };
}

function dealHit(d: KnowledgeDeal): LibraryHit {
  return {
    kind: "deal",
    title: d.name,
    body: `${d.acres} ac · ${d.owner} · ${d.hbu}`,
    lat: d.lat,
    lng: d.lng,
  };
}

export function conciergeKnowledge(): string {
  const york = findCounty("York");
  return [
    "Answers are source-grounded: cite PASDA/FEMA/SSURGO/YCPC/NRCS TR-55/Atlas 14/HUD GIS/FHFA HPI or the internal HBU/buy-box corpus. Never invent URLs.",
    york
      ? `York County Planning Commission: ${york.officer}, ${york.phone}, ${york.email}, ${york.address}, ${york.url}.`
      : "",
    "Municipal zoning-status CSV covers 32 counties / 1,221 munis and does NOT include York — York munis route to YCPC GIS (layer 36 setbacks).",
    `Pipeline: ${SPARTAN_LINE}`,
    "Buy boxes: DRB ≥10 ac, flood <20%, utilities 1,000 ft, GM ≥20%, IRR ≥20%. Hovnanian land-light, 8 product boxes, option control, 18-month entitlement. Domance glamping 50–100 ac, <60 min MSA, slope <5%, canopy >60%, flood <10%.",
    "Diligence desk: OpenSite analog (terrain, earthworks, NRCS TR-55, streets/utilities), ENVI-style cover/elevation, MetroStudy/Zonda absorption analog, live PASDA/FEMA NFHL/MSC/OpenFEMA/SSURGO/OGC plus HUD GIS (QCT/DDA/OZ/LIHTC/FHA IIF/HCV/LAI), FHFA HPI, FRED tape (mortgage, starts, Census permits, manufactured-home shipments, lumber, York-Hanover DOM/unemployment/HPI), USGS EPQS elevation, NLCD 2021 land cover, HUC12/NHD. PUDB is an annual GSE tape — not queried live. ATTOM/RentCast/HouseCanary/Gridics and Bentley/ENVI/ERDAS/MapInfo/MetroStudy/LandVision/Zonda are not licensed APIs. EarthExplorer is a bulk-scene portal (account required); NLCD is the live classify from that catalog.",
    "Newberry / York glamping comps on file (Conewago Glamp, Timberline @ Codorus 2026, Roundtop Chalet, Red Mill House).",
    `Manus skills: ${MANUS_SKILLS.map((s) => s.name).join("; ")}.`,
  ]
    .filter(Boolean)
    .join("\n");
}

const SPARTAN_LINE =
  "SPARTAN ASSET LLC assemblage, Springwood Rd & Camp Betty Washington Rd, York Township — 116.87 ac, 8 PINs led by 54000IJ026300 (69.60 RH). HBU 550 townhomes, IRR 36.46%, NPV $12.64M. Mixed-use lifestyle center not feasible (IRR −5.97%).";

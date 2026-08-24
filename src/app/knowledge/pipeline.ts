export type KnowledgeDeal = {
  id: string;
  name: string;
  kind: "land";
  stage: "Sourcing" | "Underwriting" | "LOI" | "Diligence" | "Closed";
  value: number;
  yield: number;
  occupancy: number;
  health: number;
  lat: number;
  lng: number;
  owner: string;
  municipality: string;
  county: string;
  acres: number;
  zoning: string;
  pins: string[];
  hbu: string;
  irr: number | null;
  note: string;
};

/** Notion HBU memo — Springwood Rd & Camp Betty Washington Rd, York Township. */
export const SPARTAN: KnowledgeDeal = {
  id: "spartan",
  name: "Springwood / Camp Betty Washington",
  kind: "land",
  stage: "Underwriting",
  value: 167_720_000,
  yield: 36.46,
  occupancy: 0,
  health: 84,
  lat: 39.9328,
  lng: -76.682,
  owner: "SPARTAN ASSET LLC",
  municipality: "York Township",
  county: "York",
  acres: 116.87,
  zoning: "RH / MRC",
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
  hbu: "550 high-end townhomes",
  irr: 36.46,
  note: "Scenario 1 townhomes IRR 36.46% / NPV $12.64M is HBU. Mixed-use lifestyle center IRR −5.97% is not feasible. 8-parcel assemblage, 69.60 ac RH core (PIN 54000IJ026300).",
};

export const SPRINGWOOD_LOT: KnowledgeDeal = {
  id: "springwood-lot",
  name: "2605 Springwood Road",
  kind: "land",
  stage: "Sourcing",
  value: 0,
  yield: 0,
  occupancy: 0,
  health: 62,
  lat: 39.9284,
  lng: -76.6768,
  owner: "—",
  municipality: "York Township",
  county: "York",
  acres: 7.36,
  zoning: "—",
  pins: [],
  hbu: "See Notion HBU memo (7.36 ac)",
  irr: null,
  note: "Separate 7.36 ac memo on Springwood Road — not part of the 116.87 ac Spartan assemblage.",
};

export const KNOWLEDGE_DEALS: KnowledgeDeal[] = [SPARTAN, SPRINGWOOD_LOT];

export function matchDealByPin(pin: string | null): KnowledgeDeal | null {
  if (!pin) return null;
  const n = pin.replace(/\s+/g, "").toUpperCase();
  return KNOWLEDGE_DEALS.find((d) => d.pins.some((p) => p.replace(/\s+/g, "").toUpperCase() === n)) ?? null;
}

export const GLAMPING_COMPS = [
  { name: "Conewago Glamp and Paddle", place: "Dover, PA", note: "Hipcamp · 8 ac on Conewago Creek · host Craig" },
  { name: "Historic Civil War Cabin + Camper", place: "Dillsburg, PA", note: "Hipcamp · renovated log cabin" },
  { name: "The Roundtop Chalet", place: "Wrightsville, PA", note: "Airbnb · 4.98★ / 220 reviews" },
  { name: "Country Cottage by the Redwoods", place: "Dillsburg, PA", note: "Airbnb · 4.96★ / 339 reviews" },
  { name: "Garden Cottage Charm for 2", place: "Goldsboro, PA", note: "Airbnb · 1.5 ac, 10 min to Harrisburg" },
  { name: "The Red Mill House", place: "Goldsboro / Yocumtown", note: "Airbnb · I-83 Exit 33, Newberry adjacent" },
  { name: "Home Away from Home", place: "Lewisberry, PA", note: "Airbnb · 0.5 mi from I-83" },
  {
    name: "Timberline Glamping at Codorus",
    place: "Codorus State Park, York County",
    note: "DCNR partnership · 8 safari tents · spring 2026 · $130–200/night",
  },
] as const;

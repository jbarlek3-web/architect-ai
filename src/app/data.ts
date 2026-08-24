import type { AssetId, AssetKind, CameraPose, Comp, NotificationItem, OpexLine, PipelineDeal, UnitMix } from "./types";

export type Asset = {
  id: AssetId;
  kind: AssetKind;
  name: string;
  address: string;
  district: string;
  zoning: string;
  tags: string[];
  lat: number;
  lng: number;
  world: [number, number, number];
  camera: CameraPose;
};

export const ASSETS: Record<AssetId, Asset> = {
  central: {
    id: "central",
    kind: "land",
    name: "1205 N. Central Ave",
    address: "1205 N. Central Ave",
    district: "Infill Lot District",
    zoning: "R-3",
    tags: ["Vacant", "Infill"],
    lat: 40.7128,
    lng: -74.006,
    world: [2, 0, 6],
    camera: { position: [22, 16, 28], target: [2, 0, 6] },
  },
  elm: {
    id: "elm",
    kind: "residential",
    name: "1428 Elm Street",
    address: "1428 Elm Street",
    district: "Northwest District, Block 4A",
    zoning: "R1",
    tags: ["SFR"],
    lat: 40.7141,
    lng: -74.0092,
    world: [36, 0, -22],
    camera: { position: [50, 14, -6], target: [36, 2, -22] },
  },
  highland: {
    id: "highland",
    kind: "multifamily",
    name: "2844 Highland Ave",
    address: "2844 Highland Ave",
    district: "Small Multifamily District, Sector 4",
    zoning: "R3",
    tags: ["Fourplex"],
    lat: 40.7112,
    lng: -74.0034,
    world: [-30, 0, 26],
    camera: { position: [-8, 18, 46], target: [-30, 3, 26] },
  },
};

export const LAND = {
  lotW: 40,
  lotD: 110,
  lotSf: 4400,
  zoningName: "Multifamily Medium Density",
  setbacks: { f: 20, r: 15, s: 5 },
  maxHeight: 35,
  stories: 3,
  constraint:
    "Sewer line easement detected on West boundary. Requires 10′ clearance for new foundations.",
  hbu: "3-Unit Townhome Series",
  buildable: 3200,
  verdict: "Green Light" as const,
};

export const RESIDENTIAL = {
  arv: 845000,
  materials: 45000,
  labor: 65000,
  comps: [
    { address: "1432 Elm St", distance: "0.1mi", beds: "3BD/2BA", price: 850000, status: "Sold", daysAgo: 14 },
    { address: "1410 Oak Ave", distance: "0.3mi", beds: "4BD/2BA", price: 825000, status: "Pending" },
  ] satisfies Comp[],
};

export const MULTIFAMILY = {
  acquisition: 1_250_000,
  vacancy: 0.05,
  units: [
    { label: "2BR/1BA", count: 2, currentRent: 2400, proformaRent: 2850 },
    { label: "1BR/1BA", count: 2, currentRent: 1850, proformaRent: 2100 },
  ] satisfies UnitMix[],
  opex: [
    { label: "Property Taxes", amount: 16500 },
    { label: "Insurance", amount: 4200 },
    { label: "Maintenance (5%)", amount: 4800 },
    { label: "Management (6%)", amount: 5940 },
    { label: "Utilities", amount: 2800 },
  ] satisfies OpexLine[],
};

export const PIPELINE: PipelineDeal[] = [
  { id: "central", name: "1205 N. Central Ave", kind: "land", stage: "Underwriting", value: 890000, yield: 0, occupancy: 0, health: 82 },
  { id: "elm", name: "1428 Elm Street", kind: "residential", stage: "LOI", value: 845000, yield: 18.4, occupancy: 0, health: 88 },
  { id: "highland", name: "2844 Highland Ave", kind: "multifamily", stage: "Diligence", value: 1250000, yield: 7.54, occupancy: 100, health: 91 },
  { id: "spartan", name: "Springwood / Camp Betty Washington", kind: "land", stage: "Underwriting", value: 167720000, yield: 36.46, occupancy: 0, health: 84 },
  { id: "cedar", name: "88 Cedar Court", kind: "residential", stage: "Sourcing", value: 610000, yield: 16.1, occupancy: 0, health: 64 },
  { id: "mason", name: "410 Mason Row", kind: "multifamily", stage: "Closed", value: 2180000, yield: 6.9, occupancy: 94, health: 96 },
];

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-feeds",
    title: "FRED · FEMA MSC · USGS 3DEP",
    body: "Desk now pins FRED/PMMS mortgage tape, official NFHL FIRM panels + MSC search, and USGS EPQS elevation. EarthExplorer stays a bulk-scene portal.",
    time: "now",
    unread: true,
    href: "diligence",
  },
  {
    id: "n0",
    title: "HUD GIS · FHFA on underwrite",
    body: "Address lookup now pins 2026 QCT/DDA, Opportunity Zones, LIHTC, FHA IIF, LAI, and FHFA HPI. PUDB stays an annual GSE tape — not a live API.",
    time: "now",
    unread: true,
    href: "diligence",
  },
  {
    id: "n1",
    title: "Spartan HBU pinned",
    body: "York Twp 116.87 ac assemblage — townhome HBU IRR 36.46%. Mixed-use fails.",
    time: "now",
    unread: true,
    href: "map",
  },
  {
    id: "n2",
    title: "Comp closed on Elm",
    body: "1432 Elm St sold at $850k — 14 days ago. ARV support holds.",
    time: "12m",
    unread: true,
    href: "residential",
  },
  {
    id: "n3",
    title: "Highland rent survey",
    body: "2BR asking rents in Sector 4 moved +2.1% this week.",
    time: "1h",
    unread: true,
    href: "multifamily",
  },
  {
    id: "n4",
    title: "Easement flag",
    body: "West sewer easement still constrains foundation at Central Ave.",
    time: "3h",
    unread: false,
    href: "feasibility",
  },
];

export const INTENTS = [
  { id: "property", label: "I have a property", icon: "landmark", view: "residential" as const },
  { id: "buy", label: "I'm looking at buying", icon: "shopping-bag", view: "explorer" as const },
  { id: "pa-map", label: "3D map of Pennsylvania", icon: "map", view: "map" as const },
  { id: "library", label: "Zoning & buy-box library", icon: "library", view: "operations" as const },
  { id: "land", label: "I have land", icon: "mountain", view: "feasibility" as const },
  { id: "develop", label: "I'm developing land", icon: "hard-hat", view: "feasibility" as const },
  { id: "dd", label: "I need due diligence", icon: "clipboard-check", view: "diligence" as const },
  { id: "uw", label: "I need help underwriting", icon: "calculator", view: "multifamily" as const },
  { id: "audit", label: "Audit my operation", icon: "activity", view: "operations" as const },
  { id: "ai", label: "I want to implement AI", icon: "cpu", view: "concierge" as const },
  { id: "help", label: "Help me figure it out", icon: "compass", view: "concierge" as const },
];

export const EXPLORER_CAMERA: CameraPose = {
  position: [58, 38, 58],
  target: [0, 2, 0],
};

export const OPERATIONS_CAMERA: CameraPose = {
  position: [8, 72, 88],
  target: [0, 0, 0],
};

export const ASSET_LIST = Object.values(ASSETS);

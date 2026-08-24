export type AssetKind = "land" | "residential" | "multifamily";
export type ViewId =
  | "home"
  | "explorer"
  | "feasibility"
  | "residential"
  | "multifamily"
  | "operations"
  | "concierge"
  | "map"
  | "diligence";

export type AssetId = "central" | "elm" | "highland";

export type CameraPose = {
  position: [number, number, number];
  target: [number, number, number];
};

export type Comp = {
  address: string;
  distance: string;
  beds: string;
  price: number;
  status: "Sold" | "Pending";
  daysAgo?: number;
};

export type UnitMix = {
  label: string;
  count: number;
  currentRent: number;
  proformaRent: number;
};

export type OpexLine = {
  label: string;
  amount: number;
};

export type PipelineDeal = {
  id: string;
  name: string;
  kind: AssetKind;
  stage: "Sourcing" | "Underwriting" | "LOI" | "Diligence" | "Closed";
  value: number;
  yield: number;
  occupancy: number;
  health: number;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Array<{
    id: string;
    title: string;
    href?: string;
    path?: "/" | "/diligence" | "/feasibility" | "/residential" | "/multifamily" | "/map";
    claim: string;
    kind: "live" | "corpus" | "engine" | "office" | "standard" | "market";
  }>;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  href: ViewId;
};

export type DataSourceHit = {
  id: string;
  label: string;
  url: string;
  status: "ok" | "empty" | "error";
  note?: string;
};

export type HousingIntel = {
  tract: string | null;
  qct2026: boolean;
  qctName: string | null;
  dda2026: boolean;
  ddaName: string | null;
  ddaType: string | null;
  opportunityZone: boolean;
  ozRural: boolean | null;
  fhaIifCount: number | null;
  fhaOrigSum: number | null;
  fhaUpbSum: number | null;
  hcvCount: number | null;
  hcvPct: number | null;
  laiMedianIncome: number | null;
  laiAmi: number | null;
  laiHousingPct: number | null;
  laiTransportPct: number | null;
  laiHtPct: number | null;
  laiRenterPct: number | null;
  laiCommute: number | null;
  lihtcNearby: Array<{
    name: string;
    address: string;
    city: string | null;
    units: number | null;
    liUnits: number | null;
    yearPis: string | null;
  }>;
  hudMfNearby: Array<{
    name: string;
    address: string;
    units: number | null;
    assisted: number | null;
    sec8: boolean;
    insured: boolean;
  }>;
  fhfa: {
    metro: string | null;
    period: string | null;
    index: number | null;
    yoy: number | null;
    qoq: number | null;
    fiveYear: number | null;
  };
};

export type MacroTape = {
  mortgage30: number | null;
  mortgage30Date: string | null;
  mortgage30Source: "fred" | "pmms" | null;
  mortgage15: number | null;
  mortgage15Date: string | null;
  mortgage5: number | null;
  mortgage5Date: string | null;
  sofr: number | null;
  sofrDate: string | null;
  prime: number | null;
  primeDate: string | null;
  tenYear: number | null;
  tenYearDate: string | null;
  housingStarts: number | null;
  housingStartsDate: string | null;
  sfStarts: number | null;
  sfStartsDate: string | null;
  permits: number | null;
  permitsDate: string | null;
  monthsSupply: number | null;
  monthsSupplyDate: string | null;
  mhShipments: number | null;
  mhShipmentsDate: string | null;
  paUnemployment: number | null;
  paUnemploymentDate: string | null;
  yorkUnemployment: number | null;
  yorkUnemploymentDate: string | null;
  lumberPpi: number | null;
  lumberPpiDate: string | null;
  materialsPpi: number | null;
  materialsPpiDate: string | null;
  paHpi: number | null;
  paHpiDate: string | null;
  yorkHpi: number | null;
  yorkHpiDate: string | null;
  paPermits: number | null;
  paPermitsDate: string | null;
  yorkDom: number | null;
  yorkDomDate: string | null;
  yorkPop: number | null;
  yorkPopDate: string | null;
  history: Array<{ date: string; value: number }>;
  mhHistory: Array<{ date: string; value: number }>;
  sources: DataSourceHit[];
};

export type FemaDisaster = {
  fy: number | null;
  date: string | null;
  title: string;
  type: string | null;
  number: number | null;
};

export type FemaMsc = {
  zone: string | null;
  subtype: string | null;
  sfha: boolean;
  floodway: boolean;
  staticBfe: number | null;
  firmPanel: string | null;
  firmEffective: string | null;
  dfirmId: string | null;
  mscSearchHref: string;
  nfhlHref: string;
  lomaCase: string | null;
  lomrCase: string | null;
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
};

export type UsgsSite = {
  elevFt: number | null;
  elevM: number | null;
  resolutionM: number | null;
  lidar1m: boolean;
  productTitle: string | null;
  epqsHref: string;
  earthExplorerHref: string;
  tnmHref: string;
  naipHref: string;
  nlcdCode: number | null;
  nlcdClass: string | null;
  huc12: string | null;
  hucName: string | null;
  hucAcres: number | null;
  streamName: string | null;
  streamFcode: string | null;
  streamKm: number | null;
};


export type PaReport = {
  query: string;
  matchedAddress: string;
  lat: number;
  lng: number;
  parcel: {
    pin: string | null;
    source: string | null;
    date: string | null;
    lotSf: number | null;
    lotAcres: number | null;
    owner: string | null;
    situs: string | null;
  };
  jurisdiction: {
    county: string | null;
    municipality: string | null;
    class: string | null;
    schoolDistrict: string | null;
    urban: boolean;
  };
  flood: {
    zone: string | null;
    subtype: string | null;
    sfha: boolean;
    bfe: number | null;
    floodway?: boolean;
    firmPanel?: string | null;
    firmEffective?: string | null;
    mscHref?: string;
  };
  soils: { musym: string | null; mukey: string | null; areasymbol: string | null };
  wetlands: { present: boolean; type: string | null; code: string | null; acres: number | null };
  mining: { underground: boolean; wellsNearby: number; tanksNearby: number; oilGasNearby: number };
  environment: { ejArea: boolean; ms4: boolean; historic: boolean };
  risk: {
    tract: string | null;
    score: number | null;
    rating: string | null;
    eal: number | null;
    sovi: string | null;
    resilience: string | null;
    riverineFlood: string | null;
    landslide: string | null;
    wildfire: string | null;
    buildingValue: number | null;
    population: number | null;
  };
  market: {
    medianHouseholdIncome: number | null;
    perCapitaIncome: number | null;
    povertyRate: number | null;
    countyPopulation: number | null;
    year: string | null;
  };
  housing?: HousingIntel;
  femaMsc?: FemaMsc;
  usgs?: UsgsSite;
  macro?: MacroTape;
  sources: DataSourceHit[];
  flags: string[];
};

export type MapBBox = { west: number; south: number; east: number; north: number };

export type MapPoly = {
  id: string;
  rings: Array<Array<[number, number]>>;
  height?: number;
  color?: string;
  label?: string;
};

export type MapLine = {
  id: string;
  path: Array<[number, number]>;
};

export type MapViewport = {
  parcels: MapPoly[];
  zoning: MapPoly[];
  soils: MapPoly[];
  flood: MapPoly[];
  wetlands: MapPoly[];
  lakes: MapPoly[];
  municipalities: MapPoly[];
  counties: MapPoly[];
  roads: MapLine[];
  rails: MapLine[];
  streams: MapLine[];
};

export type TerrainGrid = {
  west: number;
  south: number;
  east: number;
  north: number;
  cols: number;
  rows: number;
  heights: number[];
};

export type ParcelIdentify = {
  lng: number;
  lat: number;
  source: string;
  parcel: {
    pin: string | null;
    address: string | null;
    owner: string | null;
    acres: number | null;
    lotSf: number | null;
    classCode: string | null;
    landUse: string | null;
    yearBuilt: number | null;
    stories: number | null;
    style: string | null;
    livingArea: number | null;
    assessed: number | null;
    salePrice: number | null;
    saleDate: string | null;
    school: string | null;
    cleanGreen: string | null;
    deed: string | null;
  };
  zoning: {
    district: string | null;
    name: string | null;
    type: string | null;
    minFrontFt: number | null;
    minSideFt: number | null;
    minLotSf: number | null;
    maxHeightFt: number | null;
    maxCoveragePct: number | null;
    uses: string[];
  };
  jurisdiction: {
    county: string | null;
    municipality: string | null;
    class: string | null;
    schoolDistrict: string | null;
  };
  flood: { zone: string | null; sfha: boolean; subtype: string | null };
  soils: { musym: string | null; mukey: string | null };
  wetlands: { present: boolean; type: string | null };
  elevFt?: number | null;
  mscHref?: string;
  nlcdClass?: string | null;
  huc12?: string | null;
  hucName?: string | null;
  flags: string[];
};

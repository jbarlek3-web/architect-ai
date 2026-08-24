export type BuyBoxId = "drb" | "hovnanian" | "domance";
export type ScreenResult = "pass" | "flag" | "fail" | "unknown";

export type BuyBoxScreen = {
  id: BuyBoxId;
  label: string;
  result: ScreenResult;
  note: string;
};

export type BuyBoxInput = {
  acres: number | null;
  sfha: boolean;
  wetlands: boolean;
  zoningName: string | null;
  zoningDistrict: string | null;
  uses: string[];
};

/** Notion "Buy Box Workflows & Research" — Domance / K. Hovnanian / DRB Homes. */
export const BUY_BOXES = {
  drb: {
    id: "drb" as const,
    label: "DRB Homes",
    summary: "Finished lots or ground-up residential. GIS screen then 60–90 day DD.",
    filters: [
      "≥10 acres raw or ≥20 finished lots",
      "Residential-compatible or rezone <18 months",
      "<20% of site in AE/VE after mitigation",
      "Water/sewer within 1,000 ft or viable on-site",
      "Public road frontage or feasible ROW",
      "Absorption ≥1.0 homes/month",
      "Gross margin ≥20% · unlevered IRR ≥20%",
    ],
  },
  hovnanian: {
    id: "hovnanian" as const,
    label: "K. Hovnanian",
    summary: "Land-light option control. Eight product boxes. Speculative rezone without municipal support fails.",
    filters: [
      "Option-controlled land (JV ok for luxury / 55+)",
      "Must match one of 8 product boxes",
      "Entitlement path ≤18 months",
      "Gross margin reference 19.6% (FY23) + IRR hurdle",
      "No fatal environmental / hostile municipal posture",
    ],
    products: [
      "Attached starter ($135k+, 50% presold, FHA/VA)",
      "Detached starter ($200–400k)",
      "Move-up / family ($400–700k)",
      "Luxury (owned/JV, up to $1.77M)",
      "Townhome / condo (opt/JV, 50% presold)",
      "Active adult 55+",
      "Quick move-in",
      "Custom lot",
    ],
  },
  domance: {
    id: "domance" as const,
    label: "Domance glamping",
    summary: "High-end glamping near a Tier-1 MSA. Seclusion + canopy + CUP path.",
    filters: [
      "50–100 acres",
      "<60 min to Tier-1 MSA",
      "<10% buildable loss to floodplain",
      "Avg slope <5% and canopy >60%",
      "By-right residential/hospitality or CUP feasible",
    ],
  },
};

function hay(input: BuyBoxInput): string {
  return [input.zoningName, input.zoningDistrict, ...input.uses].filter(Boolean).join(" ").toLowerCase();
}

function residential(input: BuyBoxInput): boolean {
  const h = hay(input);
  return /resid|r-\d|r\d|rh\b|mrc|town|single|multi|sfr|attached/.test(h);
}

export function scoreBuyBoxes(input: BuyBoxInput): BuyBoxScreen[] {
  const acres = input.acres;
  const h = hay(input);
  const townish = /town|attached|rh\b|r-?3|mrc/.test(h);

  const drb: BuyBoxScreen = (() => {
    if (acres == null) return { id: "drb", label: "DRB", result: "unknown", note: "Need acreage" };
    if (acres < 10) return { id: "drb", label: "DRB", result: "fail", note: `${acres.toFixed(2)} ac < 10 ac floor` };
    if (input.sfha) return { id: "drb", label: "DRB", result: "flag", note: "SFHA — confirm <20% AE/VE after mitigation" };
    if (!residential(input) && h) return { id: "drb", label: "DRB", result: "flag", note: "Zoning not clearly residential" };
    return { id: "drb", label: "DRB", result: "pass", note: `${acres.toFixed(1)} ac clears acreage screen` };
  })();

  const hov: BuyBoxScreen = (() => {
    if (input.sfha) return { id: "hovnanian", label: "Hovnanian", result: "flag", note: "Environmental screen — SFHA on site" };
    if (townish) return { id: "hovnanian", label: "Hovnanian", result: "pass", note: "RH / townhome-condo box candidate" };
    if (residential(input)) return { id: "hovnanian", label: "Hovnanian", result: "flag", note: "Residential — map to one of 8 boxes" };
    if (!h) return { id: "hovnanian", label: "Hovnanian", result: "unknown", note: "No zoning yet" };
    return { id: "hovnanian", label: "Hovnanian", result: "fail", note: "Does not match a recognized product box" };
  })();

  const dom: BuyBoxScreen = (() => {
    if (acres == null) return { id: "domance", label: "Domance", result: "unknown", note: "Need acreage" };
    if (acres < 50 || acres > 100) return { id: "domance", label: "Domance", result: "fail", note: `${acres.toFixed(1)} ac outside 50–100 ac box` };
    if (input.sfha) return { id: "domance", label: "Domance", result: "fail", note: "Floodplain screen (<10% loss)" };
    return { id: "domance", label: "Domance", result: "flag", note: "Acreage fits — slope/canopy still unknown" };
  })();

  return [drb, hov, dom];
}

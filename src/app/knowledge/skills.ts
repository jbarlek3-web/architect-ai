export type ManusSkill = {
  id: string;
  name: string;
  file: string;
  use: string;
};

/** GitHub jbarlek3-web/Land-Developmennt-and-Wholesale-Underwriting-skills-for-AI (E:\\000 New Manus Skills twin). */
export const MANUS_SKILLS: ManusSkill[] = [
  { id: "feasibility", name: "LandForge feasibility", file: "landforge-feasibility.skill", use: "SALDO, soils, timber, financial scripts for PA land feasibility." },
  { id: "underwriter", name: "Land underwriter", file: "land-underwriter.skill", use: "MAO formulas, comps, report template, development cost benchmarks." },
  { id: "lead-uw", name: "Land lead underwriter", file: "land-lead-underwriter.skill", use: "Screen off-market land leads before full feasibility." },
  { id: "gis-leads", name: "GIS off-market leads", file: "gis-off-market-leads.skill", use: "Parcel GIS filters for absentee, probate, tax-delinquent." },
  { id: "contact", name: "Contact acquisition", file: "contact-acquisition.skill", use: "Owner skip-trace and outreach sequencing." },
  { id: "distressed", name: "Distressed asset pipeline", file: "distressed-asset-pipeline.skill", use: "Tax, probate, and distress funnel." },
  { id: "cost", name: "Land development cost estimator", file: "land-development-cost-estimator.skill", use: "Sitework, utilities, stormwater, soft costs." },
  { id: "lookup", name: "Property lookup", file: "property-lookup.skill", use: "Assessor / PIN / situs resolution." },
  { id: "comps", name: "Property comp finder", file: "property-comp-finder.skill", use: "Sold and pending comps for ARV." },
  { id: "wholesale", name: "Shadow investor wholesaling", file: "shadow-investor-wholesaling.skill", use: "Assignment, ethics, PA land wholesale workflow." },
  { id: "terrain", name: "Terrain IQ", file: "terrain-iq.skill", use: "Slope, canopy, and buildable-area screening." },
  { id: "soil", name: "Rory soil analysis", file: "rory-soil-analysis-skill.zip", use: "SSURGO / PASDA soils for septic and site work." },
  { id: "timber", name: "Rory timber valuation", file: "rory-timber-valuation-skill.zip", use: "Cruise + stumpage DCF." },
];

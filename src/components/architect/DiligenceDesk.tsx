import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  composeDiligence,
  defaultTweaks,
  DILIGENCE_SITES,
  isCatalogSite,
  packBrief,
  siteById,
  siteFromManual,
  siteFromParcel,
  siteFromReport,
  type DiligencePack,
  type SchemeId,
  type Verdict,
} from "@/app/diligence";
import { cite, groundForPack, groundingPrompt, parseGrounded, sourcesByIds, type GroundedAnswer, type GroundSource } from "@/app/grounding";
import { DATA_STACK, STACK_STATUS_LABEL } from "@/app/stack";
import { money, pct } from "@/app/lib";
import type { HousingIntel, MacroTape, PaReport } from "@/app/types";
import { askArchitect } from "@/lib/ai.functions";
import { useAppState } from "@/app/state";
import { GroundedCopy, SourceList } from "./Citations";
import { AbsorptionChart, EarthChart, MacroChart, RiskBars, StormChart } from "./DiligenceCharts";
import { MassingStage } from "./MassingStage";
import { Chip, GhostButton, Icon, Panel, PrimaryButton } from "./ui";

type TabId = "overview" | "terrain" | "water" | "streets" | "market" | "risk" | "sources" | "report";

const TABS: Array<{ id: TabId; label: string; icon: string }> = [
  { id: "overview", label: "Overview", icon: "compass" },
  { id: "terrain", label: "Terrain", icon: "mountain" },
  { id: "water", label: "Hydrology", icon: "droplets" },
  { id: "streets", label: "Streets", icon: "route" },
  { id: "market", label: "Market", icon: "analytics" },
  { id: "risk", label: "Risk", icon: "shield" },
  { id: "sources", label: "Stack", icon: "layers" },
  { id: "report", label: "IC report", icon: "file" },
];

function verdictTone(v: Verdict): "green" | "blue" | "alert" {
  if (v === "GO") return "green";
  if (v === "CONDITIONAL") return "blue";
  return "alert";
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm py-1.5 border-b border-hairline last:border-0">
      <span className="text-on-surface-variant">{label}</span>
      <span className="font-mono text-right tabular-nums">{value}</span>
    </div>
  );
}

export function DiligenceDesk() {
  const nav = useNavigate();
  const { liveReport, units: unitSys, customSites, addCustomSite, removeCustomSite, diligenceId, setDiligenceId, mapHit, macro } =
    useAppState();
  const [siteId, setSiteId] = useState<string>(diligenceId ?? "spartan");
  const [scheme, setScheme] = useState<SchemeId>("a");
  const [units, setUnits] = useState(550);
  const [slopePct, setSlopePct] = useState(6.2);
  const [utilityFt, setUtilityFt] = useState(420);
  const [tab, setTab] = useState<TabId>("overview");
  const [memo, setMemo] = useState<GroundedAnswer | null>(null);
  const [memoBusy, setMemoBusy] = useState(false);
  const [memoError, setMemoError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftAddress, setDraftAddress] = useState("");
  const [draftAcres, setDraftAcres] = useState("10");
  const [draftZoning, setDraftZoning] = useState("RH");
  const [draftMuni, setDraftMuni] = useState("York Township");

  const allSites = useMemo(() => [...DILIGENCE_SITES, ...customSites], [customSites]);
  const site = siteById(siteId, customSites);
  const liveForSite =
    liveReport &&
    (site.id === "central" ||
      (liveReport.parcel.pin != null && site.pins.includes(liveReport.parcel.pin)) ||
      (Math.abs(liveReport.lat - site.lat) < 0.0008 && Math.abs(liveReport.lng - site.lng) < 0.0008))
      ? liveReport
      : null;
  const pack = useMemo(
    () => composeDiligence(site, { scheme, units, slopePct, utilityFt }, liveForSite),
    [site, scheme, units, slopePct, utilityFt, liveForSite],
  );

  const cy = (n: number) =>
    unitSys === "metric" ? `${Math.round(n * 0.7646).toLocaleString()} m³` : `${Math.round(n).toLocaleString()} cy`;
  const lf = (n: number) =>
    unitSys === "metric" ? `${Math.round(n * 0.3048).toLocaleString()} m` : `${Math.round(n).toLocaleString()} lf`;
  const ac = (n: number) =>
    unitSys === "metric" ? `${(n * 0.4047).toFixed(2)} ha` : `${n.toFixed(2)} ac`;

  function pickSite(id: string) {
    const next = siteById(id, customSites);
    const t = defaultTweaks(next, "a");
    setSiteId(id);
    setDiligenceId(id);
    setScheme("a");
    setUnits(t.units);
    setSlopePct(t.slopePct);
    setUtilityFt(t.utilityFt);
    setMemo(null);
    setTab("overview");
  }

  useEffect(() => {
    if (diligenceId && diligenceId !== siteId && allSites.some((s) => s.id === diligenceId)) {
      pickSite(diligenceId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diligenceId, customSites]);

  function pickScheme(id: SchemeId) {
    const sc = site.schemes.find((s) => s.id === id);
    setScheme(id);
    if (sc) setUnits(sc.units);
    setMemo(null);
  }

  async function draftMemo() {
    setMemoBusy(true);
    setMemoError(null);
    const sources = groundForPack(pack, liveForSite);
    try {
      const json = await askArchitect({
        data: {
          context: `You are writing an investment-committee diligence memo for Precision Intelligence. Be numeric. Do not invent contacts, APIs, or ordinance tables.\nDesk brief:\n${packBrief(pack)}\n\n${groundingPrompt(sources)}`,
          messages: [
            {
              role: "user",
              content:
                "Write a 4-paragraph IC memo: (1) site and program, (2) civil / hydrology / earthworks, (3) market, HUD/FHFA housing (QCT, DDA, OZ, HPI — analog vs live), and risk, (4) verdict and next actions. Cite every claim with [n] from the grounding block. Never treat FHFA PUDB as a live loan API. No greeting. No markdown headings. End with CITED:",
            },
          ],
        },
      });
      if (json.text) setMemo(parseGrounded(json.text, sources));
      else setMemo(localMemo(pack, sources, liveForSite, macro));
    } catch {
      setMemoError("Concierge could not draft the memo. Printed numbers below still stand.");
      setMemo(localMemo(pack, sources, liveForSite, macro));
    } finally {
      setMemoBusy(false);
    }
  }

  const packSources = useMemo(() => groundForPack(pack, liveForSite), [pack, liveForSite]);
  const memoView = memo ?? localMemo(pack, packSources, liveForSite, macro);

  return (
    <div className="h-full overflow-y-auto custom-scroll bg-background">
      <div className="no-print max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 space-y-5">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-secondary mb-1">Due diligence desk</p>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Feasibility, civil & risk</h1>
            <p className="text-on-surface-variant mt-2 max-w-2xl text-sm leading-relaxed">
              OpenSite-class web engine: terrain, cut/fill, NRCS runoff, streets and utilities, Zonda-style absorption, HUD GIS / FHFA housing, FRED capital markets (including manufactured-home shipments and York-Hanover tape), FEMA MSC / OpenFEMA, USGS NLCD + watersheds, and a print-ready IC report with source links on every underwriting claim. Licensed Bentley / ENVI / ERDAS / ATTOM stay on the stack tab as analogs.
            </p>
            <p className="text-on-surface-variant mt-2 max-w-2xl text-sm leading-relaxed">
              The five catalog sites are a start — add any lot from PA Map, a live PASDA underwrite, or the form. Custom properties stay on this device.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip tone={verdictTone(pack.risk.verdict)}>{pack.risk.verdict}</Chip>
            <Chip tone="live">Risk {pack.risk.score}</Chip>
            <Chip>IRR {pct(pack.money.irr)}</Chip>
            {liveForSite?.housing?.qct2026 ? <Chip tone="blue">QCT 2026</Chip> : null}
            {liveForSite?.housing?.dda2026 ? <Chip tone="blue">DDA 2026</Chip> : null}
            {liveForSite?.housing?.opportunityZone ? <Chip tone="green">OZ</Chip> : null}
          </div>
        </header>

        <div className="flex gap-2 overflow-x-auto pb-1 items-center">
          {allSites.map((s) => (
            <div key={s.id} className="shrink-0 inline-flex items-center">
              <button
                onClick={() => pickSite(s.id)}
                className={`px-4 py-2 text-sm min-h-11 border transition-colors ${
                  siteId === s.id
                    ? "bg-secondary-container text-on-secondary-container border-secondary-container"
                    : "border-hairline text-on-surface-variant hover:text-on-surface"
                } ${isCatalogSite(s.id) ? "rounded-full" : "rounded-l-full border-r-0"}`}
              >
                {s.name}
              </button>
              {!isCatalogSite(s.id) ? (
                <button
                  className={`min-h-11 min-w-11 border rounded-r-full inline-flex items-center justify-center ${
                    siteId === s.id
                      ? "bg-secondary-container text-on-secondary-container border-secondary-container"
                      : "border-hairline text-on-surface-variant"
                  }`}
                  onClick={() => {
                    removeCustomSite(s.id);
                    if (siteId === s.id) pickSite("spartan");
                  }}
                  aria-label={`Remove ${s.name}`}
                >
                  <Icon name="close" size={14} />
                </button>
              ) : null}
            </div>
          ))}
          <button
            onClick={() => setAdding((v) => !v)}
            className="shrink-0 px-4 py-2 rounded-full text-sm min-h-11 border border-dashed border-hairline text-secondary hover:text-on-surface inline-flex items-center gap-2"
          >
            <Icon name="plus" size={16} /> Add property
          </button>
        </div>

        {adding ? (
          <Panel className="p-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-secondary">Add to DD desk</p>
            <p className="text-sm text-on-surface-variant">
              Click a lot on the PA Map, run a PASDA underwrite, or enter a site here. Custom properties stay on this device.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              {mapHit ? (
                <PrimaryButton
                  className="sm:w-auto"
                  onClick={() => {
                    const next = siteFromParcel(mapHit);
                    addCustomSite(next);
                    pickSite(next.id);
                    setAdding(false);
                  }}
                >
                  Add map parcel{mapHit.parcel.address ? ` · ${mapHit.parcel.address}` : ""}
                </PrimaryButton>
              ) : (
                <GhostButton className="sm:w-auto" onClick={() => nav({ to: "/map" })}>
                  <Icon name="map" size={16} /> Click a lot on PA Map
                </GhostButton>
              )}
              {liveReport ? (
                <GhostButton
                  className="sm:w-auto"
                  onClick={() => {
                    const next = siteFromReport(liveReport);
                    addCustomSite(next);
                    pickSite(next.id);
                    setAdding(false);
                  }}
                >
                  Add live underwrite
                </GhostButton>
              ) : null}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <input
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Name"
                className="bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
              />
              <input
                value={draftAddress}
                onChange={(e) => setDraftAddress(e.target.value)}
                placeholder="Address or intersection"
                className="bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
              />
              <input
                value={draftAcres}
                onChange={(e) => setDraftAcres(e.target.value)}
                placeholder="Acres"
                inputMode="decimal"
                className="bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
              />
              <input
                value={draftZoning}
                onChange={(e) => setDraftZoning(e.target.value)}
                placeholder="Zoning"
                className="bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                value={draftMuni}
                onChange={(e) => setDraftMuni(e.target.value)}
                placeholder="Municipality"
                className="flex-1 bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
              />
              <PrimaryButton
                className="sm:w-48"
                onClick={() => {
                  const acres = Number(draftAcres);
                  if (!draftName.trim() && !draftAddress.trim()) return;
                  const next = siteFromManual({
                    name: draftName,
                    address: draftAddress,
                    municipality: draftMuni,
                    county: "York",
                    acres: Number.isFinite(acres) ? acres : 10,
                    zoning: draftZoning,
                    lat: mapHit?.lat ?? liveReport?.lat,
                    lng: mapHit?.lng ?? liveReport?.lng,
                  });
                  addCustomSite(next);
                  pickSite(next.id);
                  setAdding(false);
                  setDraftName("");
                  setDraftAddress("");
                }}
              >
                Save to desk
              </PrimaryButton>
            </div>
          </Panel>
        ) : null}

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { label: "Net yield", value: ac(pack.netYieldAc) },
            { label: "Earthworks", value: money(pack.earthworks.cost, true) },
            { label: "Civil package", value: money(pack.civil.total, true) },
            { label: "100-yr detention", value: cy(pack.hydro.detentionCy) },
            { label: "Sellout", value: `${pack.market.selloutMo.toFixed(0)} mo` },
          ].map((k) => (
            <Panel key={k.label} className="p-4">
              <div className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-1">{k.label}</div>
              <div className="font-display text-2xl tabular-nums">{k.value}</div>
            </Panel>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-4">
          <Panel className="lg:col-span-4 p-4 space-y-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2">Design alternative</div>
              <div className="grid grid-cols-3 gap-2">
                {site.schemes.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => pickScheme(sc.id)}
                    className={`rounded-lg border px-2 py-3 text-xs min-h-11 ${
                      scheme === sc.id
                        ? "border-secondary-container bg-secondary-container/20"
                        : "border-hairline text-on-surface-variant"
                    }`}
                  >
                    <span className="font-mono uppercase block mb-1">{sc.id}</span>
                    {sc.product}
                  </button>
                ))}
              </div>
              <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">{pack.scheme.note}</p>
            </div>
            <label className="block text-xs text-on-surface-variant">
              Units {units}
              <input
                className="w-full mt-1"
                type="range"
                min={site.id === "spartan" ? 80 : 1}
                max={site.id === "spartan" ? 700 : Math.max(12, site.schemes[0].units * 3)}
                step={site.id === "spartan" ? 10 : 1}
                value={units}
                onChange={(e) => setUnits(Number(e.target.value))}
              />
            </label>
            <label className="block text-xs text-on-surface-variant">
              Average slope {slopePct.toFixed(1)}%
              <input
                className="w-full mt-1"
                type="range"
                min={1}
                max={18}
                step={0.1}
                value={slopePct}
                onChange={(e) => setSlopePct(Number(e.target.value))}
              />
            </label>
            <label className="block text-xs text-on-surface-variant">
              Utility distance {Math.round(utilityFt)} ft
              <input
                className="w-full mt-1"
                type="range"
                min={0}
                max={2500}
                step={10}
                value={utilityFt}
                onChange={(e) => setUtilityFt(Number(e.target.value))}
              />
            </label>
          </Panel>

          <Panel className="lg:col-span-8 overflow-hidden min-h-64 relative h-72 md:h-80">
            <MassingStage pack={pack} />
            <div className="absolute left-3 top-3 glass-panel rounded-lg px-3 py-2 text-xs font-mono">
              {pack.scheme.name} · {pack.scheme.stories} sty · {pack.tweaks.units} u
            </div>
          </Panel>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-hairline">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm min-h-11 border-b-2 -mb-px ${
                tab === t.id
                  ? "border-secondary-container text-secondary-container"
                  : "border-transparent text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Icon name={t.icon} size={16} />
              {t.label}
            </button>
          ))}
        </div>

        {tab === "overview" ? (
          <div className="grid lg:grid-cols-2 gap-4">
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-3">Site brief</h2>
              <Row label="Address" value={pack.site.address} />
              <Row label="Jurisdiction" value={`${pack.site.municipality}, ${pack.site.county}`} />
              <Row label="Zoning" value={pack.site.zoning} />
              <Row label="Gross area" value={ac(pack.acres)} />
              <Row label="Buildable" value={ac(pack.buildableAc)} />
              <Row label="PINs" value={pack.site.pins.length ? `${pack.site.pins.length} parcels` : "—"} />
              <div className="mt-4 space-y-2">
                {pack.site.notes.map((n) => (
                  <p key={n} className="text-sm text-on-surface-variant leading-relaxed">
                    {n}
                  </p>
                ))}
              </div>
            </Panel>
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-3">Sources & uses</h2>
              <Row label="GDV" value={money(pack.money.gdv)} />
              <Row label="Vertical" value={money(pack.money.vertical)} />
              <Row label="Sitework / civil" value={money(pack.money.sitework)} />
              <Row label="Soft (12%)" value={money(pack.money.soft)} />
              <Row label="Land basis" value={money(pack.money.land)} />
              <Row label="Profit / residual" value={money(pack.money.profit)} />
              <Row label="Margin" value={pct(pack.money.margin)} />
              <Row label="IRR" value={pct(pack.money.irr)} />
              <Row label="NPV" value={money(pack.money.npv)} />
              <SourceList sources={memoView.sources.slice(0, 6)} dense heading="Where these numbers come from" />
            </Panel>
          </div>
        ) : null}

        {tab === "terrain" ? (
          <div className="grid lg:grid-cols-2 gap-4">
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-1">Slope classes</h2>
              <p className="text-xs text-on-surface-variant mb-4">
                GRASS / OpenSite analog. Pads prefer under 5%. Public streets without exception prefer 8% or less.
              </p>
              <SourceList sources={sourcesByIds(["opensite-engine", "usgs-epqs", "usgs-nlcd"])} dense heading="Terrain source" />
              {liveForSite?.usgs?.elevFt != null ? (
                <Row
                  label="USGS EPQS at pin"
                  value={`${liveForSite.usgs.elevFt.toFixed(1)} ft · ${liveForSite.usgs.lidar1m ? "1 m DEM in envelope" : "1/3-arc or coarser"}`}
                />
              ) : (
                <p className="text-xs text-on-surface-variant mb-3">Run a live underwrite to pin USGS 3DEP elevation. EarthExplorer is the bulk-scene catalog (account).</p>
              )}
              {liveForSite?.usgs?.nlcdClass ? <Row label="NLCD 2021 cover" value={`${liveForSite.usgs.nlcdClass}${liveForSite.usgs.nlcdCode != null ? ` (${liveForSite.usgs.nlcdCode})` : ""}`} /> : null}
              {liveForSite?.usgs?.hucName ? (
                <Row
                  label="HUC12 watershed"
                  value={`${liveForSite.usgs.hucName}${liveForSite.usgs.huc12 ? ` · ${liveForSite.usgs.huc12}` : ""}${liveForSite.usgs.hucAcres != null ? ` · ${Math.round(liveForSite.usgs.hucAcres).toLocaleString()} ac` : ""}`}
                />
              ) : null}
              {pack.slope.classes.map((c) => (
                <div key={c.label} className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{c.label}</span>
                    <span className="font-mono">{pct(c.share * 100, 0)}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-container-highest">
                    <div
                      className="h-1.5 rounded-full bg-secondary-container"
                      style={{ width: `${Math.min(100, c.share * 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">{c.note}</p>
                </div>
              ))}
              <Row label="Pad area" value={ac(pack.slope.padAc)} />
              <Row label="Steep share" value={pct(pack.slope.steepShare * 100, 0)} />
            </Panel>
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-1">Earthworks</h2>
              <p className="text-xs text-on-surface-variant mb-4">Average-end-area analog. 2026 PA: cut $14/cy · fill $18/cy · export $28/cy · rock $48/cy.</p>
              <EarthChart pack={pack} />
              <div className="mt-3">
                <Row label="Cut" value={cy(pack.earthworks.cutCy)} />
                <Row label="Fill" value={cy(pack.earthworks.fillCy)} />
                <Row label="Export" value={cy(pack.earthworks.exportCy)} />
                <Row label="Rock contingency" value={cy(pack.earthworks.rockCy)} />
                <Row label="Earthworks cost" value={money(pack.earthworks.cost)} />
              </div>
            </Panel>
          </div>
        ) : null}

        {tab === "water" ? (
          <div className="grid lg:grid-cols-2 gap-4">
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-1">NRCS TR-55 runoff</h2>
              <p className="text-xs text-on-surface-variant mb-4">
                York County Atlas 14 24-hr depths. Pre CN {pack.hydro.cnPre} ({pack.site.existingCover}, group {pack.site.soilGroup}) → post CN {pack.hydro.cnPost}. Tc {pack.hydro.tcMin.toFixed(0)} min.
                {pack.hydro.ms4 ? " MS4 / NPDES path applies." : ""}
              </p>
              <SourceList sources={sourcesByIds(["tr55", "atlas14", "ssurgo"])} dense heading="Hydrology sources" />
              <StormChart pack={pack} />
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-sm">
                  <thead className="font-mono text-xs uppercase text-on-surface-variant">
                    <tr>
                      <th className="text-left py-1 font-medium">Storm</th>
                      <th className="text-right py-1 font-medium">P in</th>
                      <th className="text-right py-1 font-medium">Peak pre</th>
                      <th className="text-right py-1 font-medium">Peak post</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pack.hydro.storms.map((s) => (
                      <tr key={s.name} className="border-t border-hairline">
                        <td className="py-1.5">{s.name}</td>
                        <td className="text-right font-mono">{s.pIn.toFixed(2)}</td>
                        <td className="text-right font-mono">{s.peakPreCfs.toFixed(1)} cfs</td>
                        <td className="text-right font-mono">{s.peakPostCfs.toFixed(1)} cfs</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-3">Drainage design</h2>
              <Row label="100-yr volume delta" value={`${pack.hydro.storms[3].postAcFt.toFixed(2)} → ${pack.hydro.storms[3].preAcFt.toFixed(2)} ac-ft`} />
              <Row label="Detention" value={cy(pack.hydro.detentionCy)} />
              <Row label="Basin cost" value={money(pack.hydro.detentionCost)} />
              {liveForSite?.usgs?.streamName ? <Row label="NHD flowline (400 m)" value={liveForSite.usgs.streamName} /> : null}
              {liveForSite?.usgs?.hucName ? <Row label="Receiving HUC12" value={liveForSite.usgs.hucName} /> : null}
              <p className="text-sm text-on-surface-variant mt-4 leading-relaxed">
                Size the basin to match pre-development 2- through 100-year peaks. OpenRoads drainage would iterate inlets and pipes; this desk holds the volume and peak so the civil consultant starts from a number, not a guess.
              </p>
            </Panel>
            <Panel className="p-5 lg:col-span-2">
              <h2 className="font-display text-xl mb-1">FEMA Map Service Center</h2>
              <p className="text-xs text-on-surface-variant mb-4">
                Official NFHL at the pin plus OpenFEMA community status, NFIP take-up, and Stafford Act declarations. FIRMette downloads still live on the MSC portal.
              </p>
              <SourceList sources={sourcesByIds(["fema-nfhl", "fema-msc"])} dense heading="Flood sources" />
              {liveForSite?.femaMsc ? (
                <div className="grid sm:grid-cols-2 gap-x-8">
                  <Row label="NFHL zone" value={liveForSite.femaMsc.zone ?? "—"} />
                  <Row label="SFHA / floodway" value={`${liveForSite.femaMsc.sfha ? "Yes" : "No"} / ${liveForSite.femaMsc.floodway ? "Yes" : "No"}`} />
                  <Row label="BFE" value={liveForSite.femaMsc.staticBfe != null ? `${liveForSite.femaMsc.staticBfe} ft` : "—"} />
                  <Row
                    label="FIRM panel"
                    value={
                      liveForSite.femaMsc.firmPanel
                        ? `${liveForSite.femaMsc.firmPanel}${liveForSite.femaMsc.firmEffective ? ` · ${liveForSite.femaMsc.firmEffective}` : ""}`
                        : "—"
                    }
                  />
                  <Row label="LOMA" value={liveForSite.femaMsc.lomaCase ?? "None within 80 m"} />
                  <Row label="LOMR" value={liveForSite.femaMsc.lomrCase ?? "None within 80 m"} />
                  <Row
                    label="NFIP community"
                    value={
                      liveForSite.femaMsc.communityName
                        ? `${liveForSite.femaMsc.communityName}${liveForSite.femaMsc.communityCid ? ` · CID ${liveForSite.femaMsc.communityCid}` : ""}`
                        : "—"
                    }
                  />
                  <Row
                    label="NFIP / CRS"
                    value={`${liveForSite.femaMsc.nfipParticipating == null ? "—" : liveForSite.femaMsc.nfipParticipating ? "Participating" : "Not in NFIP"}${liveForSite.femaMsc.crsClass ? ` · CRS ${liveForSite.femaMsc.crsClass}` : ""}`}
                  />
                  <Row
                    label="SFHA take-up"
                    value={
                      liveForSite.femaMsc.penetrationSfha != null
                        ? `${liveForSite.femaMsc.penetrationSfha.toFixed(1)}% of SFHA residences${liveForSite.femaMsc.contractsSfha != null ? ` · ${liveForSite.femaMsc.contractsSfha} policies` : ""}`
                        : "—"
                    }
                  />
                  <Row
                    label="County take-up"
                    value={liveForSite.femaMsc.penetrationCounty != null ? `${liveForSite.femaMsc.penetrationCounty.toFixed(1)}%` : "—"}
                  />
                </div>
              ) : (
                <p className="text-sm text-on-surface-variant">Run a live underwrite to pin official NFHL, NFIP community status, and county declarations.</p>
              )}
              {liveForSite?.femaMsc?.disasters.length ? (
                <div className="mt-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2">Recent FEMA declarations</p>
                  {liveForSite.femaMsc.disasters.slice(0, 4).map((d) => (
                    <p key={`${d.number}-${d.date}`} className="text-sm py-1 border-b border-hairline last:border-0">
                      {d.date ?? d.fy} · {d.type} · {d.title}
                    </p>
                  ))}
                </div>
              ) : null}
              {liveForSite?.flood.mscHref ? (
                <a href={liveForSite.flood.mscHref} target="_blank" rel="noreferrer" className="text-xs text-secondary hover:underline min-h-11 inline-flex items-center mt-2">
                  Open FEMA Map Service Center
                </a>
              ) : null}
            </Panel>
          </div>
        ) : null}

        {tab === "streets" ? (
          <Panel className="p-5">
            <h2 className="font-display text-xl mb-1">Street & utility layout</h2>
            <p className="text-xs text-on-surface-variant mb-4">
              OpenSite takeoff analog. 28′ cartway, curb, sidewalk one side. 2026 PA: street $440/lf, sanitary $185, water $95, storm $140, offsite $310.
            </p>
            <SourceList sources={sourcesByIds(["opensite-engine", "civil-2026", "mpc"])} dense heading="Civil sources" />
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Row label="Interior streets" value={lf(pack.civil.streetLf)} />
                <Row label="Sanitary" value={lf(pack.civil.sewerLf)} />
                <Row label="Water" value={lf(pack.civil.waterLf)} />
                <Row label="Storm" value={lf(pack.civil.stormLf)} />
                <Row label="Offsite extension" value={lf(pack.civil.offsiteLf)} />
              </div>
              <div>
                <Row label="Street cost" value={money(pack.civil.streetCost)} />
                <Row label="Wet utilities" value={money(pack.civil.wetCost)} />
                <Row label="Earthworks" value={money(pack.earthworks.cost)} />
                <Row label="Detention" value={money(pack.hydro.detentionCost)} />
                <Row label="Civil package" value={money(pack.civil.total)} />
              </div>
            </div>
          </Panel>
        ) : null}

        {tab === "market" ? (
          <div className="space-y-4">
            <div className="grid lg:grid-cols-2 gap-4">
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-1">MetroStudy / Zonda analog</h2>
              <p className="text-xs text-on-surface-variant mb-4">South-central PA attached tape. Not a licensed Zonda pull — a desk model you can stress with the sliders.</p>
              <SourceList sources={sourcesByIds(["market-analog"])} dense heading="Market source" />
              <Row label="Product ASP" value={money(pack.market.asp)} />
              <Row label="Months of supply" value={pack.market.monthsSupply.toFixed(1)} />
              <Row label="County attached pace" value={`${pack.market.countyAttachedMo.toFixed(1)} / mo`} />
              <Row label="Project pace" value={`${pack.market.projectMo.toFixed(1)} / mo`} />
              <Row label="Sellout" value={`${pack.market.selloutMo.toFixed(0)} months`} />
              {pack.market.flag ? (
                <p className="text-sm text-error mt-4 flex gap-2">
                  <Icon name="warning" size={16} /> {pack.market.flag}
                </p>
              ) : (
                <p className="text-sm text-tertiary mt-4">Absorption sits inside county attached capacity.</p>
              )}
            </Panel>
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-3">Cumulative absorption</h2>
              <AbsorptionChart pack={pack} />
            </Panel>
            </div>
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-1">FRED capital markets</h2>
              <p className="text-xs text-on-surface-variant mb-4">
                Live St. Louis Fed tape: national rates, Census housing construction, manufactured-home shipments, lumber, and York-Hanover MSA. Freddie PMMS is the fallback 30-year (same survey FRED republishes).
              </p>
              <SourceList sources={sourcesByIds(["fred", "freddie-pmms", "sofr"])} dense heading="Macro sources" />
              {macro ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-x-8">
                    <Row
                      label="30-year mortgage"
                      value={
                        macro.mortgage30 != null
                          ? `${macro.mortgage30.toFixed(2)}% · ${macro.mortgage30Source === "fred" ? "FRED" : "Freddie PMMS"}${macro.mortgage30Date ? ` · ${macro.mortgage30Date}` : ""}`
                          : "—"
                      }
                    />
                    <Row
                      label="15-year"
                      value={macro.mortgage15 != null ? `${macro.mortgage15.toFixed(2)}%${macro.mortgage15Date ? ` · ${macro.mortgage15Date}` : ""}` : "—"}
                    />
                    <Row
                      label="5/1 ARM"
                      value={macro.mortgage5 != null ? `${macro.mortgage5.toFixed(2)}%${macro.mortgage5Date ? ` · ${macro.mortgage5Date}` : ""}` : "—"}
                    />
                    <Row label="Bank prime / SOFR" value={`${macro.prime != null ? `${macro.prime.toFixed(2)}% prime` : "—"}${macro.sofr != null ? ` · ${macro.sofr.toFixed(2)}% SOFR` : ""}`} />
                    <Row
                      label="Housing starts / SF"
                      value={
                        macro.housingStarts != null
                          ? `${macro.housingStarts.toLocaleString()}k SAAR${macro.sfStarts != null ? ` · SF ${macro.sfStarts.toLocaleString()}k` : ""}`
                          : "FRED HOUST not in this session"
                      }
                    />
                    <Row
                      label="Permits (Census BPS)"
                      value={macro.permits != null ? `${macro.permits.toLocaleString()}k SAAR` : "—"}
                    />
                    <Row label="Months' supply (new)" value={macro.monthsSupply != null ? macro.monthsSupply.toFixed(1) : "—"} />
                    <Row
                      label="MH shipments"
                      value={
                        macro.mhShipments != null
                          ? `${macro.mhShipments.toFixed(1)}k${macro.mhShipmentsDate ? ` · ${macro.mhShipmentsDate}` : ""}`
                          : "—"
                      }
                    />
                    <Row
                      label="Lumber / materials PPI"
                      value={`${macro.lumberPpi != null ? macro.lumberPpi.toFixed(1) : "—"}${macro.materialsPpi != null ? ` / ${macro.materialsPpi.toFixed(1)}` : ""}`}
                    />
                    <Row
                      label="PA / York unemployment"
                      value={`${macro.paUnemployment != null ? `${macro.paUnemployment.toFixed(1)}% PA` : "—"}${macro.yorkUnemployment != null ? ` · ${macro.yorkUnemployment.toFixed(1)}% York-Hanover` : ""}`}
                    />
                    <Row
                      label="PA / York HPI"
                      value={`${macro.paHpi != null ? `PA ${macro.paHpi.toFixed(1)}` : "—"}${macro.yorkHpi != null ? ` · York ${macro.yorkHpi.toFixed(1)}` : ""}`}
                    />
                    <Row
                      label="York days on market"
                      value={macro.yorkDom != null ? `${macro.yorkDom.toFixed(0)} days${macro.yorkDomDate ? ` · ${macro.yorkDomDate}` : ""}` : "—"}
                    />
                  </div>
                  <MacroChart macro={macro} />
                </>
              ) : (
                <p className="text-sm text-on-surface-variant">Warming FRED / PMMS / SOFR…</p>
              )}
            </Panel>
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-1">HUD GIS · FHFA</h2>
              <p className="text-xs text-on-surface-variant mb-4">
                Live at the underwrite pin. PUDB is an annual Fannie/Freddie tape — not queried live.
              </p>
              {liveForSite?.housing ? (
                <>
                  <Row label="Census tract" value={liveForSite.housing.tract ?? "—"} />
                  <Row label="2026 QCT" value={liveForSite.housing.qct2026 ? liveForSite.housing.qctName ?? "Yes" : "No"} />
                  <Row
                    label="2026 DDA"
                    value={liveForSite.housing.dda2026 ? [liveForSite.housing.ddaType, liveForSite.housing.ddaName].filter(Boolean).join(" · ") || "Yes" : "No"}
                  />
                  <Row label="Opportunity Zone" value={liveForSite.housing.opportunityZone ? (liveForSite.housing.ozRural ? "Yes (rural)" : "Yes") : "No"} />
                  <Row
                    label="FHA IIF"
                    value={
                      liveForSite.housing.fhaIifCount != null
                        ? `${liveForSite.housing.fhaIifCount.toLocaleString()} loans`
                        : "—"
                    }
                  />
                  <Row
                    label="Housing Choice Vouchers"
                    value={
                      liveForSite.housing.hcvCount != null
                        ? `${liveForSite.housing.hcvCount.toLocaleString()}${liveForSite.housing.hcvPct != null ? ` · ${liveForSite.housing.hcvPct.toFixed(1)}%` : ""}`
                        : "—"
                    }
                  />
                  <Row
                    label="LAI H+T"
                    value={liveForSite.housing.laiHtPct != null ? `${liveForSite.housing.laiHtPct.toFixed(1)}% of income` : "—"}
                  />
                  <Row
                    label="FHFA HPI"
                    value={
                      liveForSite.housing.fhfa.index != null
                        ? `${liveForSite.housing.fhfa.metro} ${liveForSite.housing.fhfa.period} idx ${liveForSite.housing.fhfa.index.toFixed(1)}${liveForSite.housing.fhfa.yoy != null ? ` · YoY ${liveForSite.housing.fhfa.yoy.toFixed(1)}%` : ""}`
                        : "—"
                    }
                  />
                  {liveForSite.flood.mscHref ? (
                    <a href={liveForSite.flood.mscHref} target="_blank" rel="noreferrer" className="text-xs text-secondary hover:underline min-h-11 inline-flex items-center mt-2">
                      FEMA Map Service Center · panel {liveForSite.flood.firmPanel ?? "search"}
                    </a>
                  ) : null}
                </>
              ) : (
                <p className="text-sm text-on-surface-variant">
                  Run a live address underwrite or add this lot from PA Map so QCT, DDA, OZ, FHA IIF, LAI, and FHFA HPI pin to the coordinate.
                </p>
              )}
              <SourceList sources={sourcesByIds(["hud-qct", "fhfa-hpi", "fhfa-pudb"])} dense heading="Housing sources" />
            </Panel>
          </div>
        ) : null}

        {tab === "risk" ? (
          <div className="grid lg:grid-cols-2 gap-4">
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-3">Composite risk</h2>
              <RiskBars pack={pack} />
            </Panel>
            <Panel className="p-5">
              <h2 className="font-display text-xl mb-3">Flags & next actions</h2>
              {pack.risk.flags.length ? (
                <ul className="space-y-2 mb-4">
                  {pack.risk.flags.map((f) => (
                    <li key={f} className="text-sm text-error flex gap-2">
                      <Icon name="warning" size={16} className="shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-tertiary mb-4">No fatal flags on this scheme.</p>
              )}
              {pack.risk.rows.map((r) => (
                <div key={r.factor} className="py-2 border-t border-hairline">
                  <div className="flex justify-between text-sm">
                    <span>{r.factor}</span>
                    <span className="font-mono">{r.score}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant">{r.note}</p>
                </div>
              ))}
              <SourceList sources={sourcesByIds(["fema-nfhl", "fema-msc", "nwi", "ssurgo", "dep-mines", "nri", "ycpc", "hud-qct", "hud-lai", "usgs-nlcd"])} dense heading="Risk sources" />
            </Panel>
          </div>
        ) : null}

        {tab === "sources" ? (
          <div className="grid md:grid-cols-2 gap-3">
            {DATA_STACK.map((s) => (
              <Panel key={s.id} className="p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display text-lg">{s.name}</h3>
                  <Chip tone={s.status === "live" ? "live" : s.status === "engine" ? "green" : "neutral"}>
                    {STACK_STATUS_LABEL[s.status]}
                  </Chip>
                </div>
                <p className="text-xs uppercase tracking-wider font-mono text-on-surface-variant mb-2">{s.family}</p>
                <p className="text-sm text-on-surface-variant mb-2">{s.role}</p>
                <p className="text-sm">{s.analog}</p>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-secondary mt-3 min-h-11">
                    <Icon name="link" size={14} /> Source
                  </a>
                ) : null}
              </Panel>
            ))}
          </div>
        ) : null}

        {tab === "report" ? (
          <Panel className="p-5 md:p-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-secondary">Investment committee</p>
                <h2 className="font-display text-2xl md:text-3xl">Premier DD report</h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                <PrimaryButton className="md:w-56" onClick={() => void draftMemo()} disabled={memoBusy}>
                  <Icon name={memoBusy ? "spinner" : "bot"} size={16} className={memoBusy ? "animate-spin" : ""} />
                  {memoBusy ? "Drafting…" : "Draft IC memo"}
                </PrimaryButton>
                <GhostButton className="md:w-40" onClick={() => window.print()}>
                  <Icon name="pdf" size={16} /> Print / PDF
                </GhostButton>
              </div>
            </div>
            {memoError ? <p className="text-sm text-error">{memoError}</p> : null}
            <div className="bg-surface-container-lowest/60 rounded-lg p-4">
              <GroundedCopy text={memoView.text} sources={memoView.sources} />
              <SourceList sources={memoView.sources} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-2">Civil summary</h3>
                <Row label="Cut / fill" value={`${cy(pack.earthworks.cutCy)} / ${cy(pack.earthworks.fillCy)}`} />
                <Row label="Detention" value={cy(pack.hydro.detentionCy)} />
                <Row label="Streets" value={lf(pack.civil.streetLf)} />
                <Row label="Civil $" value={money(pack.civil.total)} />
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-secondary mb-2">Underwrite</h3>
                <Row label="GDV" value={money(pack.money.gdv)} />
                <Row label="IRR" value={pct(pack.money.irr)} />
                <Row label="NPV" value={money(pack.money.npv)} />
                <Row label="Risk / verdict" value={`${pack.risk.score} · ${pack.risk.verdict}`} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <GhostButton className="md:w-48" onClick={() => nav({ to: "/map" })}>
                <Icon name="map" size={16} /> Open PA Map
              </GhostButton>
              <GhostButton className="md:w-48" onClick={() => nav({ to: "/feasibility" })}>
                <Icon name="mountain" size={16} /> Parcel feasibility
              </GhostButton>
            </div>
          </Panel>
        ) : null}
      </div>

      <article className="print-sheet">
        <p className="font-mono text-xs uppercase tracking-widest">Architect AI · Precision Intelligence · 2026</p>
        <h1 className="font-display text-3xl font-bold mt-2">{pack.site.name}</h1>
        <p>
          {pack.site.address} · {pack.site.municipality}, {pack.site.county} County · {pack.site.zoning}
        </p>
        <p className="mt-2">
          <strong>{pack.risk.verdict}</strong> · Risk {pack.risk.score}/100 · IRR {pct(pack.money.irr)} · {pack.scheme.name}
        </p>
        <h2 className="mt-6 font-display text-xl">IC memo</h2>
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{memoView.text}</p>
        <h2 className="mt-6 font-display text-xl">Sources</h2>
        <ol>
          {memoView.sources.map((s, i) => (
            <li key={s.id}>
              [{i + 1}] {s.title}
              {s.href ? ` — ${s.href}` : s.path ? ` — ${s.path}` : " — internal corpus"} — {s.claim}
            </li>
          ))}
        </ol>
        <h2 className="mt-6 font-display text-xl">Civil</h2>
        <ul>
          <li>Slope {pack.slope.avgPct.toFixed(1)}% · pad {pack.slope.padAc.toFixed(2)} ac · net yield {pack.netYieldAc.toFixed(2)} ac</li>
          <li>
            Cut {Math.round(pack.earthworks.cutCy).toLocaleString()} cy · fill {Math.round(pack.earthworks.fillCy).toLocaleString()} cy · ${Math.round(pack.earthworks.cost).toLocaleString()}
          </li>
          <li>
            CN {pack.hydro.cnPre}→{pack.hydro.cnPost} · 100-yr detention {Math.round(pack.hydro.detentionCy).toLocaleString()} cy
          </li>
          <li>
            Streets {Math.round(pack.civil.streetLf).toLocaleString()} lf · civil package ${Math.round(pack.civil.total).toLocaleString()}
          </li>
        </ul>
        <h2 className="mt-6 font-display text-xl">Flags</h2>
        <ul>
          {(pack.risk.flags.length ? pack.risk.flags : ["None"]).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <h2 className="mt-6 font-display text-xl">Stack</h2>
        <ul>
          {DATA_STACK.map((s) => (
            <li key={s.id}>
              {s.name} — {STACK_STATUS_LABEL[s.status]}. {s.analog}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

function localMemo(pack: DiligencePack, sources: GroundSource[], live?: PaReport | null, macro?: MacroTape | null): GroundedAnswer {
  const { site, scheme, money: fin, risk, earthworks, hydro, civil, market } = pack;
  const c = (id: string) => cite(sources, id);
  const h: HousingIntel | undefined = live?.housing;
  const hud =
    h
      ? `Tract ${h.tract ?? "—"} is ${h.qct2026 ? "" : "not "}a 2026 QCT${c("hud-qct")}, ${h.dda2026 ? "" : "not "}a 2026 DDA${c("hud-dda")}, ${h.opportunityZone ? "" : "not "}an Opportunity Zone${c("hud-oz")}.${
          h.fhfa.index != null
            ? ` FHFA HPI ${h.fhfa.metro} ${h.fhfa.period} index ${h.fhfa.index.toFixed(1)}${h.fhfa.yoy != null ? ` YoY ${h.fhfa.yoy.toFixed(1)}%` : ""}${c("fhfa-hpi")}.`
            : ""
        }${h.laiHtPct != null ? ` LAI H+T ${h.laiHtPct.toFixed(1)}% of income${c("hud-lai")}.` : ""}`
      : `HUD GIS QCT/DDA/OZ and FHFA HPI pin on a live underwrite${c("hud-qct")}${c("fhfa-hpi")}.`;
  const text = [
    `${site.name} (${site.address}, ${site.municipality}) is a ${pack.acres.toFixed(2)}-acre ${site.zoning} position${c("ycpc")}${c("pasda-parcels")}. Scheme ${scheme.id.toUpperCase()} — ${scheme.name} — programs ${pack.tweaks.units} units at $${scheme.salePrice.toLocaleString()} ASP. Highest-and-best-use in the file ${scheme.irrKnown != null && scheme.irrKnown < 0 ? "rejects this scheme" : "supports the attached / as-of-right path"}${c("spartan-hbu")}${c("central-hbu")}${c("springwood-hbu")}${c("elm-comps")}${c("highland-tape")}.`,
    `Civil: average slope ${pack.slope.avgPct.toFixed(1)}%, net yield ${pack.netYieldAc.toFixed(2)} ac after flood/wetland/steep and SALDO${c("mpc")}${c("opensite-engine")}. Earthworks ${Math.round(earthworks.cutCy).toLocaleString()} cy cut / ${Math.round(earthworks.fillCy).toLocaleString()} cy fill ($${Math.round(earthworks.cost).toLocaleString()})${c("civil-2026")}. NRCS CN ${hydro.cnPre} pre → ${hydro.cnPost} post${c("tr55")}${c("ssurgo")}; 100-year detention ${Math.round(hydro.detentionCy).toLocaleString()} cy using York Atlas 14 depths${c("atlas14")}. Street takeoff ${Math.round(civil.streetLf).toLocaleString()} lf. Civil package $${Math.round(civil.total).toLocaleString()}.`,
    `Market analog (not a licensed Zonda/MetroStudy pull)${c("market-analog")}: ${market.monthsSupply.toFixed(1)} months supply, county attached ~${market.countyAttachedMo}/mo versus project ${market.projectMo.toFixed(1)}/mo and a ${market.selloutMo.toFixed(0)}-month sellout. ${macro?.mortgage30 != null ? `30-year mortgage ${macro.mortgage30.toFixed(2)}% (${macro.mortgage30Source === "fred" ? "FRED" : "Freddie PMMS"})${c("fred")}${c("freddie-pmms")}.` : `FRED 30-year pins when the tape is reachable${c("fred")}.`}${macro?.mhShipments != null ? ` Manufactured-home shipments ${macro.mhShipments.toFixed(1)}k (FRED SHTSAUS)${c("fred")}.` : ""}${macro?.yorkDom != null ? ` York-Hanover median DOM ${macro.yorkDom.toFixed(0)} days${c("fred")}.` : ""} ${hud} Composite risk ${risk.score}/100${c("fema-nfhl")}${c("fema-msc")}${c("nwi")}. ${risk.flags[0] ?? "No fatal environmental flag at the pin."}${live?.femaMsc?.penetrationSfha != null ? ` County SFHA NFIP take-up ${live.femaMsc.penetrationSfha.toFixed(0)}%${c("fema-msc")}.` : ""} PUDB is an annual GSE tape, not a live API${c("fhfa-pudb")}.`,
    `Verdict: ${risk.verdict}. IRR ${fin.irr.toFixed(1)}%, NPV $${Math.round(fin.npv).toLocaleString()}, margin ${fin.margin.toFixed(1)}%. Next: ${risk.verdict === "NO-GO" ? "kill or re-program; do not spend on SALDO." : "YCPC sketch-plan path, wetland delineation if flagged, and a civil 30% based on these volumes."}${c("ycpc")} Open PASDA identify on the PA Map to replace desk assumptions with live layers${c("pasda")}.`,
  ].join("\n\n");
  return { text, sources };
}

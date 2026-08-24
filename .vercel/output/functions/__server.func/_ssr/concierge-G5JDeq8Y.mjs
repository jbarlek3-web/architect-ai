import { i as __toESM } from "../_runtime.mjs";
import { c as uid } from "./lib-CSI1TIIU.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { h as askArchitect, l as parseGrounded, m as withSources, n as SourceList, s as groundingPrompt, t as GroundedCopy, u as retrieveSources, v as conciergeKnowledge } from "./router-Cz4Z4B9v.mjs";
import { d as useAppState, g as ASSETS, i as Icon, o as Panel, s as PrimaryButton } from "./router-Cz4Z4B9v2.mjs";
import { t as WorldStage } from "./WorldStage-TsLGalbY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/concierge-G5JDeq8Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STARTERS = [
	"Does Spartan clear the DRB buy box?",
	"Where does the 36.46% IRR come from?",
	"Who is the York County zoning contact?"
];
function housingLine(h, c) {
	if (!h) return `HUD GIS is live at the pin: 2026 QCT and DDA (LIHTC 30% eligible-basis boost)${c("hud-qct")}${c("hud-dda")}, Opportunity Zones${c("hud-oz")}, nearby LIHTC / HUD-insured multifamily${c("hud-lihtc")}, FHA insurance in force and Housing Choice Vouchers by tract${c("hud-fha")}, and Location Affordability Index${c("hud-lai")}. FHFA HPI is the metro repeat-sales series${c("fhfa-hpi")}. The FHFA Public Use Database is an annual Fannie/Freddie tape (~100 MB, tract-level, no addresses) — not a live loan API${c("fhfa-pudb")}. Run a PA address underwrite to pin those layers.`;
	const qct = h.qct2026 ? `is a 2026 QCT${h.qctName ? ` (${h.qctName})` : ""}` : "is not a 2026 QCT";
	const dda = h.dda2026 ? `is a 2026 DDA${h.ddaName ? ` (${h.ddaName})` : ""}` : "is not a 2026 DDA";
	const oz = h.opportunityZone ? `is a Qualified Opportunity Zone${h.ozRural ? " (rural)" : ""}` : "is not an Opportunity Zone";
	const fha = h.fhaIifCount != null ? `${h.fhaIifCount.toLocaleString()} FHA loans in force (UPB ${h.fhaUpbSum != null ? `$${(h.fhaUpbSum / 1e6).toFixed(1)}M` : "—"})` : "no FHA IIF row";
	const hcv = h.hcvCount != null ? `${h.hcvCount.toLocaleString()} Housing Choice Vouchers${h.hcvPct != null ? ` (${h.hcvPct.toFixed(1)}% of units)` : ""}` : "no HCV row";
	const lai = h.laiHtPct != null ? `LAI H+T ${h.laiHtPct.toFixed(1)}% of income for a typical household${h.laiMedianIncome != null ? ` · tract median $${Math.round(h.laiMedianIncome).toLocaleString()} vs AMI $${Math.round(h.laiAmi ?? 0).toLocaleString()}` : ""}` : "LAI not returned";
	const hpi = h.fhfa.index != null ? `FHFA HPI ${h.fhfa.metro} ${h.fhfa.period} index ${h.fhfa.index.toFixed(1)}${h.fhfa.yoy != null ? ` · YoY ${h.fhfa.yoy.toFixed(1)}%` : ""}${h.fhfa.fiveYear != null ? ` · 5yr ${h.fhfa.fiveYear.toFixed(1)}%` : ""}` : "FHFA HPI not in file for this metro";
	const lihtc = h.lihtcNearby.length ? `${h.lihtcNearby.length} LIHTC project${h.lihtcNearby.length === 1 ? "" : "s"} within ~2 miles (e.g. ${h.lihtcNearby[0].name})` : "no LIHTC within ~2 miles";
	return `Census tract ${h.tract ?? "—"} ${qct}${c("hud-qct")}, ${dda}${c("hud-dda")}, and ${oz}${c("hud-oz")}. ${fha}${c("hud-fha")}. ${hcv}. ${lai}${c("hud-lai")}. ${lihtc}${c("hud-lihtc")}. ${hpi}${c("fhfa-hpi")}. PUDB is the annual GSE tape — not queried live${c("fhfa-pudb")}.`;
}
function localReply(text, live, macro) {
	const q = text.toLowerCase();
	if (/fred|mortgage rate|30-year|pmms|sofr|housing starts|months.?supply|capital market|manufactured home|mh shipment|lumber|york-hanover|days on market/.test(q)) return withSources([
		"fred",
		"freddie-pmms",
		"sofr"
	], (c) => {
		if (macro?.mortgage30 != null || macro?.mhShipments != null) return `30-year mortgage is ${macro.mortgage30 != null ? `${macro.mortgage30.toFixed(2)}%` : "n/a"} (${macro.mortgage30Source === "fred" ? "FRED MORTGAGE30US" : "Freddie Mac PMMS fallback"})${c("fred")}${c("freddie-pmms")}${macro.mortgage30Date ? ` as of ${macro.mortgage30Date}` : ""}. ${macro.mhShipments != null ? `Manufactured-home shipments ${macro.mhShipments.toFixed(1)}k (SHTSAUS).` : ""} ${macro.yorkDom != null ? `York-Hanover median DOM ${macro.yorkDom.toFixed(0)} days.` : ""} ${macro.sofr != null ? `NY Fed SOFR ${macro.sofr.toFixed(2)}%${c("sofr")}.` : ""} ${macro.housingStarts != null ? `Housing starts ${macro.housingStarts.toLocaleString()}k SAAR.` : "Housing starts (FRED HOUST) are not in this session."} Never treat ATTOM/RentCast as live.`;
		return `FRED is the canonical tape (mortgage, starts, Census permits, manufactured-home shipments, lumber, York-Hanover DOM)${c("fred")}. When the CSV is unreachable the desk uses Freddie Mac PMMS for the 30-year (same survey)${c("freddie-pmms")} and NY Fed SOFR${c("sofr")}. Open Diligence → Market for the live strip.`;
	});
	if (/msc|firmette|firm panel|flood map|map service center|nfip|take-up|loma|lomr/.test(q)) {
		const href = live?.flood.mscHref;
		const m = live?.femaMsc;
		return withSources(["fema-msc", "fema-nfhl"], (c) => `FEMA Map Service Center is the official FIRM/FIRMette portal${c("fema-msc")}. Official NFHL REST is live at the pin for zone, SFHA, floodway, panel, LOMR/LOMA${c("fema-nfhl")}.${live?.flood.firmPanel ? ` This pin is panel ${live.flood.firmPanel}${live.flood.firmEffective ? ` (eff ${live.flood.firmEffective})` : ""}.` : ""} ${m?.penetrationSfha != null ? `County SFHA NFIP take-up ${m.penetrationSfha.toFixed(1)}%.` : ""} ${m?.communityName ? `NFIP community ${m.communityName}${m.nfipParticipating === false ? " (not participating)" : ""}.` : ""} ${href ? `Open MSC: ${href}` : "Run an address underwrite or click a lot to deep-link MSC."} PASDA flood is the Pennsylvania extract of the same NFHL.`);
	}
	if (/earth ?explorer|3dep|epqs|naip|usgs elev|nlcd|land cover|huc12|watershed/.test(q)) return withSources([
		"usgs-epqs",
		"usgs-nlcd",
		"usgs-wbd",
		"usgs-earthexplorer"
	], (c) => live?.usgs?.elevFt != null ? `USGS EPQS (3DEP) reads ${live.usgs.elevFt.toFixed(1)} ft at the pin${c("usgs-epqs")}. ${live.usgs.nlcdClass ? `NLCD 2021 is ${live.usgs.nlcdClass}${c("usgs-nlcd")}.` : ""} ${live.usgs.hucName ? `HUC12 ${live.usgs.hucName}${c("usgs-wbd")}.` : ""} ${live.usgs.lidar1m ? "A 1 m seamless DEM is in the TNM envelope." : "1 m lidar was not listed in the pin envelope."} EarthExplorer is the bulk Landsat/NAIP/lidar catalog — account required to download, not a live classify API${c("usgs-earthexplorer")}. NLCD is the live classify from that catalog. Toggle NAIP on the PA Map for leaf-on aerial.` : `Live elevation is USGS EPQS / 3DEP at the underwrite pin${c("usgs-epqs")}. NLCD 2021 land cover and HUC12 are live at the same pin${c("usgs-nlcd")}${c("usgs-wbd")}. EarthExplorer (earthexplorer.usgs.gov) is a bulk-scene portal with login${c("usgs-earthexplorer")}. NAIP ImageServer is the in-app leaf-on aerial.`);
	if (/qct|qualified census|lihtc|dda|difficult development|opportunity zone|\boz\b|qoz|hud gis|fhfa|hpi|pudb|house price index|fha iif|housing choice|voucher|location affordability|\blai\b|gse tape|fannie|freddie/.test(q)) return withSources([
		"hud-qct",
		"hud-dda",
		"hud-oz",
		"hud-lihtc",
		"hud-fha",
		"hud-lai",
		"fhfa-hpi",
		"fhfa-pudb"
	], (c) => housingLine(live?.housing, c));
	if (q.includes("diligence") || q.includes("opensite") || q.includes("nrcs") || q.includes("earthwork") || q.includes("runoff") || q.includes("zonda") || q.includes("metrostudy")) return withSources([
		"opensite-engine",
		"tr55",
		"atlas14",
		"market-analog",
		"pasda",
		"ycpc"
	], (c) => `Diligence Desk is the all-in-one feasibility engine: slope classes and cut/fill (OpenSite analog${c("opensite-engine")}), NRCS TR-55 runoff${c("tr55")} with York Atlas 14 depths${c("atlas14")}, street/utility takeoff at 2026 PA prices, and a MetroStudy/Zonda-style absorption analog — not a licensed pull${c("market-analog")}. Live layers are PASDA, FEMA NFHL, SSURGO, and OGC${c("pasda")}. Open Diligence, pick Spartan, and stress slope and utility distance. York zoning routes to YCPC${c("ycpc")}.`);
	if (q.includes("irr") || q.includes("36.46") || q.includes("where does") || q.includes("source") || q.includes("cite") || q.includes("came from")) return withSources([
		"spartan-hbu",
		"ycpc",
		"pasda-parcels",
		"buybox-drb"
	], (c) => `The 36.46% IRR / $12.64M NPV is from the internal Spartan HBU memo, not a live API${c("spartan-hbu")}. It is pinned to scheme A — 550 high-end townhomes on the 116.87 ac, 8-PIN assemblage (lead PIN 54000IJ026300)${c("pasda-parcels")}. Mixed-use lifestyle center is rejected in the same memo (IRR −5.97%). Zoning/SALDO for York Township is YCPC${c("ycpc")}. DRB's ≥20% IRR screen is the buy-box test that this HBU clears${c("buybox-drb")}.`);
	if (q.includes("spartan") || q.includes("springwood") || q.includes("betty") || q.includes("116")) return withSources([
		"spartan-hbu",
		"pasda-parcels",
		"ycpc",
		"buybox-drb",
		"buybox-dom",
		"buybox-hov"
	], (c) => `SPARTAN ASSET LLC, York Township: 116.87 ac assemblage at Springwood Rd & Camp Betty Washington Rd${c("spartan-hbu")}. Eight PINs led by 54000IJ026300 (69.60 ac RH)${c("pasda-parcels")}. Scenario 1 — 550 high-end townhomes — is HBU (IRR 36.46%, NPV $12.64M on $167.72M)${c("spartan-hbu")}. Mixed-use lifestyle center is not feasible (IRR −5.97%). DRB acreage screen passes${c("buybox-drb")}; Domance 50–100 ac box fails${c("buybox-dom")}; Hovnanian townhome box is the product match${c("buybox-hov")}. Zoning desk is YCPC — York is not in the municipal CSV${c("ycpc")}.`);
	if (q.includes("ycpc") || q.includes("york county") || q.includes("zoning contact") || q.includes("pritchard")) return withSources([
		"ycpc",
		"ycpc-parcels",
		"ycpc-zoning"
	], (c) => `York County Planning Commission — Mike Pritchard, (717) 771-9870, ycpc@ycpc.org, 28 E Market Street, 3rd Floor, York${c("ycpc")}. The Drive municipal zoning-status CSV does not include York (32 counties only). Setbacks on click come from YCPC GIS layer 36 (MIN_FRONT / MIN_SIDE / MIN_LOT_SI / MAX_BLDG_H)${c("ycpc-zoning")}. Parcel identify uses YCPC open parcels${c("ycpc-parcels")}.`);
	if (q.includes("buy box") || q.includes("drb") || q.includes("hovnanian") || q.includes("domance") || q.includes("glamp")) return withSources([
		"buybox-drb",
		"buybox-hov",
		"buybox-dom"
	], (c) => `Three live buy boxes on file (internal corpus, not a third-party feed). DRB: ≥10 ac, flood <20%, utilities 1,000 ft, GM ≥20%, IRR ≥20%${c("buybox-drb")}. K. Hovnanian: option-controlled land-light, 8 product boxes, 18-month entitlement${c("buybox-hov")}. Domance glamping: 50–100 ac, <60 min MSA, slope <5%, canopy >60%, flood <10%${c("buybox-dom")}.`);
	if (q.includes("central") || q.includes("lot") || q.includes("land") || q.includes("easement")) return withSources(["central-hbu", "pasda"], (c) => `1205 N. Central Ave is a 4,400 sf R-3 infill. After a 10′ west sewer easement, HBU is a 3-unit townhome series totaling 3,200 sf${c("central-hbu")}. Preliminary feasibility is Green Light. Residual land value holds if hard costs stay near $265/sf. Confirm flood/soils on a live PASDA underwrite${c("pasda")}.`);
	if (q.includes("elm") || q.includes("sfr") || q.includes("mao") || q.includes("flip")) return withSources(["elm-comps"], (c) => `1428 Elm Street: ARV $845k on two tight comps (1432 Elm sold $850k)${c("elm-comps")}. At $45k materials and $65k labor, MAO prints about $562k with ~18% ROI and a 12-week reno. I would not stretch past 70% ARV minus rehab.`);
	if (q.includes("highland") || q.includes("fourplex") || q.includes("cap") || q.includes("noi")) return withSources(["highland-tape"], (c) => `2844 Highland Ave is a fourplex on R-3. At $1.25M, in-place rents underwrite to a mid-7 cap once 2BR units mark to $2,850 and 1BR to $2,100 with 5% vacancy${c("highland-tape")}. The 5-year hold is the optimum path (IRR ~16.8%, exit 7.00%).`);
	return withSources([
		"pasda",
		"ycpc",
		"spartan-hbu",
		"hud-qct",
		"fhfa-hpi"
	], (c) => `I can underwrite live PASDA parcels${c("pasda")}, pin HUD QCT/DDA/OZ and FHFA HPI${c("hud-qct")}${c("fhfa-hpi")}, score DRB / Hovnanian / Domance buy boxes, pull YCPC contacts${c("ycpc")}, or walk the Spartan 116.87 ac HBU${c("spartan-hbu")}. Paste an address or ask for the zoning library. Every underwriting number will cite where it came from.`);
}
function Concierge() {
	const { gis, explorerMode, selectedId, setSelectedId, liveReport } = useAppState();
	const [messages, setMessages] = (0, import_react.useState)([{
		id: "m0",
		role: "assistant",
		content: "Tell me what you’re working on. Underwriting answers cite PASDA, FEMA, HUD GIS, FHFA HPI, NRCS, YCPC, or the internal HBU corpus — tap the bracket to open the source."
	}]);
	const [input, setInput] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [demo, setDemo] = (0, import_react.useState)(true);
	const scroller = (0, import_react.useRef)(null);
	async function send(text) {
		const trimmed = text.trim();
		if (!trimmed || busy) return;
		const user = {
			id: uid(),
			role: "user",
			content: trimmed
		};
		const next = [...messages, user];
		setMessages(next);
		setInput("");
		setBusy(true);
		const retrieved = retrieveSources(trimmed, {
			intent: "concierge",
			live: liveReport,
			county: liveReport?.jurisdiction.county ?? "York",
			municipality: liveReport?.jurisdiction.municipality ?? null,
			siteId: selectedId,
			limit: 10
		});
		try {
			const context = [
				conciergeKnowledge(),
				groundingPrompt(retrieved),
				liveReport ? `Live PASDA / HUD GIS / FHFA underwrite JSON:\n${JSON.stringify(liveReport, null, 2)}` : selectedId ? `Selected demo asset: ${ASSETS[selectedId].name} (${ASSETS[selectedId].kind}, ${ASSETS[selectedId].zoning}).` : "No asset selected."
			].join("\n");
			const json = await askArchitect({ data: {
				context,
				messages: next.map((m) => ({
					role: m.role,
					content: m.content
				}))
			} });
			const fallback = localReply(trimmed, liveReport);
			const grounded = json.text && json.text.length > 0 ? parseGrounded(json.text, retrieved) : fallback;
			setDemo(Boolean(json.demo) || !json.text);
			setMessages((prev) => [...prev, {
				id: uid(),
				role: "assistant",
				content: grounded.text,
				sources: grounded.sources
			}]);
		} catch {
			const fallback = localReply(trimmed, liveReport);
			setDemo(true);
			setMessages((prev) => [...prev, {
				id: uid(),
				role: "assistant",
				content: fallback.text,
				sources: fallback.sources
			}]);
		} finally {
			setBusy(false);
			requestAnimationFrame(() => {
				scroller.current?.scrollTo({
					top: scroller.current.scrollHeight,
					behavior: "smooth"
				});
			});
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldStage, {
			view: "concierge",
			selected: selectedId,
			onSelect: setSelectedId,
			gis,
			precision: explorerMode === "precision"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 z-20 flex justify-end p-4 md:p-8 pointer-events-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				heavy: true,
				className: "pointer-events-auto w-full max-w-md flex flex-col h-full max-h-[calc(100vh-96px)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 border-b border-hairline flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-full border border-secondary-container/40 bg-surface-container-highest flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "bot",
								className: "text-secondary-container"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-xs tracking-widest text-secondary",
							children: "AI GUIDE"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-on-surface-variant",
							children: demo ? "Local model · Grok when available" : "Precision ready"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: scroller,
						className: "flex-1 overflow-y-auto custom-scroll p-4 space-y-3",
						children: [messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `rounded-lg p-3 text-sm leading-6 ${m.role === "user" ? "bg-secondary-container/20 ml-8" : "bg-on-surface/5 mr-4"}`,
							children: m.role === "assistant" && m.sources?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroundedCopy, {
								text: m.content,
								sources: m.sources
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
								sources: m.sources,
								dense: true
							})] }) : m.content
						}, m.id)), busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-mono text-on-surface-variant px-1",
							children: "Analyzing…"
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 pb-2 flex flex-wrap gap-2",
						children: STARTERS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "text-xs font-mono px-2 py-2 rounded border border-hairline hover:border-secondary-container min-h-11",
							onClick: () => send(s),
							children: s
						}, s))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "p-4 pt-2 flex gap-2",
						onSubmit: (e) => {
							e.preventDefault();
							send(input);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: input,
							onChange: (e) => setInput(e.target.value),
							placeholder: "Consult the concierge…",
							className: "flex-1 bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 outline-none focus:border-secondary-container text-on-surface"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
							className: "w-auto px-3",
							disabled: busy,
							type: "submit",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "send",
								size: 18
							})
						})]
					})
				]
			})
		})]
	});
}
var SplitComponent = Concierge;
//#endregion
export { SplitComponent as component };

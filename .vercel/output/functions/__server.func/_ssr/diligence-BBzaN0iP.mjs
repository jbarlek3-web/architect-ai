import { i as __toESM } from "../_runtime.mjs";
import { o as pct, r as money } from "./lib-CSI1TIIU.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as packBrief, c as siteFromParcel, i as isCatalogSite, l as siteFromReport, n as composeDiligence, o as siteById, r as defaultTweaks, s as siteFromManual, t as DILIGENCE_SITES } from "./diligence-D33fAJiy.mjs";
import { _ as STACK_STATUS_LABEL, f as sourcesByIds, g as DATA_STACK, h as askArchitect, i as cite, l as parseGrounded, n as SourceList, o as groundForPack, s as groundingPrompt, t as GroundedCopy } from "./router-Cz4Z4B9v.mjs";
import { d as useAppState, i as Icon, n as Chip, o as Panel, r as GhostButton, s as PrimaryButton } from "./router-Cz4Z4B9v2.mjs";
import { a as Line, c as ResponsiveContainer, i as XAxis, l as Tooltip, n as LineChart, o as CartesianGrid, r as YAxis, s as Bar, t as BarChart, u as Legend } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/diligence-BBzaN0iP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tooltip = {
	contentStyle: {
		background: "var(--color-surface-container)",
		border: "1px solid var(--color-hairline)",
		borderRadius: 8,
		fontSize: 12
	},
	labelStyle: { color: "var(--color-on-surface)" }
};
function StormChart({ pack }) {
	const data = pack.hydro.storms.map((s) => ({
		name: s.name,
		pre: Number(s.preAcFt.toFixed(2)),
		post: Number(s.postAcFt.toFixed(2))
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-52",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				barGap: 4,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--color-hairline)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "name",
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tooltip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "pre",
						name: "Pre (ac-ft)",
						fill: "var(--color-secondary)",
						radius: [
							4,
							4,
							0,
							0
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "post",
						name: "Post (ac-ft)",
						fill: "var(--color-tertiary)",
						radius: [
							4,
							4,
							0,
							0
						]
					})
				]
			})
		})
	});
}
function EarthChart({ pack }) {
	const data = [
		{
			name: "Cut",
			cy: Math.round(pack.earthworks.cutCy)
		},
		{
			name: "Fill",
			cy: Math.round(pack.earthworks.fillCy)
		},
		{
			name: "Export",
			cy: Math.round(pack.earthworks.exportCy)
		},
		{
			name: "Import",
			cy: Math.round(pack.earthworks.importCy)
		},
		{
			name: "Rock",
			cy: Math.round(pack.earthworks.rockCy)
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-52",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--color-hairline)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "name",
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tooltip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "cy",
						name: "Cubic yards",
						fill: "var(--color-secondary-container)",
						radius: [
							4,
							4,
							0,
							0
						]
					})
				]
			})
		})
	});
}
function AbsorptionChart({ pack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-52",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data: pack.market.absorption,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--color-hairline)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "month",
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tooltip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "project",
						name: "Project cumulative",
						stroke: "var(--color-tertiary)",
						strokeWidth: 2,
						dot: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "market",
						name: "County attached",
						stroke: "var(--color-secondary)",
						strokeWidth: 2,
						dot: false
					})
				]
			})
		})
	});
}
function RiskBars({ pack }) {
	const data = pack.risk.rows.map((r) => ({
		name: r.factor,
		score: r.score
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-64",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				layout: "vertical",
				margin: { left: 88 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--color-hairline)",
						horizontal: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						type: "number",
						domain: [0, 100],
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						type: "category",
						dataKey: "name",
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						width: 84,
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tooltip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "score",
						name: "Risk",
						fill: "var(--color-secondary)",
						radius: [
							0,
							4,
							4,
							0
						]
					})
				]
			})
		})
	});
}
function MacroChart({ macro }) {
	const data = macro.history.length > 1 ? macro.history.map((h) => ({
		date: h.date.slice(0, 7),
		mortgage: Number(h.value.toFixed(2))
	})) : [];
	if (data.length < 2) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-44",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--color-hairline)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "date",
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 10
						},
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						domain: ["auto", "auto"],
						tick: {
							fill: "var(--color-on-surface-variant)",
							fontSize: 11
						},
						axisLine: false,
						width: 36
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tooltip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "mortgage",
						name: "30-year %",
						stroke: "var(--color-tertiary)",
						strokeWidth: 2,
						dot: false
					})
				]
			})
		})
	});
}
var MASSING_SCENE_REV = "polyhaven-v3";
function MassingStage({ pack }) {
	const [Scene, setScene] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./Massing-X8na-l7w.mjs").then((mod) => {
			if (live) setScene(() => mod.Massing);
		});
		return () => {
			live = false;
		};
	}, []);
	if (!Scene) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 bg-surface-container-lowest flex items-center justify-center font-mono text-xs uppercase tracking-wider text-on-surface-variant",
		children: "Loading massing"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scene, { pack }, MASSING_SCENE_REV);
}
var TABS = [
	{
		id: "overview",
		label: "Overview",
		icon: "compass"
	},
	{
		id: "terrain",
		label: "Terrain",
		icon: "mountain"
	},
	{
		id: "water",
		label: "Hydrology",
		icon: "droplets"
	},
	{
		id: "streets",
		label: "Streets",
		icon: "route"
	},
	{
		id: "market",
		label: "Market",
		icon: "analytics"
	},
	{
		id: "risk",
		label: "Risk",
		icon: "shield"
	},
	{
		id: "sources",
		label: "Stack",
		icon: "layers"
	},
	{
		id: "report",
		label: "IC report",
		icon: "file"
	}
];
function verdictTone(v) {
	if (v === "GO") return "green";
	if (v === "CONDITIONAL") return "blue";
	return "alert";
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between gap-4 text-sm py-1.5 border-b border-hairline last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-on-surface-variant",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-mono text-right tabular-nums",
			children: value
		})]
	});
}
function DiligenceDesk() {
	const nav = useNavigate();
	const { liveReport, units: unitSys, customSites, addCustomSite, removeCustomSite, diligenceId, setDiligenceId, mapHit, macro } = useAppState();
	const [siteId, setSiteId] = (0, import_react.useState)(diligenceId ?? "spartan");
	const [scheme, setScheme] = (0, import_react.useState)("a");
	const [units, setUnits] = (0, import_react.useState)(550);
	const [slopePct, setSlopePct] = (0, import_react.useState)(6.2);
	const [utilityFt, setUtilityFt] = (0, import_react.useState)(420);
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [memo, setMemo] = (0, import_react.useState)(null);
	const [memoBusy, setMemoBusy] = (0, import_react.useState)(false);
	const [memoError, setMemoError] = (0, import_react.useState)(null);
	const [adding, setAdding] = (0, import_react.useState)(false);
	const [draftName, setDraftName] = (0, import_react.useState)("");
	const [draftAddress, setDraftAddress] = (0, import_react.useState)("");
	const [draftAcres, setDraftAcres] = (0, import_react.useState)("10");
	const [draftZoning, setDraftZoning] = (0, import_react.useState)("RH");
	const [draftMuni, setDraftMuni] = (0, import_react.useState)("York Township");
	const allSites = (0, import_react.useMemo)(() => [...DILIGENCE_SITES, ...customSites], [customSites]);
	const site = siteById(siteId, customSites);
	const liveForSite = liveReport && (site.id === "central" || liveReport.parcel.pin != null && site.pins.includes(liveReport.parcel.pin) || Math.abs(liveReport.lat - site.lat) < 8e-4 && Math.abs(liveReport.lng - site.lng) < 8e-4) ? liveReport : null;
	const pack = (0, import_react.useMemo)(() => composeDiligence(site, {
		scheme,
		units,
		slopePct,
		utilityFt
	}, liveForSite), [
		site,
		scheme,
		units,
		slopePct,
		utilityFt,
		liveForSite
	]);
	const cy = (n) => unitSys === "metric" ? `${Math.round(n * .7646).toLocaleString()} m³` : `${Math.round(n).toLocaleString()} cy`;
	const lf = (n) => unitSys === "metric" ? `${Math.round(n * .3048).toLocaleString()} m` : `${Math.round(n).toLocaleString()} lf`;
	const ac = (n) => unitSys === "metric" ? `${(n * .4047).toFixed(2)} ha` : `${n.toFixed(2)} ac`;
	function pickSite(id) {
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
	(0, import_react.useEffect)(() => {
		if (diligenceId && diligenceId !== siteId && allSites.some((s) => s.id === diligenceId)) pickSite(diligenceId);
	}, [diligenceId, customSites]);
	function pickScheme(id) {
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
			const json = await askArchitect({ data: {
				context: `You are writing an investment-committee diligence memo for Precision Intelligence. Be numeric. Do not invent contacts, APIs, or ordinance tables.\nDesk brief:\n${packBrief(pack)}\n\n${groundingPrompt(sources)}`,
				messages: [{
					role: "user",
					content: "Write a 4-paragraph IC memo: (1) site and program, (2) civil / hydrology / earthworks, (3) market, HUD/FHFA housing (QCT, DDA, OZ, HPI — analog vs live), and risk, (4) verdict and next actions. Cite every claim with [n] from the grounding block. Never treat FHFA PUDB as a live loan API. No greeting. No markdown headings. End with CITED:"
				}]
			} });
			if (json.text) setMemo(parseGrounded(json.text, sources));
			else setMemo(localMemo(pack, sources, liveForSite, macro));
		} catch {
			setMemoError("Concierge could not draft the memo. Printed numbers below still stand.");
			setMemo(localMemo(pack, sources, liveForSite, macro));
		} finally {
			setMemoBusy(false);
		}
	}
	const packSources = (0, import_react.useMemo)(() => groundForPack(pack, liveForSite), [pack, liveForSite]);
	const memoView = memo ?? localMemo(pack, packSources, liveForSite, macro);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full overflow-y-auto custom-scroll bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "no-print max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-widest text-secondary mb-1",
							children: "Due diligence desk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl md:text-4xl font-bold tracking-tight",
							children: "Feasibility, civil & risk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-on-surface-variant mt-2 max-w-2xl text-sm leading-relaxed",
							children: "OpenSite-class web engine: terrain, cut/fill, NRCS runoff, streets and utilities, Zonda-style absorption, HUD GIS / FHFA housing, FRED capital markets (including manufactured-home shipments and York-Hanover tape), FEMA MSC / OpenFEMA, USGS NLCD + watersheds, and a print-ready IC report with source links on every underwriting claim. Licensed Bentley / ENVI / ERDAS / ATTOM stay on the stack tab as analogs."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-on-surface-variant mt-2 max-w-2xl text-sm leading-relaxed",
							children: "The five catalog sites are a start — add any lot from PA Map, a live PASDA underwrite, or the form. Custom properties stay on this device."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: verdictTone(pack.risk.verdict),
								children: pack.risk.verdict
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
								tone: "live",
								children: ["Risk ", pack.risk.score]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, { children: ["IRR ", pct(pack.money.irr)] }),
							liveForSite?.housing?.qct2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "blue",
								children: "QCT 2026"
							}) : null,
							liveForSite?.housing?.dda2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "blue",
								children: "DDA 2026"
							}) : null,
							liveForSite?.housing?.opportunityZone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "green",
								children: "OZ"
							}) : null
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 overflow-x-auto pb-1 items-center",
					children: [allSites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 inline-flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => pickSite(s.id),
							className: `px-4 py-2 text-sm min-h-11 border transition-colors ${siteId === s.id ? "bg-secondary-container text-on-secondary-container border-secondary-container" : "border-hairline text-on-surface-variant hover:text-on-surface"} ${isCatalogSite(s.id) ? "rounded-full" : "rounded-l-full border-r-0"}`,
							children: s.name
						}), !isCatalogSite(s.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: `min-h-11 min-w-11 border rounded-r-full inline-flex items-center justify-center ${siteId === s.id ? "bg-secondary-container text-on-secondary-container border-secondary-container" : "border-hairline text-on-surface-variant"}`,
							onClick: () => {
								removeCustomSite(s.id);
								if (siteId === s.id) pickSite("spartan");
							},
							"aria-label": `Remove ${s.name}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "close",
								size: 14
							})
						}) : null]
					}, s.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setAdding((v) => !v),
						className: "shrink-0 px-4 py-2 rounded-full text-sm min-h-11 border border-dashed border-hairline text-secondary hover:text-on-surface inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "plus",
							size: 16
						}), " Add property"]
					})]
				}),
				adding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					className: "p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary",
							children: "Add to DD desk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-on-surface-variant",
							children: "Click a lot on the PA Map, run a PASDA underwrite, or enter a site here. Custom properties stay on this device."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2",
							children: [mapHit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
								className: "sm:w-auto",
								onClick: () => {
									const next = siteFromParcel(mapHit);
									addCustomSite(next);
									pickSite(next.id);
									setAdding(false);
								},
								children: ["Add map parcel", mapHit.parcel.address ? ` · ${mapHit.parcel.address}` : ""]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GhostButton, {
								className: "sm:w-auto",
								onClick: () => nav({ to: "/map" }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "map",
									size: 16
								}), " Click a lot on PA Map"]
							}), liveReport ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
								className: "sm:w-auto",
								onClick: () => {
									const next = siteFromReport(liveReport);
									addCustomSite(next);
									pickSite(next.id);
									setAdding(false);
								},
								children: "Add live underwrite"
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draftName,
									onChange: (e) => setDraftName(e.target.value),
									placeholder: "Name",
									className: "bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draftAddress,
									onChange: (e) => setDraftAddress(e.target.value),
									placeholder: "Address or intersection",
									className: "bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draftAcres,
									onChange: (e) => setDraftAcres(e.target.value),
									placeholder: "Acres",
									inputMode: "decimal",
									className: "bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draftZoning,
									onChange: (e) => setDraftZoning(e.target.value),
									placeholder: "Zoning",
									className: "bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: draftMuni,
								onChange: (e) => setDraftMuni(e.target.value),
								placeholder: "Municipality",
								className: "flex-1 bg-surface-container-lowest/50 border border-hairline rounded-lg px-3 py-2 min-h-11 outline-none focus:border-secondary-container"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
								className: "sm:w-48",
								onClick: () => {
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
										lng: mapHit?.lng ?? liveReport?.lng
									});
									addCustomSite(next);
									pickSite(next.id);
									setAdding(false);
									setDraftName("");
									setDraftAddress("");
								},
								children: "Save to desk"
							})]
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 lg:grid-cols-5 gap-3",
					children: [
						{
							label: "Net yield",
							value: ac(pack.netYieldAc)
						},
						{
							label: "Earthworks",
							value: money(pack.earthworks.cost, true)
						},
						{
							label: "Civil package",
							value: money(pack.civil.total, true)
						},
						{
							label: "100-yr detention",
							value: cy(pack.hydro.detentionCy)
						},
						{
							label: "Sellout",
							value: `${pack.market.selloutMo.toFixed(0)} mo`
						}
					].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-1",
							children: k.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-2xl tabular-nums",
							children: k.value
						})]
					}, k.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-12 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "lg:col-span-4 p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2",
									children: "Design alternative"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-2",
									children: site.schemes.map((sc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => pickScheme(sc.id),
										className: `rounded-lg border px-2 py-3 text-xs min-h-11 ${scheme === sc.id ? "border-secondary-container bg-secondary-container/20" : "border-hairline text-on-surface-variant"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono uppercase block mb-1",
											children: sc.id
										}), sc.product]
									}, sc.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-on-surface-variant mt-3 leading-relaxed",
									children: pack.scheme.note
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs text-on-surface-variant",
								children: [
									"Units ",
									units,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "w-full mt-1",
										type: "range",
										min: site.id === "spartan" ? 80 : 1,
										max: site.id === "spartan" ? 700 : Math.max(12, site.schemes[0].units * 3),
										step: site.id === "spartan" ? 10 : 1,
										value: units,
										onChange: (e) => setUnits(Number(e.target.value))
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs text-on-surface-variant",
								children: [
									"Average slope ",
									slopePct.toFixed(1),
									"%",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "w-full mt-1",
										type: "range",
										min: 1,
										max: 18,
										step: .1,
										value: slopePct,
										onChange: (e) => setSlopePct(Number(e.target.value))
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs text-on-surface-variant",
								children: [
									"Utility distance ",
									Math.round(utilityFt),
									" ft",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "w-full mt-1",
										type: "range",
										min: 0,
										max: 2500,
										step: 10,
										value: utilityFt,
										onChange: (e) => setUtilityFt(Number(e.target.value))
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "lg:col-span-8 overflow-hidden min-h-64 relative h-72 md:h-80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MassingStage, { pack }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute left-3 top-3 glass-panel rounded-lg px-3 py-2 text-xs font-mono",
							children: [
								pack.scheme.name,
								" · ",
								pack.scheme.stories,
								" sty · ",
								pack.tweaks.units,
								" u"
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1 overflow-x-auto border-b border-hairline",
					children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTab(t.id),
						className: `flex items-center gap-2 px-4 py-3 text-sm min-h-11 border-b-2 -mb-px ${tab === t.id ? "border-secondary-container text-secondary-container" : "border-transparent text-on-surface-variant hover:text-on-surface"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: t.icon,
							size: 16
						}), t.label]
					}, t.id))
				}),
				tab === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl mb-3",
								children: "Site brief"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Address",
								value: pack.site.address
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Jurisdiction",
								value: `${pack.site.municipality}, ${pack.site.county}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Zoning",
								value: pack.site.zoning
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Gross area",
								value: ac(pack.acres)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Buildable",
								value: ac(pack.buildableAc)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "PINs",
								value: pack.site.pins.length ? `${pack.site.pins.length} parcels` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 space-y-2",
								children: pack.site.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-on-surface-variant leading-relaxed",
									children: n
								}, n))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl mb-3",
								children: "Sources & uses"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "GDV",
								value: money(pack.money.gdv)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Vertical",
								value: money(pack.money.vertical)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Sitework / civil",
								value: money(pack.money.sitework)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Soft (12%)",
								value: money(pack.money.soft)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Land basis",
								value: money(pack.money.land)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Profit / residual",
								value: money(pack.money.profit)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Margin",
								value: pct(pack.money.margin)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "IRR",
								value: pct(pack.money.irr)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "NPV",
								value: money(pack.money.npv)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
								sources: memoView.sources.slice(0, 6),
								dense: true,
								heading: "Where these numbers come from"
							})
						]
					})]
				}) : null,
				tab === "terrain" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl mb-1",
								children: "Slope classes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-on-surface-variant mb-4",
								children: "GRASS / OpenSite analog. Pads prefer under 5%. Public streets without exception prefer 8% or less."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
								sources: sourcesByIds([
									"opensite-engine",
									"usgs-epqs",
									"usgs-nlcd"
								]),
								dense: true,
								heading: "Terrain source"
							}),
							liveForSite?.usgs?.elevFt != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "USGS EPQS at pin",
								value: `${liveForSite.usgs.elevFt.toFixed(1)} ft · ${liveForSite.usgs.lidar1m ? "1 m DEM in envelope" : "1/3-arc or coarser"}`
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-on-surface-variant mb-3",
								children: "Run a live underwrite to pin USGS 3DEP elevation. EarthExplorer is the bulk-scene catalog (account)."
							}),
							liveForSite?.usgs?.nlcdClass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "NLCD 2021 cover",
								value: `${liveForSite.usgs.nlcdClass}${liveForSite.usgs.nlcdCode != null ? ` (${liveForSite.usgs.nlcdCode})` : ""}`
							}) : null,
							liveForSite?.usgs?.hucName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "HUC12 watershed",
								value: `${liveForSite.usgs.hucName}${liveForSite.usgs.huc12 ? ` · ${liveForSite.usgs.huc12}` : ""}${liveForSite.usgs.hucAcres != null ? ` · ${Math.round(liveForSite.usgs.hucAcres).toLocaleString()} ac` : ""}`
							}) : null,
							pack.slope.classes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-sm mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: pct(c.share * 100, 0)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1.5 rounded-full bg-surface-container-highest",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1.5 rounded-full bg-secondary-container",
											style: { width: `${Math.min(100, c.share * 100)}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-on-surface-variant mt-1",
										children: c.note
									})
								]
							}, c.label)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Pad area",
								value: ac(pack.slope.padAc)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Steep share",
								value: pct(pack.slope.steepShare * 100, 0)
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl mb-1",
								children: "Earthworks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-on-surface-variant mb-4",
								children: "Average-end-area analog. 2026 PA: cut $14/cy · fill $18/cy · export $28/cy · rock $48/cy."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EarthChart, { pack }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Cut",
										value: cy(pack.earthworks.cutCy)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Fill",
										value: cy(pack.earthworks.fillCy)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Export",
										value: cy(pack.earthworks.exportCy)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Rock contingency",
										value: cy(pack.earthworks.rockCy)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Earthworks cost",
										value: money(pack.earthworks.cost)
									})
								]
							})
						]
					})]
				}) : null,
				tab === "water" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl mb-1",
									children: "NRCS TR-55 runoff"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-on-surface-variant mb-4",
									children: [
										"York County Atlas 14 24-hr depths. Pre CN ",
										pack.hydro.cnPre,
										" (",
										pack.site.existingCover,
										", group ",
										pack.site.soilGroup,
										") → post CN ",
										pack.hydro.cnPost,
										". Tc ",
										pack.hydro.tcMin.toFixed(0),
										" min.",
										pack.hydro.ms4 ? " MS4 / NPDES path applies." : ""
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
									sources: sourcesByIds([
										"tr55",
										"atlas14",
										"ssurgo"
									]),
									dense: true,
									heading: "Hydrology sources"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StormChart, { pack }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto mt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											className: "font-mono text-xs uppercase text-on-surface-variant",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-left py-1 font-medium",
													children: "Storm"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-right py-1 font-medium",
													children: "P in"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-right py-1 font-medium",
													children: "Peak pre"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-right py-1 font-medium",
													children: "Peak post"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: pack.hydro.storms.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-t border-hairline",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-1.5",
													children: s.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-right font-mono",
													children: s.pIn.toFixed(2)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "text-right font-mono",
													children: [s.peakPreCfs.toFixed(1), " cfs"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "text-right font-mono",
													children: [s.peakPostCfs.toFixed(1), " cfs"]
												})
											]
										}, s.name)) })]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl mb-3",
									children: "Drainage design"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "100-yr volume delta",
									value: `${pack.hydro.storms[3].postAcFt.toFixed(2)} → ${pack.hydro.storms[3].preAcFt.toFixed(2)} ac-ft`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Detention",
									value: cy(pack.hydro.detentionCy)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Basin cost",
									value: money(pack.hydro.detentionCost)
								}),
								liveForSite?.usgs?.streamName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "NHD flowline (400 m)",
									value: liveForSite.usgs.streamName
								}) : null,
								liveForSite?.usgs?.hucName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Receiving HUC12",
									value: liveForSite.usgs.hucName
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-on-surface-variant mt-4 leading-relaxed",
									children: "Size the basin to match pre-development 2- through 100-year peaks. OpenRoads drainage would iterate inlets and pipes; this desk holds the volume and peak so the civil consultant starts from a number, not a guess."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							className: "p-5 lg:col-span-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl mb-1",
									children: "FEMA Map Service Center"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-on-surface-variant mb-4",
									children: "Official NFHL at the pin plus OpenFEMA community status, NFIP take-up, and Stafford Act declarations. FIRMette downloads still live on the MSC portal."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
									sources: sourcesByIds(["fema-nfhl", "fema-msc"]),
									dense: true,
									heading: "Flood sources"
								}),
								liveForSite?.femaMsc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid sm:grid-cols-2 gap-x-8",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "NFHL zone",
											value: liveForSite.femaMsc.zone ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "SFHA / floodway",
											value: `${liveForSite.femaMsc.sfha ? "Yes" : "No"} / ${liveForSite.femaMsc.floodway ? "Yes" : "No"}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "BFE",
											value: liveForSite.femaMsc.staticBfe != null ? `${liveForSite.femaMsc.staticBfe} ft` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "FIRM panel",
											value: liveForSite.femaMsc.firmPanel ? `${liveForSite.femaMsc.firmPanel}${liveForSite.femaMsc.firmEffective ? ` · ${liveForSite.femaMsc.firmEffective}` : ""}` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "LOMA",
											value: liveForSite.femaMsc.lomaCase ?? "None within 80 m"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "LOMR",
											value: liveForSite.femaMsc.lomrCase ?? "None within 80 m"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "NFIP community",
											value: liveForSite.femaMsc.communityName ? `${liveForSite.femaMsc.communityName}${liveForSite.femaMsc.communityCid ? ` · CID ${liveForSite.femaMsc.communityCid}` : ""}` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "NFIP / CRS",
											value: `${liveForSite.femaMsc.nfipParticipating == null ? "—" : liveForSite.femaMsc.nfipParticipating ? "Participating" : "Not in NFIP"}${liveForSite.femaMsc.crsClass ? ` · CRS ${liveForSite.femaMsc.crsClass}` : ""}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "SFHA take-up",
											value: liveForSite.femaMsc.penetrationSfha != null ? `${liveForSite.femaMsc.penetrationSfha.toFixed(1)}% of SFHA residences${liveForSite.femaMsc.contractsSfha != null ? ` · ${liveForSite.femaMsc.contractsSfha} policies` : ""}` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "County take-up",
											value: liveForSite.femaMsc.penetrationCounty != null ? `${liveForSite.femaMsc.penetrationCounty.toFixed(1)}%` : "—"
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-on-surface-variant",
									children: "Run a live underwrite to pin official NFHL, NFIP community status, and county declarations."
								}),
								liveForSite?.femaMsc?.disasters.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2",
										children: "Recent FEMA declarations"
									}), liveForSite.femaMsc.disasters.slice(0, 4).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm py-1 border-b border-hairline last:border-0",
										children: [
											d.date ?? d.fy,
											" · ",
											d.type,
											" · ",
											d.title
										]
									}, `${d.number}-${d.date}`))]
								}) : null,
								liveForSite?.flood.mscHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: liveForSite.flood.mscHref,
									target: "_blank",
									rel: "noreferrer",
									className: "text-xs text-secondary hover:underline min-h-11 inline-flex items-center mt-2",
									children: "Open FEMA Map Service Center"
								}) : null
							]
						})
					]
				}) : null,
				tab === "streets" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					className: "p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl mb-1",
							children: "Street & utility layout"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-on-surface-variant mb-4",
							children: "OpenSite takeoff analog. 28′ cartway, curb, sidewalk one side. 2026 PA: street $440/lf, sanitary $185, water $95, storm $140, offsite $310."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
							sources: sourcesByIds([
								"opensite-engine",
								"civil-2026",
								"mpc"
							]),
							dense: true,
							heading: "Civil sources"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-2 gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Interior streets",
									value: lf(pack.civil.streetLf)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Sanitary",
									value: lf(pack.civil.sewerLf)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Water",
									value: lf(pack.civil.waterLf)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Storm",
									value: lf(pack.civil.stormLf)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Offsite extension",
									value: lf(pack.civil.offsiteLf)
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Street cost",
									value: money(pack.civil.streetCost)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Wet utilities",
									value: money(pack.civil.wetCost)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Earthworks",
									value: money(pack.earthworks.cost)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Detention",
									value: money(pack.hydro.detentionCost)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Civil package",
									value: money(pack.civil.total)
								})
							] })]
						})
					]
				}) : null,
				tab === "market" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid lg:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
								className: "p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl mb-1",
										children: "MetroStudy / Zonda analog"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-on-surface-variant mb-4",
										children: "South-central PA attached tape. Not a licensed Zonda pull — a desk model you can stress with the sliders."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
										sources: sourcesByIds(["market-analog"]),
										dense: true,
										heading: "Market source"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Product ASP",
										value: money(pack.market.asp)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Months of supply",
										value: pack.market.monthsSupply.toFixed(1)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "County attached pace",
										value: `${pack.market.countyAttachedMo.toFixed(1)} / mo`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Project pace",
										value: `${pack.market.projectMo.toFixed(1)} / mo`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Sellout",
										value: `${pack.market.selloutMo.toFixed(0)} months`
									}),
									pack.market.flag ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-error mt-4 flex gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: "warning",
												size: 16
											}),
											" ",
											pack.market.flag
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-tertiary mt-4",
										children: "Absorption sits inside county attached capacity."
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
								className: "p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl mb-3",
									children: "Cumulative absorption"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AbsorptionChart, { pack })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl mb-1",
									children: "FRED capital markets"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-on-surface-variant mb-4",
									children: "Live St. Louis Fed tape: national rates, Census housing construction, manufactured-home shipments, lumber, and York-Hanover MSA. Freddie PMMS is the fallback 30-year (same survey FRED republishes)."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
									sources: sourcesByIds([
										"fred",
										"freddie-pmms",
										"sofr"
									]),
									dense: true,
									heading: "Macro sources"
								}),
								macro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid sm:grid-cols-2 gap-x-8",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "30-year mortgage",
											value: macro.mortgage30 != null ? `${macro.mortgage30.toFixed(2)}% · ${macro.mortgage30Source === "fred" ? "FRED" : "Freddie PMMS"}${macro.mortgage30Date ? ` · ${macro.mortgage30Date}` : ""}` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "15-year",
											value: macro.mortgage15 != null ? `${macro.mortgage15.toFixed(2)}%${macro.mortgage15Date ? ` · ${macro.mortgage15Date}` : ""}` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "5/1 ARM",
											value: macro.mortgage5 != null ? `${macro.mortgage5.toFixed(2)}%${macro.mortgage5Date ? ` · ${macro.mortgage5Date}` : ""}` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "Bank prime / SOFR",
											value: `${macro.prime != null ? `${macro.prime.toFixed(2)}% prime` : "—"}${macro.sofr != null ? ` · ${macro.sofr.toFixed(2)}% SOFR` : ""}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "Housing starts / SF",
											value: macro.housingStarts != null ? `${macro.housingStarts.toLocaleString()}k SAAR${macro.sfStarts != null ? ` · SF ${macro.sfStarts.toLocaleString()}k` : ""}` : "FRED HOUST not in this session"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "Permits (Census BPS)",
											value: macro.permits != null ? `${macro.permits.toLocaleString()}k SAAR` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "Months' supply (new)",
											value: macro.monthsSupply != null ? macro.monthsSupply.toFixed(1) : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "MH shipments",
											value: macro.mhShipments != null ? `${macro.mhShipments.toFixed(1)}k${macro.mhShipmentsDate ? ` · ${macro.mhShipmentsDate}` : ""}` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "Lumber / materials PPI",
											value: `${macro.lumberPpi != null ? macro.lumberPpi.toFixed(1) : "—"}${macro.materialsPpi != null ? ` / ${macro.materialsPpi.toFixed(1)}` : ""}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "PA / York unemployment",
											value: `${macro.paUnemployment != null ? `${macro.paUnemployment.toFixed(1)}% PA` : "—"}${macro.yorkUnemployment != null ? ` · ${macro.yorkUnemployment.toFixed(1)}% York-Hanover` : ""}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "PA / York HPI",
											value: `${macro.paHpi != null ? `PA ${macro.paHpi.toFixed(1)}` : "—"}${macro.yorkHpi != null ? ` · York ${macro.yorkHpi.toFixed(1)}` : ""}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
											label: "York days on market",
											value: macro.yorkDom != null ? `${macro.yorkDom.toFixed(0)} days${macro.yorkDomDate ? ` · ${macro.yorkDomDate}` : ""}` : "—"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MacroChart, { macro })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-on-surface-variant",
									children: "Warming FRED / PMMS / SOFR…"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl mb-1",
									children: "HUD GIS · FHFA"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-on-surface-variant mb-4",
									children: "Live at the underwrite pin. PUDB is an annual Fannie/Freddie tape — not queried live."
								}),
								liveForSite?.housing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Census tract",
										value: liveForSite.housing.tract ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "2026 QCT",
										value: liveForSite.housing.qct2026 ? liveForSite.housing.qctName ?? "Yes" : "No"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "2026 DDA",
										value: liveForSite.housing.dda2026 ? [liveForSite.housing.ddaType, liveForSite.housing.ddaName].filter(Boolean).join(" · ") || "Yes" : "No"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Opportunity Zone",
										value: liveForSite.housing.opportunityZone ? liveForSite.housing.ozRural ? "Yes (rural)" : "Yes" : "No"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "FHA IIF",
										value: liveForSite.housing.fhaIifCount != null ? `${liveForSite.housing.fhaIifCount.toLocaleString()} loans` : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Housing Choice Vouchers",
										value: liveForSite.housing.hcvCount != null ? `${liveForSite.housing.hcvCount.toLocaleString()}${liveForSite.housing.hcvPct != null ? ` · ${liveForSite.housing.hcvPct.toFixed(1)}%` : ""}` : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "LAI H+T",
										value: liveForSite.housing.laiHtPct != null ? `${liveForSite.housing.laiHtPct.toFixed(1)}% of income` : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "FHFA HPI",
										value: liveForSite.housing.fhfa.index != null ? `${liveForSite.housing.fhfa.metro} ${liveForSite.housing.fhfa.period} idx ${liveForSite.housing.fhfa.index.toFixed(1)}${liveForSite.housing.fhfa.yoy != null ? ` · YoY ${liveForSite.housing.fhfa.yoy.toFixed(1)}%` : ""}` : "—"
									}),
									liveForSite.flood.mscHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: liveForSite.flood.mscHref,
										target: "_blank",
										rel: "noreferrer",
										className: "text-xs text-secondary hover:underline min-h-11 inline-flex items-center mt-2",
										children: ["FEMA Map Service Center · panel ", liveForSite.flood.firmPanel ?? "search"]
									}) : null
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-on-surface-variant",
									children: "Run a live address underwrite or add this lot from PA Map so QCT, DDA, OZ, FHA IIF, LAI, and FHFA HPI pin to the coordinate."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
									sources: sourcesByIds([
										"hud-qct",
										"fhfa-hpi",
										"fhfa-pudb"
									]),
									dense: true,
									heading: "Housing sources"
								})
							]
						})
					]
				}) : null,
				tab === "risk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl mb-3",
							children: "Composite risk"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskBars, { pack })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl mb-3",
								children: "Flags & next actions"
							}),
							pack.risk.flags.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2 mb-4",
								children: pack.risk.flags.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-sm text-error flex gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "warning",
											size: 16,
											className: "shrink-0 mt-0.5"
										}),
										" ",
										f
									]
								}, f))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-tertiary mb-4",
								children: "No fatal flags on this scheme."
							}),
							pack.risk.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-2 border-t border-hairline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.factor }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono",
										children: r.score
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-on-surface-variant",
									children: r.note
								})]
							}, r.factor)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
								sources: sourcesByIds([
									"fema-nfhl",
									"fema-msc",
									"nwi",
									"ssurgo",
									"dep-mines",
									"nri",
									"ycpc",
									"hud-qct",
									"hud-lai",
									"usgs-nlcd"
								]),
								dense: true,
								heading: "Risk sources"
							})
						]
					})]
				}) : null,
				tab === "sources" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-2 gap-3",
					children: DATA_STACK.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg",
									children: s.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									tone: s.status === "live" ? "live" : s.status === "engine" ? "green" : "neutral",
									children: STACK_STATUS_LABEL[s.status]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wider font-mono text-on-surface-variant mb-2",
								children: s.family
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-on-surface-variant mb-2",
								children: s.role
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: s.analog
							}),
							s.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: s.href,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-1 text-xs text-secondary mt-3 min-h-11",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "link",
									size: 14
								}), " Source"]
							}) : null
						]
					}, s.id))
				}) : null,
				tab === "report" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					className: "p-5 md:p-8 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs uppercase tracking-widest text-secondary",
								children: "Investment committee"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl",
								children: "Premier DD report"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-2 w-full md:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
									className: "md:w-56",
									onClick: () => void draftMemo(),
									disabled: memoBusy,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										name: memoBusy ? "spinner" : "bot",
										size: 16,
										className: memoBusy ? "animate-spin" : ""
									}), memoBusy ? "Drafting…" : "Draft IC memo"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GhostButton, {
									className: "md:w-40",
									onClick: () => window.print(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										name: "pdf",
										size: 16
									}), " Print / PDF"]
								})]
							})]
						}),
						memoError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-error",
							children: memoError
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-surface-container-lowest/60 rounded-lg p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroundedCopy, {
								text: memoView.text,
								sources: memoView.sources
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, { sources: memoView.sources })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-mono text-xs uppercase tracking-wider text-secondary mb-2",
									children: "Civil summary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Cut / fill",
									value: `${cy(pack.earthworks.cutCy)} / ${cy(pack.earthworks.fillCy)}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Detention",
									value: cy(pack.hydro.detentionCy)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Streets",
									value: lf(pack.civil.streetLf)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Civil $",
									value: money(pack.civil.total)
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-mono text-xs uppercase tracking-wider text-secondary mb-2",
									children: "Underwrite"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "GDV",
									value: money(pack.money.gdv)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "IRR",
									value: pct(pack.money.irr)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "NPV",
									value: money(pack.money.npv)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Risk / verdict",
									value: `${pack.risk.score} · ${pack.risk.verdict}`
								})
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GhostButton, {
								className: "md:w-48",
								onClick: () => nav({ to: "/map" }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "map",
									size: 16
								}), " Open PA Map"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GhostButton, {
								className: "md:w-48",
								onClick: () => nav({ to: "/feasibility" }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "mountain",
									size: 16
								}), " Parcel feasibility"]
							})]
						})
					]
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "print-sheet",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs uppercase tracking-widest",
					children: "Architect AI · Precision Intelligence · 2026"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl font-bold mt-2",
					children: pack.site.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					pack.site.address,
					" · ",
					pack.site.municipality,
					", ",
					pack.site.county,
					" County · ",
					pack.site.zoning
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: pack.risk.verdict }),
						" · Risk ",
						pack.risk.score,
						"/100 · IRR ",
						pct(pack.money.irr),
						" · ",
						pack.scheme.name
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-6 font-display text-xl",
					children: "IC memo"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "whitespace-pre-wrap text-sm leading-relaxed",
					children: memoView.text
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-6 font-display text-xl",
					children: "Sources"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: memoView.sources.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					"[",
					i + 1,
					"] ",
					s.title,
					s.href ? ` — ${s.href}` : s.path ? ` — ${s.path}` : " — internal corpus",
					" — ",
					s.claim
				] }, s.id)) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-6 font-display text-xl",
					children: "Civil"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Slope ",
						pack.slope.avgPct.toFixed(1),
						"% · pad ",
						pack.slope.padAc.toFixed(2),
						" ac · net yield ",
						pack.netYieldAc.toFixed(2),
						" ac"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Cut ",
						Math.round(pack.earthworks.cutCy).toLocaleString(),
						" cy · fill ",
						Math.round(pack.earthworks.fillCy).toLocaleString(),
						" cy · $",
						Math.round(pack.earthworks.cost).toLocaleString()
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"CN ",
						pack.hydro.cnPre,
						"→",
						pack.hydro.cnPost,
						" · 100-yr detention ",
						Math.round(pack.hydro.detentionCy).toLocaleString(),
						" cy"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Streets ",
						Math.round(pack.civil.streetLf).toLocaleString(),
						" lf · civil package $",
						Math.round(pack.civil.total).toLocaleString()
					] })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-6 font-display text-xl",
					children: "Flags"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: (pack.risk.flags.length ? pack.risk.flags : ["None"]).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: f }, f)) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-6 font-display text-xl",
					children: "Stack"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: DATA_STACK.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					s.name,
					" — ",
					STACK_STATUS_LABEL[s.status],
					". ",
					s.analog
				] }, s.id)) })
			]
		})]
	});
}
function localMemo(pack, sources, live, macro) {
	const { site, scheme, money: fin, risk, earthworks, hydro, civil, market } = pack;
	const c = (id) => cite(sources, id);
	const h = live?.housing;
	const hud = h ? `Tract ${h.tract ?? "—"} is ${h.qct2026 ? "" : "not "}a 2026 QCT${c("hud-qct")}, ${h.dda2026 ? "" : "not "}a 2026 DDA${c("hud-dda")}, ${h.opportunityZone ? "" : "not "}an Opportunity Zone${c("hud-oz")}.${h.fhfa.index != null ? ` FHFA HPI ${h.fhfa.metro} ${h.fhfa.period} index ${h.fhfa.index.toFixed(1)}${h.fhfa.yoy != null ? ` YoY ${h.fhfa.yoy.toFixed(1)}%` : ""}${c("fhfa-hpi")}.` : ""}${h.laiHtPct != null ? ` LAI H+T ${h.laiHtPct.toFixed(1)}% of income${c("hud-lai")}.` : ""}` : `HUD GIS QCT/DDA/OZ and FHFA HPI pin on a live underwrite${c("hud-qct")}${c("fhfa-hpi")}.`;
	return {
		text: [
			`${site.name} (${site.address}, ${site.municipality}) is a ${pack.acres.toFixed(2)}-acre ${site.zoning} position${c("ycpc")}${c("pasda-parcels")}. Scheme ${scheme.id.toUpperCase()} — ${scheme.name} — programs ${pack.tweaks.units} units at $${scheme.salePrice.toLocaleString()} ASP. Highest-and-best-use in the file ${scheme.irrKnown != null && scheme.irrKnown < 0 ? "rejects this scheme" : "supports the attached / as-of-right path"}${c("spartan-hbu")}${c("central-hbu")}${c("springwood-hbu")}${c("elm-comps")}${c("highland-tape")}.`,
			`Civil: average slope ${pack.slope.avgPct.toFixed(1)}%, net yield ${pack.netYieldAc.toFixed(2)} ac after flood/wetland/steep and SALDO${c("mpc")}${c("opensite-engine")}. Earthworks ${Math.round(earthworks.cutCy).toLocaleString()} cy cut / ${Math.round(earthworks.fillCy).toLocaleString()} cy fill ($${Math.round(earthworks.cost).toLocaleString()})${c("civil-2026")}. NRCS CN ${hydro.cnPre} pre → ${hydro.cnPost} post${c("tr55")}${c("ssurgo")}; 100-year detention ${Math.round(hydro.detentionCy).toLocaleString()} cy using York Atlas 14 depths${c("atlas14")}. Street takeoff ${Math.round(civil.streetLf).toLocaleString()} lf. Civil package $${Math.round(civil.total).toLocaleString()}.`,
			`Market analog (not a licensed Zonda/MetroStudy pull)${c("market-analog")}: ${market.monthsSupply.toFixed(1)} months supply, county attached ~${market.countyAttachedMo}/mo versus project ${market.projectMo.toFixed(1)}/mo and a ${market.selloutMo.toFixed(0)}-month sellout. ${macro?.mortgage30 != null ? `30-year mortgage ${macro.mortgage30.toFixed(2)}% (${macro.mortgage30Source === "fred" ? "FRED" : "Freddie PMMS"})${c("fred")}${c("freddie-pmms")}.` : `FRED 30-year pins when the tape is reachable${c("fred")}.`}${macro?.mhShipments != null ? ` Manufactured-home shipments ${macro.mhShipments.toFixed(1)}k (FRED SHTSAUS)${c("fred")}.` : ""}${macro?.yorkDom != null ? ` York-Hanover median DOM ${macro.yorkDom.toFixed(0)} days${c("fred")}.` : ""} ${hud} Composite risk ${risk.score}/100${c("fema-nfhl")}${c("fema-msc")}${c("nwi")}. ${risk.flags[0] ?? "No fatal environmental flag at the pin."}${live?.femaMsc?.penetrationSfha != null ? ` County SFHA NFIP take-up ${live.femaMsc.penetrationSfha.toFixed(0)}%${c("fema-msc")}.` : ""} PUDB is an annual GSE tape, not a live API${c("fhfa-pudb")}.`,
			`Verdict: ${risk.verdict}. IRR ${fin.irr.toFixed(1)}%, NPV $${Math.round(fin.npv).toLocaleString()}, margin ${fin.margin.toFixed(1)}%. Next: ${risk.verdict === "NO-GO" ? "kill or re-program; do not spend on SALDO." : "YCPC sketch-plan path, wetland delineation if flagged, and a civil 30% based on these volumes."}${c("ycpc")} Open PASDA identify on the PA Map to replace desk assumptions with live layers${c("pasda")}.`
		].join("\n\n"),
		sources
	};
}
function Diligence() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiligenceDesk, {});
}
var SplitComponent = Diligence;
//#endregion
export { SplitComponent as component };

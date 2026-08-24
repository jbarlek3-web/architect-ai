import { i as __toESM } from "../_runtime.mjs";
import { r as money } from "./lib-CSI1TIIU.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as siteFromParcel } from "./diligence-D33fAJiy.mjs";
import { p as usePaLookup, r as __exportAll, y as enrichParcel } from "./router-Cz4Z4B9v.mjs";
import { d as useAppState, i as Icon, n as Chip } from "./router-Cz4Z4B9v2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/map-Djnqsb5M.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_LAYERS = {
	imagery: true,
	topo: false,
	naip: false,
	terrain: true,
	parcels: true,
	zoning: true,
	hydro: true,
	soils: false,
	flood: true,
	roads: true,
	rails: true,
	municipalities: true
};
/** Bump when PaMap overlay contract changes so the dynamic import cannot keep a stale scene. */
var MAP_SCENE_REV = "view-export-v4";
function MapStage(props) {
	const [Map, setMap] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./PaMap-BembHHbp.mjs").then((m) => {
			if (live) setMap(() => m.PaMap);
		});
		return () => {
			live = false;
		};
	}, []);
	if (!Map) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-0 grid place-items-center bg-surface-container-lowest font-mono text-xs text-on-surface-variant",
		children: "Loading 3D map…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map, { ...props }, MAP_SCENE_REV);
}
function ParcelToast({ hit, onClose, onUnderwrite }) {
	const nav = useNavigate();
	const { addCustomSite, setMapHit } = useAppState();
	const p = hit.parcel;
	const z = hit.zoning;
	const intel = enrichParcel(hit);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-auto glass-heavy rounded-xl w-full shadow-2xl animate-fade-up overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-3 border-b border-hairline flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-xs uppercase tracking-widest text-tertiary-fixed",
							children: "Live parcel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold leading-tight truncate",
							children: p.address ?? p.pin ?? "Unmatched point"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-on-surface-variant truncate",
							children: [
								hit.jurisdiction.municipality ?? "—",
								" · ",
								hit.jurisdiction.county ?? "PA"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "p-2 min-h-11 min-w-11 text-on-surface-variant hover:text-on-surface",
					onClick: onClose,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "close" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-3 space-y-2 max-h-72 overflow-y-auto custom-scroll",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-1.5",
						children: [
							z.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "blue",
								children: z.name
							}) : null,
							p.classCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: p.classCode }) : null,
							hit.flood.sfha ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
								tone: "blue",
								children: ["SFHA ", hit.flood.zone]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "green",
								children: "Not SFHA"
							}),
							hit.wetlands.present ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: "Wetland" }) : null,
							p.cleanGreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "green",
								children: "Clean & Green"
							}) : null,
							intel.deal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
								tone: "green",
								children: ["Pipeline ", intel.deal.id]
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: intel.screens.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
							tone: s.result === "pass" ? "green" : s.result === "fail" ? "neutral" : "blue",
							children: [
								s.label,
								" ",
								s.result
							]
						}, s.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid grid-cols-2 gap-x-3 gap-y-1 text-xs font-mono",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "PIN"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right truncate",
								children: p.pin ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Owner"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right truncate",
								children: p.owner ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Acres / SF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "text-right",
								children: [
									p.acres != null ? p.acres.toFixed(3) : "—",
									" / ",
									p.lotSf ? p.lotSf.toLocaleString() : "—"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Assessed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: p.assessed != null ? money(p.assessed) : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Last sale"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "text-right",
								children: [
									p.salePrice != null ? money(p.salePrice) : "—",
									" ",
									p.saleDate ? ` · ${p.saleDate}` : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Year / stories"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "text-right",
								children: [
									p.yearBuilt ?? "—",
									" / ",
									p.stories ?? "—"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Setbacks F / S"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "text-right",
								children: [
									z.minFrontFt != null ? `${z.minFrontFt}′` : "—",
									" / ",
									z.minSideFt != null ? `${z.minSideFt}′` : "—"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Max height"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: z.maxHeightFt != null ? `${z.maxHeightFt}′` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Min lot"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: z.minLotSf != null ? `${z.minLotSf.toLocaleString()} sf` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "Soil"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: hit.soils.musym ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "School"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right truncate",
								children: hit.jurisdiction.schoolDistrict ?? p.school ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "USGS elev"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: hit.elevFt != null ? `${hit.elevFt.toFixed(1)} ft` : "—"
							}),
							hit.nlcdClass ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "NLCD"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right truncate",
								children: hit.nlcdClass
							})] }) : null,
							hit.hucName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-on-surface-variant",
								children: "HUC12"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right truncate",
								children: hit.hucName
							})] }) : null
						]
					}),
					intel.office ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-hairline bg-surface-container-lowest/50 p-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono uppercase tracking-wider text-on-surface-variant mb-1",
								children: "Planning office"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: intel.office.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: intel.office.url,
									target: "_blank",
									rel: "noreferrer",
									className: "text-secondary hover:underline",
									children: intel.office.dept
								}) : intel.office.dept
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-on-surface-variant",
								children: [
									intel.office.officer ?? "—",
									" · ",
									intel.office.phone
								]
							}),
							intel.office.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-on-surface-variant truncate",
								children: intel.office.email
							}) : null,
							intel.muni?.gap ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-on-surface-variant mt-1",
								children: "York munis missing from Drive CSV — setbacks from YCPC GIS."
							}) : null
						]
					}) : null,
					intel.deal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-hairline p-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono uppercase tracking-wider text-tertiary mb-1",
								children: "Live pipeline"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								intel.deal.hbu,
								" · IRR ",
								intel.deal.irr != null ? `${intel.deal.irr}%` : "—"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-on-surface-variant mt-1",
								children: intel.deal.note
							})
						]
					}) : null,
					intel.screens.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-on-surface-variant",
						children: [
							s.label,
							": ",
							s.note
						]
					}, `${s.id}-n`)),
					z.uses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-on-surface-variant",
						children: ["Uses: ", z.uses.join(" · ")]
					}) : null,
					hit.flags.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-error flex gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "warning",
								size: 14
							}),
							" ",
							f
						]
					}, f)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-on-surface-variant",
						children: [
							"Layer:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: /ycpc|york county/i.test(hit.source) ? "https://www.ycpc.org/" : "https://www.pasda.psu.edu/",
								target: "_blank",
								rel: "noreferrer",
								className: "text-secondary hover:underline",
								children: hit.source
							}),
							hit.mscHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: hit.mscHref,
								target: "_blank",
								rel: "noreferrer",
								className: "text-secondary hover:underline",
								children: "FEMA MSC"
							})] }) : null,
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `https://earthexplorer.usgs.gov/#map/15/${hit.lat.toFixed(5)}/${hit.lng.toFixed(5)}`,
								target: "_blank",
								rel: "noreferrer",
								className: "text-secondary hover:underline",
								children: "EarthExplorer"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-3 border-t border-hairline space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => {
						const site = siteFromParcel(hit);
						addCustomSite(site);
						setMapHit(hit);
						nav({ to: "/diligence" });
					},
					className: "w-full min-h-11 bg-secondary-container text-on-secondary-container font-mono text-xs rounded-lg",
					children: "Add to DD & Risk"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onUnderwrite,
					className: "w-full min-h-11 border border-hairline font-mono text-xs rounded-lg text-on-surface",
					children: "Run full PASDA / HUD underwrite"
				})]
			})
		]
	});
}
var LAYER_META = [
	{
		key: "imagery",
		label: "Imagery"
	},
	{
		key: "topo",
		label: "USGS topo"
	},
	{
		key: "naip",
		label: "NAIP"
	},
	{
		key: "terrain",
		label: "Terrain"
	},
	{
		key: "parcels",
		label: "Parcels"
	},
	{
		key: "zoning",
		label: "Zoning"
	},
	{
		key: "roads",
		label: "Roads"
	},
	{
		key: "rails",
		label: "Rail"
	},
	{
		key: "hydro",
		label: "Hydro"
	},
	{
		key: "flood",
		label: "Flood"
	},
	{
		key: "soils",
		label: "Soils"
	},
	{
		key: "municipalities",
		label: "Boundaries"
	}
];
function PaMapView() {
	const nav = useNavigate();
	const lookup = usePaLookup();
	const { lookupBusy, mapFocus, setOverlay } = useAppState();
	const [layers, setLayers] = (0, import_react.useState)(DEFAULT_LAYERS);
	const [hit, setHit] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [cacheLine, setCacheLine] = (0, import_react.useState)("warming tile cache");
	const lat = hit?.lat ?? mapFocus?.lat ?? 39.9546;
	const lng = hit?.lng ?? mapFocus?.lng ?? -76.751;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapStage, {
			layers,
			onIdentify: setHit,
			onBusy: setBusy,
			onCache: setCacheLine
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none absolute inset-0 z-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute top-3 left-3 md:top-5 md:left-5 flex flex-wrap gap-2 pointer-events-auto max-w-[min(100%,42rem)] pr-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "glass-panel rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest text-tertiary",
							children: "Pennsylvania 3D · York live"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOverlay("library"),
							className: "glass-panel rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest text-on-surface-variant pointer-events-auto min-h-11",
							children: "Zoning library"
						}),
						(busy || lookupBusy) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "glass-panel rounded-full px-3 py-2 font-mono text-xs text-secondary",
							children: "Querying layers…"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-3 right-3 md:top-5 md:right-5 pointer-events-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel rounded-lg px-3 py-2 font-mono text-xs text-on-surface-variant text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							lat.toFixed(4),
							"° N · ",
							Math.abs(lng).toFixed(4),
							"° W"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-tertiary uppercase tracking-widest mt-0.5",
							children: cacheLine
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-3 left-3 md:bottom-5 md:left-5 pointer-events-auto max-w-[min(100%,28rem)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel rounded-xl p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-1",
								children: "Datasets"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-on-surface-variant mb-2 leading-snug",
								children: "Vectors are outlines so satellite stays visible. Click a lot to pin it on DD & Risk."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: LAYER_META.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setLayers((prev) => ({
										...prev,
										[l.key]: !prev[l.key]
									})),
									className: `px-3 py-2 rounded-full text-xs font-mono min-h-11 border ${layers[l.key] ? "bg-secondary-container text-on-secondary-container border-secondary-container" : "border-hairline text-on-surface-variant"}`,
									children: l.label
								}, l.key))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-3 right-3 md:bottom-5 md:right-5 pointer-events-auto w-[min(100%,22rem)]",
					children: hit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParcelToast, {
						hit,
						onClose: () => setHit(null),
						onUnderwrite: () => {
							const q = hit.parcel.address ? `${hit.parcel.address}, ${hit.jurisdiction.municipality ?? "York"}, PA` : "";
							if (q.length > 8) lookup(q);
							else nav({ to: "/feasibility" });
						}
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "glass-panel rounded-full px-4 py-2 font-mono text-xs text-on-surface-variant",
						children: "Click a lot — PIN, zoning, setbacks, add to DD"
					})
				})
			]
		})]
	});
}
var map_exports = /* @__PURE__ */ __exportAll({ component: () => SplitComponent });
var SplitComponent = PaMapView;
//#endregion
export { DEFAULT_LAYERS as n, map_exports as t };

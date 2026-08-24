import { o as pct, r as money } from "./lib-CSI1TIIU.mjs";
import { a as require_jsx_runtime } from "../react-vendor+[...].mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as PIPELINE, d as useAppState, f as viewForAsset, i as Icon, m as KNOWLEDGE_DEALS, n as Chip, o as Panel, u as pathForView } from "./router-Cz4Z4B9v2.mjs";
import { t as WorldStage } from "./WorldStage-TsLGalbY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/operations-DXOWU3XM.js
var import_jsx_runtime = require_jsx_runtime();
function Operations() {
	const nav = useNavigate();
	const { gis, explorerMode, setSelectedId, setMapFocus } = useAppState();
	const value = PIPELINE.reduce((s, d) => s + d.value, 0);
	const occupied = PIPELINE.filter((d) => d.kind === "multifamily");
	const occ = occupied.reduce((s, d) => s + d.occupancy, 0) / occupied.length;
	const health = PIPELINE.reduce((s, d) => s + d.health, 0) / PIPELINE.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldStage, {
			view: "operations",
			selected: null,
			onSelect: () => {},
			gis,
			precision: explorerMode === "precision"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 z-20 p-4 md:p-8 overflow-y-auto custom-scroll pointer-events-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto max-w-6xl mx-auto space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-widest text-secondary",
							children: "Operations"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl font-bold",
							children: "Portfolio command"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
							tone: "live",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse" }), " LIVE"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
						children: [
							{
								label: "Portfolio value",
								value: money(value, true),
								icon: "landmark"
							},
							{
								label: "Occupancy",
								value: pct(occ, 0),
								icon: "building"
							},
							{
								label: "Portfolio health",
								value: pct(health, 0),
								icon: "heart"
							},
							{
								label: "Active deals",
								value: String(PIPELINE.length),
								icon: "analytics"
							}
						].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							className: "p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-on-surface-variant text-xs uppercase tracking-wider font-mono mb-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										name: k.icon,
										size: 16
									}),
									" ",
									k.label
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-2xl",
								children: k.value
							})]
						}, k.label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-3 border-b border-hairline font-mono text-xs uppercase tracking-wider",
							children: "Deal pipeline"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "text-on-surface-variant font-mono text-xs uppercase",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-left px-4 py-2 font-medium",
											children: "Asset"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-left px-4 py-2 font-medium",
											children: "Stage"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-right px-4 py-2 font-medium",
											children: "Value"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-right px-4 py-2 font-medium hidden md:table-cell",
											children: "Yield"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-right px-4 py-2 font-medium hidden md:table-cell",
											children: "Health"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: PIPELINE.map((deal) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-hairline hover:bg-on-surface/5 cursor-pointer",
									onClick: () => {
										if (deal.id === "central" || deal.id === "elm" || deal.id === "highland") {
											setSelectedId(deal.id);
											nav({ to: pathForView(viewForAsset(deal.id)) });
											return;
										}
										const live = KNOWLEDGE_DEALS.find((d) => d.id === deal.id);
										if (live) {
											setMapFocus({
												lat: live.lat,
												lng: live.lng
											});
											nav({ to: "/map" });
										}
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-4 py-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium",
												children: deal.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-on-surface-variant capitalize",
												children: deal.kind
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												tone: deal.stage === "Closed" ? "green" : "blue",
												children: deal.stage
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-right font-mono",
											children: money(deal.value, true)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-right font-mono hidden md:table-cell",
											children: deal.yield ? pct(deal.yield, 2) : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-right hidden md:table-cell",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "inline-flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-16 h-1.5 bg-surface-container-highest rounded-full overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-full bg-tertiary",
														style: { width: `${deal.health}%` }
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-xs",
													children: deal.health
												})]
											})
										})
									]
								}, deal.id)) })]
							})
						})]
					})
				]
			})
		})]
	});
}
var SplitComponent = Operations;
//#endregion
export { SplitComponent as component };

import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as looksLikePaAddress, p as usePaLookup } from "./router-Cz4Z4B9v.mjs";
import { _ as ASSET_LIST, d as useAppState, f as viewForAsset, i as Icon, u as pathForView, y as INTENTS } from "./router-Cz4Z4B9v2.mjs";
import { t as WorldStage } from "./WorldStage-TsLGalbY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DpTDEfQQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const nav = useNavigate();
	const { gis, explorerMode, selectedId, setSelectedId, setOverlay } = useAppState();
	const [q, setQ] = (0, import_react.useState)("");
	const lookup = usePaLookup();
	function go(query) {
		const trimmed = query.trim();
		const hit = ASSET_LIST.find((a) => [
			a.name,
			a.address,
			a.district
		].join(" ").toLowerCase().includes(trimmed.toLowerCase()));
		if (hit) {
			setSelectedId(hit.id);
			nav({ to: pathForView(viewForAsset(hit.id)) });
			return;
		}
		if (looksLikePaAddress(trimmed)) {
			lookup(trimmed);
			return;
		}
		setOverlay("search");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldStage, {
			view: "home",
			selected: selectedId,
			onSelect: (id) => {
				setSelectedId(id);
				nav({ to: pathForView(viewForAsset(id)) });
			},
			gis,
			precision: explorerMode === "precision"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-heavy pointer-events-auto p-6 md:p-10 rounded-2xl w-full max-w-4xl border border-hairline animate-fade-up",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl md:text-5xl font-bold mb-3",
							children: "What are you trying to solve?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-on-surface-variant max-w-2xl mx-auto",
							children: "Select an objective, or type a Pennsylvania street address to underwrite from PASDA, FEMA MSC, USGS 3DEP, HUD GIS, FHFA, and FRED."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",
						children: INTENTS.map((intent) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								if (intent.id === "library") {
									setOverlay("library");
									return;
								}
								nav({ to: pathForView(intent.view) });
							},
							className: `group glass-panel rounded-xl p-5 flex flex-col items-start gap-4 text-left hover:border-secondary-container border border-hairline transition-colors min-h-11 ${intent.id === "help" ? "bg-secondary-container/10" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-lg bg-surface-container-highest/80 flex items-center justify-center border border-hairline group-hover:bg-secondary-container/20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: intent.icon,
									className: "text-on-surface-variant group-hover:text-secondary-container"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: intent.label
							})]
						}, intent.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						className: "mt-8 pt-6 border-t border-hairline",
						onSubmit: (e) => {
							e.preventDefault();
							go(q);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative max-w-xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "search",
								className: "absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: q,
								onChange: (e) => setQ(e.target.value),
								className: "w-full bg-surface-container-lowest/40 border border-hairline rounded-lg py-4 pl-12 pr-4 outline-none focus:border-secondary-container text-on-surface",
								placeholder: "PA address — e.g. 508 Main St, Harrisburg, PA 17101"
							})]
						})
					})
				]
			})
		})]
	});
}
var SplitComponent = Home;
//#endregion
export { SplitComponent as component };

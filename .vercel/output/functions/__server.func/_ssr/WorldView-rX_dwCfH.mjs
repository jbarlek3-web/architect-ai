import { i as __toESM } from "../_runtime.mjs";
import { a as multifamilyModel, n as landModel, o as pct, r as money, s as residentialModel } from "./lib-CSI1TIIU.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as siteFromReport } from "./diligence-D33fAJiy.mjs";
import { b as LAND, d as useAppState, f as viewForAsset, i as Icon, n as Chip, o as Panel, r as GhostButton, s as PrimaryButton, u as pathForView, w as RESIDENTIAL, x as MULTIFAMILY } from "./router-Cz4Z4B9v2.mjs";
import { t as WorldStage } from "./WorldStage-TsLGalbY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/WorldView-rX_dwCfH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LandPanel() {
	const { analysisTick, liveReport } = useAppState();
	const nav = useNavigate();
	const lotSf = liveReport?.parcel.lotSf || LAND.lotSf;
	const model = (0, import_react.useMemo)(() => landModel({
		lotSf,
		stories: LAND.stories,
		sfha: liveReport?.flood.sfha,
		wetlands: liveReport?.wetlands.present,
		mined: liveReport?.mining.underground
	}), [
		analysisTick,
		lotSf,
		liveReport
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-20 p-4 md:p-10 grid grid-cols-12 gap-6 items-start overflow-y-auto custom-scroll",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-auto col-span-12 lg:col-span-4 flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "p-5 ",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-xl font-semibold flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "pin",
								className: "text-secondary-container"
							}), "Parcel Intelligence"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
							tone: "live",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse" }), " LIVE"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant",
						children: "Address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-lg mb-4",
						children: liveReport?.matchedAddress ?? "1205 N. Central Ave"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-surface-container-lowest/50 p-3 rounded-lg border border-hairline",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-on-surface-variant mb-1",
									children: "Lot Dimensions"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono",
									children: liveReport?.parcel.lotSf ? `${liveReport.parcel.lotSf.toLocaleString()} sf` : `${LAND.lotW}′ × ${LAND.lotD}′`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-on-surface-variant mt-1",
									children: liveReport?.parcel.pin ? `PIN ${liveReport.parcel.pin}` : `${LAND.lotSf.toLocaleString()} sq ft`
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-surface-container-lowest/50 p-3 rounded-lg border border-hairline",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-on-surface-variant mb-1",
									children: "Zoning"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-secondary-container",
									children: LAND.zoningName.startsWith("Multi") ? "R-3" : LAND.zoningName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-on-surface-variant mt-1 truncate",
									children: LAND.zoningName
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 font-mono text-xs uppercase tracking-wider text-on-surface-variant",
						children: "Development Constraints"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex justify-between bg-surface-container-lowest/50 p-2 rounded border border-hairline text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Setbacks" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-on-surface-variant",
							children: [
								LAND.setbacks.f,
								"′ F | ",
								LAND.setbacks.r,
								"′ R | ",
								LAND.setbacks.s,
								"′ S"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex justify-between bg-surface-container-lowest/50 p-2 rounded border border-hairline text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Max Height" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-on-surface-variant",
							children: [
								LAND.maxHeight,
								"′ (",
								LAND.stories,
								" Stories)"
							]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "p-4 border-l-4 border-l-error",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "warning",
						className: "text-error"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-sm mb-1",
						children: "Identified Constraints"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm text-on-surface-variant",
						children: LAND.constraint
					})] })]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-auto col-span-12 lg:col-span-4 lg:col-start-9 flex flex-col gap-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-xl font-semibold flex items-center gap-2 mb-5 pb-4 border-b border-hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "compass",
							className: "text-secondary-container"
						}), "HBU Analysis"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-tertiary-container/30 border border-tertiary-fixed/30 rounded-lg flex items-center gap-4 mb-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-full bg-tertiary-fixed/20 flex items-center justify-center text-tertiary-fixed",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "check",
								size: 28
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-xs uppercase tracking-wider text-tertiary-fixed mb-1",
							children: "Preliminary Feasibility"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-xl",
							children: LAND.verdict
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant",
						children: "Recommended Use"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-lg mb-4",
						children: LAND.hbu
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant",
						children: "Potential Buildability"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline gap-2 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-5xl font-bold",
							children: model.buildable.toLocaleString()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-on-surface-variant",
							children: "total sq ft"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
						onClick: () => nav({ to: "/diligence" }),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "play",
							size: 18
						}), " Run Full Feasibility"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GhostButton, {
						className: "mt-3",
						onClick: () => window.print(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "pdf",
							size: 18
						}), " Export PDF"]
					})
				]
			})
		})]
	});
}
function ResidentialPanel() {
	const nav = useNavigate();
	const { setOverlay } = useAppState();
	const [arv, setArv] = (0, import_react.useState)(RESIDENTIAL.arv);
	const [materials, setMaterials] = (0, import_react.useState)(RESIDENTIAL.materials);
	const [labor, setLabor] = (0, import_react.useState)(RESIDENTIAL.labor);
	const m = residentialModel({
		arv,
		materials,
		labor
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-0 z-20 flex items-start md:items-center justify-end p-4 md:p-10 overflow-y-auto custom-scroll",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			heavy: true,
			className: "pointer-events-auto w-full max-w-[480px] p-6 animate-fade-up",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between items-start mb-5 pb-4 border-b border-hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "green",
								children: "Zoning: R1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: "SFR" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl font-bold tracking-tight",
							children: "1428 Elm Street"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs text-on-surface-variant mt-1 flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "pin",
								size: 14
							}), " Northwest District, Block 4A"]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "text-on-surface-variant hover:text-primary",
						onClick: () => nav({ to: "/explore" }),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "close" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-surface-container-low/50 border border-hairline rounded-lg p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-1",
							children: "Est. ARV"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl text-secondary",
							children: money(arv)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-surface-container-low/50 border border-hairline rounded-lg p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-1",
							children: "Calculated MAO"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl",
							children: money(m.mao)
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 mb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs text-on-surface-variant",
							children: [
								"ARV ",
								money(arv),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "w-full mt-1",
									type: "range",
									min: 65e4,
									max: 98e4,
									step: 5e3,
									value: arv,
									onChange: (e) => setArv(Number(e.target.value))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs text-on-surface-variant",
							children: [
								"Materials ",
								money(materials),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "w-full mt-1",
									type: "range",
									min: 2e4,
									max: 9e4,
									step: 1e3,
									value: materials,
									onChange: (e) => setMaterials(Number(e.target.value))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs text-on-surface-variant",
							children: [
								"Labor ",
								money(labor),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "w-full mt-1",
									type: "range",
									min: 3e4,
									max: 12e4,
									step: 1e3,
									value: labor,
									onChange: (e) => setLabor(Number(e.target.value))
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-surface-container-low/30 border border-hairline rounded-lg p-4 mb-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "font-mono text-sm mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "activity",
								size: 16,
								className: "text-secondary"
							}), " Investor Margins"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-sm mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-on-surface-variant",
								children: "Projected ROI"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-tertiary",
								children: pct(m.roi)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full bg-surface-container h-1.5 rounded-full overflow-hidden mb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-tertiary h-full",
								style: { width: `${Math.min(100, m.roi * 4)}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-on-surface-variant",
								children: "Cash-on-Cash"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono",
								children: pct(m.coc)
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-surface-container-low/30 border border-hairline rounded-lg p-4 mb-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "font-mono text-sm mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "wrench",
								size: 16,
								className: "text-secondary"
							}), " Renovation Assumptions"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-on-surface-variant",
								children: "Materials"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono",
								children: money(materials)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-sm mt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-on-surface-variant",
								children: "Labor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono",
								children: money(labor)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-sm mt-2 pt-2 border-t border-hairline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-on-surface-variant",
								children: "Est. Timeline"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono",
								children: [m.weeks, " Weeks"]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-surface-container-low/30 border border-hairline rounded-lg p-4 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: "font-mono text-sm mb-3 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "landmark",
							size: 16,
							className: "text-secondary"
						}), " Comparable Sales"]
					}), RESIDENTIAL.comps.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center mb-3 last:mb-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm",
							children: c.address
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs text-on-surface-variant",
							children: [
								c.distance,
								" • ",
								c.beds
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono",
								children: money(c.price, true)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `font-mono text-xs ${c.status === "Sold" ? "text-tertiary" : "text-secondary"}`,
								children: [c.status, c.daysAgo ? ` (${c.daysAgo}d ago)` : ""]
							})]
						})]
					}, c.address))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
					onClick: () => setOverlay("underwriting"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "calculator",
						size: 18
					}), " Run Full Underwriting"]
				})
			]
		})
	});
}
function MultifamilyPanel() {
	const { setOverlay } = useAppState();
	const [rents, setRents] = (0, import_react.useState)(MULTIFAMILY.units.map((u) => u.proformaRent));
	const [hold, setHold] = (0, import_react.useState)(5);
	const units = MULTIFAMILY.units.map((u, i) => ({
		...u,
		proformaRent: rents[i]
	}));
	const m = multifamilyModel({
		acquisition: MULTIFAMILY.acquisition,
		units,
		vacancy: MULTIFAMILY.vacancy,
		opex: MULTIFAMILY.opex,
		holdYears: hold
	});
	const opexMax = Math.max(...MULTIFAMILY.opex.map((o) => o.amount));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-0 z-20 flex items-start justify-end p-4 md:p-10 overflow-y-auto custom-scroll",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "pointer-events-auto w-full max-w-[480px] overflow-hidden flex flex-col animate-fade-up",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 border-b border-hairline bg-surface-container-lowest/50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							tone: "blue",
							children: "Fourplex"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: "Zoning: R3" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-bold",
						children: "2844 Highland Ave"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-on-surface-variant flex items-center gap-1 mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "pin",
							size: 16
						}), " Small Multifamily District, Sector 4"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 space-y-7 overflow-y-auto custom-scroll max-h-[calc(100vh-220px)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-surface-container-lowest/70 rounded-lg p-3 border border-hairline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs uppercase text-on-surface-variant mb-1",
									children: "Acquisition"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-bold",
									children: money(MULTIFAMILY.acquisition, true)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-surface-container-lowest/70 rounded-lg p-3 border border-hairline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs uppercase text-on-surface-variant mb-1",
									children: "Annual NOI"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-bold text-tertiary-fixed",
									children: money(m.noi, true)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-surface-container-lowest/70 rounded-lg p-3 border border-secondary-container/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs uppercase text-secondary mb-1",
									children: "Entry Cap"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-bold",
									children: pct(m.cap, 2)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-mono text-xs uppercase tracking-wider border-b border-hairline pb-2 mb-3 flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rent Analysis" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-secondary",
								children: "4 Units"
							})]
						}),
						units.map((u, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-xs font-mono mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-secondary" }),
										" ",
										u.count,
										"x ",
										u.label
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									money(u.currentRent),
									" → ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-tertiary-fixed",
										children: money(u.proformaRent)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-2",
										children: pct((u.proformaRent - u.currentRent) / u.currentRent * 100, 0)
									})
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "w-full",
								type: "range",
								min: u.currentRent,
								max: u.currentRent + 900,
								step: 25,
								value: rents[i],
								onChange: (e) => setRents((prev) => prev.map((v, idx) => idx === i ? Number(e.target.value) : v))
							})]
						}, u.label)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-surface-container-lowest/50 text-xs italic text-on-surface-variant px-2 py-2",
							children: ["Vacancy Assump. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "float-right text-error not-italic",
								children: "5.0% stabilized"
							})]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-mono text-xs uppercase tracking-wider border-b border-hairline pb-2 mb-3 flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Operating Expenses" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-on-surface-variant",
							children: [pct(m.opexRatio, 0), " Ratio"]
						})]
					}), MULTIFAMILY.opex.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center text-xs font-mono mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-on-surface-variant",
							children: line.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-24 h-1.5 bg-surface-container-highest rounded-full overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-primary/70",
									style: { width: `${line.amount / opexMax * 100}%` }
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-14 text-right",
								children: money(line.amount)
							})]
						})]
					}, line.label))] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-mono text-xs uppercase tracking-wider border-b border-hairline pb-2 mb-3",
						children: "Cash-Flow Projections"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [3, 5].map((y) => {
							const alt = multifamilyModel({
								acquisition: MULTIFAMILY.acquisition,
								units,
								vacancy: MULTIFAMILY.vacancy,
								opex: MULTIFAMILY.opex,
								holdYears: y
							});
							const active = hold === y;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setHold(y),
								className: `text-left rounded p-3 border ${active ? "border-secondary-container/50 bg-secondary-container/10" : "border-hairline bg-surface-container-lowest/50 hover:bg-black/40"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: `font-mono text-xs mb-2 ${active ? "text-secondary" : "text-on-surface-variant"}`,
										children: [
											y,
											"-Year Hold",
											y === 5 ? " (Optimum)" : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-display",
										children: ["IRR: ", pct(alt.irr)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-xs text-on-surface-variant mt-1",
										children: ["Exit Cap: ", pct(alt.exitCap, 2)]
									})
								]
							}, y);
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
							onClick: () => setOverlay("termsheet"),
							children: "Export Model"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
							onClick: () => setOverlay("termsheet"),
							children: "Generate Term Sheet"
						})]
					})
				]
			})]
		})
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between gap-4 text-sm py-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-on-surface-variant",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-mono text-right",
			children: value === null || value === void 0 || value === "" ? "—" : String(value)
		})]
	});
}
function PaReportPanel() {
	const nav = useNavigate();
	const { liveReport, lookupBusy, lookupError, setLiveReport, addCustomSite } = useAppState();
	if (lookupBusy) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "pointer-events-auto p-5 max-w-[520px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-secondary",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: "spinner",
				className: "animate-spin"
			}), " Querying PASDA, FEMA MSC, USGS, HUD, FRED"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-on-surface-variant mt-2",
			children: "Parcel, flood, QCT/DDA, LIHTC, FHA IIF, house-price index…"
		})]
	});
	if (lookupError) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "pointer-events-auto p-5 max-w-[520px] border-l-4 border-l-error",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-mono text-sm mb-1",
			children: "Lookup failed"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-on-surface-variant",
			children: lookupError
		})]
	});
	if (!liveReport) return null;
	const r = liveReport;
	const h = r.housing;
	const ok = r.sources.filter((s) => s.status === "ok").length;
	const hbu = landModel({
		lotSf: r.parcel.lotSf || LAND.lotSf,
		stories: LAND.stories,
		sfha: r.flood.sfha,
		wetlands: r.wetlands.present,
		mined: r.mining.underground
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		heavy: true,
		className: "pointer-events-auto w-full max-w-[520px] max-h-[calc(100vh-120px)] overflow-y-auto custom-scroll p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-xs uppercase tracking-widest text-tertiary-fixed mb-1",
						children: "Live Pennsylvania underwrite"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold leading-tight",
						children: r.matchedAddress
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-xs text-on-surface-variant mt-1",
						children: [
							r.lat.toFixed(5),
							"° N, ",
							Math.abs(r.lng).toFixed(5),
							"° W"
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "text-on-surface-variant hover:text-on-surface",
					onClick: () => setLiveReport(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "close" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2 mb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
						tone: "live",
						children: [ok, " live layers"]
					}),
					r.flood.sfha ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
						tone: "blue",
						children: ["SFHA ", r.flood.zone]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						tone: "green",
						children: "Not SFHA"
					}),
					r.usgs?.nlcdClass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: r.usgs.nlcdClass }) : null,
					r.femaMsc?.penetrationSfha != null && r.flood.sfha ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, { children: [
						"SFHA take-up ",
						r.femaMsc.penetrationSfha.toFixed(0),
						"%"
					] }) : null,
					h?.qct2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						tone: "blue",
						children: "QCT 2026"
					}) : null,
					h?.dda2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						tone: "blue",
						children: "DDA 2026"
					}) : null,
					h?.opportunityZone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						tone: "green",
						children: "Opportunity Zone"
					}) : null,
					h?.laiHtPct != null && h.laiHtPct >= 45 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, { children: [
						"H+T ",
						h.laiHtPct.toFixed(0),
						"%"
					] }) : null,
					r.wetlands.present ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: "Wetland" }) : null,
					r.mining.underground ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: "Mined" }) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => {
					const site = siteFromReport(r);
					addCustomSite(site);
					nav({ to: "/diligence" });
				},
				className: "w-full min-h-11 mb-4 bg-secondary-container text-on-secondary-container font-mono text-xs rounded-lg",
				children: "Add to DD & Risk"
			}),
			r.flags.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 space-y-1",
				children: r.flags.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs text-error flex gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "warning",
							size: 16
						}),
						" ",
						f
					]
				}, f))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-tertiary mb-4",
				children: "No SFHA, wetland, mine, tank, or well flags at this point."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "Parcel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "PIN",
							value: r.parcel.pin
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Lot area",
							value: r.parcel.lotSf ? `${r.parcel.lotSf.toLocaleString()} sf (${r.parcel.lotAcres} ac)` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Source / vintage",
							value: [r.parcel.source, r.parcel.date].filter(Boolean).join(" · ") || null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Owner (Philly DOR)",
							value: r.parcel.owner
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "Jurisdiction"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "County",
							value: r.jurisdiction.county
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Municipality",
							value: r.jurisdiction.municipality
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Class",
							value: r.jurisdiction.class
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "School district",
							value: r.jurisdiction.schoolDistrict
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Urban area",
							value: r.jurisdiction.urban ? "Yes" : "No"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "Site constraints"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "FEMA zone",
							value: r.flood.zone
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Zone subtype",
							value: r.flood.subtype
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Base flood elev.",
							value: r.flood.bfe
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Floodway",
							value: r.flood.floodway ? "Yes" : "No"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "FIRM panel",
							value: r.flood.firmPanel ? `${r.flood.firmPanel}${r.flood.firmEffective ? ` · eff ${r.flood.firmEffective}` : ""}` : null
						}),
						r.femaMsc?.communityName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "NFIP community",
							value: `${r.femaMsc.communityName}${r.femaMsc.nfipParticipating === false ? " · not participating" : r.femaMsc.nfipParticipating ? " · participating" : ""}${r.femaMsc.crsClass ? ` · CRS ${r.femaMsc.crsClass}` : ""}`
						}) : null,
						r.femaMsc?.penetrationSfha != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "County SFHA take-up",
							value: `${r.femaMsc.penetrationSfha.toFixed(1)}%${r.femaMsc.contractsSfha != null ? ` · ${r.femaMsc.contractsSfha} policies` : ""}`
						}) : null,
						r.femaMsc?.lomaCase ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "LOMA",
							value: r.femaMsc.lomaCase
						}) : null,
						r.femaMsc?.lomrCase ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "LOMR",
							value: r.femaMsc.lomrCase
						}) : null,
						r.flood.mscHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: r.flood.mscHref,
							target: "_blank",
							rel: "noreferrer",
							className: "text-xs text-secondary hover:underline min-h-11 inline-flex items-center",
							children: "Open FEMA Map Service Center"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Soil map unit",
							value: r.soils.musym
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Wetland",
							value: r.wetlands.present ? `${r.wetlands.type ?? r.wetlands.code}` : "None at point"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "DEP mined area",
							value: r.mining.underground ? "Yes" : "No"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Wells / tanks / oil-gas (150m)",
							value: `${r.mining.wellsNearby} / ${r.mining.tanksNearby} / ${r.mining.oilGasNearby}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "EJ area / MS4 / historic",
							value: `${r.environment.ejArea ? "EJ" : "—"} / ${r.environment.ms4 ? "MS4" : "—"} / ${r.environment.historic ? "Historic" : "—"}`
						})
					] }),
					r.usgs ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "USGS 3DEP · NLCD · EarthExplorer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "EPQS elevation",
							value: r.usgs.elevFt != null ? `${r.usgs.elevFt.toFixed(1)} ft (${r.usgs.elevM?.toFixed(1)} m)` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "1 m DEM / lidar",
							value: r.usgs.lidar1m ? r.usgs.productTitle ?? "Available" : "Not in the pin envelope"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "NLCD 2021",
							value: r.usgs.nlcdClass ? `${r.usgs.nlcdClass}${r.usgs.nlcdCode != null ? ` (${r.usgs.nlcdCode})` : ""}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "HUC12",
							value: r.usgs.hucName ? `${r.usgs.hucName}${r.usgs.huc12 ? ` · ${r.usgs.huc12}` : ""}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "NHD flowline",
							value: r.usgs.streamName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-3 mt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: r.usgs.earthExplorerHref,
								target: "_blank",
								rel: "noreferrer",
								className: "text-xs text-secondary hover:underline min-h-11 inline-flex items-center",
								children: "EarthExplorer at pin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: r.usgs.tnmHref,
								target: "_blank",
								rel: "noreferrer",
								className: "text-xs text-secondary hover:underline min-h-11 inline-flex items-center",
								children: "National Map downloader"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-on-surface-variant mt-1",
							children: "EarthExplorer is a bulk-scene catalog (account to download). Elevation, NLCD, and HUC12 above are live."
						})
					] }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "Tract risk (FEMA NRI)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Census tract",
							value: r.risk.tract
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Risk rating",
							value: r.risk.rating
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Risk score",
							value: r.risk.score !== null ? r.risk.score.toFixed(1) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Expected annual loss",
							value: r.risk.eal !== null ? money(r.risk.eal) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Building exposure",
							value: r.risk.buildingValue !== null ? money(r.risk.buildingValue, true) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Social vulnerability",
							value: r.risk.sovi
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Community resilience",
							value: r.risk.resilience
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Riverine flood / landslide / wildfire",
							value: [
								r.risk.riverineFlood,
								r.risk.landslide,
								r.risk.wildfire
							].filter(Boolean).join(" / ") || null
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "Modeled residual (from live lot)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Buildable sf (rule of thumb)",
							value: hbu.buildable.toLocaleString()
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "GDV @ $420/sf",
							value: money(hbu.gdv)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Hard cost @ $265/sf",
							value: money(hbu.hardCost)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Residual land value",
							value: money(hbu.residual)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-on-surface-variant mt-1",
							children: "Residual is haircut 15% in SFHA, 10% with wetlands, 30% on mined ground. Not a full HBU study."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "County market (data.pa.gov)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Median HH income",
							value: r.market.medianHouseholdIncome ? money(r.market.medianHouseholdIncome) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Per capita income",
							value: r.market.perCapitaIncome ? money(r.market.perCapitaIncome) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Poverty rate",
							value: r.market.povertyRate !== null ? pct(r.market.povertyRate) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "County population",
							value: r.market.countyPopulation?.toLocaleString()
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Vintage",
							value: r.market.year
						})
					] }),
					r.macro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "FRED / PMMS / SOFR"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "30-year mortgage",
							value: r.macro.mortgage30 != null ? `${r.macro.mortgage30.toFixed(2)}% · ${r.macro.mortgage30Source === "fred" ? "FRED" : "Freddie PMMS"}${r.macro.mortgage30Date ? ` · ${r.macro.mortgage30Date}` : ""}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "15-year / 5/1 ARM",
							value: [r.macro.mortgage15 != null ? `${r.macro.mortgage15.toFixed(2)}% 15-yr` : null, r.macro.mortgage5 != null ? `${r.macro.mortgage5.toFixed(2)}% ARM` : null].filter(Boolean).join(" · ") || null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Prime / SOFR",
							value: [r.macro.prime != null ? `${r.macro.prime.toFixed(2)}% prime` : null, r.macro.sofr != null ? `${r.macro.sofr.toFixed(2)}% SOFR` : null].filter(Boolean).join(" · ") || null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Housing starts (SAAR)",
							value: r.macro.housingStarts != null ? `${r.macro.housingStarts.toLocaleString()}k · ${r.macro.housingStartsDate}` : "FRED HOUST not in this session"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Permits / MH shipments",
							value: [r.macro.permits != null ? `Permits ${r.macro.permits.toLocaleString()}k` : null, r.macro.mhShipments != null ? `MH ${r.macro.mhShipments.toFixed(1)}k` : null].filter(Boolean).join(" · ") || null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Months' supply new homes",
							value: r.macro.monthsSupply != null ? `${r.macro.monthsSupply.toFixed(1)} · ${r.macro.monthsSupplyDate}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "PA / York unemployment",
							value: [r.macro.paUnemployment != null ? `${r.macro.paUnemployment.toFixed(1)}% PA` : null, r.macro.yorkUnemployment != null ? `${r.macro.yorkUnemployment.toFixed(1)}% York-Hanover` : null].filter(Boolean).join(" · ") || null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "York days on market",
							value: r.macro.yorkDom != null ? `${r.macro.yorkDom.toFixed(0)} days · ${r.macro.yorkDomDate}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-on-surface-variant mt-1",
							children: "FRED is canonical. If the CSV is blocked, the 30-year falls back to Freddie Mac PMMS (the same survey)."
						})
					] }) : null,
					h ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "HUD GIS · FHFA"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Census tract",
							value: h.tract
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "2026 QCT (LIHTC +30% basis)",
							value: h.qct2026 ? h.qctName ?? "Yes" : "No"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "2026 DDA",
							value: h.dda2026 ? [h.ddaType, h.ddaName].filter(Boolean).join(" · ") : "No"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Opportunity Zone",
							value: h.opportunityZone ? h.ozRural ? "Yes (rural)" : "Yes" : "No"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "FHA IIF (this tract)",
							value: h.fhaIifCount != null ? `${h.fhaIifCount.toLocaleString()} loans · UPB ${h.fhaUpbSum != null ? money(h.fhaUpbSum, true) : "—"}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Housing Choice Vouchers",
							value: h.hcvCount != null ? `${h.hcvCount.toLocaleString()}${h.hcvPct != null ? ` · ${h.hcvPct.toFixed(1)}% of units` : ""}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "LAI housing / transport / H+T",
							value: h.laiHtPct != null ? `${h.laiHousingPct?.toFixed(1)}% / ${h.laiTransportPct?.toFixed(1)}% / ${h.laiHtPct.toFixed(1)}%` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "LAI tract vs AMI",
							value: h.laiMedianIncome != null ? `${money(h.laiMedianIncome)} vs AMI ${h.laiAmi != null ? money(h.laiAmi) : "—"}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Renters / commute",
							value: h.laiRenterPct != null ? `${h.laiRenterPct.toFixed(0)}% renter${h.laiCommute != null ? ` · ${h.laiCommute.toFixed(0)} min` : ""}` : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "FHFA HPI",
							value: h.fhfa.index != null ? `${h.fhfa.metro} ${h.fhfa.period} idx ${h.fhfa.index.toFixed(1)}${h.fhfa.yoy != null ? ` · YoY ${h.fhfa.yoy.toFixed(1)}%` : ""}${h.fhfa.fiveYear != null ? ` · 5yr ${h.fhfa.fiveYear.toFixed(1)}%` : ""}` : null
						}),
						h.lihtcNearby.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-on-surface-variant mb-1",
								children: "LIHTC within ~2 miles"
							}), h.lihtcNearby.slice(0, 4).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-mono leading-5",
								children: [
									p.name,
									" · ",
									p.units ?? "—",
									" u",
									p.liUnits != null ? ` (${p.liUnits} LI)` : "",
									" · ",
									p.yearPis ?? "—",
									" · ",
									p.city ?? p.address
								]
							}, `${p.name}-${p.address}`))]
						}) : null,
						h.hudMfNearby.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-on-surface-variant mb-1",
								children: "HUD-insured multifamily within ~2 miles"
							}), h.hudMfNearby.slice(0, 4).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-mono leading-5",
								children: [
									p.name,
									" · ",
									p.units ?? "—",
									" u",
									p.assisted != null ? ` / ${p.assisted} assisted` : "",
									p.sec8 ? " · Sec. 8" : "",
									p.insured ? " · FHA insured" : ""
								]
							}, `${p.name}-${p.address}`))]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-on-surface-variant mt-2 leading-4",
							children: [
								"QCT / DDA / OZ / LIHTC / FHA IIF / LAI are live HUD GIS layers. FHFA HPI is the all-transactions metro series. The",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://www.fhfa.gov/data/pudb",
									target: "_blank",
									rel: "noreferrer",
									className: "text-secondary hover:underline",
									children: "FHFA Public Use Database"
								}),
								" ",
								"is an annual GSE loan tape (tract-level, ~100 MB) — not queried live."
							]
						})
					] }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs uppercase tracking-wider text-secondary mb-1",
							children: "Sources"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1",
							children: r.sources.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "text-xs font-mono flex justify-between gap-2 min-h-11 items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: s.url,
									target: "_blank",
									rel: "noreferrer",
									className: `truncate hover:underline ${s.status === "error" ? "text-error" : s.status === "ok" ? "text-tertiary" : "text-on-surface-variant"}`,
									children: [
										s.status === "ok" ? "●" : s.status === "error" ? "×" : "○",
										" ",
										s.label
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-on-surface-variant truncate",
									children: s.note
								})]
							}, s.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-on-surface-variant mt-3 leading-4",
							children: [
								"Address match uses the",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://geocoding.geo.census.gov/geocoder/",
									target: "_blank",
									rel: "noreferrer",
									className: "text-secondary hover:underline",
									children: "Census Bureau locator"
								}),
								" ",
								"so PASDA point queries can run. Parcel attributes statewide are PIN + geometry; assessed value is not in the PASDA parcel layer. Philly DOR fields appear only inside Philadelphia."
							]
						})
					] })
				]
			})
		]
	});
}
var DEFAULTS = {
	feasibility: "central",
	residential: "elm",
	multifamily: "highland"
};
function WorldView({ view }) {
	const nav = useNavigate();
	const { selectedId, setSelectedId, gis, explorerMode, liveReport, lookupBusy, lookupError } = useAppState();
	(0, import_react.useEffect)(() => {
		const fallback = DEFAULTS[view];
		if (fallback) setSelectedId(fallback);
	}, [view, setSelectedId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldStage, {
				view,
				selected: selectedId,
				onSelect: (id) => {
					setSelectedId(id);
					nav({ to: pathForView(viewForAsset(id)) });
				},
				gis,
				precision: explorerMode === "precision"
			}),
			liveReport || lookupBusy || lookupError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 z-30 p-4 md:p-8 flex items-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaReportPanel, {})
			}) : null,
			view === "explorer" && !liveReport ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-20 glass-panel rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider text-on-surface-variant",
				children: "Click a lit parcel — or search a Pennsylvania address"
			}) : null,
			view === "feasibility" && !liveReport ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LandPanel, {}) : null,
			view === "residential" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResidentialPanel, {}) : null,
			view === "multifamily" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultifamilyPanel, {}) : null
		]
	});
}
//#endregion
export { WorldView as t };

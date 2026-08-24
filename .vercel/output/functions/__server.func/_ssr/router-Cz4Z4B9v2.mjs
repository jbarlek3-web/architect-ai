import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { d as router_exports } from "./router-Cz4Z4B9v.mjs";
import { A as Cpu, B as Bell, C as House, D as FileDown, E as FileText, F as ChartLine, I as Calculator, L as Building2, M as ClipboardCheck, N as Circle, O as ExternalLink, P as CircleCheck, R as Bot, S as Landmark, T as HardHat, V as Activity, _ as MapPin, a as ShoppingBag, b as LayoutDashboard, c as Send, d as Plus, f as Play, g as Map, h as Menu, i as Tent, j as Compass, k as Droplets, l as Search, m as Mountain, n as Wrench, o as ShieldAlert, p as Phone, r as TriangleAlert, s as Settings, t as X, u as Route, v as LoaderCircle, w as HeartPulse, x as Layers, y as Library, z as BookOpen } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/data-O1-WDPe9.js
var ASSETS = {
	central: {
		id: "central",
		kind: "land",
		name: "1205 N. Central Ave",
		address: "1205 N. Central Ave",
		district: "Infill Lot District",
		zoning: "R-3",
		tags: ["Vacant", "Infill"],
		lat: 40.7128,
		lng: -74.006,
		world: [
			2,
			0,
			6
		],
		camera: {
			position: [
				22,
				16,
				28
			],
			target: [
				2,
				0,
				6
			]
		}
	},
	elm: {
		id: "elm",
		kind: "residential",
		name: "1428 Elm Street",
		address: "1428 Elm Street",
		district: "Northwest District, Block 4A",
		zoning: "R1",
		tags: ["SFR"],
		lat: 40.7141,
		lng: -74.0092,
		world: [
			36,
			0,
			-22
		],
		camera: {
			position: [
				50,
				14,
				-6
			],
			target: [
				36,
				2,
				-22
			]
		}
	},
	highland: {
		id: "highland",
		kind: "multifamily",
		name: "2844 Highland Ave",
		address: "2844 Highland Ave",
		district: "Small Multifamily District, Sector 4",
		zoning: "R3",
		tags: ["Fourplex"],
		lat: 40.7112,
		lng: -74.0034,
		world: [
			-30,
			0,
			26
		],
		camera: {
			position: [
				-8,
				18,
				46
			],
			target: [
				-30,
				3,
				26
			]
		}
	}
};
var LAND = {
	lotW: 40,
	lotD: 110,
	lotSf: 4400,
	zoningName: "Multifamily Medium Density",
	setbacks: {
		f: 20,
		r: 15,
		s: 5
	},
	maxHeight: 35,
	stories: 3,
	constraint: "Sewer line easement detected on West boundary. Requires 10′ clearance for new foundations.",
	hbu: "3-Unit Townhome Series",
	buildable: 3200,
	verdict: "Green Light"
};
var RESIDENTIAL = {
	arv: 845e3,
	materials: 45e3,
	labor: 65e3,
	comps: [{
		address: "1432 Elm St",
		distance: "0.1mi",
		beds: "3BD/2BA",
		price: 85e4,
		status: "Sold",
		daysAgo: 14
	}, {
		address: "1410 Oak Ave",
		distance: "0.3mi",
		beds: "4BD/2BA",
		price: 825e3,
		status: "Pending"
	}]
};
var MULTIFAMILY = {
	acquisition: 125e4,
	vacancy: .05,
	units: [{
		label: "2BR/1BA",
		count: 2,
		currentRent: 2400,
		proformaRent: 2850
	}, {
		label: "1BR/1BA",
		count: 2,
		currentRent: 1850,
		proformaRent: 2100
	}],
	opex: [
		{
			label: "Property Taxes",
			amount: 16500
		},
		{
			label: "Insurance",
			amount: 4200
		},
		{
			label: "Maintenance (5%)",
			amount: 4800
		},
		{
			label: "Management (6%)",
			amount: 5940
		},
		{
			label: "Utilities",
			amount: 2800
		}
	]
};
var PIPELINE = [
	{
		id: "central",
		name: "1205 N. Central Ave",
		kind: "land",
		stage: "Underwriting",
		value: 89e4,
		yield: 0,
		occupancy: 0,
		health: 82
	},
	{
		id: "elm",
		name: "1428 Elm Street",
		kind: "residential",
		stage: "LOI",
		value: 845e3,
		yield: 18.4,
		occupancy: 0,
		health: 88
	},
	{
		id: "highland",
		name: "2844 Highland Ave",
		kind: "multifamily",
		stage: "Diligence",
		value: 125e4,
		yield: 7.54,
		occupancy: 100,
		health: 91
	},
	{
		id: "spartan",
		name: "Springwood / Camp Betty Washington",
		kind: "land",
		stage: "Underwriting",
		value: 16772e4,
		yield: 36.46,
		occupancy: 0,
		health: 84
	},
	{
		id: "cedar",
		name: "88 Cedar Court",
		kind: "residential",
		stage: "Sourcing",
		value: 61e4,
		yield: 16.1,
		occupancy: 0,
		health: 64
	},
	{
		id: "mason",
		name: "410 Mason Row",
		kind: "multifamily",
		stage: "Closed",
		value: 218e4,
		yield: 6.9,
		occupancy: 94,
		health: 96
	}
];
var NOTIFICATIONS = [
	{
		id: "n-feeds",
		title: "FRED · FEMA MSC · USGS 3DEP",
		body: "Desk now pins FRED/PMMS mortgage tape, official NFHL FIRM panels + MSC search, and USGS EPQS elevation. EarthExplorer stays a bulk-scene portal.",
		time: "now",
		unread: true,
		href: "diligence"
	},
	{
		id: "n0",
		title: "HUD GIS · FHFA on underwrite",
		body: "Address lookup now pins 2026 QCT/DDA, Opportunity Zones, LIHTC, FHA IIF, LAI, and FHFA HPI. PUDB stays an annual GSE tape — not a live API.",
		time: "now",
		unread: true,
		href: "diligence"
	},
	{
		id: "n1",
		title: "Spartan HBU pinned",
		body: "York Twp 116.87 ac assemblage — townhome HBU IRR 36.46%. Mixed-use fails.",
		time: "now",
		unread: true,
		href: "map"
	},
	{
		id: "n2",
		title: "Comp closed on Elm",
		body: "1432 Elm St sold at $850k — 14 days ago. ARV support holds.",
		time: "12m",
		unread: true,
		href: "residential"
	},
	{
		id: "n3",
		title: "Highland rent survey",
		body: "2BR asking rents in Sector 4 moved +2.1% this week.",
		time: "1h",
		unread: true,
		href: "multifamily"
	},
	{
		id: "n4",
		title: "Easement flag",
		body: "West sewer easement still constrains foundation at Central Ave.",
		time: "3h",
		unread: false,
		href: "feasibility"
	}
];
var INTENTS = [
	{
		id: "property",
		label: "I have a property",
		icon: "landmark",
		view: "residential"
	},
	{
		id: "buy",
		label: "I'm looking at buying",
		icon: "shopping-bag",
		view: "explorer"
	},
	{
		id: "pa-map",
		label: "3D map of Pennsylvania",
		icon: "map",
		view: "map"
	},
	{
		id: "library",
		label: "Zoning & buy-box library",
		icon: "library",
		view: "operations"
	},
	{
		id: "land",
		label: "I have land",
		icon: "mountain",
		view: "feasibility"
	},
	{
		id: "develop",
		label: "I'm developing land",
		icon: "hard-hat",
		view: "feasibility"
	},
	{
		id: "dd",
		label: "I need due diligence",
		icon: "clipboard-check",
		view: "diligence"
	},
	{
		id: "uw",
		label: "I need help underwriting",
		icon: "calculator",
		view: "multifamily"
	},
	{
		id: "audit",
		label: "Audit my operation",
		icon: "activity",
		view: "operations"
	},
	{
		id: "ai",
		label: "I want to implement AI",
		icon: "cpu",
		view: "concierge"
	},
	{
		id: "help",
		label: "Help me figure it out",
		icon: "compass",
		view: "concierge"
	}
];
var EXPLORER_CAMERA = {
	position: [
		58,
		38,
		58
	],
	target: [
		0,
		2,
		0
	]
};
var OPERATIONS_CAMERA = {
	position: [
		8,
		72,
		88
	],
	target: [
		0,
		0,
		0
	]
};
var ASSET_LIST = Object.values(ASSETS);
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/pipeline-CoIv7sxK.js
var KNOWLEDGE_DEALS = [{
	id: "spartan",
	name: "Springwood / Camp Betty Washington",
	kind: "land",
	stage: "Underwriting",
	value: 16772e4,
	yield: 36.46,
	occupancy: 0,
	health: 84,
	lat: 39.9328,
	lng: -76.682,
	owner: "SPARTAN ASSET LLC",
	municipality: "York Township",
	county: "York",
	acres: 116.87,
	zoning: "RH / MRC",
	pins: [
		"54000IJ026300",
		"54000IJ0263B0",
		"54000IJ0264C0",
		"54000IJ026900",
		"54000IJ026500",
		"54000IJ026600",
		"54000II0026A0",
		"54000II002600"
	],
	hbu: "550 high-end townhomes",
	irr: 36.46,
	note: "Scenario 1 townhomes IRR 36.46% / NPV $12.64M is HBU. Mixed-use lifestyle center IRR −5.97% is not feasible. 8-parcel assemblage, 69.60 ac RH core (PIN 54000IJ026300)."
}, {
	id: "springwood-lot",
	name: "2605 Springwood Road",
	kind: "land",
	stage: "Sourcing",
	value: 0,
	yield: 0,
	occupancy: 0,
	health: 62,
	lat: 39.9284,
	lng: -76.6768,
	owner: "—",
	municipality: "York Township",
	county: "York",
	acres: 7.36,
	zoning: "—",
	pins: [],
	hbu: "See Notion HBU memo (7.36 ac)",
	irr: null,
	note: "Separate 7.36 ac memo on Springwood Road — not part of the 116.87 ac Spartan assemblage."
}];
function matchDealByPin(pin) {
	if (!pin) return null;
	const n = pin.replace(/\s+/g, "").toUpperCase();
	return KNOWLEDGE_DEALS.find((d) => d.pins.some((p) => p.replace(/\s+/g, "").toUpperCase() === n)) ?? null;
}
var GLAMPING_COMPS = [
	{
		name: "Conewago Glamp and Paddle",
		place: "Dover, PA",
		note: "Hipcamp · 8 ac on Conewago Creek · host Craig"
	},
	{
		name: "Historic Civil War Cabin + Camper",
		place: "Dillsburg, PA",
		note: "Hipcamp · renovated log cabin"
	},
	{
		name: "The Roundtop Chalet",
		place: "Wrightsville, PA",
		note: "Airbnb · 4.98★ / 220 reviews"
	},
	{
		name: "Country Cottage by the Redwoods",
		place: "Dillsburg, PA",
		note: "Airbnb · 4.96★ / 339 reviews"
	},
	{
		name: "Garden Cottage Charm for 2",
		place: "Goldsboro, PA",
		note: "Airbnb · 1.5 ac, 10 min to Harrisburg"
	},
	{
		name: "The Red Mill House",
		place: "Goldsboro / Yocumtown",
		note: "Airbnb · I-83 Exit 33, Newberry adjacent"
	},
	{
		name: "Home Away from Home",
		place: "Lewisberry, PA",
		note: "Airbnb · 0.5 mi from I-83"
	},
	{
		name: "Timberline Glamping at Codorus",
		place: "Codorus State Park, York County",
		note: "DCNR partnership · 8 safari tents · spring 2026 · $130–200/night"
	}
];
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/state-bFm3sg68.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getMacroTape = createServerFn({ method: "GET" }).handler(createSsrRpc("3c34decd08fd35f10e70288fe832693c344a6d734551f4afe55051cdf3cf389b"));
var Ctx = (0, import_react.createContext)(null);
var DD_KEY = "architect-dd-sites-v1";
function readCustomSites() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(DD_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.filter((s) => s && typeof s.id === "string" && Array.isArray(s.schemes) && s.schemes.length > 0) : [];
	} catch {
		return [];
	}
}
function writeCustomSites(sites) {
	try {
		window.localStorage.setItem(DD_KEY, JSON.stringify(sites));
	} catch {}
}
function AppStateProvider({ children }) {
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [liveReport, setLiveReport] = (0, import_react.useState)(null);
	const [lookupError, setLookupError] = (0, import_react.useState)(null);
	const [lookupBusy, setLookupBusy] = (0, import_react.useState)(false);
	const [overlay, setOverlay] = (0, import_react.useState)("none");
	const [explorerMode, setExplorerMode] = (0, import_react.useState)("fast");
	const [units, setUnits] = (0, import_react.useState)("imperial");
	const [gis, setGis] = (0, import_react.useState)(true);
	const [notifications, setNotifications] = (0, import_react.useState)(NOTIFICATIONS);
	const [analysisTick, setAnalysisTick] = (0, import_react.useState)(0);
	const [mapFocus, setMapFocus] = (0, import_react.useState)(null);
	const [mapHit, setMapHit] = (0, import_react.useState)(null);
	const [customSites, setCustomSites] = (0, import_react.useState)([]);
	const [diligenceId, setDiligenceId] = (0, import_react.useState)(null);
	const [macro, setMacro] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setCustomSites(readCustomSites());
	}, []);
	(0, import_react.useEffect)(() => {
		getMacroTape().then(setMacro).catch(() => setMacro(null));
	}, []);
	const value = (0, import_react.useMemo)(() => ({
		selectedId,
		setSelectedId,
		liveReport,
		setLiveReport,
		lookupError,
		setLookupError,
		lookupBusy,
		setLookupBusy,
		overlay,
		setOverlay,
		explorerMode,
		setExplorerMode,
		units,
		setUnits,
		gis,
		setGis,
		notifications,
		markRead: (id) => setNotifications((prev) => prev.map((n) => n.id === id ? {
			...n,
			unread: false
		} : n)),
		analysisTick,
		bumpAnalysis: () => setAnalysisTick((n) => n + 1),
		mapFocus,
		setMapFocus,
		mapHit,
		setMapHit,
		customSites,
		addCustomSite: (site) => {
			setCustomSites((prev) => {
				const next = [site, ...prev.filter((s) => s.id !== site.id)].slice(0, 24);
				writeCustomSites(next);
				return next;
			});
			setDiligenceId(site.id);
		},
		removeCustomSite: (id) => {
			setCustomSites((prev) => {
				const next = prev.filter((s) => s.id !== id);
				writeCustomSites(next);
				return next;
			});
			setDiligenceId((cur) => cur === id ? "spartan" : cur);
		},
		diligenceId,
		setDiligenceId,
		macro
	}), [
		selectedId,
		liveReport,
		lookupError,
		lookupBusy,
		overlay,
		explorerMode,
		units,
		gis,
		notifications,
		analysisTick,
		mapFocus,
		mapHit,
		customSites,
		diligenceId,
		macro
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value,
		children
	});
}
function useAppState() {
	const ctx = (0, import_react.useContext)(Ctx);
	if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
	return ctx;
}
function viewForAsset(id) {
	if (id === "central") return "feasibility";
	if (id === "elm") return "residential";
	return "multifamily";
}
function pathForView(view) {
	if (view === "home") return "/";
	if (view === "explorer") return "/explore";
	if (view === "feasibility") return "/feasibility";
	if (view === "residential") return "/residential";
	if (view === "multifamily") return "/multifamily";
	if (view === "operations") return "/operations";
	if (view === "map") return "/map";
	if (view === "diligence") return "/diligence";
	return "/concierge";
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/ui-MUiMhyTP.js
var ICONS = {
	menu: Menu,
	notifications: Bell,
	settings: Settings,
	bot: Bot,
	home: House,
	building: Building2,
	mountain: Mountain,
	dashboard: LayoutDashboard,
	analytics: ChartLine,
	search: Search,
	landmark: Landmark,
	"shopping-bag": ShoppingBag,
	"hard-hat": HardHat,
	"clipboard-check": ClipboardCheck,
	calculator: Calculator,
	cpu: Cpu,
	compass: Compass,
	map: Map,
	pin: MapPin,
	warning: TriangleAlert,
	check: CircleCheck,
	play: Play,
	plus: Plus,
	pdf: FileDown,
	close: X,
	activity: Activity,
	wrench: Wrench,
	send: Send,
	spinner: LoaderCircle,
	circle: Circle,
	heart: HeartPulse,
	library: Library,
	book: BookOpen,
	phone: Phone,
	link: ExternalLink,
	tent: Tent,
	droplets: Droplets,
	route: Route,
	shield: ShieldAlert,
	layers: Layers,
	file: FileText
};
function Icon({ name, className = "", size = 22 }) {
	const C = ICONS[name] ?? Circle;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(C, {
		className,
		size,
		strokeWidth: 1.75,
		"aria-hidden": true
	});
}
function Chip({ children, tone = "neutral" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex items-center gap-1 px-2 py-0.5 rounded border font-mono text-xs uppercase tracking-wider ${{
			neutral: "bg-surface-container-highest/80 text-on-surface-variant border-hairline",
			blue: "bg-secondary-container/20 text-secondary border-secondary-container/40",
			green: "bg-tertiary-container/60 text-tertiary-fixed border-tertiary/30",
			live: "bg-surface-container-lowest/80 text-tertiary-fixed border-hairline",
			alert: "bg-error/10 text-error border-error/30"
		}[tone]}`,
		children
	});
}
function Panel({ children, className = "", heavy }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `${heavy ? "glass-heavy" : "glass-panel"} rounded-xl ${className}`,
		children
	});
}
function PrimaryButton({ children, className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: `w-full bg-secondary-container text-on-secondary-container hover:bg-accent-hover disabled:opacity-50 font-mono text-xs tracking-wide py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 min-h-11 ${className}`,
		children
	});
}
function GhostButton({ children, className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: `w-full bg-transparent border border-hairline hover:bg-on-surface/5 text-on-surface font-mono text-xs tracking-wide py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 min-h-11 ${className}`,
		children
	});
}
function Modal({ title, onClose, children, wide }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "absolute inset-0 bg-surface-container-lowest/70",
			onClick: onClose,
			"aria-label": "Close overlay"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative glass-heavy rounded-xl w-full ${wide ? "max-w-4xl" : "max-w-lg"} max-h-[86vh] overflow-hidden animate-fade-up`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-5 py-4 border-b border-hairline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "text-on-surface-variant hover:text-on-surface p-2 min-h-11 min-w-11",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "close" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-5 overflow-y-auto custom-scroll max-h-[calc(86vh-64px)]",
				children
			})]
		})]
	});
}
//#endregion
export { PIPELINE as C, OPERATIONS_CAMERA as S, ASSET_LIST as _, Modal as a, LAND as b, AppStateProvider as c, useAppState as d, viewForAsset as f, ASSETS as g, matchDealByPin as h, Icon as i, createSsrRpc as l, KNOWLEDGE_DEALS as m, Chip as n, Panel as o, GLAMPING_COMPS as p, GhostButton as r, PrimaryButton as s, router_exports as t, pathForView as u, EXPLORER_CAMERA as v, RESIDENTIAL as w, MULTIFAMILY as x, INTENTS as y };

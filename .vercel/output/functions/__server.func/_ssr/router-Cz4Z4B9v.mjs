import { i as __toESM } from "../_runtime.mjs";
import { a as multifamilyModel, n as landModel, o as pct, r as money, s as residentialModel } from "./lib-CSI1TIIU.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
import { _ as createRootRoute, b as useRouter, d as useRouterState, g as createFileRoute, h as lazyRouteComponent, l as Scripts, m as Outlet, p as createRouter, u as HeadContent, v as Link, y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as createServerFn } from "./ssr.mjs";
import { r as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { _ as ASSET_LIST, a as Modal, b as LAND, c as AppStateProvider, d as useAppState, f as viewForAsset, g as ASSETS, h as matchDealByPin, i as Icon, l as createSsrRpc, m as KNOWLEDGE_DEALS, p as GLAMPING_COMPS, r as GhostButton, s as PrimaryButton, u as pathForView, w as RESIDENTIAL, x as MULTIFAMILY } from "./router-Cz4Z4B9v2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/knowledge-B56Gx94A.js
/** Notion "Buy Box Workflows & Research" — Domance / K. Hovnanian / DRB Homes. */
var BUY_BOXES = {
	drb: {
		id: "drb",
		label: "DRB Homes",
		summary: "Finished lots or ground-up residential. GIS screen then 60–90 day DD.",
		filters: [
			"≥10 acres raw or ≥20 finished lots",
			"Residential-compatible or rezone <18 months",
			"<20% of site in AE/VE after mitigation",
			"Water/sewer within 1,000 ft or viable on-site",
			"Public road frontage or feasible ROW",
			"Absorption ≥1.0 homes/month",
			"Gross margin ≥20% · unlevered IRR ≥20%"
		]
	},
	hovnanian: {
		id: "hovnanian",
		label: "K. Hovnanian",
		summary: "Land-light option control. Eight product boxes. Speculative rezone without municipal support fails.",
		filters: [
			"Option-controlled land (JV ok for luxury / 55+)",
			"Must match one of 8 product boxes",
			"Entitlement path ≤18 months",
			"Gross margin reference 19.6% (FY23) + IRR hurdle",
			"No fatal environmental / hostile municipal posture"
		],
		products: [
			"Attached starter ($135k+, 50% presold, FHA/VA)",
			"Detached starter ($200–400k)",
			"Move-up / family ($400–700k)",
			"Luxury (owned/JV, up to $1.77M)",
			"Townhome / condo (opt/JV, 50% presold)",
			"Active adult 55+",
			"Quick move-in",
			"Custom lot"
		]
	},
	domance: {
		id: "domance",
		label: "Domance glamping",
		summary: "High-end glamping near a Tier-1 MSA. Seclusion + canopy + CUP path.",
		filters: [
			"50–100 acres",
			"<60 min to Tier-1 MSA",
			"<10% buildable loss to floodplain",
			"Avg slope <5% and canopy >60%",
			"By-right residential/hospitality or CUP feasible"
		]
	}
};
function hay(input) {
	return [
		input.zoningName,
		input.zoningDistrict,
		...input.uses
	].filter(Boolean).join(" ").toLowerCase();
}
function residential(input) {
	const h = hay(input);
	return /resid|r-\d|r\d|rh\b|mrc|town|single|multi|sfr|attached/.test(h);
}
function scoreBuyBoxes(input) {
	const acres = input.acres;
	const h = hay(input);
	const townish = /town|attached|rh\b|r-?3|mrc/.test(h);
	return [
		(() => {
			if (acres == null) return {
				id: "drb",
				label: "DRB",
				result: "unknown",
				note: "Need acreage"
			};
			if (acres < 10) return {
				id: "drb",
				label: "DRB",
				result: "fail",
				note: `${acres.toFixed(2)} ac < 10 ac floor`
			};
			if (input.sfha) return {
				id: "drb",
				label: "DRB",
				result: "flag",
				note: "SFHA — confirm <20% AE/VE after mitigation"
			};
			if (!residential(input) && h) return {
				id: "drb",
				label: "DRB",
				result: "flag",
				note: "Zoning not clearly residential"
			};
			return {
				id: "drb",
				label: "DRB",
				result: "pass",
				note: `${acres.toFixed(1)} ac clears acreage screen`
			};
		})(),
		(() => {
			if (input.sfha) return {
				id: "hovnanian",
				label: "Hovnanian",
				result: "flag",
				note: "Environmental screen — SFHA on site"
			};
			if (townish) return {
				id: "hovnanian",
				label: "Hovnanian",
				result: "pass",
				note: "RH / townhome-condo box candidate"
			};
			if (residential(input)) return {
				id: "hovnanian",
				label: "Hovnanian",
				result: "flag",
				note: "Residential — map to one of 8 boxes"
			};
			if (!h) return {
				id: "hovnanian",
				label: "Hovnanian",
				result: "unknown",
				note: "No zoning yet"
			};
			return {
				id: "hovnanian",
				label: "Hovnanian",
				result: "fail",
				note: "Does not match a recognized product box"
			};
		})(),
		(() => {
			if (acres == null) return {
				id: "domance",
				label: "Domance",
				result: "unknown",
				note: "Need acreage"
			};
			if (acres < 50 || acres > 100) return {
				id: "domance",
				label: "Domance",
				result: "fail",
				note: `${acres.toFixed(1)} ac outside 50–100 ac box`
			};
			if (input.sfha) return {
				id: "domance",
				label: "Domance",
				result: "fail",
				note: "Floodplain screen (<10% loss)"
			};
			return {
				id: "domance",
				label: "Domance",
				result: "flag",
				note: "Acreage fits — slope/canopy still unknown"
			};
		})()
	];
}
/** PA county planning / zoning contacts from Drive PA_Zoning_Departments (67 counties). */
var COUNTY_OFFICES = [
	{
		county: "Adams",
		dept: "Office of Planning and Development",
		url: "https://www.adamscountypa.gov/departments/officeofplanninganddevelopment/zoning",
		phone: "(717) 337-9824",
		email: null,
		address: "670 Old Harrisburg Rd, Suite 100, Gettysburg, PA 17325",
		countyZoning: true,
		officer: "Sherri Clayton-Williams"
	},
	{
		county: "Allegheny",
		dept: "Allegheny County Economic Development",
		url: "https://www.alleghenycounty.us/Projects-and-Initiatives/Economic-Development/Land-Use-Planning",
		phone: "(412) 350-4636",
		email: "opportunityzones@alleghenycounty.us",
		address: "One Chatham Center, Suite 900, 112 Washington Place, Pittsburgh, PA 15219",
		countyZoning: true,
		officer: "Lauren Connelly"
	},
	{
		county: "Armstrong",
		dept: "Armstrong County Department of Planning and Development",
		url: "https://www.co.armstrong.pa.us/index.php/county-government-m/planning-and-development-m",
		phone: "(724) 548-3223",
		email: "planning@co.armstrong.pa.us",
		address: "402 Market Street, Kittanning, PA 16201",
		countyZoning: false,
		officer: "Darin Alviano"
	},
	{
		county: "Beaver",
		dept: "Beaver County Planning Commission",
		url: "https://www.beavercountypa.gov/departments/planning-commission",
		phone: "(724) 770-4428",
		email: "ddistler@beavercountypa.gov",
		address: "810 Third Street, Beaver, PA 15009",
		countyZoning: true,
		officer: "Dan Distler"
	},
	{
		county: "Bedford",
		dept: "Planning Department",
		url: "https://www.bedfordcountypa.org/departments/planning/index.php",
		phone: "(814) 623-4827",
		email: "sclevenstine@bedfordcountypa.org",
		address: "200 South Juliana Street, Bedford, PA 15522",
		countyZoning: true,
		officer: "Stephanie Clevenstine"
	},
	{
		county: "Berks",
		dept: "Berks County Planning Commission",
		url: "https://www.berkspa.gov/departments/planning-commission",
		phone: "(610) 478-6300",
		email: "planning@berkspa.gov",
		address: "400 E. Wyomissing Ave. Suite D, Mohnton, PA 19540",
		countyZoning: false,
		officer: "Ashley Showers"
	},
	{
		county: "Blair",
		dept: "Blair County Planning Commission",
		url: "https://www.blairplanning.org/",
		phone: "(814) 693-2080",
		email: "dmcfarland@blairplanning.org",
		address: "423 Allegheny St., Suite 046, Hollidaysburg, PA 16648",
		countyZoning: false,
		officer: "David W. McFarland, III, AICP"
	},
	{
		county: "Bradford",
		dept: "Community Planning & Mapping",
		url: "https://www.bradfordcountypa.gov/299/Community-Planning-Mapping",
		phone: "(570) 265-1727",
		email: "naugled@bradfordcountypa.gov",
		address: "301 Main Street, Towanda, PA 18848",
		countyZoning: true,
		officer: "Duane Naugle"
	},
	{
		county: "Bucks",
		dept: "Bucks County Planning Commission",
		url: "https://www.buckscounty.gov/2207/Planning-Commission",
		phone: "(215) 345-3400",
		email: "bcpc@buckscounty.org",
		address: "1260 Almshouse Road, Doylestown, PA 18901",
		countyZoning: true,
		officer: "Eleanor M. Breslin"
	},
	{
		county: "Butler",
		dept: "Planning Commission",
		url: "https://www.butlercountypa.gov/321/Planning-Commission",
		phone: "(724) 284-5300",
		email: "plans@co.butler.pa.us",
		address: "124 West Diamond Street, Butler, PA 16001",
		countyZoning: true,
		officer: "Mark Gordon"
	},
	{
		county: "Cambria",
		dept: "Cambria County Planning Commission",
		url: "https://cambriaplanning.org/",
		phone: "(814) 472-2106",
		email: "mlazzari@co.cambria.pa.us",
		address: "401 Candlelight Drive, Suite 213, Ebensburg, PA 15931",
		countyZoning: false,
		officer: "Mark Lazzari"
	},
	{
		county: "Cameron",
		dept: "Cameron County Planning Commission",
		url: "https://www.cameroncountypa.com/resident/planning_commission.php",
		phone: "(814) 486-9356",
		email: null,
		address: "20 E 5th St, Emporium, PA 15834",
		countyZoning: true,
		officer: "Laura Narby"
	},
	{
		county: "Carbon",
		dept: "Carbon County Office of Planning & Development",
		url: "https://www.carboncountypa.gov/services/planning___development/index.php",
		phone: "(570) 325-3671",
		email: "ccopad@carboncounty.net",
		address: "44 Susquehanna St, 2nd Floor, Jim Thorpe, PA 18229",
		countyZoning: true,
		officer: "David Bodnar"
	},
	{
		county: "Centre",
		dept: "Centre County Planning and Community Development Office",
		url: "https://centrecountypa.gov/207/Planning-Community-Development",
		phone: "(814) 355-6791",
		email: "planning@centrecountypa.gov",
		address: "Willowbank Office Building, 420 Holmes Street (Suite 340), Bellefonte, PA 16823",
		countyZoning: true,
		officer: "Ray Stolinas"
	},
	{
		county: "Chester",
		dept: "Planning Commission",
		url: "https://www.chesco.org/planning",
		phone: "(610) 344-6285",
		email: "ccplanning@chesco.org",
		address: "601 Westtown Road, Suite 270, West Chester, PA 19380",
		countyZoning: false,
		officer: "Matthew Edmond, AICP"
	},
	{
		county: "Clarion",
		dept: "Clarion County Planning Department",
		url: "https://www.co.clarion.pa.us/government/departments/planning/index.php",
		phone: "(814) 226-4000",
		email: "kamato@clarioncounty.gov",
		address: "421 Main Street, Suite 22, Clarion, PA 16214",
		countyZoning: false,
		officer: "Kristi Amato"
	},
	{
		county: "Clearfield",
		dept: "Clearfield County Planning Department",
		url: "https://clearfieldcountypa.gov/217/Planning",
		phone: "(814) 765-5149",
		email: "jbrennan@clearfieldco.org",
		address: "212 East Locust Street, Clearfield, PA 16830",
		countyZoning: true,
		officer: "Jodi Brennan"
	},
	{
		county: "Clinton",
		dept: "Clinton County Planning Department",
		url: "https://www.clintoncountypa.gov/departments/planning-grants-zoning",
		phone: "(570) 893-4080",
		email: "planning@clintoncountypa.gov",
		address: "2 Piper Way, Suite 244, Lock Haven, PA 17745",
		countyZoning: true,
		officer: "Stephen Gibson"
	},
	{
		county: "Columbia",
		dept: "Commissioners' Office of Planning and Development",
		url: "http://columbiapa.org/planning/index.php",
		phone: "(570) 389-9146",
		email: "dwitchey@columbiapa.org",
		address: "26 West First Street, Bloomsburg, PA 17815",
		countyZoning: true,
		officer: "Rachel Swartwood"
	},
	{
		county: "Crawford",
		dept: "Crawford County Planning Commission + Office",
		url: "https://www.crawfordcountypa.net/Planning/Pages/home.aspx",
		phone: "(814) 333-7341",
		email: "Planning@co.crawford.pa.us",
		address: "903 Diamond Park, Meadville, PA 16335",
		countyZoning: true,
		officer: "Samantha Travis"
	},
	{
		county: "Cumberland",
		dept: "Planning Department",
		url: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		phone: "(717) 240-5362",
		email: "planning@cumberlandcountypa.gov",
		address: "310 Allen Road, Suite 101, Carlisle, PA 17013",
		countyZoning: false,
		officer: "Kirk Stoner"
	},
	{
		county: "Dauphin",
		dept: "Dauphin County Planning Commission",
		url: "https://www.tcrpc-pa.org/dcpc-about",
		phone: "(717) 234-2639",
		email: "jduke@tcrpc-pa.org",
		address: "320 Market St., #301E, Harrisburg PA 17101-2225",
		countyZoning: null,
		officer: "Jerry Duke"
	},
	{
		county: "Delaware",
		dept: "Planning Department",
		url: "https://www.delcopa.gov/planning",
		phone: "(610) 891-5200",
		email: "Planning_Department@co.delaware.pa.us",
		address: "2 W. Baltimore Avenue, Suite 202, Media, PA 19063",
		countyZoning: false,
		officer: "Gina Burritt"
	},
	{
		county: "Elk",
		dept: "Elk County Planning Department",
		url: "https://countyofelkpa.gov/elk-county-offices/elk-county-planning-department/",
		phone: "(814) 776-5335",
		email: "planning@countyofelkpa.gov",
		address: "Elk County Courthouse Annex, 300 Center Street, P.O. Box 448, Ridgway, PA 15853",
		countyZoning: true,
		officer: "Tracy Gerber"
	},
	{
		county: "Erie",
		dept: "Department of Planning and Community Development",
		url: "https://eriecountypa.gov/departments/planning-and-community-development/",
		phone: "(814) 451-7321",
		email: "pcdinfo@eriecountypa.gov",
		address: "150 East Front Street, Suite 300, Erie, PA 16507",
		countyZoning: false,
		officer: "Jessica Horan"
	},
	{
		county: "Fayette",
		dept: "Planning, Zoning & Community Development",
		url: "https://www.fayettecountypa.org/258/Planning-Zoning-Community-Development",
		phone: "(724) 430-1210",
		email: "lminnick@fayettepa.org",
		address: "2 W. Main Street, Suite 211, Uniontown, PA 15401",
		countyZoning: true,
		officer: "Sara Harvey"
	},
	{
		county: "Forest",
		dept: "Conservation District and Planning Department",
		url: "https://www.co.forest.pa.us/departments/conservation_district_and_planning.php",
		phone: "(814) 755-3450",
		email: "dzofcin@forestcountypa.gov",
		address: "526 Elm Street, Box 4, Tionesta, PA 16353",
		countyZoning: true,
		officer: "Donna Lynn Zofcin"
	},
	{
		county: "Franklin",
		dept: "Franklin County Planning Department",
		url: "https://www.franklincountypa.gov/departments/planning/",
		phone: "(717) 261-3855",
		email: "planning@franklincountypa.gov",
		address: "272 North Second Street, Chambersburg, PA 17201",
		countyZoning: false,
		officer: "Quentin Clapper"
	},
	{
		county: "Fulton",
		dept: "Planning & Mapping",
		url: "https://www.co.fulton.pa.us/planning-commission.php",
		phone: "(717) 485-3717",
		email: "tpeppernick@co.fulton.pa.us",
		address: "116 West Market Street, Suite 203, McConnellsburg, PA 17233",
		countyZoning: false,
		officer: "Thomas Peppernick"
	},
	{
		county: "Greene",
		dept: "Department of Planning and Community Development",
		url: "https://www.co.greene.pa.us/department-planning-commission",
		phone: "(724) 852-5300",
		email: "info@greenecountypa.gov",
		address: "93 East High Street, Waynesburg, PA 15370",
		countyZoning: true,
		officer: "Kyle Lamb"
	},
	{
		county: "Huntingdon",
		dept: "Huntingdon County Planning and Development Department",
		url: "https://www.huntingdoncountypa.gov/departments/planning-and-development/planning-commission",
		phone: "(814) 643-5091",
		email: "planning@huntingdoncounty.net",
		address: "233 Penn Street, Huntingdon, PA 16652",
		countyZoning: false,
		officer: "Ron Rabena (Chairman)"
	},
	{
		county: "Indiana",
		dept: "Indiana County Office of Planning & Development",
		url: "https://www.icopd.org/",
		phone: "(724) 465-3870",
		email: "byronjr@ceo.co.indiana.pa.us",
		address: "801 Water St, Indiana, PA 15701-1705",
		countyZoning: true,
		officer: "Byron G. Stauffer, Jr."
	},
	{
		county: "Jefferson",
		dept: "Jefferson County Planning Commission",
		url: "https://www.jeffersoncountypa.gov/departments/department-of-development/planning/",
		phone: "(814) 849-1516",
		email: "egrovanz@jefferoncountypa.gov",
		address: "155 Main Street, 2nd Floor, Brookville, PA 15825",
		countyZoning: false,
		officer: "Elise Grovanz"
	},
	{
		county: "Juniata",
		dept: "Planning & Community Development",
		url: "https://www.juniataco.org/departments/planning/",
		phone: "(717) 436-7729",
		email: "bkerstetter@juniataco.org",
		address: "P.O. Box 68, Mifflintown, PA 17059",
		countyZoning: false,
		officer: "Bradley Kerstetter"
	},
	{
		county: "Lackawanna",
		dept: "Lackawanna County Department of Planning",
		url: "https://www.lackawannacounty.org/government/departments/planning.php",
		phone: "(570) 963-6400",
		email: "donatom@lackawannacounty.org",
		address: "Lackawanna County Government Center 123 Wyoming Avenue, 5th Floor, Scranton, PA 18503",
		countyZoning: false,
		officer: "Mary Liz Donato"
	},
	{
		county: "Lancaster",
		dept: "Lancaster County Planning Department",
		url: "https://lancastercountyplanning.org/",
		phone: "(717) 299-8333",
		email: "lcpd@co.lancaster.pa.us",
		address: "150 North Queen Street, Suite 320, Lancaster, PA 17603",
		countyZoning: false,
		officer: "William Clark"
	},
	{
		county: "Lawrence",
		dept: "Lawrence County Department of Planning and Community Development",
		url: "https://www.lawrencecountypa.gov/departments/planning-community-development",
		phone: "(724) 656-2144",
		email: "amckinney@lawrencecountypa.gov",
		address: "430 Court St., Lower Level, New Castle, PA 16101",
		countyZoning: true,
		officer: "Amy McKinney"
	},
	{
		county: "Lebanon",
		dept: "Lebanon County Planning Department",
		url: "https://www.lebanoncountypa.gov/departments/planning",
		phone: "(717) 228-4444",
		email: "planning@lebanoncountypa.gov",
		address: "Room 206, Municipal Building, 400 South 8th Street, Lebanon, PA 17042-6794",
		countyZoning: true,
		officer: "Julie Cheyney"
	},
	{
		county: "Lehigh",
		dept: "Lehigh Valley Planning Commission",
		url: "https://lvpc.org/",
		phone: "(610) 264-4544",
		email: "hmilagio@lvpc.org",
		address: "615 Waterfront Drive, Suite 201, Allentown, Pennsylvania 18102",
		countyZoning: false,
		officer: "Becky A. Bradley"
	},
	{
		county: "Luzerne",
		dept: "Planning & Zoning",
		url: "https://www.luzernecounty.org/281/Planning-Zoning",
		phone: "(570) 825-1560",
		email: "zoning@luzernecounty.org",
		address: "20 N Pennsylvania Avenue, Wilkes-Barre, PA 18711",
		countyZoning: true,
		officer: "Dan Reese"
	},
	{
		county: "Lycoming",
		dept: "Planning & Community Development",
		url: "https://lycomingcountypa.gov/government/departments/planning_community_development/zoning.php",
		phone: "(570) 320-2130",
		email: "lycoplan@lyco.org",
		address: "48 W. Third St., Williamsport, PA 17701",
		countyZoning: true,
		officer: "Jenny Picciano"
	},
	{
		county: "McKean",
		dept: "Planning Commission",
		url: "https://www.mckeancountypa.gov/departments/planning_commission/index.php",
		phone: "(814) 887-2754",
		email: "RFry@mckeancountypa.gov",
		address: "17137 Route 6, Smethport, PA 16749",
		countyZoning: false,
		officer: "Richard Fry"
	},
	{
		county: "Mercer",
		dept: "Mercer County Regional Planning Commission",
		url: "https://www.mcrpc.com/",
		phone: "(724) 981-2412",
		email: "mail@mcrpc.com",
		address: "2491 Highland Road, Hermitage, PA 16148",
		countyZoning: false,
		officer: "Doniele Russell"
	},
	{
		county: "Mifflin",
		dept: "Mifflin County Planning and Development Department",
		url: "https://www.mifflincountypa.gov/planning",
		phone: "(717) 242-0887",
		email: null,
		address: "20 North Wayne Street, Lewistown, PA 17044",
		countyZoning: false,
		officer: "James P. Lettiere"
	},
	{
		county: "Monroe",
		dept: "Monroe County Planning Commission",
		url: "https://www.monroecountypa.gov/departments/planning",
		phone: "(570) 517-3100",
		email: "CMeinhart@monroecountypa.gov",
		address: "701 Main Street, Stroudsburg, PA 18360",
		countyZoning: null,
		officer: "Christine Meinhart-Fritz"
	},
	{
		county: "Montgomery",
		dept: "Montgomery County Planning Commission",
		url: "https://www.montgomerycountypa.gov/490/Planning-Commission",
		phone: "(610) 278-3722",
		email: "planning@montgomerycountypa.gov",
		address: "One Montgomery Plaza, Suite 201, 425 Swede St, Norristown, PA 19401",
		countyZoning: false,
		officer: "Scott France"
	},
	{
		county: "Montour",
		dept: "Office of Zoning",
		url: "https://www.montourcounty.gov/departments/zoning",
		phone: "(570) 271-3021",
		email: "gmolter@montourcounty.gov",
		address: "Montour County Administrative Center, 435 East Front Street, Danville, PA 17821",
		countyZoning: true,
		officer: "Keith Rine"
	},
	{
		county: "Northampton",
		dept: "Lehigh Valley Planning Commission",
		url: "https://lvpc.org/",
		phone: "(610) 264-4544",
		email: "planning@lvpc.org",
		address: "615 Waterfront Drive, Suite 201, Allentown, PA 18102",
		countyZoning: true,
		officer: "Becky A. Bradley"
	},
	{
		county: "Northumberland",
		dept: "Northumberland County Department of Economic Development & Planning",
		url: "https://northumberlandcountypa.gov/planning/",
		phone: "(570) 988-4220",
		email: "planning@northumberlandcountypa.gov",
		address: "399 Stadium Drive, Sunbury, PA 17801",
		countyZoning: true,
		officer: "Justin Skavery"
	},
	{
		county: "Perry",
		dept: "Planning Commission",
		url: "https://perryco.org/departments/planning-commission/",
		phone: "(717) 582-5124",
		email: "pcpc@perryco.org",
		address: "20 W. McClure St., New Bloomfield, PA 17068",
		countyZoning: false,
		officer: "Jason Finnerty"
	},
	{
		county: "Philadelphia",
		dept: "Department of Planning and Development",
		url: "https://www.phila.gov/departments/department-of-planning-and-development/",
		phone: "(215) 683-4601",
		email: "planning@phila.gov",
		address: "1515 Arch St. 13th Floor Philadelphia, PA 19102",
		countyZoning: true,
		officer: "Martine Decamp, AICP"
	},
	{
		county: "Pike",
		dept: "Pike County Planning & Mapping Office",
		url: "https://www.pikepa.org/living___working/planning_and_mapping/index.php",
		phone: "(570) 296-3500",
		email: "planning@pikepa.org",
		address: "Pike County Administration Bldg, 506 Broad Street, Milford, PA 18337",
		countyZoning: false,
		officer: "Michael Mrozinski"
	},
	{
		county: "Potter",
		dept: "Planning Department",
		url: "https://pottercountypa.gov/departments/gis_planning_community_development/planning.php",
		phone: "(814) 274-8254",
		email: "whunt@pottercountypa.net",
		address: "Gunzburger Building, Suite 103, One North Main Street, Coudersport, PA 16915",
		countyZoning: false,
		officer: "Will Hunt"
	},
	{
		county: "Schuylkill",
		dept: "Planning & Zoning",
		url: "https://schuylkillcountypa.gov/departments/planning___zoning/index.php",
		phone: "(570) 628-1415",
		email: "zoning@schuylkillcountypa.gov",
		address: "401 North Second Street, Pottsville, PA 17901",
		countyZoning: true,
		officer: "Susan Smith"
	},
	{
		county: "Snyder",
		dept: "Planning Commission",
		url: "https://www.snydercounty.org/departments/planning-commission/",
		phone: "(570) 837-4257",
		email: "lkaufman@snydercounty.org",
		address: "9 West Market Street, Middleburg, PA 17842",
		countyZoning: true,
		officer: "Lincoln Kaufman"
	},
	{
		county: "Somerset",
		dept: "Somerset County Planning Commission",
		url: "http://www.co.somerset.pa.us/department.asp?deptnum=104",
		phone: "(814) 445-1544",
		email: "sinesc@co.somerset.pa.us",
		address: "300 N Center Ave, Somerset, PA 15501",
		countyZoning: true,
		officer: "Chadd Sines"
	},
	{
		county: "Sullivan",
		dept: "Sullivan County Planning & Development",
		url: "https://www.sullivancountypa.gov/offices/planning-development",
		phone: "(570) 946-5207",
		email: "croenning@sullivancountypa.gov",
		address: "245 Muncy Street, Suite 110, Laporte, PA 18626",
		countyZoning: true,
		officer: "Christopher Roenning"
	},
	{
		county: "Susquehanna",
		dept: "The Susquehanna County Department of Planning and Development",
		url: "https://www.susqco.com/departments/planning-and-development",
		phone: "(570) 278-5950",
		email: "ppeltz@susqco.com",
		address: "County Courthouse, 31 Lake Ave, Montrose, PA 18801",
		countyZoning: false,
		officer: "Patti Peltz"
	},
	{
		county: "Tioga",
		dept: "Tioga County Planning Commission",
		url: "https://www.tiogacountypa.us/departments/planning-commission",
		phone: "(570) 723-8251",
		email: null,
		address: "118 Main Street, Wellsboro, PA 16901",
		countyZoning: true,
		officer: null
	},
	{
		county: "Union",
		dept: "Union County Planning and Economic Development",
		url: "https://unioncountypa.org/planning-commission/",
		phone: "(570) 524-3840",
		email: "SMcLaughlin@unionco.org",
		address: "155 N. 15th Street, Lewisburg, PA 17837",
		countyZoning: true,
		officer: "Shawn McLaughlin"
	},
	{
		county: "Venango",
		dept: "Venango County Regional Planning Commission",
		url: "https://www.venangocountypa.gov/452/Planning-Commission",
		phone: "(814) 432-9689",
		email: "jsterling@co.venango.pa.us",
		address: "1168 Liberty Street, Courthouse, 1st Floor, Franklin, PA 16323",
		countyZoning: false,
		officer: "Joshua Sterling"
	},
	{
		county: "Warren",
		dept: "Planning & Zoning",
		url: "https://warrencountypa.gov/1197/Planning-Zoning",
		phone: "(814) 728-3512",
		email: "mlyon@warrencountypa.gov",
		address: "204 4th Avenue, Warren, PA 16365",
		countyZoning: true,
		officer: "Michael S. Lyon"
	},
	{
		county: "Washington",
		dept: "Washington County Planning Commission",
		url: "https://www.washingtoncopa.gov/planning",
		phone: "(724) 228-6811",
		email: null,
		address: "95 W. Beau Street, Suite 115, Washington, PA 15301",
		countyZoning: null,
		officer: "Jason Theakston"
	},
	{
		county: "Wayne",
		dept: "Wayne County Department of Planning / GIS",
		url: "https://waynecountypa.gov/328/Subdivision-Zoning",
		phone: "(570) 253-5970",
		email: "wcpd@waynecountypa.gov",
		address: "925 Court Street, Honesdale, PA 18431",
		countyZoning: false,
		officer: "Craig Rickard"
	},
	{
		county: "Westmoreland",
		dept: "Westmoreland County Planning Division",
		url: "https://www.westmorelandcountypa.gov/3278/Planning",
		phone: "(724) 830-3600",
		email: "planning@co.westmoreland.pa.us",
		address: "40 N. Pennsylvania Ave, 5th Floor, Suite 520, Greensburg, PA 15601",
		countyZoning: false,
		officer: "Jason Rigone"
	},
	{
		county: "Wyoming",
		dept: "Wyoming County Office of Community Planning",
		url: "https://wyomingcountypa.gov/directory/community-planning/",
		phone: "(570) 996-2268",
		email: "callaoui@wyomingcountypa.gov",
		address: "1 Courthouse Square, 3rd Floor, Tunkhannock, PA 18657",
		countyZoning: false,
		officer: "Matthew C. Jones"
	},
	{
		county: "York",
		dept: "York County Planning Commission",
		url: "https://www.ycpc.org/",
		phone: "(717) 771-9870",
		email: "ycpc@ycpc.org",
		address: "28 E Market Street, 3rd Floor, York, PA 17401",
		countyZoning: true,
		officer: "Mike Pritchard"
	}
];
/** South-central municipalities from Drive pa_municipal_zoning_status_list, plus York (missing from that CSV). */
var MUNIS = [
	{
		county: "Cumberland",
		name: "Camp Hill Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Carlisle Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Cooke Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Dickinson Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "East Pennsboro Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Hampden Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Hopewell Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Lemoyne Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Lower Allen Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Lower Frankford Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Lower Mifflin Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Mechanicsburg Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Middlesex Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Monroe Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Mt Holly Springs Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "New Cumberland Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Newburg Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Newville Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "North Middleton Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "North Newton Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Penn Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Shippensburg Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Shippensburg Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Shiremanstown Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Silver Spring Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "South Middleton Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "South Newton Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Southampton Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Upper Allen Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Upper Frankford Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Upper Mifflin Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "West Pennsboro Township",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Cumberland",
		name: "Wormleysburg Borough",
		zoningUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		countyUrl: "https://www.cumberlandcountypa.gov/120/Planning-Department",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Berrysburg Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Conewago Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Dauphin Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Derry Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "East Hanover Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Elizabethville Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Gratz Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Halifax Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Halifax Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Harrisburg City",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Highspire Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Hummelstown Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Jackson Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Jefferson Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Londonderry Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Lower Paxton Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Lower Swatara Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Lykens Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Lykens Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Middle Paxton Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Middletown Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Mifflin Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Millersburg Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Paxtang Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Penbrook Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Pillow Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Reed Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Royalton Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Rush Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "South Hanover Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Steelton Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Susquehanna Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Swatara Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Upper Paxton Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Washington Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Wayne Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "West Hanover Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Wiconisco Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Williams Township",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Dauphin",
		name: "Williamstown Borough",
		zoningUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/dcpc-contact",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Adamstown Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Akron Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Bart Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Brecknock Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Caernarvon Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Christiana Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Clay Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Colerain Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Columbia Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Conestoga Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Conoy Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Denver Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Drumore Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Earl Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "East Cocalico Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "East Donegal Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "East Drumore Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "East Earl Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "East Hempfield Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "East Lampeter Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "East Petersburg Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Eden Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Elizabeth Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Elizabethtown Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Ephrata Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Ephrata Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Fulton Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Lancaster City",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Lancaster Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Leacock Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Lititz Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Little Britain Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Manheim Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Manheim Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Manor Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Marietta Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Martic Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Millersville Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Mount Joy Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Mountville Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Mt Joy Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "New Holland Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Paradise Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Penn Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Pequea Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Providence Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Quarryville Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Rapho Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Sadsbury Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Salisbury Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Strasburg Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Strasburg Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Terre Hill Borough",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Upper Leacock Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "Warwick Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "West Cocalico Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "West Donegal Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "West Earl Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "West Hempfield Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Lancaster",
		name: "West Lampeter Township",
		zoningUrl: "https://lancastercountyplanning.org/",
		countyUrl: "https://lancastercountyplanning.org/",
		gap: false
	},
	{
		county: "Perry",
		name: "Blain Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Bloomfield Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Buffalo Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Carroll Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Centre Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Duncannon Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Greenwood Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Howe Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Jackson Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Juniata Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Landisburg Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Liverpool Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Liverpool Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Marysville Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Miller Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Millerstown Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "New Buffalo Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Newport Borough",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Northeast Madison Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Oliver Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Penn Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Rye Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Saville Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Southwest Madison Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Spring Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Toboyne Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Tuscarora Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Tyrone Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Watts Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "Perry",
		name: "Wheatfield Township",
		zoningUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		countyUrl: "https://www.tcrpc-pa.org/pcpc-contact",
		gap: false
	},
	{
		county: "York",
		name: "York City",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Cross Roads Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Dallastown Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Delta Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Dillsburg Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Dover Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "East Prospect Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Fawn Grove Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Felton Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Franklintown Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Glen Rock Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Goldsboro Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Hallam Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Hanover Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Jacobus Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Jefferson Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Lewisberry Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Loganville Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Manchester Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Mount Wolf Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "New Freedom Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "New Salem Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "North York Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Railroad Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Red Lion Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Seven Valleys Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Shrewsbury Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Spring Grove Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Stewartstown Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Wellsville Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "West York Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Windsor Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Winterstown Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Wrightsville Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Yoe Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "York Haven Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Yorkana Borough",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Carroll Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Chanceford Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Codorus Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Conewago Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Dover Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "East Hopewell Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "East Manchester Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Fairview Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Fawn Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Franklin Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Heidelberg Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Hellam Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Hopewell Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Jackson Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Lower Chanceford Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Lower Windsor Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Manchester Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Manheim Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Monaghan Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Newberry Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "North Codorus Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "North Hopewell Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Paradise Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Peach Bottom Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Penn Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Shrewsbury Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Spring Garden Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Springettsbury Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Springfield Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Warrington Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Washington Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "West Manchester Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "West Manheim Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "Windsor Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	},
	{
		county: "York",
		name: "York Township",
		zoningUrl: "https://www.ycpc.org/",
		countyUrl: "https://www.ycpc.org/",
		gap: true
	}
];
/** GitHub jbarlek3-web/Land-Developmennt-and-Wholesale-Underwriting-skills-for-AI (E:\\000 New Manus Skills twin). */
var MANUS_SKILLS = [
	{
		id: "feasibility",
		name: "LandForge feasibility",
		file: "landforge-feasibility.skill",
		use: "SALDO, soils, timber, financial scripts for PA land feasibility."
	},
	{
		id: "underwriter",
		name: "Land underwriter",
		file: "land-underwriter.skill",
		use: "MAO formulas, comps, report template, development cost benchmarks."
	},
	{
		id: "lead-uw",
		name: "Land lead underwriter",
		file: "land-lead-underwriter.skill",
		use: "Screen off-market land leads before full feasibility."
	},
	{
		id: "gis-leads",
		name: "GIS off-market leads",
		file: "gis-off-market-leads.skill",
		use: "Parcel GIS filters for absentee, probate, tax-delinquent."
	},
	{
		id: "contact",
		name: "Contact acquisition",
		file: "contact-acquisition.skill",
		use: "Owner skip-trace and outreach sequencing."
	},
	{
		id: "distressed",
		name: "Distressed asset pipeline",
		file: "distressed-asset-pipeline.skill",
		use: "Tax, probate, and distress funnel."
	},
	{
		id: "cost",
		name: "Land development cost estimator",
		file: "land-development-cost-estimator.skill",
		use: "Sitework, utilities, stormwater, soft costs."
	},
	{
		id: "lookup",
		name: "Property lookup",
		file: "property-lookup.skill",
		use: "Assessor / PIN / situs resolution."
	},
	{
		id: "comps",
		name: "Property comp finder",
		file: "property-comp-finder.skill",
		use: "Sold and pending comps for ARV."
	},
	{
		id: "wholesale",
		name: "Shadow investor wholesaling",
		file: "shadow-investor-wholesaling.skill",
		use: "Assignment, ethics, PA land wholesale workflow."
	},
	{
		id: "terrain",
		name: "Terrain IQ",
		file: "terrain-iq.skill",
		use: "Slope, canopy, and buildable-area screening."
	},
	{
		id: "soil",
		name: "Rory soil analysis",
		file: "rory-soil-analysis-skill.zip",
		use: "SSURGO / PASDA soils for septic and site work."
	},
	{
		id: "timber",
		name: "Rory timber valuation",
		file: "rory-timber-valuation-skill.zip",
		use: "Cruise + stumpage DCF."
	}
];
/**
* Premier DD / feasibility stack the desk maps onto.
* Licensed platforms are listed honestly as desk analogs — not claimed as live APIs.
*/
var DATA_STACK = [
	{
		id: "openroads",
		name: "Bentley OpenRoads / OpenSite",
		family: "civil",
		role: "Roads, utilities, buildings, terrain, earthworks, rainfall runoff, drainage, street layout, 3D design alternatives.",
		analog: "Architect AI civil engine — slope classes, cut/fill, NRCS runoff, street & utility takeoff, massing schemes.",
		status: "engine",
		href: "https://www.bentley.com/software/opensite/"
	},
	{
		id: "envi",
		name: "ENVI",
		family: "imagery",
		role: "Elevation and crop / land-cover monitoring from satellite.",
		analog: "PASDA / USGS 3DEP elevation + NLCD-style cover mix (woods, ag, meadow, urban) driving CN and canopy.",
		status: "engine",
		href: "https://www.nv5geospatialsoftware.com/Products/ENVI"
	},
	{
		id: "erdas",
		name: "ERDAS IMAGINE",
		family: "imagery",
		role: "Satellite spatial processing.",
		analog: "Imagery is referenced, not classified in-app. Land-cover shares are site assumptions you can edit.",
		status: "desk",
		href: "https://www.hexagon.com/products/erdas-imagine"
	},
	{
		id: "grass",
		name: "GRASS GIS",
		family: "gis",
		role: "Open-source raster terrain, hydrology, and volume analysis.",
		analog: "Same family of operations (slope, runoff, cut/fill) implemented in the web engine.",
		status: "open",
		href: "https://grass.osgeo.org/"
	},
	{
		id: "qgis",
		name: "QGIS",
		family: "gis",
		role: "Open GIS desktop with complementary analytical functions.",
		analog: "PA Map + PASDA layers are the in-app GIS. Export remains QGIS-compatible (OGC).",
		status: "open",
		href: "https://qgis.org/"
	},
	{
		id: "mapinfo",
		name: "MapInfo",
		family: "gis",
		role: "Embeds mapped data into devices and programs.",
		analog: "Parcel identify + knowledge corpus (Drive zoning, Notion HBU) is the embed path.",
		status: "desk"
	},
	{
		id: "ogc",
		name: "Open Geospatial Consortium",
		family: "standards",
		role: "WMS / WFS / OGC API Features interoperability.",
		analog: "PASDA and FEMA NFHL are consumed as OGC-style map services on the PA Map.",
		status: "live",
		href: "https://www.ogc.org/"
	},
	{
		id: "metrostudy",
		name: "MetroStudy",
		family: "market",
		role: "New-home supply, starts, and absorption.",
		analog: "York / south-central PA market tape — months of supply, attached vs detached absorption, ASP.",
		status: "engine"
	},
	{
		id: "landvision",
		name: "LandVision",
		family: "gis",
		role: "Property records, parcel data, ownership.",
		analog: "PASDA parcels + county assessor identify (PIN, owner, acres, class, Clean & Green).",
		status: "live",
		href: "https://www.pasda.psu.edu/"
	},
	{
		id: "zonda",
		name: "Zonda",
		family: "market",
		role: "Housing market intelligence and builder supply.",
		analog: "Market module stresses absorption against county attached capacity.",
		status: "engine"
	},
	{
		id: "earth",
		name: "Google Earth",
		family: "imagery",
		role: "Visual site context, terrain exaggeration, historical imagery.",
		analog: "3D district + PA Map terrain. Open the coordinate footer in Earth for a second look.",
		status: "desk",
		href: "https://earth.google.com/"
	},
	{
		id: "pasda",
		name: "PASDA / data.pa.gov",
		family: "gis",
		role: "Pennsylvania Spatial Data Access — parcels, soils, wetlands, mines, schools.",
		analog: "Live underwrite on address search and map click.",
		status: "live",
		href: "https://www.pasda.psu.edu/"
	},
	{
		id: "fema",
		name: "FEMA NFHL",
		family: "gis",
		role: "Flood hazard zones, SFHA, BFE.",
		analog: "Live flood layer on identify + hydrology engine.",
		status: "live",
		href: "https://www.fema.gov/flood-maps"
	},
	{
		id: "ssurgo",
		name: "USDA SSURGO",
		family: "gis",
		role: "Soils for septic, infiltration, and earthwork.",
		analog: "Map unit + hydrologic soil group into CN and sitework.",
		status: "live",
		href: "https://websoilsurvey.nrcs.usda.gov/"
	},
	{
		id: "hud-gis",
		name: "HUD GIS (eGIS / Open Data)",
		family: "gis",
		role: "QCT and DDA (LIHTC 30% basis boost), Opportunity Zones, LIHTC properties, FHA insurance in force, Housing Choice Vouchers, Location Affordability Index, HUD-insured multifamily.",
		analog: "Live point/tract queries on address underwrite. Not a Novogradac license.",
		status: "live",
		href: "https://hudgis-hud.opendata.arcgis.com/"
	},
	{
		id: "fhfa-hpi",
		name: "FHFA House Price Index",
		family: "market",
		role: "Repeat-sales house prices, all-transactions metro (York-Hanover and other PA MSAs).",
		analog: "Live metro series on underwrite. Complements the desk absorption analog.",
		status: "live",
		href: "https://www.fhfa.gov/data/hpi"
	},
	{
		id: "fhfa-pudb",
		name: "FHFA Public Use Database",
		family: "market",
		role: "Annual Fannie/Freddie loan-level public tape — LTV, DTI, occupancy, purpose, tract. No addresses.",
		analog: "Open download only (~100 MB census-tract file). Not a live API. Tract FHA IIF from HUD GIS is the in-app origination proxy.",
		status: "open",
		href: "https://www.fhfa.gov/data/pudb"
	},
	{
		id: "fred",
		name: "FRED (St. Louis Fed)",
		family: "market",
		role: "Canonical tape for 30-year mortgage (MORTGAGE30US), housing starts, months' supply, PA unemployment, 10-year Treasury.",
		analog: "Live CSV when reachable: 30-year / 15-year / 5/1 ARM, starts, Census permits, manufactured-home shipments, lumber PPI, PA/York unemployment and HPI, York-Hanover days on market. Freddie Mac PMMS is the same 30-year survey FRED republishes; NY Fed SOFR is the floating-rate complement.",
		status: "live",
		href: "https://fred.stlouisfed.org/"
	},
	{
		id: "fema-msc",
		name: "FEMA Map Service Center",
		family: "gis",
		role: "Official FIRM / FIRMette search. NFHL REST is the GIS feed behind the portal.",
		analog: "Live NFHL zone, floodway, FIRM panel, LOMR/LOMA at the pin, plus OpenFEMA NFIP Community Status Book, SFHA take-up, and Stafford Act declarations. Deep link to MSC search for FIRMettes.",
		status: "live",
		href: "https://msc.fema.gov/portal/home"
	},
	{
		id: "usgs-3dep",
		name: "USGS 3DEP / EPQS",
		family: "imagery",
		role: "Point elevation and 1 m seamless DEM availability from The National Map.",
		analog: "Live Elevation Point Query Service at the pin. Terrain mesh still uses Terrarium/3DEP tiles.",
		status: "live",
		href: "https://apps.nationalmap.gov/elevation/"
	},
	{
		id: "usgs-ee",
		name: "USGS EarthExplorer",
		family: "imagery",
		role: "Bulk Landsat / NAIP / lidar scene download. Account required.",
		analog: "Portal link from the pin. NLCD 2021 land cover is queried live via MRLC (same EarthExplorer product). NAIP ImageServer is the in-app leaf-on aerial. Not a logged-in EE session.",
		status: "desk",
		href: "https://earthexplorer.usgs.gov/"
	},
	{
		id: "deal-scale",
		name: "Awesome Real Estate Investing (Deal-Scale)",
		family: "market",
		role: "Curated investor tools, listing APIs, and geospatial lists.",
		analog: "Directory only. Open feeds taken from that universe: FRED/Census BPS, Realtor.com inventory via FRED, FEMA OpenFEMA, USGS NLCD/NHD/3DEP. ATTOM / RentCast / HouseCanary / Gridics stay desk analogs — no licensed keys in this build.",
		status: "open",
		href: "https://github.com/Deal-Scale/awesome-real-estate-investing"
	},
	{
		id: "attom",
		name: "ATTOM / RentCast / HouseCanary",
		family: "market",
		role: "Licensed comps, AVM, and rental estimates.",
		analog: "Not connected. Live market tape is FRED + FHFA HPI + data.pa.gov ACS. Comp files stay internal corpus.",
		status: "desk",
		href: "https://www.attomdata.com/"
	},
	{
		id: "openfema",
		name: "OpenFEMA (NFIP + declarations)",
		family: "gis",
		role: "NFIP residential take-up, Community Status Book, Stafford Act disaster declarations by county.",
		analog: "Live county queries on address underwrite. Complements NFHL geometry from the Map Service Center.",
		status: "live",
		href: "https://www.fema.gov/about/reports-and-data/openfema"
	},
	{
		id: "nlcd",
		name: "USGS NLCD / MRLC",
		family: "imagery",
		role: "30 m Landsat land-cover class (2021) — woods, ag, developed, wetland.",
		analog: "Live GetFeatureInfo at the pin. Same raster EarthExplorer serves for bulk download.",
		status: "live",
		href: "https://www.mrlc.gov/"
	},
	{
		id: "polyhaven",
		name: "Poly Haven (CC0)",
		family: "imagery",
		role: "CC0 PBR textures, glTF site props, and HDRI lighting for the 3D district and massing.",
		analog: "Local 1k meshes/textures — modular apartment/factory facades, hydrants, benches, fire escapes, grass, asphalt, brick, roof, street lamps, cars. Not a live API.",
		status: "open",
		href: "https://polyhaven.com/"
	},
	{
		id: "nhd",
		name: "USGS NHD + WBD",
		family: "gis",
		role: "National Hydrography flowlines and HUC12 subwatersheds.",
		analog: "Live at the pin for receiving waters and NPDES context. PASDA streams remain the map overlay.",
		status: "live",
		href: "https://www.usgs.gov/national-hydrography"
	},
	{
		id: "census-bps",
		name: "Census Building Permits (via FRED)",
		family: "market",
		role: "New privately-owned housing units authorized — national (PERMIT) and Pennsylvania (PABPPRIVSA).",
		analog: "Live FRED republish of Census BPS. Not a Zonda/MetroStudy license.",
		status: "live",
		href: "https://www.census.gov/construction/bps/"
	}
];
var STACK_STATUS_LABEL = {
	live: "Live layer",
	engine: "In-app engine",
	open: "Open GIS",
	desk: "Desk analog"
};
function norm(s) {
	return (s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function findCounty(name) {
	const n = norm(name).replace(/\s+county$/, "");
	if (!n) return null;
	return COUNTY_OFFICES.find((c) => norm(c.county) === n) ?? null;
}
function findMuni(county, muni) {
	const c = norm(county).replace(/\s+county$/, "");
	const m = norm(muni);
	if (!m) return null;
	const inCounty = MUNIS.filter((row) => !c || norm(row.county) === c);
	return inCounty.find((row) => norm(row.name) === m) ?? inCounty.find((row) => norm(row.name).includes(m) || m.includes(norm(row.name).replace(/ (borough|township|city)$/, ""))) ?? null;
}
function enrichParcel(hit) {
	const county = hit.jurisdiction.county;
	const muni = hit.jurisdiction.municipality;
	return {
		office: findCounty(county),
		muni: findMuni(county, muni),
		screens: scoreBuyBoxes({
			acres: hit.parcel.acres,
			sfha: hit.flood.sfha,
			wetlands: hit.wetlands.present,
			zoningName: hit.zoning.name,
			zoningDistrict: hit.zoning.district,
			uses: hit.zoning.uses
		}),
		deal: matchDealByPin(hit.parcel.pin)
	};
}
function searchLibrary(query) {
	const q = norm(query);
	if (!q) return [...KNOWLEDGE_DEALS.map(dealHit), ...COUNTY_OFFICES.filter((c) => [
		"york",
		"lancaster",
		"dauphin",
		"cumberland",
		"adams"
	].includes(norm(c.county))).map(countyHit)];
	const hits = [];
	for (const d of KNOWLEDGE_DEALS) if (norm(`${d.name} ${d.owner} ${d.pins.join(" ")} ${d.municipality}`).includes(q)) hits.push(dealHit(d));
	for (const c of COUNTY_OFFICES) if (norm(`${c.county} ${c.dept} ${c.officer} ${c.phone}`).includes(q)) hits.push(countyHit(c));
	for (const m of MUNIS) if (norm(`${m.county} ${m.name}`).includes(q)) hits.push({
		kind: "muni",
		title: `${m.name}, ${m.county}`,
		body: m.gap ? "Not in Drive municipal CSV — route zoning through YCPC." : m.zoningUrl ?? "County planning URL on file",
		href: m.zoningUrl ?? void 0
	});
	for (const s of MANUS_SKILLS) if (norm(`${s.name} ${s.use} ${s.file}`).includes(q)) hits.push({
		kind: "skill",
		title: s.name,
		body: s.use
	});
	for (const g of GLAMPING_COMPS) if (norm(`${g.name} ${g.place} ${g.note}`).includes(q)) hits.push({
		kind: "comp",
		title: g.name,
		body: `${g.place} · ${g.note}`
	});
	for (const b of Object.values(BUY_BOXES)) if (norm(`${b.label} ${b.summary} ${b.filters.join(" ")}`).includes(q)) hits.push({
		kind: "box",
		title: b.label,
		body: b.summary
	});
	for (const s of DATA_STACK) if (norm(`${s.name} ${s.role} ${s.analog} ${s.family}`).includes(q)) hits.push({
		kind: "stack",
		title: s.name,
		body: s.analog,
		href: s.href
	});
	return hits.slice(0, 40);
}
function countyHit(c) {
	return {
		kind: "county",
		title: `${c.county} County · ${c.dept}`,
		body: [
			c.officer,
			c.phone,
			c.email
		].filter(Boolean).join(" · "),
		href: c.url
	};
}
function dealHit(d) {
	return {
		kind: "deal",
		title: d.name,
		body: `${d.acres} ac · ${d.owner} · ${d.hbu}`,
		lat: d.lat,
		lng: d.lng
	};
}
function conciergeKnowledge() {
	const york = findCounty("York");
	return [
		"Answers are source-grounded: cite PASDA/FEMA/SSURGO/YCPC/NRCS TR-55/Atlas 14/HUD GIS/FHFA HPI or the internal HBU/buy-box corpus. Never invent URLs.",
		york ? `York County Planning Commission: ${york.officer}, ${york.phone}, ${york.email}, ${york.address}, ${york.url}.` : "",
		"Municipal zoning-status CSV covers 32 counties / 1,221 munis and does NOT include York — York munis route to YCPC GIS (layer 36 setbacks).",
		`Pipeline: ${SPARTAN_LINE}`,
		"Buy boxes: DRB ≥10 ac, flood <20%, utilities 1,000 ft, GM ≥20%, IRR ≥20%. Hovnanian land-light, 8 product boxes, option control, 18-month entitlement. Domance glamping 50–100 ac, <60 min MSA, slope <5%, canopy >60%, flood <10%.",
		"Diligence desk: OpenSite analog (terrain, earthworks, NRCS TR-55, streets/utilities), ENVI-style cover/elevation, MetroStudy/Zonda absorption analog, live PASDA/FEMA NFHL/MSC/OpenFEMA/SSURGO/OGC plus HUD GIS (QCT/DDA/OZ/LIHTC/FHA IIF/HCV/LAI), FHFA HPI, FRED tape (mortgage, starts, Census permits, manufactured-home shipments, lumber, York-Hanover DOM/unemployment/HPI), USGS EPQS elevation, NLCD 2021 land cover, HUC12/NHD. PUDB is an annual GSE tape — not queried live. ATTOM/RentCast/HouseCanary/Gridics and Bentley/ENVI/ERDAS/MapInfo/MetroStudy/LandVision/Zonda are not licensed APIs. EarthExplorer is a bulk-scene portal (account required); NLCD is the live classify from that catalog.",
		"Newberry / York glamping comps on file (Conewago Glamp, Timberline @ Codorus 2026, Roundtop Chalet, Red Mill House).",
		`Manus skills: ${MANUS_SKILLS.map((s) => s.name).join("; ")}.`
	].filter(Boolean).join("\n");
}
var SPARTAN_LINE = "SPARTAN ASSET LLC assemblage, Springwood Rd & Camp Betty Washington Rd, York Township — 116.87 ac, 8 PINs led by 54000IJ026300 (69.60 RH). HBU 550 townhomes, IRR 36.46%, NPV $12.64M. Mixed-use lifestyle center not feasible (IRR −5.97%).";
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/ai.functions-DWzKAeLR.js
var underwriteAddress = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("59a9d0789e3fde1b11f79a49bfe2474e1cfe898ca90c7b2fd44c9c0a335a6070"));
var askArchitect = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("6924ef1314e4fc362c707f6a1aefa4397f16a4e85629ab8f132a555959a6e281"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-Cz4Z4B9v.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error.message || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var GROUND_CATALOG = [
	{
		id: "pasda",
		title: "PASDA — Pennsylvania Spatial Data Access",
		href: "https://www.pasda.psu.edu/",
		kind: "live",
		claim: "Statewide GIS catalog: parcels, soils, wetlands, mines, schools, municipalities.",
		tags: [
			"pasda",
			"parcel",
			"pin",
			"gis",
			"pennsylvania",
			"underwrite",
			"live"
		]
	},
	{
		id: "pasda-parcels",
		title: "PASDA Pennsylvania Parcels",
		href: "https://apps.pasda.psu.edu/arcgis/rest/services/PA_Parcels/MapServer/1",
		kind: "live",
		claim: "PIN and parcel geometry used on identify and address underwrite.",
		tags: [
			"parcel",
			"pin",
			"acres",
			"lot",
			"assessed",
			"owner",
			"spartan",
			"assemblage"
		]
	},
	{
		id: "ycpc",
		title: "York County Planning Commission",
		href: "https://www.ycpc.org/",
		kind: "office",
		claim: "Zoning / SALDO desk for York County. Municipal CSV does not cover York.",
		tags: [
			"york",
			"ycpc",
			"zoning",
			"saldo",
			"pritchard",
			"township",
			"contact",
			"entitlement",
			"sketch"
		]
	},
	{
		id: "ycpc-zoning",
		title: "YCPC zoning districts (York County GIS layer 36)",
		href: "https://mapservices.pasda.psu.edu/server/rest/services/pasda/YorkCounty/MapServer/36",
		kind: "live",
		claim: "Setbacks MIN_FRONT / MIN_SIDE / MIN_LOT_SI / MAX_BLDG_H on map click.",
		tags: [
			"york",
			"zoning",
			"setback",
			"ycpc",
			"layer"
		]
	},
	{
		id: "ycpc-parcels",
		title: "YCPC open parcels (ArcGIS)",
		href: "https://arcweb1.ycpc.org/server/rest/services/OPEN_DATA/Parcels/FeatureServer/0",
		kind: "live",
		claim: "York County parcel identify used on the PA Map.",
		tags: [
			"york",
			"ycpc",
			"parcel",
			"pin",
			"map"
		]
	},
	{
		id: "fema-nfhl",
		title: "FEMA National Flood Hazard Layer",
		href: "https://www.fema.gov/flood-maps/national-flood-hazard-layer",
		kind: "live",
		claim: "SFHA, flood zone, BFE on live underwrite and hydrology risk.",
		tags: [
			"flood",
			"sfha",
			"fema",
			"nfhl",
			"bfe",
			"zone",
			"clomr",
			"risk"
		]
	},
	{
		id: "nri",
		title: "FEMA National Risk Index",
		href: "https://hazards.fema.gov/nri/",
		kind: "live",
		claim: "Census-tract risk score, expected annual loss, SoVI, resilience.",
		tags: [
			"nri",
			"risk",
			"sovi",
			"wildfire",
			"landslide",
			"riverine"
		]
	},
	{
		id: "ssurgo",
		title: "USDA Web Soil Survey (SSURGO)",
		href: "https://websoilsurvey.nrcs.usda.gov/",
		kind: "live",
		claim: "Map unit and hydrologic soil group for CN, septic, and earthwork.",
		tags: [
			"soil",
			"ssurgo",
			"hsg",
			"septic",
			"infiltration",
			"musym"
		]
	},
	{
		id: "nwi",
		title: "USFWS National Wetlands Inventory",
		href: "https://www.fws.gov/program/national-wetlands-inventory",
		kind: "live",
		claim: "NWI wetland presence, type, and acreage at the pin.",
		tags: [
			"wetland",
			"nwi",
			"delineation",
			"npdes",
			"buffer"
		]
	},
	{
		id: "tr55",
		title: "NRCS TR-55 Urban Hydrology for Small Watersheds",
		href: "https://www.nrcs.usda.gov/conservation-basics/water/nrcs-hh-tools-models",
		kind: "standard",
		claim: "Runoff Q = (P−0.2S)² / (P+0.8S), S = 1000/CN − 10. Curve numbers by cover × HSG.",
		tags: [
			"nrcs",
			"tr-55",
			"tr55",
			"runoff",
			"cn",
			"curve",
			"hydrology",
			"detention",
			"storm"
		]
	},
	{
		id: "atlas14",
		title: "NOAA Atlas 14 precipitation frequency (PA)",
		href: "https://hdsc.nws.noaa.gov/pfds/pfds_map_cont.html?bkmrk=pa",
		kind: "standard",
		claim: "York County 24-hr depths used on the desk: 2.85 / 4.55 / 5.6 / 7.2 in.",
		tags: [
			"atlas",
			"noaa",
			"rainfall",
			"precipitation",
			"york",
			"storm",
			"2-yr",
			"100-yr"
		]
	},
	{
		id: "census-geocoder",
		title: "U.S. Census Bureau geocoder",
		href: "https://geocoding.geo.census.gov/geocoder/",
		kind: "live",
		claim: "Address match that seeds PASDA point queries.",
		tags: [
			"address",
			"geocode",
			"census",
			"locator"
		]
	},
	{
		id: "pa-income",
		title: "data.pa.gov ACS income & poverty",
		href: "https://data.pa.gov/resource/6npu-erdk.json",
		kind: "live",
		claim: "County median household income, per capita, poverty rate.",
		tags: [
			"income",
			"acs",
			"poverty",
			"market",
			"county"
		]
	},
	{
		id: "pa-pop",
		title: "data.pa.gov Census population estimates",
		href: "https://data.pa.gov/resource/hv5f-e4e3.json",
		kind: "live",
		claim: "County population vintage used on the live underwrite.",
		tags: [
			"population",
			"census",
			"county",
			"market"
		]
	},
	{
		id: "dep-mines",
		title: "PASDA DEP digitized mined areas",
		href: "https://mapservices.pasda.psu.edu/server/rest/services/pasda/DEP2/MapServer/1",
		kind: "live",
		claim: "Underground mined ground flag and nearby wells / tanks.",
		tags: [
			"mine",
			"mining",
			"dep",
			"geotech",
			"noncoal",
			"well",
			"tank"
		]
	},
	{
		id: "mpc",
		title: "Pennsylvania Municipalities Planning Code (Act 247)",
		href: "https://www.legis.state.pa.us/cfdocs/legis/LI/uconsCheck.cfm?txtType=HTM&yr=1968&sessInd=0&smthLwInd=0&act=247",
		kind: "standard",
		claim: "SALDO / zoning enabling statute for sketch plan and subdivision.",
		tags: [
			"saldo",
			"mpc",
			"act 247",
			"subdivision",
			"ordinance",
			"entitlement"
		]
	},
	{
		id: "opensite-engine",
		title: "Architect AI civil engine (OpenSite analog)",
		path: "/diligence",
		kind: "engine",
		claim: "Slope classes, cut/fill, street & utility takeoff, massing. Not a Bentley license.",
		tags: [
			"opensite",
			"openroads",
			"earthwork",
			"cut",
			"fill",
			"street",
			"utility",
			"civil",
			"diligence"
		]
	},
	{
		id: "civil-2026",
		title: "2026 south-central PA civil benchmarks (desk)",
		path: "/diligence",
		kind: "engine",
		claim: "Cut $14/cy, fill $18, export $28, rock $48, street $440/lf, sewer $185, water $95, storm $140.",
		tags: [
			"cost",
			"civil",
			"price",
			"2026",
			"street",
			"sewer",
			"takeoff"
		]
	},
	{
		id: "spartan-hbu",
		title: "Spartan assemblage HBU memo (internal corpus)",
		path: "/diligence",
		kind: "corpus",
		claim: "116.87 ac, 8 PINs, 550 townhomes IRR 36.46% / NPV $12.64M. Mixed-use IRR −5.97% not feasible.",
		tags: [
			"spartan",
			"springwood",
			"betty",
			"hbu",
			"irr",
			"npv",
			"townhome",
			"550",
			"assemblage",
			"116"
		]
	},
	{
		id: "springwood-hbu",
		title: "2605 Springwood Road memo (internal corpus)",
		path: "/diligence",
		kind: "corpus",
		claim: "Separate 7.36 ac memo — not part of the 116.87 ac Spartan assemblage.",
		tags: [
			"springwood",
			"7.36",
			"2605"
		]
	},
	{
		id: "buybox-drb",
		title: "DRB Homes buy box (internal corpus)",
		kind: "corpus",
		claim: "≥10 ac, flood <20%, utilities 1,000 ft, GM ≥20%, unlevered IRR ≥20%.",
		tags: [
			"drb",
			"buy box",
			"buybox",
			"irr",
			"margin"
		]
	},
	{
		id: "buybox-hov",
		title: "K. Hovnanian buy box (internal corpus)",
		kind: "corpus",
		claim: "Land-light option control, eight product boxes, entitlement ≤18 months.",
		tags: [
			"hovnanian",
			"townhome",
			"option",
			"product"
		]
	},
	{
		id: "buybox-dom",
		title: "Domance glamping buy box (internal corpus)",
		kind: "corpus",
		claim: "50–100 ac, <60 min MSA, slope <5%, canopy >60%, flood <10%.",
		tags: [
			"domance",
			"glamp",
			"glamping",
			"canopy"
		]
	},
	{
		id: "market-analog",
		title: "South-central PA absorption analog (desk)",
		path: "/diligence",
		kind: "market",
		claim: "County attached ~9.4/mo, months supply 5.2. Not a licensed Zonda or MetroStudy pull.",
		tags: [
			"zonda",
			"metrostudy",
			"absorption",
			"sellout",
			"market",
			"attached"
		]
	},
	{
		id: "elm-comps",
		title: "1428 Elm Street comps (internal tape)",
		path: "/residential",
		kind: "corpus",
		claim: "ARV $845k. 1432 Elm sold $850k (14 days). MAO ~$562k at 70% ARV minus rehab.",
		tags: [
			"elm",
			"sfr",
			"arv",
			"mao",
			"comp",
			"flip"
		]
	},
	{
		id: "highland-tape",
		title: "2844 Highland Ave rent tape (internal)",
		path: "/multifamily",
		kind: "corpus",
		claim: "Fourplex $1.25M. Mark-to-market 2BR $2,850 / 1BR $2,100, 5% vacancy, mid-7 cap.",
		tags: [
			"highland",
			"fourplex",
			"cap",
			"noi",
			"rent",
			"multifamily"
		]
	},
	{
		id: "central-hbu",
		title: "1205 N. Central Ave HBU (desk)",
		path: "/feasibility",
		kind: "corpus",
		claim: "4,400 sf R-3 infill, west sewer easement, 3-unit townhome series, 3,200 sf, green light.",
		tags: [
			"central",
			"infill",
			"easement",
			"r-3",
			"townhome"
		]
	},
	{
		id: "ogc",
		title: "Open Geospatial Consortium",
		href: "https://www.ogc.org/",
		kind: "standard",
		claim: "WMS / WFS / OGC API Features — how PASDA and FEMA layers are consumed.",
		tags: [
			"ogc",
			"wms",
			"wfs"
		]
	},
	{
		id: "nhd",
		title: "USGS National Hydrography Dataset",
		href: "https://www.usgs.gov/national-hydrography/national-hydrography-dataset",
		kind: "live",
		claim: "Streams and hydrography on the PA Map.",
		tags: [
			"hydro",
			"stream",
			"nhd",
			"drainage"
		]
	},
	{
		id: "hud-qct",
		title: "HUD 2026 Qualified Census Tracts",
		href: "https://hudgis-hud.opendata.arcgis.com/datasets/HUD::qualified-census-tracts-2026/about",
		kind: "live",
		claim: "LIHTC QCT — 30% eligible-basis boost for new construction / rehab in the tract.",
		tags: [
			"qct",
			"lihtc",
			"tax credit",
			"basis",
			"affordable",
			"hud",
			"qualified census"
		]
	},
	{
		id: "hud-dda",
		title: "HUD 2026 Difficult Development Areas",
		href: "https://hudgis-hud.opendata.arcgis.com/datasets/HUD::difficult-development-areas-2026/about",
		kind: "live",
		claim: "Small/metro DDA — same 30% LIHTC basis boost, zip-based for 2026 small DDAs.",
		tags: [
			"dda",
			"lihtc",
			"difficult development",
			"hud",
			"basis"
		]
	},
	{
		id: "hud-oz",
		title: "HUD Opportunity Zones",
		href: "https://hudgis-hud.opendata.arcgis.com/",
		kind: "live",
		claim: "Qualified Opportunity Zone tract from HUD GIS.",
		tags: [
			"opportunity zone",
			"oz",
			"qoz",
			"tax",
			"hud"
		]
	},
	{
		id: "hud-lihtc",
		title: "HUD LIHTC property inventory",
		href: "https://hudgis-hud.opendata.arcgis.com/",
		kind: "live",
		claim: "Placed-in-service LIHTC projects near the pin (units, allocation year).",
		tags: [
			"lihtc",
			"tax credit",
			"affordable",
			"multifamily",
			"hud"
		]
	},
	{
		id: "hud-fha",
		title: "HUD FHA insurance in force by tract",
		href: "https://hudgis-hud.opendata.arcgis.com/",
		kind: "live",
		claim: "Count and unpaid principal of FHA-insured single-family loans in the census tract.",
		tags: [
			"fha",
			"iif",
			"mortgage",
			"origination",
			"hud",
			"insured"
		]
	},
	{
		id: "hud-lai",
		title: "HUD Location Affordability Index v3",
		href: "https://hudgis-hud.opendata.arcgis.com/",
		kind: "live",
		claim: "Typical household housing + transportation cost as % of income; renter share; commute.",
		tags: [
			"lai",
			"affordability",
			"h+t",
			"rent",
			"commute",
			"hud"
		]
	},
	{
		id: "fhfa-hpi",
		title: "FHFA House Price Index (metro all-transactions)",
		href: "https://www.fhfa.gov/data/hpi",
		kind: "live",
		claim: "Repeat-sales index for York-Hanover and other PA metros. Not Case-Shiller.",
		tags: [
			"fhfa",
			"hpi",
			"house price",
			"appreciation",
			"york-hanover",
			"metro"
		]
	},
	{
		id: "fhfa-pudb",
		title: "FHFA Public Use Database",
		href: "https://www.fhfa.gov/data/pudb",
		kind: "market",
		claim: "Annual Fannie/Freddie public tape at census tract — LTV, DTI, occupancy, purpose. No live API; ~100 MB download.",
		tags: [
			"pudb",
			"gse",
			"fannie",
			"freddie",
			"ltv",
			"dti",
			"fhfa",
			"enterprise"
		]
	},
	{
		id: "hud-hcv",
		title: "HUD Housing Choice Vouchers by tract",
		href: "https://hudgis-hud.opendata.arcgis.com/",
		kind: "live",
		claim: "Public-housing-authority HCV count and share of occupied units in the tract.",
		tags: [
			"hcv",
			"voucher",
			"section 8",
			"housing choice",
			"hud"
		]
	},
	{
		id: "hud-mf",
		title: "HUD insured multifamily properties",
		href: "https://hudgis-hud.opendata.arcgis.com/",
		kind: "live",
		claim: "FHA-insured or Section 8 multifamily properties near the pin.",
		tags: [
			"hud multifamily",
			"section 8",
			"insured",
			"fha mf"
		]
	},
	{
		id: "fred",
		title: "FRED — Federal Reserve Bank of St. Louis",
		href: "https://fred.stlouisfed.org/",
		kind: "live",
		claim: "Canonical 30-year mortgage (MORTGAGE30US), 15-year, 5/1 ARM, housing starts, Census permits, manufactured-home shipments (SHTSAUS), lumber PPI, PA/York unemployment, PA/York HPI, York-Hanover days on market.",
		tags: [
			"fred",
			"mortgage",
			"rate",
			"housing starts",
			"permit",
			"treasury",
			"unemployment",
			"macro",
			"manufactured",
			"mh",
			"lumber",
			"york-hanover",
			"days on market"
		]
	},
	{
		id: "freddie-pmms",
		title: "Freddie Mac Primary Mortgage Market Survey",
		href: "https://www.freddiemac.com/pmms",
		kind: "live",
		claim: "Weekly 30-year / 15-year survey. FRED MORTGAGE30US republishes this series.",
		tags: [
			"pmms",
			"freddie",
			"mortgage",
			"30-year",
			"rate"
		]
	},
	{
		id: "sofr",
		title: "NY Fed SOFR",
		href: "https://www.newyorkfed.org/markets/reference-rates/sofr",
		kind: "live",
		claim: "Secured Overnight Financing Rate — construction / floating-rate complement, not a 30-year mortgage.",
		tags: [
			"sofr",
			"fed",
			"floating",
			"construction loan"
		]
	},
	{
		id: "fema-msc",
		title: "FEMA Map Service Center",
		href: "https://msc.fema.gov/portal/home",
		kind: "live",
		claim: "Official FIRM / FIRMette search. Deep-linked from the pin. NFHL REST is the GIS behind the portal. OpenFEMA adds NFIP take-up, Community Status Book, and Stafford Act declarations.",
		tags: [
			"msc",
			"firm",
			"firmette",
			"flood map",
			"fema",
			"panel",
			"nfip",
			"crs",
			"loma",
			"lomr",
			"disaster"
		]
	},
	{
		id: "usgs-epqs",
		title: "USGS Elevation Point Query Service (3DEP)",
		href: "https://epqs.nationalmap.gov/v1/json",
		kind: "live",
		claim: "Bare-earth elevation in feet at the coordinate from The National Map.",
		tags: [
			"usgs",
			"3dep",
			"elevation",
			"epqs",
			"dem",
			"lidar"
		]
	},
	{
		id: "usgs-nlcd",
		title: "USGS National Land Cover Database (NLCD 2021)",
		href: "https://www.mrlc.gov/viewer/",
		kind: "live",
		claim: "30 m Landsat land-cover class at the pin. Same product catalogued on EarthExplorer; queried live via MRLC WMS.",
		tags: [
			"nlcd",
			"land cover",
			"landsat",
			"canopy",
			"wetland",
			"usgs",
			"mrlc"
		]
	},
	{
		id: "usgs-wbd",
		title: "USGS Watershed Boundary Dataset (HUC12)",
		href: "https://www.usgs.gov/national-hydrography/watershed-boundary-dataset",
		kind: "live",
		claim: "12-digit hydrologic unit (subwatershed) containing the pin — receiving waters for NPDES / MS4.",
		tags: [
			"huc",
			"watershed",
			"wbd",
			"npdes",
			"ms4",
			"usgs"
		]
	},
	{
		id: "usgs-nhd",
		title: "USGS National Hydrography Dataset",
		href: "https://www.usgs.gov/national-hydrography/national-hydrography-dataset",
		kind: "live",
		claim: "NHD flowline within 400 m of the pin (named stream or perennial/intermittent code).",
		tags: [
			"nhd",
			"stream",
			"hydrography",
			"usgs",
			"flowline"
		]
	},
	{
		id: "usgs-earthexplorer",
		title: "USGS EarthExplorer",
		href: "https://earthexplorer.usgs.gov/",
		kind: "office",
		claim: "Bulk Landsat / NAIP / lidar scene catalog. Account required to download. Not a live classify API.",
		tags: [
			"earthexplorer",
			"landsat",
			"naip",
			"scene",
			"usgs"
		]
	},
	{
		id: "deal-scale",
		title: "Awesome Real Estate Investing (Deal-Scale)",
		href: "https://github.com/Deal-Scale/awesome-real-estate-investing",
		kind: "market",
		claim: "Curated investor directory. Open feeds we actually wire: FRED/Census BPS, FEMA OpenFEMA, USGS NLCD/NHD. ATTOM / RentCast / HouseCanary / Gridics are licensed APIs — not wired here.",
		tags: [
			"attom",
			"rentcast",
			"housecanary",
			"gridics",
			"deal-scale",
			"listing api"
		]
	},
	{
		id: "polyhaven",
		title: "Poly Haven",
		href: "https://polyhaven.com/",
		kind: "standard",
		claim: "CC0 PBR textures, modular apartment/factory facade meshes, site props, and HDRI used in the 3D district and massing — not a photogrammetry survey of the pin.",
		tags: [
			"polyhaven",
			"3d",
			"mesh",
			"texture",
			"hdri",
			"gltf",
			"pbr",
			"massing"
		]
	}
];
var CATALOG_INDEX = new Map(GROUND_CATALOG.map((s) => [s.id, s]));
function sourcesByIds(ids) {
	const out = [];
	const seen = /* @__PURE__ */ new Set();
	for (const id of ids) {
		const s = CATALOG_INDEX.get(id);
		if (s && !seen.has(s.id)) {
			seen.add(s.id);
			out.push(s);
		}
	}
	return out;
}
function tokens(s) {
	return s.toLowerCase().replace(/[^a-z0-9.%]+/g, " ").split(/\s+/).filter((w) => w.length > 1);
}
function officeSource(county, muni) {
	const office = findCounty(county);
	if (!office) return null;
	const href = findMuni(county, muni)?.zoningUrl || office.url;
	return {
		id: `office-${office.county.toLowerCase().replace(/\s+/g, "-")}`,
		title: `${office.county} County · ${office.dept}`,
		href,
		kind: "office",
		claim: [
			office.officer,
			office.phone,
			office.email
		].filter(Boolean).join(" · ") || "Planning / zoning contact on file.",
		tags: [
			office.county.toLowerCase(),
			"zoning",
			"contact"
		]
	};
}
function liveHits(report) {
	if (!report) return [];
	return report.sources.filter((s) => s.status === "ok" && s.url).slice(0, 8).map((s) => ({
		id: `live-${s.id}`,
		title: s.label,
		href: s.url,
		kind: "live",
		claim: s.note ?? "Live layer hit at this point.",
		tags: [s.id]
	}));
}
function retrieveSources(query, opts = {}) {
	const q = tokens(`${query} ${opts.intent ?? ""} ${opts.siteId ?? ""} ${opts.county ?? ""} ${opts.municipality ?? ""}`).join(" ");
	const scored = [];
	for (const src of GROUND_CATALOG) {
		let score = 0;
		for (const tag of src.tags) if (q.includes(tag)) score += tag.length > 5 ? 3 : 2;
		if (opts.intent === "hydro" && [
			"tr55",
			"atlas14",
			"ssurgo",
			"fema-nfhl",
			"fema-msc",
			"nwi",
			"usgs-nhd",
			"usgs-wbd"
		].includes(src.id)) score += 4;
		if (opts.intent === "civil" && [
			"opensite-engine",
			"civil-2026",
			"mpc"
		].includes(src.id)) score += 4;
		if (opts.intent === "market" && [
			"market-analog",
			"pa-income",
			"pa-pop",
			"fhfa-hpi",
			"fhfa-pudb",
			"hud-lai",
			"fred",
			"freddie-pmms",
			"sofr",
			"deal-scale"
		].includes(src.id)) score += 4;
		if (opts.intent === "risk" && [
			"fema-nfhl",
			"fema-msc",
			"nwi",
			"dep-mines",
			"nri",
			"ssurgo",
			"hud-qct",
			"hud-lai",
			"usgs-nlcd"
		].includes(src.id)) score += 4;
		if (opts.intent === "diligence" && [
			"opensite-engine",
			"tr55",
			"atlas14",
			"pasda",
			"ycpc",
			"hud-qct",
			"fhfa-hpi",
			"fred",
			"usgs-epqs",
			"usgs-nlcd",
			"fema-msc"
		].includes(src.id)) score += 3;
		if (opts.intent === "underwrite" && [
			"pasda",
			"pasda-parcels",
			"fema-nfhl",
			"fema-msc",
			"ssurgo",
			"census-geocoder",
			"hud-qct",
			"hud-dda",
			"hud-oz",
			"hud-lihtc",
			"hud-lai",
			"fhfa-hpi",
			"usgs-epqs"
		].includes(src.id)) score += 3;
		if (opts.siteId === "spartan" && src.id === "spartan-hbu") score += 8;
		if (opts.siteId === "springwood" && src.id === "springwood-hbu") score += 8;
		if (opts.siteId === "elm" && src.id === "elm-comps") score += 8;
		if (opts.siteId === "highland" && src.id === "highland-tape") score += 8;
		if (opts.siteId === "central" && src.id === "central-hbu") score += 8;
		if (score > 0) scored.push({
			src,
			score
		});
	}
	scored.sort((a, b) => b.score - a.score);
	const picked = [];
	const seen = /* @__PURE__ */ new Set();
	const push = (s) => {
		if (!s || seen.has(s.id)) return;
		seen.add(s.id);
		picked.push(s);
	};
	for (const row of scored) push(row.src);
	push(officeSource(opts.county, opts.municipality));
	for (const s of liveHits(opts.live)) push(s);
	const limit = opts.limit ?? 10;
	return picked.slice(0, limit);
}
function groundForPack(pack, live) {
	const ids = [
		"pasda",
		"pasda-parcels",
		"opensite-engine",
		"tr55",
		"atlas14",
		"ssurgo",
		"fema-nfhl",
		"civil-2026",
		"market-analog",
		"mpc",
		"hud-qct",
		"fhfa-hpi",
		"fred",
		"fema-msc",
		"usgs-epqs",
		"usgs-nlcd",
		"usgs-wbd"
	];
	if (pack.site.county.toLowerCase() === "york") ids.splice(2, 0, "ycpc", "ycpc-parcels", "ycpc-zoning");
	if (pack.site.id === "spartan") ids.push("spartan-hbu");
	if (pack.site.id === "springwood") ids.push("springwood-hbu");
	if (pack.site.id === "central") ids.push("central-hbu");
	if (pack.site.id === "elm") ids.push("elm-comps");
	if (pack.site.id === "highland") ids.push("highland-tape");
	if (pack.site.wetlandShare > 0 || pack.risk.flags.some((f) => /wetland/i.test(f))) ids.push("nwi");
	if (pack.site.mined) ids.push("dep-mines");
	if (live?.housing?.qct2026 || live?.housing?.dda2026) ids.push("hud-qct", "hud-dda", "hud-lihtc");
	if (live?.housing?.opportunityZone) ids.push("hud-oz");
	if (live?.housing?.laiHtPct != null) ids.push("hud-lai");
	const base = sourcesByIds(ids);
	const office = officeSource(pack.site.county, pack.site.municipality);
	const liveSrc = liveHits(live);
	const out = [];
	const seen = /* @__PURE__ */ new Set();
	for (const s of [
		...base,
		office,
		...liveSrc
	]) {
		if (!s || seen.has(s.id)) continue;
		seen.add(s.id);
		out.push(s);
	}
	return out.slice(0, 18);
}
function cite(sources, id) {
	const i = sources.findIndex((s) => s.id === id);
	return i >= 0 ? `[${i + 1}]` : "";
}
function withSources(ids, write) {
	const sources = sourcesByIds(ids);
	return {
		text: write((id) => cite(sources, id)),
		sources
	};
}
function groundingPrompt(sources) {
	if (!sources.length) return "";
	return [
		"Grounding sources. Cite every zoning, hydrology, HBU, civil, or market claim with [n] matching this list. Do not invent URLs, contacts, or sources. Licensed Bentley / Zonda / MetroStudy / ENVI are analogs — never cite them as live pulls.",
		...sources.map((s, i) => {
			const loc = s.href ?? (s.path ? `in-app ${s.path}` : "internal corpus — no public URL");
			return `[${i + 1}] ${s.title} — ${loc} — ${s.claim}`;
		}),
		"End the answer with a single line: CITED: 1,2,5 (the numbers you used)."
	].join("\n");
}
function parseGrounded(text, retrieved) {
	const raw = text.trim();
	const citedLine = raw.match(/\nCITED:\s*([0-9, ]+)\s*$/i);
	const body = citedLine ? raw.slice(0, citedLine.index).trim() : raw;
	const fromLine = citedLine ? citedLine[1].split(/[,\s]+/).map(Number).filter((n) => n > 0) : [];
	const fromBody = [...body.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]));
	const nums = [.../* @__PURE__ */ new Set([...fromLine, ...fromBody])].sort((a, b) => a - b);
	if (!nums.length) return {
		text: body,
		sources: retrieved
	};
	const picked = [];
	const remap = /* @__PURE__ */ new Map();
	for (const n of nums) {
		const src = retrieved[n - 1];
		if (!src || remap.has(n)) continue;
		remap.set(n, picked.length + 1);
		picked.push(src);
	}
	return {
		text: body.replace(/\[(\d+)\]/g, (_, d) => {
			const next = remap.get(Number(d));
			return next ? `[${next}]` : "";
		}),
		sources: picked.length ? picked : retrieved
	};
}
function looksLikePaAddress(q) {
	const t = q.trim();
	if (t.length < 8) return false;
	const hasNumber = /\d/.test(t);
	const hasPa = /\bPA\b|\bPennsylvania\b/i.test(t);
	const hasCity = t.includes(",");
	return hasNumber && (hasPa || hasCity);
}
function usePaLookup() {
	const nav = useNavigate();
	const { setLiveReport, setLookupError, setLookupBusy, setOverlay } = useAppState();
	return async (address) => {
		setLookupBusy(true);
		setLookupError(null);
		setOverlay("none");
		nav({ to: "/feasibility" });
		try {
			const report = await underwriteAddress({ data: { address } });
			setLiveReport(report);
		} catch (error) {
			setLookupError(error instanceof Error ? error.message : "Lookup failed");
		} finally {
			setLookupBusy(false);
		}
	};
}
function SourceAnchor({ source, children, className }) {
	if (source.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: source.href,
		target: "_blank",
		rel: "noreferrer",
		className,
		children
	});
	if (source.path) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: source.path,
		className,
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children
	});
}
function GroundedCopy({ text, sources }) {
	const parts = text.split(/(\[\d+\])/g);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-sm leading-relaxed whitespace-pre-wrap",
		children: parts.map((part, i) => {
			const m = part.match(/^\[(\d+)\]$/);
			if (!m) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, i);
			const n = Number(m[1]);
			const src = sources[n - 1];
			if (!src) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, i);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SourceAnchor, {
				source: src,
				className: "inline-flex align-super font-mono text-xs text-secondary hover:underline ml-0.5",
				children: [
					"[",
					n,
					"]"
				]
			}, i);
		})
	});
}
function SourceList({ sources, dense = false, heading = "Sources" }) {
	if (!sources.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: dense ? "mt-3" : "mt-4 pt-3 border-t border-hairline",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-xs uppercase tracking-wider text-secondary mb-2",
			children: heading
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "space-y-1",
			children: sources.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: `flex gap-2 text-xs leading-5 ${dense ? "" : "min-h-11 items-start py-1"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-secondary shrink-0",
					children: [
						"[",
						i + 1,
						"]"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SourceAnchor, {
						source: s,
						className: "text-secondary hover:underline inline-flex items-center gap-1",
						children: [s.title, s.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "link",
							size: 12
						}) : null]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-on-surface-variant",
						children: [" — ", s.claim]
					})]
				})]
			}, s.id))
		})]
	});
}
var FEAS_STEPS = [
	"Reading zoning overlay and height envelope",
	"Solving setbacks against the west easement",
	"Testing highest-and-best-use programs",
	"Building residual land value"
];
function Overlays() {
	const { overlay, setOverlay, explorerMode, setExplorerMode, units, setUnits, gis, setGis, notifications, markRead, lookupBusy, setMapFocus } = useAppState();
	const nav = useNavigate();
	const lookup = usePaLookup();
	const [query, setQuery] = (0, import_react.useState)("");
	const [step, setStep] = (0, import_react.useState)(0);
	const [libTab, setLibTab] = (0, import_react.useState)("search");
	(0, import_react.useEffect)(() => {
		if (overlay === "library") setLibTab("planning");
		if (overlay === "search") setLibTab("search");
	}, [overlay]);
	(0, import_react.useEffect)(() => {
		if (overlay !== "feasibility" && overlay !== "underwriting") {
			setStep(0);
			return;
		}
		setStep(0);
		const t = window.setInterval(() => {
			setStep((s) => s + 1);
		}, 700);
		return () => window.clearInterval(t);
	}, [overlay]);
	const hits = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		if (!q) return ASSET_LIST;
		return ASSET_LIST.filter((a) => [
			a.name,
			a.address,
			a.district,
			a.zoning,
			a.kind,
			...a.tags
		].join(" ").toLowerCase().includes(q));
	}, [query]);
	const libHits = (0, import_react.useMemo)(() => searchLibrary(query), [query]);
	if (overlay === "none") return null;
	if (overlay === "search" || overlay === "library") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: overlay === "library" ? "Zoning & buy-box library" : "Search the district",
		onClose: () => setOverlay("none"),
		wide: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mb-4",
				onSubmit: (e) => {
					e.preventDefault();
					if (looksLikePaAddress(query)) lookup(query);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					autoFocus: true,
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: "PIN, municipality, YCPC, DRB, Spartan, or a PA address",
					className: "w-full bg-surface-container-lowest/70 border border-hairline rounded-lg px-4 py-3 outline-none focus:border-secondary-container"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-on-surface-variant mt-2",
					children: "Drive zoning contacts · Notion buy boxes / HBU · Manus skills. York County is not in the municipal CSV — YCPC is the zoning desk."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5 mb-4",
				children: [
					["search", "Search"],
					["planning", "Planning"],
					["boxes", "Buy boxes"],
					["pipeline", "Pipeline"],
					["skills", "Skills"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setLibTab(id),
					className: `px-3 py-2 rounded-full text-xs font-mono min-h-11 border ${libTab === id ? "bg-secondary-container text-on-secondary-container border-secondary-container" : "border-hairline text-on-surface-variant"}`,
					children: label
				}, id))
			}),
			libTab === "search" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [
					overlay === "search" ? hits.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "w-full text-left p-3 rounded-lg bg-on-surface/5 hover:bg-on-surface/10 flex justify-between min-h-11",
						onClick: () => {
							nav({ to: pathForView(viewForAsset(a.id)) });
							setOverlay("none");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium",
							children: a.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-on-surface-variant",
							children: [
								a.district,
								" · ",
								a.zoning
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs uppercase text-secondary",
							children: a.kind
						})]
					}, a.id)) : null,
					libHits.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "w-full text-left p-3 rounded-lg bg-on-surface/5 hover:bg-on-surface/10 min-h-11",
						onClick: () => {
							if (h.lat != null && h.lng != null) {
								setMapFocus({
									lat: h.lat,
									lng: h.lng
								});
								nav({ to: "/map" });
								setOverlay("none");
								return;
							}
							if (h.href) window.open(h.href, "_blank", "noopener,noreferrer");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: h.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs uppercase text-secondary",
								children: h.kind
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-on-surface-variant mt-1",
							children: h.body
						})]
					}, `${h.kind}-${h.title}-${i}`)),
					hits.length === 0 && libHits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-on-surface-variant",
						children: "No parcels or library rows matched."
					}) : null
				]
			}) : null,
			libTab === "planning" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: COUNTY_OFFICES.filter((c) => query.trim() ? c.county.toLowerCase().includes(query.trim().toLowerCase()) : true).slice().sort((a, b) => {
					const pin = [
						"York",
						"Lancaster",
						"Dauphin",
						"Cumberland",
						"Adams",
						"Franklin"
					];
					const ia = pin.indexOf(a.county);
					const ib = pin.indexOf(b.county);
					if (ia === -1 && ib === -1) return a.county.localeCompare(b.county);
					if (ia === -1) return 1;
					if (ib === -1) return -1;
					return ia - ib;
				}).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: c.url,
					target: "_blank",
					rel: "noreferrer",
					className: "block p-3 rounded-lg bg-on-surface/5 hover:bg-on-surface/10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-medium",
							children: [
								c.county,
								" · ",
								c.dept
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-on-surface-variant mt-1",
							children: [
								c.officer ?? "—",
								" · ",
								c.phone,
								c.email ? ` · ${c.email}` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-on-surface-variant",
							children: c.address
						})
					]
				}, c.county))
			}) : null,
			libTab === "boxes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-3 gap-3",
				children: [Object.values(BUY_BOXES).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-hairline p-4 bg-surface-container-lowest/50",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg mb-1",
							children: b.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-on-surface-variant mb-3",
							children: b.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "text-xs space-y-1 text-on-surface-variant",
							children: b.filters.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["· ", f] }, f))
						})
					]
				}, b.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-3 rounded-lg border border-hairline p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg mb-2",
						children: "Newberry / York glamping comps"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 gap-2",
						children: GLAMPING_COMPS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: g.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-on-surface-variant",
								children: [
									g.place,
									" · ",
									g.note
								]
							})]
						}, g.name))
					})]
				})]
			}) : null,
			libTab === "pipeline" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: KNOWLEDGE_DEALS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "w-full text-left p-4 rounded-lg bg-on-surface/5 hover:bg-on-surface/10 min-h-11",
					onClick: () => {
						setMapFocus({
							lat: d.lat,
							lng: d.lng
						});
						nav({ to: "/map" });
						setOverlay("none");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg",
							children: d.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-on-surface-variant",
							children: [
								d.owner,
								" · ",
								d.acres,
								" ac · ",
								d.municipality
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-xs text-tertiary",
							children: d.stage
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm mt-2",
						children: d.note
					})]
				}, d.id))
			}) : null,
			libTab === "skills" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid md:grid-cols-2 gap-2",
				children: MANUS_SKILLS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 rounded-lg bg-on-surface/5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-medium",
							children: s.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-xs text-secondary mt-1",
							children: s.file
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-on-surface-variant mt-1",
							children: s.use
						})
					]
				}, s.id))
			}) : null,
			overlay === "search" && looksLikePaAddress(query) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: lookupBusy,
				onClick: () => void lookup(query),
				className: "mt-4 w-full bg-secondary-container text-on-secondary-container rounded-lg py-3 text-sm disabled:opacity-40 min-h-11",
				children: lookupBusy ? "Querying Pennsylvania layers…" : "Underwrite Pennsylvania address"
			}) : null
		]
	});
	if (overlay === "settings") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Workspace settings",
		onClose: () => setOverlay("none"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2",
					children: "Explorer mode"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: ["fast", "precision"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setExplorerMode(m),
						className: `capitalize rounded-lg py-2 border min-h-11 ${explorerMode === m ? "border-secondary-container bg-secondary-container/20" : "border-hairline"}`,
						children: m
					}, m))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2",
					children: "Units"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: ["imperial", "metric"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setUnits(m),
						className: `capitalize rounded-lg py-2 border min-h-11 ${units === m ? "border-secondary-container bg-secondary-container/20" : "border-hairline"}`,
						children: m
					}, m))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center justify-between min-h-11",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GIS overlays" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: gis,
						onChange: (e) => setGis(e.target.checked)
					})]
				})
			]
		})
	});
	if (overlay === "notifications") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Alerts",
		onClose: () => setOverlay("none"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2",
			children: notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "w-full text-left p-3 rounded-lg bg-on-surface/5 hover:bg-on-surface/10 min-h-11",
				onClick: () => {
					markRead(n.id);
					nav({ to: pathForView(n.href) });
					setOverlay("none");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: n.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-on-surface-variant",
							children: n.time
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-on-surface-variant mt-1",
						children: n.body
					}),
					n.unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 inline-block w-2 h-2 rounded-full bg-secondary-container" }) : null
				]
			}, n.id))
		})
	});
	if (overlay === "feasibility") {
		const model = landModel({
			lotSf: LAND.lotSf,
			stories: LAND.stories
		});
		const running = step < FEAS_STEPS.length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			title: "Full feasibility",
			onClose: () => setOverlay("none"),
			wide: true,
			children: running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3 py-6",
				children: FEAS_STEPS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: i < step ? "check" : i === step ? "spinner" : "circle",
						className: i <= step ? "text-tertiary" : "text-on-surface-variant"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: i <= step ? "" : "text-on-surface-variant",
						children: s
					})]
				}, s))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-2 gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase text-tertiary-fixed mb-2",
							children: "Verdict"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-3xl mb-4",
							children: ["Green Light — ", LAND.hbu]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-on-surface-variant mb-4",
							children: "After the 10′ west easement setback, the lot still supports a 3-unit townhome series inside the 35′ envelope."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "space-y-2 font-mono text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Buildable area" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [model.buildable.toLocaleString(), " sf"] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Hard cost" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: money(model.hardCost) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Gross development value" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: money(model.gdv) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-tertiary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Residual land value" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: money(model.residual) })]
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-surface-container-lowest/70 rounded-lg p-4 text-sm leading-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs uppercase text-on-surface-variant mb-2",
								children: "Program"
							}),
							"Three 3-story townhomes, 2-car rear lane, shared court. Ground-floor living with stacked bedrooms. Utility corridor held 10′ off the west property line.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
								sources: sourcesByIds([
									"central-hbu",
									"pasda",
									"ycpc"
								]),
								dense: true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
						onClick: () => {
							setOverlay("none");
							nav({ to: "/diligence" });
						},
						children: "Open Diligence Desk"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
						onClick: () => {
							setOverlay("none");
							nav({ to: "/diligence" });
						},
						children: "Pin to pipeline"
					})
				]
			})
		});
	}
	if (overlay === "underwriting") {
		const res = residentialModel(RESIDENTIAL);
		const mf = multifamilyModel({
			acquisition: MULTIFAMILY.acquisition,
			units: MULTIFAMILY.units,
			vacancy: MULTIFAMILY.vacancy,
			opex: MULTIFAMILY.opex,
			holdYears: 5
		});
		const running = step < FEAS_STEPS.length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			title: "Full underwriting",
			onClose: () => setOverlay("none"),
			wide: true,
			children: running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3 py-6",
				children: [
					"Pulling comps",
					"Stabilizing rents",
					"Stressing vacancy",
					"Rolling cash-flow"
				].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: i < step ? "check" : "circle",
						className: i <= step ? "text-secondary" : "text-on-surface-variant"
					}), s]
				}, s))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-2 gap-6 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-surface-container-lowest/70 rounded-lg p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl mb-3",
								children: "1428 Elm Street"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"MAO ",
								money(res.mao),
								" · ROI ",
								pct(res.roi),
								" · ",
								res.weeks,
								" week reno"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
								sources: sourcesByIds(["elm-comps"]),
								dense: true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-surface-container-lowest/70 rounded-lg p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl mb-3",
								children: "2844 Highland Ave"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"NOI ",
								money(mf.noi),
								" · Cap ",
								pct(mf.cap, 2),
								" · 5-yr IRR ",
								pct(mf.irr)
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, {
								sources: sourcesByIds(["highland-tape"]),
								dense: true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
						onClick: () => setOverlay("termsheet"),
						children: "Open term sheet"
					})
				]
			})
		});
	}
	if (overlay === "termsheet") {
		const mf = multifamilyModel({
			acquisition: MULTIFAMILY.acquisition,
			units: MULTIFAMILY.units,
			vacancy: MULTIFAMILY.vacancy,
			opex: MULTIFAMILY.opex,
			holdYears: 5
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
			title: "Term sheet — 2844 Highland Ave",
			onClose: () => setOverlay("none"),
			wide: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-mono text-sm space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Purchase price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: money(MULTIFAMILY.acquisition) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stabilized NOI" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: money(mf.noi) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entry cap" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pct(mf.cap, 2) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "5 years" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Target IRR" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pct(mf.irr) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vacancy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "5.0%" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-on-surface-variant mt-4",
					children: "Non-binding summary for internal IC use. Not an offer to sell securities."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceList, { sources: sourcesByIds(["highland-tape"]) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
						onClick: () => window.print(),
						children: "Print"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
						onClick: () => setOverlay("none"),
						children: "Close"
					})]
				})
			]
		});
	}
	return null;
}
var TOP = [
	{
		to: "/",
		label: "Explorer",
		id: "home"
	},
	{
		to: "/map",
		label: "PA Map",
		id: "map"
	},
	{
		to: "/feasibility",
		label: "Feasibility",
		id: "feasibility"
	},
	{
		to: "/diligence",
		label: "Diligence",
		id: "diligence"
	},
	{
		to: "/operations",
		label: "Operations",
		id: "operations"
	}
];
var SIDE = [
	{
		to: "/map",
		label: "PA 3D Map",
		icon: "map",
		id: "map"
	},
	{
		to: "/diligence",
		label: "DD & Risk",
		icon: "clipboard-check",
		id: "diligence"
	},
	{
		to: "/concierge",
		label: "Concierge",
		icon: "bot",
		id: "concierge"
	},
	{
		to: "/residential",
		label: "Residential",
		icon: "home",
		id: "residential"
	},
	{
		to: "/multifamily",
		label: "Multifamily",
		icon: "building",
		id: "multifamily"
	},
	{
		to: "/feasibility",
		label: "Land",
		icon: "mountain",
		id: "feasibility"
	},
	{
		to: "/operations",
		label: "Operations",
		icon: "dashboard",
		id: "operations"
	}
];
function isActive(pathname, id) {
	if (id === "home") return pathname === "/" || pathname === "/explore";
	if (id === "map") return pathname.startsWith("/map");
	if (id === "feasibility") return pathname.startsWith("/feasibility");
	if (id === "diligence") return pathname.startsWith("/diligence");
	return pathname.startsWith(`/${id}`);
}
function Shell() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const nav = useNavigate();
	const { overlay, setOverlay, selectedId, notifications, bumpAnalysis, explorerMode, mapFocus } = useAppState();
	const [mobileNav, setMobileNav] = (0, import_react.useState)(false);
	const unread = notifications.filter((n) => n.unread).length;
	const hideSidebar = pathname === "/operations";
	const onMap = pathname.startsWith("/map");
	const coordLat = mapFocus?.lat ?? (selectedId ? ASSETS[selectedId].lat : 39.9546);
	const coordLng = mapFocus?.lng ?? (selectedId ? ASSETS[selectedId].lng : -76.751);
	function startAnalysis() {
		bumpAnalysis();
		if (selectedId) {
			nav({ to: pathForView(viewForAsset(selectedId)) });
			return;
		}
		if (pathname.startsWith("/residential") || pathname.startsWith("/multifamily")) {
			setOverlay("underwriting");
			return;
		}
		if (pathname.startsWith("/feasibility") || pathname.startsWith("/diligence")) {
			nav({ to: "/diligence" });
			return;
		}
		nav({ to: "/feasibility" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-dvh w-full relative text-on-surface flex-1 min-h-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "no-print glass-nav fixed top-0 inset-x-0 z-50 h-16 flex items-center justify-between px-4 md:px-10 border-b",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-6 md:gap-8 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "md:hidden text-on-surface-variant p-2 min-h-11 min-w-11",
							onClick: () => setMobileNav((v) => !v),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "menu" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "font-display text-xl md:text-3xl font-bold tracking-tight truncate text-on-surface",
							children: "ARCHITECT AI"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden md:flex items-center gap-6 pt-1",
							children: TOP.map((item) => {
								const active = isActive(pathname, item.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: item.to,
									className: `text-sm pb-1 border-b-2 transition-colors ${active ? "text-secondary-container border-secondary-container font-semibold" : "text-on-surface-variant border-transparent hover:text-primary"}`,
									children: item.label
								}, item.to);
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 md:gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "hidden lg:flex items-center gap-2 glass-panel rounded-full px-3 py-2 text-sm text-on-surface-variant w-60 min-h-11",
							onClick: () => setOverlay("search"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "search",
								size: 18
							}), "Search parcels, zoning..."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "relative p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-on-surface/5 min-h-11 min-w-11",
							onClick: () => setOverlay(overlay === "notifications" ? "none" : "notifications"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "notifications" }), unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary-container" }) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-on-surface/5 min-h-11 min-w-11",
							onClick: () => setOverlay(overlay === "settings" ? "none" : "settings"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "settings" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-full overflow-hidden border border-hairline ml-1 bg-surface-container-highest",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-linear-to-br from-secondary-container to-surface-container-highest" })
						})
					]
				})]
			}),
			!hideSidebar ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `no-print glass-nav fixed left-0 top-16 z-40 h-[calc(100%-64px)] w-64 rounded-r-xl border-r flex-col py-5 ${mobileNav ? "flex" : "hidden md:flex"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 pb-4 border-b border-hairline flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-lg border border-hairline bg-surface-container-highest flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "bot",
								className: "text-secondary-container"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-semibold",
							children: "AI Concierge"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-tertiary",
							children: "Ready to analyze"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex-1 flex flex-col gap-1 px-2 pt-4",
						children: [SIDE.map((item) => {
							const active = isActive(pathname, item.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: item.to,
								onClick: () => setMobileNav(false),
								className: `mx-2 p-3 flex items-center gap-3 rounded-lg text-sm transition-colors min-h-11 ${active ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant hover:bg-surface-container-highest/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: item.icon }), item.label]
							}, item.label);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setMobileNav(false);
								setOverlay("library");
							},
							className: `mx-2 p-3 flex items-center gap-3 rounded-lg text-sm transition-colors min-h-11 ${overlay === "library" ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant hover:bg-surface-container-highest/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "library" }), "Zoning library"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 mt-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: startAnalysis,
							className: "w-full bg-secondary-container text-on-secondary-container font-mono text-xs py-3 rounded-lg hover:bg-accent-hover flex items-center justify-center gap-2 min-h-11",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "analytics",
								size: 18
							}), "Start Analysis"]
						})
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `h-full pt-16 ${hideSidebar ? "" : "md:pl-64"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}),
			!onMap && !pathname.startsWith("/diligence") && !pathname.startsWith("/operations") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "no-print hidden lg:flex flex-col items-start gap-1 fixed bottom-6 left-4 md:left-72 z-20 glass-panel rounded-lg px-4 py-3 pointer-events-none",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-xs uppercase tracking-widest text-tertiary font-semibold",
						children: "© 2026 Precision Intelligence"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-mono text-xs text-on-surface-variant",
						children: [
							"Lat: ",
							coordLat.toFixed(4),
							"° N"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-mono text-xs text-on-surface-variant",
						children: [
							"Long: ",
							Math.abs(coordLng).toFixed(4),
							"° W"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-mono text-xs text-on-surface-variant flex items-center gap-2 pt-1 mt-1 border-t border-hairline w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-secondary-container" }),
							"Mode: ",
							explorerMode === "fast" ? "Fast Explorer" : "Precision"
						]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlays, {})
		]
	});
}
var styles_default = "/assets/styles-DN1vvNFn.css";
var APP_NAME = "Architect AI";
var Route$10 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "theme-color",
				content: "#111415"
			},
			{
				name: "description",
				content: "Institutional real-estate intelligence — 3D district, PA map, premier DD / feasibility / risk reports, and AI concierge."
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppStateProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$8 = () => import("./routes-DpTDEfQQ.mjs");
var Route$9 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./concierge-G5JDeq8Y.mjs");
var Route$8 = createFileRoute("/concierge")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./diligence-BBzaN0iP.mjs");
var Route$7 = createFileRoute("/diligence")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./explore-qapf9sfz.mjs");
var Route$6 = createFileRoute("/explore")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./feasibility-CjgdxN23.mjs");
var Route$5 = createFileRoute("/feasibility")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./map-Djnqsb5M.mjs").then((n) => n.t);
var Route$4 = createFileRoute("/map")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./multifamily-BcWjUBsX.mjs");
var Route$3 = createFileRoute("/multifamily")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./operations-DXOWU3XM.mjs");
var Route$2 = createFileRoute("/operations")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./residential-Sx-gtrl4.mjs");
var Route$1 = createFileRoute("/residential")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$9.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$10
	}),
	ConciergeRoute: Route$8.update({
		id: "/concierge",
		path: "/concierge",
		getParentRoute: () => Route$10
	}),
	DiligenceRoute: Route$7.update({
		id: "/diligence",
		path: "/diligence",
		getParentRoute: () => Route$10
	}),
	ExploreRoute: Route$6.update({
		id: "/explore",
		path: "/explore",
		getParentRoute: () => Route$10
	}),
	FeasibilityRoute: Route$5.update({
		id: "/feasibility",
		path: "/feasibility",
		getParentRoute: () => Route$10
	}),
	MapRoute: Route$4.update({
		id: "/map",
		path: "/map",
		getParentRoute: () => Route$10
	}),
	MultifamilyRoute: Route$3.update({
		id: "/multifamily",
		path: "/multifamily",
		getParentRoute: () => Route$10
	}),
	OperationsRoute: Route$2.update({
		id: "/operations",
		path: "/operations",
		getParentRoute: () => Route$10
	}),
	ResidentialRoute: Route$1.update({
		id: "/residential",
		path: "/residential",
		getParentRoute: () => Route$10
	})
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { STACK_STATUS_LABEL as _, getRouter as a, looksLikePaAddress as c, router_exports as d, sourcesByIds as f, DATA_STACK as g, askArchitect as h, cite as i, parseGrounded as l, withSources as m, SourceList as n, groundForPack as o, usePaLookup as p, __exportAll as r, groundingPrompt as s, GroundedCopy as t, retrieveSources as u, conciergeKnowledge as v, enrichParcel as y };

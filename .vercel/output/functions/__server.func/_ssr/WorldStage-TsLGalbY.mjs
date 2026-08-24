import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../react-vendor+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/WorldStage-TsLGalbY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WORLD_SCENE_REV = "polyhaven-v4";
function WorldStage(props) {
	const [World, setWorld] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./World-Bvfd0Eym.mjs").then((mod) => {
			if (live) setWorld(() => mod.World);
		});
		return () => {
			live = false;
		};
	}, []);
	if (!World) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-0 bg-surface-container-lowest" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(World, { ...props }, WORLD_SCENE_REV);
}
//#endregion
export { WorldStage as t };

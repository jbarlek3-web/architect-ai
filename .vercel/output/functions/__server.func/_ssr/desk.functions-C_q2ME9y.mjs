import { t as createServerFn } from "./ssr.mjs";
import { c as createServerRpc, d as loadMacroTape } from "./desk-feeds.server-CEKmN-Vh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/desk.functions-C_q2ME9y.js
var getMacroTape_createServerFn_handler = createServerRpc({
	id: "3c34decd08fd35f10e70288fe832693c344a6d734551f4afe55051cdf3cf389b",
	name: "getMacroTape",
	filename: "src/lib/desk.functions.ts"
}, (opts) => getMacroTape.__executeServer(opts));
var getMacroTape = createServerFn({ method: "GET" }).handler(getMacroTape_createServerFn_handler, async () => loadMacroTape());
//#endregion
export { getMacroTape_createServerFn_handler };

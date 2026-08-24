import { createServerFn } from "@tanstack/react-start";
import { loadMacroTape } from "@/lib/desk-feeds.server";

export const getMacroTape = createServerFn({ method: "GET" }).handler(async () => loadMacroTape());

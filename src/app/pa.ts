import { underwriteAddress } from "@/lib/ai.functions";
import { pathForView, useAppState, viewForAsset } from "./state";
import type { PaReport } from "./types";
import { useNavigate } from "@tanstack/react-router";

export function looksLikePaAddress(q: string): boolean {
  const t = q.trim();
  if (t.length < 8) return false;
  const hasNumber = /\d/.test(t);
  const hasPa = /\bPA\b|\bPennsylvania\b/i.test(t);
  const hasCity = t.includes(",");
  return hasNumber && (hasPa || hasCity);
}

export function usePaLookup() {
  const nav = useNavigate();
  const { setLiveReport, setLookupError, setLookupBusy, setOverlay } = useAppState();
  return async (address: string) => {
    setLookupBusy(true);
    setLookupError(null);
    setOverlay("none");
    void nav({ to: "/feasibility" });
    try {
      const report = (await underwriteAddress({ data: { address } })) as PaReport;
      setLiveReport(report);
    } catch (error) {
      setLookupError(error instanceof Error ? error.message : "Lookup failed");
    } finally {
      setLookupBusy(false);
    }
  };
}

export { pathForView, viewForAsset };

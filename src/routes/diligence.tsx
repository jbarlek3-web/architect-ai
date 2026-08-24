import { createFileRoute } from "@tanstack/react-router";
import { Diligence } from "@/pages/Diligence";

export const Route = createFileRoute("/diligence")({
  component: Diligence,
});

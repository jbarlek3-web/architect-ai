import { createFileRoute } from "@tanstack/react-router";
import { PaMapView } from "@/pages/PaMapView";

export const Route = createFileRoute("/map")({ component: PaMapView });

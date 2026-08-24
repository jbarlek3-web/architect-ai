import { createFileRoute } from "@tanstack/react-router";
import { Concierge } from "@/pages/Concierge";

export const Route = createFileRoute("/concierge")({ component: Concierge });

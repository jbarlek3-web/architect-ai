import { createFileRoute } from "@tanstack/react-router";
import { WorldView } from "@/pages/WorldView";

export const Route = createFileRoute("/feasibility")({
  component: () => <WorldView view="feasibility" />,
});

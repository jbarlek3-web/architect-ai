import { createFileRoute } from "@tanstack/react-router";
import { WorldView } from "@/pages/WorldView";

export const Route = createFileRoute("/residential")({
  component: () => <WorldView view="residential" />,
});

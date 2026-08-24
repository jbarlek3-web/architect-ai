import { createFileRoute } from "@tanstack/react-router";
import { WorldView } from "@/pages/WorldView";

export const Route = createFileRoute("/explore")({
  component: () => <WorldView view="explorer" />,
});

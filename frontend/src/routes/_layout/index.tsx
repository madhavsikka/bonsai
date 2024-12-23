import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/pages/HomePage";

export const Route = createFileRoute("/_layout/")({
  component: Dashboard,
});

function Dashboard() {
  return <HomePage />;
}

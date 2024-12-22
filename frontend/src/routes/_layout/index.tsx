import { createFileRoute } from "@tanstack/react-router";

import useAuth from "../../hooks/useAuth";
import { HomePage } from "@/pages/HomePage";

export const Route = createFileRoute("/_layout/")({
  component: Dashboard,
});

function Dashboard() {
  const { user: currentUser } = useAuth();

  return <HomePage />;
}

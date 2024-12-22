import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { Sidebar } from "@/components/sidebar/Sidebar";
import UserMenu from "@/components/Common/UserMenu";
import useAuth, { isLoggedIn } from "@/hooks/useAuth";
import { Spinner } from "@/components/ui/Spinner";

export const Route = createFileRoute("/_layout")({
  component: Layout,
  beforeLoad: async () => {
    if (!isLoggedIn()) {
      throw redirect({
        to: "/login",
      });
    }
  },
});

function Layout() {
  const { isLoading } = useAuth();

  return (
    <div className="flex h-full w-full">
      <Sidebar />
      {isLoading ? (
        <div className="flex justify-center items-center h-full w-full">
          <Spinner />
        </div>
      ) : (
        <Outlet />
      )}
    </div>
  );
}

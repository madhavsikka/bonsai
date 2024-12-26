import { Sidebar } from "@/components/sidebar/Sidebar";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/flows")({
  component: Flows,
});

function Flows() {
  return (
    <div className="flex h-full w-full">
      <Sidebar />
      <div className="w-full h-full">
        <iframe
          src="http://localhost:3000/flows/"
          className="w-full h-full border-none"
          title="Flow Editor"
        />
      </div>
    </div>
  );
}

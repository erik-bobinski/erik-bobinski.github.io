import { Outlet, createRootRoute } from "@tanstack/react-router";
import Sidebar from "../components/Sidebar/Sidebar";

export const Route = createRootRoute({
  component: () => (
    <div className="flex md:flex-row flex-col min-h-screen">
      <aside className="md:fixed md:top-0 md:left-0 md:w-[280px] md:h-screen md:border-r md:border-border md:overflow-y-auto relative w-full border-b border-border p-6 md:p-8">
        <Sidebar />
      </aside>
      <main className="md:ml-[280px] flex-1 p-6 md:p-8 md:pr-12 max-w-[900px]">
        <Outlet />
      </main>
    </div>
  ),
});

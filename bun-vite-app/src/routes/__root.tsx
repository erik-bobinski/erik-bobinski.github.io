import { Outlet, createRootRoute } from "@tanstack/react-router";
import Sidebar from "../components/Sidebar/Sidebar";

export const Route = createRootRoute({
  component: () => (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  ),
});

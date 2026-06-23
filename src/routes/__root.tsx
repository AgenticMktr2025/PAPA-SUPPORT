import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="flex min-h-screen">
      <Nav />
      <main className="flex-1 md:ml-56 pb-20 md:pb-0">
        <Outlet />
      </main>
    </div>
  );
}

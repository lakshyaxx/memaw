import { Outlet } from "react-router";
import { Navigation } from "./navigation";
import { Footer } from "./footer";
import { FloatingNavBar } from "./floating-nav-bar";
import { CustomCursor } from "./custom-cursor";
import { ScrollProgress } from "./scroll-progress";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <CustomCursor />
      <Navigation />
      <FloatingNavBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
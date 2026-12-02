import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";
import { usePathname } from "@/lib/router";

const Schemes = lazy(() => import("@/pages/schemes"));

function Routes() {
  const path = usePathname();
  if (path === "/") return <Home />;
  if (path === "/schemes" || path.startsWith("/schemes/")) return <Schemes />;
  return <NotFound />;
}

function App() {
  return (
    <TooltipProvider>
      <Toaster />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<div className="min-h-screen bg-warm-mesh" />}>
            <Routes />
          </Suspense>
        </main>
        <Footer />
      </div>
    </TooltipProvider>
  );
}

export default App;

import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { StickyContactBar } from "../components/layout/StickyContactBar";
import { ScrollToTop } from "../components/layout/ScrollToTop";
import { CtaBanner } from "../components/sections/CtaBanner";

export function MainLayout() {
  const { pathname } = useLocation();
  const showCta = pathname !== "/contact";

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased selection:bg-navy-100 selection:text-navy-900">
      <ScrollToTop />
      <Navbar />
      <main className="overflow-x-hidden">
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      {showCta && <CtaBanner />}
      <Footer />
      <StickyContactBar />
    </div>
  );
}

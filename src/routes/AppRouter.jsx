import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import AppLayout from "../layouts/AppLayout";
import RouteSeo from "../seo/RouteSeo";
// Home loads with the first bundle (it is the landing page and holds the LCP image).
// Every other page is split into its own chunk and fetched only when visited.
import HomePage from "../pages/HomePage";

const OurServices = lazy(() => import("../pages/OurServices"));
const HowItWorks = lazy(() => import("../pages/HowItWorks"));
const PanchayatModal = lazy(() => import("../pages/PanchayatModal"));
const UrbanPartner = lazy(() => import("../pages/UrbanPartner"));
const Franchise = lazy(() => import("../pages/Franchise"));
const Support = lazy(() => import("../pages/Support"));
const AboutUs = lazy(() => import("../pages/AboutUs"));
const ContactUs = lazy(() => import("../pages/ContactUs"));

// Suspense per page keeps the header/footer (AppLayout) on screen while a page chunk loads.
const page = (Component) => (
  <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
    <Component />
  </Suspense>
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const AppRouter = () => {
  return (
    <>
      <Router>
        <ScrollToTop />
        <RouteSeo />
        <Toaster position="top-right" richColors closeButton />
        <div className="flex flex-col min-h-screen">
          <main className="flex-grow">
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/our-services" element={page(OurServices)} />
                <Route path="/how-it-works" element={page(HowItWorks)} />
                <Route path="/panchayat-modal" element={page(PanchayatModal)} />
                <Route path="/urban-partner" element={page(UrbanPartner)} />
                <Route path="/franchise" element={page(Franchise)} />
                <Route path="/support" element={page(Support)} />
                <Route path="/about-us" element={page(AboutUs)} />
                <Route path="/contact-us" element={page(ContactUs)} />
              </Route>

              <Route path="*" element={<p>Not Found</p>} />
            </Routes>
          </main>
        </div>
      </Router>
    </>
  );
};

export default AppRouter;

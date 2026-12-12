import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "@/components/ui/sonner";
import LandingPage from "@/pages/LandingPage";
import DashboardLayout from "@/layouts/DashboardLayout";
import DashboardSectionPlaceholder from "@/components/navigation/DashboardSectionPlaceholder";
import { Nav } from "@/components/site/Nav";
import { VideoAdsFlow } from "@/components/site/VideoAdsFlow";
import AdsSection from "@/pages/AdsSection";
import { CampaignPlanner } from "@/components/site/CampaignPlanner";

const BooksPage = lazy(() => import("@/pages/BooksPage"));
const BookReaderPage = lazy(() => import("@/pages/BookReaderPage"));
const QuestionnairePage = lazy(() => import("@/pages/QuestionnairePage"));
const BusinessPage = lazy(() => import("@/pages/BusinessPage"));
const OnboardingPage = lazy(() => import("@/pages/OnboardingPage"));

const ScrollManager = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [businessName, setBusinessName] = useState("");

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.13, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<LandingPage businessName={businessName} onBusinessName={setBusinessName} />} />
          <Route
            path="/books"
            element={
              <Suspense fallback={<div className="min-h-screen bg-paper" />}>
                <BooksPage />
              </Suspense>
            }
          />
          <Route
            path="/books/:slug"
            element={
              <Suspense fallback={<div className="min-h-screen bg-paper" />}>
                <BookReaderPage />
              </Suspense>
            }
          />
          <Route
            path="/questionnaire"
            element={
              <Suspense fallback={<div className="min-h-screen bg-paper" />}>
                <QuestionnairePage />
              </Suspense>
            }
          />
          <Route
            path="/onboarding"
            element={
              <Suspense fallback={<div className="min-h-screen bg-[#F7F6FA]" />}>
                <OnboardingPage />
              </Suspense>
            }
          />
          <Route path="/video-ads" element={<><Nav /><VideoAdsFlow /></>} />
          <Route element={<DashboardLayout />}>
            <Route path="/business" element={<BusinessPage />} />
            <Route path="/customer" element={<DashboardSectionPlaceholder title="Customer" />} />
            <Route path="/plan" element={<div className="dashboard-page dashboard-page-planner"><CampaignPlanner /></div>} />
            <Route path="/ads" element={<div className="dashboard-page dashboard-page-ads"><AdsSection /></div>} />
            <Route path="/tools" element={<DashboardSectionPlaceholder title="Tools" />} />
          </Route>
        </Routes>
        <Toaster position="top-center" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;

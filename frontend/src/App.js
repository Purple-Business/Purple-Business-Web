import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "@/components/ui/sonner";
import LandingPage from "@/pages/LandingPage";
import CityPage from "@/pages/CityPage";
import DashboardLayout from "@/layouts/DashboardLayout";
import DashboardSectionPlaceholder from "@/components/navigation/DashboardSectionPlaceholder";
import { Nav } from "@/components/site/Nav";
import { VideoAdsFlow } from "@/components/site/VideoAdsFlow";
import AdsSection from "@/pages/AdsSection";
import { CampaignPlanner } from "@/components/site/CampaignPlanner";

// Check with your team whether main's components (BooksIndex, BookReader) replace these:
const BooksIndex = lazy(() => import("@/components/books/BooksIndex"));
const BookReader = lazy(() => import("@/components/books/BookReader"));
const PortalApp = lazy(() => import("@/portal/PortalApp"));

const QuestionnairePage = lazy(() => import("@/pages/QuestionnairePage"));
const CustomerAiPage = lazy(() => import("@/pages/CustomerAiPage"));
const OnboardingPage = lazy(() => import("@/pages/OnboardingPage"));
const CampaignPartsScreen = lazy(() => import("@/components/onboarding/CampaignPartsScreen"));
const HowAdsReachPeopleScreen = lazy(() => import("@/components/onboarding/HowAdsReachPeopleScreen"));
const CampaignPartyScreen = lazy(() => import("@/components/onboarding/CampaignPartyScreen"));
const CompetitorAdSearchScreen = lazy(() => import("@/components/competitor-ads/CompetitorAdSearchScreen"));
const PricingPlanScreen = lazy(() => import("@/components/onboarding/PricingPlanScreen"));
const AutopayApprovalScreen = lazy(() => import("@/components/onboarding/AutopayApprovalScreen"));

const ScrollManager = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function OnboardingStepRoute({ Component, callbackProp, nextPath }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const handleAdvance = () => {
    if (pathname !== nextPath) {
      navigate(nextPath);
    }
  };
  return <Component {...{ [callbackProp]: handleAdvance }} />;
}

function PricingPlanRoute() {
  const navigate = useNavigate();
  return (
    <PricingPlanScreen
      onSubscribe={() => navigate("/onboarding/autopay")}
      onContinueFree={() => navigate("/business")}
    />
  );
}

function AutopayApprovalRoute() {
  const navigate = useNavigate();
  return (
    <AutopayApprovalScreen
      onApprove={() => navigate("/business")}
      onDecline={() => navigate("/onboarding/pricing")}
      onBack={() => navigate("/onboarding/pricing")}
    />
  );
}

export function AppRoutes({ businessName = "", onBusinessName = () => {} }) {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<LandingPage businessName={businessName} onBusinessName={onBusinessName} />} />
        <Route path="/explore" element={<LandingPage businessName={businessName} onBusinessName={onBusinessName} />} />
        <Route path="/city" element={<CityPage />} />
        
        {/* Updated from main */}
        <Route
          path="/books"
          element={
            <Suspense fallback={<div className="min-h-screen bg-paper" />}>
              <BooksIndex />
            </Suspense>
          }
        />
        <Route
          path="/books/:slug"
          element={
            <Suspense fallback={<div className="min-h-screen bg-paper" />}>
              <BookReader />
            </Suspense>
          }
        />
        <Route
          path="/business/*"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#f9f9fb]" />}>
              <PortalApp />
            </Suspense>
          }
        />

        {/* Kept from customer-ai-build */}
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
        <Route
          path="/onboarding/campaign-parts"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#F8F9FB]" />}>
              <OnboardingStepRoute Component={CampaignPartsScreen} callbackProp="onContinue" nextPath="/onboarding/how-ads-reach-people" />
            </Suspense>
          }
        />
        <Route
          path="/onboarding/how-ads-reach-people"
          element={
            <Suspense fallback={<div className="min-h-screen bg-white" />}>
              <OnboardingStepRoute Component={HowAdsReachPeopleScreen} callbackProp="onGetStarted" nextPath="/onboarding/campaign-party" />
            </Suspense>
          }
        />
        <Route
          path="/onboarding/campaign-party"
          element={
            <Suspense fallback={<div className="min-h-screen bg-white" />}>
              <OnboardingStepRoute Component={CampaignPartyScreen} callbackProp="onGetStarted" nextPath="/onboarding/competitor-ad-search" />
            </Suspense>
          }
        />
        <Route
          path="/onboarding/competitor-ad-search"
          element={
            <Suspense fallback={<div className="min-h-screen bg-white" />}>
              <OnboardingStepRoute
                Component={CompetitorAdSearchScreen}
                callbackProp="onContinue"
                nextPath="/onboarding/pricing"
              />
            </Suspense>
          }
        />
        <Route
          path="/onboarding/pricing"
          element={
            <Suspense fallback={<div className="min-h-screen bg-white" />}>
              <PricingPlanRoute />
            </Suspense>
          }
        />
        <Route
          path="/onboarding/autopay"
          element={
            <Suspense fallback={<div className="min-h-screen bg-white" />}>
              <AutopayApprovalRoute />
            </Suspense>
          }
        />
        <Route path="/video-ads" element={<><Nav /><VideoAdsFlow /></>} />
        <Route path="/customer-ai" element={<Navigate to="/customer" replace />} />

        <Route element={<DashboardLayout />}>
          <Route path="/customer" element={<CustomerAiPage />} />
          <Route path="/plan" element={<div className="dashboard-page dashboard-page-planner"><CampaignPlanner /></div>} />
          <Route path="/ads" element={<div className="dashboard-page dashboard-page-ads"><AdsSection /></div>} />
          <Route path="/tools" element={<DashboardSectionPlaceholder title="Tools" />} />
        </Route>
      </Routes>
    </>
  );
}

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
        <AppRoutes businessName={businessName} onBusinessName={setBusinessName} />
        <Toaster position="top-center" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;
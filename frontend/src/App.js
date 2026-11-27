import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import "@/App.css";
import Lenis from "lenis";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Compare } from "@/components/site/Story";
import { CreativeWall, VideoAds } from "@/components/site/Advertising";
import { TimeBack } from "@/components/site/Growth";
import { Calculator, Pricing, Founders, Team } from "@/components/site/Package";
import { FinalCTA, Faq, Footer } from "@/components/site/Closing";
import { scrollToId } from "@/components/site/shared";
import BottomNavigation from "@/components/app/navigation/BottomNavigation";
import DashboardSectionPlaceholder from "@/components/app/navigation/DashboardSectionPlaceholder";

const BooksIndex = lazy(() => import("@/components/books/BooksIndex"));
const BookReader = lazy(() => import("@/components/books/BookReader"));
const Questionnaire = lazy(() => import("@/components/questionnaire/Questionnaire"));
const BusinessHeroShowcase = lazy(() => import("@/components/app/business/BusinessHeroShowcase"));
const BusinessOnboardingProgress = lazy(() => import("@/components/app/business/BusinessOnboardingProgress"));
const GoogleProfileCard = lazy(() => import("@/components/app/business/GoogleProfileCard"));
const PurpleBusinessPageCard = lazy(() => import("@/components/app/business/PurpleBusinessPageCard"));
const WhatYouSellSection = lazy(() => import("@/components/app/business/WhatYouSellSection"));
const BusinessIntegrationsSection = lazy(() => import("@/components/app/business/BusinessIntegrationsSection"));
const SearchAnalyticsSection = lazy(() => import("@/components/app/business/SearchAnalyticsSection"));

const ScrollManager = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

const Landing = ({ businessName, onBusinessName }) => {
    const location = useLocation();
    useEffect(() => {
        if (location.state?.scrollTo) {
            const target = location.state.scrollTo;
            const t = setTimeout(() => scrollToId(target), 120);
            window.history.replaceState({}, "");
            return () => clearTimeout(t);
        }
    }, [location.state]);

    return (
        <>
            <Nav />
            <main>
                <Hero businessName={businessName} onBusinessName={onBusinessName} />
                <Marquee />
                <Compare />
                <VideoAds />
                <CreativeWall />
                <TimeBack />
                <Calculator />
                <Pricing />
                <Founders />
                <Team />
                <FinalCTA businessName={businessName} onBusinessName={onBusinessName} />
                <Faq />
            </main>
            <Footer />
        </>
    );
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
        <div className="App bg-paper font-body text-ink">
            <BrowserRouter>
                <ScrollManager />
                <Routes>
                    <Route path="/" element={<Landing businessName={businessName} onBusinessName={setBusinessName} />} />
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
                        path="/questionnaire"
                        element={
                            <Suspense fallback={<div className="min-h-screen bg-paper" />}>
                                <Questionnaire />
                            </Suspense>
                        }
                    />
                    <Route
                        element={
                            <div className="min-h-screen bg-[#F7F7F8]">
                                <BottomNavigation />
                                <main className="pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:pb-16">
                                    <Suspense fallback={<div className="min-h-screen bg-[#F7F7F8]" />}>
                                        <Outlet />
                                    </Suspense>
                                </main>
                            </div>
                        }
                    >
                        <Route
                            path="/business"
                            element={
                                <>
                                    <BusinessHeroShowcase />
                                    <BusinessOnboardingProgress />
                                    <section
                                        aria-label="Business channels, offerings, and integrations dashboard"
                                        className="mx-auto w-full max-w-[1440px] space-y-6 px-4 sm:px-6 md:space-y-8 md:px-10 lg:px-12 xl:px-16"
                                    >
                                        <GoogleProfileCard />
                                        <PurpleBusinessPageCard />
                                        <WhatYouSellSection />
                                        <BusinessIntegrationsSection />
                                        <SearchAnalyticsSection />
                                    </section>
                                </>
                            }
                        />
                        <Route path="/customer" element={<DashboardSectionPlaceholder title="Customer" />} />
                        <Route path="/plan" element={<DashboardSectionPlaceholder title="Plan" />} />
                        <Route path="/ads" element={<DashboardSectionPlaceholder title="Ads" />} />
                        <Route path="/tools" element={<DashboardSectionPlaceholder title="Tools" />} />
                    </Route>
                </Routes>
                <Toaster position="top-center" richColors />
            </BrowserRouter>
        </div>
    );
}

export default App;

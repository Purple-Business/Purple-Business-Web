import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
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

const BooksIndex = lazy(() => import("@/components/books/BooksIndex"));
const BookReader = lazy(() => import("@/components/books/BookReader"));
const Questionnaire = lazy(() => import("@/components/questionnaire/Questionnaire"));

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
                </Routes>
                <Toaster position="top-center" richColors />
            </BrowserRouter>
        </div>
    );
}

export default App;

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Compare } from "@/components/site/Story";
import { CreativeWall, VideoAds } from "@/components/site/Advertising";
import { TimeBack } from "@/components/site/Growth";
import { Calculator, Pricing, Founders, Team } from "@/components/site/Package";
import { FinalCTA, Faq, Footer } from "@/components/site/Closing";
import { scrollToId } from "@/components/site/shared";

export default function LandingPage({ businessName, onBusinessName }) {
  const location = useLocation();

  useEffect(() => {
    if (!location.state?.scrollTo) return undefined;
    const target = location.state.scrollTo;
    const timer = setTimeout(() => scrollToId(target), 120);
    window.history.replaceState({}, "");
    return () => clearTimeout(timer);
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
}
